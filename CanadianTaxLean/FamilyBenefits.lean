/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Pensions

/-!
# Family & Refundable Tax Benefits: CCB, CDB, CWB & GST Credit (`ITA ss. 122.5–122.72`)

This module formalizes Canada's income-tested refundable tax-benefit architecture directly from
the verbatim consolidated formulas in `db/canlaw.duckdb`:

1. **Canada Child Benefit (`CCB`) & Child Disability Benefit (`CDB`, `ITA ss. 122.6, 122.61`)**:
   * Exact statutory formula `(A + M) / 12` per month (`A + M` annually), where `A = excess E Q`
     and `M = excess N O`, supporting both the verbatim unindexed statutory base dollars in
     `ITA s. 122.61(1)` (`$6,400`, `$5,400`, `$30,000`, `$65,000`, `$2,730`) and `ITA s. 117.1`
     CPI-indexed parameters (`2025/2026`).
   * Exact 1-, 2-, 3-, and `4+`-child two-tier statutory reduction rates (`7% / 3.2%`,
     `13.5% / 5.7%`, `19% / 8.0%`, `23% / 9.5%`) and `ITA s. 122.61(1.1)` `50%` shared-custody rule.
2. **Canada Workers Benefit (`CWB`, `ITA s. 122.7(2)`) & GST/HST Credit (`ITA s. 122.5(3)`)**:
   * Verbatim `s. 122.7(2)` `27%` working-income phase-in and `15%` adjusted-net-income phase-out.
   * Verbatim `s. 122.5(3)` `5%` GST/HST credit phase-out.
3. **Universal Symbolic Theorems**:
   * `ccb_statutory_tier_junction_exact`: Parliament's hardcoded constants `$2,450`, `$4,725`,
     `$6,650`, `$8,050` in `ITA s. 122.61(1)(c)` equal `tier1Rate * ($65,000 - $30,000)` for every
     family size, proving exact continuity across the Tier-1/Tier-2 boundary.
   * `ccb_antitone_in_afni`: Higher Adjusted Family Net Income never increases CCB.
   * `ccb_universal_kink_bunching_beats_smoothing`: Symbolic proof over `ℚ` for **every** eligible
     family size (`1`, `2`, `3`, `4+` children) that because `tier2Rate < tier1Rate`, two-year
     income bunching (`T₂ - Δ`, `T₂ + Δ`) strictly yields `(tier1Rate - tier2Rate) * Δ > 0` more
     total CCB than smooth equal income (`T₂`, `T₂`)!
   * `rrsp_ccb_super_multiplier_theorem`: Proves how deducting `Δ > 0` into an RRSP (`ITA s. 60(i)`)
     saves `m * Δ` of Part I income tax *plus* `ccbTier1Rate * Δ` of tax-free CCB!
   * `federal_only_emtr_stacking_57pct`: Proves how simultaneous federal phase-outs (`14%` Part I
     bracket + `23%` 4-child CCB + `15%` CWB + `5%` GST credit) create a **`57%` federal-only
     Effective Marginal Tax Rate** on modest working incomes before any provincial tax or benefit!
-/

@[expose] public section

namespace CanadianTax

/-! ### 1. Canada Child Benefit & Child Disability Benefit (`ITA ss. 122.6, 122.61`) -/

/-- **ITA s. 122.61(1) Variable `Q(b)`**: Tier-1 statutory CCB marginal reduction rate by total
number of qualified dependants (`0` if `0`, `7%` for `1`, `13.5%` for `2`, `19%` for `3`,
`23%` for `4` or more). -/
def ccbTier1Rate : ℕ → Rate
  | 0 => 0
  | 1 => 7 / 100
  | 2 => 135 / 1000
  | 3 => 19 / 100
  | _ + 4 => 23 / 100

/-- **ITA s. 122.61(1) Variable `Q(c)`**: Tier-2 statutory CCB marginal reduction rate by total
number of qualified dependants (`0` if `0`, `3.2%` for `1`, `5.7%` for `2`, `8.0%` for `3`,
`9.5%` for `4` or more). -/
def ccbTier2Rate : ℕ → Rate
  | 0 => 0
  | 1 => 32 / 1000
  | 2 => 57 / 1000
  | 3 => 8 / 100
  | _ + 4 => 95 / 1000

