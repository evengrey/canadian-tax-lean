# Formally Verifying the Canadian Tax Code in Lean 4 + Mathlib4: Legislative Defects, Statutory Anomalies, Registered Plans, Family Benefits & Tax Court Jurisprudence

**Repository:** `canadian-tax-lean` · **Toolchain:** Lean `v4.36.0` + Mathlib4 (`0 sorry`, `0 warnings`)  
**Empirical Corpus:** Consolidated Federal & Provincial Tax Statutes (`124` instruments; `11,232` audited federal sections across the *Income Tax Act*, *Income Tax Regulations*, and *Excise Tax Act*) + `8,149` Full-Text Tax Court of Canada Decisions (`2003–2026`, A2AJ Canadian Legal Data)

---

## Executive Summary

Applying interactive theorem proving (**Lean 4 + Mathlib4**) to the Canadian Tax Code exposes both **syntactic/referential defects in Parliament's consolidated text** and **deep algebraic properties, statutory traps, and form-vs-statute divergences** that traditional tax calculators and sample-based testing cannot prove universally.

Across **19 compiled Lean 4 modules** (`57` formalized *Income Tax Act* and *Excise Tax Act* provisions + `100%` structural coverage of all `767` sections of the Federal *Income Tax Act*), this project establishes:

1. **67 Legislative Drafting Defects** across `11,232` sections of the *Income Tax Act* (`ITA`), *Income Tax Regulations* (`ITR`), and *Excise Tax Act* (`ETA`) — including **30 unclosed parentheses** (notably inside **Section 3(c)** itself and four times in **Section 63**), **33 dangling active cross-references to `[Repealed]` sections/subsections**, **3 stray closing parentheses**, **1 duplicate top-level subsection number** in the *ETA*, plus typographical consolidation errors (such as `"commmon-law"` in `ITA s. 180.2(2)`).
2. **Macro-Circularity & 61-Way `"Notwithstanding"` Priority Paradox**: Tarjan Strongly Connected Components (SCC) analysis proves **443 of 717 active *ITA* sections (`61.8%`)** belong to a single mutually reachable circular component containing **544 direct 2-section mutual loops (`s. A ↔ s. B`)**, while **61 distinct active *ITA* sections** simultaneously assert `"Notwithstanding any other provision of this Act"` (`supreme_notwithstanding_priority_impossibility`).
3. **CRA Form T1 vs. `ITA s. 3(c)–(d)` & `s. 111(8)` Divergence**: Formal proof (`cra_t1_naive_line15000_diverges_from_ita_s3_loss_carryforward`) that naive T1 `Line 15000` netting of business/rental losses prior to Subdivision E deductions illegally destroys 20-year `ITA s. 111(8)` non-capital loss carryforwards that Parliament's `s. 3(c) → s. 3(d)` ordering preserves.
4. **Substantive Tax Traps & Planning Arbitrages Proved Universally Over `ℚ`**:
   - **`ITA s. 69(1)(a)–(c)` Family Transfer Paradox**: Selling an appreciated asset (`ACB ≤ P < FMV`) to a non-arm's-length child taxes `(FMV - P)` **twice**, whereas gifting the same asset for `$0` eliminates `100%` of the double taxation (`section69_outright_gift_strictly_dominates_discounted_sale`).
   - **Registered Shelter Mechanics (`RRSP`, `Spousal RRSP`, `RRIF`, `TFSA`, `FHSA`)**: Proves the multi-period `RRSP = TFSA` constant-rate equivalence and `FHSA` strict dominance theorem (`registered_shelter_fundamental_equivalence_and_dominance`), the **`ITA s. 204.2(1.1)` Age-18 `$2,000` RRSP Buffer Exclusion** (`rrsp_age18_lacks_2000_overcontribution_buffer`), and the **`ITA s. 207.01(1)` Variable `E` TFSA Same-Year Re-Contribution Trap** (`tfsa_same_year_withdrawal_before_recontribution_trap`).
   - **Pensions, CPP & `OAS` Clawback Dampening**: Proves that because `ITA s. 60(w)` deducts the `15%` Part I.2 `s. 180.2` OAS Recovery Tax from Division B Net Income (while `s. 180.2(1)` excludes `s. 60(w)` to break circularity), the true combined federal marginal rate in the OAS recovery band is **`m + 0.15(1 - m)` — strictly less than `m + 0.15`** (`oas_clawback_s60w_dampened_marginal_rate`). Also proves universal continuous `ℚ`-convexity of `ITA s. 117(2)` under `ITA s. 60.03` spousal pension splitting (`federalTax_pension_split_never_increases_couple_tax`).
   - **Canada Child Benefit (`ITA s. 122.61`), `CWB` (`s. 122.7`) & `GST Credit` (`s. 122.5`)**: Proves symbolically over `ℚ` for **all** eligible family sizes (`1`, `2`, `3`, `4+` children) that two-year income bunching around the Tier-2 threshold strictly beats smooth equal income (`ccb_universal_kink_bunching_beats_smoothing`), proves the **RRSP → CCB Super-Multiplier** (`up to +23%` tax-free CCB boost per `$1` of RRSP contribution on top of marginal income tax savings), and proves **`57%` federal-only Effective Marginal Tax Rate (`EMTR`) stacking** (`14%` Bracket 1 + `23%` CCB + `15%` CWB + `5%` GST credit) before any provincial tax or payroll contribution!

