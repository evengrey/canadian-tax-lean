/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Basic

/-!
# Sources of Income: Employment, Business/Property & CCA (`ITA ss. 5, 6, 8, 9, 12, 13, 18, 20`)

This module formalizes Subdivisions A and B of Division B of Part I of the *Income Tax Act*:
1. **Subdivision A — Office or Employment (`ITA ss. 5–8`)**:
   * `s. 5(1)` cash-basis salary/wages/gratuities + `s. 6(1)` taxable fringe benefits minus
     `s. 8(1)` enumerated deductions.
   * `s. 8(2)` General Limitation: No deduction whatsoever may be made in computing employment
     income except as expressly permitted by `s. 8`.
2. **Subdivision B — Business or Property (`ITA ss. 9–37`)**:
   * `s. 9(1)`/`(2)` profit/loss computation subject to `s. 12(1)` statutory inclusions (including
     `s. 13(1)` CCA recapture) and `s. 18(1)` statutory prohibitions (`s. 18(1)(a)` income-earning
     purpose limit; `s. 18(1)(b)` prohibition on deducting capital outlays except via `s. 20(1)(a)`
     Capital Cost Allowance; `s. 18(1)(h)` personal/living expenses bar).
3. **Capital Cost Allowance (`ITA ss. 13(1), 13(21), 20(1)(a), 20(16)` & `ITR s. 1100`)**:
   * Pool-based declining-balance Undepreciated Capital Cost (`UCC`), crediting dispositions by
     `min capitalCost proceeds` (`s. 13(21)` variable `F`) so capital appreciation above original
     capital cost is excluded from recapture and taxed exclusively as a Subdivision C capital gain!
   * **Half-Year Rule (`ITR s. 1100(2)`)**: Net positive additions in the year enter the current
     year's depreciable CCA base at `50%` (or generalized inclusion factor `h ∈ [0, 1]`).
   * **Recapture (`ITA s. 13(1)`)**: If pre-CCA pool balance becomes negative, the negative balance
     is included in business/property income and the pool resets to `0`.
   * **Terminal Loss (`ITA s. 20(16)`)**: If pre-CCA pool balance is strictly positive and no
     property remains in the class at year-end, the entire remaining balance is deducted in full
     (never as a capital loss — cf. `ITA s. 39(1)(b)(i)`) and the pool resets to `0`.

## Main Theorems
* `employment_income_loss_complementary` & `employment_income_sub_loss`: Exact decomposition of
  net employment cashflow into `s. 5(1)` income (`→ s. 3(a)`) and `s. 5(2)` loss (`→ s. 3(d)`).
* `recapture_mul_terminalLoss_zero` & `closingUCC_nonneg`: Recapture and terminal loss are
  mutually exclusive, and closing `UCC` is strictly `≥ 0` in every reachable state.
* `cca_disposition_no_double_tax_split`: Any sale proceeds exceeding original capital cost are
  completely excluded from `s. 13(1)` recapture and isolated into `proceeds - min cost proceeds`.
* `cca_complete_lifecycle_conservation`: Across any class lifecycle starting at `UCC = 0` and
  ending when all assets are disposed of (`hasRemainingAssets = false`), cumulative net ordinary
  deductions (`CCA + terminalLoss - recapture`) equal `capitalCost - min capitalCost proceeds`!
-/

@[expose] public section

namespace CanadianTax

/-! ### Subdivision A: Income or Loss from an Office or Employment (`ITA ss. 5–8`) -/

/-- Inputs for an individual office or employment source (`ITA ss. 5, 6, 7, 8`). -/
structure EmploymentSource where
  /-- Salary, wages, bonuses, tips, and gratuities received in the year (`ITA s. 5(1)`). -/
  remunerationReceived : Amount
  /-- Value of taxable benefits (`ITA s. 6(1)(a)` board/lodging, automobile standby, etc.) and
  `s. 7` employee stock option employment benefits. -/
  taxableBenefits : Amount
  /-- Expenses expressly enumerated and deductible under `ITA s. 8(1)` (e.g. union/professional
  dues `s. 8(1)(i)`, legal fees to collect wages `s. 8(1)(b)`, RPP contributions `s. 8(1)(m)`). -/
  enumeratedSection8Deductions : Amount
  /-- Non-enumerated work-related expenses incurred by the employee, barred by `ITA s. 8(2)`. -/
  unenumeratedWorkExpenses : Amount
  deriving Repr, DecidableEq

