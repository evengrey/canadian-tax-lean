/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.JudicialTests

/-!
# Machine-Checked Recreations of Landmark Canadian Tax Rulings (`CanadianTaxLean.CaseLaw`)

Mirrors the **Tax Court Recreations** pillar of Lexifina's US Internal Revenue Code Lean 4
project, using empirical top-cited Canadian authorities from `db/canlaw.duckdb` (`8,149` TCC
decisions):

1. ***Canada Trustco Mortgage Co. v. Canada*, `2005 SCC 54`** (`199` TCC citations — #1 overall) vs.
   Modernized `2024` `ITA s. 245(4.1)–(4.2)` Economic Substance:
   * Verifies that under the Supreme Court's 2005 contextual `s. 245(4)` test (prior to the 2024
     `s. 245(4.1)` economic-substance presumption), a sale-leaseback with no established textual/
     `s. 245(4)` abuse of `cost` / CCA defeated GAAR (`gaarApplies = false`), whereas under the
     post-2024 `s. 245(4.1)` economic substance rule, an uncontemplated circular no-risk structure
     triggers GAAR (`gaarApplies = true`).
2. ***Stewart v. Canada*, `2002 SCC 46`** (`109` TCC citations — #3 overall):
   * Recreates Jack Stewart's leveraged rental condominiums (`grossRent < mortgageInterest +
     operatingExpenses`, `hasPersonalOrHobbyElement = false`, `hasREOP = false`), proving that
     *Stewart* flips the source determination from `false` (*Moldowan*) to `true`, unlocking the
     `ITA s. 9(2)` rental loss deduction in `ITA s. 3(d)`!
3. ***Royal Winnipeg Ballet v. Canada (M.N.R.)*, `2006 FCA 87`** (`105` TCC citations — #4 overall)
   vs. ***1392644 Ontario Inc. (Connor Homes) v. Canada*, `2013 FCA 85`** (`100` TCC citations —
   #5 overall):
   * Recreates how balanced objective *Sagaz* factors (`score = 2`) honour the parties' mutual
     independent-contractor intention in *Royal Winnipeg Ballet*, whereas low entrepreneurial score
     (`score ≤ 1`) overrides independent-contractor contract labels in *Connor Homes*.
4. ***Singleton v. Canada*, `2001 SCC 61`** (`ITA s. 20(1)(c)(i)` Interest Deductibility — The
   "Singleton Shuffle"):
   * Formalizes `ITA s. 20(1)(c)(i)` direct-use tracing of borrowed money vs. economic-substance
     recharacterization, proving why withdrawing `$300,000` of law-firm partnership capital to buy a
     personal home and immediately borrowing `$300,000` applied *directly* to replenish the
     partnership capital account yields a `100%` deductible interest expense!
-/

@[expose] public section

namespace CanadianTax.CaseLaw

/-! ### Case 1: *Canada Trustco* (`2005 SCC 54`) vs. Post-2024 `ITA s. 245(4.1)` -/

/-- **Case Recreation Theorem (*Canada Trustco*, `2005 SCC 54` vs. Modernized `ITA s. 245(4.1)`)**:
1. Under the *Canada Trustco* facts (tax benefit + avoidance transaction conceded, no contextual
   `s. 245(4)` abuse of `cost` / CCA provisions, and Parliament contemplated cost-based CCA on
   acquired leasing equipment), `gaarApplies = false`.
2. When an otherwise similar circular sale-leaseback lacks economic substance (`s. 245(4.2)(a)`)
   and is *not* contemplated by Parliament (`s. 245(4.1)`), `gaarApplies` flips to `true`! -/
theorem canada_trustco_vs_modern_economic_substance_recreation :
    let trustco2005 : GAARTransactionRecord := {
      redeterminedTaxPayable := 12000000
      unadjustedTaxPayable := 0
      deemedPaymentReductionB := 0
      createsFutureTaxAttributeBenefit := true
      taxBenefitIsOneOfMainPurposes := true
      establishedContextualMisuseOrAbuse := false
      substance := {
        unchangedGroupOpportunityAndRisk := true
        expectedTaxBenefitValue := 12000000
        expectedNonTaxEconomicReturn := 1500000
        almostEntirePurposeIsTaxBenefit := false
      }
      parliamentContemplatedBenefitWithoutSubstance := true
      disclosedToMinister := true
      reasonableRelianceOnGuidanceOrCourts := true
      section163_2GrossNegligencePenaltyC := 0
    }
    let modernUncontemplatedCircular :=
      { trustco2005 with parliamentContemplatedBenefitWithoutSubstance := false }
    trustco2005.hasTaxBenefit = true ∧
      trustco2005.isAvoidanceTransaction = true ∧
      trustco2005.gaarApplies = false ∧
      modernUncontemplatedCircular.gaarApplies = true := by
  decide

/-! ### Case 2: *Stewart v. Canada* (`2002 SCC 46`) — Leveraged Rental Condominiums -/

/-- **Case Recreation Theorem (*Stewart v. Canada*, `2002 SCC 46`)**:
Jack Stewart acquired four leveraged rental condominiums with zero personal occupancy
(`hasPersonalOrHobbyElement = false`), projected negative cashflow during the high-interest
holding period (`hasReasonableExpectationOfProfit = false`), `$28,000` gross rent, `$52,000`
interest and operating expenses, and `$140,000` employment income:
* Under pre-2002 *Moldowan*, `isSource = false` → rental loss disallowed → Net Income `$140,000`.
* Under *Stewart* (`2002 SCC 46`), `isSource = true` → `$24,000` `s. 9(2)` rental loss deducted
  under `ITA s. 3(d)` → Division B Net Income reduced to `$116,000`! -/
theorem stewart_2002_scc_46_recreation :
    let facts : EndeavorFacts := {
      hasPersonalOrHobbyElement := false
      carriedOnInCommercialManner := true
      hasReasonableExpectationOfProfit := false
    }
    let condoSource : BusinessOrPropertySource := {
      grossRevenue := 28000
      deductibleOperatingExpenses := 52000
      capitalOutlaysBarredBy18_1_b := 0
      personalExpensesBarredBy18_1_h := 0
      ccaRecapture := 0
      ccaDeduction := 0
      terminalLosses := 0
    }
    let s3Moldowan : Section3Inputs := {
      employmentIncomes := 140000
      businessAndPropertyIncomes := 0
      otherSubdivisionDIncomes := 0
      taxableCapitalGainsNonLPP := 0
      taxableNetLPPGain := 0
      totalAllowableCapitalLosses := 0
      allowableBusinessInvestmentLosses := 0
      subdivisionEDeductions := 0
      employmentLosses := 0
      businessAndPropertyLosses := if isSourceUnderMoldowan facts then condoSource.loss else 0
    }
    let s3Stewart : Section3Inputs := {
      s3Moldowan with
      businessAndPropertyLosses := if isSourceUnderStewart facts then condoSource.loss else 0
    }
    isSourceUnderMoldowan facts = false ∧
      isSourceUnderStewart facts = true ∧
      condoSource.loss = 24000 ∧
      s3Moldowan.netIncome = 140000 ∧
      s3Stewart.netIncome = 116000 := by
  intro facts condoSource s3Moldowan s3Stewart
  norm_num [facts, condoSource, s3Moldowan, s3Stewart, isSourceUnderMoldowan,
    isSourceUnderStewart, BusinessOrPropertySource.loss,
    BusinessOrPropertySource.totalInclusions, BusinessOrPropertySource.totalDeductions,
    Section3Inputs.netIncome, Section3Inputs.step3c, Section3Inputs.step3a,
    Section3Inputs.step3b, Section3Inputs.step3bi, Section3Inputs.step3bii,
    Section3Inputs.step3dDeductions, itaFormula, excess]

/-! ### Case 3: *Royal Winnipeg Ballet* (`2006 FCA 87`) vs. *Connor Homes* (`2013 FCA 85`) -/

/-- **Case Recreation Theorem (*Royal Winnipeg Ballet* vs. *Connor Homes*)**:
Both contracts express mutual subjective intent for an independent-contractor relationship
(`mutualIntentContractor = true`), but:
1. In *Royal Winnipeg Ballet* (artistic autonomy & career profit/risk balanced against rehearsal
   scheduling, `sagazContractorScore = 2`), Step 1 mutual intent governs (`independentContractor`).
2. In *Connor Homes* (foster/child-care workers bound to strict statutory/employer protocols, no
   independent tools or entrepreneurial profit risk, `sagazContractorScore = 0`), objective reality
   overrides the contract label (`employee`)! -/
theorem royal_winnipeg_ballet_vs_connor_homes_recreation :
    let rwbDancer : WorkerRelationshipFacts := {
      mutualIntentContractor := true
      workerControlsMannerOfWork := false
      workerProvidesOwnTools := false
      workerHasChanceOfProfit := true
      workerBearsRiskOfLoss := true
    }
    let connorHomesWorker : WorkerRelationshipFacts := {
      mutualIntentContractor := true
      workerControlsMannerOfWork := false
      workerProvidesOwnTools := false
      workerHasChanceOfProfit := false
      workerBearsRiskOfLoss := false
    }
    classifyWorker rwbDancer = .independentContractor ∧
      classifyWorker connorHomesWorker = .employee := by
  decide

/-! ### Case 4: *Singleton v. Canada* (`2001 SCC 61`) — `ITA s. 20(1)(c)(i)` Direct-Use Tracing -/

/-- Direct legal use to which borrowed money is applied (`ITA s. 20(1)(c)(i)`). -/
inductive DirectLoanUse where
  /-- Borrowed funds trace directly into an eligible business or income-producing property. -/
  | incomeProducingCapitalOrProperty
  /-- Borrowed funds trace directly into a personal residence or personal consumption. -/
  | personalConsumptionOrHome
  deriving Repr, DecidableEq

/-- Sequences of cash movements in a financing / equity-withdrawal transaction. -/
structure FinancingArrangement where
  /-- Principal of the loan (`≥ 0`). -/
  loanPrincipal : Amount
  /-- Annual reasonable interest paid pursuant to a legal obligation (`ITA s. 20(1)(c)(i)`). -/
  annualInterestPaid : Amount
  /-- Direct legal use of the borrowed funds (Supreme Court majority test in *Singleton*). -/
  directLegalUseOfLoan : DirectLoanUse
  /-- Predominant overall economic motivation (Crown's rejected "economic reality" test). -/
  overallEconomicMotivation : DirectLoanUse
  deriving Repr, DecidableEq

/-- **ITA s. 20(1)(c)(i) Majority Rule (*Singleton v. Canada*, `2001 SCC 61`; *Shell Canada*)**:
Interest deductibility turns strictly on the **current direct eligible use** of the borrowed funds,
not on the taxpayer's broader economic motivation for reshuffling their own unencumbered equity! -/
def deductibleInterestUnderSingleton (f : FinancingArrangement) : Amount :=
  match f.directLegalUseOfLoan with
  | .incomeProducingCapitalOrProperty => itaFormula f.annualInterestPaid
  | .personalConsumptionOrHome => 0

/-- Hypothetical deduction under the Crown's rejected "overall economic reality" approach. -/
def deductibleInterestUnderEconomicRecharacterization (f : FinancingArrangement) : Amount :=
  match f.overallEconomicMotivation with
  | .incomeProducingCapitalOrProperty => itaFormula f.annualInterestPaid
  | .personalConsumptionOrHome => 0

/-- **Case Recreation Theorem (*Singleton v. Canada*, `2001 SCC 61` — The "Singleton Shuffle")**:
* **Naive Direct Mortgage**: Borrowing `$300,000` (`$21,000` annual interest) applied directly to
  buy a personal house while leaving `$300,000` of own equity inside a law partnership yields
  **`$0` deductible interest** under `ITA s. 20(1)(c)(i)`.
* **The Singleton Shuffle**: Withdrawing `$300,000` of own partnership equity to buy the personal
  house for cash, and borrowing `$300,000` (`$21,000` annual interest) applied **directly** to
  replenish the income-producing law-partnership capital account yields **`$21,000` of fully
  deductible `ITA s. 20(1)(c)(i)` interest** — even though both end in identical balance sheets! -/
theorem singleton_shuffle_2001_scc_61_recreation :
    let naiveHomeMortgage : FinancingArrangement := {
      loanPrincipal := 300000
      annualInterestPaid := 21000
      directLegalUseOfLoan := .personalConsumptionOrHome
      overallEconomicMotivation := .personalConsumptionOrHome
    }
    let singletonShuffle : FinancingArrangement := {
      loanPrincipal := 300000
      annualInterestPaid := 21000
      directLegalUseOfLoan := .incomeProducingCapitalOrProperty
      overallEconomicMotivation := .personalConsumptionOrHome
    }
    deductibleInterestUnderSingleton naiveHomeMortgage = 0 ∧
      deductibleInterestUnderSingleton singletonShuffle = 21000 ∧
      deductibleInterestUnderEconomicRecharacterization singletonShuffle = 0 := by
  intro naiveHomeMortgage singletonShuffle
  norm_num [naiveHomeMortgage, singletonShuffle, deductibleInterestUnderSingleton,
    deductibleInterestUnderEconomicRecharacterization, itaFormula]

end CanadianTax.CaseLaw

end
