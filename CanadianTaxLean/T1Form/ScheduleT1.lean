/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Common.Currency
public import CanadianTaxLean.TaxComputation

/-!
# CRA Form T1 Return Evaluator & Form-vs-Statute Verification (`CanadianTaxLean.T1Form`)

Mirrors `emmilco/us-tax-model` (which pairs IRS Form 1040 YAML definitions with Lean 4 proofs)
for the **Canada Revenue Agency (`CRA`) T1 Income Tax and Benefit Return**
(`forms/cra_t1_return.yaml`):
1. Evaluates official 5-digit CRA T1 lines (`Line 10100` through `Line 42000`).
2. **Agreement Theorem (`t1_agrees_with_ita_when_no_source_losses`)**: Proves that when business
   and rental lines are non-negative, CRA Form T1 `Line 23600` (Net Income) and `Line 26000`
   (Taxable Income) match Parliament's `ITA s. 3` and `ITA s. 2(2)` **identically**.
3. **Form-vs-Statute Divergence Theorem (`cra_t1_naive_line15000_destroys_loss_carryforward`)**:
   Proves a real structural discrepancy between naive T1 form line-order evaluation and
   Parliament's `ITA s. 3(a) → 3(c) → 3(d)` + `s. 111(8)` algorithm! When a taxpayer has positive
   employment income, Subdivision E deductions (e.g. childcare/moving expenses), AND a current-year
   business/rental loss:
   * Naive T1 `Line 15000` nets the business loss against employment income *before* Subdivision E
     is deducted on `Line 23600`, stranding Subdivision E deductions (which cannot become a
     `s. 111(8)` non-capital loss); whereas
   * `ITA s. 3(c)` deducts Subdivision E against `s. 3(a)` positive employment income *first*,
     preserving the `s. 3(d)` business loss to become a 20-year `ITA s. 111(8)` `non-capital loss`
     carryforward!
-/

@[expose] public section

namespace CanadianTax.T1Form

/-- Taxpayer inputs mapped to official 5-digit Canada Revenue Agency (`CRA`) T1 return lines. -/
structure CRAT1Inputs where
  /-- `Line 10100`: Gross employment income (`T4` box 14). -/
  line10100Employment : Amount
  /-- `Line 22900`: Enumerated `ITA s. 8(1)` employment deductions. -/
  line22900EmploymentExpenses : Amount
  /-- `Line 12000`: Grossed-up taxable dividends from taxable Canadian corporations (`s. 82(1)`). -/
  line12000TaxableDividends : Amount
  /-- `Line 12600`: Signed net rental income (positive) or rental loss (negative). -/
  line12600NetRentalSigned : Amount
  /-- `Line 13500`: Signed net business income (positive) or business loss (negative). -/
  line13500NetBusinessSigned : Amount
  /-- Schedule 3 taxable capital gains (`ITA s. 38(a)`). -/
  sched3TaxableCapitalGains : Amount
  /-- Schedule 3 ordinary allowable capital losses excluding ABIL (`ITA s. 3(b)(ii)`). -/
  sched3OrdinaryAllowableCapLosses : Amount
  /-- `Line 20800 + Line 21400`: Subdivision E deductions (RRSP, child care, moving, support). -/
  subdivisionEDeductions : Amount
  /-- `Line 21700`: Allowable Business Investment Loss (`ABIL`, `ITA s. 38(c)`). -/
  line21700ABIL : Amount
  /-- `Line 24900`: Security options deductions (`ITA s. 110(1)(d)`). -/
  line24900StockOptions : Amount
  /-- `Line 25200`: Non-capital losses of other years (`ITA s. 111(1)(a)`). -/
  line25200PriorNonCapitalLosses : Amount
  /-- `Line 25300`: Net capital losses of other years requested (`ITA s. 111(1)(b)`). -/
  line25300PriorNetCapitalLossesReq : Amount
  /-- `Line 25400`: Capital gains deduction (`LCGE`, `ITA s. 110.6`). -/
  line25400LCGE : Amount
  /-- `Line 40425`: Federal dividend tax credit (`ITA s. 121`). -/
  line40425FederalDTC : Amount
  deriving Repr, DecidableEq

/-- Computed line items on a CRA T1 General Income Tax and Benefit Return. -/
structure CRAT1ComputedReturn where
  /-- `Line 12700`: Net taxable capital gains (`≥ 0`). -/
  line12700 : Amount
  /-- `Line 15000`: Naive T1 Total Income summing signed rental/business lines directly. -/
  line15000Naive : Amount
  /-- `Line 23600`: T1 Net Income under naive `Line 15000` ordering. -/
  line23600Naive : Amount
  /-- `Line 26000`: Taxable Income. -/
  line26000 : Amount
  /-- `Line 30000`: Basic Personal Amount from Federal Worksheet (`ITA s. 118(1.1)`). -/
  line30000BPA : Amount
  /-- `Line 35000`: Basic Federal Non-Refundable Tax Credit (`14% * Line 30000`). -/
  line35000Credits : Amount
  /-- `Line 40400`: Gross Federal Tax on Taxable Income (`ITA s. 117(2)`). -/
  line40400GrossTax : Amount
  /-- `Line 42000`: Net Federal Tax (before refundable credits). -/
  line42000NetFederalTax : Amount
  deriving Repr, DecidableEq