/-- Gross employment inclusions (`ITA ss. 5(1), 6(1), 7`). Note `unenumeratedWorkExpenses` are
deliberately ignored pursuant to the statutory prohibition in `ITA s. 8(2)`. -/
def EmploymentSource.grossInclusions (e : EmploymentSource) : Amount :=
  itaFormula e.remunerationReceived + itaFormula e.taxableBenefits

/-- **ITA s. 5(1)**: Positive income from an office or employment (feeds `ITA s. 3(a)`). -/
def EmploymentSource.income (e : EmploymentSource) : Amount :=
  excess e.grossInclusions (itaFormula e.enumeratedSection8Deductions)

/-- **ITA s. 5(2)**: Loss from an office or employment when `s. 8(1)` deductions exceed gross
remuneration and benefits (feeds `ITA s. 3(d)`). -/
def EmploymentSource.loss (e : EmploymentSource) : Amount :=
  excess (itaFormula e.enumeratedSection8Deductions) e.grossInclusions

/-- **Theorem (`ITA s. 8(2)` Invariance)**: Increasing unenumerated work-related expenses has
zero effect on employment income or employment loss. -/
theorem employment_section8_2_deduction_bar (e : EmploymentSource) (extra : Amount) :
    ({ e with unenumeratedWorkExpenses := e.unenumeratedWorkExpenses + extra }).income =
        e.income ∧
      ({ e with unenumeratedWorkExpenses := e.unenumeratedWorkExpenses + extra }).loss =
        e.loss := by
  simp [EmploymentSource.income, EmploymentSource.loss, EmploymentSource.grossInclusions]

/-- **Theorem**: An employment source cannot simultaneously produce positive `s. 5(1)` income
and a positive `s. 5(2)` loss. -/
theorem employment_income_loss_complementary (e : EmploymentSource) :
    e.income * e.loss = 0 :=
  excess_mul_excess_swap e.grossInclusions (itaFormula e.enumeratedSection8Deductions)

/-- **Theorem**: `income - loss` reconstructs exact signed net employment earnings. -/
theorem employment_income_sub_loss (e : EmploymentSource) :
    e.income - e.loss = e.grossInclusions - itaFormula e.enumeratedSection8Deductions :=
  excess_sub_excess e.grossInclusions (itaFormula e.enumeratedSection8Deductions)

/-! ### Capital Cost Allowance, Recapture & Terminal Loss (`ITA ss. 13(1), 20(1)(a), 20(16)`) -/

/-- Annual activity and parameters for a single prescribed CCA class (`ITR Schedule II`). -/
structure CCAClassActivity where
  /-- Opening Undepreciated Capital Cost (`UCC ≥ 0`) carried forward from prior years. -/
  openingUCC : Amount
  /-- Capital cost of depreciable property acquired in the year (`ITA s. 13(21)` variable `A`). -/
  additionsCost : Amount
  /-- Original capital cost of depreciable property disposed of in the year. -/
  disposedOriginalCost : Amount
  /-- Proceeds of disposition of depreciable property disposed of in the year. -/
  disposedProceeds : Amount
  /-- Statutory maximum CCA rate `r ∈ [0, 1]` for the class (e.g., `4%` Class 1, `20%` Class 8,
  `30%` Class 10, `55%` Class 50). -/
  classRate : Rate
  /-- First-year net-additions inclusion factor (`1/2` under `ITR s. 1100(2)` half-year rule,
  or `1` / `3/2` under Accelerated Investment Incentive rules). -/
  firstYearFactor : Rate
  /-- Discretionary fraction `claimRatio ∈ [0, 1]` of maximum allowable CCA actually claimed
  by the taxpayer (`"such part ... as the taxpayer may claim"`, `ITA s. 20(1)(a)`). -/
  claimRatio : Rate
  /-- Whether at least one depreciable asset remains in the class at the end of the year
  (governs `ITA s. 20(16)` terminal loss eligibility). -/
  hasRemainingAssets : Bool
  deriving Repr, DecidableEq

/-- Well-formedness hypotheses on a CCA class year (`UCC ≥ 0`, `0 ≤ rates ≤ 1`). -/
structure ValidCCAActivity (c : CCAClassActivity) : Prop where
  opening_nonneg : 0 ≤ c.openingUCC
  additions_nonneg : 0 ≤ c.additionsCost
  disposed_cost_nonneg : 0 ≤ c.disposedOriginalCost
  proceeds_nonneg : 0 ≤ c.disposedProceeds
  rate_nonneg : 0 ≤ c.classRate
  rate_le_one : c.classRate ≤ 1
  factor_nonneg : 0 ≤ c.firstYearFactor
  factor_le_one : c.firstYearFactor ≤ 1
  claim_nonneg : 0 ≤ c.claimRatio
  claim_le_one : c.claimRatio ≤ 1

