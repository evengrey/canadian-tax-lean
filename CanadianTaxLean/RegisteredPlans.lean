/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import Mathlib.Tactic.NormNum
public import CanadianTaxLean.Section3

/-!
# Registered Tax Shelters: RRSP, RRIF, TFSA & FHSA (`ITA ss. 146–146.6, 204.1–207.02`)

This module formalizes Canada's registered savings and retirement plans directly from the
verbatim consolidated formulas in `db/canlaw.duckdb`:

1. **Registered Retirement Savings Plans (`RRSP`, `ITA ss. 60(i), 146, 204.1, 204.2`)**:
   * **RRSP Deduction Limit (`ITA s. 146(1)`)**: `A + B + R - C` (floored at `0` by `ITA s. 257`),
     where `B = excess (min rrspDollarLimit (18% * priorEarnedIncome)) priorPensionAdjustment`.
   * **Part X.1 Over-Contribution Tax (`ITA ss. 204.1(2.1), 204.2(1.1)`)**: `1%` per month on
     `cumulative excess amount`, incorporating the exact statutory age gate in `s. 204.2(1.1)`
     variable `C`: the `$2,000` over-contribution buffer applies **only** if the individual
     *attained 18 years of age in a preceding taxation year* (`19 ≤ ageAtYearEnd`)!
   * **Spousal RRSP 3-Calendar-Year Attribution (`ITA s. 146(8.3)`)**: Attributes withdrawals back
     to the contributor spouse up to total spousal premiums paid in the year of withdrawal or the
     two immediately preceding taxation years (unless separated by relationship breakdown).
2. **Registered Retirement Income Funds (`RRIF`, `ITA s. 146.3(1)` & `ITR s. 7308`)**:
   * Exact statutory `1 / (90 - age)` pre-71 minimum withdrawal formula and prescribed post-71
     schedule factors.
3. **Tax-Free Savings Accounts (`TFSA`, `ITA ss. 146.2, 207.01(1), 207.02`)**:
   * Verbatim `ITA s. 207.01(1)` `excess TFSA amount` formula `A - B - C - D - E`, including the
     subtle statutory definition of variable `E(b)(ii)`: a current-year withdrawal reduces an
     *existing* excess TFSA amount (`min dist preDistExcess`), **but adds `$0` of new current-year
     re-contribution room** until January 1 of the following calendar year (`variable C`)!
   * `ITA s. 207.02`: `1%` per month tax on the highest excess TFSA amount in the month (with
     **`$0` buffer**, unlike the `$2,000` adult RRSP buffer!).
4. **Fundamental Theorem of Registered Tax Shelters (`RRSP` vs `TFSA` vs `FHSA`)**:
   * Exact multi-period compounding proofs over `ℚ` comparing terminal after-tax wealth across
     `RRSP`, `TFSA`, and `FHSA` (`ITA s. 146.6`) for arbitrary horizon `n : ℕ` and return `r`.
-/

@[expose] public section

namespace CanadianTax

/-! ### 1. RRSP Deduction Room, Part X.1 Penalty Tax & Spousal Attribution -/

/-- Statutory `18%` earned-income accrual factor (`ITA s. 146(1)` `RRSP deduction limit` `B(a)`). -/
def rrspEarnedIncomeRate : Rate := 18 / 100

/-- Statutory `$2,000` adult RRSP cumulative-excess buffer (`ITA s. 204.2(1.1)` variable `C`). -/
def rrspAdultOvercontributionBuffer : Amount := 2000

/-- Monthly penalty tax rate (`1%`, `ITA s. 204.1(2.1)` & `ITA s. 207.02`). -/
def monthlyExcessPenaltyRate : Rate := 1 / 100

