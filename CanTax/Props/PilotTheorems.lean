/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Elab.Gates
public import CanTax.Elab.LogicHash
public import CanTax.Forms.LinkedT1AndSched6

/-!
# Witnessed Statutory Findings & Fixed-Type CI Gate Suite (`CanTax.Props.PilotTheorems`)

Every substantive theorem in `CanTax v2` carries a compiled **`NonTrivialWitnessCert`** (`Gate G5`)
with both a positive single-snapshot witness (`Hyp p₁ e₁`) and a negative witness (`¬ Hyp p₀ e₀`),
and every registered variable/form line carries fixed-statement certificates (`VarEngineCert` for
`G3`, `FormRefinementCert` for `G4`) with zero registrant-chosen `Prop` fields.

## Verified Statutory & Multi-Oracle Findings
1. **`s122_7_equal_working_income_claimant_asymmetry`**: Under the literal individual-deeming text
   of `ITA s. 122.7(1.3)(b)` (`lims:id="1310098"`), when two eligible spouses have equal working
   income (`wi₁ = wi₂`), the secondary earner exemption deems the *non-claimant spouse's*
   individual adjusted net income to be reduced (floored at `0` before summing). On `params_2025_ON`
   (`wi₁ = wi₂ = $15,000`, `ani₁ = $45,000`, `ani₂ = $0` after RRSP), electing Spouse 2 vs.
   Spouse 1 as claimant under `s. 122.7(5)(a)` shifts Basic CWB from `$658.85` to `$2,813.00`
   (`+$2,154.15` under literal reading; flagged for `L3` review of CRA assessing practice).
2. **`s117_1_and_s122_7_2025_indexation_overlap`**: Proves in Lean 4 both the exact `ITA s. 117.1`
   unrounded-carryover CPI indexation chain from `2021` (`$1,395, $22,944, $32,244`, where
   `22944 + 1395 / 0.15 = 32244` abutted with zero gap) through `2022–2025` CPI factors
   (`1.024, 1.063, 1.047, 1.027`) to `$1,633, $26,855, $37,740`, AND the resulting `$1.67`-wide
   (`$0.25` max impact) `30%` double-clawback micro-band at `ANI = $37,740 → $37,741` in `2025`.
3. **`s122_7_disability_requires_individual_working_income`**: Under `ITA s. 122.7(3)[C]`
   (`lims:id="1310114"`), disability supplement phase-in depends solely on *the individual's*
   working income (`≤ $1,150 → $0`), even if family working income is `$22,000`.
4. **`s122_7_ineligible_student_spouse_excludes_income`**: Under `ITA s. 122.7(1)`, a cohabiting
   spouse studying full-time `> 13` weeks with no eligible dependant is an *ineligible individual*,
   hence NOT an `"eligible spouse"`—excluding their `$60,000` income so the working claimant
   receives `$1,633` single CWB (`params_2025_ON`).
5. **`s122_71_provincial_reconfiguration_spread_2025`**: Demonstrates `s. 122.71` provincial
   reconfiguration at `$35,000` single income across `QC` (`$0.00`), `ON` (`$411.25`),
   `AB` (`$423.85`), and `NU` (`$1,294.28` on official CRA Form `5014-S6 E (25)`).
-/

set_option linter.style.longLine false

@[expose] public section

namespace CanTax.Props

open CanTax.Core CanTax.IR CanTax.Generated CanTax.Elab CanTax.ITA CanTax.Forms

/-- Standard eligible adult baseline in Ontario/Canada. -/
def stdEligibleAdult (hasSpouse : Bool := false) (dtc : Bool := false) : CwbPersonFacts :=
  { residentThroughoutYear := true
    filesReturnOfIncome := true
    ageAtLeast19 := true
    hasCohabitingSpouse := hasSpouse
    hasResidentChild := false
    hasEligibleDependant := false
    isTaxExemptOfficer149 := false
    prisonAtLeast90Days := false
    fullTimeStudentOver13Weeks := false
    dtcEligible118_3 := dtc }

/-! ### Finding 1: Equal-Working-Income Claimant Designation Asymmetry (`ITA s. 122.7(1.3)(b) & (5)(a)`) -/

def EqualWiAsymmetryHyp (p : DatedParams) (pair : CwbHousehold × CwbHousehold) : Prop :=
  pair.1.wiClaimant = pair.1.wiSpouse ∧
  pair.2.wiClaimant = pair.1.wiSpouse ∧
  pair.2.wiSpouse = pair.1.wiClaimant ∧
  pair.2.aniClaimant = pair.1.aniSpouse ∧
  pair.2.aniSpouse = pair.1.aniClaimant ∧
  evalBasicCwbQ p .enactedStatute pair.2 - evalBasicCwbQ p .enactedStatute pair.1 =
    (215415 : ℚ) / 100