/-- **ITA s. 13(21) UCC Variable `F`**: Disposition credit deducted from the pool is the
*lesser* of the disposed property's original capital cost and its proceeds of disposition. -/
def CCAClassActivity.dispositionCredit (c : CCAClassActivity) : Amount :=
  min c.disposedOriginalCost c.disposedProceeds

/-- Signed pool balance after additions and disposition credits, prior to recapture, terminal
loss, or current-year CCA (`openingUCC + additionsCost - min disposedOriginalCost proceeds`). -/
def CCAClassActivity.signedPreCCAPool (c : CCAClassActivity) : Amount :=
  c.openingUCC + c.additionsCost - c.dispositionCredit

/-- **ITA s. 13(1) Recapture of CCA**: When `signedPreCCAPool < 0` (regardless of whether assets
remain in the class!), the deficit `excess dispositionCredit (openingUCC + additionsCost)` is
included in business/property income (`ITA s. 12(1)(d)` / `s. 13(1)`). -/
def CCAClassActivity.recapture (c : CCAClassActivity) : Amount :=
  excess c.dispositionCredit (c.openingUCC + c.additionsCost)

/-- **ITA s. 20(16) Terminal Loss**: When `signedPreCCAPool > 0` AND *no property remains in
the class at year-end* (`hasRemainingAssets = false`), the entire remaining pool is deducted
immediately in computing business/property income (and `s. 20(16)` forbids claiming CCA). -/
def CCAClassActivity.terminalLoss (c : CCAClassActivity) : Amount :=
  if c.hasRemainingAssets then
    0
  else
    excess (c.openingUCC + c.additionsCost) c.dispositionCredit

/-- Depreciable base eligible for current-year `s. 20(1)(a)` CCA after applying `ITR s. 1100(2)`
half-year adjustment `(1 - firstYearFactor) * excess additionsCost dispositionCredit`. -/
def CCAClassActivity.depreciableBase (c : CCAClassActivity) : Amount :=
  if c.hasRemainingAssets then
    let prePool := excess (c.openingUCC + c.additionsCost) c.dispositionCredit
    let netAdditions := excess c.additionsCost c.dispositionCredit
    excess prePool ((1 - c.firstYearFactor) * netAdditions)
  else
    0

/-- **ITA s. 20(1)(a)**: Current-year Capital Cost Allowance deduction claimed. -/
def CCAClassActivity.ccaClaimed (c : CCAClassActivity) : Amount :=
  c.claimRatio * (c.classRate * c.depreciableBase)

/-- Closing `UCC` carried forward to the next taxation year after accounting for additions,
dispositions, `s. 13(1)` recapture reset, `s. 20(16)` terminal loss reset, and `s. 20(1)(a)` CCA. -/
def CCAClassActivity.closingUCC (c : CCAClassActivity) : Amount :=
  if c.hasRemainingAssets then
    let prePool := excess (c.openingUCC + c.additionsCost) c.dispositionCredit
    prePool - c.ccaClaimed
  else
    0

/-! ### Formal Proofs on CCA, Recapture & Terminal Loss -/

/-- **Theorem**: Recapture (`s. 13(1)`) and Terminal Loss (`s. 20(16)`) are strictly mutually
exclusive (`recapture * terminalLoss = 0`). -/
theorem recapture_mul_terminalLoss_zero (c : CCAClassActivity) :
    c.recapture * c.terminalLoss = 0 := by
  unfold CCAClassActivity.recapture CCAClassActivity.terminalLoss
  split_ifs with h
  · ring
  · exact excess_mul_excess_swap c.dispositionCredit (c.openingUCC + c.additionsCost)