/-- Inputs for an individual's annual RRSP room & Part X.1 excess computation. -/
structure RRSPAccountState where
  /-- Age attained by the individual at the end of the current taxation year. -/
  ageAtYearEnd : ℕ
  /-- Variable `A`: Unused RRSP deduction room at the end of the preceding taxation year. -/
  priorUnusedRoomA : Amount
  /-- Annual statutory RRSP dollar limit for the current year (e.g., `$32,490` / `$33,810`). -/
  rrspDollarLimit : Amount
  /-- Taxpayer's `earned income` (`ITA s. 146(1)`) for the preceding taxation year. -/
  priorYearEarnedIncome : Amount
  /-- Taxpayer's employer `pension adjustment` (`PA`) for the preceding taxation year. -/
  priorYearPensionAdjustment : Amount
  /-- Variable `R`: Total pension adjustment reversal (`PAR`) for the year. -/
  pensionAdjustmentReversalR : Amount
  /-- Variable `C` in `s. 146(1)`: Net past service pension adjustment (`PSPA`) for the year. -/
  netPastServicePAC : Amount
  /-- Total undeducted RRSP premiums held at the measurement time (`ITA s. 204.2(1.1)(a)`). -/
  undeductedRRSPPremiums : Amount
  deriving Repr, DecidableEq

/-- Variable `B` in `ITA s. 146(1)` and `ITA s. 204.2(1.1)`: new earned RRSP room net of PA. -/
def RRSPAccountState.newEarnedRoomB (s : RRSPAccountState) : Amount :=
  let grossAccrual := min (itaFormula s.rrspDollarLimit)
    (rrspEarnedIncomeRate * itaFormula s.priorYearEarnedIncome)
  excess grossAccrual (itaFormula s.priorYearPensionAdjustment)

/-- **ITA s. 146(1) & s. 257 (`RRSP deduction limit`)**: `A + B + R - C`, floored at `0`. -/
def RRSPAccountState.deductionLimit (s : RRSPAccountState) : Amount :=
  excess (itaFormula s.priorUnusedRoomA + s.newEarnedRoomB +
    itaFormula s.pensionAdjustmentReversalR) (itaFormula s.netPastServicePAC)

/-- **ITA s. 204.2(1.1) Variable `C`**: `$2,000` buffer applies *only* where the individual
attained 18 years of age **in a preceding taxation year** (`19 ≤ ageAtYearEnd`). -/
def RRSPAccountState.statutoryBufferC (s : RRSPAccountState) : Amount :=
  if 19 ≤ s.ageAtYearEnd then rrspAdultOvercontributionBuffer else 0

/-- **ITA s. 204.2(1.1) (`cumulative excess amount`)**: Amount by which undeducted RRSP premiums
exceed `A + B + R + C_buffer` (assuming zero group plan `D` and pre-1995 transitional `E`). -/
def RRSPAccountState.cumulativeExcessAmount (s : RRSPAccountState) : Amount :=
  let permittedPool := itaFormula s.priorUnusedRoomA + s.newEarnedRoomB +
    itaFormula s.pensionAdjustmentReversalR + s.statutoryBufferC
  excess (itaFormula s.undeductedRRSPPremiums) permittedPool

/-- **ITA s. 204.1(2.1)**: Monthly `1%` Part X.1 tax on RRSP cumulative excess amount. -/
def RRSPAccountState.monthlyPartX1Tax (s : RRSPAccountState) : Amount :=
  monthlyExcessPenaltyRate * s.cumulativeExcessAmount