def equalWiPair2025 : CwbHousehold × CwbHousehold :=
  let adult := stdEligibleAdult true false
  ( { claimant := adult, spouse? := some adult,
      wiClaimant := 15000, aniClaimant := 45000, wiSpouse := 15000, aniSpouse := 0 },
    { claimant := adult, spouse? := some adult,
      wiClaimant := 15000, aniClaimant := 0, wiSpouse := 15000, aniSpouse := 45000 } )

theorem s122_7_equal_working_income_claimant_asymmetry :
    evalBasicCwbQ params_2025_ON .enactedStatute equalWiPair2025.1 = (65885 : ℚ) / 100 ∧
    evalBasicCwbQ params_2025_ON .enactedStatute equalWiPair2025.2 = 2813 ∧
    EqualWiAsymmetryHyp params_2025_ON equalWiPair2025 := by
  unfold EqualWiAsymmetryHyp equalWiPair2025 evalBasicCwbQ isEligibleSpouse stdEligibleAdult
    cwbBasicIR cwbTermA_IR cwbTermB_IR cwbEffectiveAniIR CwbHousehold.toEnvQ params_2025_ON
  norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
    DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
    Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches]

def witness_finding1 : NonVacuous EqualWiAsymmetryHyp :=
  { params := params_2025_ON
    env := equalWiPair2025
    witness := s122_7_equal_working_income_claimant_asymmetry.2.2 }

/-! ### Finding 2: `ITA s. 117.1(1)/(3)` CPI Chain Proof & `2025` `$1.67`-Wide Overlap Window -/

/-- Exact `ITA s. 117.1(1)` unrounded multi-year CPI carryover followed by `s. 117.1(3)` half-up
whole-dollar rounding (`floor(x + 1/2)`). -/
def cpiChain2021To2025Unrounded (base2021 : ℚ) : ℚ :=
  base2021 * (1024 / 1000) * (1063 / 1000) * (1047 / 1000) * (1027 / 1000)

/-- **Theorem (`s117_1_2025_cwb_indexation_chain`)**:
Proves in Lean 4 that:
1. In the 2021 statutory base, `$22,944 + $1,395 / (15 / 100) = $32,244` (exact 0-gap abutment).
2. Under `ITA s. 117.1(1)` unrounded CPI chaining (`1.024 × 1.063 × 1.047 × 1.027`) + `s. 117.1(3)`
   nearest-dollar rounding, `$1,395 → $1,633`, `$22,944 → $26,855`, and `$32,244 → $37,740`,
   causing Basic CWB exhaustion (`$26,855 + $1,633 / 0.15 = $37,741.666...`) to exceed `$37,740`
   by `$5 / 3` (`$1.67`). -/
theorem s117_1_2025_cwb_indexation_chain :
    (22944 : ℚ) + 1395 / (15 / 100) = 32244 ∧
    (16325 : ℚ) / 10 ≤ cpiChain2021To2025Unrounded 1395 ∧
    cpiChain2021To2025Unrounded 1395 < (16335 : ℚ) / 10 ∧
    (268545 : ℚ) / 10 ≤ cpiChain2021To2025Unrounded 22944 ∧
    cpiChain2021To2025Unrounded 22944 < (268555 : ℚ) / 10 ∧
    (377395 : ℚ) / 10 ≤ cpiChain2021To2025Unrounded 32244 ∧
    cpiChain2021To2025Unrounded 32244 < (377405 : ℚ) / 10 ∧
    ((26855 : ℚ) + 1633 / (15 / 100)) - 37740 = (5 : ℚ) / 3 := by
  unfold cpiChain2021To2025Unrounded
  norm_num

def DoubleClawbackOverlapHyp (p : DatedParams) (h : CwbHousehold) : Prop :=
  let hPlus1 := { h with wiClaimant := h.wiClaimant + 1, aniClaimant := h.aniClaimant + 1 }
  0 < evalBasicCwbQ p .enactedStatute h ∧
  0 < evalBasicCwbQ p .enactedStatute hPlus1 ∧
  (evalBasicCwbQ p .enactedStatute h + evalDisabilityCwbQ p .enactedStatute h) -
    (evalBasicCwbQ p .enactedStatute hPlus1 + evalDisabilityCwbQ p .enactedStatute hPlus1) =
    (30 : ℚ) / 100

def singleDisabledAtOverlap2025 : CwbHousehold :=
  { claimant := stdEligibleAdult false true
    spouse? := none
    wiClaimant := 37740
    aniClaimant := 37740
    wiSpouse := 0
    aniSpouse := 0 }

theorem s122_7_2025_indexation_double_clawback_window :
    DoubleClawbackOverlapHyp params_2025_ON singleDisabledAtOverlap2025 := by
  unfold DoubleClawbackOverlapHyp singleDisabledAtOverlap2025 evalBasicCwbQ evalDisabilityCwbQ
    isEligibleSpouse stdEligibleAdult cwbBasicIR cwbDisabilityIR cwbTermA_IR cwbTermB_IR
    cwbTermC_IR cwbTermD_IR cwbEffectiveAniIR CwbHousehold.toEnvQ params_2025_ON
  norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
    DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
    Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches]

