# `canadian-tax-lean` (`v0.2.0`): Proof-Carrying Bilingual LIMS-XML Lean 4 + Mathlib4 Verification & Dual-Lens Workbench

A zero-`sorry`, zero-warning, zero-`native_decide` **Lean 4 (`v4.36.0`) + Mathlib4** statutory formalization, transitive partial-order default calculus, standalone CRA worksheet refinement suite, `100,000`-household 4-oracle differential fuzzer, and offline-capable **Dual-Lens Visual Workbench** (`LegiScout` Explorer + Formal Verification Surface) for the Canadian *Income Tax Act*.

---

## Repository Architecture (`CanTax v2` Proof-Carrying Engine + Legacy `CanadianTaxLean v1`)

```text
canadian-tax-lean/
├── CanTax/                            # v2 8-Layer Proof-Carrying Library (Gates G1–G6)
│   ├── Core/Types.lean                # ClauseRef (64-bit SHA-256), Fidelity lattice, RegimeMode, Finding, NonVacuous
│   ├── Generated/
│   │   ├── LimsAnchors.lean           # Official Justice Canada EN+FR LIMS XML clause anchors + 2025-02-18 diff
│   │   ├── LiveXmlHashes.lean         # Freshly scanned XML hash & <FormulaTerm> table (G1 checks against this!)
│   │   ├── FuzzDigest.lean            # Fuzzer-emitted variable coverage & 0-violation digest (G6 checks this!)
│   │   └── Params.lean                # 18 single-snapshot DatedParams (2024–2026 × Fed/ON/BC/AB/QC/NU)
│   ├── IR/
│   │   ├── Defeasible.lean            # Transitive partial-order default logic, cycle/antichain conflict & wellFormed
│   │   └── FormulaIR.lean             # Path-sensitive nested-guard ℚ ↔ ℤ cent refinement + closed-variable checker
│   ├── Elab/Gates.lean                # Proof-carrying Gates G1–G6 (`conflictFreeCert`, `refinementCert`, `witnessCert`)
│   ├── ITA/
│   │   ├── S003_S111.lean             # ITA s. 3(a)–(f), s. 257, 8-term s. 111(8) NCL & EN/FR XML defect records
│   │   └── S122_7_CWB.lean            # ITA ss. 122.7–122.71 CWB (6 Hasse edges, 1,024-state conflict-free proof)
│   ├── Forms/LinkedT1AndSched6.lean   # Standalone CRA T1 + Form T1A ($0.00 drift) & Schedule 6 Lines 10–42 (≤ $0.01)
│   └── Props/PilotTheorems.lean       # s. 117.1 CPI chain, 5 NonVacuous-certified findings & `all_pilot_ci_gates_pass`
├── CanTaxExport.lean                  # `lake exe cantax-export` -> export/lean_verified_manifest.json
├── ingest/
│   ├── parse_lims_ita.py              # Parses 25,026 EN & 24,484 FR LIMS XML clauses, 2,186 definitions, 67-item re-audit
│   └── compile_params.py              # Compiles params/*.yaml -> CanTax/Generated/Params.lean
├── params/                            # Sourced OpenFisca-style YAML series (2024–2026 CPI, s. 117(2), CWB + AB/QC/NU)
├── oracles/
│   └── fuzz_100k_oracles.py           # 100k fuzzer: CanTax vs lean-canadian-law (2021) vs CaTax vs PolicyEngine
├── mutation/
│   └── seeded_bug_benchmark.py        # 10-mutant empirical benchmark (7/10 C1, 6/10 C2, 10/10 C1+C2, 10/10 ≥2x redundant)
├── export/
│   ├── build_workbench_bundle.py      # Emits typed graph_{nodes,edges}.parquet + offline JS bundle + TCC case join
│   ├── graph_nodes.parquet            # Typed verification & statutory graph nodes (DuckDB / SQL queryable)
│   └── graph_edges.parquet            # Typed edges (anchors, defines, modifies, reads, refines, dependsOn)
├── web/
│   ├── index.html                     # Offline/`file://`-safe Dual-Lens Workbench (LegiScout Explorer + Verification UI)
│   └── serve.py                       # Optional zero-dependency localhost server (`python3 web/serve.py 8765`)
├── CanadianTaxLean/                   # Legacy v1 19-module Mathlib4 suite (ungated by G1–G6; retained regression proofs)
└── FINDINGS.md                        # Full technical monograph & raw-LIMS-XML audit report
```

---

## Key Proof-Carrying Results (`CanTax v2`)

- **Fixed-Type Proof-Carrying CI Gates (`all_pilot_ci_gates_pass`)**: In CI, `ingest/scan_live_xml_hashes.py --fetch-live` refetches live English and French `I-3.3.xml` from `laws-lois.justice.gc.ca` into `LiveXmlHashes.lean` for `Gate G1`; `Gate G3` uses fixed-statement `VarEngineCert errBoundDollars` (`wellFormed`, universal `isUniqueOk`, `allVarsDeclared`, `hasOnlyExactGuards`, and `errBound`); `Gate G4` uses dependently indexed `FormRefinementCert maxCentDriftDollars` (`[Inhabited Ctx]`); `Gate G5` uses `NonTrivialWitnessCert` (positive + negative witnesses, ruling out both `False` and `True`); and `Gate G6` dynamically gates `L2_diffTested` via executed `≥ 100,000`-case external-oracle runs (`gateG6_holds_s111_finding_at_L1_structural` holds `ITA s. 111(8)` at `L1_structural` until an external `s. 111(8)` oracle is added).
- **Standalone CRA Form Refinement**: Standalone line-by-line CRA `(T1 Line 23600, Form T1A Part 1)` agrees with `(ITA s. 3, s. 111(8))` to **`$0.00`**, and standalone line-by-line CRA **`Schedule 6 (Form 5000-S6)`** agrees with `ITA s. 122.7(2)–(3)` within **`≤ $0.01`** for every `DatedParams` schedule (`9` distinct schedules across `18` `(TaxYear, Province)` lookup entries; `0` violations across `100,000` fuzzed cent-level returns; empirical max drift `$0.0095`).
- **`100,000`-Household 4-Oracle Comparison**:
  - `100,000 / 100,000` (`100.00%`) exact rational agreement with `richardsondx/lean-canadian-law`'s verbatim 2021 unindexed `Expr` formulas.
  - `99,581 / 100,000` (`99.58%`) raw unfiltered cent agreement with **our Python transcription** of `lexifina/lean-tax-models` `CaTax` Basic CWB (2024–2025 parameters; see `oracles/fuzz_100k_oracles.py`). Checked against Lexifina's own executable: `oracles/catax_binary_check.py` builds nothing itself but runs `caglobal` (lean-tax-models@4771f36b, Canada 2025) and the transcription on the same 20,000 households (8,467 with a non-zero benefit, 1,929 in the phase-out, 2,231 with an adult who filed no return): `20,000 / 20,000` exact cent agreement on the CWB (`oracles/out/catax_binary_check.json`). The `419` other cases are a limit of CanTax, not an error in CaTax: when the designated claimant did not file but the eligible spouse did, s. 122.7(2) lets the spouse claim the family amount, as CaTax does, while CanTax evaluates only the claimant's return.
  - Across `79,260` strictly in-scope resident-filer households in `PolicyEngine-Canada` (excluding student/prison/diplomat flags absent from `PolicyEngine`'s inputs), `7,853` households diverge due to missing `s. 122.7(1.3)` secondary earner exemption and `family_working_income` in `s. 122.7(3)[C]`.
- **Drafting faults, rebuilt for Lexifina's record format (17 Dec 2026)**: `export/lexifina/` re-derives every item from the official XML and writes it in the shape of `lexifina/tax-code-search` `findings/issues.jsonl`: `63` records (`30` unbalanced parentheses, `5` malformed labels, `28` references to repealed provisions; one v1 duplicate dropped). Every quote is found word for word in Justice Canada's published XML (`justicecanada/laws-lois-xml` at `37bd482b`, byte-identical to the files read) and in Lexifina's own copy (`lexifina/canada-law`). `7` are already in `tax-code-search` (`6` held, `1` withdrawn there), and `7` references to repealed provisions carry wording that may keep them alive for earlier years and must be read before they are reported. All records are `raw`: found, and not yet checked by hand. See `export/lexifina/README.md`.
- **Raw Official LIMS XML Audit (v1 re-audit, superseded by the line above)**: `63 / 67` `v1` surfaced items confirmed directly in raw official Justice Canada LIMS XML (`32` unbalanced parenthesis / malformed `<Label>` tokens—including English consolidation typos in `ITA s. 3(c)` `lims:id="279758"` and `s. 12.4` `lims:id="280795"` `<Label>(b</Label>` confirmed against well-formed French XML—plus `31` active cross-references to `<Repealed>` provisions; `4` A2AJ numbering artifacts retracted).

---

## How this was made

Most of the code, proofs and text in this repository were written with AI models (Claude Code, OpenAI GPT and Gemini sessions, named in the commit history and in `FINDINGS.md`). Results are checked by the Lean kernel, by the CI gates and by the comparisons described above; drafting-fault records in `export/lexifina/` are marked `raw` until checked by hand against the official page.

## Licence

The repository is under Apache-2.0 (`LICENSE`). The contents of `export/lexifina/`, prepared for contribution to Lexifina's CC0 repositories, are also dedicated to the public domain under CC0 1.0 (`export/lexifina/LICENSE`).

## Reproducing Everything End-to-End

```bash
export PATH="$HOME/.elan/bin:$PATH"
cd path/to/canadian-tax-lean

# 1. Ingest official bilingual LIMS XML, compile dated YAML params & run 100k 4-oracle fuzzer
../.venv/bin/python ingest/parse_lims_ita.py
../.venv/bin/python ingest/compile_params.py
../.venv/bin/python oracles/fuzz_100k_oracles.py
../.venv/bin/python mutation/seeded_bug_benchmark.py

# 2. Build all 2,794 Lean 4 + Mathlib4 jobs (0 sorry, 0 warnings) & export verified manifest
lake build
lake exe canadian-tax
lake exe cantax-export

# 3. Assemble typed graph Parquet tables & offline Dual-Lens Workbench bundle
../.venv/bin/python export/build_workbench_bundle.py

# 4. Open `web/index.html` directly (works offline via file://) or serve on localhost:
../.venv/bin/python web/serve.py 8765
```