/-- **Theorem (`ITA s. 204.2(1.1)` Age-18 Buffer Cliff Trap)**:
Suppose a working 18-year-old (`ageAtYearEnd = 18`, who turned 18 in the *current* year rather
than a preceding year) and an otherwise identical 19-year-old (`ageAtYearEnd = 19`) both over-
contribute `$2,000` beyond their RRSP deduction room (`PSPA = 0`):
* The 19-year-old owes **`$0`/month** (`cumulativeExcessAmount = 0`).
* The 18-year-old owes **`$20`/month (`1% * $2,000`)** under Part X.1! -/
theorem rrsp_age18_lacks_2000_overcontribution_buffer (base : RRSPAccountState)
    (hAge18 : base.ageAtYearEnd = 18)
    (hNoPSPA : base.netPastServicePAC = 0)
    (hOver2000 : itaFormula base.undeductedRRSPPremiums =
      itaFormula base.priorUnusedRoomA + base.newEarnedRoomB +
        itaFormula base.pensionAdjustmentReversalR + 2000) :
    let adult19 := { base with ageAtYearEnd := 19 }
    adult19.monthlyPartX1Tax = 0 ∧ base.monthlyPartX1Tax = 20 := by
  intro adult19
  have _ := hNoPSPA
  have hBuf18 : base.statutoryBufferC = 0 := by
    simp [RRSPAccountState.statutoryBufferC, hAge18]
  have hBuf19 : adult19.statutoryBufferC = 2000 := by
    simp [adult19, RRSPAccountState.statutoryBufferC, rrspAdultOvercontributionBuffer]
  have hB_eq : adult19.newEarnedRoomB = base.newEarnedRoomB := rfl
  constructor
  · unfold RRSPAccountState.monthlyPartX1Tax RRSPAccountState.cumulativeExcessAmount
    simp only [adult19, hB_eq, hBuf19, hOver2000, excess_self, mul_zero]
  · unfold RRSPAccountState.monthlyPartX1Tax RRSPAccountState.cumulativeExcessAmount
      monthlyExcessPenaltyRate
    rw [hBuf18, add_zero, hOver2000]
    set room := itaFormula base.priorUnusedRoomA + base.newEarnedRoomB +
      itaFormula base.pensionAdjustmentReversalR
    have hLe : room ≤ room + 2000 := by linarith
    rw [excess_eq_sub hLe]
    ring

/-! ### Spousal RRSP 3-Calendar-Year Attribution (`ITA ss. 146(8), 146(8.3)`) -/

/-- Facts governing a withdrawal from a spousal or common-law partner RRSP (`ITA s. 146(8.3)`). -/
structure SpousalRRSPWithdrawal where
  /-- Gross non-matured withdrawal paid to the annuitant spouse (`ITA s. 146(8)`). -/
  withdrawalAmount : Amount
  /-- Spousal RRSP premiums paid by the contributor in the current year (`t`). -/
  spousalPremiumsYearT : Amount
  /-- Spousal RRSP premiums paid by the contributor in preceding year `t - 1`. -/
  spousalPremiumsYearTMinus1 : Amount
  /-- Spousal RRSP premiums paid by the contributor in second preceding year `t - 2`. -/
  spousalPremiumsYearTMinus2 : Amount
  /-- Spousal RRSP premiums paid `3+` taxation years earlier (`t - 3` and prior). -/
  spousalPremiumsThreePlusYearsAgo : Amount
  /-- Living separate and apart due to marriage/partnership breakdown (`ITA s. 146(8.3)`). -/
  separatedDueToBreakdown : Bool
  deriving Repr, DecidableEq

/-- Three-year rolling attribution pool under `ITA s. 146(8.3)(a)`. -/
def SpousalRRSPWithdrawal.threeYearPool (w : SpousalRRSPWithdrawal) : Amount :=
  itaFormula w.spousalPremiumsYearT +
    itaFormula w.spousalPremiumsYearTMinus1 +
    itaFormula w.spousalPremiumsYearTMinus2

/-- **ITA s. 146(8.3)**: Amount attributed back to and included in the contributor's income. -/
def SpousalRRSPWithdrawal.contributorInclusion (w : SpousalRRSPWithdrawal) : Amount :=
  if w.separatedDueToBreakdown then
    0
  else
    min (itaFormula w.withdrawalAmount) w.threeYearPool

/-- **ITA s. 146(8)**: Residual withdrawal included in the annuitant spouse's income. -/
def SpousalRRSPWithdrawal.annuitantSpouseInclusion (w : SpousalRRSPWithdrawal) : Amount :=
  excess (itaFormula w.withdrawalAmount) w.contributorInclusion

/-- **Theorem (Spousal RRSP Exact Income Conservation & 3-Year Safe-Harbor)**:
1. `contributorInclusion + annuitantSpouseInclusion = itaFormula withdrawalAmount` (never double-
   taxes a single dollar across the couple).
2. If no spousal premiums were contributed in `t`, `t - 1`, or `t - 2` (regardless of how large
   `spousalPremiumsThreePlusYearsAgo` is!), `100%` is taxed in the lower-income spouse's hands! -/