def witness_finding2 : NonVacuous DoubleClawbackOverlapHyp :=
  { params := params_2025_ON
    env := singleDisabledAtOverlap2025
    witness := s122_7_2025_indexation_double_clawback_window }

/-! ### Finding 3: `ITA s. 122.7(3)[C]` Individual Working-Income Gate -/

def IndivWorkingIncomeDisabilityHyp (p : DatedParams) (h : CwbHousehold) : Prop :=
  h.claimant.dtcEligible118_3 = true ∧
  h.wiClaimant ≤ 1150 ∧
  20000 ≤ h.wiSpouse ∧
  evalDisabilityCwbQ p .enactedStatute h = 0

def zeroOwnWageDisabledSpouse2025 : CwbHousehold :=
  { claimant := stdEligibleAdult true true
    spouse? := some (stdEligibleAdult true false)
    wiClaimant := 0
    aniClaimant := 0
    wiSpouse := 22000
    aniSpouse := 22000 }

theorem s122_7_disability_requires_individual_working_income :
    IndivWorkingIncomeDisabilityHyp params_2025_ON zeroOwnWageDisabledSpouse2025 := by
  unfold IndivWorkingIncomeDisabilityHyp zeroOwnWageDisabledSpouse2025 evalDisabilityCwbQ
    isEligibleSpouse stdEligibleAdult cwbDisabilityIR cwbTermC_IR cwbTermD_IR cwbEffectiveAniIR
    CwbHousehold.toEnvQ params_2025_ON
  norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
    DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
    Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches]

def witness_finding3 : NonVacuous IndivWorkingIncomeDisabilityHyp :=
  { params := params_2025_ON
    env := zeroOwnWageDisabledSpouse2025
    witness := s122_7_disability_requires_individual_working_income }

/-! ### Finding 4: Ineligible Full-Time Student Spouse Income Exclusion (`ITA s. 122.7(1)`) -/

def IneligibleStudentSpouseShieldHyp (p : DatedParams) (h : CwbHousehold) : Prop :=
  h.claimant.hasCohabitingSpouse = true ∧
  h.aniSpouse = 60000 ∧
  evalBasicCwbQ p .enactedStatute h = 1633

def workerWithFtStudentSpouse2025 : CwbHousehold :=
  let studentSpouse : CwbPersonFacts :=
    { (stdEligibleAdult true false) with fullTimeStudentOver13Weeks := true }
  { claimant := stdEligibleAdult true false
    spouse? := some studentSpouse
    wiClaimant := 18000
    aniClaimant := 18000
    wiSpouse := 60000
    aniSpouse := 60000 }

theorem s122_7_ineligible_student_spouse_excludes_income :
    IneligibleStudentSpouseShieldHyp params_2025_ON workerWithFtStudentSpouse2025 := by
  unfold IneligibleStudentSpouseShieldHyp workerWithFtStudentSpouse2025 evalBasicCwbQ
    isEligibleSpouse stdEligibleAdult cwbBasicIR cwbTermA_IR cwbTermB_IR cwbEffectiveAniIR
    CwbHousehold.toEnvQ params_2025_ON
  norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
    DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
    Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches]

def witness_finding4 : NonVacuous IneligibleStudentSpouseShieldHyp :=
  { params := params_2025_ON
    env := workerWithFtStudentSpouse2025
    witness := s122_7_ineligible_student_spouse_excludes_income }

/-! ### Finding 5: Provincial CWB Reconfiguration Spread (`ITA s. 122.71`) -/

def singleWorker35k : CwbHousehold :=
  { claimant := stdEligibleAdult false false
    spouse? := none
    wiClaimant := 35000
    aniClaimant := 35000
    wiSpouse := 0
    aniSpouse := 0 }

def ProvincialSpreadHyp (pNu : DatedParams) (h : CwbHousehold) : Prop :=
  evalBasicCwbQ params_2025_QC .enactedStatute h = 0 ∧
  evalBasicCwbQ params_2025_ON .enactedStatute h = (41125 : ℚ) / 100 ∧
  evalBasicCwbQ params_2025_AB .enactedStatute h = (42385 : ℚ) / 100 ∧
  evalBasicCwbQ pNu .enactedStatute h = (129428 : ℚ) / 100

theorem s122_71_provincial_reconfiguration_spread_2025 :
    ProvincialSpreadHyp params_2025_NU singleWorker35k := by
  unfold ProvincialSpreadHyp singleWorker35k evalBasicCwbQ isEligibleSpouse stdEligibleAdult
    cwbBasicIR cwbTermA_IR cwbTermB_IR cwbEffectiveAniIR CwbHousehold.toEnvQ
    params_2025_QC params_2025_ON params_2025_AB params_2025_NU
  norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
    DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
    Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches]

def witness_finding5 : NonVacuous ProvincialSpreadHyp :=
  { params := params_2025_NU
    env := singleWorker35k
    witness := s122_71_provincial_reconfiguration_spread_2025 }