---

## Part I — Legislative Linting & Graph Audit (`11,232` Sections)

| Statute | Sections | Whole Repealed | Surfaced Drafting Faults | Breakdown |
|---|---:|---:|---:|---|
| **Income Tax Act** (`RSC 1985, c 1 (5th Supp)`) | 767 | 50 | **57** | 29 unclosed `(`, 2 stray `)`, 12 dead section refs, 13 dead subsection refs, 1 dead paragraph ref |
| **Income Tax Regulations** (`CRC, c 945`) | 9,762 | 71 | **2** | 1 unclosed `(` (`Schedule II`), 1 stray `)` (`s. 3100`) |
| **Excise Tax Act** (`RSC 1985, c E-15`) | 703 | 52 | **8** | 6 dead section refs, 1 dead subsection ref, 1 duplicate subsection number |
| **Total Audited** | **11,232** | **173** | **67** | Verified in `CanadianTaxLean/Audit/DraftingFaults.lean` |

### Notable Surfaced Drafting Defects in the *Income Tax Act*
1. **Unclosed Parenthesis in `ITA s. 3(c)` (Core Net Income Rule)**:
   > *"...exceeds the total of the deductions permitted by Subdivision E in computing the taxpayer’s income for the year `(except` to the extent that those deductions, if any, have been taken into account in determining the total referred to in paragraph `(a)`, and"* — `(a)` is closed, leaving `(except...` unclosed.
2. **Four Unclosed Parentheses in `ITA s. 63` (Child Care Expenses)**:
   > *"`(on` the assumption that both incomes are computed without reference to this section and paragraphs `60(v.1)` and `60(w)`, ..."* — repeated four times across `s. 63`.
3. **Malformed Citation Tokens**:
   - `ITA s. 12.4`: `"exceeds (b the total of all amounts..."`
   - `ITA s. 18`: `"by virtue of paragraph 60(l;"`
   - `ITA s. 55`: `"received by the transferee corporation on the (distribution)"` (`×3`)
   - `ITA s. 81`: `"(as defined in subsection (13(21)),"`
   - `ITA s. 250`: `"a person described in paragraph (1)b), (c) or (d)"`
4. **Dangling Active References to `[Repealed]` Provisions**:
   - `ITA s. 125.3`: Active corporate formula computing *"the amount determined under section 123.2 in respect of the corporation for the year"* (`s. 123.2` corporate surtax is `[Repealed]`).
   - `ITA s. 96` (Partnerships): Active list citing `section 34` (`[Repealed]`).
   - `ITA s. 110.6` (Lifetime Capital Gains Exemption): Active clauses internally citing `subsection 110.6(3)` and `subsection 110.6(12)` (both `[Repealed]` inside `s. 110.6` itself).
   - `ITA s. 126` (Foreign Tax Credit): Active definition citing `subsection 123.4(3)` (`[Repealed]`).
   - `ITA ss. 12, 55, 89`: Active formulas citing `subsection 20(4.3)` (`[Repealed]`).

