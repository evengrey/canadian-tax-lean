/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import Mathlib.Tactic.NormNum
public import CanadianTaxLean.Section3

/-!
# Taxable Income, Progressive Brackets, Credits, Integration & AMT (`ITA ss. 82, 110–127.52`)

This module formalizes Divisions C and E of Part I of the Canadian *Income Tax Act*:
1. **Division C — Taxable Income (`ITA ss. 2(2), 110, 111`)**:
   * Deductions from Division B Net Income (`s. 110(1)(d)` stock option deduction, `s. 111(1)(a)`
     non-capital loss carryovers, and `s. 111(1)(b)` / `s. 111(1.1)` net capital loss carryovers
     strictly capped at current-year `s. 3(b)` net taxable capital gains).
2. **Division E — Consolidated Federal Progressive Tax Schedule (`ITA s. 117(2)(a)–(e)`)**:
   * Exact statutory 5-bracket schedule (`14%`, `20.5%`, `26%`, `29%`, `33%` at thresholds
     `$57,375`, `$114,750`, `$177,882`, `$253,414` from consolidated `db/canlaw.duckdb`).
   * We define *both* the verbatim piecewise statutory definition `federalTaxLiteral` and the
     convex marginal-slice representation `federalTax`, proving them algebraically identical.
3. **Basic Personal Amount Phase-Out (`ITA ss. 118(1), 118(1.1)`)**:
   * Exact statutory clawback of the enhanced `$2,702` BPA supplement (`$15,000 - $12,298`) across
     the 4th bracket `[$177,882, $253,414]`, proving the exact hidden marginal tax rate bump.
4. **Corporate–Personal Dividend Tax Integration (`ITA ss. 82(1)(b), 121, 125`)**:
   * Eligible (`38%` gross-up, `6/11` federal DTC) and Non-Eligible (`15%` gross-up, `9/13`
     federal DTC) dividends, proving the exact **Full Tax Integration Neutrality Theorem**.
5. **Reformed Alternative Minimum Tax (`ITA ss. 120.2, 127.5, 127.51, 127.52`)**:
   * `20.5%` minimum tax rate above the `$177,882` (`s. 117(2)(d)`) exemption and generation of
     the `s. 120.2` 7-year minimum tax carryforward.
-/

@[expose] public section

namespace CanadianTax

/-! ### Division C: Computation of Taxable Income (`ITA ss. 2(2), 110, 111`) -/

/-- Division C carryover and special deductions claimed in computing Taxable Income. -/
structure DivisionCClaims where
  /-- Employee stock option & other `ITA s. 110` deductions (`s. 110(1)(d)`, `(f)`, etc.). -/
  section110Deductions : Amount
  /-- Lifetime Capital Gains Exemption claimed (`ITA s. 110.6`). -/
  lcgeClaimed : Amount
  /-- Prior/subsequent-year non-capital losses claimed (`ITA s. 111(1)(a)` — 20-year forward,
  3-year carryback window). -/
  nonCapitalLossCarryoverClaimed : Amount
  /-- Prior/subsequent-year net capital losses requested (`ITA s. 111(1)(b)` — indefinite
  carryforward, 3-year carryback, subject to the `s. 111(1.1)` ceiling). -/
  netCapitalLossCarryoverRequested : Amount
  deriving Repr, DecidableEq

/-- **ITA s. 111(1.1)**: Net capital loss carryover deductible under `s. 111(1)(b)` cannot exceed
the taxpayer's current-year `s. 3(b)` net taxable capital gain inclusion! -/
def allowedNetCapitalLossCarryover (currentStep3b : Amount) (c : DivisionCClaims) : Amount :=
  min (itaFormula currentStep3b) (itaFormula c.netCapitalLossCarryoverRequested)

/-- Total permitted Division C deductions (`ITA ss. 110, 110.6, 111(1)(a)–(b), 111(1.1)`). -/
def totalDivisionCDeductions (currentStep3b : Amount) (c : DivisionCClaims) : Amount :=
  itaFormula c.section110Deductions +
    itaFormula c.lcgeClaimed +
    itaFormula c.nonCapitalLossCarryoverClaimed +
    allowedNetCapitalLossCarryover currentStep3b c