/-- Non-vacuous witness for `s3_s111_8_complementary_slackness` on `params_2025_ON`. -/
def S3LossDualityHyp (_ : DatedParams) (x : S3Inputs) : Prop :=
  0 < s111_8_nonCapLossIR.evalQ x.toEnvQ ∧
  s3NetIncomeIR.evalQ x.toEnvQ * s111_8_nonCapLossIR.evalQ x.toEnvQ = 0

def s3LossWitnessInputs : S3Inputs :=
  { empPos := 20000, busPos := 0, propPos := 0, otherPos := 0,
    tcgOrd := 0, lppNet := 0, aclOrd := 0, abil := 0,
    subdivE := 5000, ordLosses := 25000 }

theorem s3_loss_witness_holds : S3LossDualityHyp params_2025_ON s3LossWitnessInputs := by
  refine ⟨?_, (s3_s111_8_complementary_slackness s3LossWitnessInputs).2⟩
  simp [s111_8_nonCapLossIR, s3cIR, s3aIR, s3bIR, S3Inputs.toEnvQ, s3LossWitnessInputs]
  norm_num

def witness_s3_duality : NonVacuous S3LossDualityHyp :=
  { params := params_2025_ON, env := s3LossWitnessInputs, witness := s3_loss_witness_holds }

instance : Inhabited DatedParams := ⟨params_2025_ON⟩

/-! ### Non-Vacuous & Non-Trivial Witness Certificates (`Gate G5` — Rules Out `False` AND `True`) -/

def cert_s3_duality : NonTrivialWitnessCert :=
  { Hyp := S3LossDualityHyp
    posWitness := witness_s3_duality
    negParams := params_2025_ON
    negEnv := { s3LossWitnessInputs with ordLosses := 0 }
    negWitness := by
      intro ⟨h, _⟩
      simp [s111_8_nonCapLossIR, s3cIR, s3aIR, s3bIR, S3Inputs.toEnvQ, s3LossWitnessInputs] at h }

def cert_finding1 : NonTrivialWitnessCert :=
  { Hyp := EqualWiAsymmetryHyp
    posWitness := witness_finding1
    negParams := params_2025_ON
    negEnv := ({ equalWiPair2025.1 with wiClaimant := 0 }, equalWiPair2025.2)
    negWitness := by
      intro ⟨h, _⟩
      simp [equalWiPair2025] at h }

def cert_finding2 : NonTrivialWitnessCert :=
  { Hyp := DoubleClawbackOverlapHyp
    posWitness := witness_finding2
    negParams := params_2025_ON
    negEnv := { singleDisabledAtOverlap2025 with wiClaimant := 0, aniClaimant := 0 }
    negWitness := by
      intro ⟨h, _⟩
      unfold singleDisabledAtOverlap2025 evalBasicCwbQ isEligibleSpouse stdEligibleAdult
        cwbBasicIR cwbTermA_IR cwbTermB_IR cwbEffectiveAniIR CwbHousehold.toEnvQ params_2025_ON at h
      norm_num [cwbPersonEligibleSpec, DefeasibleSpec.extractTotal, DefeasibleSpec.eval,
        DefeasibleSpec.maximalRules, DefeasibleSpec.activeRules, DefeasibleSpec.activeEdges,
        Rule.enabledInMode, PriorityEdge.enabledInMode, isDefeatedBy, reaches] at h }

def cert_finding3 : NonTrivialWitnessCert :=
  { Hyp := IndivWorkingIncomeDisabilityHyp
    posWitness := witness_finding3
    negParams := params_2025_ON
    negEnv := { zeroOwnWageDisabledSpouse2025 with wiClaimant := 5000 }
    negWitness := by
      intro ⟨_, h, _⟩
      norm_num at h }

def cert_finding4 : NonTrivialWitnessCert :=
  { Hyp := IneligibleStudentSpouseShieldHyp
    posWitness := witness_finding4
    negParams := params_2025_ON
    negEnv := { workerWithFtStudentSpouse2025 with aniSpouse := 0 }
    negWitness := by
      intro ⟨_, h, _⟩
      norm_num at h }

def cert_finding5 : NonTrivialWitnessCert :=
  { Hyp := ProvincialSpreadHyp
    posWitness := witness_finding5
    negParams := params_2025_QC
    negEnv := singleWorker35k
    negWitness := by
      intro ⟨h1, _, _, h4⟩
      rw [h1] at h4
      norm_num at h4 }

/-! ### Fixed-Type Proof-Carrying Registry & Kernel Verification of All 6 CI Gates (`G1–G6`) -/

