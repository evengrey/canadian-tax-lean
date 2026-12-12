# `canadian-tax-lean`: US-IRC-Style Formal Verification of Canadian Tax Law in Lean 4 + Mathlib

A zero-`sorry`, zero-warning **Lean 4 (`v4.36.0`) + Mathlib4** formalization, statutory compiler, legislative linter, loophole detector, CRA Form T1 evaluator, and Tax Court case recreation suite for the **Canadian Tax Code**, adapting the methodology used to formalize and audit the US Internal Revenue Code (Title 26) in Lean 4 (`lexifina/lean-us-law`, `lean-us-tax-code`, `emmilco/us-tax-model`, and Sarah Lawsky / Catala statutory formalization).

---

## Architecture (Mapped 1-to-1 from US IRS Lean 4 Formalizations)

```text
canadian-tax-lean/
├── CanadianTaxLean/
│   ├── TaxCode/                       # 100% Section Coverage of Federal ITA (767 sections)
│   │   ├── Types.lean                 # Typed statutory AST & section specification records
│   │   ├── Batch1.lean .. Batch4.lean # Consolidated ITA ss. 1 through 265
│   │   └── Registry.lean              # Global coverage, binary-search cross-ref closure & 61-way override proofs
│   ├── Common/
│   │   └── Currency.lean              # Exact integer-cent atoms & rounding/proration proofs (emmilco/us-tax-model style)
│   ├── T1Form/
│   │   └── ScheduleT1.lean            # CRA T1 General Return (Lines 10100–42000) & Form-vs-Statute divergence proofs
│   ├── Audit/
│   │   ├── DraftingFaults.lean        # Machine-verified catalog of 67 real drafting faults across 11,232 sections
│   │   ├── DependencyGraph.lean       # Tarjan SCC proof (443-section circular core, 544 mutual 2-cycles)
│   │   └── LoopholesAndAnomalies.lean # Formal proofs of ITA s. 69(1) double taxation, supreme override paradox, s. 20(16) lever
│   ├── CaseLaw/
│   │   └── TCCRecreations.lean        # Machine-checked recreations of Canada Trustco, Stewart, Royal Winnipeg Ballet, Connor Homes, Singleton
│   ├── Basic.lean                     # Exact rational currency (ℚ) & ITA s. 257 Jordan truncation algebra
│   ├── Residency.lean                 # Part I charging regimes (ss. 2, 114, 115, 250(1), 250(5))
│   ├── Sources.lean                   # Employment (ss. 5–8), Business/Property (ss. 9, 12, 18), CCA/Recapture/Terminal Loss
│   ├── CapitalGains.lean              # Capital gains (ss. 38–40), Principal Residence (+1 & non-resident rules), Superficial Losses
│   ├── Section3.lean                  # ITA s. 3(a)–(f) Division B Net Income & s. 111(8) loss-carryforward duality
│   ├── TaxComputation.lean            # Div C (s. 111(1.1)), 5-bracket s. 117(2), BPA clawback, Dividend Integration, AMT
│   ├── RegisteredPlans.lean           # RRSP (ss. 146, 204.1/204.2), Spousal RRSP (s. 146(8.3)), RRIF, TFSA (s. 207.01), FHSA
│   ├── Pensions.lean                  # CPP base/enhanced (ss. 60(e), 118.7), OAS clawback + s. 60(w), s. 60.03 Pension Splitting
│   ├── FamilyBenefits.lean            # CCB & CDB (s. 122.61), CWB (s. 122.7), GST Credit (s. 122.5), 57% federal EMTR stacking
│   ├── JudicialTests.lean             # Modernized GAAR (s. 245(0.1)–(5.2)), Stewart, Sagaz / Connor Homes
│   ├── ExciseTax.lean                 # Federal GST/HST (ETA Part IX, ss. 165, 169, 225) multi-stage VAT telescoping
│   └── Corpus.lean                    # Empirical provenance (57 provisions) & 8,149 Tax Court of Canada litigation metrics
├── FINDINGS.md                        # Full technical monograph: legislative defects, anomalies, theorems & TCC analysis
├── forms/
│   └── cra_t1_return.yaml             # Machine-checkable CRA T1 return line specification
├── tools/                             # US-IRC-style Legislative Auditing & Loophole Discovery Suite
│   ├── contradiction_detector.py      # Audits 11,232 ITA/ITR/ETA sections for unclosed parens & dead [Repealed] refs
│   ├── dependency_analyzer.py         # Tarjan SCC circularity & legislative amendment blast-radius analyzer
│   ├── safe_loophole_finder.py        # Scans statutory text for cliffs, notwithstanding collisions & one-sided deeming
│   ├── loophole_classifier.py         # Classifies 426 cliff/override sites & links canonical Lean 4 anomaly proofs
│   └── generate_ita_taxcode.py        # Compiles all 767 consolidated ITA sections into CanadianTaxLean/TaxCode/
├── scripts/
│   └── extract_tax_corpus.py          # Extracts 124 Canadian tax statutes & 8,149 TCC cases from ../db/canlaw.duckdb
└── Main.lean                          # Executable CLI verifier (`lake exe canadian-tax`)
```

