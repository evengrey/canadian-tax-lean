/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.ITA.S003_S111
public import CanTax.ITA.S122_7_CWB

/-!
# Layer L4 Standalone Linked CRA Form Graph: `T1 + T1A` & `Schedule 6`

Addresses Claude Code's `Gate G4` audit requirement: administrative CRA worksheets are encoded as
**independent line-by-line integer-cent calculations** (NOT re-invoking `FormulaIR.evalCents`), and
then **formally proved to refine the statutory `ITA` `ℚ` semantics**:
1. **`evalCraT1AndT1AStandaloneCents`**: Encodes `T1 General` (`Lines 10100–23600`) paired with
   `Form T1A Part 1` (`Lines A–D` current-year non-capital loss worksheet) as standalone integer
   arithmetic, proving **0-cent statutory agreement** (`cra_t1_and_t1a_standalone_refines_statute`).
2. **`evalCraSchedule6StandaloneLinesCents`**: Encodes CRA `Schedule 6 (Form 5000-S6)` **line by
   line (`Lines 10, 13, 16, 21, 23, 25–30, 33–42`)** using CRA's two-step `"whichever is less"`
   secondary earner worksheet (`Line 21 := min(Line 16_sec, min(Line 10_sec, $16,386))` subtracted
   from `Line 16_sec`), proves equivalence to `cwbBasicIR.evalCents` & `cwbDisabilityIR.evalCents`
   via `sub_min_self_eq_max_zero`, and composes with `FormulaIR.evalCents_close` to prove
   **`≤ $0.01` (`1`-cent) worst-case drift against `ITA s. 122.7(2)–(3)` for every `DatedParams`
   schedule**!
-/

set_option linter.style.longLine false

@[expose] public section

namespace CanTax.Forms

open CanTax.Core CanTax.IR CanTax.Generated CanTax.ITA

/-- Documented CRA administrative routing record explaining how `T1 Line 23600` (`max 0`) routes
negative `s. 3(d)` outcomes off the main T1 jacket onto `Form T1A` / CRA loss worksheets. -/
def t1_line23600_routingDivergence : DeclaredDivergence :=
  { id := "DIV-CRA-T1-23600-T1A"
    formId := "T1_General_and_T1A"
    lineNumber := "23600 / T1A Part 1"
    statuteClause := ita_s111_8_ncl
    craAuthority := .craGuidance "T4037 / Form T1A" "Request for Loss Carryback & Non-Capital Loss Worksheet"
    description := "T1 Line 23600 clamps net income at zero per ITA s. 3(f); current-year non-capital loss creation under ITA s. 111(8) is computed on linked Form T1A / loss worksheets rather than entered as a negative amount on Line 23600." }

/-! ### 1. Standalone Line-by-Line CRA `T1 Jacket + Form T1A` Worksheet (No `FormulaIR.evalCents`!) -/

/-- Standalone CRA `T1 General (Lines 10100–23600)` + `Form T1A Part 1 (Lines A–D)` worksheet
written directly in integer cents (`ℤ × ℤ`). -/
def evalCraT1AndT1AStandaloneCents (e : EnvCents) : ℤ × ℤ :=
  let t1_pos_sources := (e "emp_pos" + e "bus_pos") + (e "prop_pos" + e "other_pos")
  let sched3_line19900 := max 0 ((e "tcg_ord" + e "lpp_net") - max 0 (e "acl_ord" - e "abil"))
  let t1_after_subdivE := max 0 ((t1_pos_sources + sched3_line19900) - e "subdiv_e")
  let t1_losses_and_line21700 := e "ord_losses" + e "abil"
  -- T1 Line 23600: Net income (if negative, enter 0 and use Form T1A)
  let t1_line23600 := max 0 (t1_after_subdivE - t1_losses_and_line21700)
  -- Form T1A Part 1: Current-year non-capital loss (`E - F` before `B, D` adjustments)
  let t1a_part1_lineD := max 0 (t1_losses_and_line21700 - t1_after_subdivE)
  (t1_line23600, t1a_part1_lineD)

