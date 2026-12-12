/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Sources
public import CanadianTaxLean.TaxComputation

/-!
# Landmark Tax Court & Supreme Court Doctrines and Modernized GAAR (`ITA ss. 5, 9, 163(2), 245`)

Grounded in our empirical analysis of all **8,149 Tax Court of Canada (`TCC`)** decisions in
`db/canlaw.duckdb`, this module formalizes the three most frequently cited substantive doctrines
in Canadian tax litigation:

1. **Modernized General Anti-Avoidance Rule (`ITA s. 245(0.1)–(5.2)`) & *Canada Trustco Mortgage
   Co. v. Canada*, `2005 SCC 54`** (#1 most-cited authority in the TCC, 199 citations):
   * Tripartite GAAR test: (i) `tax benefit` (`s. 245(1)`), (ii) `avoidance transaction`
     (`s. 245(3)`, unless obtaining the tax benefit is *not* one of the main purposes), and
     (iii) `misuse or abuse` (`s. 245(4)`).
   * Post-2023/2024 statutory amendments in `db/canlaw.duckdb`: `s. 245(4.1)–(4.2)` *"significantly
     lacking in economic substance"* presumption/indicator, and `s. 245(5.1)–(5.2)` `25%` GAAR
     non-disclosure penalty `(A + B) * (25/100) - C` with `s. 163(2)` gross-negligence offset `C`.
2. **Source of Income / Pursuit of Profit — *Stewart v. Canada*, `2002 SCC 46`** (#3 most-cited
   authority in the TCC, 109 citations):
   * Two-stage commerciality test under `ITA s. 9`, overruling *Moldowan v. The Queen*,
     `[1978] 1 S.C.R. 480` by eliminating the Reasonable Expectation of Profit (`REOP`) barrier
     whenever an activity has no personal or hobby element.
3. **Worker Classification — *671122 Ontario Ltd. v. Sagaz Industries Canada Inc.*, `2001 SCC 59`;
   *Royal Winnipeg Ballet*, `2006 FCA 87`; *Connor Homes*, `2013 FCA 85`** (362 combined TCC
   citations):
   * Two-step intention + four-factor (*Wiebe Door / Sagaz*) classification between `ITA s. 5`
     employment and `ITA s. 9` independent business, proving the exact tax base jump caused by
     `ITA s. 8(2)`.
-/

@[expose] public section

namespace CanadianTax

/-! ### 1. Modernized GAAR (`ITA s. 245`) & *Canada Trustco* (`2005 SCC 54`) -/

/-- Economic substance factors enumerated in modernized `ITA s. 245(4.2)(a)–(c)`. -/
structure EconomicSubstanceFacts where
  /-- `s. 245(4.2)(a)`: Opportunity for profit and risk of loss across the non-arm's-length group
  remained substantially unchanged (e.g., circular funds, offsetting positions, accommodation). -/
  unchangedGroupOpportunityAndRisk : Bool
  /-- Expected value of the tax benefit at transaction inception (`s. 245(4.2)(b)`). -/
  expectedTaxBenefitValue : Amount
  /-- Expected pre-tax non-tax economic return at transaction inception (`s. 245(4.2)(b)`). -/
  expectedNonTaxEconomicReturn : Amount
  /-- `s. 245(4.2)(c)`: Entire or almost entire purpose was to obtain the tax benefit. -/
  almostEntirePurposeIsTaxBenefit : Bool
  deriving Repr, DecidableEq

/-- **ITA s. 245(4.2)(a)–(c)**: Statutory test establishing that a transaction or series is
*"significantly lacking in economic substance"* under `ITA s. 245(4.1)`. -/
def EconomicSubstanceFacts.significantlyLacksEconomicSubstance
    (e : EconomicSubstanceFacts) : Bool :=
  e.unchangedGroupOpportunityAndRisk ||
    decide (e.expectedNonTaxEconomicReturn < e.expectedTaxBenefitValue) ||
    e.almostEntirePurposeIsTaxBenefit

/-- Complete factual & interpretive record of a transaction or series under `ITA s. 245`. -/
structure GAARTransactionRecord where
  /-- Tax payable under `ITA s. 245(2)` redetermination (`s. 245(5.1)` variable `A` minuend). -/
  redeterminedTaxPayable : Amount
  /-- Tax payable without `ITA s. 245(2)` (`s. 245(5.1)` variable `A` subtrahend). -/
  unadjustedTaxPayable : Amount
  /-- Reduction in deemed Part I tax overpayments/refund credits (`s. 245(5.1)` variable `B`). -/
  deemedPaymentReductionB : Amount
  /-- Preservation/increase of future loss carryovers or tax attributes (`s. 245(1)(c)`). -/
  createsFutureTaxAttributeBenefit : Bool
  /-- Whether obtaining the tax benefit was *one of the main purposes* of the transaction
  (lowered threshold in modernized `ITA s. 245(3)`). -/
  taxBenefitIsOneOfMainPurposes : Bool
  /-- Direct misuse of specific provisions or abuse of the Act read as a whole (`s. 245(4)`). -/
  establishedContextualMisuseOrAbuse : Bool
  /-- Economic substance assessment under `ITA s. 245(4.1)–(4.2)`. -/
  substance : EconomicSubstanceFacts
  /-- Whether the taxpayer rebutted the `s. 245(4.1)` lack-of-economic-substance indicator by
  showing Parliament specifically contemplated the tax benefit (e.g., loss consolidation / TFSA). -/
  parliamentContemplatedBenefitWithoutSubstance : Bool
  /-- Whether the transaction was disclosed under `ITA s. 237.3` or `s. 237.4` (`s. 245(5.1)`). -/
  disclosedToMinister : Bool
  /-- Reasonable reliance safe harbor on identical published administrative guidance or court
  decisions (`ITA s. 245(5.2)(a)–(b)`). -/
  reasonableRelianceOnGuidanceOrCourts : Bool
  /-- Gross negligence penalty already assessed on the transaction under `ITA s. 163(2)`
  (`s. 245(5.1)` variable `C`). -/
  section163_2GrossNegligencePenaltyC : Amount
  deriving Repr, DecidableEq

/-- **ITA s. 245(1) (`tax benefit`)**: Current tax reduction, refund increase, or future tax
attribute creation/preservation. -/
def GAARTransactionRecord.hasTaxBenefit (tx : GAARTransactionRecord) : Bool :=
  decide (tx.unadjustedTaxPayable < tx.redeterminedTaxPayable) ||
    decide (0 < tx.deemedPaymentReductionB) ||
    tx.createsFutureTaxAttributeBenefit

/-- **ITA s. 245(3) (`avoidance transaction`)**: Results in a tax benefit (alone or in a
`s. 248(10)` series) AND obtaining the tax benefit is at least one of the main purposes. -/
def GAARTransactionRecord.isAvoidanceTransaction (tx : GAARTransactionRecord) : Bool :=
  tx.hasTaxBenefit && tx.taxBenefitIsOneOfMainPurposes

/-- **ITA s. 245(4) & (4.1)**: Misuse or abuse is established either directly by contextual,
textual, and purposive analysis (*Canada Trustco*) or indicated by a significant lack of economic
substance (`s. 245(4.1)`) unless Parliament specifically contemplated the tax benefit. -/
def GAARTransactionRecord.isAbusiveUnderSection245_4 (tx : GAARTransactionRecord) : Bool :=
  tx.establishedContextualMisuseOrAbuse ||
    (tx.substance.significantlyLacksEconomicSubstance &&
      !tx.parliamentContemplatedBenefitWithoutSubstance)

/-- **ITA s. 245(2)**: Master GAAR trigger denying the tax benefit. -/
def GAARTransactionRecord.gaarApplies (tx : GAARTransactionRecord) : Bool :=
  tx.isAvoidanceTransaction && tx.isAbusiveUnderSection245_4

/-- **ITA s. 245(5.1) & (5.2) & s. 257**: Exact `25%` GAAR non-disclosure penalty formula
`(A + B) * 25% - C` (floored at `0` by `ITA s. 257`). -/
def GAARTransactionRecord.gaarPenalty (tx : GAARTransactionRecord) : Amount :=
  if !tx.gaarApplies || tx.disclosedToMinister || tx.reasonableRelianceOnGuidanceOrCourts then
    0
  else
    let varA := excess tx.redeterminedTaxPayable tx.unadjustedTaxPayable
    let varB := itaFormula tx.deemedPaymentReductionB
    let varC := itaFormula tx.section163_2GrossNegligencePenaltyC
    excess ((varA + varB) * (25 / 100)) varC

/-- **Theorem (Bona Fide Non-Tax Purpose Safe Harbor — `ITA s. 245(3)`)**:
If obtaining a tax benefit is *not* one of the main purposes of undertaking a transaction,
GAAR never applies (`gaarApplies = false`) and the `s. 245(5.1)` penalty is `0`. -/
theorem bona_fide_purpose_defeats_gaar (tx : GAARTransactionRecord)
    (hNoMain : tx.taxBenefitIsOneOfMainPurposes = false) :
    tx.gaarApplies = false ∧ tx.gaarPenalty = 0 := by
  have hApp : tx.gaarApplies = false := by
    simp [GAARTransactionRecord.gaarApplies,
      GAARTransactionRecord.isAvoidanceTransaction, hNoMain]
  exact ⟨hApp, by simp [GAARTransactionRecord.gaarPenalty, hApp]⟩

/-- **Theorem (Mandatory/Protective Disclosure Safe Harbor — `ITA ss. 237.3, 237.4, 245(5.1)`)**:
Filing a protective or mandatory disclosure under `s. 237.3` or `s. 237.4` eliminates the `25%`
`ITA s. 245(5.1)` GAAR penalty (`gaarPenalty = 0`) even if GAAR applies! -/
theorem disclosure_eliminates_gaar_penalty (tx : GAARTransactionRecord)
    (hDisc : tx.disclosedToMinister = true) :
    tx.gaarPenalty = 0 := by
  simp [GAARTransactionRecord.gaarPenalty, hDisc]

/-- **Theorem (Anti-Stacking Offset Against `ITA s. 163(2)` Gross Negligence Penalties)**:
Because `ITA s. 163(2)` imposes a `50%` gross negligence penalty (*Wynter v. Canada*,
`2017 FCA 195`; *Torres v. The Queen*, `2013 TCC 380`), whenever a `s. 163(2)` penalty `C` of at
least `25%` of the understated tax `(A + B)` has already been assessed on the transaction,
variable `C` in `s. 245(5.1)` reduces the incremental GAAR penalty to `0`. -/
theorem gross_negligence_penalty_absorbs_gaar_penalty (tx : GAARTransactionRecord)
    (hC : (excess tx.redeterminedTaxPayable tx.unadjustedTaxPayable +
        itaFormula tx.deemedPaymentReductionB) * (25 / 100) ≤
      itaFormula tx.section163_2GrossNegligencePenaltyC) :
    tx.gaarPenalty = 0 := by
  unfold GAARTransactionRecord.gaarPenalty
  split_ifs
  · rfl
  · exact excess_eq_zero_of_le hC

/-! ### 2. *Stewart v. Canada* (`2002 SCC 46`) — Source of Income Pursuit-of-Profit Test -/

/-- Factual profile of an endeavor evaluated as a potential `ITA s. 9` business/property source. -/
structure EndeavorFacts where
  /-- Whether the activity contains any personal or hobby element (*Stewart* Stage 1). -/
  hasPersonalOrHobbyElement : Bool
  /-- Whether objective factors establish that the activity is carried on in a sufficiently
  commercial manner with predominant profit intent (*Stewart* Stage 2). -/
  carriedOnInCommercialManner : Bool
  /-- Whether the endeavor has an immediate objective Reasonable Expectation of Profit (`REOP`,
  the pre-2002 *Moldowan* threshold). -/
  hasReasonableExpectationOfProfit : Bool
  deriving Repr, DecidableEq

/-- Pre-2002 *Moldowan v. The Queen* (`[1978] 1 S.C.R. 480`) test requiring `REOP` universally. -/
def isSourceUnderMoldowan (e : EndeavorFacts) : Bool :=
  e.hasReasonableExpectationOfProfit &&
    (!e.hasPersonalOrHobbyElement || e.carriedOnInCommercialManner)

/-- **Supreme Court of Canada Test in *Stewart v. Canada* (`2002 SCC 46`)**:
* Stage 1: If there is *no* personal or hobby element, the activity is unequivocally a commercial
  source of income under `ITA s. 9` (no `REOP` gate!).
* Stage 2: If there *is* a personal or hobby element, the taxpayer must show it is carried on in a
  sufficiently commercial manner (`carriedOnInCommercialManner`). -/
def isSourceUnderStewart (e : EndeavorFacts) : Bool :=
  if !e.hasPersonalOrHobbyElement then
    true
  else
    e.carriedOnInCommercialManner

/-- **Theorem (*Stewart* Strictly Subsumes *Moldowan* & Liberates Pure Commercial Ventures)**:
1. Every activity qualifying as a source under *Moldowan* qualifies under *Stewart*.
2. A purely commercial venture (`hasPersonalOrHobbyElement = false`) without `REOP` (e.g., an
   early-stage leveraged rental or startup business) is recognized as a valid `ITA s. 9` source
   under *Stewart* (`true`) even though *Moldowan* barred its losses (`false`)! -/
theorem stewart_subsumes_and_strictly_relaxes_moldowan :
    (∀ e : EndeavorFacts, isSourceUnderMoldowan e = true → isSourceUnderStewart e = true) ∧
      (∀ e : EndeavorFacts,
        e.hasPersonalOrHobbyElement = false →
        e.hasReasonableExpectationOfProfit = false →
        isSourceUnderStewart e = true ∧ isSourceUnderMoldowan e = false) := by
  constructor
  · intro e
    cases hP : e.hasPersonalOrHobbyElement <;>
      cases hR : e.hasReasonableExpectationOfProfit <;>
      cases hC : e.carriedOnInCommercialManner <;>
      simp [isSourceUnderMoldowan, isSourceUnderStewart, hP, hR, hC]
  · intro e hNoPers hNoREOP
    simp [isSourceUnderStewart, isSourceUnderMoldowan, hNoPers, hNoREOP]

/-! ### 3. *Sagaz / Connor Homes* — Worker Classification (`ITA s. 5 vs s. 9`) -/

/-- Legal worker classification determining whether `ITA s. 5` (+ `s. 8(2)` bar) or `ITA s. 9`
(+ `s. 18(1)(a)` profit deductions) governs. -/
inductive WorkerClassification where
  /-- Contract *of* service (`ITA s. 5` employee). -/
  | employee
  /-- Contract *for* services (`ITA s. 9` independent contractor). -/
  | independentContractor
  deriving Repr, DecidableEq

/-- Two-step *Connor Homes* (`2013 FCA 85`) / *Royal Winnipeg Ballet* (`2006 FCA 87`) /
*Sagaz* (`2001 SCC 59`) factual matrix. -/
structure WorkerRelationshipFacts where
  /-- Step 1: Mutual subjective intent of the parties (`true` = independent contractor intent),
  relevant when objective reality is consistent with or close/ambiguous. -/
  mutualIntentContractor : Bool
  /-- *Wiebe Door / Sagaz* Factor 1: Worker controls the *manner* and *how* work is performed. -/
  workerControlsMannerOfWork : Bool
  /-- *Wiebe Door / Sagaz* Factor 2: Worker provides and finances substantial tools/equipment. -/
  workerProvidesOwnTools : Bool
  /-- *Wiebe Door / Sagaz* Factor 3: Worker has chance of profit via management efficiency. -/
  workerHasChanceOfProfit : Bool
  /-- *Wiebe Door / Sagaz* Factor 4: Worker bears financial risk of loss / liability. -/
  workerBearsRiskOfLoss : Bool
  deriving Repr, DecidableEq

/-- Count of objective *Sagaz* entrepreneurial indicators (`0` to `4`). -/
def WorkerRelationshipFacts.sagazContractorScore (w : WorkerRelationshipFacts) : ℕ :=
  (if w.workerControlsMannerOfWork then 1 else 0) +
    (if w.workerProvidesOwnTools then 1 else 0) +
    (if w.workerHasChanceOfProfit then 1 else 0) +
    (if w.workerBearsRiskOfLoss then 1 else 0)

/-- *Connor Homes* two-step adjudication: clear objective reality (`≥ 3` or `≤ 1` of 4 factors)
governs regardless of contract labels; in balanced cases (`score = 2`), Step 1 mutual intention
(*Royal Winnipeg Ballet*) resolves classification. -/
def classifyWorker (w : WorkerRelationshipFacts) : WorkerClassification :=
  let s := w.sagazContractorScore
  if 3 ≤ s then
    WorkerClassification.independentContractor
  else if s ≤ 1 then
    WorkerClassification.employee
  else if w.mutualIntentContractor then
    WorkerClassification.independentContractor
  else
    WorkerClassification.employee

/-- Compute net Division B positive income inclusion for a worker with gross receipts `gross`,
enumerated `ITA s. 8(1)` expenses `s8Expenses`, and general commercial expenses `otherBizExpenses`
under `WorkerClassification`. -/
def workerNetIncomeInclusion (cls : WorkerClassification)
    (gross s8Expenses otherBizExpenses : Amount) : Amount :=
  match cls with
  | WorkerClassification.employee =>
      ({ remunerationReceived := gross
         taxableBenefits := 0
         enumeratedSection8Deductions := s8Expenses
         unenumeratedWorkExpenses := otherBizExpenses } : EmploymentSource).income
  | WorkerClassification.independentContractor =>
      ({ grossRevenue := gross
         deductibleOperatingExpenses := itaFormula s8Expenses + itaFormula otherBizExpenses
         capitalOutlaysBarredBy18_1_b := 0
         personalExpensesBarredBy18_1_h := 0
         ccaRecapture := 0
         ccaDeduction := 0
         terminalLosses := 0 } : BusinessOrPropertySource).income

/-- **Theorem (The Worker Reclassification Tax-Base Jump — `ITA s. 8(2)` vs `ITA s. 18(1)(a)`)**:
When a worker with `0 ≤ s8Expenses`, `0 ≤ otherBizExpenses`, and
`s8Expenses + otherBizExpenses ≤ gross` is reclassified from `independentContractor` (`s. 9`) to
`employee` (`s. 5`), Division B Net Income inclusion jumps by **exactly `otherBizExpenses`**. -/
theorem worker_reclassification_income_jump
    (gross s8Expenses otherBizExpenses : Amount)
    (hS8 : 0 ≤ s8Expenses) (hBiz : 0 ≤ otherBizExpenses)
    (hGross : s8Expenses + otherBizExpenses ≤ gross) :
    workerNetIncomeInclusion WorkerClassification.employee gross s8Expenses otherBizExpenses -
      workerNetIncomeInclusion WorkerClassification.independentContractor
        gross s8Expenses otherBizExpenses = otherBizExpenses := by
  have hG0 : 0 ≤ gross := by linarith
  unfold workerNetIncomeInclusion EmploymentSource.income EmploymentSource.grossInclusions
    BusinessOrPropertySource.income BusinessOrPropertySource.totalInclusions
    BusinessOrPropertySource.totalDeductions
  dsimp only
  rw [itaFormula_of_nonneg hG0, itaFormula_zero, add_zero,
    itaFormula_of_nonneg hS8, itaFormula_of_nonneg hBiz,
    itaFormula_of_nonneg (add_nonneg hS8 hBiz)]
  simp only [add_zero]
  have hLe1 : s8Expenses ≤ gross := by linarith
  rw [excess_eq_sub hLe1, excess_eq_sub hGross]
  ring

end CanadianTax

end