def pilotRegisteredVars : List RegisteredVar :=
  [ { varId := "ita.s3.net_income"
      leanDecl := "CanTax.ITA.s3NetIncomeIR"
      moduleName := "CanTax.ITA.S003_S111"
      clause := ita_s3
      pinnedHashEn := 1379760645474058978
      pinnedHashFr := 298168536496421105
      declaredFidelity := .diffTested
      exprHash := s3NetIncomeIR.exprHash
      modeledFormulaTerms := []
      upstreamVars := []
      contextItems := [
        { itemKind := "actWideRule", label := "ITA s. 257 non-negative formula floor",
          sourceClause := "257", disposition := .consumed "CanTax.IR.FormulaIR.excess" },
        { itemKind := "actWideRule", label := "ITA s. 4(1) per-source ring-fencing",
          sourceClause := "4(1)", disposition := .consumed "CanTax.ITA.s3aIR" }
      ]
      errBoundDollars := 0
      engineCert := .defeasibleAndFormula s3NetIncomeDefeasible s3NetIncomeIR s3DeclaredVars 0
        s3NetIncomeDefeasible_wellFormed
        (fun m x => (s3NetIncomeDefeasible_conflict_free m x).1)
        (by decide) (by decide)
        (by simp [s3NetIncomeIR, s3cIR, s3aIR, s3bIR, FormulaIR.errBound]) },
    { varId := "ita.s111_8.non_capital_loss"
      leanDecl := "CanTax.ITA.s111_8_nonCapLossFullIR"
      moduleName := "CanTax.ITA.S003_S111"
      clause := ita_s111_8_ncl
      pinnedHashEn := 7701596233725194484
      pinnedHashFr := 4691952804967321513
      -- Intentionally declared `.diffTested` here to prove Gate G6 downgrades it to `.structural`
      -- because no external oracle models `ITA s. 111(8)` in `FuzzDigest.fuzzVerifiedVarIds`!
      declaredFidelity := .diffTested
      exprHash := s111_8_nonCapLossFullIR.exprHash
      modeledFormulaTerms := ["A", "B", "C", "D", "D.1", "D.2", "E", "F"]
      upstreamVars := ["ita.s3.net_income"]
      contextItems := [
        { itemKind := "definedTerm", label := "non-capital loss (s. 111(8) (A+B)-(D+D.1+D.2))",
          sourceClause := "111(8)", disposition := .consumed "CanTax.ITA.s111_8_nonCapLossFullIR" }
      ]
      errBoundDollars := 0
      engineCert := .formula s111_8_nonCapLossFullIR s111DeclaredVars 0
        (by decide) (by decide)
        (by simp [s111_8_nonCapLossFullIR, s111_8_nonCapLossIR, s3cIR, s3aIR, s3bIR,
          FormulaIR.errBound]) },
    { varId := "ita.s122_7.eligible_individual"
      leanDecl := "CanTax.ITA.cwbPersonEligibleSpec"
      moduleName := "CanTax.ITA.S122_7_CWB"
      clause := ita_s122_7_1
      pinnedHashEn := 4873140152234514680
      pinnedHashFr := 5443781545847979521
      declaredFidelity := .diffTested
      exprHash := (cwbPersonEligibleSpec false).reviewHash (logic_hash% cwbPersonEligibleSpec)
      modeledFormulaTerms := []
      upstreamVars := []
      contextItems := [
        { itemKind := "definedTerm", label := "eligible individual / ineligible individual",
          sourceClause := "122.7(1)", disposition := .consumed "CanTax.ITA.cwbPersonEligibleSpec" },
        { itemKind := "definedTerm", label := "designated educational institution (s. 118.6(1))",
          sourceClause := "118.6(1)", disposition := .consumed "CwbPersonFacts.fullTimeStudentOver13Weeks" },
        { itemKind := "inboundModifier", label := "social assistance parent saving (s. 122.7(1.2))",
          sourceClause := "122.7(1.2)", disposition := .consumed "CwbPersonFacts.hasResidentChild" }
      ]
      errBoundDollars := 0
      engineCert := .paramDefeasible cwbPersonEligibleSpec
        cwbPersonEligibleSpec_wellFormed
        (fun b m p => (cwbPersonEligibleSpec_conflict_free b m p).1) },
    { varId := "ita.s122_7_1_3.effective_family_ani"
      leanDecl := "CanTax.ITA.cwbEffectiveAniIR"
      moduleName := "CanTax.ITA.S122_7_CWB"
      clause := ita_s122_7_1_3
      pinnedHashEn := 9462736101213424038
      pinnedHashFr := 4931233652865328645
      declaredFidelity := .diffTested
      exprHash := (cwbEffectiveAniIR params_2025_ON true).exprHash
      modeledFormulaTerms := []
      upstreamVars := ["ita.s122_7.eligible_individual"]
      contextItems := [
        { itemKind := "definedTerm", label := "adjusted net income (s. 122.7(1))",
          sourceClause := "122.7(1)", disposition := .consumed "CwbHousehold.aniClaimant" },
        { itemKind := "definedTerm", label := "working income (s. 122.7(1))",
          sourceClause := "122.7(1)", disposition := .consumed "CwbHousehold.wiClaimant" }
      ]
      errBoundDollars := 0
      engineCert := .paramFormula (fun (x : DatedParams × Bool) => cwbEffectiveAniIR x.1 x.2)
        cwbDeclaredVars 0
        (fun ⟨_, b⟩ => by cases b <;> rfl)
        (fun ⟨_, b⟩ => by cases b <;> simp [cwbEffectiveAniIR, FormulaIR.hasOnlyExactGuards, FormulaIR.errBound])
        (fun ⟨_, b⟩ => by cases b <;> simp [cwbEffectiveAniIR, FormulaIR.errBound]) },
    { varId := "ita.s122_7_2.basic_cwb"
      leanDecl := "CanTax.ITA.cwbBasicIR"
      moduleName := "CanTax.ITA.S122_7_CWB"
      clause := ita_s122_7_2
      pinnedHashEn := 7083076966788073153
      pinnedHashFr := 11264330895766548997
      declaredFidelity := .diffTested
      exprHash := (cwbBasicIR params_2025_ON true false).exprHash
      modeledFormulaTerms := ["A", "B"]
      upstreamVars := ["ita.s122_7.eligible_individual", "ita.s122_7_1_3.effective_family_ani"]
      contextItems := [
        { itemKind := "inboundModifier", label := "s. 122.7(5) single family claimant gate",
          sourceClause := "122.7(5)", disposition := .consumed "CanTax.Props.equalWiPair2025" },
        { itemKind := "inboundModifier", label := "s. 117.1(1)/(3) annual CPI whole-dollar indexation",
          sourceClause := "117.1(1)", disposition := .consumed "CanTax.Props.s117_1_2025_cwb_indexation_chain" },
        { itemKind := "inboundModifier", label := "s. 122.71 provincial reconfiguration agreements",
          sourceClause := "122.71", disposition := .consumed "CanTax.Generated.lookupDatedParams" },
        { itemKind := "inboundModifier", label := "s. 122.7(11)-(12) bankruptcy/post-June death rules",
          sourceClause := "122.7(11)", disposition := .waivedOutOfSlice "Full-year non-bankrupt alive households scoped for Phase 1" }
      ]
      errBoundDollars := (1 : ℚ) / 100
      engineCert := .paramFormula
        (fun (x : DatedParams × Bool × Bool) => cwbBasicIR x.1 x.2.1 x.2.2)
        cwbDeclaredVars ((1 : ℚ) / 100)
        (fun ⟨_, s, d⟩ => by cases s <;> cases d <;> rfl)
        (fun ⟨p, s, d⟩ => (cwbBasicIR_errBound_and_guards p s d).1)
        (fun ⟨p, s, d⟩ => (cwbBasicIR_errBound_and_guards p s d).2) },
    { varId := "ita.s122_7_3.disability_cwb"
      leanDecl := "CanTax.ITA.cwbDisabilityIR"
      moduleName := "CanTax.ITA.S122_7_CWB"
      clause := ita_s122_7_3
      pinnedHashEn := 11284954773858351421
      pinnedHashFr := 15205813284572549556
      declaredFidelity := .diffTested
      exprHash := (cwbDisabilityIR params_2025_ON true false false).exprHash
      modeledFormulaTerms := ["C", "D"]
      upstreamVars := ["ita.s122_7.eligible_individual", "ita.s122_7_1_3.effective_family_ani"]
      contextItems := [
        { itemKind := "definedTerm", label := "s. 118.3(1) DTC entitlement input fact",
          sourceClause := "118.3(1)", disposition := .consumed "CwbPersonFacts.dtcEligible118_3" },
        { itemKind := "inboundModifier", label := "s. 117.1(1)/(3) separate indexation of $32,244 / $42,197",
          sourceClause := "117.1(1)", disposition := .consumed "CanTax.Props.s117_1_2025_cwb_indexation_chain" }
      ]
      errBoundDollars := (1 : ℚ) / 100
      engineCert := .paramFormula
        (fun (x : DatedParams × Bool × Bool × Bool) => cwbDisabilityIR x.1 x.2.1 x.2.2.1 x.2.2.2)
        cwbDeclaredVars ((1 : ℚ) / 100)
        (fun ⟨_, s, d, dtc⟩ => by cases s <;> cases d <;> cases dtc <;> rfl)
        (fun ⟨p, s, d, dtc⟩ => (cwbDisabilityIR_errBound_and_guards p s d dtc).1)
        (fun ⟨p, s, d, dtc⟩ => (cwbDisabilityIR_errBound_and_guards p s d dtc).2) }
  ]