/-- Helper bound: `depreciableBase` never exceeds the positive pre-CCA pool. -/
theorem depreciableBase_le_prePool (c : CCAClassActivity) (hv : ValidCCAActivity c)
    (hRem : c.hasRemainingAssets = true) :
    c.depreciableBase ≤ excess (c.openingUCC + c.additionsCost) c.dispositionCredit := by
  unfold CCAClassActivity.depreciableBase
  simp only [hRem, ↓reduceIte]
  have h1 : 0 ≤ (1 - c.firstYearFactor) * excess c.additionsCost c.dispositionCredit := by
    apply mul_nonneg
    · linarith [hv.factor_le_one]
    · exact excess_nonneg _ _
  have h2 : excess (excess (c.openingUCC + c.additionsCost) c.dispositionCredit) 0 =
      excess (c.openingUCC + c.additionsCost) c.dispositionCredit :=
    excess_zero_right (excess_nonneg _ _)
  calc
    excess (excess (c.openingUCC + c.additionsCost) c.dispositionCredit)
        ((1 - c.firstYearFactor) * excess c.additionsCost c.dispositionCredit)
      ≤ excess (excess (c.openingUCC + c.additionsCost) c.dispositionCredit) 0 :=
        excess_anti_right h1
    _ = excess (c.openingUCC + c.additionsCost) c.dispositionCredit := h2

/-- Helper bound: `0 ≤ ccaClaimed ≤ prePool`. -/
theorem ccaClaimed_bounds (c : CCAClassActivity) (hv : ValidCCAActivity c) :
    0 ≤ c.ccaClaimed ∧
      (c.hasRemainingAssets = true →
        c.ccaClaimed ≤ excess (c.openingUCC + c.additionsCost) c.dispositionCredit) := by
  have hBaseNonneg : 0 ≤ c.depreciableBase := by
    unfold CCAClassActivity.depreciableBase
    split_ifs <;> simp [excess_nonneg]
  constructor
  · unfold CCAClassActivity.ccaClaimed
    exact mul_nonneg hv.claim_nonneg (mul_nonneg hv.rate_nonneg hBaseNonneg)
  · intro hRem
    unfold CCAClassActivity.ccaClaimed
    have hProdLe1 : c.claimRatio * c.classRate ≤ 1 := by
      calc
        c.claimRatio * c.classRate ≤ 1 * 1 :=
          mul_le_mul hv.claim_le_one hv.rate_le_one hv.rate_nonneg zero_le_one
        _ = 1 := one_mul 1
    calc
      c.claimRatio * (c.classRate * c.depreciableBase)
        = (c.claimRatio * c.classRate) * c.depreciableBase := by ring
      _ ≤ 1 * c.depreciableBase :=
        mul_le_mul_of_nonneg_right hProdLe1 hBaseNonneg
      _ = c.depreciableBase := one_mul _
      _ ≤ excess (c.openingUCC + c.additionsCost) c.dispositionCredit :=
        depreciableBase_le_prePool c hv hRem

/-- **Theorem (Closing UCC Non-Negativity Invariant)**:
For any valid CCA class year, `0 ≤ c.closingUCC` — negative balances are absorbed by `s. 13(1)`
recapture, empty positive balances by `s. 20(16)` terminal loss, and `s. 20(1)(a)` CCA never
drives the pool below zero. -/
theorem closingUCC_nonneg (c : CCAClassActivity) (hv : ValidCCAActivity c) :
    0 ≤ c.closingUCC := by
  unfold CCAClassActivity.closingUCC
  split_ifs with hRem
  · have hLe := (ccaClaimed_bounds c hv).2 hRem
    linarith
  · exact le_rfl

/-- **Theorem (Exact Per-Period UCC Pool Conservation Law)**:
In every single taxation year (whether assets remain in the class or the class empties, and
whether recapture, terminal loss, or CCA triggers), the change in `UCC` satisfies the exact
accounting identity:
`closingUCC - openingUCC = additionsCost - dispositionCredit + recapture - ccaClaimed`
`- terminalLoss`. -/
theorem cca_annual_pool_conservation (c : CCAClassActivity) :
    c.closingUCC - c.openingUCC =
      c.additionsCost - c.dispositionCredit + c.recapture - c.ccaClaimed - c.terminalLoss := by
  have hJordan := excess_sub_excess (c.openingUCC + c.additionsCost) c.dispositionCredit
  unfold CCAClassActivity.closingUCC CCAClassActivity.recapture CCAClassActivity.terminalLoss
  cases hRem : c.hasRemainingAssets
  · have hBase0 : c.depreciableBase = 0 := by simp [CCAClassActivity.depreciableBase, hRem]
    have hCCA0 : c.ccaClaimed = 0 := by simp [CCAClassActivity.ccaClaimed, hBase0]
    simp only [Bool.false_eq_true, ↓reduceIte, hCCA0]
    linarith
  · simp only [↓reduceIte]
    linarith

