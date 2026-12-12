/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.RegisteredPlans
public import CanadianTaxLean.TaxComputation

/-!
# Pensions, CPP, OAS Clawback & Pension Splitting (`ITA ss. 60(e), 60(w), 60.03, 118(3), 180.2`)

This module formalizes Canada's retirement income, public pension contribution, clawback, and
spousal pension-splitting architecture directly from consolidated `db/canlaw.duckdb`:

1. **Canada Pension Plan (`CPP`) Base vs. Enhanced (`ITA ss. 60(e), 60(e.1), 118.7`)**:
   * Employee Base CPP (`4.95%` up to YMPE above `$3,500` YBE) receives a `14%` non-refundable tax
     credit (`ITA s. 118.7`), whereas Enhanced Tier 1 (`1.00%`) + Tier 2 (`4.00%` up to YAMPE)
     receive a **full Division B Net Income deduction (`ITA s. 60(e.1)`)**!
   * Self-employed contributors deduct the employer-equivalent base half (`s. 60(e)`) plus `100%`
     of both enhanced halves (`s. 60(e)`/`(e.1)`), claiming `s. 118.7` on the employee base half.
2. **Old Age Security (`OAS`) Part I.2 Recovery Tax & `ITA s. 60(w)` Circular-Breaker Dampening**:
   * Verbatim `ITA s. 180.2(1)–(2)`: `adjusted income` excludes `s. 60(w)` (breaking the
     `s. 180.2 ↔ s. 60(w)` circular dependency loop!), imposing `15%` recovery tax above the OAS
     threshold up to gross OAS received.
   * `ITA s. 60(w)` deducts the Part I.2 OAS recovery tax in computing Division B Net Income,
     proving our **`oas_clawback_s60w_dampened_marginal_rate`** theorem: the true combined Part I +
     Part I.2 marginal rate inside the OAS recovery band is `m + 0.15 * (1 - m)`, strictly less
     than the commonly misquoted `m + 0.15`!
3. **Pension Income Splitting (`ITA s. 60.03`) & Pension Income Credit (`ITA s. 118(3)`)**:
   * Proves universal continuous convexity of `ITA s. 117(2)` `federalTax` over `ℚ`
     (`federalTax_equalizing_transfer_nonincreasing`): **every** equalizing `s. 60.03` pension
     transfer (`0 ≤ δ ≤ highInc - lowInc`) weakly reduces combined spousal gross federal tax, while
     unlocking up to `$280` (`14% * $2,000`) of additional `ITA s. 118(3)` pension tax credit and
     reducing `ITA s. 180.2` OAS clawback!
-/

@[expose] public section

namespace CanadianTax

/-! ### 1. CPP Base vs. Enhanced Tax Treatment (`ITA ss. 60(e), 60(e.1), 118.7`) -/

/-- Annual CPP contribution parameters (`CPP Act ss. 8, 10`). -/
structure CPPParameters where
  /-- Year's Basic Exemption (`YBE`, `$3,500`). -/
  ybe : Amount
  /-- Year's Maximum Pensionable Earnings (`YMPE`, e.g. `$71,300` / `$73,200`). -/
  ympe : Amount
  /-- Year's Additional Maximum Pensionable Earnings (`YAMPE`, Tier 2 ceiling). -/
  yampe : Amount
  /-- Employee base CPP contribution rate (`495 / 10000 = 4.95%`). -/
  baseEmployeeRate : Rate
  /-- Employee first additional (Tier 1 enhanced) CPP rate (`100 / 10000 = 1.00%`). -/
  tier1EnhancedRate : Rate
  /-- Employee second additional (Tier 2 enhanced) CPP rate (`400 / 10000 = 4.00%`). -/
  tier2EnhancedRate : Rate
  deriving Repr, DecidableEq

/-- Standard post-2024 two-tier CPP rates (`4.95%` base, `1.00%` Tier 1, `4.00%` Tier 2). -/
def standardCPPParams (ympeVal yampeVal : Amount) : CPPParameters :=
  { ybe := 3500
    ympe := ympeVal
    yampe := yampeVal
    baseEmployeeRate := 495 / 10000
    tier1EnhancedRate := 100 / 10000
    tier2EnhancedRate := 400 / 10000 }