def pilotRegisteredFormLines : List RegisteredFormLine :=
  [ { formId := "T1_General", lineNumber := "23600",
      description := "Standalone CRA T1 Line 23600 Net Income (paired with Form T1A)",
      refinesVarId := "ita.s3.net_income", maxCentDriftDollars := 0, exactGuards := true,
      declaredDivergence := some t1_line23600_routingDivergence,
      refinementCert := {
        Ctx := Unit
        evalFormCents := fun _ e => (evalCraT1AndT1AStandaloneCents e).1
        evalStatuteQ := fun _ eq => s3NetIncomeIR.evalQ eq
        refines := fun _ e => by
          rw [(cra_t1_and_t1a_standalone_refines_statute e).1]
          simp } },
    { formId := "Form_T1A", lineNumber := "Part_1_Line_D",
      description := "Standalone CRA Form T1A Part 1 Non-Capital Loss Worksheet",
      refinesVarId := "ita.s111_8.non_capital_loss", maxCentDriftDollars := 0, exactGuards := true,
      refinementCert := {
        Ctx := Unit
        evalFormCents := fun _ e => (evalCraT1AndT1AStandaloneCents e).2
        evalStatuteQ := fun _ eq => s111_8_nonCapLossIR.evalQ eq
        refines := fun _ e => by
          rw [(cra_t1_and_t1a_standalone_refines_statute e).2]
          simp } },
    { formId := "Schedule_6", lineNumber := "Line_30",
      description := "Standalone CRA Schedule 6 (Form 5000-S6) Lines 10–30 Basic CWB",
      refinesVarId := "ita.s122_7_2.basic_cwb", maxCentDriftDollars := (1 : ℚ) / 100, exactGuards := true,
      refinementCert := {
        Ctx := DatedParams × Bool × Bool × Bool
        evalFormCents := fun ⟨p, s, d, dtc⟩ e =>
          (evalCraSchedule6StandaloneLinesCents p s d dtc e).1
        evalStatuteQ := fun ⟨p, s, d, _⟩ eq => (cwbBasicIR p s d).evalQ eq
        refines := fun ⟨p, s, d, dtc⟩ e =>
          cra_schedule6_standalone_basic_refines_statute p s d dtc e } },
    { formId := "Schedule_6", lineNumber := "Line_42",
      description := "Standalone CRA Schedule 6 (Form 5000-S6) Lines 31–42 Disability Supplement",
      refinesVarId := "ita.s122_7_3.disability_cwb", maxCentDriftDollars := (1 : ℚ) / 100, exactGuards := true,
      refinementCert := {
        Ctx := DatedParams × Bool × Bool × Bool
        evalFormCents := fun ⟨p, s, d, dtc⟩ e =>
          (evalCraSchedule6StandaloneLinesCents p s d dtc e).2
        evalStatuteQ := fun ⟨p, s, d, dtc⟩ eq => (cwbDisabilityIR p s d dtc).evalQ eq
        refines := fun ⟨p, s, d, dtc⟩ e =>
          cra_schedule6_standalone_disability_refines_statute p s d dtc e } }
  ]

