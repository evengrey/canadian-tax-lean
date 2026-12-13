/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Core.Types
public import CanTax.Generated.LimsAnchors
public import CanTax.Generated.Params
public import CanTax.IR.Defeasible
public import CanTax.IR.FormulaIR

/-!
# `ITA ss. 122.7–122.71` Canada Workers Benefit & `s. 117.1` Indexation (`CanTax.ITA.S122_7_CWB`)

End-to-end `CanTax v2` formalization of the Canada Workers Benefit (CWB), anchored clause-by-clause
to official bilingual Justice Canada LIMS XML (`lims:id="299726"` and `lims:id="299816"`):
1. **Non-monotonic Eligibility (`cwbPersonEligibleSpec`)**: 6-rule prioritized `DefeasibleSpec`
   modeling `s. 122.7(1)` `"eligible individual"` & `"ineligible individual"` exceptions (tax-exempt
   officers `s. 149(1)(a)/(b)`, `≥ 90`-day prison exclusion, `> 13`-week designated full-time
   student exclusion, and the student-with-eligible-dependant counter-exception), with a **kernel-
   proved universal conflict-freedom theorem** across all Boolean fact combinations!
2. **Asymmetric Spouse Collapse (`hasEligibleSpouse`)**: Under `s. 122.7(1)`, a cohabiting spouse
   who is an *ineligible individual* is NOT an `"eligible spouse"`, collapsing the claimant to
   single thresholds (unless an eligible dependant exists) and excluding the spouse's income!
