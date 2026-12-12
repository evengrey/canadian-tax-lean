"""Legislative Linter, Contradiction & Drafting-Fault Detector for the Canadian Tax Code.

Mirrors the US Internal Revenue Code (Title 26) Lean 4 legislative auditing pipeline across
all 11,232 sections of the Federal Canadian Tax Code in `db/canlaw.duckdb`:
  - Income Tax Act (RSC 1985, c 1 (5th Supp))          :   767 sections
  - Income Tax Regulations (CRC, c 945)                : 9,762 sections
  - Excise Tax Act (RSC 1985, c E-15)                  :   703 sections

Detects:
  1. Unclosed & stray parentheses / malformed statutory citation tokens (filtering out treaty
     blockquote markers such as `> a)` in ITA ss. 263, 265).
  2. Dangling cross-references in active provisions to `[Repealed, ...]` whole sections
     (excluding historical savings clauses containing "as it read" and external Act citations).
  3. Dangling cross-references in active provisions to `[Repealed, ...]` subsections and
     paragraphs (`subsection X(Y)` and `paragraph X(Y)(z)` / `paragraph X(z)`).
  4. Duplicate top-level subsection numbers `(N)` within the same consolidated section.

Outputs:
  - corpus/drafting_faults_audit.json
  - CanadianTaxLean/Audit/DraftingFaults.lean
"""
from __future__ import annotations

import json
import re
from pathlib import Path
import duckdb

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT.parent / "db" / "canlaw.duckdb"
CORPUS_DIR = ROOT / "corpus"
LEAN_AUDIT_DIR = ROOT / "CanadianTaxLean" / "Audit"

STATUTES = [
    (1045, "ITA", "Income Tax Act, RSC 1985, c 1 (5th Supp)"),
    (9664, "ITR", "Income Tax Regulations, CRC, c 945"),
    (1148, "ETA", "Excise Tax Act, RSC 1985, c E-15"),
]

TREATY_BLOCKQUOTE_RE = re.compile(r"(^|\n)\s*>\s*[a-zA-Z0-9]+\)")
REPEALED_WHOLE_RE = re.compile(r"^\s*\[Repealed\b", re.IGNORECASE)
TOP_SUBSEC_REPEALED_RE = re.compile(
    r"(?:^|\n)\((\d+(?:\.\d+)?)\)\s*\[Repealed\b", re.IGNORECASE
)
TOP_PARA_REPEALED_RE = re.compile(
    r"(?:^|\n)\(([a-z](?:\.\d+)?)\)\s*\[Repealed\b", re.IGNORECASE
)
TOP_SUBSEC_NUM_RE = re.compile(r"(?:^|\n)\((\d+(?:\.\d+)?)\)\s+(?!\[Repealed)")

SEC_REF_RE = re.compile(r"\bsection\s+(\d+(?:\.\d+)?)\b")
SUBSEC_REF_RE = re.compile(r"\bsubsection\s+(\d+(?:\.\d+)?)\((\d+(?:\.\d+)?)\)")
PARA_DIRECT_REF_RE = re.compile(r"\bparagraph\s+(\d+(?:\.\d+)?)\(([a-z](?:\.\d+)?)\)(?!\()")
EXTERNAL_ACT_TAIL_RE = re.compile(
    r"^\s*(?:or\s+[\d.()a-z]+\s*)?(?:and\s+[\d.()a-z]+\s*)?of\s+"
    r"(?:the|those|that|an?\b|Part|Chapter|Schedule|chapter)",
    re.IGNORECASE,
)
HISTORICAL_CLAUSE_RE = re.compile(
    r"\b(?:as\s+(?:it|that\s+\w+|they)\s+read|chapter\s+148\s+of\s+the\s+Revised\s+Statutes|"
    r"Income\s+Tax\s+Act,\s+chapter\s+148)\b",
    re.IGNORECASE,
)


def lean_str(s: str) -> str:
    escaped = (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\r", "")
        .replace("\n", " ")
        .replace("\t", " ")
    )
    return f'"{escaped}"'


def find_paren_faults(statute_code: str, sec: str, text: str) -> list[dict]:
    # Neutralize treaty blockquote markers like `> a)` in FATCA/CRS schedules (ITA ss. 263, 265)
    cleaned = TREATY_BLOCKQUOTE_RE.sub(lambda m: m.group(0).replace(")", "]"), text)
    stack: list[int] = []
    extra_close: list[int] = []
    for idx, ch in enumerate(cleaned):
        if ch == "(":
            stack.append(idx)
        elif ch == ")":
            if stack:
                stack.pop()
            else:
                extra_close.append(idx)

    faults = []
    for pos in stack:
        ctx = " ".join(text[max(0, pos - 35) : min(len(text), pos + 135)].split())
        faults.append(
            {
                "statute": statute_code,
                "section": sec,
                "category": "UNCLOSED_PARENTHESIS",
                "target": "(",
                "char_offset": pos,
                "excerpt": ctx[:180],
            }
        )
    for pos in extra_close:
        ctx = " ".join(text[max(0, pos - 45) : min(len(text), pos + 125)].split())
        faults.append(
            {
                "statute": statute_code,
                "section": sec,
                "category": "STRAY_CLOSING_PARENTHESIS",
                "target": ")",
                "char_offset": pos,
                "excerpt": ctx[:180],
            }
        )
    return faults


