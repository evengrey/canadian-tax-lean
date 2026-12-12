/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Basic

/-!
# Federal Indirect Taxation: GST/HST & Input Tax Credits (`Excise Tax Act`, Part IX)

This module formalizes Part IX of the Canadian *Excise Tax Act* (R.S.C., 1985, c. E-15),
extracted from `db/canlaw.duckdb` (`law_id = 1148`):
1. **ETA s. 165(1)–(3) — Imposition of GST/HST**:
   * `s. 165(1)`: `5%` federal Goods and Services Tax (`GST`) on every taxable supply made in
     Canada.
   * `s. 165(2)`: Additional provincial Harmonized Sales Tax (`HST`) component in participating
     provinces (e.g., `8%` in Ontario → `13%` HST; `9%` or `10%` in Atlantic provinces → `14%/15%`).
   * `s. 165(3)`: The tax rate in respect of a taxable supply that is a **zero-rated supply**
     (Schedule VI: basic groceries, prescription drugs, exports) is `0%`.
   * **Exempt supplies** (Schedule V: residential rents, health/educational/financial services)
     charge `0%` output tax *and* are excluded from `"commercial activity"` (`ETA s. 123(1)`),
     denying Input Tax Credits!
2. **ETA s. 169(1) — Input Tax Credit (`ITC`) Formula `A × B`**:
   * `A` is GST/HST paid or payable on inputs; `B ∈ [0, 1]` is the extent of use in commercial
     activities (which includes both standard taxable supplies and `s. 165(3)` zero-rated supplies,
     but *excludes* Schedule V exempt supplies!).
3. **ETA s. 225(1) & s. 229 — Net Tax Remittance / Refund**:
   * Unlike `ITA s. 257`, `ETA s. 225(1)` *intentionally permits negative Net Tax*: when `ITCs`
     exceed tax collectible (`netTax < 0`), the Minister pays a **net tax refund** under `s. 229`!

## Main Theorems
* `gst_two_stage_telescoping` & `gst_supply_chain_neutrality`: Across an arbitrary-length chain
  of `100%`-commercial B2B registrants terminating in a retail sale at price `retailPrice`, the
  sum of net GST/HST remitted across all stages equals `rate * retailPrice` — completely
  independent of chain length or intermediate B2B markups!
* `zero_rated_full_tax_elimination_vs_exempt_cascading`: A zero-rated supplier (`s. 165(3)`)
  receives a full refund of upstream input tax (`totalGovernmentRevenue = 0`), whereas an exempt
  supplier (`Schedule V`) embeds unrecoverable input tax `rate * inputPrice > 0` into prices!
-/

@[expose] public section

namespace CanadianTax.ExciseTax

/-- Federal GST rate (`5%`, `ETA s. 165(1)`). -/
def federalGSTRate : Rate := 5 / 100

/-- Participating province HST provincial rate examples (`ETA s. 165(2)` & Schedule VIII). -/
def ontarioProvincialHSTRate : Rate := 8 / 100

/-- Combined GST/HST rate in a province (`5%` federal + `provRate` provincial). -/
def combinedGSTHSTRate (provRate : Rate := 0) : Rate :=
  federalGSTRate + itaFormula provRate

/-- Tax classification of a supply under Part IX of the *Excise Tax Act*. -/
inductive SupplyCategory where
  /-- Taxable supply at standard GST/HST rate (`ETA s. 165(1)–(2)`). -/
  | taxableStandard
  /-- Zero-rated taxable supply (`ETA s. 165(3)`, Schedule VI — `0%` rate, commercial activity). -/
  | zeroRated
  /-- Exempt supply (Schedule V — `0%` rate, *not* a commercial activity so `ITC` `B = 0`). -/
  | exempt
  deriving Repr, DecidableEq

/-- **ETA s. 165(1)–(3)**: Output GST/HST collectible on a supply of consideration `price`
under statutory rate `stdRate`. -/
def outputTaxCollectible (cat : SupplyCategory) (stdRate : Rate) (price : Amount) : Amount :=
  match cat with
  | SupplyCategory.taxableStandard => stdRate * price
  | SupplyCategory.zeroRated => 0
  | SupplyCategory.exempt => 0

/-- **ETA s. 123(1) (`commercial activity`) & s. 169(1) Variable `B`**:
Commercial activity extent for a pure supply category (`1` for `taxableStandard` and `zeroRated`;
`0` for `exempt`). -/
def commercialActivityExtent (cat : SupplyCategory) : Rate :=
  match cat with
  | SupplyCategory.taxableStandard => 1
  | SupplyCategory.zeroRated => 1
  | SupplyCategory.exempt => 0

/-- **ETA s. 169(1)**: Input Tax Credit `A * B` where `inputTaxA` is GST/HST paid on inputs and
`extentB` is the commercial-activity use fraction. -/
def inputTaxCredit (inputTaxA : Amount) (extentB : Rate) : Amount :=
  inputTaxA * extentB

/-- **ETA s. 225(1)**: Signed Net Tax for a registrant's reporting period (`outputTax - ITC`).
Positive values are remitted (`s. 228(2)`); negative values are refunded (`s. 229(1)`). -/
def registrantNetTax (cat : SupplyCategory) (stdRate : Rate)
    (outputPrice inputTaxPaid : Amount) : Amount :=
  outputTaxCollectible cat stdRate outputPrice -
    inputTaxCredit inputTaxPaid (commercialActivityExtent cat)

/-! ### Formal Proofs of Multi-Stage VAT Neutrality & Exempt Tax Cascading -/