---

## Part II — Complete Catalogue of Formalized Modules & Key Theorems

| Module | Primary Provisions | Core Machine-Checked Theorems |
|---|---|---|
| `Basic.lean` | `ITA ss. 248, 251, 257` | `excess_sub_excess`, `excess_mul_excess_swap`, `related_not_arms_length` |
| `Common/Currency.lean` | Exact-cent atoms (`ℤ`) | `roundToWholeDollarCents_idem`, `roundToWholeDollarCents_error_le_50`, `prorateFloorCents_bounds` |
| `Residency.lean` | `ITA ss. 2, 114, 115, 250` | `treaty_tiebreaker_overrides_sojourning`, `sojourner_183_days_taxed_worldwide`, `nonresident_zero_base_without_canadian_nexus` |
| `Sources.lean` | `ITA ss. 5–20`, `ITR s. 1100` | `employment_section8_2_deduction_bar`, `recapture_mul_terminalLoss_zero`, `closingUCC_nonneg`, `cca_two_period_complete_lifecycle_conservation` |
| `CapitalGains.lean` | `ITA ss. 38–40, 53, 54` | `pre_plus_one_full_exemption`, `pre_nonresident_acquisition_residual_gain`, `day_31_repurchase_not_superficial`, `superficial_loss_basis_conservation` |
| `Section3.lean` | `ITA ss. 3(a)–(f), 111(8)` | `capital_loss_ringfencing_theorem`, `abil_escape_valve_theorem`, `subdivision_e_wasted_deduction_trap`, `section3_master_conservation_law` |
| `TaxComputation.lean` | `ITA ss. 82, 110–127.52` | `federalTaxLiteral_eq_federalTax`, `no_bracket_cliff_after_tax_strict_increase`, `progressive_average_tax_rate_monotone`, `bpa_clawback_hidden_marginal_rate`, `corporate_personal_dividend_integration_neutrality` |
| `RegisteredPlans.lean` | `ITA ss. 146–146.6, 204.1–207.02` | `rrsp_age18_lacks_2000_overcontribution_buffer`, `spousal_rrsp_conservation_and_three_year_rule`, `rrif_pre71_factor_strictly_increasing`, `tfsa_same_year_withdrawal_before_recontribution_trap`, `registered_shelter_fundamental_equivalence_and_dominance` |
| `Pensions.lean` | `ITA ss. 60(e)/(w), 60.03, 118(3), 118.7, 180.2` | `enhanced_cpp_deduction_beats_base_credit_above_first_bracket`, `oas_clawback_s60w_dampened_marginal_rate`, `federalTax_pension_split_never_increases_couple_tax`, `pension_splitting_doubles_s118_3_pension_credit` |
| `FamilyBenefits.lean` | `ITA ss. 122.5, 122.61, 122.7` | `ccb_statutory_tier_junction_exact`, `ccb_antitone_in_afni`, `ccb_universal_kink_bunching_beats_smoothing`, `rrsp_ccb_super_multiplier_theorem`, `federal_only_emtr_stacking_57pct` |
| `T1Form/ScheduleT1.lean` | CRA Form T1 (`10100–42000`) | `cra_t1_agrees_with_ita_section3_on_positive_sources`, `cra_t1_naive_line15000_diverges_from_ita_s3_loss_carryforward` |
| `JudicialTests.lean` | `ITA ss. 5, 9, 163(2), 245` | `bona_fide_purpose_defeats_gaar`, `disclosure_eliminates_gaar_penalty`, `gross_negligence_penalty_absorbs_gaar_penalty`, `stewart_subsumes_and_strictly_relaxes_moldowan`, `worker_reclassification_income_jump` |
| `CaseLaw/TCCRecreations.lean` | Top SCC/FCA/TCC Authorities | `canada_trustco_vs_modern_economic_substance_recreation`, `stewart_2002_scc_46_recreation`, `royal_winnipeg_ballet_vs_connor_homes_recreation`, `singleton_shuffle_2001_scc_61_recreation` |
| `ExciseTax.lean` | `ETA ss. 165, 169, 225` | `gst_supply_chain_neutrality`, `zero_rated_vs_exempt_tax_burden` |
| `TaxCode/Registry.lean` | All `767` *ITA* Sections | `ita_full_767_section_coverage`, `ita_all_normalized_crossrefs_resolve`, `ita_61_supreme_notwithstanding_sections` |
| `Audit/LoopholesAndAnomalies.lean` | `ITA ss. 20(16), 69(1)` | `section69_under_fmv_sale_double_taxation`, `section69_outright_gift_strictly_dominates_discounted_sale`, `supreme_notwithstanding_priority_impossibility`, `retaining_asset_defers_terminal_loss` |

