"""Automated Statutory Loophole, Threshold-Cliff & Asymmetry Scanner (`safe_loophole_finder.py`).

Mirrors `tools/safe_loophole_finder.py` from the US Internal Revenue Code (Title 26) Lean 4
formalization pipeline. Scans all 767 sections of the Canadian Income Tax Act and 703 sections
of the Excise Tax Act in `db/canlaw.duckdb` for structural vulnerability patterns:

  1. HARD_THRESHOLD_NOTCH ("Tax Cliffs"): Binary `if X >= T then full_consequence` predicates
     without gradual phase-out formulas (e.g., 183-day residency cliff, >50% control cliff,
     90% "all or substantially all" ITC/QSBC cliff, $50,000 / $10M / 30-day cliffs).
  2. ONE_SIDED_DEEMED_VALUATION: Non-arm's-length deeming rules that adjust one party's proceeds
     or cost without a symmetric mirror adjustment to the counterparty (e.g., ITA s. 69(1)(a)-(b)).
  3. FLOOR_TRUNCATION_ASYMMETRY: Algebraic formulas subject to ITA s. 257 nil-clamping where
     excess deductions evaporate rather than entering s. 111(8) loss carryforwards.
  4. OVERLAPPING_DEEMING_COLLISION: Sections containing multiple `notwithstanding` overrides
     that can collide when both provisions declare `Notwithstanding any other provision of this Act`.
  5. ASSET_PRESENCE_TIMING_LEVER: Pool/class rules gated on year-end ownership of at least one
     property (`no property of that class`, e.g., ITA s. 20(16) terminal loss vs s. 13(1)).

Outputs raw findings to `corpus/raw_loophole_candidates.json` for `tools/loophole_classifier.py`.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
import duckdb

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT.parent / "db" / "canlaw.duckdb"
CORPUS_DIR = ROOT / "corpus"

PATTERNS = {
    "SUPREME_NOTWITHSTANDING_COLLISION": re.compile(
        r"\bnotwithstanding\s+any\s+other\s+provision\s+of\s+this\s+Act\b",
        re.IGNORECASE,
    ),
    "ALL_OR_SUBSTANTIALLY_ALL_90PCT_CLIFF": re.compile(
        r"\ball\s+or\s+substantially\s+all\b",
        re.IGNORECASE,
    ),
    "DAY_COUNT_BINARY_WINDOW": re.compile(
        r"\b(30|60|90|180|183|365)\s+days\b",
        re.IGNORECASE,
    ),
    "ONE_SIDED_FMV_DEEMING": re.compile(
        r"\bdeemed\s+to\s+have\s+(?:received\s+proceeds\s+of\s+disposition|acquired\s+it\s+at\s+a\s+cost)\s+equal\s+to\b",
        re.IGNORECASE,
    ),
    "EMPTY_CLASS_YEAR_END_GATE": re.compile(
        r"\bat\s+the\s+end\s+of\s+the\s+year,\s+the\s+taxpayer\s+owns\s+no\s+property\s+of\s+that\s+class\b",
        re.IGNORECASE,
    ),
    "DEEMED_NIL_TRUNCATION": re.compile(
        r"\bdeemed\s+to\s+be\s+nil\b",
        re.IGNORECASE,
    ),
}


def scan_act(con: duckdb.DuckDBPyConnection, law_id: int, code: str) -> list[dict]:
    rows = con.execute(
        "SELECT section, text FROM law_sections WHERE law_id = ? ORDER BY ord",
        [law_id],
    ).fetchall()
    findings: list[dict] = []
    for sec, txt in rows:
        if txt.lstrip().startswith("[Repealed"):
            continue
        for pat_name, rx in PATTERNS.items():
            matches = list(rx.finditer(txt))
            if not matches:
                continue
            first = matches[0]
            excerpt = " ".join(
                txt[max(0, first.start() - 45) : min(len(txt), first.end() + 125)].split()
            )
            findings.append(
                {
                    "statute": code,
                    "section": sec,
                    "pattern": pat_name,
                    "occurrences_in_section": len(matches),
                    "sample_excerpt": excerpt[:200],
                }
            )
    return findings


def main() -> None:
    CORPUS_DIR.mkdir(parents=True, exist_ok=True)
    con = duckdb.connect(str(DB_PATH), read_only=True)
    ita_findings = scan_act(con, 1045, "ITA")
    eta_findings = scan_act(con, 1148, "ETA")
    all_findings = ita_findings + eta_findings
    out = CORPUS_DIR / "raw_loophole_candidates.json"
    out.write_text(json.dumps(all_findings, indent=2, ensure_ascii=False))
    print(
        f"Scanned ITA + ETA: {len(all_findings)} structural cliff/override/asymmetry sites "
        f"({len(ita_findings)} ITA, {len(eta_findings)} ETA)."
    )


if __name__ == "__main__":
    main()