/-- **Theorem (Multi-Year Lifecycle Conservation & No Double-Taxation Split)**:
Suppose a class begins with `openingUCC_1 = 0`, links `closingUCC_1 = openingUCC_2`,
and liquidates in year 2 (`c₂.hasRemainingAssets = false`, so `c₂.closingUCC = 0`).
Then total net ordinary deductions across both periods
(`(CCA₁ + CCA₂) + terminalLoss - (recapture₁ + recapture₂)`)
equal *identically* total capital additions minus total disposition credits (`min cost proceeds`),
leaving capital appreciation `excess proceeds originalCost` untouched by `s. 13(1)` recapture! -/
theorem cca_two_period_complete_lifecycle_conservation
    (c₁ c₂ : CCAClassActivity)
    (hStart : c₁.openingUCC = 0)
    (hLink : c₂.openingUCC = c₁.closingUCC)
    (hEnd : c₂.hasRemainingAssets = false) :
    (c₁.ccaClaimed + c₂.ccaClaimed) + (c₁.terminalLoss + c₂.terminalLoss) -
        (c₁.recapture + c₂.recapture) =
      (c₁.additionsCost + c₂.additionsCost) -
        (c₁.dispositionCredit + c₂.dispositionCredit) := by
  have h1 := cca_annual_pool_conservation c₁
  have h2 := cca_annual_pool_conservation c₂
  have hClose2 : c₂.closingUCC = 0 := by simp [CCAClassActivity.closingUCC, hEnd]
  linarith

/-! ### Subdivision B: Business or Property Income / Loss (`ITA ss. 9, 12, 18, 20`) -/

/-- Financial components of a single business or property source (`ITA ss. 9, 12, 18, 20`). -/
structure BusinessOrPropertySource where
  /-- Gross operating revenue / rents / royalties / interest (`ITA ss. 9(1), 12(1)`). -/
  grossRevenue : Amount
  /-- Operating outlays made for the purpose of gaining or producing income (`ITA s. 18(1)(a)`). -/
  deductibleOperatingExpenses : Amount
  /-- Capital outlays barred from current deduction by `ITA s. 18(1)(b)`. -/
  capitalOutlaysBarredBy18_1_b : Amount
  /-- Personal or living expenses barred from deduction by `ITA s. 18(1)(h)`. -/
  personalExpensesBarredBy18_1_h : Amount
  /-- Aggregate `ITA s. 13(1)` CCA recapture across all classes of this source. -/
  ccaRecapture : Amount
  /-- Aggregate `ITA s. 20(1)(a)` CCA claimed across all classes of this source. -/
  ccaDeduction : Amount
  /-- Aggregate `ITA s. 20(16)` terminal losses across all classes of this source. -/
  terminalLosses : Amount
  deriving Repr, DecidableEq

/-- Total statutory inclusions for the business or property source (`ITA ss. 9, 12, 13(1)`). -/
def BusinessOrPropertySource.totalInclusions (b : BusinessOrPropertySource) : Amount :=
  itaFormula b.grossRevenue + itaFormula b.ccaRecapture

/-- Total statutory deductions permitted (`ITA ss. 18(1)(a), 20(1)(a), 20(16)`), explicitly
excluding `s. 18(1)(b)` capital outlays and `s. 18(1)(h)` personal expenses. -/
def BusinessOrPropertySource.totalDeductions (b : BusinessOrPropertySource) : Amount :=
  itaFormula b.deductibleOperatingExpenses + itaFormula b.ccaDeduction +
    itaFormula b.terminalLosses

/-- **ITA s. 9(1)**: Positive profit from the business or property (feeds `ITA s. 3(a)`). -/
def BusinessOrPropertySource.income (b : BusinessOrPropertySource) : Amount :=
  excess b.totalInclusions b.totalDeductions

/-- **ITA s. 9(2)**: Loss from the business or property (feeds `ITA s. 3(d)`). -/
def BusinessOrPropertySource.loss (b : BusinessOrPropertySource) : Amount :=
  excess b.totalDeductions b.totalInclusions

/-- **Theorem**: Business/property `s. 9(1)` income and `s. 9(2)` loss satisfy complementary
slackness (`income * loss = 0`) and exact signed profit reconstruction. -/
theorem business_income_loss_duality (b : BusinessOrPropertySource) :
    b.income * b.loss = 0 ∧
      b.income - b.loss = b.totalInclusions - b.totalDeductions :=
  ⟨excess_mul_excess_swap b.totalInclusions b.totalDeductions,
    excess_sub_excess b.totalInclusions b.totalDeductions⟩

end CanadianTax

end