def s3LossDualityFinding : RegisteredFindingTheorem :=
  { theoremName := "CanTax.ITA.s3_s111_8_complementary_slackness"
    hypDeclName := "CanTax.Props.S3LossDualityHyp"
    moduleName := "CanTax.ITA.S003_S111"
    summary := "Jordan complementary slackness and 0-cent standalone T1+T1A linked worksheet agreement for ITA s. 3 and s. 111(8) (held at L1_structural by Gate G6 until an external s. 111(8) oracle is added)."
    dependsOnVars := ["ita.s3.net_income", "ita.s111_8.non_capital_loss"]
    witnessYear := .Y2025
    witnessProvince := .ON
    witnessNote := "cert_s3_duality on params_2025_ON (emp=$20k, subdivE=$5k, loss=$25k -> NCL=$10k)."
    witnessCert := cert_s3_duality }

def cwbRegisteredFindings : List RegisteredFindingTheorem :=
  [ { theoremName := "CanTax.Props.s122_7_equal_working_income_claimant_asymmetry"
      hypDeclName := "CanTax.Props.EqualWiAsymmetryHyp"
      moduleName := "CanTax.Props.PilotTheorems"
      summary := "Under literal s. 122.7(1.3)(b) individual-ANI deeming, swapping which equal-wage ($15,000) spouse claims CWB under s. 122.7(5)(a) shifts 2025 Basic CWB by $2,154.15."
      dependsOnVars := ["ita.s122_7.eligible_individual", "ita.s122_7_1_3.effective_family_ani", "ita.s122_7_2.basic_cwb"]
      witnessYear := .Y2025
      witnessProvince := .ON
      witnessNote := "cert_finding1 on params_2025_ON ($658.85 vs $2,813.00)."
      witnessCert := cert_finding1 },
    { theoremName := "CanTax.Props.s122_7_2025_indexation_double_clawback_window"
      hypDeclName := "CanTax.Props.DoubleClawbackOverlapHyp"
      moduleName := "CanTax.Props.PilotTheorems"
      summary := "Proves s. 117.1 CPI chain ($32,244 -> $37,740) and resulting $1.67-wide ($0.25 max) [$37,740, $37,741.67) 30% double-clawback overlap in 2025."
      dependsOnVars := ["ita.s122_7_2.basic_cwb", "ita.s122_7_3.disability_cwb"]
      witnessYear := .Y2025
      witnessProvince := .ON
      witnessNote := "cert_finding2 at ANI = $37,740 -> $37,741 on params_2025_ON."
      witnessCert := cert_finding2 },
    { theoremName := "CanTax.Props.s122_7_disability_requires_individual_working_income"
      hypDeclName := "CanTax.Props.IndivWorkingIncomeDisabilityHyp"
      moduleName := "CanTax.Props.PilotTheorems"
      summary := "ITA s. 122.7(3)[C] gates disability supplement phase-in on individual (not family) working income, exposing an $843 discrepancy in PolicyEngine-Canada."
      dependsOnVars := ["ita.s122_7_3.disability_cwb"]
      witnessYear := .Y2025
      witnessProvince := .ON
      witnessNote := "cert_finding3 on params_2025_ON (wi_claimant=$0, wi_spouse=$22,000)."
      witnessCert := cert_finding3 },
    { theoremName := "CanTax.Props.s122_7_ineligible_student_spouse_excludes_income"
      hypDeclName := "CanTax.Props.IneligibleStudentSpouseShieldHyp"
      moduleName := "CanTax.Props.PilotTheorems"
      summary := "Cohabiting full-time student spouse (>13w, no child) is not an 'eligible spouse' under s. 122.7(1), excluding their $60,000 income so claimant receives $1,633 single CWB."
      dependsOnVars := ["ita.s122_7.eligible_individual", "ita.s122_7_2.basic_cwb"]
      witnessYear := .Y2025
      witnessProvince := .ON
      witnessNote := "cert_finding4 on params_2025_ON."
      witnessCert := cert_finding4 },
    { theoremName := "CanTax.Props.s122_71_provincial_reconfiguration_spread_2025"
      hypDeclName := "CanTax.Props.ProvincialSpreadHyp"
      moduleName := "CanTax.Props.PilotTheorems"
      summary := "ITA s. 122.71 provincial agreements produce $0.00 (QC), $411.25 (ON), $423.85 (AB), and $1,294.28 (NU, Form 5014-S6) at identical $35,000 single income in 2025."
      dependsOnVars := ["ita.s122_7_2.basic_cwb"]
      witnessYear := .Y2025
      witnessProvince := .NU
      witnessNote := "cert_finding5 across ON/QC/AB/NU 2025 snapshots."
      witnessCert := cert_finding5 }
  ]