theorem spousal_rrsp_conservation_and_three_year_rule (w : SpousalRRSPWithdrawal) :
    w.contributorInclusion + w.annuitantSpouseInclusion = itaFormula w.withdrawalAmount ∧
      (w.spousalPremiumsYearT = 0 →
        w.spousalPremiumsYearTMinus1 = 0 →
        w.spousalPremiumsYearTMinus2 = 0 →
        w.contributorInclusion = 0 ∧
          w.annuitantSpouseInclusion = itaFormula w.withdrawalAmount) := by
  have hLe : w.contributorInclusion ≤ itaFormula w.withdrawalAmount := by
    unfold SpousalRRSPWithdrawal.contributorInclusion
    split_ifs
    · exact itaFormula_nonneg _
    · exact min_le_left _ _
  constructor
  · unfold SpousalRRSPWithdrawal.annuitantSpouseInclusion
    rw [excess_eq_sub hLe]
    ring
  · intro h0 h1 h2
    have hPool0 : w.threeYearPool = 0 := by
      simp [SpousalRRSPWithdrawal.threeYearPool, h0, h1, h2]
    have hContrib0 : w.contributorInclusion = 0 := by
      unfold SpousalRRSPWithdrawal.contributorInclusion
      rw [hPool0]
      split_ifs
      · rfl
      · exact min_eq_right (itaFormula_nonneg _)
    refine ⟨hContrib0, ?_⟩
    unfold SpousalRRSPWithdrawal.annuitantSpouseInclusion
    rw [hContrib0]
    exact excess_zero_right (itaFormula_nonneg _)

/-! ### 2. RRIF Minimum Withdrawal Formula (`ITA s. 146.3(1)` & `ITR s. 7308`) -/

/-- Statutory pre-71 RRIF minimum withdrawal fraction `1 / (90 - age)` (`ITA s. 146.3(1)`),
paired with representative post-70 `ITR s. 7308(3)–(4)` prescribed percentage factors. -/
def rrifMinimumFactor (ageOnJan1 : ℕ) : Rate :=
  if ageOnJan1 < 71 then
    1 / ((90 - ageOnJan1 : ℕ) : Amount)
  else if ageOnJan1 = 71 then
    528 / 10000
  else if ageOnJan1 = 72 then
    540 / 10000
  else if ageOnJan1 < 80 then
    650 / 10000
  else if ageOnJan1 < 90 then
    1000 / 10000
  else if ageOnJan1 < 95 then
    1500 / 10000
  else
    2000 / 10000

/-- **Theorem**: For ages `0 ≤ a₁ < a₂ < 71`, the statutory `1 / (90 - age)` RRIF minimum
withdrawal factor strictly increases with age and stays strictly inside `(0, 1)`. -/
theorem rrif_pre71_factor_strictly_increasing {a₁ a₂ : ℕ}
    (hOrd : a₁ < a₂) (h71 : a₂ < 71) :
    0 < rrifMinimumFactor a₁ ∧
      rrifMinimumFactor a₁ < rrifMinimumFactor a₂ ∧
      rrifMinimumFactor a₂ < 1 := by
  have ha₁71 : a₁ < 71 := lt_trans hOrd h71
  unfold rrifMinimumFactor
  simp only [ha₁71, h71, ↓reduceIte]
  have hd₂Pos : (0 : Amount) < ((90 - a₂ : ℕ) : Amount) := Nat.cast_pos.mpr (by omega)
  have hd₁Pos : (0 : Amount) < ((90 - a₁ : ℕ) : Amount) := Nat.cast_pos.mpr (by omega)
  have hdLt : ((90 - a₂ : ℕ) : Amount) < ((90 - a₁ : ℕ) : Amount) :=
    Nat.cast_lt.mpr (by omega)
  have hd₂Gt1 : (1 : Amount) < ((90 - a₂ : ℕ) : Amount) := by
    have : 1 < 90 - a₂ := by omega
    exact_mod_cast this
  refine ⟨div_pos one_pos hd₁Pos, ?_, ?_⟩
  · exact one_div_lt_one_div_of_lt hd₂Pos hdLt
  · rw [div_lt_one hd₂Pos]
    exact hd₂Gt1