/-- **ITA s. 2(2) & s. 257**: Taxable income for a taxation year (Division B Net Income minus
permitted Division C deductions, floored at `0`). -/
def computeTaxableIncome (s3 : Section3Inputs) (c : DivisionCClaims) : Amount :=
  excess s3.netIncome (totalDivisionCDeductions s3.step3b c)

/-- **Theorem (`0 ≤ taxableIncome ≤ netIncome`)**: Division C deductions keep Taxable Income
bounded between `0` and Division B Net Income. -/
theorem taxableIncome_bounds (s3 : Section3Inputs) (c : DivisionCClaims) :
    0 ≤ computeTaxableIncome s3 c ∧ computeTaxableIncome s3 c ≤ s3.netIncome := by
  constructor
  · exact excess_nonneg _ _
  · unfold computeTaxableIncome
    have hNonneg : 0 ≤ totalDivisionCDeductions s3.step3b c := by
      unfold totalDivisionCDeductions allowedNetCapitalLossCarryover
      have hMin : 0 ≤ min (itaFormula s3.step3b)
          (itaFormula c.netCapitalLossCarryoverRequested) :=
        le_min (itaFormula_nonneg _) (itaFormula_nonneg _)
      linarith [itaFormula_nonneg c.section110Deductions,
        itaFormula_nonneg c.lcgeClaimed,
        itaFormula_nonneg c.nonCapitalLossCarryoverClaimed]
    calc
      excess s3.netIncome (totalDivisionCDeductions s3.step3b c)
        ≤ excess s3.netIncome 0 := excess_anti_right hNonneg
      _ = s3.netIncome := excess_zero_right (section3_netIncome_nonneg s3)