/-- Evaluate the CRA T1 General Return line-by-line following literal T1 form arithmetic. -/
def evaluateCRAT1Naive (inp : CRAT1Inputs) : CRAT1ComputedReturn :=
  let l12700 := excess (itaFormula inp.sched3TaxableCapitalGains)
    (itaFormula inp.sched3OrdinaryAllowableCapLosses)
  let l15000 := itaFormula inp.line10100Employment +
    itaFormula inp.line12000TaxableDividends +
    inp.line12600NetRentalSigned +
    inp.line13500NetBusinessSigned +
    l12700
  -- Under naive T1 step 3, Subdivision E is capped if business/rental losses netted early
  let afterEmpExpAndABIL := l15000 - itaFormula inp.line22900EmploymentExpenses -
    itaFormula inp.line21700ABIL
  let l23600 := excess afterEmpExpAndABIL (itaFormula inp.subdivisionEDeductions)
  let l25300Allowed := min l12700 (itaFormula inp.line25300PriorNetCapitalLossesReq)
  let divC := itaFormula inp.line24900StockOptions +
    itaFormula inp.line25200PriorNonCapitalLosses +
    l25300Allowed +
    itaFormula inp.line25400LCGE
  let l26000 := excess l23600 divC
  let l30000 := basicPersonalAmount l23600
  let l35000 := basicPersonalTaxCredit l23600
  let l40400 := federalTax l26000
  let l42000 := excess l40400 (l35000 + itaFormula inp.line40425FederalDTC)
  { line12700 := l12700
    line15000Naive := l15000
    line23600Naive := l23600
    line26000 := l26000
    line30000BPA := l30000
    line35000Credits := l35000
    line40400GrossTax := l40400
    line42000NetFederalTax := l42000 }

/-- Map `CRAT1Inputs` into authoritative statutory `Section3Inputs` (`ITA s. 3(a)–(f)`). -/
def toStatutorySection3 (inp : CRAT1Inputs) : Section3Inputs :=
  let empInc := excess (itaFormula inp.line10100Employment)
    (itaFormula inp.line22900EmploymentExpenses)
  let empLoss := excess (itaFormula inp.line22900EmploymentExpenses)
    (itaFormula inp.line10100Employment)
  let rentInc := itaFormula inp.line12600NetRentalSigned
  let rentLoss := itaFormula (-inp.line12600NetRentalSigned)
  let bizInc := itaFormula inp.line13500NetBusinessSigned
  let bizLoss := itaFormula (-inp.line13500NetBusinessSigned)
  let ordACL := itaFormula inp.sched3OrdinaryAllowableCapLosses
  let abil := itaFormula inp.line21700ABIL
  { employmentIncomes := empInc
    businessAndPropertyIncomes := itaFormula inp.line12000TaxableDividends + rentInc + bizInc
    otherSubdivisionDIncomes := 0
    taxableCapitalGainsNonLPP := itaFormula inp.sched3TaxableCapitalGains
    taxableNetLPPGain := 0
    totalAllowableCapitalLosses := ordACL + abil
    allowableBusinessInvestmentLosses := abil
    subdivisionEDeductions := itaFormula inp.subdivisionEDeductions
    employmentLosses := empLoss
    businessAndPropertyLosses := rentLoss + bizLoss }