---

## Key Empirical & Formal Findings in the Canadian Tax Code

1. **67 Real Legislative Drafting Defects Across 11,232 Federal Tax Sections (`ITA`, `ITR`, `ETA`)**:
   - **30 Unclosed Parentheses** (`29` in the *Income Tax Act*, `1` in *Income Tax Regulations*), including an unclosed parenthesis right inside **Section 3(c)** of the *Income Tax Act* (`"(except to the extent that those deductions, if any, have been taken into account in determining the total referred to in paragraph (a), and"`), four unclosed parentheses in **Section 63** (Child Care Expenses), and malformed tokens such as `(b the` (`s. 12.4`), `paragraph 60(l;` (`s. 18`), and `(as defined in subsection (13(21))` (`s. 81`).
   - **33 Dangling Active Cross-References to `[Repealed]` Provisions** (excluding historical `"as it read"` savings clauses), such as `ITA s. 125.3` still computing `"the amount determined under section 123.2"` (repealed), `ITA s. 96` citing `section 34` (repealed), `ITA s. 110.6` internally citing `subsections 110.6(3)` and `110.6(12)` (both repealed), and `ITA s. 126` citing `subsection 123.4(3)` (repealed).
   - **3 Stray Closing Parentheses** (e.g. `paragraph (1)b)` in `ITA s. 250`) and **1 Duplicate Top-Level Subsection Number** in the *Excise Tax Act*.
2. **Macro-Circularity & 61-Way Supreme `"Notwithstanding"` Paradox**:
   - Tarjan SCC analysis proves **443 of 717 active ITA sections (61.8%)** belong to a single mutually reachable circular component with **544 direct 2-section mutual loops (`s. A ↔ s. B`)**.
   - **61 distinct active ITA sections** simultaneously declare `"Notwithstanding any other provision of this Act"`; `supreme_notwithstanding_priority_impossibility` proves no single-valued evaluator can satisfy two colliding supreme provisions without extrastatutory meta-rules.
3. **Formally Proved Statutory Traps & Form-vs-Statute Divergences**:
   - **`ITA s. 69(1)` Discounted Family Sale Double-Taxation Proof**: Selling an appreciated asset (`ACB ≤ P < FMV`) to a non-arm's-length child taxes `(FMV - P)` *twice*, whereas gifting it outright for `$0` (`s. 69(1)(c)`) eliminates `100%` of the double taxation.
   - **CRA Form T1 `Line 15000` vs. `ITA s. 3(c)–(d)` & `s. 111(8)` Divergence Proof**: Naive T1 `Line 15000` netting of business/rental losses prior to Subdivision E deductions destroys 20-year `s. 111(8)` non-capital loss carryforwards that Parliament's `s. 3(c) → s. 3(d)` ordering preserves.

---

## Building & Running

```bash
export PATH="$HOME/.elan/bin:$PATH"
cd path/to/canadian-tax-lean

# Run full legislative audit & regenerate Lean registries from ../db/canlaw.duckdb
../.venv/bin/python scripts/extract_tax_corpus.py
../.venv/bin/python tools/contradiction_detector.py
../.venv/bin/python tools/dependency_analyzer.py
../.venv/bin/python tools/safe_loophole_finder.py
../.venv/bin/python tools/loophole_classifier.py
../.venv/bin/python tools/generate_ita_taxcode.py

# Verify all formal proofs & run CLI suite
lake build
lake exe canadian-tax
```