/-- **Theorem (Cross-Year Capital Loss Ring-Fencing — `ITA s. 111(1.1)`)**:
Once requested `s. 111(1)(b)` net capital loss carryovers reach current-year `s. 3(b)` net
taxable capital gains, requesting `Δ ≥ 0` additional carryover has zero effect on Taxable Income. -/
theorem cross_year_net_capital_loss_ringfenced (s3 : Section3Inputs) (c : DivisionCClaims)
    (hCap : s3.step3b ≤ itaFormula c.netCapitalLossCarryoverRequested)
    (Δ : Amount) (hΔ : 0 ≤ Δ) :
    computeTaxableIncome s3
      { c with netCapitalLossCarryoverRequested :=
          itaFormula c.netCapitalLossCarryoverRequested + Δ } =
      computeTaxableIncome s3 c := by
  have h3b : itaFormula s3.step3b = s3.step3b :=
    itaFormula_of_nonneg (excess_nonneg _ _)
  have hReq' : itaFormula (itaFormula c.netCapitalLossCarryoverRequested + Δ) =
      itaFormula c.netCapitalLossCarryoverRequested + Δ :=
    itaFormula_of_nonneg (add_nonneg (itaFormula_nonneg _) hΔ)
  have hMin1 : allowedNetCapitalLossCarryover s3.step3b c = s3.step3b := by
    unfold allowedNetCapitalLossCarryover
    rw [h3b]
    exact min_eq_left hCap
  have hMin2 : allowedNetCapitalLossCarryover s3.step3b
      { c with netCapitalLossCarryoverRequested :=
          itaFormula c.netCapitalLossCarryoverRequested + Δ } = s3.step3b := by
    unfold allowedNetCapitalLossCarryover
    dsimp only
    rw [h3b, hReq']
    exact min_eq_left (by linarith)
  simp only [computeTaxableIncome, totalDivisionCDeductions, hMin1, hMin2]

/-! ### Division E: Consolidated Federal Progressive Tax Schedule (`ITA s. 117(2)`) -/

/-- Exact consolidated bracket thresholds in `ITA s. 117(2)(a)–(e)` (`db/canlaw.duckdb`). -/
def s117Threshold1 : Amount := 57375
def s117Threshold2 : Amount := 114750
def s117Threshold3 : Amount := 177882
def s117Threshold4 : Amount := 253414

/-- Exact consolidated statutory marginal rates in `ITA s. 117(2)(a)–(e)`:
`14%`, `20.5%`, `26%`, `29%`, `33%`. -/
def s117Rate1 : Rate := 14 / 100
def s117Rate2 : Rate := 205 / 1000
def s117Rate3 : Rate := 26 / 100
def s117Rate4 : Rate := 29 / 100
def s117Rate5 : Rate := 33 / 100

/-- Verbatim piecewise cumulative definition mirroring the literal text of
`ITA s. 117(2)(a)–(e)` in `db/canlaw.duckdb`. -/
def federalTaxLiteral (amountTaxable : Amount) : Amount :=
  let y := itaFormula amountTaxable
  let maxA := s117Rate1 * s117Threshold1
  let maxB := maxA + s117Rate2 * (s117Threshold2 - s117Threshold1)
  let maxC := maxB + s117Rate3 * (s117Threshold3 - s117Threshold2)
  let maxD := maxC + s117Rate4 * (s117Threshold4 - s117Threshold3)
  if y ≤ s117Threshold1 then
    s117Rate1 * y
  else if y ≤ s117Threshold2 then
    maxA + s117Rate2 * (y - s117Threshold1)
  else if y ≤ s117Threshold3 then
    maxB + s117Rate3 * (y - s117Threshold2)
  else if y ≤ s117Threshold4 then
    maxC + s117Rate4 * (y - s117Threshold3)
  else
    maxD + s117Rate5 * (y - s117Threshold4)

/-- Convex marginal-slice representation of `ITA s. 117(2)` expressing tax as a positive
linear combination of `excess y T_k` hinge functions. -/
def federalTax (amountTaxable : Amount) : Amount :=
  let y := itaFormula amountTaxable
  s117Rate1 * y +
    (s117Rate2 - s117Rate1) * excess y s117Threshold1 +
    (s117Rate3 - s117Rate2) * excess y s117Threshold2 +
    (s117Rate4 - s117Rate3) * excess y s117Threshold3 +
    (s117Rate5 - s117Rate4) * excess y s117Threshold4

/-- **Theorem (Equivalence of Verbatim `ITA s. 117(2)` Text and Convex Hinge Sum)**:
For all `amountTaxable : Amount`, Parliament's 5-branch cumulative text in `ITA s. 117(2)(a)–(e)`
equals the smooth convex hinge representation `federalTax` (establishing continuity at every
bracket boundary `$57,375`, `$114,750`, `$177,882`, and `$253,414`). -/
theorem federalTaxLiteral_eq_federalTax (amountTaxable : Amount) :
    federalTaxLiteral amountTaxable = federalTax amountTaxable := by
  unfold federalTaxLiteral federalTax
  dsimp only
  set y := itaFormula amountTaxable
  have hT12 : s117Threshold1 ≤ s117Threshold2 := by
    norm_num [s117Threshold1, s117Threshold2]
  have hT23 : s117Threshold2 ≤ s117Threshold3 := by
    norm_num [s117Threshold2, s117Threshold3]
  have hT34 : s117Threshold3 ≤ s117Threshold4 := by
    norm_num [s117Threshold3, s117Threshold4]
  split_ifs with h1 h2 h3 h4
  · rw [excess_eq_zero_of_le h1,
      excess_eq_zero_of_le (le_trans h1 hT12),
      excess_eq_zero_of_le (le_trans (le_trans h1 hT12) hT23),
      excess_eq_zero_of_le (le_trans (le_trans (le_trans h1 hT12) hT23) hT34)]
    ring
  · push Not at h1
    rw [excess_eq_sub (le_of_lt h1),
      excess_eq_zero_of_le h2,
      excess_eq_zero_of_le (le_trans h2 hT23),
      excess_eq_zero_of_le (le_trans (le_trans h2 hT23) hT34)]
    ring
  · push Not at h1 h2
    rw [excess_eq_sub (le_of_lt h1),
      excess_eq_sub (le_of_lt h2),
      excess_eq_zero_of_le h3,
      excess_eq_zero_of_le (le_trans h3 hT34)]
    ring
  · push Not at h1 h2 h3
    rw [excess_eq_sub (le_of_lt h1),
      excess_eq_sub (le_of_lt h2),
      excess_eq_sub (le_of_lt h3),
      excess_eq_zero_of_le h4]
    ring
  · push Not at h1 h2 h3 h4
    rw [excess_eq_sub (le_of_lt h1),
      excess_eq_sub (le_of_lt h2),
      excess_eq_sub (le_of_lt h3),
      excess_eq_sub (le_of_lt h4)]
    ring

/-- Lipschitz bound on `excess`: `excess y₂ T - excess y₁ T ≤ y₂ - y₁` for `y₁ ≤ y₂`. -/
theorem excess_sub_le_sub {y₁ y₂ T : Amount} (h : y₁ ≤ y₂) :
    excess y₂ T - excess y₁ T ≤ y₂ - y₁ := by
  rcases le_total y₂ T with h2 | h2
  · rw [excess_eq_zero_of_le h2, excess_eq_zero_of_le (le_trans h h2)]
    linarith
  · rcases le_total y₁ T with h1 | h1
    · rw [excess_eq_sub h2, excess_eq_zero_of_le h1]
      linarith
    · rw [excess_eq_sub h2, excess_eq_sub h1]
      linarith

/-- **Theorem (Monotonicity & `33%` Top Marginal Lipschitz Bound of `ITA s. 117(2)`)**:
For `0 ≤ y₁ ≤ y₂`, `0 ≤ federalTax y₂ - federalTax y₁ ≤ (33 / 100) * (y₂ - y₁)`. -/
theorem federalTax_diff_bounds {y₁ y₂ : Amount} (hy₁ : 0 ≤ y₁) (h : y₁ ≤ y₂) :
    0 ≤ federalTax y₂ - federalTax y₁ ∧
      federalTax y₂ - federalTax y₁ ≤ (33 / 100) * (y₂ - y₁) := by
  have hy₂ : 0 ≤ y₂ := le_trans hy₁ h
  unfold federalTax
  rw [itaFormula_of_nonneg hy₁, itaFormula_of_nonneg hy₂]
  have hd1 : 0 ≤ excess y₂ s117Threshold1 - excess y₁ s117Threshold1 :=
    sub_nonneg.mpr (excess_mono_left h)
  have hd2 : 0 ≤ excess y₂ s117Threshold2 - excess y₁ s117Threshold2 :=
    sub_nonneg.mpr (excess_mono_left h)
  have hd3 : 0 ≤ excess y₂ s117Threshold3 - excess y₁ s117Threshold3 :=
    sub_nonneg.mpr (excess_mono_left h)
  have hd4 : 0 ≤ excess y₂ s117Threshold4 - excess y₁ s117Threshold4 :=
    sub_nonneg.mpr (excess_mono_left h)
  have hu1 := excess_sub_le_sub (T := s117Threshold1) h
  have hu2 := excess_sub_le_sub (T := s117Threshold2) h
  have hu3 := excess_sub_le_sub (T := s117Threshold3) h
  have hu4 := excess_sub_le_sub (T := s117Threshold4) h
  unfold s117Rate1 s117Rate2 s117Rate3 s117Rate4 s117Rate5
  constructor <;> linarith

/-- **Theorem (No Tax-Bracket Cliff — Strict After-Tax Income Monotonicity)**:
Moving into a higher `ITA s. 117(2)` tax bracket *never* reduces after-tax income: whenever
`0 ≤ y₁ < y₂`, net after-bracket-tax income strictly increases by at least `67%` of `y₂ - y₁`. -/
theorem no_bracket_cliff_after_tax_strict_increase {y₁ y₂ : Amount}
    (hy₁ : 0 ≤ y₁) (h : y₁ < y₂) :
    (67 / 100) * (y₂ - y₁) ≤ (y₂ - federalTax y₂) - (y₁ - federalTax y₁) ∧
      y₁ - federalTax y₁ < y₂ - federalTax y₂ := by
  have hUpper := (federalTax_diff_bounds hy₁ (le_of_lt h)).2
  constructor <;> linarith

/-- Hinge-ratio monotonicity lemma: `(excess y T) / y` is non-decreasing in `y > 0` for `T ≥ 0`. -/
theorem excess_div_monotone {y₁ y₂ T : Amount} (hT : 0 ≤ T) (hy₁ : 0 < y₁) (h : y₁ ≤ y₂) :
    excess y₁ T / y₁ ≤ excess y₂ T / y₂ := by
  have hy₂ : 0 < y₂ := lt_of_lt_of_le hy₁ h
  rcases le_total y₁ T with h1 | h1
  · rw [excess_eq_zero_of_le h1, zero_div]
    exact div_nonneg (excess_nonneg y₂ T) (le_of_lt hy₂)
  · have h2 : T ≤ y₂ := le_trans h1 h
    rw [excess_eq_sub h1, excess_eq_sub h2]
    rw [sub_div, sub_div, div_self (ne_of_gt hy₁), div_self (ne_of_gt hy₂)]
    have hTdiv : T / y₂ ≤ T / y₁ := by
      rw [div_le_div_iff₀ hy₂ hy₁]
      exact mul_le_mul_of_nonneg_left h hT
    linarith

/-- **Theorem (Global Progressivity of `ITA s. 117(2)` — Average Tax Rate Monotonicity)**:
For all `0 < y₁ ≤ y₂`, the average statutory federal tax rate is monotonically non-decreasing:
`federalTax y₁ / y₁ ≤ federalTax y₂ / y₂`. -/
theorem progressive_average_tax_rate_monotone {y₁ y₂ : Amount}
    (hy₁ : 0 < y₁) (h : y₁ ≤ y₂) :
    federalTax y₁ / y₁ ≤ federalTax y₂ / y₂ := by
  have hy₂ : 0 < y₂ := lt_of_lt_of_le hy₁ h
  unfold federalTax
  dsimp only
  rw [itaFormula_of_nonneg (le_of_lt hy₁), itaFormula_of_nonneg (le_of_lt hy₂)]
  have hq1 := excess_div_monotone (T := s117Threshold1) (by norm_num [s117Threshold1]) hy₁ h
  have hq2 := excess_div_monotone (T := s117Threshold2) (by norm_num [s117Threshold2]) hy₁ h
  have hq3 := excess_div_monotone (T := s117Threshold3) (by norm_num [s117Threshold3]) hy₁ h
  have hq4 := excess_div_monotone (T := s117Threshold4) (by norm_num [s117Threshold4]) hy₁ h
  have hLin : ∀ y : Amount, y ≠ 0 →
      (s117Rate1 * y +
        (s117Rate2 - s117Rate1) * excess y s117Threshold1 +
        (s117Rate3 - s117Rate2) * excess y s117Threshold2 +
        (s117Rate4 - s117Rate3) * excess y s117Threshold3 +
        (s117Rate5 - s117Rate4) * excess y s117Threshold4) / y =
      s117Rate1 +
        (s117Rate2 - s117Rate1) * (excess y s117Threshold1 / y) +
        (s117Rate3 - s117Rate2) * (excess y s117Threshold2 / y) +
        (s117Rate4 - s117Rate3) * (excess y s117Threshold3 / y) +
        (s117Rate5 - s117Rate4) * (excess y s117Threshold4 / y) := by
    intro y hne
    field_simp [hne]
  rw [hLin y₁ (ne_of_gt hy₁), hLin y₂ (ne_of_gt hy₂)]
  unfold s117Rate1 s117Rate2 s117Rate3 s117Rate4 s117Rate5
  linarith

/-! ### Basic Personal Amount High-Income Clawback (`ITA ss. 118(1), 118(1.1)`) -/

/-- Unindexed base BPA (`$12,298`) and enhanced BPA (`$15,000`) in `ITA s. 118(1.1)`. -/
def bpaBaseA : Amount := 12298
def bpaEnhancedF : Amount := 15000

/-- **ITA s. 118(1.1)**: Exact statutory Basic Personal Amount `A + (C - D * E)` as a function
of Division B Net Income `netIncomeH`. -/
def basicPersonalAmount (netIncomeH : Amount) : Amount :=
  let c := bpaEnhancedF - bpaBaseA
  let j := s117Threshold4 - s117Threshold3
  let e := min 1 (excess netIncomeH s117Threshold3 / j)
  bpaBaseA + (c - c * e)

/-- **ITA s. 118(1)**: Non-refundable Basic Personal Tax Credit `appropriatePercentage * BPA`
(where `appropriatePercentage` is the lowest bracket rate `s117Rate1 = 14%`, `ITA s. 248(1)`). -/
def basicPersonalTaxCredit (netIncomeH : Amount) : Amount :=
  s117Rate1 * basicPersonalAmount netIncomeH

/-- **Theorem (BPA Clawback Hidden Marginal Rate Theorem — `ITA ss. 117(2)(d), 118(1.1)`)**:
Inside the 4th federal bracket `[$177,882, $253,414]` (when `netIncome = taxableIncome = y`),
every extra dollar of income increases `federalTax y - basicPersonalTaxCredit y` not by the
headline `29%` rate, but by the exact higher effective marginal rate
`29/100 + (14/100) * (2702 / 75532) = 557123 / 1888300` (`≈ 29.5008%`, still `< 33%`). -/
theorem bpa_clawback_hidden_marginal_rate {y₁ y₂ : Amount}
    (hLow : s117Threshold3 ≤ y₁) (hOrd : y₁ ≤ y₂) (hHigh : y₂ ≤ s117Threshold4) :
    let netTax := fun y => federalTax y - basicPersonalTaxCredit y
    let hiddenSurcharge : Rate := s117Rate1 * ((bpaEnhancedF - bpaBaseA) /
      (s117Threshold4 - s117Threshold3))
    netTax y₂ - netTax y₁ = (s117Rate4 + hiddenSurcharge) * (y₂ - y₁) ∧
      s117Rate4 < s117Rate4 + hiddenSurcharge ∧
      s117Rate4 + hiddenSurcharge < s117Rate5 := by
  intro netTax hiddenSurcharge
  have h13 : s117Threshold1 ≤ s117Threshold3 := by norm_num [s117Threshold1, s117Threshold3]
  have h23 : s117Threshold2 ≤ s117Threshold3 := by norm_num [s117Threshold2, s117Threshold3]
  have eval4 : ∀ y : Amount, s117Threshold3 ≤ y → y ≤ s117Threshold4 →
      netTax y =
        (s117Rate1 * s117Threshold1 +
          s117Rate2 * (s117Threshold2 - s117Threshold1) +
          s117Rate3 * (s117Threshold3 - s117Threshold2) +
          s117Rate4 * (y - s117Threshold3)) -
        s117Rate1 * (bpaBaseA + (bpaEnhancedF - bpaBaseA) *
          (1 - (y - s117Threshold3) / (s117Threshold4 - s117Threshold3))) := by
    intro y hL hU
    have hy0 : 0 ≤ y := le_trans (by norm_num [s117Threshold3]) hL
    have hNot1 : ¬ y ≤ s117Threshold1 := by
      have : s117Threshold1 < s117Threshold3 := by norm_num [s117Threshold1, s117Threshold3]
      linarith
    have hNot2 : ¬ y ≤ s117Threshold2 := by
      have : s117Threshold2 < s117Threshold3 := by norm_num [s117Threshold2, s117Threshold3]
      linarith
    have hNot3 : ¬ y ≤ s117Threshold3 ∨ y = s117Threshold3 := by
      rcases lt_or_eq_of_le hL with hlt | heq
      · exact Or.inl (not_le.mpr hlt)
      · exact Or.inr heq.symm
    dsimp only [netTax]
    rw [← federalTaxLiteral_eq_federalTax]
    unfold federalTaxLiteral basicPersonalTaxCredit basicPersonalAmount
    dsimp only
    rw [itaFormula_of_nonneg hy0, excess_eq_sub hL]
    have hMin : min 1 ((y - s117Threshold3) / (s117Threshold4 - s117Threshold3)) =
        (y - s117Threshold3) / (s117Threshold4 - s117Threshold3) := by
      apply min_eq_right
      have hJpos : 0 < s117Threshold4 - s117Threshold3 := by
        norm_num [s117Threshold3, s117Threshold4]
      rw [div_le_one hJpos]
      linarith
    rw [hMin]
    rcases hNot3 with hlt3 | heq3
    · simp only [hNot1, hNot2, hlt3, hU, ↓reduceIte]
      ring
    · subst heq3
      simp only [hNot1, hNot2, le_refl, ↓reduceIte]
      ring
  refine ⟨?_, ?_, ?_⟩
  · rw [eval4 y₂ (le_trans hLow hOrd) hHigh, eval4 y₁ hLow (le_trans hOrd hHigh)]
    dsimp only [hiddenSurcharge]
    ring
  · dsimp only [hiddenSurcharge]
    norm_num [s117Rate1, s117Rate4, bpaEnhancedF, bpaBaseA, s117Threshold3, s117Threshold4]
  · dsimp only [hiddenSurcharge]
    norm_num [s117Rate1, s117Rate4, s117Rate5, bpaEnhancedF, bpaBaseA,
      s117Threshold3, s117Threshold4]

/-! ### Corporate–Personal Dividend Tax Integration (`ITA ss. 82(1)(b), 121, 125`) -/

/-- Classification of taxable dividends from a Canadian corporation (`ITA s. 82(1)`). -/
inductive CanadianDividendKind where
  /-- Eligible dividend (`ITA s. 89(1)`): `38%` gross-up (`s. 82(1)(b)(ii)(D)`), `6/11` of
  gross-up federal DTC (`s. 121(b)(iv)`). -/
  | eligible
  /-- Non-eligible (SBD) dividend: `15%` gross-up (`s. 82(1)(b)(i)(B)`), `9/13` of gross-up
  federal DTC (`s. 121(a)(ii)`). -/
  | nonEligible
  deriving Repr, DecidableEq

/-- **ITA s. 82(1)(b)**: Statutory dividend gross-up rate (`38/100` or `15/100`). -/
def CanadianDividendKind.grossUpRate : CanadianDividendKind → Rate
  | .eligible => 38 / 100
  | .nonEligible => 15 / 100

/-- **ITA s. 121(a)(ii) & (b)(iv)**: Statutory federal Dividend Tax Credit fraction applied to
the `s. 82(1)(b)` gross-up amount (`6/11` for eligible; `9/13` for non-eligible). -/
def CanadianDividendKind.federalDTCFractionOfGrossUp : CanadianDividendKind → Rate
  | .eligible => 6 / 11
  | .nonEligible => 9 / 13

/-- Total grossed-up dividend included in `ITA s. 3(a)` property income (`ITA s. 82(1)`). -/
def grossedUpDividendInclusion (k : CanadianDividendKind) (cashDividend : Amount) : Amount :=
  (1 + k.grossUpRate) * cashDividend

/-- Federal Dividend Tax Credit deductible under `ITA s. 121`. -/
def federalDividendTaxCredit (k : CanadianDividendKind) (cashDividend : Amount) : Amount :=
  k.federalDTCFractionOfGrossUp * (k.grossUpRate * cashDividend)

/-- **Theorem (Corporate–Personal Full Tax Integration Neutrality Theorem)**:
Suppose `$P` of pre-tax corporate profit is taxed at combined federal+provincial corporate rate
`τ_corp`, the after-tax profit `(1 - τ_corp) * P` is distributed as a cash dividend with gross-up
rate `g`, taxed personally at combined marginal rate `m`, and credited with combined federal +
provincial dividend tax credits equal to the gross-up `g * cashDividend` (i.e. `federalDTC +
provincialDTC = g * cashDividend`). Whenever the corporate rate matches the statutory benchmark
`τ_corp = g / (1 + g)` (`38/138 ≈ 27.54%` for eligible; `15/115 ≈ 13.04%` for non-eligible),
**the shareholder's final after-tax cash equals `(1 - m) * P` identically for EVERY personal
marginal tax rate `m`** — completely eliminating double taxation! -/
theorem corporate_personal_dividend_integration_neutrality
    (P g m τ_corp : Amount) (hg : -1 < g)
    (hBench : τ_corp = g / (1 + g)) :
    let cashDiv := (1 - τ_corp) * P
    let grossedUp := (1 + g) * cashDiv
    let personalTaxNetOfCombinedDTC := m * grossedUp - g * cashDiv
    cashDiv - personalTaxNetOfCombinedDTC = (1 - m) * P := by
  intro cashDiv grossedUp personalTaxNetOfCombinedDTC
  have h1g : 1 + g ≠ 0 := by linarith
  dsimp only [personalTaxNetOfCombinedDTC, grossedUp, cashDiv]
  rw [hBench]
  field_simp [h1g]
  ring

/-! ### Reformed Alternative Minimum Tax (`ITA ss. 120.2, 127.5, 127.51, 127.52`) -/

/-- Statutory AMT rate `20.5%` (`ITA s. 127.51` variable `A`) and exemption threshold
(`s117Threshold3 = $177,882`, `ITA s. 127.51` variable `C(a)`). -/
def amtRate : Rate := 205 / 1000
def amtExemption : Amount := s117Threshold3

/-- **ITA s. 127.51**: Individual's `minimum amount` for the year: `A * (B - C) - D`, floored
at `0` by `ITA s. 257`. -/
def computeMinimumAmount (adjustedTaxableIncome basicMinTaxCredit : Amount) : Amount :=
  excess (amtRate * excess adjustedTaxableIncome amtExemption)
    (itaFormula basicMinTaxCredit)

/-- **ITA s. 127.5**: Notwithstanding any other provision of Part I, an individual's tax
payable under Part I is not less than `minimumAmount` (`max regularTax minimumAmount`). -/
def partITaxPayableWithAMT (regularTax adjustedTaxableIncome basicMinTaxCredit : Amount) :
    Amount :=
  max (itaFormula regularTax)
    (computeMinimumAmount adjustedTaxableIncome basicMinTaxCredit)

/-- **ITA s. 120.2**: Additional minimum tax paid in the year eligible for 7-year carryforward
against future regular Part I tax excesses. -/
def amtCarryforwardGenerated (regularTax adjustedTaxableIncome basicMinTaxCredit : Amount) :
    Amount :=
  excess (computeMinimumAmount adjustedTaxableIncome basicMinTaxCredit)
    (itaFormula regularTax)

/-- **Theorem (`ITA ss. 127.5 & 120.2` AMT Floor & Carryforward Decomposition)**:
`partITaxPayableWithAMT` equals `itaFormula regularTax + amtCarryforwardGenerated`, and vanishes
back to `itaFormula regularTax` whenever `adjustedTaxableIncome ≤ $177,882`. -/
theorem amt_floor_and_exemption_properties
    (regularTax adjustedTaxableIncome basicMinTaxCredit : Amount) :
    partITaxPayableWithAMT regularTax adjustedTaxableIncome basicMinTaxCredit =
      itaFormula regularTax +
        amtCarryforwardGenerated regularTax adjustedTaxableIncome basicMinTaxCredit ∧
      (adjustedTaxableIncome ≤ amtExemption →
        partITaxPayableWithAMT regularTax adjustedTaxableIncome basicMinTaxCredit =
          itaFormula regularTax) := by
  constructor
  · unfold partITaxPayableWithAMT amtCarryforwardGenerated
    rcases le_total (itaFormula regularTax)
        (computeMinimumAmount adjustedTaxableIncome basicMinTaxCredit) with h | h
    · rw [max_eq_right h, excess_eq_sub h]
      ring
    · rw [max_eq_left h, excess_eq_zero_of_le h, add_zero]
  · intro hBelow
    have hMin0 : computeMinimumAmount adjustedTaxableIncome basicMinTaxCredit = 0 := by
      unfold computeMinimumAmount
      rw [excess_eq_zero_of_le hBelow, mul_zero]
      exact excess_eq_zero_of_le (itaFormula_nonneg _)
    unfold partITaxPayableWithAMT
    rw [hMin0]
    exact max_eq_left (itaFormula_nonneg _)

end CanadianTax

end