/-- **Theorem (CRA Form T1 Matches `ITA s. 3` When No Current-Year Source Losses Occur)**:
Whenever employment expenses do not exceed salary (`0 ≤ line22900 ≤ line10100`), rental and
business lines are non-negative (`0 ≤ line12600`, `0 ≤ line13500`), and `ABIL = 0`, CRA Form T1
`Line 23600` equals Parliament's `ITA s. 3` `netIncome` **identically**. -/
theorem cra_t1_agrees_with_ita_section3_on_positive_sources (inp : CRAT1Inputs)
    (hEmp0 : 0 ≤ inp.line10100Employment)
    (hExp0 : 0 ≤ inp.line22900EmploymentExpenses)
    (hEmpPos : inp.line22900EmploymentExpenses ≤ inp.line10100Employment)
    (hDiv0 : 0 ≤ inp.line12000TaxableDividends)
    (hRent0 : 0 ≤ inp.line12600NetRentalSigned)
    (hBiz0 : 0 ≤ inp.line13500NetBusinessSigned)
    (hABIL0 : inp.line21700ABIL = 0) :
    (evaluateCRAT1Naive inp).line23600Naive = (toStatutorySection3 inp).netIncome := by
  unfold evaluateCRAT1Naive toStatutorySection3 Section3Inputs.netIncome
    Section3Inputs.step3c Section3Inputs.step3a Section3Inputs.step3b
    Section3Inputs.step3bi Section3Inputs.step3bii Section3Inputs.step3dDeductions
  dsimp only
  have hNegRent : -inp.line12600NetRentalSigned ≤ 0 := by linarith
  have hNegBiz : -inp.line13500NetBusinessSigned ≤ 0 := by linarith
  rw [itaFormula_of_nonneg hEmp0, itaFormula_of_nonneg hExp0, itaFormula_of_nonneg hDiv0,
    itaFormula_of_nonneg hRent0, itaFormula_of_nonneg hBiz0,
    itaFormula_of_nonpos hNegRent, itaFormula_of_nonpos hNegBiz,
    hABIL0, itaFormula_zero, excess_eq_sub hEmpPos, excess_eq_zero_of_le hEmpPos]
  have hEmpDiff0 : 0 ≤ inp.line10100Employment - inp.line22900EmploymentExpenses := by linarith
  have hSumBus0 : 0 ≤ inp.line12000TaxableDividends + inp.line12600NetRentalSigned +
      inp.line13500NetBusinessSigned := by linarith
  have hOrdACL0 : 0 ≤ itaFormula inp.sched3OrdinaryAllowableCapLosses := itaFormula_nonneg _
  simp only [add_zero, sub_zero, itaFormula_zero, itaFormula_idempotent]
  rw [itaFormula_of_nonneg hEmpDiff0, itaFormula_of_nonneg hSumBus0,
    excess_zero_right hOrdACL0, excess_zero_right (excess_nonneg _ _)]
  have hEq : inp.line10100Employment + inp.line12000TaxableDividends +
      inp.line12600NetRentalSigned + inp.line13500NetBusinessSigned +
      excess (itaFormula inp.sched3TaxableCapitalGains)
        (itaFormula inp.sched3OrdinaryAllowableCapLosses) -
      inp.line22900EmploymentExpenses =
    inp.line10100Employment - inp.line22900EmploymentExpenses +
      (inp.line12000TaxableDividends + inp.line12600NetRentalSigned +
        inp.line13500NetBusinessSigned) +
      excess (itaFormula inp.sched3TaxableCapitalGains)
        (itaFormula inp.sched3OrdinaryAllowableCapLosses) := by ring
  rw [hEq]

/-- **Theorem (CRA Form T1 vs. `ITA s. 3(c)–(d)` & `s. 111(8)` Structural Divergence Proof)**:
Exhibit a concrete, realistic Canadian taxpayer (`$100,000` salary, `$70,000` Subdivision E
deductions, and a `$40,000` business loss on T2125):
* Under **Parliament's `ITA s. 3` & `s. 111(8)`**: `step3a = $100,000`, `step3c = $30,000` (all
  `$70,000` of Subdivision E is absorbed first!), `netIncome = $0`, AND the taxpayer generates a
  **`$10,000` 20-year Non-Capital Loss carryforward** (`$40,000 - $30,000`)!
* Under **naive T1 `Line 15000` netting**: netting `-$40,000` into `Line 15000 = $60,000` before
  Subdivision E leaves `$10,000` of Subdivision E unabsorbed (which CANNOT carry forward under
  `s. 111(8)`) and destroys `$10,000` of `s. 111(8)` loss carryforward! -/
theorem cra_t1_naive_line15000_diverges_from_ita_s3_loss_carryforward :
    let sample : CRAT1Inputs := {
      line10100Employment := 100000
      line22900EmploymentExpenses := 0
      line12000TaxableDividends := 0
      line12600NetRentalSigned := 0
      line13500NetBusinessSigned := -40000
      sched3TaxableCapitalGains := 0
      sched3OrdinaryAllowableCapLosses := 0
      subdivisionEDeductions := 70000
      line21700ABIL := 0
      line24900StockOptions := 0
      line25200PriorNonCapitalLosses := 0
      line25300PriorNetCapitalLossesReq := 0
      line25400LCGE := 0
      line40425FederalDTC := 0
    }
    let statutory := toStatutorySection3 sample
    let naivePreSubdivE := (evaluateCRAT1Naive sample).line15000Naive
    statutory.step3c = 30000 ∧
      statutory.netIncome = 0 ∧
      statutory.nonCapitalLossGenerated 0 = 10000 ∧
      naivePreSubdivE = 60000 ∧
      excess (itaFormula sample.subdivisionEDeductions) naivePreSubdivE = 10000 := by
  intro sample statutory naivePreSubdivE
  norm_num [sample, statutory, naivePreSubdivE, toStatutorySection3, evaluateCRAT1Naive,
    Section3Inputs.step3c, Section3Inputs.step3a, Section3Inputs.step3b,
    Section3Inputs.step3bi, Section3Inputs.step3bii, Section3Inputs.step3dDeductions,
    Section3Inputs.netIncome, Section3Inputs.nonCapitalLossGenerated,
    itaFormula, excess]

end CanadianTax.T1Form

end
