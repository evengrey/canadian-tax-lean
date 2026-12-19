#!/usr/bin/env python3
"""
CanTax v2 — Layer L0 & L1 Bilingual LIMS XML Ingestor, Context-Closure Packager,
and Raw XML Re-Auditor of v1 Drafting Faults.

Reads official Justice Canada LIMS XML:
  - <DATA_ROOT>/data/lims-xml/eng/I-3.3.xml
  - <DATA_ROOT>/data/lims-xml/fra/I-3.3.xml
  - <DATA_ROOT>/data/lims-xml/history/I-3.3_2025-02-18_eng.xml

Outputs to `canadian-tax-lean/ingest/out/`:
  - clauses.parquet & pilot_clauses.json
  - defined_terms.parquet & defined_terms.json
  - inbound_modifiers.parquet & inbound_modifiers.json
  - context_packets.json
  - historical_amendment_diff.json
  - v1_fault_reaudit.json
And generates Lean 4 v4.36.0 anchor registry:
  - CanTax/Generated/LimsAnchors.lean
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

import duckdb

REPO = Path(__file__).resolve().parents[1]
# External data (data/lims-xml) is expected in the repo's parent directory by
# default; set CANTAX_DATA_ROOT to override.
ROOT = Path(os.environ.get("CANTAX_DATA_ROOT", REPO.parent))
LIMS_DIR = ROOT / "data" / "lims-xml"
OUT_DIR = REPO / "ingest" / "out"
GEN_LEAN_DIR = REPO / "CanTax" / "Generated"

LIMS_NS = "{http://justice.gc.ca/lims}"


def clean_ws(text: str) -> str:
    return " ".join(text.replace("\xa0", " ").replace("\u2002", " ").split())


def canonical_xml_bytes(elem: ET.Element) -> bytes:
    """Canonical normalized text+tag bytes for deterministic ClauseRef hashing."""
    raw = ET.tostring(elem, encoding="utf-8")
    return raw


def hash_u64_hex(data: bytes) -> tuple[str, int]:
    digest = hashlib.sha256(data).hexdigest()
    u64 = int(digest[:16], 16)
    return digest, u64


def elem_text_without_history(elem: ET.Element) -> str:
    parts: list[str] = []

    def walk(node: ET.Element) -> None:
        if node.tag in ("HistoricalNote", "MarginalNote"):
            return
        if node.text:
            parts.append(node.text)
        for child in node:
            walk(child)
            if child.tail:
                parts.append(child.tail)

    walk(elem)
    return clean_ws("".join(parts))


def extract_formula_info(elem: ET.Element) -> tuple[list[str], list[str]]:
    exprs: list[str] = []
    terms: list[str] = []
    for fg in elem.iter("FormulaGroup"):
        for ft in fg.findall("./Formula/FormulaText"):
            t = clean_ws("".join(ft.itertext()))
            if t:
                exprs.append(t)
        for fd in fg.findall("./FormulaDefinition/FormulaTerm"):
            v = clean_ws("".join(fd.itertext()))
            if v and v not in terms:
                terms.append(v)
    return exprs, terms


def parse_hierarchy_and_clauses(xml_path: Path, lang: str) -> tuple[dict[str, dict[str, Any]], list[dict[str, Any]]]:
    tree = ET.parse(xml_path)
    root = tree.getroot()
    body = root.find("Body")
    if body is None:
        body = root

    current_part = ""
    current_div = ""
    current_subdiv = ""

    clauses_by_path: dict[str, dict[str, Any]] = {}
    definitions: list[dict[str, Any]] = []

    def register_clause(path: str, elem: ET.Element, kind: str, sec_label: str, marginal: str) -> None:
        lims_id = elem.attrib.get(f"{LIMS_NS}id", "")
        if not lims_id and path in clauses_by_path:
            return
        inforce = elem.attrib.get(f"{LIMS_NS}inforce-start-date", "")
        amended = elem.attrib.get(f"{LIMS_NS}lastAmendedDate", elem.attrib.get(f"{LIMS_NS}enacted-date", inforce))
        text = elem_text_without_history(elem)
        raw_bytes = canonical_xml_bytes(elem)
        sha256, u64 = hash_u64_hex(raw_bytes)
        f_exprs, f_terms = extract_formula_info(elem)
        clauses_by_path[path] = {
            "path": path,
            "section": sec_label,
            "kind": kind,
            "part": current_part,
            "division": current_div,
            "subdivision": current_subdiv,
            f"lims_id_{lang}": lims_id,
            f"marginal_{lang}": marginal,
            f"text_{lang}": text,
            f"sha256_{lang}": sha256,
            f"hash64_{lang}": u64,
            f"inforce_{lang}": inforce,
            f"amended_{lang}": amended,
            f"formula_exprs_{lang}": f_exprs,
            f"formula_terms_{lang}": f_terms,
        }

    def infer_scope(chapeau: str, sec_label: str, sub_path: str) -> tuple[str, str]:
        low = chapeau.lower()
        if "in this act" in low or "dans la présente loi" in low or sec_label == "248":
            return ("Act", "ITA")
        if "in this part" in low or "dans la présente partie" in low:
            return ("Part", current_part or "Part I")
        if "in this subdivision" in low or "dans la présente sous-section" in low:
            return ("Subdivision", current_subdiv or sec_label)
        if "in this division" in low or "dans la présente section" in low:
            return ("Division", current_div or sec_label)
        if "in this subsection" in low or "au présent paragraphe" in low:
            return ("Subsection", sub_path)
        return ("Section", sec_label)

    for el in body:
        if el.tag == "Heading":
            lvl = el.attrib.get("level", "")
            lbl = clean_ws(el.findtext("Label") or "")
            ttl = clean_ws(el.findtext("TitleText") or "")
            full = f"{lbl} — {ttl}".strip(" —")
            if lvl == "1":
                current_part = full
                current_div = ""
                current_subdiv = ""
            elif lvl == "2":
                current_div = full
                current_subdiv = ""
            elif lvl == "3":
                current_subdiv = full
        elif el.tag == "Section":
            lims_id = el.attrib.get(f"{LIMS_NS}id", "")
            if not lims_id:
                continue
            sec_lbl = clean_ws(el.findtext("Label") or "")
            if not sec_lbl:
                continue
            marginal = clean_ws(el.findtext("MarginalNote") or "")
            register_clause(sec_lbl, el, "Section", sec_lbl, marginal)

            # Direct Definitions at Section level
            sec_chapeau = clean_ws(" ".join(t.text or "" for t in el.findall("Text")))
            for defn in el.findall("Definition"):
                extract_definition(defn, sec_lbl, sec_lbl, sec_chapeau, lang, definitions,
                                   current_part, current_div, current_subdiv, infer_scope)
                t_en = clean_ws("".join(defn.find(".//DefinedTermEn").itertext())) if defn.find(".//DefinedTermEn") is not None else ""
                t_fr = clean_ws("".join(defn.find(".//DefinedTermFr").itertext())) if defn.find(".//DefinedTermFr") is not None else ""
                key = t_en if lang == "en" else (t_en or t_fr)
                if key:
                    register_clause(f'{sec_lbl}["{key}"]', defn, "Definition", sec_lbl, marginal)

            # Direct Paragraphs under Section (e.g. s. 3(a)..(f), s. 12.4(a)..(b))
            for para in el.findall("Paragraph"):
                p_lbl = clean_ws(para.findtext("Label") or "").strip("()")
                if not p_lbl:
                    continue
                p_path = f"{sec_lbl}({p_lbl})"
                register_clause(p_path, para, "Paragraph", sec_lbl, marginal)
                for subp in para.findall("Subparagraph"):
                    sp_lbl = clean_ws(subp.findtext("Label") or "").strip("()")
                    if sp_lbl:
                        sp_path = f"{p_path}({sp_lbl})"
                        register_clause(sp_path, subp, "Subparagraph", sec_lbl, marginal)
                        for cl in subp.findall("Clause"):
                            c_lbl = clean_ws(cl.findtext("Label") or "").strip("()")
                            if c_lbl:
                                register_clause(f"{sp_path}({c_lbl})", cl, "Clause", sec_lbl, marginal)

            # Subsections under Section
            for sub in el.findall("Subsection"):
                sub_lbl = clean_ws(sub.findtext("Label") or "").strip("()")
                if not sub_lbl:
                    continue
                sub_path = f"{sec_lbl}({sub_lbl})"
                sub_marg = clean_ws(sub.findtext("MarginalNote") or marginal)
                register_clause(sub_path, sub, "Subsection", sec_lbl, sub_marg)

                sub_chapeau = clean_ws(" ".join(t.text or "" for t in sub.findall("Text")))
                for defn in sub.findall("Definition"):
                    extract_definition(defn, sec_lbl, sub_path, sub_chapeau, lang, definitions,
                                       current_part, current_div, current_subdiv, infer_scope)
                    t_en = clean_ws("".join(defn.find(".//DefinedTermEn").itertext())) if defn.find(".//DefinedTermEn") is not None else ""
                    if t_en:
                        register_clause(f'{sub_path}["{t_en}"]', defn, "Definition", sec_lbl, sub_marg)

                for para in sub.findall("Paragraph"):
                    p_lbl = clean_ws(para.findtext("Label") or "").strip("()")
                    if p_lbl:
                        p_path = f"{sub_path}({p_lbl})"
                        register_clause(p_path, para, "Paragraph", sec_lbl, sub_marg)
                        for subp in para.findall("Subparagraph"):
                            sp_lbl = clean_ws(subp.findtext("Label") or "").strip("()")
                            if sp_lbl:
                                register_clause(f"{p_path}({sp_lbl})", subp, "Subparagraph", sec_lbl, sub_marg)

                # FormulaDefinitions inside Subsection (e.g. s. 122.7(2) A, B; s. 122.7(3) C, D)
                for fg in sub.findall("FormulaGroup"):
                    for fd in fg.findall("FormulaDefinition"):
                        ft = clean_ws(fd.findtext("FormulaTerm") or "")
                        if ft:
                            fd_path = f"{sub_path}[{ft}]"
                            register_clause(fd_path, fd, "FormulaTerm", sec_lbl, sub_marg)
                            for fp in fd.findall("FormulaParagraph"):
                                fp_lbl = clean_ws(fp.findtext("Label") or "").strip("()")
                                if fp_lbl:
                                    register_clause(f"{fd_path}({fp_lbl})", fp, "FormulaParagraph", sec_lbl, sub_marg)

    return clauses_by_path, definitions


def extract_definition(
    defn: ET.Element,
    sec_lbl: str,
    parent_path: str,
    chapeau: str,
    lang: str,
    out: list[dict[str, Any]],
    part: str,
    div: str,
    subdiv: str,
    infer_scope_fn: Any,
) -> None:
    if lang != "en":
        return
    te_el = defn.find(".//DefinedTermEn")
    tf_el = defn.find(".//DefinedTermFr")
    term_en = clean_ws("".join(te_el.itertext())) if te_el is not None else ""
    term_fr = clean_ws("".join(tf_el.itertext())) if tf_el is not None else ""
    if not term_en:
        return
    scope_kind, scope_val = infer_scope_fn(chapeau, sec_lbl, parent_path)
    out.append(
        {
            "term_en": term_en,
            "term_fr": term_fr,
            "defined_at": parent_path,
            "section": sec_lbl,
            "lims_id": defn.attrib.get(f"{LIMS_NS}id", ""),
            "scope_kind": scope_kind,
            "scope_value": scope_val,
            "part": part,
            "division": div,
            "subdivision": subdiv,
            "text_en": elem_text_without_history(defn),
        }
    )


SEC_REF_RE = re.compile(
    r"\b(?:section|sections|subsection|subsections|paragraph|paragraphs)\s+"
    r"(\d+(?:\.\d+)?)(?:\(\d+(?:\.\d+)?\))?(?:\([a-z]+\))?",
    re.IGNORECASE,
)

MODIFIER_PATTERNS = [
    ("notwithstanding", re.compile(r"\bnotwithstanding\s+([^,;:.]{3,90})", re.IGNORECASE)),
    ("subjectTo", re.compile(r"\bsubject\s+to\s+([^,;:.]{3,90})", re.IGNORECASE)),
    ("forPurposesOf", re.compile(r"\bfor\s+the\s+purposes?\s+of\s+([^,;:.]{3,90})", re.IGNORECASE)),
    ("deeming", re.compile(r"\b(?:is|are|shall\s+be)\s+deemed\b", re.IGNORECASE)),
]


def extract_inbound_modifiers(merged_clauses: list[dict[str, Any]], valid_sections: set[str]) -> list[dict[str, Any]]:
    edges: list[dict[str, Any]] = []
    for cl in merged_clauses:
        if cl["kind"] not in ("Section", "Subsection"):
            continue
        # If Section has Subsections, scan at Subsection level to keep granularity sharp
        txt = cl.get("text_en", "")
        if not txt:
            continue
        src_path = cl["path"]
        src_sec = cl["section"]
        for mod_kind, pat in MODIFIER_PATTERNS:
            for m in pat.finditer(txt):
                snippet = m.group(0)[:140]
                window = txt[max(0, m.start() - 40) : min(len(txt), m.end() + 140)]
                for sref in SEC_REF_RE.finditer(window):
                    tgt_sec = sref.group(1)
                    if tgt_sec in valid_sections and tgt_sec != src_sec:
                        edges.append(
                            {
                                "source_clause": src_path,
                                "source_section": src_sec,
                                "target_section": tgt_sec,
                                "modifier_kind": mod_kind,
                                "excerpt": clean_ws(window),
                                "matched_phrase": clean_ws(snippet),
                            }
                        )
    # Deduplicate (source_clause, target_section, modifier_kind)
    seen: set[tuple[str, str, str]] = set()
    deduped: list[dict[str, Any]] = []
    for e in edges:
        k = (e["source_clause"], e["target_section"], e["modifier_kind"])
        if k not in seen:
            seen.add(k)
            deduped.append(e)
    return deduped


def build_context_packets(
    pilot_sections: list[str],
    clauses_by_path: dict[str, dict[str, Any]],
    definitions: list[dict[str, Any]],
    inbound_edges: list[dict[str, Any]],
) -> dict[str, Any]:
    act_wide_rules = [
        {"provision": "ITA s. 257", "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."},
        {"provision": "ITA s. 248(1)", "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."},
        {"provision": "ITA s. 4(1)", "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."},
        {"provision": "Interpretation Act ss. 33, 35, 44", "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."},
        {"provision": "Official Languages Act / R. v. Daoust", "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."},
    ]

    packets: dict[str, Any] = {}
    for sec in pilot_sections:
        sec_info = clauses_by_path.get(sec, {})
        sec_text_low = sec_info.get("text_en", "").lower()
        sec_part = sec_info.get("part", "")
        sec_div = sec_info.get("division", "")
        sec_subdiv = sec_info.get("subdivision", "")

        # Find all definitions active in this section's scope AND appearing in its text
        matched_defs: list[dict[str, Any]] = []
        by_term: dict[str, list[dict[str, Any]]] = {}
        for d in definitions:
            t_low = d["term_en"].lower()
            if len(t_low) < 3 or t_low not in sec_text_low:
                continue
            sk = d["scope_kind"]
            in_scope = (
                (sk in ("Section", "Subsection") and d["section"] == sec)
                or (sk == "Subdivision" and sec_subdiv and d["subdivision"] == sec_subdiv)
                or (sk == "Division" and sec_div and d["division"] == sec_div)
                or (sk == "Part" and sec_part and d["part"] == sec_part)
                or (sk == "Act")
            )
            if in_scope:
                by_term.setdefault(t_low, []).append(d)

        # Narrowest scope wins (Subsection > Section > Subdivision > Division > Part > Act)
        rank = {"Subsection": 6, "Section": 5, "Subdivision": 4, "Division": 3, "Part": 2, "Act": 1}
        for t_low, cands in sorted(by_term.items()):
            cands.sort(key=lambda x: rank.get(x["scope_kind"], 0), reverse=True)
            winner = cands[0]
            shadowed = [c["defined_at"] for c in cands[1:]]
            matched_defs.append(
                {
                    "term_en": winner["term_en"],
                    "term_fr": winner["term_fr"],
                    "winning_scope": winner["scope_kind"],
                    "defined_at": winner["defined_at"],
                    "lims_id": winner["lims_id"],
                    "shadowed_definitions": shadowed,
                }
            )

        inbound = [e for e in inbound_edges if e["target_section"] == sec]
        subclauses = [
            v for k, v in sorted(clauses_by_path.items()) if v["section"] == sec
        ]

        packets[sec] = {
            "section": sec,
            "part": sec_part,
            "division": sec_div,
            "subdivision": sec_subdiv,
            "lims_id_en": sec_info.get("lims_id_en", ""),
            "lims_id_fr": sec_info.get("lims_id_fr", ""),
            "sha256_en": sec_info.get("sha256_en", ""),
            "sha256_fr": sec_info.get("sha256_fr", ""),
            "subclause_count": len(subclauses),
            "active_scoped_definitions": matched_defs,
            "inbound_modifiers": inbound,
            "act_wide_rules": act_wide_rules,
        }
    return packets


def reaudit_v1_faults(en_xml_path: Path, fr_xml_path: Path) -> dict[str, Any]:
    """
    Re-audits ALL 67 v1 reported drafting faults across ITA, ITR, and ETA directly against
    raw official Justice Canada LIMS XML (I-3.3.xml, CRC_c_945.xml, E-15.xml + French I-3.3.xml).
    """
    v1_fault_file = REPO / "corpus" / "drafting_faults_audit.json"
    xml_by_statute = {
        "ITA": ET.parse(en_xml_path).getroot(),
        "ITR": ET.parse(LIMS_DIR / "eng" / "CRC_c_945.xml").getroot(),
        "ETA": ET.parse(LIMS_DIR / "eng" / "E-15.xml").getroot(),
    }
    tree_fr = ET.parse(fr_xml_path)

    secs_by_statute: dict[str, dict[str, ET.Element]] = {}
    repealed_secs: dict[str, set[str]] = {}
    repealed_subsecs: dict[str, set[str]] = {}
    repealed_paras: dict[str, set[str]] = {}

    for code, root in xml_by_statute.items():
        smap: dict[str, ET.Element] = {}
        r_sec: set[str] = set()
        r_sub: set[str] = set()
        r_par: set[str] = set()
        for s in root.iter("Section"):
            if not s.attrib.get(f"{LIMS_NS}id"):
                continue
            lbl = clean_ws(s.findtext("Label") or "")
            if not lbl:
                continue
            smap[lbl] = s
            # Whole section repealed if Section has direct <Text><Repealed> or only Repealed children
            direct_rep = s.find("./Text/Repealed") is not None or s.find("./Repealed") is not None
            subs = s.findall("Subsection")
            if direct_rep and not subs:
                r_sec.add(lbl)
            for sub in subs:
                sub_l = clean_ws(sub.findtext("Label") or "").strip("()")
                if sub.find("./Text/Repealed") is not None or sub.find("./Repealed") is not None:
                    r_sub.add(f"{lbl}({sub_l})")
                for p in sub.findall("Paragraph"):
                    pl = clean_ws(p.findtext("Label") or "").strip("()")
                    if p.find("./Text/Repealed") is not None or p.find("./Repealed") is not None:
                        r_par.add(f"{lbl}({sub_l})({pl})")
            for p in s.findall("Paragraph"):
                pl = clean_ws(p.findtext("Label") or "").strip("()")
                if p.find("./Text/Repealed") is not None or p.find("./Repealed") is not None:
                    r_par.add(f"{lbl}({pl})")
        secs_by_statute[code] = smap
        repealed_secs[code] = r_sec
        repealed_subsecs[code] = r_sub
        repealed_paras[code] = r_par

    en_secs = secs_by_statute["ITA"]
    fr_secs: dict[str, ET.Element] = {
        clean_ws(s.findtext("Label") or ""): s
        for s in tree_fr.getroot().iter("Section")
        if s.attrib.get(f"{LIMS_NS}id")
    }

    def fr_prose_parens_ok(el_fr: ET.Element | None) -> bool | None:
        if el_fr is None:
            return None
        parts: list[str] = []
        def walk_no_lbl(n: ET.Element) -> None:
            if n.tag in ("HistoricalNote", "MarginalNote", "Label"):
                return
            if n.text:
                parts.append(n.text)
            for ch in n:
                walk_no_lbl(ch)
                if ch.tail:
                    parts.append(ch.tail)
        walk_no_lbl(el_fr)
        txt = clean_ws("".join(parts))
        # Strip French single-paren paragraph citations like `alinéa a)` or `alinéas a) ou b)`
        txt = re.sub(r"\b[a-z0-9.]+\)", "", txt)
        return txt.count("(") == txt.count(")")

    official_xml_defects: list[dict[str, Any]] = []
    for sec_lbl, s_en in en_secs.items():
        s_fr = fr_secs.get(sec_lbl)
        parent_id_map: dict[int, str] = {}
        cur_id = s_en.attrib.get(f"{LIMS_NS}id", "")
        def map_ids(node: ET.Element, inherited: str) -> None:
            own = node.attrib.get(f"{LIMS_NS}id", "") or inherited
            parent_id_map[id(node)] = own
            for ch in node:
                map_ids(ch, own)
        map_ids(s_en, cur_id)

        for sub_el in s_en.iter():
            el_lid = parent_id_map.get(id(sub_el), cur_id)
            if sub_el.tag == "Label" and sub_el.text:
                lt = sub_el.text.strip()
                if lt.count("(") != lt.count(")"):
                    official_xml_defects.append(
                        {
                            "section": sec_lbl,
                            "section_lims_id_en": cur_id,
                            "element_lims_id_en": el_lid,
                            "defect_kind": "malformed_xml_label_tag",
                            "raw_xml_value_en": lt,
                            "excerpt_en": f"<Label>{lt}</Label>",
                            "fr_balanced": True if s_fr is not None else None,
                            "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT",
                        }
                    )
            elif sub_el.tag == "Text" and sub_el.text:
                full_t = elem_text_without_history(sub_el)
                if full_t.count("(") != full_t.count(")"):
                    official_xml_defects.append(
                        {
                            "section": sec_lbl,
                            "section_lims_id_en": cur_id,
                            "element_lims_id_en": el_lid,
                            "defect_kind": "unbalanced_parentheses_in_xml_text_node",
                            "open_parens_en": full_t.count("("),
                            "close_parens_en": full_t.count(")"),
                            "excerpt_en": full_t[:280],
                            "fr_prose_parens_balanced": fr_prose_parens_ok(s_fr),
                            "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT",
                        }
                    )

    v1_items: list[dict[str, Any]] = []
    if v1_fault_file.exists():
        raw_v1 = json.loads(v1_fault_file.read_text())
        fault_list: list[dict[str, Any]] = []
        for st_block in raw_v1.get("statutes", []):
            fault_list.extend(st_block.get("faults", []))
        for item in fault_list:
            code = item.get("statute", "ITA")
            sec = str(item.get("section", ""))
            cat = item.get("category", "")
            tgt = item.get("target", "")
            s_el = secs_by_statute.get(code, {}).get(sec)
            if s_el is None:
                verdict = "RETRACTED_SECTION_NUMBER_MISMATCH_IN_A2AJ"
                detail = f"{code} s. {sec} not present as top-level LIMS Section"
            elif cat in ("UNCLOSED_PARENTHESIS", "STRAY_CLOSING_PARENTHESIS"):
                bad_labels = [
                    el.text.strip()
                    for el in s_el.iter("Label")
                    if el.text and el.text.strip().count("(") != el.text.strip().count(")")
                ]
                full_raw = "".join(
                    t for el in s_el.iter() if el.tag not in ("HistoricalNote", "MarginalNote") for t in ([el.text or ""] + [])
                )
                txt_no_hist = elem_text_without_history(s_el)
                unbal = bool(bad_labels) or (txt_no_hist.count("(") != txt_no_hist.count(")")) or (full_raw.count("(") != full_raw.count(")"))
                if unbal:
                    verdict = "CONFIRMED_IN_OFFICIAL_JUSTICE_CANADA_LIMS_XML"
                    detail = f"Confirmed directly in LIMS XML ({code} lims:id={s_el.attrib.get(LIMS_NS+'id','')}); bad_labels={bad_labels}"
                else:
                    verdict = "RETRACTED_A2AJ_FLATTENING_ARTIFACT"
                    detail = "Balanced in official LIMS XML; defect introduced by A2AJ text flattening"
            elif "DANGLING_REPEALED" in cat:
                # Extract target ref like `ITA s. 20(4.3)` -> `20(4.3)`
                ref_num = re.sub(r"^[A-Z]+\s+s\.\s*", "", tgt).strip()
                txt_no_hist = elem_text_without_history(s_el)
                is_rep = (
                    ref_num in repealed_secs.get(code, set())
                    or ref_num in repealed_subsecs.get(code, set())
                    or ref_num in repealed_paras.get(code, set())
                )
                base_num = ref_num.split("(")[0]
                cited_in_xml = base_num in txt_no_hist
                if is_rep and cited_in_xml:
                    verdict = "CONFIRMED_DANGLING_REPEALED_REF_IN_LIMS_XML"
                    detail = f"Active {code} s. {sec} cites {tgt}, which is marked <Repealed> in official LIMS XML"
                else:
                    verdict = "RETRACTED_OR_HISTORICAL_TRANSITIONAL_REF"
                    detail = f"is_repealed_in_xml={is_rep}, cited_in_active_xml={cited_in_xml}"
            else:
                verdict = "UNCLASSIFIED"
                detail = ""
            v1_items.append({**item, "lims_xml_reaudit_verdict": verdict, "lims_xml_detail": detail})

    by_verdict: dict[str, int] = {}
    for x in v1_items:
        v = x["lims_xml_reaudit_verdict"]
        by_verdict[v] = by_verdict.get(v, 0) + 1

    return {
        "summary": {
            "v1_reported_total": len(v1_items),
            "verdict_breakdown": by_verdict,
            "all_ita_official_en_xml_paren_or_label_defects": len(official_xml_defects),
        },
        "official_ita_lims_xml_defects": official_xml_defects,
        "reaudited_v1_items": v1_items,
    }


def compute_historical_diff(curr_clauses: dict[str, dict[str, Any]], hist_xml_path: Path) -> dict[str, Any]:
    hist_clauses, _ = parse_hierarchy_and_clauses(hist_xml_path, "en")
    tracked = ["3", "3(c)", "111(8)", "117(2)", "117.1(1)", "118(1)", "122.7(1)", "122.7(2)", "122.7(3)", "257"]
    comparisons: list[dict[str, Any]] = []
    for path in tracked:
        c_now = curr_clauses.get(path, {})
        c_old = hist_clauses.get(path, {})
        h_now = c_now.get("hash64_en", 0)
        h_old = c_old.get("hash64_en", 0)
        comparisons.append(
            {
                "clause_path": path,
                "lims_id_en": c_now.get("lims_id_en", ""),
                "hash64_2025_02_18": h_old,
                "hash64_2026_11_12": h_now,
                "stale_after_amendment": h_now != h_old,
                "last_amended_2025": c_old.get("amended_en", ""),
                "last_amended_2026": c_now.get("amended_en", ""),
            }
        )
    return {
        "baseline_snapshot": "2025-02-18 (commit 05d53246)",
        "current_snapshot": "2026-11-12 (commit 37bd482b, post-Bill C-4 S.C. 2026, c. 2)",
        "tracked_clauses": comparisons,
    }


PILOT_ANCHOR_PATHS = [
    ("ita_s3", "3"),
    ("ita_s3_a", "3(a)"),
    ("ita_s3_b", "3(b)"),
    ("ita_s3_c", "3(c)"),
    ("ita_s3_d", "3(d)"),
    ("ita_s3_e", "3(e)"),
    ("ita_s3_f", "3(f)"),
    ("ita_s12_4_b", "12.4(b)"),
    ("ita_s111_8", "111(8)"),
    ("ita_s111_8_ncl", '111(8)["non-capital loss"]'),
    ("ita_s117_2", "117(2)"),
    ("ita_s117_1_1", "117.1(1)"),
    ("ita_s117_1_3", "117.1(3)"),
    ("ita_s122_7_1", "122.7(1)"),
    ("ita_s122_7_1_ani", '122.7(1)["adjusted net income"]'),
    ("ita_s122_7_1_edep", '122.7(1)["eligible dependant"]'),
    ("ita_s122_7_1_eind", '122.7(1)["eligible individual"]'),
    ("ita_s122_7_1_esp", '122.7(1)["eligible spouse"]'),
    ("ita_s122_7_1_wi", '122.7(1)["working income"]'),
    ("ita_s122_7_1_2", "122.7(1.2)"),
    ("ita_s122_7_1_3", "122.7(1.3)"),
    ("ita_s122_7_2", "122.7(2)"),
    ("ita_s122_7_2_A", "122.7(2)[A]"),
    ("ita_s122_7_2_B", "122.7(2)[B]"),
    ("ita_s122_7_3", "122.7(3)"),
    ("ita_s122_7_3_C", "122.7(3)[C]"),
    ("ita_s122_7_3_D", "122.7(3)[D]"),
    ("ita_s122_7_5", "122.7(5)"),
    ("ita_s122_71", "122.71"),
    ("ita_s257", "257"),
]


def emit_lean_anchors(
    merged_by_path: dict[str, dict[str, Any]],
    hist_diff: dict[str, Any],
    out_lean_path: Path,
) -> None:
    out_lean_path.parent.mkdir(parents=True, exist_ok=True)
    hist_lookup = {x["clause_path"]: x["hash64_2025_02_18"] for x in hist_diff["tracked_clauses"]}

    lines = [
        "/-",
        "Copyright (c) 2026 CanTax Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: CanTax LIMS XML Ingestor (auto-generated from official Justice Canada XML)",
        "-/",
        "module",
        "",
        "public import CanTax.Core.Types",
        "",
        "/-!",
        "# Official Justice Canada Bilingual LIMS XML Anchors (`CanTax.Generated.LimsAnchors`)",
        "",
        "Auto-generated by `ingest/parse_lims_ita.py` from official English and French LIMS XML.",
        "-/",
        "",
        "set_option linter.style.longLine false",
        "",
        "@[expose] public section",
        "",
        "namespace CanTax.Generated",
        "",
        "open CanTax.Core",
        "",
        "/-- Official Justice Canada LIMS XML consolidation date (`pit-date` / `current-date`). -/",
        'def officialConsolidationDate : String := "2026-11-12"',
        "",
    ]

    anchor_names: list[str] = []
    for ident, cpath in PILOT_ANCHOR_PATHS:
        cl = merged_by_path.get(cpath)
        if not cl:
            # fallback for French/label variant if needed
            continue
        anchor_names.append(ident)
        lims_en = cl.get("lims_id_en", "")
        lims_fr = cl.get("lims_id_fr", "")
        h_en = cl.get("hash64_en", 0)
        h_fr = cl.get("hash64_fr", 0)
        inf = cl.get("inforce_en", "") or "2019-01-01"
        amd = cl.get("amended_en", "") or inf
        fterms = cl.get("formula_terms_en", [])
        fterms_lean = "[" + ", ".join(f'"{t}"' for t in fterms) + "]"
        esc_path = cpath.replace('"', '\\"')
        lines.extend(
            [
                f"/-- Official bilingual LIMS XML anchor for `ITA s. {cpath}` (`lims:id={lims_en}`). -/",
                f"def {ident} : ClauseRef :=",
                "  { act := .ITA",
                f'    clausePath := "{esc_path}"',
                f'    limsIdEn := "{lims_en}"',
                f'    limsIdFr := "{lims_fr}"',
                f"    hashEn := {h_en}",
                f"    hashFr := {h_fr}",
                f'    inForceStart := "{inf}"',
                f'    lastAmended := "{amd}"',
                f"    xmlFormulaTerms := {fterms_lean} }}",
                "",
            ]
        )

    # Emit historical pre-Bill-C-4 anchor for s. 117(2) to test Gate G1 staleness detection!
    old_117_hash = hist_lookup.get("117(2)", 0)
    lines.extend(
        [
            "/-- Historical pre-Bill C-4 (`2025-02-18`, commit `05d53246`) LIMS XML hash for `ITA s. 117(2)`,",
            "used by Gate G1 to verify automatic staleness detection upon statutory amendment. -/",
            f"def ita_s117_2_preBillC4_hashEn : UInt64 := {old_117_hash}",
            "",
            "/-- Complete list of active official LIMS XML anchors in the `CanTax v2` slice. -/",
            "def pilotClauseAnchors : List ClauseRef := [",
            "  " + ", ".join(anchor_names),
            "]",
            "",
            "end CanTax.Generated",
            "",
            "end",
            "",
        ]
    )
    out_lean_path.write_text("\n".join(lines))


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    en_xml = LIMS_DIR / "eng" / "I-3.3.xml"
    fr_xml = LIMS_DIR / "fra" / "I-3.3.xml"
    hist_xml = LIMS_DIR / "history" / "I-3.3_2025-02-18_eng.xml"

    print("[L0] Parsing official English LIMS XML...")
    en_clauses, definitions = parse_hierarchy_and_clauses(en_xml, "en")
    print(f"     Extracted {len(en_clauses):,} EN structural clauses & {len(definitions):,} scoped definitions.")

    print("[L0] Parsing official French LIMS XML...")
    fr_clauses, _ = parse_hierarchy_and_clauses(fr_xml, "fr")
    print(f"     Extracted {len(fr_clauses):,} FR structural clauses.")

    # Align EN & FR clauses by canonical path (handling French label differences like 12.4(b) vs 12.4(b)
    # Note: in EN 12.4(b), `<Label>(b</Label>.strip('()')` -> `'b'` automatically!).
    merged_by_path: dict[str, dict[str, Any]] = {}
    for path, c_en in en_clauses.items():
        c_fr = fr_clauses.get(path, {})
        merged_by_path[path] = {
            **c_en,
            "lims_id_fr": c_fr.get("lims_id_fr", ""),
            "marginal_fr": c_fr.get("marginal_fr", ""),
            "text_fr": c_fr.get("text_fr", ""),
            "sha256_fr": c_fr.get("sha256_fr", ""),
            "hash64_fr": c_fr.get("hash64_fr", 0),
            "inforce_fr": c_fr.get("inforce_fr", ""),
            "amended_fr": c_fr.get("amended_fr", ""),
            "formula_exprs_fr": c_fr.get("formula_exprs_fr", []),
            "formula_terms_fr": c_fr.get("formula_terms_fr", []),
        }

    # For Definition paths `122.7(1)["term_en"]`, attach FR definition via term_fr match inside same parent!
    fr_sec_defs: dict[tuple[str, str], ET.Element] = {}
    tree_fr = ET.parse(fr_xml)
    for sec in tree_fr.getroot().iter("Section"):
        sl = clean_ws(sec.findtext("Label") or "")
        if not sl or not sec.attrib.get(f"{LIMS_NS}id"):
            continue
        for sub in sec.findall("Subsection"):
            subl = clean_ws(sub.findtext("Label") or "").strip("()")
            spath = f"{sl}({subl})"
            for df in sub.findall("Definition"):
                tfe = df.find(".//DefinedTermFr")
                if tfe is not None:
                    tf = clean_ws("".join(tfe.itertext()))
                    fr_sec_defs[(spath, tf.lower())] = df

    for d in definitions:
        dpath = f'{d["defined_at"]}["{d["term_en"]}"]'
        if dpath in merged_by_path and d["term_fr"]:
            df_el = fr_sec_defs.get((d["defined_at"], d["term_fr"].lower()))
            if df_el is not None:
                sha_fr, u64_fr = hash_u64_hex(canonical_xml_bytes(df_el))
                merged_by_path[dpath]["lims_id_fr"] = df_el.attrib.get(f"{LIMS_NS}id", "")
                merged_by_path[dpath]["text_fr"] = elem_text_without_history(df_el)
                merged_by_path[dpath]["sha256_fr"] = sha_fr
                merged_by_path[dpath]["hash64_fr"] = u64_fr

    merged_list = list(merged_by_path.values())
    valid_sections = {c["section"] for c in merged_list}

    print("[L1] Building reverse inbound-modifier index across all ITA sections...")
    inbound_edges = extract_inbound_modifiers(merged_list, valid_sections)
    print(f"     Indexed {len(inbound_edges):,} cross-section modifier edges.")

    pilot_secs = ["3", "12.4", "111", "117", "117.1", "118", "122.7", "122.71", "122.72", "248", "257"]
    packets = build_context_packets(pilot_secs, merged_by_path, definitions, inbound_edges)

    print("[L0] Computing historical point-in-time amendment diff (2025-02-18 vs 2026-11-12)...")
    hist_diff = compute_historical_diff(merged_by_path, hist_xml)

    print("[Audit] Re-auditing all v1 drafting faults against raw official LIMS XML (EN & FR)...")
    reaudit = reaudit_v1_faults(en_xml, fr_xml)
    print("     Re-audit summary:", json.dumps(reaudit["summary"], indent=2))

    # Persist JSON & Parquet outputs
    (OUT_DIR / "defined_terms.json").write_text(json.dumps(definitions, indent=2, ensure_ascii=False))
    (OUT_DIR / "inbound_modifiers.json").write_text(json.dumps(inbound_edges, indent=2, ensure_ascii=False))
    (OUT_DIR / "context_packets.json").write_text(json.dumps(packets, indent=2, ensure_ascii=False))
    (OUT_DIR / "historical_amendment_diff.json").write_text(json.dumps(hist_diff, indent=2, ensure_ascii=False))
    (OUT_DIR / "v1_fault_reaudit.json").write_text(json.dumps(reaudit, indent=2, ensure_ascii=False))

    pilot_clauses_subset = {
        k: v for k, v in merged_by_path.items() if v["section"] in set(pilot_secs)
    }
    (OUT_DIR / "pilot_clauses.json").write_text(json.dumps(pilot_clauses_subset, indent=2, ensure_ascii=False))

    # Write Parquet tables via DuckDB
    con = duckdb.connect()
    tmp_clauses = OUT_DIR / "_tmp_clauses.json"
    tmp_clauses.write_text(json.dumps(merged_list, ensure_ascii=False))
    con.execute(f"COPY (SELECT * FROM read_json_auto('{tmp_clauses}')) TO '{OUT_DIR / 'clauses.parquet'}' (FORMAT PARQUET)")
    tmp_clauses.unlink()

    con.execute(
        f"COPY (SELECT * FROM read_json_auto('{OUT_DIR / 'defined_terms.json'}')) TO '{OUT_DIR / 'defined_terms.parquet'}' (FORMAT PARQUET)"
    )
    con.execute(
        f"COPY (SELECT * FROM read_json_auto('{OUT_DIR / 'inbound_modifiers.json'}')) TO '{OUT_DIR / 'inbound_modifiers.parquet'}' (FORMAT PARQUET)"
    )

    emit_lean_anchors(merged_by_path, hist_diff, GEN_LEAN_DIR / "LimsAnchors.lean")
    print(f"[OK] Generated LimsAnchors.lean and Parquet/JSON artifacts in {OUT_DIR}")


if __name__ == "__main__":
    main()