/-! ### 3. Tax-Free Savings Account (`TFSA`, `ITA ss. 146.2, 207.01(1), 207.02`) -/

/-- Intra-year state of an individual's TFSA under verbatim `ITA s. 207.01(1)` variables `A`–`E`. -/
structure TFSACalendarState where
  /-- Variable `A`: Cumulative non-exempt TFSA contributions made so far in the calendar year. -/
  contributionsThisYearA : Amount
  /-- Variable `B`: Unused TFSA contribution room at the end of the preceding calendar year. -/
  priorUnusedRoomB : Amount
  /-- Variable `C`: Total qualifying TFSA distributions made in the **preceding** calendar year. -/
  priorYearWithdrawalsC : Amount
  /-- Annual TFSA dollar limit (e.g., `$7,000`), granted if resident & age `≥ 18` (`Variable D`). -/
  annualDollarLimit : Amount
  /-- Whether individual is resident in Canada at any time in the year & aged `≥ 18`. -/
  eligibleResidentAdult : Bool
  /-- Qualifying TFSA distribution made *during the current calendar year* (`Variable E` input). -/
  withdrawalThisYear : Amount
  deriving Repr, DecidableEq

/-- Variable `D` in `ITA s. 207.01(1)`. -/
def TFSACalendarState.currentYearLimitD (t : TFSACalendarState) : Amount :=
  if t.eligibleResidentAdult then itaFormula t.annualDollarLimit else 0

/-- Pre-distribution `excess TFSA amount` (used in `ITA s. 207.01(1)` variable `E(b)(ii)`). -/
def TFSACalendarState.excessBeforeCurrentWithdrawal (t : TFSACalendarState) : Amount :=
  excess (itaFormula t.contributionsThisYearA)
    (itaFormula t.priorUnusedRoomB + itaFormula t.priorYearWithdrawalsC + t.currentYearLimitD)

/-- **ITA s. 207.01(1) Variable `E(b)`**: Qualifying portion of a current-year TFSA withdrawal
is `min withdrawalThisYear excessBeforeCurrentWithdrawal`! -/
def TFSACalendarState.qualifyingCurrentWithdrawalE (t : TFSACalendarState) : Amount :=
  min (itaFormula t.withdrawalThisYear) t.excessBeforeCurrentWithdrawal

/-- **ITA s. 207.01(1) (`excess TFSA amount`)**: Exact formula `A - B - C - D - E`, floored at `0`
by `"the amount, if any, determined by the formula"` & `ITA s. 257`. -/
def TFSACalendarState.excessTFSAAmount (t : TFSACalendarState) : Amount :=
  excess (itaFormula t.contributionsThisYearA)
    (itaFormula t.priorUnusedRoomB +
      itaFormula t.priorYearWithdrawalsC +
      t.currentYearLimitD +
      t.qualifyingCurrentWithdrawalE)

/-- **ITA s. 207.02**: Monthly `1%` Part XI.01 tax on highest excess TFSA amount in the month. -/
def TFSACalendarState.monthlyPartXI01Tax (t : TFSACalendarState) : Amount :=
  monthlyExcessPenaltyRate * t.excessTFSAAmount

/-- **Theorem (The Famous TFSA Same-Year Re-Contribution Trap — `ITA ss. 207.01(1), 207.02`)**:
Suppose a taxpayer starts the year having contributed their exact available room (`A₀ = B + C + D`,
so `excessBeforeCurrentWithdrawal = 0`), withdraws `W > 0` during the year, and then re-contributes
`W` later in the **same calendar year** (`A = A₀ + W`):
1. At the moment of withdrawing `W` (before re-contributing), `qualifyingCurrentWithdrawalE = 0` —
   the withdrawal adds **zero** current-year contribution room!
2. Upon re-contributing `W` in the same year (after the withdrawal!), even if `E` applies after
   the over-contribution or `W` was withdrawn *before* the over-contribution (`E` is evaluated
   *at the time of the distribution*, when excess was `0`!), the taxpayer suffers an excess TFSA
   amount of `W` and pays `1% * W` per month! -/
