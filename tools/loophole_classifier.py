"""Pattern Classifier for Statutory Anomalies, Cliffs & Loopholes (`loophole_classifier.py`).

Mirrors `tools/loophole_classifier.py` from the US Internal Revenue Code Lean 4 project.
Ingests `corpus/raw_loophole_candidates.json`, aggregates pattern frequencies, isolates
conflicts such as colliding `"Notwithstanding any other provision of this Act"` clauses
(where two distinct sections each claim absolute supremacy over *every* other section of the Act!),
and curates the verified canonical anomaly catalog linked to formal Lean 4 theorems in
`CanadianTaxLean/Audit/LoopholesAndAnomalies.lean`.
"""
from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CORPUS_DIR = ROOT / "corpus"


def main() -> None:
    raw = json.loads((CORPUS_DIR / "raw_loophole_candidates.json").read_text())
    counts = Counter((r["statute"], r["pattern"]) for r in raw)

    ita_notwithstanding = [
        r for r in raw
        if r["statute"] == "ITA" and r["pattern"] == "SUPREME_NOTWITHSTANDING_COLLISION"
    ]
    eta_notwithstanding = [
        r for r in raw
        if r["statute"] == "ETA" and r["pattern"] == "SUPREME_NOTWITHSTANDING_COLLISION"
    ]

    canonical_verified_anomalies = [
        {
            "id": "CAN-TAX-ANOM-01",
            "title": "ITA s. 69(1)(a)-(b) One-Sided Non-Arm's-Length Double-Taxation Trap",
            "class": "ASYMMETRIC_BASIS_DOUBLE_TAX",
            "sections": ["ITA s. 69(1)(a)", "ITA s. 69(1)(b)"],
            "lean_theorem": "CanadianTax.Audit.section69_one_sided_double_taxation_trap",
            "mechanism": (
                "When a vendor sells property to a non-arm's-length purchaser for price P < FMV "
                "(but not by way of gift inter vivos), s. 69(1)(b)(i) deems the vendor's proceeds "
                "to be FMV, taxing (FMV - ACB_vendor) immediately. However, s. 69(1)(a) only "
                "reduces a purchaser's cost when P > FMV and does NOT bump the purchaser's ACB up "
                "from P to FMV (unlike gifts under s. 69(1)(c)), causing the slice (FMV - P) to be "
                "taxed TWICE when the purchaser later resells at FMV!"
            ),
        },
        {
            "id": "CAN-TAX-ANOM-02",
            "title": "Supreme 'Notwithstanding Any Other Provision of This Act' Priority Collision",
            "class": "SUPREME_OVERRIDE_PARADOX",
            "sections": [r["section"] for r in ita_notwithstanding[:12]],
            "lean_theorem": "CanadianTax.Audit.mutual_supreme_notwithstanding_inconsistency",
            "mechanism": (
                f"{len(ita_notwithstanding)} distinct active sections of the Income Tax Act "
                f"(including s. 127.5 AMT, s. 245(7) GAAR, s. 250(5) treaty non-residency, etc.) "
                "each declare 'Notwithstanding any other provision of this Act', creating an "
                "unranked cycle of total dominance whenever two such sections produce distinct "
                "outcomes on the same taxpayer-year without an explicit tie-breaker."
            ),
        },
        {
            "id": "CAN-TAX-ANOM-03",
            "title": "ITA s. 20(16) Single-Dollar Retaining-Asset Terminal Loss Deferral Lever",
            "class": "ASSET_PRESENCE_TIMING_LEVER",
            "sections": ["ITA s. 20(16)", "ITA s. 13(1)"],
            "lean_theorem": "CanadianTax.Audit.retaining_nominal_asset_blocks_terminal_loss",
            "mechanism": (
                "Under s. 20(16), a positive remaining UCC balance after disposing of depreciated "
                "assets is 100% deductible as a terminal loss ONLY if the taxpayer owns ZERO "
                "property of that class at year-end. Acquiring or retaining a $1 tool in the same "
                "class converts an immediate 100% terminal loss into a slow declining-balance CCA "
                "stream (or selectively defers a loss out of a low-bracket/expiring-credit year)."
            ),
        },
        {
            "id": "CAN-TAX-ANOM-04",
            "title": "ITA s. 3(c) + s. 111(8) Subdivision E Deduction Evaporation Trap",
            "class": "DEDUCTION_EVAPORATION_TRAP",
            "sections": ["ITA s. 3(c)", "ITA s. 60", "ITA s. 62", "ITA s. 63", "ITA s. 111(8)"],
            "lean_theorem": "CanadianTax.subdivision_e_wasted_deduction_trap",
            "mechanism": (
                "Because s. 111(8) computes non-capital loss as E - F where F = step3c = "
                "max(0, 3a + 3b - SubdivE), any Subdivision E deduction (childcare, support, etc.) "
                "exceeding 3a + 3b is truncated to 0 before s. 111(8) sees it and permanently "
                "vanishes instead of generating a 20-year non-capital loss carryforward."
            ),
        },
        {
            "id": "CAN-TAX-ANOM-05",
            "title": "ITA s. 54 Day-30 vs. Day-31 Superficial Loss Timing Cliff & Planning Window",
            "class": "TIMING_WINDOW_DISCONTINUITY",
            "sections": ["ITA s. 54", "ITA s. 40(2)(g)(i)", "ITA s. 53(1)(f)"],
            "lean_theorem": "CanadianTax.day_31_repurchase_not_superficial",
            "mechanism": (
                "Repurchasing identical shares at day +30 denies 100% of the capital loss in the "
                "current year; waiting 24 hours until day +31 realizes 100% of the loss immediately."
            ),
        },
        {
            "id": "CAN-TAX-ANOM-06",
            "title": "ITA s. 118(1.1) 4th-Bracket Hidden Marginal Tax Rate Surcharge",
            "class": "PHASEOUT_MARGINAL_SURCHARGE",
            "sections": ["ITA s. 117(2)(d)", "ITA s. 118(1.1)"],
            "lean_theorem": "CanadianTax.bpa_clawback_hidden_marginal_rate",
            "mechanism": (
                "Clawing back the $2,702 enhanced Basic Personal Amount across [$177,882, $253,414] "
                "raises the true federal marginal rate inside the 29% 4th bracket to "
                "557,123 / 1,888,300 (~29.5008%)."
            ),
        },
    ]

    summary = {
        "total_raw_sites_flagged": len(raw),
        "pattern_breakdown": [
            {"statute": st, "pattern": pat, "section_count": cnt}
            for (st, pat), cnt in sorted(counts.items(), key=lambda x: -x[1])
        ],
        "ita_supreme_notwithstanding_sections": [r["section"] for r in ita_notwithstanding],
        "eta_supreme_notwithstanding_sections": [r["section"] for r in eta_notwithstanding],
        "canonical_verified_anomalies": canonical_verified_anomalies,
    }
    (CORPUS_DIR / "statutory_loopholes_catalog.json").write_text(
        json.dumps(summary, indent=2, ensure_ascii=False)
    )
    print("Classified statutory cliffs, override collisions & loopholes:")
    for item in summary["pattern_breakdown"]:
        print(f"  {item['statute']} | {item['pattern']:40s} : {item['section_count']} sections")
    print(
        f"  ITA 'Notwithstanding any other provision of this Act' collisions: "
        f"{len(ita_notwithstanding)} sections -> {summary['ita_supreme_notwithstanding_sections'][:15]}"
    )


if __name__ == "__main__":
    main()