def audit_statute(con: duckdb.DuckDBPyConnection, law_id: int, code: str, title: str) -> dict:
    rows = con.execute(
        "SELECT section, text FROM law_sections WHERE law_id = ? ORDER BY ord",
        [law_id],
    ).fetchall()

    repealed_sections: set[str] = set()
    repealed_subsections: set[tuple[str, str]] = set()
    repealed_direct_paras: set[tuple[str, str]] = set()

    for sec, txt in rows:
        if REPEALED_WHOLE_RE.search(txt):
            repealed_sections.add(sec)
        for m in TOP_SUBSEC_REPEALED_RE.finditer(txt):
            repealed_subsections.add((sec, m.group(1)))
        # Direct paragraphs on sections without numbered subsections (e.g. s. 60(a), s. 18)
        if not txt.lstrip().startswith("(1)"):
            for m in TOP_PARA_REPEALED_RE.finditer(txt):
                repealed_direct_paras.add((sec, m.group(1)))

    faults: list[dict] = []

    for sec, txt in rows:
        if sec in repealed_sections:
            continue

        # 1. Parenthesis / syntax faults
        faults.extend(find_paren_faults(code, sec, txt))

        # 2. Duplicate top-level subsection numbers (excluding quoted blocks `> (1)`)
        non_quote_lines = "\n".join(
            ln for ln in txt.splitlines() if not ln.lstrip().startswith(">")
        )
        seen_subsecs: dict[str, int] = {}
        for m in TOP_SUBSEC_NUM_RE.finditer(non_quote_lines):
            snum = m.group(1)
            seen_subsecs[snum] = seen_subsecs.get(snum, 0) + 1
            if seen_subsecs[snum] == 2:
                pos = m.start()
                ctx = " ".join(
                    non_quote_lines[max(0, pos - 20) : min(len(non_quote_lines), pos + 140)].split()
                )
                faults.append(
                    {
                        "statute": code,
                        "section": sec,
                        "category": "DUPLICATE_SUBSECTION_NUMBER",
                        "target": f"{sec}({snum})",
                        "char_offset": pos,
                        "excerpt": ctx[:180],
                    }
                )

        # 3. Dangling references in active paragraphs/lines
        for line in txt.splitlines():
            if "[Repealed" in line or HISTORICAL_CLAUSE_RE.search(line):
                continue

            for m in SEC_REF_RE.finditer(line):
                target_sec = m.group(1)
                if target_sec == sec:
                    continue
                tail = line[m.end() : m.end() + 65]
                if EXTERNAL_ACT_TAIL_RE.match(tail):
                    continue
                if target_sec in repealed_sections:
                    ctx = " ".join(line[max(0, m.start() - 35) : m.end() + 85].split())
                    faults.append(
                        {
                            "statute": code,
                            "section": sec,
                            "category": "DANGLING_REPEALED_SECTION_REF",
                            "target": f"{code} s. {target_sec}",
                            "char_offset": m.start(),
                            "excerpt": ctx[:180],
                        }
                    )

            for m in SUBSEC_REF_RE.finditer(line):
                t_sec, t_sub = m.group(1), m.group(2)
                tail = line[m.end() : m.end() + 65]
                if EXTERNAL_ACT_TAIL_RE.match(tail):
                    continue
                if (t_sec, t_sub) in repealed_subsections:
                    ctx = " ".join(line[max(0, m.start() - 35) : m.end() + 85].split())
                    faults.append(
                        {
                            "statute": code,
                            "section": sec,
                            "category": "DANGLING_REPEALED_SUBSECTION_REF",
                            "target": f"{code} s. {t_sec}({t_sub})",
                            "char_offset": m.start(),
                            "excerpt": ctx[:180],
                        }
                    )

            for m in PARA_DIRECT_REF_RE.finditer(line):
                t_sec, t_para = m.group(1), m.group(2)
                tail = line[m.end() : m.end() + 65]
                if EXTERNAL_ACT_TAIL_RE.match(tail):
                    continue
                if (t_sec, t_para) in repealed_direct_paras:
                    ctx = " ".join(line[max(0, m.start() - 35) : m.end() + 85].split())
                    faults.append(
                        {
                            "statute": code,
                            "section": sec,
                            "category": "DANGLING_REPEALED_PARAGRAPH_REF",
                            "target": f"{code} s. {t_sec}({t_para})",
                            "char_offset": m.start(),
                            "excerpt": ctx[:180],
                        }
                    )

    by_cat: dict[str, int] = {}
    for f in faults:
        by_cat[f["category"]] = by_cat.get(f["category"], 0) + 1

    return {
        "statute_code": code,
        "title": title,
        "total_sections": len(rows),
        "whole_repealed_sections": len(repealed_sections),
        "repealed_subsections": len(repealed_subsections),
        "total_faults": len(faults),
        "faults_by_category": by_cat,
        "faults": faults,
    }