/-- Decomposition of an employee's CPP contributions into `ITA s. 118.7` credit-eligible Base CPP
and `ITA s. 60(e.1)` Net-Income-deductible Enhanced CPP. -/
structure EmployeeCPPSplit where
  /-- Base CPP contribution eligible for the `14%` `ITA s. 118.7` non-refundable tax credit. -/
  baseCreditableCPP : Amount
  /-- Enhanced (Tier 1 + Tier 2) CPP contribution deductible from Net Income under `s. 60(e.1)`. -/
  enhancedDeductibleCPP : Amount
  deriving Repr, DecidableEq

/-- Compute an employee's Base vs. Enhanced CPP contributions on pensionable salary `wages`. -/
def computeEmployeeCPP (p : CPPParameters) (wages : Amount) : EmployeeCPPSplit :=
  let w := itaFormula wages
  let tier1Band := excess (min w p.ympe) p.ybe
  let tier2Band := excess (min w p.yampe) p.ympe
  { baseCreditableCPP := p.baseEmployeeRate * tier1Band
    enhancedDeductibleCPP := p.tier1EnhancedRate * tier1Band + p.tier2EnhancedRate * tier2Band }

/-- **Theorem (`ITA s. 60(e.1)` Deduction Beats `ITA s. 118.7` Credit in Every Bracket Above 1st)**:
For any taxpayer facing personal marginal Part I tax rate `m > s117Rate1` (`14%`), `$1` of
Enhanced CPP (`C > 0`) deducted under `s. 60(e.1)` saves strictly more Part I income tax than `$1`
of Base CPP credited at the `14%` appropriate percentage under `s. 118.7`! -/
theorem enhanced_cpp_deduction_beats_base_credit_above_first_bracket
    (C m : Amount) (hC : 0 < C) (hm : s117Rate1 < m) :
    s117Rate1 * C < m * C ∧
      m * C - s117Rate1 * C = (m - s117Rate1) * C := by
  exact ⟨mul_lt_mul_of_pos_right hm hC, by ring⟩

/-! ### 2. Old Age Security (`OAS`) Clawback (`ITA s. 180.2`) & `ITA s. 60(w)` Dampening -/

/-- **ITA s. 180.2(2)**: Part I.2 Old Age Security Recovery Tax `A * (1 - B)`, where `A` is the
lesser of net OAS pension included in Part I (`netOAS`) and `15%` of `excess adjustedIncome
oasThreshold`, and `B` is the Part XIII non-resident withholding tax rate (`0` for residents). -/
def computeOASRecoveryTax (netOAS adjustedIncome oasThreshold : Amount)
    (partXIIIRateB : Rate := 0) : Amount :=
  let clawbackRate : Rate := 15 / 100
  let varA := min (itaFormula netOAS) (clawbackRate * excess adjustedIncome oasThreshold)
  excess 1 (itaFormula partXIIIRateB) * varA

/-- **ITA s. 60(w)**: Division B Net Income after deducting the Part I.2 OAS Recovery Tax. -/
def netIncomeAfterOASClawback (pre60wIncome netOAS oasThreshold : Amount) : Amount :=
  excess pre60wIncome (computeOASRecoveryTax netOAS pre60wIncome oasThreshold 0)

