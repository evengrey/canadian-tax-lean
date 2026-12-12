/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Sources
public import CanadianTaxLean.TaxCode.Registry
public import CanadianTaxLean.Audit.DraftingFaults
public import CanadianTaxLean.Audit.DependencyGraph

/-!
# Formal Proofs of Statutory Loopholes, Priority Paradoxes & Double-Taxation Traps

Mirrors the formal loophole & contradiction verification layer of US Internal Revenue Code
Lean 4 projects (`safe_loophole_finder.py` / `loophole_classifier.py`) applied to the Canadian
*Income Tax Act*:

1. **`ITA s. 69(1)(a)–(c)` One-Sided Non-Arm's-Length Double-Taxation & Gift-vs-Sale Anomaly**:
   * Under `s. 69(1)(b)(i)`, selling property to a non-arm's-length relative for `price < fmv`
     bumps the vendor's deemed proceeds up to `fmv`.
   * Under `s. 69(1)(a)`, the purchaser's cost is only adjusted downward when `price > fmv` —
     it is **never bumped upward** when `price < fmv` on a sale!
   * Under `s. 69(1)(c)`, however, acquiring the exact same property **by way of outright gift**
     (`price = 0`, `isGift = true`) *does* bump the recipient's cost up to `fmv`!
   * **Theorems**:
     * `section69_under_fmv_sale_double_taxation`: A non-arm's-length under-FMV sale (`vendorACB ≤
       salePrice < fmv`) followed by arm's-length resale at `fmv` taxes `(fmv - salePrice)`
       **twice**, inflating total taxed family capital gain strictly above true economic profit!
     * `section69_outright_gift_strictly_dominates_discounted_sale`: Gifting the asset for `$0`
       (`isGift = true`) eliminates `100%` of the double-taxation wedge `fmv - salePrice > 0`!
2. **61-Way Supreme `"Notwithstanding Any Other Provision"` Priority Impossibility Theorem**:
   * Across the 767-section `TaxCode` registry, `61` distinct active sections invoke
     `"Notwithstanding any other provision of this Act"`. We prove in first-order logic that no
     rule evaluator can simultaneously honor two distinct supreme-override sections whenever they
     prescribe differing outcomes on an overlapping taxpayer state.
3. **`ITA s. 20(16)` Nominal Retaining-Asset Terminal Loss Timing Lever**:
   * Proves that holding any nominal remaining property in a CCA class at year-end suppresses
     immediate `100%` terminal loss deduction down to `classRate * U < U`, shifting
     `(1 - classRate) * U > 0` of deductions across tax years.
-/

@[expose] public section

namespace CanadianTax.Audit

/-! ### 1. `ITA s. 69(1)(a)–(c)` Non-Arm's-Length Double-Taxation & Gift Paradox -/

/-- Mode of transfer between non-arm's-length persons (`ITA s. 69(1)`). -/
inductive NonArmsLengthTransferKind where
  /-- Sale for consideration `paidPrice` (not a gift inter vivos). -/
  | sale (paidPrice : Amount)
  /-- Outright gift inter vivos (`paidPrice = 0`, governed by `ITA s. 69(1)(b)(ii) & (c)`). -/
  | giftInterVivos
  deriving Repr, DecidableEq

/-- **ITA s. 69(1)(b)(i)–(ii)**: Vendor's deemed proceeds of disposition on a non-arm's-length
transfer or gift of property with fair market value `fmv`. -/
def section69VendorDeemedProceeds (k : NonArmsLengthTransferKind) (fmv : Amount) : Amount :=
  match k with
  | .sale paidPrice => if paidPrice < fmv then fmv else paidPrice
  | .giftInterVivos => fmv

/-- **ITA s. 69(1)(a) & (c)**: Acquirer's deemed cost (`ACB`) on a non-arm's-length transfer:
* On a `.sale paidPrice`: `s. 69(1)(a)` caps cost at `fmv` if `paidPrice > fmv`, and leaves cost
  at `paidPrice` if `paidPrice ≤ fmv` (**no upward bump!**).
* On a `.giftInterVivos`: `s. 69(1)(c)` deems the acquirer's cost to equal `fmv`! -/
def section69AcquirerDeemedCost (k : NonArmsLengthTransferKind) (fmv : Amount) : Amount :=
  match k with
  | .sale paidPrice => if fmv < paidPrice then fmv else paidPrice
  | .giftInterVivos => fmv

/-- Combined family capital gain recognized across:
(1) Transfer from Parent (`vendorACB`) to non-arm's-length Child when fair market value is `fmv`,
followed by (2) Child's resale to an arm's-length third party at price `fmv`. -/
def combinedFamilyCapitalGain (k : NonArmsLengthTransferKind)
    (vendorACB fmv : Amount) : Amount :=
  let parentProceeds := section69VendorDeemedProceeds k fmv
  let parentGain := excess parentProceeds vendorACB
  let childACB := section69AcquirerDeemedCost k fmv
  let childGain := excess fmv childACB
  parentGain + childGain

/-- **Theorem (`ITA s. 69(1)` Under-FMV Sale Double-Taxation Trap)**:
Whenever Parent sells appreciated property (`vendorACB ≤ salePrice < fmv`) to Child for a
discounted price `salePrice < fmv` (as a sale rather than a gift) and Child resells at `fmv`,
combined taxed family capital gain equals `(fmv - vendorACB) + (fmv - salePrice)`, strictly
exceeding true economic appreciation `fmv - vendorACB` by the double-taxed slice
`fmv - salePrice > 0`! -/
theorem section69_under_fmv_sale_double_taxation
    (vendorACB salePrice fmv : Amount)
    (hApprec : vendorACB ≤ salePrice)
    (hDiscount : salePrice < fmv) :
    let trueEconomicGain := fmv - vendorACB
    let taxedGain := combinedFamilyCapitalGain (.sale salePrice) vendorACB fmv
    taxedGain = trueEconomicGain + (fmv - salePrice) ∧
      trueEconomicGain < taxedGain := by
  intro trueEconomicGain taxedGain
  have hNotGt : ¬ fmv < salePrice := not_lt.mpr (le_of_lt hDiscount)
  have hVendLeFmv : vendorACB ≤ fmv := le_trans hApprec (le_of_lt hDiscount)
  have hEval : taxedGain = (fmv - vendorACB) + (fmv - salePrice) := by
    dsimp only [taxedGain]
    unfold combinedFamilyCapitalGain section69VendorDeemedProceeds section69AcquirerDeemedCost
    simp only [hDiscount, hNotGt, ↓reduceIte]
    rw [excess_eq_sub hVendLeFmv, excess_eq_sub (le_of_lt hDiscount)]
  exact ⟨hEval, by linarith⟩

/-- **Theorem (`ITA s. 69(1)(c)` Outright `$0` Gift Strictly Dominates Discounted Family Sale)**:
Under the exact same economic bounds (`vendorACB ≤ salePrice < fmv`), transferring the property
as an **outright gift (`$0`)** yields strictly lower combined family taxable capital gain than
selling it at `salePrice`, saving the entire double-taxed amount `fmv - salePrice > 0`! -/
theorem section69_outright_gift_strictly_dominates_discounted_sale
    (vendorACB salePrice fmv : Amount)
    (hApprec : vendorACB ≤ salePrice)
    (hDiscount : salePrice < fmv) :
    combinedFamilyCapitalGain .giftInterVivos vendorACB fmv = fmv - vendorACB ∧
      combinedFamilyCapitalGain (.sale salePrice) vendorACB fmv -
        combinedFamilyCapitalGain .giftInterVivos vendorACB fmv = fmv - salePrice := by
  have hVendLeFmv : vendorACB ≤ fmv := le_trans hApprec (le_of_lt hDiscount)
  have hGift : combinedFamilyCapitalGain .giftInterVivos vendorACB fmv = fmv - vendorACB := by
    unfold combinedFamilyCapitalGain section69VendorDeemedProceeds section69AcquirerDeemedCost
    dsimp only
    rw [excess_eq_sub hVendLeFmv, excess_self, add_zero]
  have hSale := (section69_under_fmv_sale_double_taxation vendorACB salePrice fmv
    hApprec hDiscount).1
  exact ⟨hGift, by linarith⟩

/-! ### 2. Supreme `"Notwithstanding Any Other Provision"` Priority Collision Paradox -/

/-- Formal model of a statutory code over taxpayer state `S` and tax consequence `R` in which
certain sections declare `"Notwithstanding any other provision of this Act"` (`isSupreme`).
A global statutory evaluator `eval : S → R` respects a supreme section `sec` if, whenever `sec`
is triggered on state `x` (`applies sec x`), `eval x` equals `prescribe sec x`. -/
structure StatutoryOverrideSystem (Sec S R : Type) where
  /-- Whether section `sec` declares `"Notwithstanding any other provision of this Act"`. -/
  isSupreme : Sec → Prop
  /-- Whether section `sec`'s factual predicate holds on taxpayer state `x`. -/
  applies : Sec → S → Prop
  /-- The tax consequence prescribed by section `sec` on taxpayer state `x`. -/
  prescribe : Sec → S → R

/-- **Theorem (Impossibility of Simultaneous Supreme `"Notwithstanding"` Clauses)**:
If two sections `s₁` and `s₂` both declare `"Notwithstanding any other provision of this Act"`,
both apply to taxpayer state `x`, and prescribe distinct outcomes (`prescribe s₁ x ≠
prescribe s₂ x`), **no single-valued statutory evaluator `eval : S → R` can satisfy both
sections** (requiring an extrastatutory meta-rule such as *lex specialis* or *lex posterior*). -/
theorem supreme_notwithstanding_priority_impossibility
    {Sec S R : Type} (sys : StatutoryOverrideSystem Sec S R)
    (s₁ s₂ : Sec) (x : S)
    (hSup₁ : sys.isSupreme s₁) (hSup₂ : sys.isSupreme s₂)
    (hApp₁ : sys.applies s₁ x) (hApp₂ : sys.applies s₂ x)
    (hConflict : sys.prescribe s₁ x ≠ sys.prescribe s₂ x) :
    ¬ ∃ eval : S → R,
      ∀ s : Sec, sys.isSupreme s → sys.applies s x → eval x = sys.prescribe s x := by
  rintro ⟨eval, hRespect⟩
  have h1 : eval x = sys.prescribe s₁ x := hRespect s₁ hSup₁ hApp₁
  have h2 : eval x = sys.prescribe s₂ x := hRespect s₂ hSup₂ hApp₂
  exact hConflict (h1.symm.trans h2)

/-! ### 3. `ITA s. 20(16)` Year-End Retaining-Asset Terminal Loss Timing Lever -/

/-- **Theorem (`ITA s. 20(16)` vs `s. 20(1)(a)` Retaining-Asset Timing Cliff)**:
Suppose a CCA class has positive remaining pool balance `0 < remPool` after disposing of its main
asset (`openingUCC + 0 - dispositionCredit = remPool > 0`), with `0 < classRate < 1` and full
claim `claimRatio = 1`:
* If no asset remains in the class (`hasRemainingAssets = false`), `terminalLoss + ccaClaimed =
  remPool` (`100%` immediate deduction).
* If a single legacy asset remains in the class (`hasRemainingAssets = true`, `additionsCost = 0`),
  `terminalLoss + ccaClaimed = classRate * remPool`, deferring `(1 - classRate) * remPool > 0`! -/
theorem retaining_asset_defers_terminal_loss
    (openUCC dispCost dispProc rate : Amount)
    (hCost0 : 0 ≤ dispCost) (hProc0 : 0 ≤ dispProc)
    (hRemPos : 0 < openUCC - min dispCost dispProc)
    (_hRatePos : 0 < rate) (hRateLt1 : rate < 1) :
    let emptyClass : CCAClassActivity := {
      openingUCC := openUCC
      additionsCost := 0
      disposedOriginalCost := dispCost
      disposedProceeds := dispProc
      classRate := rate
      firstYearFactor := 1 / 2
      claimRatio := 1
      hasRemainingAssets := false
    }
    let retainedClass : CCAClassActivity := { emptyClass with hasRemainingAssets := true }
    let remPool := openUCC - min dispCost dispProc
    (emptyClass.terminalLoss + emptyClass.ccaClaimed) -
      (retainedClass.terminalLoss + retainedClass.ccaClaimed) = (1 - rate) * remPool ∧
      0 < (1 - rate) * remPool := by
  intro emptyClass retainedClass remPool
  have hDisp0 : 0 ≤ min dispCost dispProc := le_min hCost0 hProc0
  have hLe : min dispCost dispProc ≤ openUCC + 0 := by
    linarith
  have hEmptyBase : emptyClass.depreciableBase = 0 := by
    simp [emptyClass, CCAClassActivity.depreciableBase]
  have hEmptyCCA : emptyClass.ccaClaimed = 0 := by
    simp [CCAClassActivity.ccaClaimed, hEmptyBase]
  have hEmptyTL : emptyClass.terminalLoss = remPool := by
    unfold CCAClassActivity.terminalLoss CCAClassActivity.dispositionCredit
    simp only [emptyClass, Bool.false_eq_true, ↓reduceIte]
    rw [excess_eq_sub hLe]
    dsimp only [remPool]
    ring
  have hRetTL : retainedClass.terminalLoss = 0 := by
    simp [retainedClass, CCAClassActivity.terminalLoss]
  have hRetBase : retainedClass.depreciableBase = remPool := by
    unfold CCAClassActivity.depreciableBase CCAClassActivity.dispositionCredit
    simp only [retainedClass, emptyClass, ↓reduceIte]
    rw [excess_eq_sub hLe, excess_eq_zero_of_le hDisp0, mul_zero]
    have hRemNonneg : 0 ≤ openUCC + 0 - min dispCost dispProc := by linarith
    rw [excess_zero_right hRemNonneg]
    dsimp only [remPool]
    ring
  have hRetCCA : retainedClass.ccaClaimed = rate * remPool := by
    unfold CCAClassActivity.ccaClaimed
    rw [hRetBase]
    simp only [retainedClass, emptyClass, one_mul]
  refine ⟨?_, ?_⟩
  · rw [hEmptyTL, hEmptyCCA, hRetTL, hRetCCA]
    ring
  · exact mul_pos (by linarith) hRemPos

end CanadianTax.Audit

end
