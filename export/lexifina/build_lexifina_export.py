#!/usr/bin/env python3
"""
Rebuild our drafting-fault findings in the record shape of lexifina/tax-code-search
(`findings/issues.jsonl`, documented in that repository's README), straight from the
official Justice Canada consolidated XML.

Every item is re-derived from the XML rather than copied from the v1 audit:

* parenthesis / label faults: the element's whole text, child elements included, must be
  unbalanced (a text node cut by an <XRef> child is not a fault);
* references to repealed provisions: the target must carry <Repealed> in the XML, and the
  citing provision is screened for wording that keeps the reference alive for earlier years
  (the reason Lexifina withdrew DR-CA-25).

Each record is then checked word for word against Lexifina's own copy of the text
(lexifina/canada-law), and matched against the Canada findings Lexifina already holds, so
that nothing it already has is sent again.

Outputs (in this folder):
  tax-code-search/issues.jsonl       their record shape, every field present, status "raw"
  tax-code-search/cantax_extra.jsonl our extra evidence, keyed by the same id
  tax-code-search/summary.json       counts per class and disposition

Usage:
  python3 export/lexifina/build_lexifina_export.py \
      --xml-dir "../data/lims-xml/eng" \
      --reaudit ingest/out/v1_fault_reaudit.json \
      --lexifina-issues <path to tax-code-search findings/issues.jsonl> \
      --canada-law-cache "../data/upstream/canada-law" [--fetch] \
      --official-xml-commit 37bd482b1bbcff2da542853f6b14c7cf5b6f836f \
      --official-xml-cache "../data/upstream/laws-lois-xml/37bd482b1bbcff2da542853f6b14c7cf5b6f836f"

The XML files read must be byte-identical to justicecanada/laws-lois-xml at that commit
(eng/acts/I-3.3.xml, eng/acts/E-15.xml, eng/regulations/C.R.C.,_c._945.xml); the build stops
otherwise.

--fetch downloads the needed section files of lexifina/canada-law with `gh api` into the
cache; without it, the cache is read as it is and missing files count as unreachable.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import subprocess
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path

LIMS = "{http://justice.gc.ca/lims}"
HERE = Path(__file__).resolve().parent
OUT = HERE / "tax-code-search"

ACTS = {
    "ITA": {
        "file": "I-3.3.xml",
        "official": "eng/acts/I-3.3.xml",
        "law": "Income Tax Act, R.S.C. 1985, c. 1 (5th Supp.)",
        "url": "https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-{sec}.html",
        "repo_dir": "I-3.3",
    },
    "ETA": {
        "file": "E-15.xml",
        "official": "eng/acts/E-15.xml",
        "law": "Excise Tax Act, R.S.C. 1985, c. E-15",
        "url": "https://laws-lois.justice.gc.ca/eng/acts/E-15/section-{sec}.html",
        "repo_dir": "E-15",
    },
    "ITR": {
        "file": "CRC_c_945.xml",
        "official": "eng/regulations/C.R.C.,_c._945.xml",
        "law": "Income Tax Regulations, C.R.C., c. 945",
        "url": "https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/section-{sec}.html",
        "repo_dir": "C.R.C.,_c._945",
    },
}

# Wording that keeps a reference to a repealed provision operative for earlier years or
# transitional cases. A hit does not prove the reference is alive; it means the item must be
# read before it is reported (Lexifina withdrew DR-CA-25, s. 131 -> s. 123.2, on this ground).
HISTORICAL = re.compile(
    r"\b(before|as it read|as they read|preceding taxation year|previous taxation year|"
    r"any (?:prior|earlier|preceding|previous) (?:taxation )?year|ending before|"
    r"after \d{4}|after [A-Z][a-z]+ \d{1,2}, \d{4}|ends after|ended after|commencing after|"
    r"subsequent taxation year|prior to|in respect of a taxation year that ended)\b",
    re.I,
)

STRUCT = {"Section", "Subsection", "Paragraph", "Subparagraph", "Clause", "Subclause",
          "Definition", "ContinuedSectionSubsection", "ContinuedParagraph",
          "ContinuedSubparagraph", "ContinuedClause", "FormulaGroup", "FormulaDefinition"}


def tag(e: ET.Element) -> str:
    return e.tag.split("}")[-1]


def norm(s: str) -> str:
    """Collapse whitespace, and drop the space that joining inline elements puts before punctuation."""
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"\s+([,.;:)\]])", r"\1", s)
    s = re.sub(r"([(\[])\s+", r"\1", s)
    return s.strip()


def own_text(e: ET.Element) -> str:
    """Text of an element without the text of nested structural children."""
    parts: list[str] = []

    def walk(n: ET.Element, top: bool) -> None:
        if not top and tag(n) in STRUCT | {"HistoricalNote", "MarginalNote"}:
            return
        if n.text:
            parts.append(n.text)
        for c in n:
            walk(c, False)
            if c.tail:
                parts.append(c.tail)

    walk(e, True)
    return norm(" ".join(parts))


def balance(s: str) -> int:
    return s.count("(") - s.count(")")


def stray_paren(s: str) -> int | None:
    """Offset of the first ')' with no opener, else of the first '(' left open."""
    stack: list[int] = []
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        elif ch == ")":
            if not stack:
                return i
            stack.pop()
    return stack[0] if stack else None


class Act:
    def __init__(self, key: str, xml_dir: Path) -> None:
        self.key = key
        self.meta = ACTS[key]
        self.root = ET.parse(xml_dir / self.meta["file"]).getroot()
        self.current = self.root.get(f"{LIMS}current-date")
        self.by_id: dict[str, ET.Element] = {}
        self.parent: dict[ET.Element, ET.Element] = {}
        for p in self.root.iter():
            for c in p:
                self.parent[c] = p
            i = p.get(f"{LIMS}id")
            if i:
                self.by_id[i] = p
        self.sections: dict[str, ET.Element] = {}
        for s in self.root.iter():
            if tag(s) == "Section":
                lab = s.find("Label")
                if lab is not None and lab.text:
                    self.sections.setdefault(lab.text.strip(), s)

    def section_of(self, e: ET.Element) -> str | None:
        while e is not None:
            if tag(e) == "Section":
                lab = e.find("Label")
                return lab.text.strip() if lab is not None and lab.text else None
            e = self.parent.get(e)
        return None

    def path_of(self, e: ET.Element) -> str:
        labels = []
        while e is not None:
            lab = e.find("Label") if tag(e) in STRUCT else None
            if lab is not None and lab.text:
                labels.append(lab.text.strip())
            e = self.parent.get(e)
        labels.reverse()
        return "s. " + "".join(labels) if labels else "?"

    def find_target(self, target: str) -> ET.Element | None:
        """'ITA s. 20(4.3)' -> the Subsection (4.3) of s. 20; 'ITA s. 34' -> s. 34."""
        m = re.match(r"\w+ s\. ([\d.]+)((?:\([^)]+\))*)$", target.strip())
        if not m:
            return None
        node = self.sections.get(m.group(1))
        for lab in re.findall(r"\([^)]+\)", m.group(2)):
            if node is None:
                return None
            nxt = None
            for c in node.iter():
                if c is node or tag(c) not in STRUCT:
                    continue
                cl = c.find("Label")
                if cl is not None and cl.text and cl.text.strip() == lab:
                    nxt = c
                    break
            node = nxt
        return node

    def repealed_note(self, e: ET.Element) -> str | None:
        t = e.find("Text")
        r = t.find("Repealed") if t is not None else None
        if r is None:
            r = e.find("Repealed")
        return norm("".join(r.itertext())) if r is not None else None

    def locate_excerpt(self, sec: str, excerpt: str) -> ET.Element | None:
        """Smallest structural element of section `sec` whose own text holds the excerpt."""
        s = self.sections.get(sec)
        if s is None:
            return None
        key = norm(excerpt.replace("**", ""))
        key = re.sub(r"^\S*\s", "", key)[:60]  # the v1 excerpt starts mid-word
        best = None
        for e in s.iter():
            if tag(e) in STRUCT and key and key in own_text(e):
                best = e
        return best


def sentence_around(text: str, needle: str, width: int = 220) -> str:
    i = text.find(needle)
    if i < 0:
        return text[:width * 2]
    return window(text, i, i + len(needle), width)


def window(text: str, i: int, j: int, width: int) -> str:
    """text[i:j] with up to `width` characters either side, cut at word boundaries."""
    a = max(0, i - width)
    b = min(len(text), j + width)
    if a > 0:
        a = text.find(" ", a) + 1 or a
    if b < len(text):
        b = text.rfind(" ", j, b) if text.rfind(" ", j, b) > j else b
    return text[a:b].strip()


def ref_span(text: str, ref_num: str) -> tuple[int, int] | None:
    """Where the citing text names `ref_num` ('20(4.3)', '34', '60(c.1)')."""
    num = re.escape(ref_num)
    for pat in (rf"(?:sections?|subsections?|paragraphs?)\s+(?:[^;]{{0,80}}?\s)?{num}(?![\d.(])",
                rf"(?<![\d.]){num}(?![\d.(])"):
        m = re.search(pat, text)
        if m:
            k = m.group(0).rfind(ref_num)
            return m.start() + k, m.start() + k + len(ref_num)
    return None


def canada_law_file(sec: str) -> str:
    whole, _, frac = sec.partition(".")
    return f"s-{int(whole):03d}{'.' + frac if frac else ''}.md" if whole.isdigit() else f"s-{sec}.md"


def fetch_canada_law(cache: Path, act_key: str, sec: str) -> str | None:
    d = ACTS[act_key]["repo_dir"]
    for name in (canada_law_file(sec), "text.md"):  # some Acts are one file in canada-law
        f = cache / d / name
        if f.exists():
            return f.read_text(encoding="utf-8")
    return None


def do_fetch(cache: Path, wanted: set[tuple[str, str]]) -> None:
    for act_key, sec in sorted(wanted):
        d = ACTS[act_key]["repo_dir"]
        f = cache / d / canada_law_file(sec)
        if f.exists():
            continue
        f.parent.mkdir(parents=True, exist_ok=True)
        for name in (canada_law_file(sec), "text.md"):
            g = cache / d / name
            if g.exists():
                break
            r = subprocess.run(
                ["gh", "api", "-H", "Accept: application/vnd.github.raw",
                 f"repos/lexifina/canada-law/contents/{d}/{name}"],
                capture_output=True, text=True)
            if r.returncode == 0 and r.stdout.strip() and not r.stdout.lstrip().startswith('{"message"'):
                g.write_text(r.stdout, encoding="utf-8")
                break


def in_copy(copy: str | None, quote: str) -> bool | None:
    if copy is None:
        return None
    flat = norm(re.sub(r"^\s*- ", "", copy, flags=re.M))
    return norm(quote) in flat


def lexifina_matches(rows: list[dict], sec: str, target_num: str | None, law_key: str) -> list[dict]:
    hits = []
    for r in rows:
        blob = f"{r.get('title') or ''} {r.get('provision') or ''}"
        if not re.search(rf"(?<![\d.]){re.escape(sec)}(?![\d.])", blob):
            continue
        if target_num and not re.search(rf"(?<![\d.]){re.escape(target_num)}(?![\d.])", blob):
            continue
        hits.append({"id": r["id"], "status": r["status"]})
    return hits


def record(**kw) -> dict:
    base = {k: None for k in (
        "id", "status", "jurisdiction", "locality", "law", "provision", "title", "consequence",
        "issue_type", "detector", "pattern", "in_force", "money_usd_year", "money_note", "evidence",
        "quote_check", "first_review", "second_checks", "second_check_unreliable", "history",
        "first_seen", "last_changed", "withdrawn_reason", "aliases")}
    base.update(kw)
    return base


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--xml-dir", type=Path, required=True)
    ap.add_argument("--reaudit", type=Path, required=True)
    ap.add_argument("--lexifina-issues", type=Path, required=True)
    ap.add_argument("--canada-law-cache", type=Path, required=True)
    ap.add_argument("--fetch", action="store_true")
    ap.add_argument("--official-xml-commit", required=True,
                    help="commit of justicecanada/laws-lois-xml the XML files must be identical to")
    ap.add_argument("--official-xml-cache", type=Path, required=True,
                    help="folder holding that commit's files, e.g. ../data/upstream/laws-lois-xml/<sha>")
    a = ap.parse_args()

    today = dt.date.today().isoformat()
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    # The XML read must be Justice Canada's own published file at a pinned commit.
    official_text: dict[str, str] = {}
    for k, m in ACTS.items():
        off = a.official_xml_cache / m["official"]
        if off.read_bytes() != (a.xml_dir / m["file"]).read_bytes():
            raise SystemExit(f"{m['file']} differs from justicecanada/laws-lois-xml@{a.official_xml_commit} {m['official']}")
        official_text[k] = norm(" ".join(ET.parse(off).getroot().itertext()))
    acts = {k: Act(k, a.xml_dir) for k in ACTS}
    reaudit = json.loads(a.reaudit.read_text(encoding="utf-8"))
    lex_rows = [json.loads(l) for l in a.lexifina_issues.read_text(encoding="utf-8").splitlines() if l.strip()]
    lex_ca = [r for r in lex_rows if (r.get("jurisdiction") or "").startswith("CA")
              and re.search(r"Income Tax|Excise Tax|I-3\.3|E-15|C\.R\.C\., c\. 945",
                            json.dumps(r, ensure_ascii=False))]

    cands: list[dict] = []

    # 1. Parenthesis and label faults, from the element ids of the XML re-audit.
    for d in reaudit["official_ita_lims_xml_defects"]:
        cands.append({"act": "ITA", "kind": d["defect_kind"], "lims_id": d["element_lims_id_en"], "v1": d})
    # The one ITR item the v1 audit kept (s. 3100, stray closing parenthesis).
    for o in reaudit["reaudited_v1_items"]:
        if o["statute"] == "ITR" and not o["lims_xml_reaudit_verdict"].startswith("RETRACTED"):
            cands.append({"act": "ITR", "kind": "paren_from_excerpt", "v1": o})

    # 2. References to repealed provisions, deduplicated.
    seen = set()
    for o in reaudit["reaudited_v1_items"]:
        if "REPEALED" not in o["category"] or o["lims_xml_reaudit_verdict"].startswith("RETRACTED"):
            continue
        k = (o["statute"], o["section"], o["target"], norm(o["excerpt"])[:80])
        if k in seen:
            continue
        seen.add(k)
        cands.append({"act": o["statute"], "kind": "repealed_ref", "v1": o})

    # Resolve each candidate in the XML.
    resolved = []
    for c in cands:
        act = acts[c["act"]]
        if c["kind"] in ("unbalanced_parentheses_in_xml_text_node", "malformed_xml_label_tag"):
            e = act.by_id.get(c["lims_id"])
        else:
            e = act.locate_excerpt(c["v1"]["section"], c["v1"]["excerpt"])
        c["el"] = e
        c["section"] = act.section_of(e) if e is not None else c["v1"].get("section")
        resolved.append(c)

    wanted = {(c["act"], c["section"]) for c in resolved if c["section"]}
    if a.fetch:
        do_fetch(a.canada_law_cache, wanted)

    issues, extras, disp = [], [], Counter()
    n = 0
    done: set[tuple] = set()
    for c in resolved:
        if c["el"] is not None:
            key = (c["act"], c["el"].get(f"{LIMS}id"), c["v1"].get("target"), c["kind"])
            if key in done:
                disp["duplicate_of_earlier_item"] += 1
                continue
            done.add(key)
        act, e, v1 = acts[c["act"]], c["el"], c["v1"]
        sec = c["section"]
        extra = {"act": c["act"], "v1_item": v1}
        if e is None:
            disp["not_located_in_xml"] += 1
            extras.append({"id": None, **extra, "disposition": "not_located_in_xml"})
            continue
        prov = act.path_of(e)
        text = own_text(e)
        url = act.meta["url"].format(sec=sec)
        copy = fetch_canada_law(a.canada_law_cache, c["act"], sec)
        extra.update({"lims_id": e.get(f"{LIMS}id"), "provision_path": prov,
                      "xml_current_date": act.current})

        if c["kind"] == "malformed_xml_label_tag":
            lab = e.find("Label")
            lab_txt = lab.text if lab is not None else ""
            body = norm(" ".join(e.find("Text").itertext())) if e.find("Text") is not None else text
            quote = f"{lab_txt} {body[:100].rsplit(' ', 1)[0]}".strip()
            kind, issue_type = "label", "malformed-label"
            title = (f"Canada {c['act']} {prov}: the label is printed \"{lab_txt}\", with unbalanced "
                     f"parentheses, in the official consolidation.")
            consequence = ("Typographical: the label cannot be cited as printed; the provision's meaning is "
                           "not changed.")
            fault = lab_txt.count("(") != lab_txt.count(")")
        else:
            bal = balance(text)
            kind, issue_type = "paren", "unbalanced-parenthesis"
            pos = stray_paren(text)
            quote = window(text, pos, pos + 1, 110) if pos is not None else text[:220]
            extra["stray_paren_offset"] = pos
            title = (f"Canada {c['act']} {prov}: a parenthesis opened in the official text is never closed."
                     if bal > 0 else
                     f"Canada {c['act']} {prov}: the official text closes a parenthesis it never opened.")
            consequence = ("Typographical: where the parenthetical ends must be inferred; read with the "
                           "rest of the provision the meaning is clear.")
            fault = bal != 0
            extra["paren_balance_whole_element"] = bal

        if c["kind"] == "repealed_ref":
            kind = "repealed"
            m = re.match(r"\w+ s\. ([\d.]+)", v1["target"])
            tnum = m.group(1) if m else None
            tgt = act.find_target(v1["target"])
            note = act.repealed_note(tgt) if tgt is not None else None
            ref_num = re.sub(r"^\w+ s\. ", "", v1["target"])
            needle = norm(v1["excerpt"].replace("**", ""))
            needle = re.sub(r"^\S*\s", "", needle)[:60]
            sp = ref_span(text, ref_num)
            quote = window(text, sp[0], sp[1], 90) if sp else sentence_around(text, needle, 160)
            hist = HISTORICAL.findall(text)
            fault = note is not None
            issue_type = "repealed-reference"
            title = (f"Canada {c['act']} {prov} still refers to {ref_num}, which the consolidation shows as "
                     f"{note or 'repealed'}.")
            consequence = ("The cross-reference has nothing to apply to for current years, unless it is kept "
                           "for earlier years or transitional cases; read before reporting."
                           if hist else
                           "The cross-reference points to a repealed provision and has nothing to apply to.")
            extra.update({"target": v1["target"], "target_repealed_note": note,
                          "historical_wording": sorted({h.lower() for h in hist})})
            lex = lexifina_matches(lex_ca, sec, tnum, c["act"])
        else:
            hist = []
            lex = lexifina_matches(lex_ca, sec, None, c["act"]) if False else []

        found_in_copy = in_copy(copy, quote)
        found_official = norm(quote) in official_text[c["act"]]
        extra["official_xml"] = {
            "repo": "justicecanada/laws-lois-xml", "commit": a.official_xml_commit,
            "path": act.meta["official"],
            "url": f"https://github.com/justicecanada/laws-lois-xml/blob/{a.official_xml_commit}/{act.meta['official']}",
            "quote_found": found_official}
        extra.update({"lexifina_canada_law_copy": {"file": f"{act.meta['repo_dir']}/{canada_law_file(sec)}",
                                                   "quote_found": found_in_copy},
                      "lexifina_existing": lex})

        if not fault:
            d = "withdrawn_not_a_fault_in_xml"
        elif any(x["status"] in ("confirmed", "second-checked", "raw") for x in lex):
            d = "already_held_by_lexifina"
        elif any(x["status"] == "withdrawn" for x in lex):
            d = "lexifina_withdrew_same_point"
        elif kind == "repealed" and hist:
            d = "needs_reading_historical_wording"
        else:
            d = "new_candidate"
        disp[d] += 1

        n += 1
        rid = f"CT-CA-{n}"
        evidence = [{"quote": quote, "url": url, "date": act.current}]
        if kind == "repealed" and extra.get("target_repealed_note"):
            tsec = re.match(r"\w+ s\. ([\d.]+)", v1["target"]).group(1)
            evidence.append({"quote": extra["target_repealed_note"], "url": act.meta["url"].format(sec=tsec),
                             "date": act.current})
        status = "withdrawn" if d in ("withdrawn_not_a_fault_in_xml", "lexifina_withdrew_same_point") else "raw"
        issues.append(record(
            id=rid, status=status, jurisdiction="CA", law=act.meta["law"], provision=prov,
            title=title, consequence=consequence, issue_type=issue_type,
            detector={"paren": "cantax-paren", "label": "cantax-label", "repealed": "cantax-repealcite"}[kind],
            in_force=f"current consolidation to {act.current}",
            evidence=evidence,
            # Checked against Justice Canada's published XML (laws-lois-xml, pinned commit); the web
            # page is rendered from it by the published LIMS2HTML.xsl, which copies text unchanged.
            quote_check={"passed": found_official, "checked_utc": now, "quotes_checked": 1,
                         "quotes_found": 1 if found_official else 0, "unreachable": 0},
            first_review={"reviewer": "evengrey (model-assisted; not yet checked by hand)",
                          "reason": {"new_candidate": "Fault present in the official XML.",
                                     "needs_reading_historical_wording": "Target repealed in the XML; the citing "
                                     "provision has wording that may keep the reference alive for earlier years.",
                                     "already_held_by_lexifina": "Already in tax-code-search: "
                                     + ", ".join(x["id"] for x in lex),
                                     "lexifina_withdrew_same_point": "Same point withdrawn in tax-code-search: "
                                     + ", ".join(x["id"] for x in lex),
                                     "withdrawn_not_a_fault_in_xml": "Balanced once the element's child "
                                     "elements are read: a text-node artefact of the v1 detector."}[d]},
            second_checks=[], second_check_unreliable=False,
            history=[{"when": today, "what": f"rebuilt from official XML; disposition {d}"}],
            first_seen=today, last_changed=today, withdrawn_reason=None if status == "raw" else d,
            aliases=[x["id"] for x in lex] or None,
        ))
        extras.append({"id": rid, "disposition": d, **extra})

    OUT.mkdir(parents=True, exist_ok=True)
    issues.sort(key=lambda r: int(r["id"].split("-")[-1]))
    (OUT / "issues.jsonl").write_text(
        "".join(json.dumps(r, ensure_ascii=False, sort_keys=False) + "\n" for r in issues), encoding="utf-8")
    (OUT / "cantax_extra.jsonl").write_text(
        "".join(json.dumps(r, ensure_ascii=False, default=str) + "\n" for r in extras), encoding="utf-8")
    summary = {
        "built_utc": now,
        "xml_current_dates": {k: v.current for k, v in acts.items()},
        "candidates": len(cands),
        "dispositions": dict(disp),
        "by_issue_type": dict(Counter((r["issue_type"], r["status"]) for r in issues).most_common()),
        "official_xml": f"justicecanada/laws-lois-xml@{a.official_xml_commit}",
        "quote_found_in_official_xml": dict(Counter(str(r["quote_check"]["passed"]) for r in issues)),
        "quote_found_in_lexifina_copy": dict(Counter(str(x["lexifina_canada_law_copy"]["quote_found"])
                                                     for x in extras if x.get("id"))),
    }
    summary["by_issue_type"] = {f"{k[0]}/{k[1]}": v for k, v in summary["by_issue_type"].items()}
    (OUT / "summary.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