/-- Standalone CRA `T1 + T1A` lines agree identically with `(s3NetIncomeIR.evalCents, s111_8_nonCapLossIR.evalCents)`. -/
theorem cra_t1_and_t1a_standalone_eq_ir_cents (e : EnvCents) :
    evalCraT1AndT1AStandaloneCents e =
      (s3NetIncomeIR.evalCents e, s111_8_nonCapLossIR.evalCents e) := by
  rfl

/-- **Theorem (`cra_t1_and_t1a_standalone_refines_statute` — Gate G4 Standalone Form Proof)**:
Across all integer-cent returns `e`, the standalone CRA `(T1 Line 23600, Form T1A Part 1)` line
sequence agrees **to the exact cent (`0` drift)** with `(ITA s. 3 net income, ITA s. 111(8) A)`. -/
theorem cra_t1_and_t1a_standalone_refines_statute (e : EnvCents) :
    ((evalCraT1AndT1AStandaloneCents e).1 : ℚ) / 100 = s3NetIncomeIR.evalQ e.toQ ∧
    ((evalCraT1AndT1AStandaloneCents e).2 : ℚ) / 100 = s111_8_nonCapLossIR.evalQ e.toQ := by
  rw [cra_t1_and_t1a_standalone_eq_ir_cents]
  exact s3_and_s111_8_exact_cent_refinement e

/-! ### 2. Standalone Line-by-Line CRA `Schedule 6 (Form 5000-S6)` Worksheet (`Lines 10–42`) -/

/-- Algebraic worksheet identity: CRA Schedule 6's two-step secondary earner instruction
(`Line 21 := min(ANI_sec, Exemption)`, `ANI_sec - Line 21`) is algebraically identical over `ℤ` to
Parliament's `"amount, if any, by which ANI_sec exceeds Exemption"` (`max 0 (ANI_sec - Exemption)`). -/
theorem sub_min_self_eq_max_zero (a m : ℤ) : a - min a m = max 0 (a - m) := by
  rcases le_total a m with h | h
  · rw [min_eq_left h, sub_self, eq_comm, max_eq_left (sub_nonpos.mpr h)]
  · rw [min_eq_right h, eq_comm, max_eq_right (sub_nonneg.mpr h)]

