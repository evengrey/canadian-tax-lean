/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Corpus
public import CanadianTaxLean.Basic
public import CanadianTaxLean.Common.Currency
public import CanadianTaxLean.Residency
public import CanadianTaxLean.Sources
public import CanadianTaxLean.CapitalGains
public import CanadianTaxLean.Section3
public import CanadianTaxLean.TaxComputation
public import CanadianTaxLean.RegisteredPlans
public import CanadianTaxLean.Pensions
public import CanadianTaxLean.FamilyBenefits
public import CanadianTaxLean.T1Form.ScheduleT1
public import CanadianTaxLean.JudicialTests
public import CanadianTaxLean.CaseLaw.TCCRecreations
public import CanadianTaxLean.ExciseTax
public import CanadianTaxLean.TaxCode.Registry
public import CanadianTaxLean.Audit.DraftingFaults
public import CanadianTaxLean.Audit.DependencyGraph
public import CanadianTaxLean.Audit.LoopholesAndAnomalies

/-!
# `CanadianTaxLean` — Complete Formal Verification of Canadian Tax Law in Lean 4 + Mathlib

Comprehensive 19-module formalization, statutory compiler, legislative linter, loophole detector,
registered-plan & benefit verifier, CRA Form T1 evaluator, and Tax Court case recreation suite:

1. **Exhaustive Statutory Layer (`TaxCode.*`)**: All `767` consolidated sections of the Federal
   *Income Tax Act* with pure-kernel `SectionBST` cross-reference closure and 61-way override audit.
2. **Legislative Auditing & Loophole Proofs (`Audit.*`)**: `67` real statutory drafting defects
   across `11,232` `ITA`/`ITR`/`ETA` sections, `443`-section Tarjan circular SCC, `ITA s. 69(1)`
   double-taxation vs. `$0` gift proof, and `s. 20(16)` retaining-asset terminal-loss lever.
3. **Registered Plans, Pensions & Family Benefits (`RegisteredPlans`, `Pensions`, `FamilyBenefits`)**:
   * `RRSP` (`ss. 146, 204.1, 204.2` age-18 buffer cliff & `s. 146(8.3)` spousal attribution),
     `RRIF` (`s. 146.3`), `TFSA` (`ss. 207.01, 207.02` same-year re-contribution trap), and the
     multi-period `RRSP` vs. `TFSA` vs. `FHSA` (`s. 146.6`) equivalence & dominance theorem.
   * `CPP` base vs. enhanced (`ss. 60(e)/(e.1), 118.7`), `OAS` Part I.2 clawback + `s. 60(w)`
     dampening proof (`s. 180.2`), and universal `ℚ`-convexity of `s. 60.03` pension splitting.
   * `CCB` & `CDB` (`s. 122.61` universal kink-bunching proof & RRSP-CCB super-multiplier), `CWB`
     (`s. 122.7`), `GST Credit` (`s. 122.5`), and `57%` federal-only EMTR stacking proof.
4. **Core Statutory Algebra, CRA Form T1 & GST/HST (`Basic`..`TaxComputation`, `T1Form`, `ExciseTax`)**:
   Exact rational (`ℚ`) & exact-cent (`ℤ`) verification, CRA T1 `Line 15000` vs. `s. 3`/`111(8)`
   divergence proof, dividend integration, Reformed AMT, and multi-stage GST/HST VAT telescoping.
5. **Empirical 8,149-Decision TCC Corpus & SCC Case Recreations (`Corpus`, `JudicialTests`, `CaseLaw`)**:
   *Canada Trustco* vs. 2024 `s. 245(4.1)` GAAR, *Stewart*, *Royal Winnipeg Ballet* vs. *Connor
   Homes*, and *Singleton* `s. 20(1)(c)(i)` direct-use interest deductibility.
-/
