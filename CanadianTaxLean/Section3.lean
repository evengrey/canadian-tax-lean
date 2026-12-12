/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Basic

/-!
# Division B Net Income & Section 111(8) Loss Duality (`ITA ss. 3(a)–(f), 111(8)`)

This module formalizes the central aggregating algorithm of Canadian income tax law —
**Section 3 of the *Income Tax Act*** — together with its exact dual loss-generation formulas
in **Subsection 111(8)** (`non-capital loss` and `net capital loss`).

## Verbatim Statutory Structure of `ITA s. 3`
* **Paragraph 3(a)**: Aggregate of all positive non-capital source incomes for the year
  (each office, employment, business, property, and Subdivision D `"other"` income source such as
  pension/EI/OAS/RRSP withdrawals under `s. 56`, excluding taxable capital gains).
* **Paragraph 3(b)**: `"the amount, if any, by which"`
  * `(i)` `(A)` taxable capital gains (non-LPP) `+` `(B)` taxable net gain from Listed Personal
    Property (`LPP`, `s. 41`)
  * `"exceeds"`
  * `(ii)` `"the amount, if any, by which"` allowable capital losses (non-LPP) `"exceed"`
    Allowable Business Investment Losses (`ABILs`).
* **Paragraph 3(c)**: `"the amount, if any, by which"` `step3a + step3b` `"exceeds"` total
  Subdivision E deductions (`ss. 60–66.8`: RRSP deductions, childcare expenses, moving expenses,
  spousal support, CPP enhanced contributions, etc.).
* **Paragraph 3(d)**: `"the amount, if any, by which"` `step3c` `"exceeds"` the total of all
  current-year office, employment, business, and property losses plus `ABILs`.
* **Paragraphs 3(e)–(f)**: Where a positive/non-negative amount is determined under `3(d)`, that
  amount is the taxpayer's Division B income for the year; in any other case, the taxpayer is
  deemed to have income equal to `0`.

## Main Theorems
* `section3_netIncome_nonneg`: `0 ≤ netIncome` (`ITA s. 3(e)–(f)`).
* `capital_loss_ringfencing_theorem`: Once non-ABIL allowable capital losses reach taxable capital
  gains (`step3bi ≤ step3bii`), *any further capital loss has zero effect on Division B Net Income*
  (cannot shelter employment, business, or property income!) and instead converts 1-for-1 into a
  `s. 111(8)` `netCapitalLoss` carryforward.
* `abil_escape_valve_theorem`: Reclassifying `\Delta` of ordinary allowable capital loss into an
  `ABIL` (`s. 38(c)`) removes it from the `s. 3(b)(ii)` ring-fence and deducts it against ordinary
  employment/business income in `s. 3(d)`.
* `subdivision_e_wasted_deduction_trap`: When Subdivision E deductions (`ss. 60–66`) exceed
  `step3a + step3b`, the excess neither reduces `s. 3` Net Income below `0` *nor* enters the
  `s. 111(8)` `non-capital loss` formula (`E - F` uses `F = step3c = 0`) — formally proving why
  excess Subdivision E deductions permanently evaporate if unused!
* `section3_s111_complementary_slackness` & `section3_master_conservation_law`: Exact Jordan
  duality and algebraic conservation connecting all inputs, `s. 3` Net Income, wasted Subdivision E
  deductions, `s. 111(8)` non-capital losses, and `s. 111(8)` net capital losses!
-/

@[expose] public section

namespace CanadianTax