/-- **ITA s. 122.61(1) Variable `O(b)`**: Child Disability Benefit (`CDB`) reduction rate above
Threshold 2 (`3.2%` for `1` DTC-eligible child, `5.7%` for `2+` DTC-eligible children). -/
def cdbReductionRate : ℕ → Rate
  | 0 => 0
  | 1 => 32 / 1000
  | _ + 2 => 57 / 1000

/-- **Lemma**: For every family with at least one child (`1 ≤ n`), `0 < ccbTier2Rate n <
ccbTier1Rate n` (the concave-tax / convex-benefit kink in `ITA s. 122.61(1)`!). -/
theorem ccb_tier2_rate_strictly_lt_tier1 (n : ℕ) (hn : 1 ≤ n) :
    0 < ccbTier2Rate n ∧ ccbTier2Rate n < ccbTier1Rate n := by
  match n with
  | 0 => omega
  | 1 => unfold ccbTier2Rate ccbTier1Rate; constructor <;> norm_num
  | 2 => unfold ccbTier2Rate ccbTier1Rate; constructor <;> norm_num
  | 3 => unfold ccbTier2Rate ccbTier1Rate; constructor <;> norm_num
  | k + 4 => unfold ccbTier2Rate ccbTier1Rate; constructor <;> norm_num

/-- Dollar parameters for `ITA s. 122.61(1)` (unindexed base statute or `s. 117.1` CPI-indexed). -/
structure CCBParameters where
  /-- Maximum annual CCB per child under age 6 (`$6,400` statutory base; `$7,997` indexed). -/
  maxUnder6 : Amount
  /-- Maximum annual CCB per child aged 6 to 17 (`$5,400` statutory base; `$6,748` indexed). -/
  maxAge6To17 : Amount
  /-- First Adjusted Family Net Income (`AFNI`) threshold (`$30,000` base; `$37,487` indexed). -/
  threshold1 : Amount
  /-- Second Adjusted Family Net Income (`AFNI`) threshold (`$65,000` base; `$81,222` indexed). -/
  threshold2 : Amount
  /-- Maximum annual Child Disability Benefit per DTC child (`$2,730` base; `$3,411` indexed). -/
  maxCDBPerDisabledChild : Amount
  deriving Repr, DecidableEq

/-- Verbatim unindexed statutory parameters printed in `ITA s. 122.61(1)` (`canlaw.duckdb`). -/
def verbatimStatutoryCCBParams : CCBParameters :=
  { maxUnder6 := 6400
    maxAge6To17 := 5400
    threshold1 := 30000
    threshold2 := 65000
    maxCDBPerDisabledChild := 2730 }

/-- CPI-indexed `2025/2026` CCB parameters under `ITA ss. 117.1, 122.61(5)`. -/
def indexed2025CCBParams : CCBParameters :=
  { maxUnder6 := 7997
    maxAge6To17 := 6748
    threshold1 := 37487
    threshold2 := 81222
    maxCDBPerDisabledChild := 3411 }

/-- Household qualified dependant profile for `ITA s. 122.61`. -/
structure CCBFamilyProfile where
  /-- Number of qualified dependants under age 6 (`s. 122.61(1)` `E(a)`). -/
  childrenUnder6 : ℕ
  /-- Number of qualified dependants aged 6 through 17 (`s. 122.61(1)` `E(b)`). -/
  childrenAge6To17 : ℕ
  /-- Number of qualified dependants eligible for the `s. 118.3` Disability Tax Credit (`M`). -/
  dtcEligibleChildren : ℕ
  /-- Whether the eligible individual is a `shared-custody parent` (`ITA s. 122.61(1.1)` `50%`). -/
  isSharedCustody : Bool
  deriving Repr, DecidableEq

/-- Total number of qualified dependants in the household. -/
def CCBFamilyProfile.totalChildren (f : CCBFamilyProfile) : ℕ :=
  f.childrenUnder6 + f.childrenAge6To17

/-- Maximum annual base CCB `E` before income reduction (`ITA s. 122.61(1)` variable `E`). -/
def ccbGrossBaseE (p : CCBParameters) (f : CCBFamilyProfile) : Amount :=
  p.maxUnder6 * (f.childrenUnder6 : Amount) +
    p.maxAge6To17 * (f.childrenAge6To17 : Amount)