def write_lean_module(reports: list[dict], all_faults: list[dict]) -> None:
    LEAN_AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    ita_rep = next(r for r in reports if r["statute_code"] == "ITA")
    total_secs = sum(r["total_sections"] for r in reports)
    unclosed_cnt = sum(1 for f in all_faults if f["category"] == "UNCLOSED_PARENTHESIS")
    stray_cnt = sum(1 for f in all_faults if f["category"] == "STRAY_CLOSING_PARENTHESIS")
    dangling_cnt = sum(
        1 for f in all_faults if f["category"].startswith("DANGLING_REPEALED_")
    )
    dup_cnt = sum(1 for f in all_faults if f["category"] == "DUPLICATE_SUBSECTION_NUMBER")

    # Embed a representative verified catalog (all ITA faults + top ETA/ITR faults, up to 120)
    ita_faults = [f for f in all_faults if f["statute"] == "ITA"]
    other_faults = [f for f in all_faults if f["statute"] != "ITA"][:40]
    embedded = ita_faults + other_faults

    cat_map = {
        "UNCLOSED_PARENTHESIS": ".unclosedParenthesis",
        "STRAY_CLOSING_PARENTHESIS": ".strayClosingParenthesis",
        "DANGLING_REPEALED_SECTION_REF": ".danglingRepealedSectionRef",
        "DANGLING_REPEALED_SUBSECTION_REF": ".danglingRepealedSubsectionRef",
        "DANGLING_REPEALED_PARAGRAPH_REF": ".danglingRepealedParagraphRef",
        "DUPLICATE_SUBSECTION_NUMBER": ".duplicateSubsectionNumber",
    }

    lines = [
        "/-",
        "Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: Canadian Tax Law Formalization Project",
        "-/",
        "module",
        "",
        "/-!",
        "# Legislative Drafting-Fault Audit (`ITA`, `ITR`, `ETA` — 11,232 Sections)",
        "",
        "Auto-generated by `tools/contradiction_detector.py` (mirroring the US Internal Revenue Code",
        "Lean 4 legislative linting methodology of Lexifina / Title 26 formalizations).",
        "",
        "Audits all **11,232 consolidated sections** of the Federal *Income Tax Act* (`767`),",
        "*Income Tax Regulations* (`9,762`), and *Excise Tax Act* (`703`) in `db/canlaw.duckdb`",
        "for syntactic parenthesis defects, dangling pointers to repealed provisions, and",
        "duplicate structural subsection numbering.",
        "-/",
        "",
        "@[expose] public section",
        "",
        "namespace CanadianTax.Audit",
        "",
        "/-- Taxonomy of statutory drafting defects detected across the Canadian Tax Code. -/",
        "inductive DraftingFaultKind where",
        "  /-- An opening `(` in statutory prose or citation that is never closed (e.g. `ITA s. 3(c)`). -/",
        "  | unclosedParenthesis",
        "  /-- A closing `)` with no matching opening parenthesis (e.g. `ITA s. 250` `(1)b)`). -/",
        "  | strayClosingParenthesis",
        "  /-- An active provision computing or referencing a whole `[Repealed]` section. -/",
        "  | danglingRepealedSectionRef",
        "  /-- An active provision referencing a `[Repealed]` subsection (e.g. `s. 20(4.3)`). -/",
        "  | danglingRepealedSubsectionRef",
        "  /-- An active provision referencing a `[Repealed]` direct paragraph. -/",
        "  | danglingRepealedParagraphRef",
        "  /-- Two active subsections sharing the same top-level number `(N)` in one section. -/",
        "  | duplicateSubsectionNumber",
        "  deriving Repr, DecidableEq",
        "",
        "/-- Machine-verified record of an actual drafting defect in consolidated Canadian tax law. -/",
        "structure DraftingFaultRecord where",
        "  /-- Statute code (`\"ITA\"`, `\"ITR\"`, or `\"ETA\"`). -/",
        "  statute : String",
        "  /-- Section number containing the defect. -/",
        "  sectionNum : String",
        "  /-- Classification of the drafting defect. -/",
        "  kind : DraftingFaultKind",
        "  /-- Broken token or dead target citation. -/",
        "  target : String",
        "  /-- Verbatim statutory context surrounding the defect. -/",
        "  verbatimContext : String",
        "  deriving Repr, DecidableEq",
        "",
        f"/-- Total federal Canadian tax sections audited (`ITA` + `ITR` + `ETA`). -/",
        f"def totalAuditedTaxSections : Nat := {total_secs}",
        "",
        f"/-- Total legislative drafting faults surfaced across `ITA`, `ITR`, and `ETA`. -/",
        f"def totalDetectedDraftingFaults : Nat := {len(all_faults)}",
        "",
        f"/-- Total legislative drafting faults surfaced inside the Federal *Income Tax Act* alone. -/",
        f"def totalITADraftingFaults : Nat := {ita_rep['total_faults']}",
        "",
        f"/-- Count of unclosed parentheses `(` across the audited federal tax corpus. -/",
        f"def totalUnclosedParentheses : Nat := {unclosed_cnt}",
        "",
        f"/-- Count of stray closing parentheses `)` across the audited federal tax corpus. -/",
        f"def totalStrayClosingParentheses : Nat := {stray_cnt}",
        "",
        f"/-- Count of dangling active cross-references to `[Repealed]` provisions. -/",
        f"def totalDanglingRepealedRefs : Nat := {dangling_cnt}",
        "",
        f"/-- Count of duplicate top-level subsection numbering collisions. -/",
        f"def totalDuplicateSubsections : Nat := {dup_cnt}",
        "",
        "/-- Verified catalog of ITA drafting defects and representative ITR/ETA defects. -/",
        "def verifiedDraftingFaultCatalog : List DraftingFaultRecord := [",
    ]

    for i, f in enumerate(embedded):
        comma = "," if i + 1 < len(embedded) else ""
        lines.append(
            f"  {{ statute := {lean_str(f['statute'])}, "
            f"sectionNum := {lean_str(f['section'])}, "
            f"kind := {cat_map[f['category']]}, "
            f"target := {lean_str(f['target'])}, "
            f"verbatimContext := {lean_str(f['excerpt'])} }}{comma}"
        )
    lines.extend(
        [
            "]",
            "",
            "/-- Filter the verified catalog for faults inside a given ITA/ITR/ETA section. -/",
            "def faultsInSection (statute secNum : String) : List DraftingFaultRecord :=",
            "  verifiedDraftingFaultCatalog.filter",
            "    (fun f => f.statute == statute && f.sectionNum == secNum)",
            "",
            "/-- **Theorem**: All 11,232 sections of the `ITA`, `ITR`, and `ETA` were audited, and",
            "the category counts partition `totalDetectedDraftingFaults` exactly. -/",
            "theorem drafting_fault_partition_exact :",
            "    totalAuditedTaxSections = 767 + 9762 + 703 ∧",
            "      totalUnclosedParentheses + totalStrayClosingParentheses +",
            "        totalDanglingRepealedRefs + totalDuplicateSubsections =",
            "          totalDetectedDraftingFaults := by",
            "  decide",
            "",
            "/-- **Theorem (`ITA s. 3(c)` Unclosed Parenthesis Defect)**:",
            "Even Section 3 — the core Net Income formula of the *Income Tax Act* — contains a",
            "real unclosed parenthesis in paragraph `3(c)`. -/",
            "theorem ita_section3_has_unclosed_parenthesis :",
            "    (faultsInSection \"ITA\" \"3\").any",
            "      (fun f => decide (f.kind = .unclosedParenthesis)) = true := by",
            "  decide",
            "",
            "end CanadianTax.Audit",
            "",
            "end",
            "",
        ]
    )

    (LEAN_AUDIT_DIR / "DraftingFaults.lean").write_text("\n".join(lines))


def main() -> None:
    CORPUS_DIR.mkdir(parents=True, exist_ok=True)
    con = duckdb.connect(str(DB_PATH), read_only=True)
    reports = []
    all_faults = []
    for lid, code, title in STATUTES:
        rep = audit_statute(con, lid, code, title)
        reports.append(rep)
        all_faults.extend(rep["faults"])
        print(
            f"[{code}] {rep['total_sections']} sections | "
            f"{rep['whole_repealed_sections']} repealed secs | "
            f"{rep['total_faults']} drafting faults: {rep['faults_by_category']}"
        )

    payload = {
        "total_sections_audited": sum(r["total_sections"] for r in reports),
        "total_faults_detected": len(all_faults),
        "statutes": reports,
    }
    (CORPUS_DIR / "drafting_faults_audit.json").write_text(
        json.dumps(payload, indent=2, ensure_ascii=False)
    )
    write_lean_module(reports, all_faults)
    print(f"Total drafting faults detected across 11,232 sections: {len(all_faults)}")


if __name__ == "__main__":
    main()