/-- Aggregated inputs for a taxpayer's annual `ITA s. 3` & `ITA s. 111(8)` computation. -/
structure Section3Inputs where
  /-- Positive office & employment incomes (`ITA ss. 5(1), 6, 7, 8`). -/
  employmentIncomes : Amount
  /-- Positive business & property profits (`ITA ss. 9(1), 12, 13(1), 18, 20`, including
  grossed-up taxable dividends under `s. 82(1)`). -/
  businessAndPropertyIncomes : Amount
  /-- Subdivision D other sources of income (`ITA ss. 56–59.1`). -/
  otherSubdivisionDIncomes : Amount
  /-- Non-LPP taxable capital gains (`ITA s. 3(b)(i)(A)` & `s. 38(a)`). -/
  taxableCapitalGainsNonLPP : Amount
  /-- Taxable net gain from Listed Personal Property (`ITA s. 3(b)(i)(B)` & `s. 41(2)` — note
  LPP losses are already capped at LPP gains inside `s. 41(2)`!). -/
  taxableNetLPPGain : Amount
  /-- Total non-LPP allowable capital losses *including* ABILs (`ITA s. 38(b)`). -/
  totalAllowableCapitalLosses : Amount
  /-- Allowable Business Investment Losses (`ABIL`, `ITA ss. 38(c), 39(1)(c)`). -/
  allowableBusinessInvestmentLosses : Amount
  /-- Subdivision E deductions (`ITA ss. 60–66.8`: RRSP, childcare, moving, support). -/
  subdivisionEDeductions : Amount
  /-- Current-year losses from offices and employments (`ITA s. 5(2)`). -/
  employmentLosses : Amount
  /-- Current-year losses from businesses and properties (`ITA s. 9(2)`). -/
  businessAndPropertyLosses : Amount
  deriving Repr, DecidableEq

/-- Well-formedness conditions on `Section3Inputs`: all individual aggregated buckets are `≥ 0`,
and `ABILs` are a subset of total `s. 38(b)` allowable capital losses (`abil ≤ totalACL`). -/
structure ValidSection3Inputs (x : Section3Inputs) : Prop where
  emp_inc_nonneg : 0 ≤ x.employmentIncomes
  bus_inc_nonneg : 0 ≤ x.businessAndPropertyIncomes
  oth_inc_nonneg : 0 ≤ x.otherSubdivisionDIncomes
  tcg_nonneg : 0 ≤ x.taxableCapitalGainsNonLPP
  lpp_nonneg : 0 ≤ x.taxableNetLPPGain
  acl_nonneg : 0 ≤ x.totalAllowableCapitalLosses
  abil_nonneg : 0 ≤ x.allowableBusinessInvestmentLosses
  abil_le_acl : x.allowableBusinessInvestmentLosses ≤ x.totalAllowableCapitalLosses
  subE_nonneg : 0 ≤ x.subdivisionEDeductions
  emp_loss_nonneg : 0 ≤ x.employmentLosses
  bus_loss_nonneg : 0 ≤ x.businessAndPropertyLosses

/-! ### Step-by-Step Evaluation of `ITA s. 3(a)–(f)` -/

/-- **ITA s. 3(a)**: Aggregate of all positive non-capital income sources. -/
def Section3Inputs.step3a (x : Section3Inputs) : Amount :=
  itaFormula x.employmentIncomes +
    itaFormula x.businessAndPropertyIncomes +
    itaFormula x.otherSubdivisionDIncomes

/-- **ITA s. 3(b)(i)**: Taxable capital gains (non-LPP) plus taxable net LPP gain. -/
def Section3Inputs.step3bi (x : Section3Inputs) : Amount :=
  itaFormula x.taxableCapitalGainsNonLPP + itaFormula x.taxableNetLPPGain

/-- **ITA s. 3(b)(ii)**: Ordinary allowable capital losses after removing `ABILs`
(`"the amount, if any, by which allowable capital losses ... exceed ABILs"`). -/
def Section3Inputs.step3bii (x : Section3Inputs) : Amount :=
  excess (itaFormula x.totalAllowableCapitalLosses)
    (itaFormula x.allowableBusinessInvestmentLosses)

/-- **ITA s. 3(b)**: Net taxable capital gains (`excess step3bi step3bii`), floored at `0` so
excess capital losses cannot spill into `3(a)` ordinary income! -/
def Section3Inputs.step3b (x : Section3Inputs) : Amount :=
  excess x.step3bi x.step3bii