---

## Part III — Empirical Tax Court of Canada (`TCC`) Analysis (`8,149` Decisions)

Scanning all **8,149 full-text Tax Court of Canada rulings** (`206.5 MB`, `2003–2026`) in A2AJ reveals:
- **Most Frequently Litigated *ITA* Sections**: `s. 5` (`1,479` cases), `s. 6` (`1,177`), `s. 3` (`1,119`), `s. 2` (`940`), `s. 18` (`915`), `s. 8` (`874`), `s. 9` (`855`), `s. 12` (`804`), `s. 15` (`794`), `s. 152` (`772`).
- **Top 5 Cited Judicial Authorities in the Tax Court of Canada**:
  1. *Canada Trustco Mortgage Co. v. Canada*, `2005 SCC 54` (`199` TCC citations — GAAR `s. 245`)
  2. *671122 Ontario Ltd. v. Sagaz Industries Canada Inc.*, `2001 SCC 59` (`157` TCC citations — Employee vs. Contractor)
  3. *Stewart v. Canada*, `2002 SCC 46` (`109` TCC citations — Source of Income `s. 9`)
  4. *Royal Winnipeg Ballet v. Canada (M.N.R.)*, `2006 FCA 87` (`105` TCC citations — Mutual Intent in Worker Classification)
  5. *1392644 Ontario Inc. (Connor Homes) v. Canada*, `2013 FCA 85` (`100` TCC citations — Two-Step Worker Classification)

---

## Part IV — Relation to Prior & Concurrent Work

This project complements and extends concurrent Lean 4 legal/tax formalization initiatives:
- **[`lexifina/lean-us-law`](https://github.com/lexifina/lean-us-law)** & **[`emmilco/us-tax-model`](https://github.com/emmilco/us-tax-model)**: Pioneered legislative cross-reference auditing of the US Internal Revenue Code (Title 26) and exact-cent IRS Form 1040 verification in Lean 4.
- **[`richardsondx/lean-canadian-law`](https://github.com/richardsondx/lean-canadian-law)** *(Dec 2026)*: Converts official LIMS XML across 11,748 Canadian federal instruments for tagged `<XRef>` checking and pilots the Canada Workers Benefit (`ss. 122.7–122.72`).
- **[`lexifina/lean-tax-models` (`CaTax`)](https://github.com/lexifina/lean-tax-models)** *(Nov–Dec 2026)*: Models 2022–2026 Federal + Ontario personal household tax and benefit schedules in integer cents.
- **Distinct Contributions of `canadian-tax-lean`**: Combines **Mathlib4 continuous exact-rational (`ℚ`) theorems** across business/property depreciation (`CCA`/recapture/terminal loss), capital gains (`PRE +1`, superficial losses, `s. 69(1)` double taxation), `s. 3 ↔ s. 111(8)` Jordan loss duality, corporate–personal dividend integration, `RRSP`/`Spousal RRSP`/`RRIF`/`TFSA`/`FHSA` shelter and penalty-tax dynamics, `s. 180.2 + s. 60(w)` dampened OAS clawbacks, universal `CCB` kink-bunching & `RRSP-CCB` multiplier proofs, CRA Form T1 vs. `ITA s. 3` loss-carryforward divergence, `Excise Tax Act` Part IX multi-stage GST/HST telescoping, syntactic parenthesis & 61-way `"Notwithstanding"` auditing across `11,232` sections, and empirical integration with **`8,149` Tax Court of Canada decisions**.