3. **Secondary Earner Exemption (`s. 122.7(1.3)(a)–(b)`, `lims:id="1310098"`)**: Models the exact
   statutory tie-breaking at equal working incomes (`wi_claimant ≥ wi_spouse` reduces the
   *spouse's* individual `adjusted net income`, floored at `0` before summing).
4. **Basic CWB (`s. 122.7(2)[A, B]`) & Disability Supplement (`s. 122.7(3)[C, D]`) in `FormulaIR`**:
   Matches XML `<FormulaTerm>` variables `[A, B]` and `[C, D]` 1-to-1, using *individual* working
   income for disability phase-in `C` (`lims:id="1310114"`) and `7.5%` dual-DTC phase-out `D(c)`.
5. **Provincial Reconfiguration Hook (`s. 122.71`)**: Parameterized over single-snapshot
   `DatedParams` (`9` distinct statutory schedules across `2024–2026` Federal/ON/BC + `2025`
   `AB`, `QC`, `NU` `s. 122.71` reconfiguration schedules).
-/

set_option linter.style.longLine false

@[expose] public section

namespace CanTax.ITA

open CanTax.Core CanTax.IR CanTax.Generated

/-- Individual-level eligibility facts under `ITA s. 122.7(1)` & `(2)`. -/
structure CwbPersonFacts where
  residentThroughoutYear : Bool
  filesReturnOfIncome : Bool
  ageAtLeast19 : Bool
  hasCohabitingSpouse : Bool
  hasResidentChild : Bool
  hasEligibleDependant : Bool
  isTaxExemptOfficer149 : Bool
  prisonAtLeast90Days : Bool
  fullTimeStudentOver13Weeks : Bool
  dtcEligible118_3 : Bool
  deriving Repr, DecidableEq, Inhabited

/-- Declared environment variable names for `ITA s. 122.7` formulas. -/
def cwbDeclaredVars : List String :=
  ["wi_claimant", "ani_claimant", "wi_spouse", "ani_spouse"]

/-- 6-rule prioritized `DefeasibleSpec` for `ITA s. 122.7(1)` `"eligible individual"` + `s. 122.7(2)`
return-filing gate. Thanks to transitive reachability (`reaches`) in `Defeasible.lean`, only the
**6 direct statutory Hasse override edges** are specified (no manual transitive closure!). -/
def cwbPersonEligibleSpec (checkFiling : Bool) : DefeasibleSpec CwbPersonFacts Bool :=
  { varId := if checkFiling then "ita.s122_7.claimant_eligible" else "ita.s122_7.eligible_individual"
    primaryClause := ita_s122_7_1
    fidelity := .diffTested
    rules := [
      { id := "r0_default_false"
        clause := ita_s122_7_1
        summary := "Baseline: an individual is not an eligible individual unless statutory conditions hold."
        cond := fun _ => true
        val := fun _ => false },
      { id := "r1_resident_adult_or_family"
        clause := ita_s122_7_1
        summary := "ITA s. 122.7(1) 'eligible individual': resident throughout year, (age ≥ 19 ∨ spouse ∨ parent), and files return if claimant."
        cond := fun p =>
          p.residentThroughoutYear &&
          (!checkFiling || p.filesReturnOfIncome) &&
          (p.ageAtLeast19 || p.hasCohabitingSpouse || p.hasResidentChild)
        val := fun _ => true },
      { id := "r2_excl_student_over_13w"
        clause := ita_s122_7_1
        summary := "ITA s. 122.7(1) 'ineligible individual' (b): full-time designated student > 13 weeks."
        cond := fun p => p.fullTimeStudentOver13Weeks
        val := fun _ => false },
      { id := "r3_exc_student_with_dependant"
        clause := ita_s122_7_1
        summary := "ITA s. 122.7(1) 'ineligible individual' (b) carve-out: full-time student who has an eligible dependant."
        cond := fun p =>
          p.residentThroughoutYear &&
          (!checkFiling || p.filesReturnOfIncome) &&
          (p.ageAtLeast19 || p.hasCohabitingSpouse || p.hasResidentChild) &&
          p.fullTimeStudentOver13Weeks && p.hasEligibleDependant
        val := fun _ => true },
      { id := "r4_excl_tax_exempt_149"
        clause := ita_s122_7_1
        summary := "ITA s. 122.7(1) 'ineligible individual' (a): officer/servant exempt under s. 149(1)(a)/(b)."
        cond := fun p => p.isTaxExemptOfficer149
        val := fun _ => false },
      { id := "r5_excl_prison_90d"
        clause := ita_s122_7_1
        summary := "ITA s. 122.7(1) 'ineligible individual' (c): confined to prison ≥ 90 days in year."
        cond := fun p => p.prisonAtLeast90Days
        val := fun _ => false }
    ]
    edges := [
      { higher := "r1_resident_adult_or_family", lower := "r0_default_false",
        justification := .lexSpecialis (.statute ita_s122_7_1) },
      { higher := "r2_excl_student_over_13w", lower := "r1_resident_adult_or_family",
        justification := .subjectTo ita_s122_7_1 },
      { higher := "r3_exc_student_with_dependant", lower := "r2_excl_student_over_13w",
        justification := .lexSpecialis (.statute ita_s122_7_1) },
      { higher := "r4_excl_tax_exempt_149", lower := "r3_exc_student_with_dependant",
        justification := .subjectTo ita_s122_7_1 },
      { higher := "r5_excl_prison_90d", lower := "r4_excl_tax_exempt_149",
        justification := .lexSpecialis (.statute ita_s122_7_1) }
    ] }

/-- Decidable graph well-formedness & acyclicity certificate for `cwbPersonEligibleSpec`. -/
theorem cwbPersonEligibleSpec_wellFormed (checkFiling : Bool) :
    (cwbPersonEligibleSpec checkFiling).wellFormed = true := by
  cases checkFiling <;> decide

/-- **Theorem (`cwbPersonEligibleSpec_conflict_free` — Gate G3 Certified)**:
Across *all* `2^10 = 1,024` Boolean combinations of `CwbPersonFacts`, `cwbPersonEligibleSpec`
never produces `.conflict` or `.empty` (`isUniqueOk = true`), and its extracted Boolean matches
the closed statutory conjunction! -/
theorem cwbPersonEligibleSpec_conflict_free (checkFiling : Bool) (mode : RegimeMode)
    (p : CwbPersonFacts) :
    ((cwbPersonEligibleSpec checkFiling).eval mode p).isUniqueOk = true ∧
    (cwbPersonEligibleSpec checkFiling).extractTotal mode p =
      (p.residentThroughoutYear &&
       (!checkFiling || p.filesReturnOfIncome) &&
       (p.ageAtLeast19 || p.hasCohabitingSpouse || p.hasResidentChild) &&
       !p.isTaxExemptOfficer149 &&
       !p.prisonAtLeast90Days &&
       (!p.fullTimeStudentOver13Weeks || p.hasEligibleDependant)) := by
  cases checkFiling <;> cases mode <;>
  cases p with
  | mk b1 b2 b3 b4 b5 b6 b7 b8 b9 b10 =>
    cases b1 <;> cases b2 <;> cases b3 <;> cases b4 <;> cases b5 <;>
    cases b6 <;> cases b7 <;> cases b8 <;> cases b9 <;> cases b10 <;> decide

/-- `ITA s. 122.7(1)` `"eligible spouse"`: cohabiting spouse who is ALSO an `"eligible individual"`
(note `checkFiling = false` for `s. 122.7(1)` `"eligible spouse"`, since `s. 122.7(2)` only
requires the *claimant* to file a return!). -/
def isEligibleSpouse (mode : RegimeMode) (claimant : CwbPersonFacts)
    (spouse? : Option CwbPersonFacts) : Bool :=
  match spouse? with
  | none => false
  | some sp =>
      claimant.hasCohabitingSpouse &&
      (cwbPersonEligibleSpec false).extractTotal mode sp

/-- `ITA s. 122.7(1.3)(a)–(b)` (`lims:id="1310098"`): family adjusted net income after the
secondary earner exemption. When `hasEligSpouse = true`:
- `(a)` if `wi_claimant < wi_spouse`, reduces `ani_claimant` (floored at `0`) by `min(wi_claimant, E)`.
- `(b)` if `wi_claimant ≥ wi_spouse`, reduces `ani_spouse` (floored at `0`) by `min(wi_spouse, E)`.
When `hasEligSpouse = false` (single or ineligible spouse!), only `ani_claimant` enters (`0` spouse). -/
def cwbEffectiveAniIR (p : DatedParams) (hasEligSpouse : Bool) : FormulaIR :=
  if !hasEligSpouse then
    .max2 (.litDollars 0) (.var "ani_claimant")
  else
    let ex := FormulaIR.litDollars p.cwbSecondaryEarnerExemptionDollars
    let wiC := FormulaIR.max2 (.litDollars 0) (.var "wi_claimant")
    let wiS := FormulaIR.max2 (.litDollars 0) (.var "wi_spouse")
    let aniC := FormulaIR.max2 (.litDollars 0) (.var "ani_claimant")
    let aniS := FormulaIR.max2 (.litDollars 0) (.var "ani_spouse")
    -- `0 ≤ wi_claimant - wi_spouse` corresponds exactly to statutory branch `122.7(1.3)(b)` (`≥`)!
    .iteNonneg (.sub (.var "wi_claimant") (.var "wi_spouse"))
      (.add aniC (.excess aniS (.min2 wiS ex)))
      (.add (.excess aniC (.min2 wiC ex)) aniS)

/-- `ITA s. 122.7(2)[A]` (`lims:id="1310107"`): Basic CWB phase-in term `A`. -/
def cwbTermA_IR (p : DatedParams) (hasEligSpouse hasEligDep : Bool) : FormulaIR :=
  let isFam := hasEligSpouse || hasEligDep
  let maxA := FormulaIR.litDollars (if isFam then p.cwbMaxFamilyDollars else p.cwbMaxSingleDollars)
  let wiTot :=
    if hasEligSpouse then
      FormulaIR.add (.max2 (.litDollars 0) (.var "wi_claimant"))
                    (.max2 (.litDollars 0) (.var "wi_spouse"))
    else
      FormulaIR.max2 (.litDollars 0) (.var "wi_claimant")
  .min2 maxA (.mulBps p.cwbPhaseInRateBps (.excess wiTot (.litDollars p.cwbWorkFloorBasicDollars)))

/-- `ITA s. 122.7(2)[B]` (`lims:id="1310110"`): Basic CWB phase-out term `B`. -/
def cwbTermB_IR (p : DatedParams) (hasEligSpouse hasEligDep : Bool) : FormulaIR :=
  let isFam := hasEligSpouse || hasEligDep
  let thrB := FormulaIR.litDollars
    (if isFam then p.cwbPhaseOutFamilyDollars else p.cwbPhaseOutSingleDollars)
  let rateB := if isFam then p.cwbPhaseOutFamilyRateBps else p.cwbPhaseOutRateBps
  .mulBps rateB (.excess (cwbEffectiveAniIR p hasEligSpouse) thrB)

/-- `ITA s. 122.7(2)` (`lims:id="299755"`): Basic CWB formula `excess(A, B)` (`A - B` under `s. 257`). -/
def cwbBasicIR (p : DatedParams) (hasEligSpouse hasEligDep : Bool) : FormulaIR :=
  .excess (cwbTermA_IR p hasEligSpouse hasEligDep) (cwbTermB_IR p hasEligSpouse hasEligDep)

/-- `ITA s. 122.7(3)[C]` (`lims:id="1310114"`): Disability supplement phase-in `C`.
Crucially uses **only the claimant's individual working income** (`wi_claimant`), NEVER combined
family working income! -/
def cwbTermC_IR (p : DatedParams) : FormulaIR :=
  let wiIndiv := FormulaIR.max2 (.litDollars 0) (.var "wi_claimant")
  .min2 (.litDollars p.cwbMaxDisabilityDollars)
    (.mulBps p.cwbDisabilityPhaseInRateBps
      (.excess wiIndiv (.litDollars p.cwbWorkFloorDisabilityDollars)))

/-- `ITA s. 122.7(3)[D]` (`lims:id="1310115"`): Disability supplement phase-out `D` (`15%` single
or one-disabled family; `7.5%` under `D(c)` when eligible spouse is also `s. 118.3(1)` eligible). -/
def cwbTermD_IR (p : DatedParams) (hasEligSpouse hasEligDep spouseDtcEligible : Bool) : FormulaIR :=
  let isFam := hasEligSpouse || hasEligDep
  let thrD := FormulaIR.litDollars
    (if isFam then p.cwbDisabilityPhaseOutFamilyDollars else p.cwbDisabilityPhaseOutSingleDollars)
  let rateD :=
    if hasEligSpouse && spouseDtcEligible then p.cwbPhaseOutDualDisBps
    else p.cwbDisabilityPhaseOutRateBps
  .mulBps rateD (.excess (cwbEffectiveAniIR p hasEligSpouse) thrD)

/-- `ITA s. 122.7(3)` (`lims:id="299765"`): CWB disability supplement `excess(C, D)` (`C - D`). -/
def cwbDisabilityIR (p : DatedParams) (hasEligSpouse hasEligDep spouseDtcEligible : Bool) :
    FormulaIR :=
  .excess (cwbTermC_IR p) (cwbTermD_IR p hasEligSpouse hasEligDep spouseDtcEligible)

/-- Complete household environment for `ITA s. 122.7` calculations. -/
structure CwbHousehold where
  claimant : CwbPersonFacts
  spouse? : Option CwbPersonFacts
  wiClaimant : ℚ
  aniClaimant : ℚ
  wiSpouse : ℚ
  aniSpouse : ℚ
  deriving Repr, DecidableEq, Inhabited

/-- Project `CwbHousehold` income amounts into `EnvQ`. -/
def CwbHousehold.toEnvQ (h : CwbHousehold) : EnvQ
  | "wi_claimant" => h.wiClaimant
  | "ani_claimant" => h.aniClaimant
  | "wi_spouse" => h.wiSpouse
  | "ani_spouse" => h.aniSpouse
  | _ => 0

/-- Exact rational statutory Basic CWB (`ITA s. 122.7(2)`) for a claimant household. -/
def evalBasicCwbQ (p : DatedParams) (mode : RegimeMode) (h : CwbHousehold) : ℚ :=
  if !(cwbPersonEligibleSpec true).extractTotal mode h.claimant then
    0
  else
    let eligSp := isEligibleSpouse mode h.claimant h.spouse?
    (cwbBasicIR p eligSp h.claimant.hasEligibleDependant).evalQ h.toEnvQ

/-- Exact rational statutory Disability Supplement (`ITA s. 122.7(3)`) for a claimant household. -/
def evalDisabilityCwbQ (p : DatedParams) (mode : RegimeMode) (h : CwbHousehold) : ℚ :=
  if !((cwbPersonEligibleSpec true).extractTotal mode h.claimant && h.claimant.dtcEligible118_3) then
    0
  else
    let eligSp := isEligibleSpouse mode h.claimant h.spouse?
    let spDtc := match h.spouse? with | some sp => sp.dtcEligible118_3 | none => false
    (cwbDisabilityIR p eligSp h.claimant.hasEligibleDependant spDtc).evalQ h.toEnvQ

end CanTax.ITA

end