/-- **ITA s. 3(c)**: `(step3a + step3b)` minus Subdivision E deductions, floored at `0`. -/
def Section3Inputs.step3c (x : Section3Inputs) : Amount :=
  excess (x.step3a + x.step3b) (itaFormula x.subdivisionEDeductions)

/-- Aggregate `ITA s. 3(d)` current-year non-capital source losses plus `ABILs`. -/
def Section3Inputs.step3dDeductions (x : Section3Inputs) : Amount :=
  itaFormula x.employmentLosses +
    itaFormula x.businessAndPropertyLosses +
    itaFormula x.allowableBusinessInvestmentLosses

/-- **ITA s. 3(d)–(f)**: Division B Net Income (`excess step3c step3dDeductions`,
deemed `0` by `s. 3(f)` whenever `step3c ≤ step3dDeductions`). -/
def Section3Inputs.netIncome (x : Section3Inputs) : Amount :=
  excess x.step3c x.step3dDeductions

/-! ### Dual Loss Carryforward Generation (`ITA s. 111(8)`) -/

/-- **ITA s. 111(8) (`net capital loss`)**: Base formula `A - B` where `A = step3bii` and
`B = min step3bi step3bii` (which equals `excess step3bii step3bi`). -/
def Section3Inputs.netCapitalLossGenerated (x : Section3Inputs) : Amount :=
  x.step3bii - min x.step3bi x.step3bii

/-- **ITA s. 111(8) (`non-capital loss`)**: Core `s. 3` component `E - F` (floored at `0` by
`ITA s. 257`), where `E = step3dDeductions` (+ optional Div C pass-through items `divCPassThrough`)
and `F = step3c`. -/
def Section3Inputs.nonCapitalLossGenerated (x : Section3Inputs)
    (divCPassThrough : Amount := 0) : Amount :=
  excess (x.step3dDeductions + itaFormula divCPassThrough) x.step3c

/-- Wasted Subdivision E deductions that exceeded `step3a + step3b` and therefore neither reduced
`s. 3` net income nor generated a `s. 111(8)` non-capital loss carryforward. -/
def Section3Inputs.wastedSubdivisionEDeductions (x : Section3Inputs) : Amount :=
  excess (itaFormula x.subdivisionEDeductions) (x.step3a + x.step3b)

/-! ### Formal Proofs on `ITA s. 3` & `ITA s. 111(8)` -/

/-- **Theorem (`ITA s. 3(e)–(f)` Non-Negativity)**: Division B Net Income is never negative. -/
theorem section3_netIncome_nonneg (x : Section3Inputs) : 0 ≤ x.netIncome :=
  excess_nonneg x.step3c x.step3dDeductions

/-- Algebraic equivalence of Parliament's `A - min B A` formulation in `ITA s. 111(8)`
(`net capital loss`) with `excess step3bii step3bi`. -/
theorem netCapitalLossGenerated_eq_excess (x : Section3Inputs) :
    x.netCapitalLossGenerated = excess x.step3bii x.step3bi := by
  unfold Section3Inputs.netCapitalLossGenerated
  rcases le_total x.step3bi x.step3bii with h | h
  · rw [min_eq_left h, excess_eq_sub h]
  · rw [min_eq_right h, excess_eq_zero_of_le h, sub_self]

/-- **Theorem (Capital Loss Ring-Fencing Theorem — `ITA s. 3(b)` & `s. 111(8)`)**:
Suppose a taxpayer's non-ABIL allowable capital losses already match or exceed their taxable
capital gains (`x.step3bi ≤ x.step3bii`). If the taxpayer realizes an additional ordinary
allowable capital loss `Δ ≥ 0` (without changing `ABIL`), then:
1. Division B Net Income (`s. 3`) is **completely unchanged** (the capital loss cannot shelter
   a single cent of `s. 3(a)` employment, business, or property income); and
