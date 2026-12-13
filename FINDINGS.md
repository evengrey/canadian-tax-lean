# Formally Verifying the Canadian Tax Code in Lean 4 + Mathlib4: Bilingual LIMS XML Provenance, Defeasible Rules, Standalone CRA Worksheet Refinement & Multi-Oracle Auditing

**Repository:** `canadian-tax-lean` (`v0.2.0` — `CanTax v2` + Legacy `CanadianTaxLean v1`) · **Toolchain:** Lean `v4.36.0` + Mathlib4 (`0 sorry`, `0 warnings`, `0 native_decide`)  
**Authoritative Statutory Corpus:** Official Justice Canada Bilingual LIMS XML (`I-3.3.xml` EN & FR, `C.R.C., c. 945` ITR, `E-15.xml` ETA; consolidation `2026-11-12` + `2025-02-18` historical point-in-time replay) + `8,149` Full-Text Tax Court of Canada Decisions (`db/canlaw.duckdb`)

---

## Executive Summary (`CanTax v2` Proof-Carrying Architecture)

Following a three-round peer architectural and post-build audit (**Gemini + Claude Code + OpenAI GPT `gpt-5.6-luna`**), `CanTax v2` (`CanTax/`) implements an 8-layer, **proof-carrying 6-gate (`G1–G6`) statutory verification engine and Dual-Lens Visual Workbench**:

1. **Closing the Verisimilitude Gap (`Gates G1–G2` + 3-Channel Fidelity Sieve)**:
   - Every `CanTax v2` declaration is **SHA-256 hash-anchored (64-bit digest)** to official English and French Justice Canada LIMS XML (`25,026` EN & `24,484` FR structural clauses; `2,186` scoped `<Definition>` nodes; `3,592` reverse inbound-modifier edges).
   - **Live CI XML Refetch & Fixed-Statement Gate Certificates (`Gates G1–G6`)**: In CI (`.github/workflows/lean_action_ci.yml`), `ingest/scan_live_xml_hashes.py --fetch-live` independently fetches fresh English and French `I-3.3.xml` from `laws-lois.justice.gc.ca` into `CanTax/Generated/LiveXmlHashes.lean`, and `Gate G1` verifies author-pinned literal XML hashes (`pinnedHashEn`, `pinnedHashFr`) plus 1-to-1 `<FormulaTerm>` variable alignment (`["A", "B"]` in `s. 122.7(2)`, `["C", "D"]` in `s. 122.7(3)`, `["A", "B", "C", "D", "D.1", "D.2", "E", "F"]` in `s. 111(8)` `"non-capital loss"`). `Gates G3–G5` use fixed-statement dependent certificate types (`VarEngineCert errBoundDollars`, `FormRefinementCert maxCentDriftDollars` with `[Inhabited Ctx]`, and `NonTrivialWitnessCert` requiring both `Hyp p₁ e₁` and `¬ Hyp p₀ e₀`) so registrants cannot substitute free `True` propositions.
   - **Automatic Amendment Staleness (`gateG1_catches_bill_c4_amendment`)**: Replaying the `2025-02-18` LIMS XML snapshot automatically flags `ITA s. 117(2)` (`15% → 14.5% / 14%`, amended `2026-03-12` by *Bill C-4 / S.C. 2026, c. 2*) and `ITA s. 111(8)` (separate XML digest change between `2025-02-18` and `2026-11-12` consolidations) as `stale`, and `review_auto_downgrades_on_xml_amendment` proves `.reviewed` certificates auto-downgrade whenever EN XML, FR XML, or structural `exprHash` / `specHash` digests change.
   - **Empirical 3-Channel Seeded-Mutant Calibration (`mutation/seeded_bug_benchmark.py`, `n = 10` mutants)**: Mechanical L1 Context+Gates (`C1`) catches `7/10` mutants, Blind French-Statute Audit (`C2`, executed by GPT `gpt-5.6-luna` reading *only* French LIMS XML, matching `7/7` statutory comparators and `4/5` unindexed 2021 vectors) catches `6/10` mutants, `C1 + C2` pre-oracle catches `10/10`, and with `C3` Multi-Oracle Fuzzing `10/10` mutants are caught by `≥ 2` independent channels.