/-- Annual CCB income reduction `Q` (`ITA s. 122.61(1)` variable `Q`, unified across `(a)–(c)`):
`r₁ * min (T₂ - T₁) (excess afni T₁) + r₂ * excess afni T₂`. -/
def ccbReductionQ (p : CCBParameters) (numChildren : ℕ) (afni : Amount) : Amount :=
  let r1 := ccbTier1Rate numChildren
  let r2 := ccbTier2Rate numChildren
  let band1 := min (excess p.threshold2 p.threshold1) (excess afni p.threshold1)
  let band2 := excess afni p.threshold2
  r1 * band1 + r2 * band2

/-- Annual base CCB component `A = excess E Q` (`ITA s. 122.61(1)`). -/
def annualBaseCCBA (p : CCBParameters) (f : CCBFamilyProfile) (afni : Amount) : Amount :=
  excess (ccbGrossBaseE p f) (ccbReductionQ p f.totalChildren afni)

/-- Annual Child Disability Benefit component `M = excess N O` (`ITA s. 122.61(1)`). -/
def annualCDBM (p : CCBParameters) (f : CCBFamilyProfile) (afni : Amount) : Amount :=
  let varN := p.maxCDBPerDisabledChild * (f.dtcEligibleChildren : Amount)
  let varO := cdbReductionRate f.dtcEligibleChildren * excess afni p.threshold2
  excess varN varO

/-- Total annual CCB + CDB entitlement (`ITA s. 122.61(1) & (1.1)`, applying `50%` if shared
custody). -/
def annualTotalCCB (p : CCBParameters) (f : CCBFamilyProfile) (afni : Amount) : Amount :=
  let full := annualBaseCCBA p f afni + annualCDBM p f afni
  if f.isSharedCustody then (1 / 2) * full else full

/-! ### Formal Proofs on Canada Child Benefit (`ITA s. 122.61`) -/