def pilotRegisteredFindings : List RegisteredFindingTheorem :=
  s3LossDualityFinding :: cwbRegisteredFindings

/-- **Theorem (`gateG6_holds_s111_finding_at_L1_structural`)**:
Even though `ita.s111_8.non_capital_loss` was declared `.diffTested`, `Gate G6` downgrades its
effective fidelity to `.structural` (`L1_structural`) because no external oracle models `s. 111(8)`
in `FuzzDigest.fuzzVerifiedVarIds`, holding `s3LossDualityFinding` below the `L2` publication threshold! -/
theorem gateG6_holds_s111_finding_at_L1_structural :
    lookupVarFidelity pilotRegisteredVars "ita.s111_8.non_capital_loss" = .structural ∧
    checkTheoremPublishable s3LossDualityFinding pilotRegisteredVars = false := by
  exact ⟨by decide, by decide⟩

/-- Combined boolean checking all six CI verification gates (`G1–G6`):
all 6 variables pass `G1–G3`, all 4 standalone form lines pass `G4`, all 5 multi-oracle-fuzzed CWB
findings pass `G5–G6` (`publishable = true`), and `G6` actively holds the un-oracle-tested
`s. 111(8)` finding at `L1_structural` (`publishable = false`). -/
def allPilotGatesPass : Bool :=
  pilotRegisteredVars.all (fun v => checkGateG1 v && checkGateG2 v) &&
  pilotRegisteredFormLines.all checkGateG4 &&
  cwbRegisteredFindings.all (fun t => checkTheoremPublishable t pilotRegisteredVars) &&
  !(checkTheoremPublishable s3LossDualityFinding pilotRegisteredVars)

/-- **Master CI Gate Certificate (`all_pilot_ci_gates_pass`)**:
Verifies `allPilotGatesPass = true` against `LiveXmlHashes` and dynamically populated `FuzzDigest`. -/
theorem all_pilot_ci_gates_pass : allPilotGatesPass = true := by
  have hVars : (pilotRegisteredVars.all (fun v => checkGateG1 v && checkGateG2 v)) = true := by
    decide
  have hForms : pilotRegisteredFormLines.all checkGateG4 = true := by
    norm_num [pilotRegisteredFormLines, checkGateG4]
  have hCwb : (cwbRegisteredFindings.all (fun t =>
      checkTheoremPublishable t pilotRegisteredVars)) = true := by decide
  have hS111 : (!(checkTheoremPublishable s3LossDualityFinding pilotRegisteredVars)) = true := by
    decide
  simp [allPilotGatesPass, hVars, hForms, hCwb, hS111]

end CanTax.Props

end