2. The taxpayer's `s. 111(8)` `netCapitalLoss` carryforward increases by *exactly* `Δ`! -/
theorem capital_loss_ringfencing_theorem (x : Section3Inputs) (hv : ValidSection3Inputs x)
    (hRing : x.step3bi ≤ x.step3bii) (Δ : Amount) (hΔ : 0 ≤ Δ) :
    let x' := { x with totalAllowableCapitalLosses := x.totalAllowableCapitalLosses + Δ }
    x'.netIncome = x.netIncome ∧
      x'.netCapitalLossGenerated = x.netCapitalLossGenerated + Δ := by
  intro x'
  have h3bii_x :
      x.step3bii = x.totalAllowableCapitalLosses - x.allowableBusinessInvestmentLosses := by
    unfold Section3Inputs.step3bii
    rw [itaFormula_of_nonneg hv.acl_nonneg, itaFormula_of_nonneg hv.abil_nonneg]
    exact excess_eq_sub hv.abil_le_acl
  have h3bii_x' : x'.step3bii = x.step3bii + Δ := by
    unfold Section3Inputs.step3bii
    have hacl' : 0 ≤ x.totalAllowableCapitalLosses + Δ := add_nonneg hv.acl_nonneg hΔ
    have hle' : x.allowableBusinessInvestmentLosses ≤ x.totalAllowableCapitalLosses + Δ := by
      linarith [hv.abil_le_acl]
    change excess (itaFormula (x.totalAllowableCapitalLosses + Δ))
      (itaFormula x.allowableBusinessInvestmentLosses) = x.step3bii + Δ
    rw [itaFormula_of_nonneg hacl', itaFormula_of_nonneg hv.abil_nonneg,
      excess_eq_sub hle', h3bii_x]
    ring
  have h3bi_eq : x'.step3bi = x.step3bi := rfl
  have hRing' : x'.step3bi ≤ x'.step3bii := by linarith
  have h3b_x : x.step3b = 0 := excess_eq_zero_of_le hRing
  have h3b_x' : x'.step3b = 0 := excess_eq_zero_of_le hRing'
  constructor
  · unfold Section3Inputs.netIncome Section3Inputs.step3c
    have h3a_eq : x'.step3a = x.step3a := rfl
    have h3d_eq : x'.step3dDeductions = x.step3dDeductions := rfl
    have hSub_eq : x'.subdivisionEDeductions = x.subdivisionEDeductions := rfl
    rw [h3a_eq, h3b_x', h3b_x, hSub_eq, h3d_eq]
  · rw [netCapitalLossGenerated_eq_excess, netCapitalLossGenerated_eq_excess]
    rw [h3bi_eq, h3bii_x', excess_eq_sub hRing]
    have hle2 : x.step3bi ≤ x.step3bii + Δ := by linarith
    rw [excess_eq_sub hle2]
    ring

/-- **Theorem (The ABIL Escape-Valve Theorem — `ITA ss. 3(b)(ii), 3(d), 38(c)`)**:
Suppose a taxpayer has zero taxable capital gains (`step3bi = 0`), positive ordinary employment
income (`Δ ≤ step3c - step3dDeductions`), and an ordinary allowable capital loss `Δ` inside
`totalAllowableCapitalLosses`. Reclassifying `Δ` as an Allowable Business Investment Loss (`ABIL`,
`ITA s. 38(c)`) reduces Division B Net Income by **exactly `Δ`**! -/
theorem abil_escape_valve_theorem (x : Section3Inputs) (hv : ValidSection3Inputs x)
    (hZeroCG : x.step3bi = 0)
    (Δ : Amount) (hΔ : 0 ≤ Δ)
    (_hRoomACL : x.allowableBusinessInvestmentLosses + Δ ≤ x.totalAllowableCapitalLosses)
    (hRoomInc : x.step3dDeductions + Δ ≤ x.step3c) :
    let x' :=
      { x with allowableBusinessInvestmentLosses := x.allowableBusinessInvestmentLosses + Δ }
    x'.netIncome = x.netIncome - Δ := by
  intro x'
  have h3b_x : x.step3b = 0 := by
    unfold Section3Inputs.step3b
    rw [hZeroCG]
    exact excess_eq_zero_of_le (excess_nonneg _ _)
  have h3b_x' : x'.step3b = 0 := by
    unfold Section3Inputs.step3b
    have hbi' : x'.step3bi = 0 := hZeroCG
    rw [hbi']
    exact excess_eq_zero_of_le (excess_nonneg _ _)
  have h3c_eq : x'.step3c = x.step3c := by
    unfold Section3Inputs.step3c
    have h3a_eq : x'.step3a = x.step3a := rfl
    have hSub_eq : x'.subdivisionEDeductions = x.subdivisionEDeductions := rfl
    rw [h3a_eq, h3b_x', h3b_x, hSub_eq]
  have h3d_x' : x'.step3dDeductions = x.step3dDeductions + Δ := by
    unfold Section3Inputs.step3dDeductions
    have habil_x :
        itaFormula x.allowableBusinessInvestmentLosses = x.allowableBusinessInvestmentLosses :=
      itaFormula_of_nonneg hv.abil_nonneg
    have habil_x' : itaFormula x'.allowableBusinessInvestmentLosses =
        x.allowableBusinessInvestmentLosses + Δ :=
      itaFormula_of_nonneg (add_nonneg hv.abil_nonneg hΔ)
    have hemp_eq : x'.employmentLosses = x.employmentLosses := rfl
    have hbus_eq : x'.businessAndPropertyLosses = x.businessAndPropertyLosses := rfl
    rw [hemp_eq, hbus_eq, habil_x', habil_x]
    ring
  have hLe_x : x.step3dDeductions ≤ x.step3c := by linarith
  unfold Section3Inputs.netIncome
  rw [h3c_eq, h3d_x', excess_eq_sub hRoomInc, excess_eq_sub hLe_x]
  ring

/-- **Theorem (The Subdivision E Wasted-Deduction Structural Trap — `ITA s. 3(c) & s. 111(8)`)**:
Whenever Subdivision E deductions (`ss. 60–66`) already equal or exceed `step3a + step3b`,
claiming an additional `Δ ≥ 0` of Subdivision E deductions:
1. Leaves `ITA s. 3` Net Income unchanged (`= 0`); AND
2. Generates **zero** additional `ITA s. 111(8)` `non-capital loss` carryforward! -/
theorem subdivision_e_wasted_deduction_trap (x : Section3Inputs) (hv : ValidSection3Inputs x)
    (hExhausted : x.step3a + x.step3b ≤ x.subdivisionEDeductions)
    (Δ : Amount) (hΔ : 0 ≤ Δ) (divC : Amount) :
    let x' := { x with subdivisionEDeductions := x.subdivisionEDeductions + Δ }
    x'.netIncome = 0 ∧
      x'.nonCapitalLossGenerated divC = x.nonCapitalLossGenerated divC ∧
      x'.wastedSubdivisionEDeductions = x.wastedSubdivisionEDeductions + Δ := by
  intro x'
  have hSub_x : itaFormula x.subdivisionEDeductions = x.subdivisionEDeductions :=
    itaFormula_of_nonneg hv.subE_nonneg
  have hSub_x' : itaFormula x'.subdivisionEDeductions = x.subdivisionEDeductions + Δ :=
    itaFormula_of_nonneg (add_nonneg hv.subE_nonneg hΔ)
  have h3a_eq : x'.step3a = x.step3a := rfl
  have h3b_eq : x'.step3b = x.step3b := rfl
  have h3d_eq : x'.step3dDeductions = x.step3dDeductions := rfl
  have h3c_x : x.step3c = 0 := by
    unfold Section3Inputs.step3c
    rw [hSub_x]
    exact excess_eq_zero_of_le hExhausted
  have h3c_x' : x'.step3c = 0 := by
    unfold Section3Inputs.step3c
    rw [h3a_eq, h3b_eq, hSub_x']
    exact excess_eq_zero_of_le (by linarith)
  refine ⟨?_, ?_, ?_⟩
  · unfold Section3Inputs.netIncome
    rw [h3c_x']
    exact excess_eq_zero_of_le (by
      unfold Section3Inputs.step3dDeductions
      linarith [itaFormula_nonneg x'.employmentLosses,
        itaFormula_nonneg x'.businessAndPropertyLosses,
        itaFormula_nonneg x'.allowableBusinessInvestmentLosses])
  · unfold Section3Inputs.nonCapitalLossGenerated
    rw [h3d_eq, h3c_x', h3c_x]
  · unfold Section3Inputs.wastedSubdivisionEDeductions
    rw [h3a_eq, h3b_eq, hSub_x', hSub_x, excess_eq_sub hExhausted,
      excess_eq_sub (by linarith : x.step3a + x.step3b ≤ x.subdivisionEDeductions + Δ)]
    ring

/-- **Theorem (`ITA s. 3` vs `ITA s. 111(8)` Dual Complementary Slackness)**:
1. A taxpayer cannot have both positive `s. 3` Net Income and a positive pure-`s. 3`
   `non-capital loss` (`netIncome * nonCapitalLossGenerated 0 = 0`).
2. A taxpayer cannot have both a positive `s. 3(b)` net taxable capital gain inclusion and
   generate a positive `s. 111(8)` `net capital loss` (`step3b * netCapitalLossGenerated = 0`). -/
theorem section3_s111_complementary_slackness (x : Section3Inputs) :
    x.netIncome * x.nonCapitalLossGenerated 0 = 0 ∧
      x.step3b * x.netCapitalLossGenerated = 0 := by
  constructor
  · unfold Section3Inputs.netIncome Section3Inputs.nonCapitalLossGenerated
    simp only [itaFormula_zero, add_zero]
    exact excess_mul_excess_swap x.step3c x.step3dDeductions
  · rw [netCapitalLossGenerated_eq_excess]
    unfold Section3Inputs.step3b
    exact excess_mul_excess_swap x.step3bi x.step3bii

/-- **Theorem (Master Section 3 & Section 111(8) Algebraic Conservation Law)**:
Across every possible combination of incomes, capital gains, capital losses, ABILs,
Subdivision E deductions, and current-year business/employment losses, the signed economic net
cash/accrual flow equals *identically*:
`netIncome - nonCapitalLossGenerated 0 - netCapitalLossGenerated - wastedSubdivisionEDeductions`!
Nothing is ever double-counted or silently lost outside `wastedSubdivisionEDeductions`. -/
theorem section3_master_conservation_law (x : Section3Inputs) :
    (x.step3a + (x.step3bi - x.step3bii) -
        itaFormula x.subdivisionEDeductions - x.step3dDeductions) =
      x.netIncome - x.nonCapitalLossGenerated 0 -
        x.netCapitalLossGenerated - x.wastedSubdivisionEDeductions := by
  have hCap := excess_sub_excess x.step3bi x.step3bii
  have hSubE := excess_sub_excess (x.step3a + x.step3b) (itaFormula x.subdivisionEDeductions)
  have hNet := excess_sub_excess x.step3c x.step3dDeductions
  rw [netCapitalLossGenerated_eq_excess]
  unfold Section3Inputs.netIncome Section3Inputs.nonCapitalLossGenerated
    Section3Inputs.wastedSubdivisionEDeductions Section3Inputs.step3c Section3Inputs.step3b
  simp only [itaFormula_zero, add_zero]
  unfold Section3Inputs.step3c Section3Inputs.step3b at hSubE hNet
  linarith

end CanadianTax

end