/-- **Theorem (`ITA s. 180.2` + `ITA s. 60(w)` Dampened OAS Clawback Marginal Rate Theorem)**:
Inside the active OAS recovery band (`oasThreshold ≤ y₁ < y₂` and `(15/100)*(y₂ - oasThreshold)
≤ netOAS` for a Canadian resident `B = 0`), if Part I tax operates at marginal slope `m > 0` on
`netIncomeAfterOASClawback`, then earning `y₂ - y₁` additional pre-`60(w)` income increases
combined `(Part I + Part I.2)` tax by:
`(m + (15 / 100) * (1 - m)) * (y₂ - y₁)` — **strictly LESS** than `(m + 15 / 100) * (y₂ - y₁)`! -/
theorem oas_clawback_s60w_dampened_marginal_rate
    (netOAS oasThreshold y₁ y₂ m : Amount)
    (hThresh0 : 0 ≤ oasThreshold)
    (hBandLow : oasThreshold ≤ y₁)
    (hLt : y₁ < y₂)
    (hNotExhausted : (15 / 100) * (y₂ - oasThreshold) ≤ netOAS)
    (hmPos : 0 < m) :
    let totalTax := fun y =>
      m * netIncomeAfterOASClawback y netOAS oasThreshold +
        computeOASRecoveryTax netOAS y oasThreshold 0
    totalTax y₂ - totalTax y₁ = (m + (15 / 100) * (1 - m)) * (y₂ - y₁) ∧
      totalTax y₂ - totalTax y₁ < (m + 15 / 100) * (y₂ - y₁) := by
  intro totalTax
  have hOAS0 : 0 ≤ netOAS := by linarith
  have evalY : ∀ y : Amount, oasThreshold ≤ y → (15 / 100) * (y - oasThreshold) ≤ netOAS →
      totalTax y = m * (y - (15 / 100) * (y - oasThreshold)) +
        (15 / 100) * (y - oasThreshold) := by
    intro y hLow hCap
    dsimp only [totalTax]
    unfold netIncomeAfterOASClawback computeOASRecoveryTax
    rw [itaFormula_zero, excess_zero_right zero_le_one, one_mul,
      itaFormula_of_nonneg hOAS0, excess_eq_sub hLow, min_eq_right hCap]
    have hRecLeY : (15 / 100) * (y - oasThreshold) ≤ y := by linarith
    rw [excess_eq_sub hRecLeY]
  have hCap₁ : (15 / 100) * (y₁ - oasThreshold) ≤ netOAS := by linarith
  have hDiff : totalTax y₂ - totalTax y₁ = (m + (15 / 100) * (1 - m)) * (y₂ - y₁) := by
    rw [evalY y₂ (le_trans hBandLow (le_of_lt hLt)) hNotExhausted,
      evalY y₁ hBandLow hCap₁]
    ring
  refine ⟨hDiff, ?_⟩
  rw [hDiff]
  have hSave : 0 < (15 / 100) * m * (y₂ - y₁) :=
    mul_pos (mul_pos (by norm_num) hmPos) (sub_pos.mpr hLt)
  linarith

/-! ### 3. `ITA s. 117(2)` Convexity & Spousal Pension Splitting (`ITA ss. 60.03, 118(3)`) -/

/-- **Equalizing-Transfer Convexity Lemma for `excess · T`**:
For any threshold `T`, any `a ≤ b`, and any equalizing transfer `0 ≤ δ ≤ b - a`, moving `δ` from
`b` to `a` never increases `excess · T` sum (`excess (b - δ) T + excess (a + δ) T ≤ excess b T +
excess a T`). -/
theorem excess_equalizing_transfer_le (a b δ T : Amount)
    (hδ0 : 0 ≤ δ) (hδMax : δ ≤ b - a) :
    excess (b - δ) T + excess (a + δ) T ≤ excess b T + excess a T := by
  have hbT : b - T ≤ excess b T := le_max_right 0 (b - T)
  have haT : a - T ≤ excess a T := le_max_right 0 (a - T)
  have hb0 : 0 ≤ excess b T := excess_nonneg b T
  have ha0 : 0 ≤ excess a T := excess_nonneg a T
  rcases le_total T (b - δ) with h1 | h1 <;> rcases le_total T (a + δ) with h2 | h2
  · rw [excess_eq_sub h1, excess_eq_sub h2]; linarith
  · rw [excess_eq_sub h1, excess_eq_zero_of_le h2]; linarith
  · rw [excess_eq_zero_of_le h1, excess_eq_sub h2]; linarith
  · rw [excess_eq_zero_of_le h1, excess_eq_zero_of_le h2]; linarith