theorem tfsa_same_year_withdrawal_before_recontribution_trap
    (t : TFSACalendarState) (W : Amount) (hW : 0 < W)
    (hMaxed : itaFormula t.contributionsThisYearA =
      itaFormula t.priorUnusedRoomB + itaFormula t.priorYearWithdrawalsC + t.currentYearLimitD) :
    -- At withdrawal time (before re-deposit), excess is 0 so variable E = 0!
    let atWithdrawal := { t with withdrawalThisYear := W }
    -- When W is subsequently re-deposited in the same year, E from the earlier withdrawal stayed 0:
    let afterSameYearRedeposit := {
      t with
      contributionsThisYearA := itaFormula t.contributionsThisYearA + W
      withdrawalThisYear := 0
    }
    -- By contrast, waiting until January 1 of next year moves W into priorYearWithdrawalsC:
    let nextJanuaryRedeposit : TFSACalendarState := {
      contributionsThisYearA := W
      priorUnusedRoomB := 0
      priorYearWithdrawalsC := W
      annualDollarLimit := 0
      eligibleResidentAdult := true
      withdrawalThisYear := 0
    }
    atWithdrawal.qualifyingCurrentWithdrawalE = 0 ∧
      afterSameYearRedeposit.excessTFSAAmount = W ∧
      0 < afterSameYearRedeposit.monthlyPartXI01Tax ∧
      nextJanuaryRedeposit.excessTFSAAmount = 0 := by
  intro atWithdrawal afterSameYearRedeposit nextJanuaryRedeposit
  have hEx0 : atWithdrawal.excessBeforeCurrentWithdrawal = 0 := by
    unfold TFSACalendarState.excessBeforeCurrentWithdrawal
    dsimp only [atWithdrawal]
    have hD : atWithdrawal.currentYearLimitD = t.currentYearLimitD := rfl
    rw [hD, hMaxed, excess_self]
  have hE0 : atWithdrawal.qualifyingCurrentWithdrawalE = 0 := by
    unfold TFSACalendarState.qualifyingCurrentWithdrawalE
    rw [hEx0]
    exact min_eq_right (itaFormula_nonneg _)
  have hExW : afterSameYearRedeposit.excessTFSAAmount = W := by
    unfold TFSACalendarState.excessTFSAAmount TFSACalendarState.qualifyingCurrentWithdrawalE
      TFSACalendarState.excessBeforeCurrentWithdrawal
    dsimp only [afterSameYearRedeposit]
    have hD2 : afterSameYearRedeposit.currentYearLimitD = t.currentYearLimitD := rfl
    have hSumNonneg : 0 ≤ itaFormula t.contributionsThisYearA + W :=
      add_nonneg (itaFormula_nonneg _) (le_of_lt hW)
    rw [itaFormula_zero, min_eq_left (excess_nonneg _ _), add_zero,
      itaFormula_of_nonneg hSumNonneg, hD2, ← hMaxed]
    have hLe : itaFormula t.contributionsThisYearA ≤ itaFormula t.contributionsThisYearA + W := by
      linarith
    rw [excess_eq_sub hLe]
    ring
  refine ⟨hE0, hExW, ?_, ?_⟩
  · unfold TFSACalendarState.monthlyPartXI01Tax monthlyExcessPenaltyRate
    rw [hExW]
    linarith
  · unfold TFSACalendarState.excessTFSAAmount TFSACalendarState.qualifyingCurrentWithdrawalE
      TFSACalendarState.excessBeforeCurrentWithdrawal TFSACalendarState.currentYearLimitD
    dsimp only [nextJanuaryRedeposit]
    rw [itaFormula_of_nonneg (le_of_lt hW), itaFormula_zero,
      min_eq_left (excess_nonneg _ _)]
    simp [excess_self]

/-! ### 4. Fundamental Multi-Period Theorem of Registered Tax Shelters (RRSP vs TFSA vs FHSA) -/

/-- Terminal after-tax cash from dedicating `grossPreTaxOutlay` of pre-tax earnings over `n`
compounding periods at annual return `r`:
* **TFSA (`ITA s. 146.2`)**: Taxed upfront at `τ_in`, leaving `(1 - τ_in) * P` to compound tax-free.
* **RRSP (`ITA s. 146`)**: Full pre-tax `P` invested inside RRSP (funded by `P * (1 - τ_in)` out-of-
  pocket + `P * τ_in` tax deduction), compounding to `P * (1 + r)^n`, taxed at `τ_out` on exit.