/-- **Standalone Line-by-Line CRA `Schedule 6 (Form 5000-S6)` Worksheet Evaluator in Cents (`ℤ × ℤ`)**:
Implements the official CRA Schedule 6 line sequence (`Part 1: Lines 10–23`, `Part 2: Lines 24–30`,
`Part 3: Lines 31–42`) directly in integer cents without invoking `FormulaIR.evalCents`. -/
def evalCraSchedule6StandaloneLinesCents (p : DatedParams)
    (hasEligSpouse hasEligDep spDtc : Bool) (e : EnvCents) : ℤ × ℤ :=
  let isFam := hasEligSpouse || hasEligDep
  -- Part 1: Working income (Line 10 Col 1 & Col 2, Line 13 Combined)
  let line10_col1 := max 0 (e "wi_claimant")
  let line10_col2 := if hasEligSpouse then max 0 (e "wi_spouse") else 0
  let line13_wi := if hasEligSpouse then line10_col1 + line10_col2 else line10_col1
  -- Part 1: Adjusted family net income & Secondary earner exemption (Lines 16–23)
  let line16_col1 := max 0 (e "ani_claimant")
  let line16_col2 := if hasEligSpouse then max 0 (e "ani_spouse") else 0
  let exCap := 100 * p.cwbSecondaryEarnerExemptionDollars
  let line23_afni :=
    if !hasEligSpouse then
      line16_col1
    else if 0 ≤ e "wi_claimant" - e "wi_spouse" then
      let line20_rawEx := min line10_col2 exCap
      let line21_cappedEx := min line16_col2 line20_rawEx
      line16_col1 + (line16_col2 - line21_cappedEx)
    else
      let line20_rawEx := min line10_col1 exCap
      let line21_cappedEx := min line16_col1 line20_rawEx
      (line16_col1 - line21_cappedEx) + line16_col2
  -- Part 2: Basic CWB (Lines 24–30)
  let line25_excessWi := max 0 (line13_wi - 100 * p.cwbWorkFloorBasicDollars)
  let line26_phaseIn := roundHalfUpBps p.cwbPhaseInRateBps line25_excessWi
  let maxBasicCents := 100 * (if isFam then p.cwbMaxFamilyDollars else p.cwbMaxSingleDollars)
  let line27_termA := min maxBasicCents line26_phaseIn
  let thrBasicCents := 100 * (if isFam then p.cwbPhaseOutFamilyDollars else p.cwbPhaseOutSingleDollars)
  let line28_excessAni := max 0 (line23_afni - thrBasicCents)
  let rateBasicOut := if isFam then p.cwbPhaseOutFamilyRateBps else p.cwbPhaseOutRateBps
  let line29_termB := roundHalfUpBps rateBasicOut line28_excessAni
  let line30_basicCwb := max 0 (line27_termA - line29_termB)
  -- Part 3: Disability Supplement (Lines 31–42; uses Line 10 Col 1 individual working income!)
  let line33_excessIndivWi := max 0 (line10_col1 - 100 * p.cwbWorkFloorDisabilityDollars)
  let line34_disPhaseIn := roundHalfUpBps p.cwbDisabilityPhaseInRateBps line33_excessIndivWi
  let line35_termC := min (100 * p.cwbMaxDisabilityDollars) line34_disPhaseIn
  let thrDisCents := 100 * (if isFam then p.cwbDisabilityPhaseOutFamilyDollars
                            else p.cwbDisabilityPhaseOutSingleDollars)
  let line38_disExcessAni := max 0 (line23_afni - thrDisCents)
  let bpsDis :=
    if hasEligSpouse && spDtc then p.cwbPhaseOutDualDisBps else p.cwbDisabilityPhaseOutRateBps
  let line40_termD := roundHalfUpBps bpsDis line38_disExcessAni
  let line42_disabilityCwb := max 0 (line35_termC - line40_termD)
  (line30_basicCwb, line42_disabilityCwb)

/-- **Lemma (`cra_schedule6_standalone_eq_ir_cents`)**:
CRA `Schedule 6` standalone lines `(Line 30, Line 42)` evaluate identically to
`(cwbBasicIR.evalCents, cwbDisabilityIR.evalCents)` across all inputs and configurations. -/
theorem cra_schedule6_standalone_eq_ir_cents (p : DatedParams)
    (hasEligSpouse hasEligDep spDtc : Bool) (e : EnvCents) :
    evalCraSchedule6StandaloneLinesCents p hasEligSpouse hasEligDep spDtc e =
      ((cwbBasicIR p hasEligSpouse hasEligDep).evalCents e,
       (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc).evalCents e) := by
  cases hasEligSpouse <;> cases hasEligDep <;> cases spDtc <;>
  simp [evalCraSchedule6StandaloneLinesCents, cwbBasicIR, cwbDisabilityIR,
    cwbTermA_IR, cwbTermB_IR, cwbTermC_IR, cwbTermD_IR, cwbEffectiveAniIR,
    FormulaIR.evalCents, sub_min_self_eq_max_zero]

/-- Helper lemma: `cwbBasicIR` has only exact guards and worst-case drift `errBound = 1/100` (`$0.01`). -/
theorem cwbBasicIR_errBound_and_guards (p : DatedParams) (hasEligSpouse hasEligDep : Bool) :
    (cwbBasicIR p hasEligSpouse hasEligDep).hasOnlyExactGuards = true ∧
    (cwbBasicIR p hasEligSpouse hasEligDep).errBound = (1 : ℚ) / 100 := by
  cases hasEligSpouse <;> cases hasEligDep
  all_goals
    simp [cwbBasicIR, cwbTermA_IR, cwbTermB_IR, cwbEffectiveAniIR,
      FormulaIR.hasOnlyExactGuards, FormulaIR.errBound]
    norm_num