/-- Sum the net GST/HST remitted by an arbitrary sequence of `100%`-commercial B2B/B2C stages
starting from a previously taxed input cost `prevPrice` (where `prevPrice = 0` for the primary
producer at the head of the supply chain). -/
def chainTotalNetTax (stdRate : Rate) : Amount → List Amount → Amount
  | _, [] => 0
  | prevPrice, salePrice :: rest =>
      registrantNetTax SupplyCategory.taxableStandard stdRate salePrice (stdRate * prevPrice) +
        chainTotalNetTax stdRate salePrice rest

/-- Telescoping lemma for an arbitrary tail of `100%`-commercial supply stages starting after
an intermediate price `p₀`. -/
theorem chainTotalNetTax_telescope (stdRate : Rate) :
    ∀ (prices : List Amount) (p₀ lastPrice : Amount),
      prices ≠ [] →
      prices.getLast? = some lastPrice →
      chainTotalNetTax stdRate p₀ prices = stdRate * lastPrice - stdRate * p₀
  | [], _, _, hNe, _ => False.elim (hNe rfl)
  | [pFinal], p₀, lastPrice, _, hLast => by
      simp only [List.getLast?_singleton, Option.some.injEq] at hLast
      subst hLast
      simp only [chainTotalNetTax, registrantNetTax, outputTaxCollectible,
        inputTaxCredit, commercialActivityExtent]
      ring
  | p₁ :: p₂ :: rest, p₀, lastPrice, _, hLast => by
      have hNeTail : p₂ :: rest ≠ [] := List.cons_ne_nil p₂ rest
      have hLastTail : (p₂ :: rest).getLast? = some lastPrice := by
        simpa using hLast
      have ih := chainTotalNetTax_telescope stdRate (p₂ :: rest) p₁ lastPrice hNeTail hLastTail
      unfold chainTotalNetTax
      rw [ih]
      unfold registrantNetTax outputTaxCollectible inputTaxCredit commercialActivityExtent
      ring

/-- **Theorem (Multi-Stage GST/HST Supply-Chain Neutrality — `ETA ss. 165, 169, 225`)**:
For *any* non-empty supply chain `prices = [p₁, p₂, ..., p_n]` of `100%`-commercial GST/HST
registrants originating from primary extraction (`p₀ = 0`) and selling to the final non-registrant
consumer at `retailPrice` (`prices.getLast? = some retailPrice`), the total net GST/HST collected
by the federal/provincial Crown across all `n` stages equals **strictly `stdRate * retailPrice`**,
completely invariant to the number of intermediate stages `n` and all intermediate B2B prices! -/
theorem gst_supply_chain_neutrality (stdRate : Rate) (prices : List Amount)
    (retailPrice : Amount) (hNonEmpty : prices ≠ [])
    (hRetail : prices.getLast? = some retailPrice) :
    chainTotalNetTax stdRate 0 prices = stdRate * retailPrice := by
  rw [chainTotalNetTax_telescope stdRate prices 0 retailPrice hNonEmpty hRetail]
  ring

/-- **Theorem (Zero-Rated Full Tax Elimination vs. Exempt Tax Embedding & Cascading)**:
Consider an upstream taxable supplier selling inputs at `inputPrice > 0` (`stdRate > 0`) to a
downstream supplier selling at `retailPrice`:
1. If the downstream supply is **Zero-Rated** (`ETA s. 165(3)`, e.g., basic groceries or exports),
   the downstream supplier receives a net tax refund `-stdRate * inputPrice`, so total net GST/HST
   retained by the government across *both* stages is **identically `0`**!
2. If the downstream supply is **Exempt** (`Schedule V`, e.g., financial services or residential
   rent), the downstream supplier gets `0` ITC, so total unrecovered GST/HST embedded in the supply
   chain is **strictly positive (`stdRate * inputPrice > 0`)**! -/
theorem zero_rated_vs_exempt_tax_burden (stdRate inputPrice retailPrice : Amount)
    (hRate : 0 < stdRate) (hInput : 0 < inputPrice) :
    let upstreamNetTax :=
      registrantNetTax SupplyCategory.taxableStandard stdRate inputPrice 0
    let zeroRatedDownstreamNetTax :=
      registrantNetTax SupplyCategory.zeroRated stdRate retailPrice (stdRate * inputPrice)
    let exemptDownstreamNetTax :=
      registrantNetTax SupplyCategory.exempt stdRate retailPrice (stdRate * inputPrice)
    upstreamNetTax + zeroRatedDownstreamNetTax = 0 ∧
      upstreamNetTax + exemptDownstreamNetTax = stdRate * inputPrice ∧
      0 < upstreamNetTax + exemptDownstreamNetTax := by
  intro upstreamNetTax zeroRatedDownstreamNetTax exemptDownstreamNetTax
  have hPos : 0 < stdRate * inputPrice := mul_pos hRate hInput
  refine ⟨?_, ?_, ?_⟩
  · dsimp only [upstreamNetTax, zeroRatedDownstreamNetTax]
    unfold registrantNetTax outputTaxCollectible inputTaxCredit commercialActivityExtent
    ring
  · dsimp only [upstreamNetTax, exemptDownstreamNetTax]
    unfold registrantNetTax outputTaxCollectible inputTaxCredit commercialActivityExtent
    ring
  · dsimp only [upstreamNetTax, exemptDownstreamNetTax]
    unfold registrantNetTax outputTaxCollectible inputTaxCredit commercialActivityExtent
    linarith

end CanadianTax.ExciseTax

end