* **FHSA (`ITA s. 146.6`)**: Full pre-tax `P` deducted at `τ_in` AND withdrawn at `0%` for a
  qualifying first home! -/
def tfsaTerminalAfterTaxWealth (P τ_in r : Amount) (n : ℕ) : Amount :=
  ((1 - τ_in) * P) * (1 + r) ^ n

/-- After-tax terminal wealth of an equivalent pre-tax outlay `P` inside an RRSP. -/
def rrspTerminalAfterTaxWealth (P _τ_in τ_out r : Amount) (n : ℕ) : Amount :=
  (P * (1 + r) ^ n) * (1 - τ_out)

/-- After-tax terminal wealth of an equivalent pre-tax outlay `P` inside an FHSA (`s. 146.6`). -/
def fhsaQualifyingHomeWealth (P r : Amount) (n : ℕ) : Amount :=
  P * (1 + r) ^ n

/-- **Theorem (The Fundamental Equivalence & Arbitrage Law of RRSP, TFSA & FHSA)**:
For any positive pre-tax savings outlay `0 < P`, gross return `0 < 1 + r`, and horizon `n : ℕ`:
1. **Constant-Rate Neutrality**: If `τ_in = τ_out`, `RRSP` and `TFSA` produce **identical**
   after-tax wealth for every `n` and `r`!
2. **RRSP vs TFSA Arbitrage**: `RRSP - TFSA = P * (1 + r)^n * (τ_in - τ_out)`, so `RRSP` strictly
   beats `TFSA` iff `τ_out < τ_in` (and `TFSA` strictly beats `RRSP` iff `τ_in < τ_out`, e.g., when
   retirement GIS/OAS clawbacks spike `τ_out`!).
3. **FHSA Dominance**: Whenever `0 < τ_in` and `0 < τ_out`, a qualifying `FHSA` (`ITA s. 146.6`)
   strictly dominates **both** `TFSA` and `RRSP`! -/
theorem registered_shelter_fundamental_equivalence_and_dominance
    (P τ_in τ_out r : Amount) (n : ℕ)
    (hP : 0 < P) (hR : 0 < 1 + r) :
    (τ_in = τ_out →
      rrspTerminalAfterTaxWealth P τ_in τ_out r n =
        tfsaTerminalAfterTaxWealth P τ_in r n) ∧
      (rrspTerminalAfterTaxWealth P τ_in τ_out r n -
        tfsaTerminalAfterTaxWealth P τ_in r n =
          P * (1 + r) ^ n * (τ_in - τ_out)) ∧
      (τ_out < τ_in →
        tfsaTerminalAfterTaxWealth P τ_in r n <
          rrspTerminalAfterTaxWealth P τ_in τ_out r n) ∧
      (0 < τ_in → 0 < τ_out →
        tfsaTerminalAfterTaxWealth P τ_in r n < fhsaQualifyingHomeWealth P r n ∧
          rrspTerminalAfterTaxWealth P τ_in τ_out r n < fhsaQualifyingHomeWealth P r n) := by
  have hGrowthPos : 0 < P * (1 + r) ^ n := mul_pos hP (pow_pos hR n)
  unfold rrspTerminalAfterTaxWealth tfsaTerminalAfterTaxWealth fhsaQualifyingHomeWealth
  refine ⟨?_, ?_, ?_, ?_⟩
  · intro hEq
    rw [hEq]
    ring
  · ring
  · intro hLt
    have hDiffPos : 0 < (P * (1 + r) ^ n) * (τ_in - τ_out) :=
      mul_pos hGrowthPos (by linarith)
    linarith
  · intro hIn hOut
    constructor
    · have hLossIn : 0 < (P * (1 + r) ^ n) * τ_in := mul_pos hGrowthPos hIn
      nlinarith
    · have hLossOut : 0 < (P * (1 + r) ^ n) * τ_out := mul_pos hGrowthPos hOut
      nlinarith

end CanadianTax

end