/-- Helper lemma: `cwbDisabilityIR` has only exact guards and worst-case drift `errBound = 1/100` (`$0.01`). -/
theorem cwbDisabilityIR_errBound_and_guards (p : DatedParams)
    (hasEligSpouse hasEligDep spDtc : Bool) :
    (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc).hasOnlyExactGuards = true ∧
    (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc).errBound = (1 : ℚ) / 100 := by
  cases hasEligSpouse <;> cases hasEligDep <;> cases spDtc
  all_goals
    simp [cwbDisabilityIR, cwbTermC_IR, cwbTermD_IR, cwbEffectiveAniIR,
      FormulaIR.hasOnlyExactGuards, FormulaIR.errBound]
    norm_num

/-- **Theorem (`cra_schedule6_standalone_basic_refines_statute` — Gate G4 Standalone Schedule 6 Line 30)**:
Across all 18 `(TaxYear, Province)` parameter snapshots and all integer-cent household returns `e`,
standalone CRA `Schedule 6 Line 30` stays within **`$0.01` (`1` cent)** of exact rational
`ITA s. 122.7(2)`, with **zero guard-band exclusions**! -/
theorem cra_schedule6_standalone_basic_refines_statute (p : DatedParams)
    (hasEligSpouse hasEligDep spDtc : Bool) (e : EnvCents) :
    |(((evalCraSchedule6StandaloneLinesCents p hasEligSpouse hasEligDep spDtc e).1 : ℚ) / 100) -
      (cwbBasicIR p hasEligSpouse hasEligDep).evalQ e.toQ| ≤ (1 : ℚ) / 100 := by
  rw [cra_schedule6_standalone_eq_ir_cents]
  obtain ⟨hGuards, hBound⟩ := cwbBasicIR_errBound_and_guards p hasEligSpouse hasEligDep
  have hSafe := FormulaIR.guardSafe_of_hasOnlyExactGuards
    (cwbBasicIR p hasEligSpouse hasEligDep) e.toQ hGuards
  have hClose := FormulaIR.evalCents_close (cwbBasicIR p hasEligSpouse hasEligDep) e hSafe
  rwa [hBound] at hClose

/-- **Theorem (`cra_schedule6_standalone_disability_refines_statute` — Gate G4 Standalone Schedule 6 Line 42)**:
Across all 18 `(TaxYear, Province)` parameter snapshots and all integer-cent household returns `e`,
standalone CRA `Schedule 6 Line 42` stays within **`$0.01` (`1` cent)** of exact rational
`ITA s. 122.7(3)`, with **zero guard-band exclusions**! -/
theorem cra_schedule6_standalone_disability_refines_statute (p : DatedParams)
    (hasEligSpouse hasEligDep spDtc : Bool) (e : EnvCents) :
    |(((evalCraSchedule6StandaloneLinesCents p hasEligSpouse hasEligDep spDtc e).2 : ℚ) / 100) -
      (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc).evalQ e.toQ| ≤ (1 : ℚ) / 100 := by
  rw [cra_schedule6_standalone_eq_ir_cents]
  obtain ⟨hGuards, hBound⟩ := cwbDisabilityIR_errBound_and_guards p hasEligSpouse hasEligDep spDtc
  have hSafe := FormulaIR.guardSafe_of_hasOnlyExactGuards
    (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc) e.toQ hGuards
  have hClose := FormulaIR.evalCents_close
    (cwbDisabilityIR p hasEligSpouse hasEligDep spDtc) e hSafe
  rwa [hBound] at hClose

end CanTax.Forms

end