/-- **Theorem (Universal Continuous `ℚ`-Convexity of `ITA s. 117(2)` Progressive Tax Under
Spousal Splitting — `ITA s. 60.03`)**:
For **every** pair of non-negative taxable incomes `0 ≤ lowInc ≤ highInc` and **every** equalizing
transfer `0 ≤ δ ≤ highInc - lowInc` (including every valid `s. 60.03` up-to-`50%` pension split
`0 ≤ δ ≤ (highInc - lowInc) / 2`), transferring `δ` from the higher-income spouse to the lower-
income spouse **never increases** combined household gross federal tax! -/
theorem federalTax_pension_split_never_increases_couple_tax
    (lowInc highInc δ : Amount)
    (hLow0 : 0 ≤ lowInc) (hδ0 : 0 ≤ δ) (hδMax : δ ≤ highInc - lowInc) :
    federalTax (highInc - δ) + federalTax (lowInc + δ) ≤
      federalTax highInc + federalTax lowInc := by
  have hHigh0 : 0 ≤ highInc := by linarith
  have hSub0 : 0 ≤ highInc - δ := by linarith
  have hAdd0 : 0 ≤ lowInc + δ := by linarith
  unfold federalTax
  dsimp only
  rw [itaFormula_of_nonneg hHigh0, itaFormula_of_nonneg hLow0,
    itaFormula_of_nonneg hSub0, itaFormula_of_nonneg hAdd0]
  have h1 := excess_equalizing_transfer_le lowInc highInc δ s117Threshold1 hδ0 hδMax
  have h2 := excess_equalizing_transfer_le lowInc highInc δ s117Threshold2 hδ0 hδMax
  have h3 := excess_equalizing_transfer_le lowInc highInc δ s117Threshold3 hδ0 hδMax
  have h4 := excess_equalizing_transfer_le lowInc highInc δ s117Threshold4 hδ0 hδMax
  unfold s117Rate1 s117Rate2 s117Rate3 s117Rate4 s117Rate5
  linarith

/-- **ITA s. 118(3)**: Federal Pension Income Tax Credit `appropriatePercentage * min 2000 E`. -/
def pensionIncomeTaxCredit (eligiblePension : Amount) : Amount :=
  s117Rate1 * min 2000 (itaFormula eligiblePension)

/-- **ITA s. 60.03(1)**: Maximum permissible `split-pension amount` `0.5 * A * (B / C)`. -/
def maxSplitPensionAmount (eligiblePensionA : Amount) (marriedMonthsB yearMonthsC : ℕ) :
    Amount :=
  if yearMonthsC = 0 then
    0
  else
    (1 / 2) * itaFormula eligiblePensionA *
      ((min marriedMonthsB yearMonthsC : ℕ) : Amount) / (yearMonthsC : Amount)

/-- **Theorem (`ITA s. 60.03(2)` + `s. 118(3)` Double Pension Credit Creation)**:
When Spouse 1 has `≥ $4,000` of eligible pension income and Spouse 2 has `$0` of eligible pension
income, electing a `$2,000` `s. 60.03` pension split preserves Spouse 1's full `$280` (`14% *
$2,000`) pension credit while creating a brand-new `$280` pension credit for Spouse 2! -/
theorem pension_splitting_doubles_s118_3_pension_credit
    (pension1 : Amount) (hP1 : 4000 ≤ pension1) :
    let split := (2000 : Amount)
    (pensionIncomeTaxCredit (pension1 - split) + pensionIncomeTaxCredit split) -
      (pensionIncomeTaxCredit pension1 + pensionIncomeTaxCredit 0) = 280 := by
  intro split
  dsimp only [split]
  unfold pensionIncomeTaxCredit s117Rate1
  have hP10 : 0 ≤ pension1 := by linarith
  have hSub0 : 0 ≤ pension1 - 2000 := by linarith
  have h2000 : (0 : Amount) ≤ 2000 := by norm_num
  rw [itaFormula_of_nonneg hP10, itaFormula_of_nonneg hSub0,
    itaFormula_of_nonneg h2000, itaFormula_zero]
  rw [min_eq_left (by linarith : (2000 : Amount) ≤ pension1 - 2000),
    min_eq_left (le_refl (2000 : Amount)),
    min_eq_left (by linarith : (2000 : Amount) ≤ pension1),
    min_eq_right (by norm_num : (0 : Amount) ≤ 2000)]
  norm_num

end CanadianTax

end