/-- **Theorem (Exact Continuity of Parliament's `ITA s. 122.61(1)(c)` Dollar Constants)**:
The four hardcoded dollar offsets in `ITA s. 122.61(1)(c)(i)–(iv)` (`$2,450`, `$4,725`, `$6,650`,
`$8,050`) match `ccbReductionQ verbatimStatutoryCCBParams n 65000` **identically**! -/
theorem ccb_statutory_tier_junction_exact :
    ccbReductionQ verbatimStatutoryCCBParams 1 65000 = 2450 ∧
      ccbReductionQ verbatimStatutoryCCBParams 2 65000 = 4725 ∧
      ccbReductionQ verbatimStatutoryCCBParams 3 65000 = 6650 ∧
      ccbReductionQ verbatimStatutoryCCBParams 4 65000 = 8050 := by
  norm_num [ccbReductionQ, verbatimStatutoryCCBParams, ccbTier1Rate, ccbTier2Rate, excess]

/-- Helper: `ccbTier1Rate n ≥ 0` and `ccbTier2Rate n ≥ 0` and `cdbReductionRate n ≥ 0`. -/
theorem ccb_rates_nonneg (n : ℕ) :
    0 ≤ ccbTier1Rate n ∧ 0 ≤ ccbTier2Rate n ∧ 0 ≤ cdbReductionRate n := by
  refine ⟨?_, ?_, ?_⟩
  · match n with
    | 0 | 1 | 2 | 3 | _ + 4 => unfold ccbTier1Rate; norm_num
  · match n with
    | 0 | 1 | 2 | 3 | _ + 4 => unfold ccbTier2Rate; norm_num
  · match n with
    | 0 | 1 | _ + 2 => unfold cdbReductionRate; norm_num

/-- **Theorem (Universal Antotonicity of CCB in Adjusted Family Net Income)**:
For all parameters `p`, family profiles `f`, and `afni₁ ≤ afni₂`, earning higher `AFNI` never
increases total `CCB + CDB` (`annualTotalCCB p f afni₂ ≤ annualTotalCCB p f afni₁`). -/
theorem ccb_antitone_in_afni (p : CCBParameters) (f : CCBFamilyProfile)
    {afni₁ afni₂ : Amount} (h : afni₁ ≤ afni₂) :
    annualTotalCCB p f afni₂ ≤ annualTotalCCB p f afni₁ := by
  have hr1 := (ccb_rates_nonneg f.totalChildren).1
  have hr2 := (ccb_rates_nonneg f.totalChildren).2.1
  have hrc := (ccb_rates_nonneg f.dtcEligibleChildren).2.2
  have hQ : ccbReductionQ p f.totalChildren afni₁ ≤ ccbReductionQ p f.totalChildren afni₂ := by
    unfold ccbReductionQ
    have hb1 : min (excess p.threshold2 p.threshold1) (excess afni₁ p.threshold1) ≤
        min (excess p.threshold2 p.threshold1) (excess afni₂ p.threshold1) :=
      min_le_min_left _ (excess_mono_left h)
    have hb2 : excess afni₁ p.threshold2 ≤ excess afni₂ p.threshold2 :=
      excess_mono_left h
    linarith [mul_le_mul_of_nonneg_left hb1 hr1, mul_le_mul_of_nonneg_left hb2 hr2]
  have hA : annualBaseCCBA p f afni₂ ≤ annualBaseCCBA p f afni₁ :=
    excess_anti_right hQ
  have hM : annualCDBM p f afni₂ ≤ annualCDBM p f afni₁ := by
    unfold annualCDBM
    exact excess_anti_right (mul_le_mul_of_nonneg_left (excess_mono_left h) hrc)
  unfold annualTotalCCB
  split_ifs <;> linarith

/-- **Theorem (Universal CCB Kink-Bunching Beats Income-Smoothing Theorem)**:
For **every** non-shared-custody family with `1 ≤ f.totalChildren` (and `dtcEligibleChildren = 0`),
any `p.threshold1 < p.threshold2`, and **any** symmetric fluctuation `0 < Δ ≤ p.threshold2 -
p.threshold1` around `p.threshold2` before full CCB exhaustion (`ccbReductionQ p n (T₂ + Δ) ≤ E`),
earning `T₂ - Δ` in Year 1 and `T₂ + Δ` in Year 2 yields **strictly `(r₁ - r₂) * Δ > 0` MORE
total 2-year Canada Child Benefit** than earning `T₂` smoothly in both years! -/
theorem ccb_universal_kink_bunching_beats_smoothing
    (p : CCBParameters) (f : CCBFamilyProfile) (Δ : Amount)
    (hKids : 1 ≤ f.totalChildren)
    (hNoDTC : f.dtcEligibleChildren = 0)
    (hFullCustody : f.isSharedCustody = false)
    (hΔPos : 0 < Δ)
    (hInTier1 : Δ ≤ p.threshold2 - p.threshold1)
    (hNotExhausted : ccbReductionQ p f.totalChildren (p.threshold2 + Δ) ≤ ccbGrossBaseE p f) :
    let bunched2Yr := annualTotalCCB p f (p.threshold2 - Δ) +
      annualTotalCCB p f (p.threshold2 + Δ)
    let smooth2Yr := 2 * annualTotalCCB p f p.threshold2
    let r1 := ccbTier1Rate f.totalChildren
    let r2 := ccbTier2Rate f.totalChildren
    bunched2Yr - smooth2Yr = (r1 - r2) * Δ ∧ smooth2Yr < bunched2Yr := by
  intro bunched2Yr smooth2Yr r1 r2
  have hT12 : p.threshold1 ≤ p.threshold2 := by linarith
  have hRates := ccb_tier2_rate_strictly_lt_tier1 f.totalChildren hKids
  have hCDB0 : ∀ y : Amount, annualCDBM p f y = 0 := by
    intro y
    unfold annualCDBM
    simp [hNoDTC, cdbReductionRate]
  have hQ_low : ccbReductionQ p f.totalChildren (p.threshold2 - Δ) =
      r1 * (p.threshold2 - p.threshold1 - Δ) := by
    unfold ccbReductionQ
    dsimp only [r1, r2]
    rw [excess_eq_sub hT12,
      excess_eq_sub (by linarith : p.threshold1 ≤ p.threshold2 - Δ),
      excess_eq_zero_of_le (by linarith : p.threshold2 - Δ ≤ p.threshold2),
      min_eq_right (by linarith)]
    ring
  have hQ_mid : ccbReductionQ p f.totalChildren p.threshold2 =
      r1 * (p.threshold2 - p.threshold1) := by
    unfold ccbReductionQ
    dsimp only [r1, r2]
    rw [excess_eq_sub hT12, excess_self, min_self]
    ring
  have hQ_high : ccbReductionQ p f.totalChildren (p.threshold2 + Δ) =
      r1 * (p.threshold2 - p.threshold1) + r2 * Δ := by
    unfold ccbReductionQ
    dsimp only [r1, r2]
    rw [excess_eq_sub hT12,
      excess_eq_sub (by linarith : p.threshold1 ≤ p.threshold2 + Δ),
      excess_eq_sub (by linarith : p.threshold2 ≤ p.threshold2 + Δ),
      min_eq_left (by linarith)]
    ring
  have hLeMid : ccbReductionQ p f.totalChildren p.threshold2 ≤ ccbGrossBaseE p f :=
    le_trans (by
      rw [hQ_mid, hQ_high]
      have : 0 ≤ r2 * Δ := mul_nonneg (le_of_lt hRates.1) (le_of_lt hΔPos)
      linarith) hNotExhausted
  have hLeLow : ccbReductionQ p f.totalChildren (p.threshold2 - Δ) ≤ ccbGrossBaseE p f :=
    le_trans (by
      rw [hQ_low, hQ_mid]
      have hr1Pos : 0 < r1 := lt_trans hRates.1 hRates.2
      have : 0 ≤ r1 * Δ := mul_nonneg (le_of_lt hr1Pos) (le_of_lt hΔPos)
      linarith) hLeMid
  have hEval : bunched2Yr - smooth2Yr = (r1 - r2) * Δ := by
    dsimp only [bunched2Yr, smooth2Yr]
    unfold annualTotalCCB annualBaseCCBA
    simp only [hFullCustody, Bool.false_eq_true, ↓reduceIte, hCDB0, add_zero]
    rw [excess_eq_sub hLeLow, excess_eq_sub hNotExhausted, excess_eq_sub hLeMid,
      hQ_low, hQ_high, hQ_mid]
    ring
  refine ⟨hEval, ?_⟩
  have hBonusPos : 0 < (r1 - r2) * Δ := mul_pos (by linarith [hRates.2]) hΔPos
  linarith

/-- **Theorem (The RRSP → CCB Super-Multiplier Theorem — `ITA ss. 60(i), 122.61(1)`)**:
When a full-custody family with `1 ≤ f.totalChildren` (`dtc = 0`) has pre-RRSP `AFNI` inside Tier 1
(`p.threshold1 ≤ afni - Δ` and `afni ≤ p.threshold2`, prior to CCB exhaustion), contributing `Δ > 0`
to an RRSP increases tax-free Canada Child Benefit by `ccbTier1Rate f.totalChildren * Δ` (up to
`+23%` on top of the taxpayer's regular marginal income tax refund `m * Δ`!). -/
theorem rrsp_ccb_super_multiplier_theorem
    (p : CCBParameters) (f : CCBFamilyProfile) (afni Δ : Amount)
    (hFullCustody : f.isSharedCustody = false)
    (hNoDTC : f.dtcEligibleChildren = 0)
    (hΔ : 0 ≤ Δ)
    (hLow : p.threshold1 ≤ afni - Δ)
    (hHigh : afni ≤ p.threshold2)
    (hNotEx : ccbReductionQ p f.totalChildren afni ≤ ccbGrossBaseE p f) :
    annualTotalCCB p f (afni - Δ) - annualTotalCCB p f afni =
      ccbTier1Rate f.totalChildren * Δ := by
  have hT12 : p.threshold1 ≤ p.threshold2 := by linarith
  have hCDB0 : ∀ y : Amount, annualCDBM p f y = 0 := by
    intro y; unfold annualCDBM; simp [hNoDTC, cdbReductionRate]
  have hQ1 : ccbReductionQ p f.totalChildren afni =
      ccbTier1Rate f.totalChildren * (afni - p.threshold1) := by
    unfold ccbReductionQ
    rw [excess_eq_sub hT12, excess_eq_sub (by linarith), excess_eq_zero_of_le hHigh,
      min_eq_right (by linarith)]
    ring
  have hQ2 : ccbReductionQ p f.totalChildren (afni - Δ) =
      ccbTier1Rate f.totalChildren * (afni - Δ - p.threshold1) := by
    unfold ccbReductionQ
    rw [excess_eq_sub hT12, excess_eq_sub hLow, excess_eq_zero_of_le (by linarith),
      min_eq_right (by linarith)]
    ring
  have hNotEx2 : ccbReductionQ p f.totalChildren (afni - Δ) ≤ ccbGrossBaseE p f := by
    have hr1 := (ccb_rates_nonneg f.totalChildren).1
    have : ccbReductionQ p f.totalChildren (afni - Δ) ≤ ccbReductionQ p f.totalChildren afni := by
      rw [hQ1, hQ2]
      have : 0 ≤ ccbTier1Rate f.totalChildren * Δ := mul_nonneg hr1 hΔ
      linarith
    exact le_trans this hNotEx
  unfold annualTotalCCB annualBaseCCBA
  simp only [hFullCustody, Bool.false_eq_true, ↓reduceIte, hCDB0, add_zero]
  rw [excess_eq_sub hNotEx2, excess_eq_sub hNotEx, hQ1, hQ2]
  ring

/-! ### 2. Canada Workers Benefit (`s. 122.7`), GST Credit (`s. 122.5`) & 57% Federal EMTR -/

/-- **ITA s. 122.7(2)**: Verbatim Canada Workers Benefit (`A - B`, floored at `0`), with `27%`
phase-in above `$3,000` working income and `15%` phase-out above `$22,944` (single) or `$26,177`
(family). -/
def computeAnnualCWB (hasFamily : Bool) (workingIncome adjustedNetIncome : Amount)
    (maxBenefit phaseOutStart : Amount) : Amount :=
  let _ := hasFamily
  let varA := min (itaFormula maxBenefit) ((27 / 100) * excess workingIncome 3000)
  let varB := (15 / 100) * excess adjustedNetIncome phaseOutStart
  excess varA varB

/-- **ITA s. 122.5(3)**: Annual GST/HST refundable credit `A - B` (`5%` phase-out above
`phaseOutStart`). -/
def computeAnnualGSTCredit (grossCreditA adjustedNetIncome phaseOutStart : Amount) : Amount :=
  excess (itaFormula grossCreditA) ((5 / 100) * excess adjustedNetIncome phaseOutStart)

/-- Net federal disposable cash retained from gross earned income `y` after subtracting `ITA s. 117`
first-bracket federal tax (`14%`) and adding refundable `CCB`, `CWB`, and `GST/HST Credit`. -/
def netFederalCashAfterBenefits
    (ccbP : CCBParameters) (fam : CCBFamilyProfile)
    (cwbMax cwbStart gstGross gstStart y : Amount) : Amount :=
  y - s117Rate1 * y +
    annualTotalCCB ccbP fam y +
    computeAnnualCWB true y y cwbMax cwbStart +
    computeAnnualGSTCredit gstGross y gstStart

/-- **Theorem (`57%` Federal-Only Effective Marginal Tax Rate Stacking Theorem)**:
Consider a 4-child working family (`4 ≤ fam.totalChildren`, `dtc = 0`, full custody) whose income
increment `[y₁, y₂]` lies inside the simultaneous active phase-out overlap of:
1. Federal 1st Income Tax Bracket (`ITA s. 117(2)(a)`: **`14%`**),
2. Tier-1 4-Child Canada Child Benefit (`ITA s. 122.61(1)`: **`23%`**),
3. Family Canada Workers Benefit (`ITA s. 122.7(2)`: **`15%`**), and
4. Family GST/HST Credit (`ITA s. 122.5(3)`: **`5%`**).
Then out of `y₂ - y₁ > 0` additional gross earnings, the family retains only **`43%`**, suffering
an exact **`57%` (`57 / 100`) federal-only Effective Marginal Tax Rate** (before any provincial
income tax, CPP/EI payroll contributions, or provincial child/sales-tax clawbacks)! -/
theorem federal_only_emtr_stacking_57pct
    (ccbP : CCBParameters) (fam : CCBFamilyProfile)
    (cwbMax cwbStart gstGross gstStart y₁ y₂ : Amount)
    (h4Kids : fam.totalChildren = 4)
    (hFull : fam.isSharedCustody = false)
    (hNoDTC : fam.dtcEligibleChildren = 0)
    (hCwbMax0 : 0 ≤ cwbMax)
    (hGst0 : 0 ≤ gstGross)
    (hCwbPhaseInFull : cwbMax ≤ (27 / 100) * (y₁ - 3000))
    (hAboveStarts : ccbP.threshold1 ≤ y₁ ∧ cwbStart ≤ y₁ ∧ gstStart ≤ y₁ ∧ 3000 ≤ y₁)
    (hOrd : y₁ < y₂)
    (hInTier1 : y₂ ≤ ccbP.threshold2)
    (hCcbAlive : ccbReductionQ ccbP 4 y₂ ≤ ccbGrossBaseE ccbP fam)
    (hCwbAlive : (15 / 100) * (y₂ - cwbStart) ≤ cwbMax)
    (hGstAlive : (5 / 100) * (y₂ - gstStart) ≤ gstGross) :
    let retain := netFederalCashAfterBenefits ccbP fam cwbMax cwbStart gstGross gstStart
    retain y₂ - retain y₁ = (43 / 100) * (y₂ - y₁) ∧
      (y₂ - y₁) - (retain y₂ - retain y₁) = (57 / 100) * (y₂ - y₁) := by
  intro retain
  have hT12 : ccbP.threshold1 ≤ ccbP.threshold2 := le_trans hAboveStarts.1
    (le_trans (le_of_lt hOrd) hInTier1)
  have evalAt : ∀ y : Amount, y₁ ≤ y → y ≤ y₂ →
      retain y = y - (14 / 100) * y +
        (ccbGrossBaseE ccbP fam - (23 / 100) * (y - ccbP.threshold1)) +
        (cwbMax - (15 / 100) * (y - cwbStart)) +
        (gstGross - (5 / 100) * (y - gstStart)) := by
    intro y hyL hyU
    dsimp only [retain]
    unfold netFederalCashAfterBenefits s117Rate1
    -- Evaluate CCB
    have hCDB0 : annualCDBM ccbP fam y = 0 := by
      unfold annualCDBM; simp [hNoDTC, cdbReductionRate]
    have hQy : ccbReductionQ ccbP fam.totalChildren y =
        (23 / 100) * (y - ccbP.threshold1) := by
      rw [h4Kids]
      unfold ccbReductionQ ccbTier1Rate ccbTier2Rate
      rw [excess_eq_sub hT12,
        excess_eq_sub (le_trans hAboveStarts.1 hyL),
        excess_eq_zero_of_le (le_trans hyU hInTier1),
        min_eq_right (by linarith)]
      ring
    have hQy2 : ccbReductionQ ccbP 4 y₂ = (23 / 100) * (y₂ - ccbP.threshold1) := by
      unfold ccbReductionQ ccbTier1Rate ccbTier2Rate
      rw [excess_eq_sub hT12,
        excess_eq_sub (le_trans hAboveStarts.1 (le_of_lt hOrd)),
        excess_eq_zero_of_le hInTier1,
        min_eq_right (by linarith)]
      ring
    have hCcbLe : (23 / 100) * (y - ccbP.threshold1) ≤ ccbGrossBaseE ccbP fam := by
      linarith
    have hCCB : annualTotalCCB ccbP fam y =
        ccbGrossBaseE ccbP fam - (23 / 100) * (y - ccbP.threshold1) := by
      unfold annualTotalCCB annualBaseCCBA
      simp only [hFull, Bool.false_eq_true, ↓reduceIte, hCDB0, add_zero, hQy]
      exact excess_eq_sub hCcbLe
    -- Evaluate CWB
    have hCWB : computeAnnualCWB true y y cwbMax cwbStart =
        cwbMax - (15 / 100) * (y - cwbStart) := by
      unfold computeAnnualCWB
      rw [itaFormula_of_nonneg hCwbMax0,
        excess_eq_sub (le_trans hAboveStarts.2.2.2 hyL),
        min_eq_left (by linarith),
        excess_eq_sub (le_trans hAboveStarts.2.1 hyL),
        excess_eq_sub (by linarith)]
    -- Evaluate GST Credit
    have hGST : computeAnnualGSTCredit gstGross y gstStart =
        gstGross - (5 / 100) * (y - gstStart) := by
      unfold computeAnnualGSTCredit
      rw [itaFormula_of_nonneg hGst0,
        excess_eq_sub (le_trans hAboveStarts.2.2.1 hyL),
        excess_eq_sub (by linarith)]
    rw [hCCB, hCWB, hGST]
  have h1 := evalAt y₁ le_rfl (le_of_lt hOrd)
  have h2 := evalAt y₂ (le_of_lt hOrd) le_rfl
  constructor <;> linarith

end CanadianTax

end