2. **Transitive Partial-Order Default Calculus + Standalone CRA Worksheet Refinement (`Gates G3–G4`)**:
   - `CanTax/IR/Defeasible.lean` embeds prioritized default rules with **transitive override reachability (`reaches`)**, **decidable graph well-formedness & acyclicity (`wellFormed`)**, **cycle-safe & antichain-safe conflict detection** (`active_cycle_yields_conflict`, `antichain_yields_conflict`), and Mathlib junk-value total projection (`extractTotal`). Every registered variable carries a compiled `conflictFreeCert` proof term (`cwbPersonEligibleSpec_conflict_free` checks all `1,024` Boolean states).
   - `CanTax/IR/FormulaIR.lean` proves an inductive metatheorem (`FormulaIR.evalCents_close`) propagating upstream cent-rounding drift **path-sensitively** across nested guards (`branchSafe`).
   - **Standalone CRA Form Encodings (`CanTax/Forms/LinkedT1AndSched6.lean`)**: Encodes CRA `(T1 Line 23600, Form T1A Part 1)` and CRA **`Schedule 6 (Form 5000-S6)`** as **standalone line-by-line integer-cent functions** (using CRA's two-step `min(ANI_sec, Exemption)` subtraction, proved algebraically equivalent to `ITA s. 122.7(1.3)` via `sub_min_self_eq_max_zero`), proving **`$0.00` exact agreement** on linked `T1 + T1A` and **`≤ $0.01` (`1`-cent) worst-case drift** on standalone `Schedule 6` for every `DatedParams` schedule (`9` distinct schedules across `18` `(TaxYear 2024–2026, Province)` lookup entries; `0` guard-band exclusions).

3. **Witnessed Findings & Dynamic `FuzzDigest` Gating (`Gate G5` `NonTrivialWitnessCert` & `Gate G6` `FuzzDigest`)**:
   - Every finding carries a compiled `NonTrivialWitnessCert` (`posWitness : NonVacuous Hyp` + `negWitness : ¬ Hyp negParams negEnv`, with `hypDeclName` exported in `lean_verified_manifest.json`), and `Gate G6` grants `L2_diffTested` publication status *only* to variables dynamically recorded by executed `≥ 100,000`-case external-oracle loops in `oracles/fuzz_100k_oracles.py` (`gateG6_holds_s111_finding_at_L1_structural` proves that `ita.s111_8.non_capital_loss`—which no external oracle models—is automatically held at `L1_structural` even if declared `.diffTested`):
     1. **Literal `ITA s. 122.7(1.3)(b) & (5)(a)` Equal-Wage Claimant Asymmetry (`s122_7_equal_working_income_claimant_asymmetry`)**: Under the literal individual-deeming reading of `s. 122.7(1.3)(b)` (shared by `CanTax`, `CaTax`, and `lean-canadian-law`), when two eligible spouses earn equal working income (`$15,000` each in `2025` Ontario, `ani₁ = $45,000`, `ani₂ = $0` after RRSP), electing Spouse 2 vs. Spouse 1 as `s. 122.7(5)(a)` claimant shifts Basic CWB from `$658.85` to `$2,813.00` (`+$2,154.15`; noted for `L3` tax-counsel review against CRA administrative assessing practice).
     2. **`ITA s. 117.1` CPI Chain & `2025` `$1.67`-Wide Double-Clawback Micro-Band (`s117_1_2025_cwb_indexation_chain`, `s122_7_2025_indexation_double_clawback_window`)**: Proves in Lean 4 both the `2021` zero-gap abutment (`$22,944 + $1,395 / 0.15 = $32,244`) and the `2022–2025` CPI whole-dollar rounding chain producing `$1,633`, `$26,855`, and `$37,740`, opening a `$1.67`-wide (`$0.25` max impact) `30%` combined phase-out overlap at `ANI = $37,740 → $37,741` in `2025`.
     3. **`100,000`-Household 4-Oracle Comparison (`oracles/fuzz_100k_oracles.py`)**:
        - **Standalone CRA `Schedule 6` vs. `CanTax.evalQ`**: `0` violations across `100,000` cent-level households (empirical max drift `$0.0095 ≤ $0.01`).
        - **`richardsondx/lean-canadian-law` (verbatim 2021 unindexed `Expr` rules)**: `100,000 / 100,000` (`100.00%`) exact rational agreement on the 2021 statutory base.
        - **`lexifina/lean-tax-models` (`CaTax` `ITA s. 3` Net Income & `2024–2025` Basic CWB)**: `100,000 / 100,000` (`100.00%`) exact cent agreement on `ITA s. 3` net income (`CaTax.income.net`), and `99,581 / 100,000` (`99.58%`) raw unfiltered cent agreement on Basic CWB (the remaining `419` cases occur solely when the designated claimant did not file a return while their eligible spouse filed).
        - **`PolicyEngine-Canada` (separating scope vs. formula divergences)**: Across `79,260` strictly in-scope resident-filer households (no student/prison/diplomat flags, which `PolicyEngine`'s schema does not take as inputs), `71,407` agree (`90.09%`) and **`7,853` diverge on modeled inputs** due to (i) omitting the `s. 122.7(1.3)` secondary earner exemption (affecting both basic phase-out `B` and disability phase-out `D`) and (ii) using `family_working_income` instead of individual working income in `s. 122.7(3)[C]` (`s122_7_disability_requires_individual_working_income`).
     4. **Provincial Reconfiguration Spread (`s122_71_provincial_reconfiguration_spread_2025`)**: At `$35,000` single income in `2025`, `ITA s. 122.71` agreements (verified directly against CRA's 2025 `5005-S6`, `5000-S6`, `5009-S6`, and `5014-S6` PDFs) yield `$0.00` (`QC`), `$411.25` (`ON`/Fed), `$423.85` (`AB`), and `$1,294.28` (`NU`).

---

## Raw Official Justice Canada LIMS XML Re-Audit of `v1` Claims

| `v1` Claim | Raw Official LIMS XML Verdict (`v2`) | Empirical Details |
|---|---|---|
| **`67` Surfaced `ITA`/`ITR`/`ETA` Items** | **`63 / 67` Confirmed in Raw Official LIMS XML** · **`4 / 67` Retracted** | Across `v1`'s `67` items (`ITA` + `ITR` + `ETA`), `32` unbalanced parenthesis / malformed `<Label>` items and `31` active cross-references to `<Repealed>` provisions are confirmed in official XML (`34` total paren/label defect occurrences exist across the full English `ITA` XML, including paragraph `ITA s. 3(c)` `lims:id="279758"` inside section `lims:id="279749"` and paragraph `ITA s. 12.4(b)` `lims:id="280795"` `<Label>(b</Label>` inside section `lims:id="280791"`, whose prose parentheticals are properly closed in French XML `lims:id="272970"`, `"273918"`); `4` A2AJ regulation numbering mismatches are retracted. |
| **CRA Form T1 `Line 23600` vs. `s. 111(8)`** | **Restated via Standalone Linked `T1 + Form T1A` Proof** | `T1 Line 23600` clamps net income at zero per `s. 3(f)` while routing `s. 111(8)` non-capital loss computation to **Form T1A**. `cra_t1_and_t1a_standalone_refines_statute` proves standalone `(T1, T1A)` matches `(ITA s. 3, s. 111(8))` to `$0.00`. |
| **Section-Level `443`-Node SCC & `61` `"Notwithstanding"` Count** | **Retired as Headline Claims; Replaced by Per-Variable `Gate G3`** | Section-level citation cycles reflect hub definitions (`s. 248(1)`), not computational cycles. `CanTax v2` checks well-formedness, acyclicity, and conflict freedom per statutory `VarId`. |

---

## Module Catalogue: `CanTax v2` (Gated by `G1–G6`) vs. Legacy `CanadianTaxLean v1` (Ungated)

### `CanTax v2` Modules (`CanTax/` — Proof-Carrying `Gates G1–G6`)
- `CanTax/Core/Types.lean`, `CanTax/Generated/{LimsAnchors,LiveXmlHashes,FuzzDigest,Params}.lean`
- `CanTax/IR/{Defeasible,FormulaIR}.lean`, `CanTax/Elab/Gates.lean`
- `CanTax/ITA/{S003_S111,S122_7_CWB}.lean`, `CanTax/Forms/LinkedT1AndSched6.lean`, `CanTax/Props/PilotTheorems.lean`

### Legacy `CanadianTaxLean v1` Mathlib4 Suite (`CanadianTaxLean/` — Retained Algebraic Proofs, Ungated by `G1–G6`)
Retains compiled `0 sorry` `ℚ`/`ℤ` algebraic models for `CCA` half-year/recapture/terminal-loss (`Sources.lean`), Principal Residence `+1` & superficial losses (`CapitalGains.lean`), `ITA s. 69(1)` discounted non-arm's-length sale double taxation vs. `$0` gift (`LoopholesAndAnomalies.lean`), `RRSP`/`TFSA`/`FHSA` shelter dynamics (`RegisteredPlans.lean`), `OAS s. 180.2 + s. 60(w)` clawback dampening & `s. 60.03` pension-splitting convexity (`Pensions.lean`), `CCB s. 122.61` tier-junction exactness & kink-bunching (`FamilyBenefits.lean`), and `ETA Part IX` multi-stage GST/HST telescoping (`ExciseTax.lean`).

---

## Known Limitations & `v0.3` Roadmap

1. **Metaprogrammed Name-to-Term Reflection (`Gates G3 & G4`)**: While `VarEngineCert` and `FormRefinementCert` enforce fixed mathematical statements (ruling out `True` and empty-context vacuity), binding the string metadata fields (`leanDecl`, `refinesVarId`) and `exprHash` mechanically to the term inside `engineCert`/`refinementCert` via Lean 4 `MetaM` elaboration is planned for `v0.3`.
2. **External CRA Calculator / NETFILE Oracle Validation (`Gate G4`)**: `evalCraT1AndT1AStandaloneCents` and `evalCraSchedule6StandaloneLinesCents` are standalone line-by-line transcriptions of CRA's published paper forms (`T1 General`, `Form T1A`, and `Form 5000-S6`), not yet differentially tested against live CRA web-calculator / NETFILE test-suite outputs, and no external open-source oracle currently models `ITA s. 111(8)` loss creation (so `Gate G6` holds `ita.s111_8.non_capital_loss` at `L1_structural`).
3. **Fail-Closed Live XML CI Behavior (`Gate G1`)**: `.github/workflows/lean_action_ci.yml` fetches live XML from `laws-lois.justice.gc.ca` on every run and fails closed if any pinned `lims:id` clause is amended by Parliament/Justice Canada (or if `laws-lois.justice.gc.ca` is temporarily unreachable).
