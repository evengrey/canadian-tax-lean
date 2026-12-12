/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Basic

/-!
# Subdivision C: Taxable Capital Gains & Allowable Capital Losses (`ITA ss. 38–40, 53, 54`)

This module formalizes Subdivision C of Division B of Part I of the *Income Tax Act*:
1. **ITA s. 40(1)(a)–(b) — Gain and Loss from Disposition**:
   * Gain = `excess proceeds (acb + sellingOutlays)`.
   * Loss = `excess (acb + sellingOutlays) proceeds` (for non-depreciable capital property;
     `ITA s. 39(1)(b)(i)` excludes depreciable property from capital losses because it is
     governed by `s. 20(16)` terminal loss).
2. **ITA s. 38(a), (a.1), (b), (c) — Inclusion Rates & Charitable Zero-Inclusion**:
   * Standard statutory inclusion rate `1/2` (`ITA s. 38(a)`–`(c)`).
   * Zero inclusion rate (`0`) for gifts of publicly listed securities or ecological gifts
     to qualified donees (`ITA s. 38(a.1)`–`(a.2)`).
   * Allowable Business Investment Loss (`ABIL`, `ITA ss. 38(c), 39(1)(c)`): `1/2` of a
     business investment loss on arm's-length disposition/bad debt of small business corporation
     shares or debt.
3. **ITA s. 40(2)(b) — Principal Residence Exemption (`PRE`)**:
   * Exact statutory formula `A - (A * B / C) - D` (clamped at `0` by `ITA s. 257`), where
     `B = (1 if resident in Canada during the acquisition year else 0) + designatedYears` and
     `C = ownershipYears`.
4. **ITA ss. 40(2)(g)(i), 53(1)(f), 54 — Superficial Loss Rule & Basis Rollover**:
   * Acquiring identical substituted property within `[-30, +30]` days of disposition and still
     owning it at day `+30` deems the capital loss on disposition to be `nil` (`s. 40(2)(g)(i)`)
     and adds the denied superficial loss to the substituted property's `ACB` (`s. 53(1)(f)`).

## Main Theorems
* `pre_gain_bounds`: `0 ≤ preGain ≤ rawGain` (the PRE never creates a capital loss).
* `pre_plus_one_full_exemption`: Because of the `+ 1` rule in `s. 40(2)(b) B(i)`, a taxpayer
  resident in Canada in the acquisition year achieves `100%` exemption (`preGain = 0`) by
  designating `C - 1` out of `C` ownership years (`1 ≤ C`).
* `pre_nonresident_acquisition_residual_gain`: Under `s. 40(2)(b) B(ii)`, a taxpayer *not*
  resident in Canada in the acquisition year who designates `C - 1` out of `C` years still
  recognizes a strictly positive residual gain `A / C` whenever `0 < A`.
* `superficial_loss_basis_conservation`: Across a superficial-loss sale and subsequent
  arm's-length sale of the substituted property, total net recognized capital gain minus capital
  loss equals `(proceeds₁ - acb₁) + (proceeds₂ - acb₂)` — proving the rule is a pure timing
  deferral that preserves exact economic basis.
-/

@[expose] public section

namespace CanadianTax

/-- Statutory consolidated capital gains inclusion rate (`1/2`, `ITA s. 38(a)`–`(c)`). -/
def statutoryCapitalInclusionRate : Rate := 1 / 2

/-- Classification of a capital property disposition under Subdivision C (`ITA ss. 38–40`). -/
inductive CapitalDispositionKind where
  /-- Ordinary capital property (e.g., shares, real estate, bonds). -/
  | ordinaryCapitalProperty
  /-- Gift of publicly listed security or ecological property to a qualified donee
  (`ITA s. 38(a.1)`–`(a.2)` — taxable capital gain deemed `0`). -/
  | qualifiedDoneeListedSecurityGift
  /-- Small Business Corporation share or debt qualifying under `ITA s. 39(1)(c)` so any
  resulting loss is a Business Investment Loss (`BIL` → `ABIL` under `s. 38(c)`). -/
  | smallBusinessInvestmentProperty
  /-- Depreciable property (`ITA s. 39(1)(b)(i)` — capital gain allowed if proceeds exceed
  original capital cost, but capital loss is statutorily excluded in favour of `s. 20(16)`). -/
  | depreciableCapitalProperty
  /-- Personal-use property (`ITA s. 40(2)(g)(iii)` — loss deemed nil; `$1,000` floor `s. 46`). -/
  | personalUseProperty
  /-- Listed Personal Property (`LPP`, `ITA s. 41`, `s. 54` — art, jewelry, coins, stamps;
  losses ring-fenced exclusively against LPP gains). -/
  | listedPersonalProperty
  deriving Repr, DecidableEq

/-- Parameters of a single capital disposition (`ITA s. 40(1)`). -/
structure CapitalDisposition where
  /-- Proceeds of disposition (`ITA s. 54`). -/
  proceeds : Amount
  /-- Adjusted cost base (`ACB`, `ITA ss. 53, 54`). -/
  acb : Amount
  /-- Outlays and expenses incurred for the purpose of making the disposition (`s. 40(1)(a)(i)`). -/
  sellingExpenses : Amount
  /-- Classification of the property / disposition. -/
  kind : CapitalDispositionKind
  /-- Whether the loss (if any) is caught by the `ITA s. 54` superficial loss rule. -/
  isSuperficialLoss : Bool
  deriving Repr, DecidableEq

/-- Total cost base + selling outlays (`ITA s. 40(1)(a)(i)`). -/
def CapitalDisposition.totalBasis (d : CapitalDisposition) : Amount :=
  itaFormula d.acb + itaFormula d.sellingExpenses

/-- Raw capital gain prior to exemptions (`ITA s. 40(1)(a)(i)`). -/
def CapitalDisposition.rawGain (d : CapitalDisposition) : Amount :=
  excess (itaFormula d.proceeds) d.totalBasis

/-- Raw economic loss prior to `s. 39(1)(b)(i)` and `s. 40(2)(g)` denials (`ITA s. 40(1)(b)`). -/
def CapitalDisposition.rawLoss (d : CapitalDisposition) : Amount :=
  excess d.totalBasis (itaFormula d.proceeds)

/-- Recognized capital loss (excluding LPP and BIL, which are tracked separately for `ITA s. 3`):
denied if depreciable (`s. 39(1)(b)(i)`), personal-use (`s. 40(2)(g)(iii)`), or superficial
(`s. 40(2)(g)(i)`). -/
def CapitalDisposition.ordinaryCapitalLoss (d : CapitalDisposition) : Amount :=
  if d.isSuperficialLoss then
    0
  else
    match d.kind with
    | CapitalDispositionKind.ordinaryCapitalProperty => d.rawLoss
    | CapitalDispositionKind.qualifiedDoneeListedSecurityGift => d.rawLoss
    | _ => 0

/-- Recognized Business Investment Loss (`ITA s. 39(1)(c)`), subject to `s. 40(2)(g)(i)`. -/
def CapitalDisposition.businessInvestmentLoss (d : CapitalDisposition) : Amount :=
  if d.isSuperficialLoss then
    0
  else
    match d.kind with
    | CapitalDispositionKind.smallBusinessInvestmentProperty => d.rawLoss
    | _ => 0

/-- **ITA s. 38(a) & (a.1)**: Taxable capital gain from a non-LPP disposition at inclusion
rate `α` (default `1/2`, or `0` for `s. 38(a.1)` gifts of listed securities to qualified donees). -/
def CapitalDisposition.taxableCapitalGain (d : CapitalDisposition)
    (α : Rate := statutoryCapitalInclusionRate) : Amount :=
  match d.kind with
  | CapitalDispositionKind.qualifiedDoneeListedSecurityGift => 0
  | CapitalDispositionKind.listedPersonalProperty => 0
  | _ => α * d.rawGain

/-- **ITA s. 38(b)**: Total allowable capital loss (which under `ITA s. 38(b)` *includes* ABILs
before `ITA s. 3(b)(ii)` subtracts ABILs out!). -/
def CapitalDisposition.allowableCapitalLoss (d : CapitalDisposition)
    (α : Rate := statutoryCapitalInclusionRate) : Amount :=
  α * (d.ordinaryCapitalLoss + d.businessInvestmentLoss)

/-- **ITA s. 38(c)**: Allowable Business Investment Loss (`ABIL`), entering `ITA s. 3(d)`. -/
def CapitalDisposition.abil (d : CapitalDisposition)
    (α : Rate := statutoryCapitalInclusionRate) : Amount :=
  α * d.businessInvestmentLoss

/-- **Theorem**: Raw gain and raw loss from any single disposition are complementary. -/
theorem disposition_rawGain_mul_rawLoss_zero (d : CapitalDisposition) :
    d.rawGain * d.rawLoss = 0 :=
  excess_mul_excess_swap (itaFormula d.proceeds) d.totalBasis

/-- **Theorem (`ITA s. 38(a.1)` Charitable Gift Incentive)**:
Donating a publicly listed security in-kind to a qualified donee yields `0` taxable capital gain,
saving `α * d.rawGain` of income inclusion relative to selling the security and donating cash. -/
theorem listed_security_gift_zero_taxable_gain (d : CapitalDisposition) (α : Rate)
    (hOrd : d.kind = CapitalDispositionKind.ordinaryCapitalProperty) :
    ({ d with kind := CapitalDispositionKind.qualifiedDoneeListedSecurityGift }).taxableCapitalGain
        α = 0 ∧
      d.taxableCapitalGain α = α * d.rawGain := by
  simp [CapitalDisposition.taxableCapitalGain, hOrd]

/-! ### Principal Residence Exemption (`ITA s. 40(2)(b)`) -/

/-- Inputs to the `ITA s. 40(2)(b)` Principal Residence Exemption formula `A - (A * B / C)`
(for post-1994 acquisitions where the `1994` capital gains election variable `D = 0`). -/
structure PrincipalResidenceClaim where
  /-- Gain `A` determined under `ITA s. 40(1)(a)` prior to the principal residence exemption. -/
  rawGainA : Amount
  /-- Number of taxation years ending after the acquisition date for which the property is
  designated as the individual's principal residence while resident in Canada. -/
  designatedYears : ℕ
  /-- Total number of taxation years `C` ending after the acquisition date during which the
  taxpayer owned the property (`C ≥ 1`). -/
  ownershipYearsC : ℕ
  /-- Whether the individual was resident in Canada during the year that includes the
  acquisition date (governs the `+ 1` rule in `ITA s. 40(2)(b)` variable `B(i)` vs `B(ii)`). -/
  residentInAcquisitionYear : Bool
  deriving Repr, DecidableEq

/-- Numerator `B` in `ITA s. 40(2)(b)`: `1 + designatedYears` if resident in Canada during the
acquisition year (`B(i)`), else `designatedYears` (`B(ii)`). -/
def PrincipalResidenceClaim.numeratorB (p : PrincipalResidenceClaim) : ℕ :=
  (if p.residentInAcquisitionYear then 1 else 0) + p.designatedYears

/-- **ITA s. 40(2)(b) & s. 257**: Residual capital gain after applying the Principal Residence
Exemption formula `A - (A * B / C)`, floored at `0` by `ITA s. 257` when `B > C`. -/
def PrincipalResidenceClaim.taxableGainBeforeInclusion (p : PrincipalResidenceClaim) : Amount :=
  if p.ownershipYearsC = 0 then
    itaFormula p.rawGainA
  else
    let A := itaFormula p.rawGainA
    let B : Amount := p.numeratorB
    let C : Amount := p.ownershipYearsC
    itaFormula (A - A * B / C)

/-- **Theorem (`ITA s. 40(2)(b)` Bounds — PRE Never Creates a Loss or Inflates Gain)**:
For every `PrincipalResidenceClaim`, `0 ≤ p.taxableGainBeforeInclusion ≤ itaFormula p.rawGainA`. -/
theorem pre_gain_bounds (p : PrincipalResidenceClaim) :
    0 ≤ p.taxableGainBeforeInclusion ∧
      p.taxableGainBeforeInclusion ≤ itaFormula p.rawGainA := by
  constructor
  · unfold PrincipalResidenceClaim.taxableGainBeforeInclusion
    split_ifs <;> exact itaFormula_nonneg _
  · unfold PrincipalResidenceClaim.taxableGainBeforeInclusion
    split_ifs with hC
    · exact le_rfl
    · have hA : 0 ≤ itaFormula p.rawGainA := itaFormula_nonneg _
      have hB : (0 : Amount) ≤ p.numeratorB := Nat.cast_nonneg _
      have hCpos : (0 : Amount) < p.ownershipYearsC :=
        Nat.cast_pos.mpr (Nat.pos_of_ne_zero hC)
      have hSub :
          (itaFormula p.rawGainA) * (p.numeratorB : Amount) / (p.ownershipYearsC : Amount) ≥ 0 :=
        div_nonneg (mul_nonneg hA hB) (le_of_lt hCpos)
      have hLe : itaFormula p.rawGainA -
          (itaFormula p.rawGainA) * (p.numeratorB : Amount) / (p.ownershipYearsC : Amount) ≤
          itaFormula p.rawGainA := by linarith
      calc
        itaFormula (itaFormula p.rawGainA -
            (itaFormula p.rawGainA) * (p.numeratorB : Amount) / (p.ownershipYearsC : Amount))
          ≤ itaFormula (itaFormula p.rawGainA) := itaFormula_mono hLe
        _ = itaFormula p.rawGainA := itaFormula_idempotent _

/-- **Theorem (The "Plus-One" Full Shelter Theorem — `ITA s. 40(2)(b) B(i)`)**:
If an individual was resident in Canada in the acquisition year (`residentInAcquisitionYear`),
owns the home for `C ≥ 1` years, and designates `C - 1` years (leaving 1 overlapping moving year
free to designate another residence!), the residual capital gain is identically `0`. -/
theorem pre_plus_one_full_exemption (p : PrincipalResidenceClaim)
    (hRes : p.residentInAcquisitionYear = true)
    (hC : 1 ≤ p.ownershipYearsC)
    (hDesig : p.ownershipYearsC ≤ 1 + p.designatedYears) :
    p.taxableGainBeforeInclusion = 0 := by
  have hCne : p.ownershipYearsC ≠ 0 := by omega
  unfold PrincipalResidenceClaim.taxableGainBeforeInclusion PrincipalResidenceClaim.numeratorB
  simp only [hCne, ↓reduceIte, hRes]
  apply itaFormula_of_nonpos
  have hA : 0 ≤ itaFormula p.rawGainA := itaFormula_nonneg _
  have hCpos : (0 : Amount) < p.ownershipYearsC := Nat.cast_pos.mpr (by omega)
  let numB : Amount := ((1 + p.designatedYears : ℕ) : Amount)
  let denC : Amount := (p.ownershipYearsC : Amount)
  have hBC : denC ≤ numB := Nat.cast_le.mpr hDesig
  have hRatio : (1 : Amount) ≤ numB / denC := (one_le_div hCpos).mpr hBC
  have hMul : itaFormula p.rawGainA ≤ itaFormula p.rawGainA * (numB / denC) :=
    le_mul_of_one_le_right hA hRatio
  have hEq : itaFormula p.rawGainA * numB / denC = itaFormula p.rawGainA * (numB / denC) :=
    mul_div_assoc _ _ _
  linarith

/-- **Theorem (Post-2016 Non-Resident Acquisition Anti-Loophole — `ITA s. 40(2)(b) B(ii)`)**:
If an individual was *not* resident in Canada in the acquisition year
(`residentInAcquisitionYear = false`)
and designates `C - 1` out of `C` years (`1 ≤ C`) on a strictly positive gain `0 < A`, the `+ 1`
bonus does not apply and the taxpayer recognizes a strictly positive residual gain `A / C > 0`. -/
theorem pre_nonresident_acquisition_residual_gain (p : PrincipalResidenceClaim)
    (hNonRes : p.residentInAcquisitionYear = false)
    (hApos : 0 < p.rawGainA)
    (hC : 1 ≤ p.ownershipYearsC)
    (hDesig : p.designatedYears + 1 = p.ownershipYearsC) :
    p.taxableGainBeforeInclusion = p.rawGainA / (p.ownershipYearsC : Amount) ∧
      0 < p.taxableGainBeforeInclusion := by
  have hCne : p.ownershipYearsC ≠ 0 := by omega
  have hAeq : itaFormula p.rawGainA = p.rawGainA := itaFormula_of_nonneg (le_of_lt hApos)
  have hCpos : (0 : Amount) < p.ownershipYearsC := Nat.cast_pos.mpr (by omega)
  have hCast : (p.designatedYears : Amount) = (p.ownershipYearsC : Amount) - 1 := by
    have hc : ((p.designatedYears + 1 : ℕ) : Amount) = (p.ownershipYearsC : Amount) := by
      exact_mod_cast hDesig
    push_cast at hc
    linarith
  have hAlg :
      p.rawGainA - p.rawGainA * (p.designatedYears : Amount) / (p.ownershipYearsC : Amount) =
        p.rawGainA / (p.ownershipYearsC : Amount) := by
    rw [hCast]
    have hne : (p.ownershipYearsC : Amount) ≠ 0 := ne_of_gt hCpos
    field_simp [hne]
    ring
  have hQuotPos : 0 < p.rawGainA / (p.ownershipYearsC : Amount) := div_pos hApos hCpos
  have hMain : p.taxableGainBeforeInclusion = p.rawGainA / (p.ownershipYearsC : Amount) := by
    unfold PrincipalResidenceClaim.taxableGainBeforeInclusion PrincipalResidenceClaim.numeratorB
    simp only [hCne, ↓reduceIte, hNonRes, Bool.false_eq_true, zero_add, hAeq, hAlg]
    exact itaFormula_of_nonneg (le_of_lt hQuotPos)
  exact ⟨hMain, hMain ▸ hQuotPos⟩

/-! ### Superficial Loss Rule & Basis Rollover (`ITA ss. 40(2)(g)(i), 53(1)(f), 54`) -/

/-- Window facts testing whether a loss disposition triggers `ITA s. 54` **superficial loss**:
1. Day offset `acquisitionDayOffset` of identical ("substituted") property relative to disposition
   lies inside `[-30, +30]`;
2. Taxpayer or an affiliated person (`ITA s. 251.1`) still owns or has a right to acquire the
   substituted property at day `+30`; and
3. None of the statutory exceptions `s. 54(c)–(h)` (e.g. deemed death disposition `s. 70`,
   expiry of option) apply. -/
structure SuperficialLossWindow where
  /-- Whether identical property was acquired by the taxpayer or an affiliated person. -/
  identicalPropertyAcquired : Bool
  /-- Signed day difference (`acquisitionDay - dispositionDay`). -/
  acquisitionDayOffset : ℤ
  /-- Whether taxpayer or affiliated person still owns substituted property 30 days after sale. -/
  ownedAtDayPlus30 : Bool
  /-- Whether an enumerated statutory exception (`ITA s. 54` paragraphs `(c)`–`(h)`) applies. -/
  exemptDisposition : Bool
  deriving Repr, DecidableEq

/-- **ITA s. 54 (`superficial loss`)**: Exact 61-day window predicate `[-30, +30]`. -/
def SuperficialLossWindow.isSuperficial (w : SuperficialLossWindow) : Bool :=
  w.identicalPropertyAcquired &&
    decide (-30 ≤ w.acquisitionDayOffset ∧ w.acquisitionDayOffset ≤ 30) &&
    w.ownedAtDayPlus30 &&
    !w.exemptDisposition

/-- Waiting `31` days after selling at a loss (`acquisitionDayOffset = 31`) cleanly avoids the
`ITA s. 54` superficial loss rule. -/
theorem day_31_repurchase_not_superficial (w : SuperficialLossWindow)
    (h31 : w.acquisitionDayOffset = 31) :
    w.isSuperficial = false := by
  simp [SuperficialLossWindow.isSuperficial, h31]

/-- Two-disposition lifecycle for testing `ITA s. 40(2)(g)(i)` loss denial + `ITA s. 53(1)(f)`
substituted-property `ACB` bump! -/
structure SuperficialLossRollover where
  /-- Original `ACB` of Lot 1 (`≥ 0`). -/
  lot1ACB : Amount
  /-- Sale proceeds of Lot 1 (`0 ≤ lot1Proceeds ≤ lot1ACB`, creating an economic loss). -/
  lot1Proceeds : Amount
  /-- Purchase cost of identical substituted Lot 2 acquired within `[-30, +30]` days (`≥ 0`). -/
  lot2PurchaseCost : Amount
  /-- Ultimate arm's-length sale proceeds of Lot 2 outside any superficial loss window (`≥ 0`). -/
  lot2FinalProceeds : Amount
  deriving Repr, DecidableEq

/-- Denied superficial loss on Lot 1 (`ITA s. 40(2)(g)(i)` & `s. 54`). -/
def SuperficialLossRollover.deniedLossLot1 (s : SuperficialLossRollover) : Amount :=
  excess s.lot1ACB s.lot1Proceeds

/-- Adjusted Cost Base of substituted Lot 2 after adding the `ITA s. 53(1)(f)` bump! -/
def SuperficialLossRollover.lot2BumpedACB (s : SuperficialLossRollover) : Amount :=
  s.lot2PurchaseCost + s.deniedLossLot1

/-- Recognized capital gain on final disposition of Lot 2 (`ITA s. 40(1)(a)`). -/
def SuperficialLossRollover.lot2RecognizedGain (s : SuperficialLossRollover) : Amount :=
  excess s.lot2FinalProceeds s.lot2BumpedACB

/-- Recognized capital loss on final disposition of Lot 2 (`ITA s. 40(1)(b)`). -/
def SuperficialLossRollover.lot2RecognizedLoss (s : SuperficialLossRollover) : Amount :=
  excess s.lot2BumpedACB s.lot2FinalProceeds

/-- **Theorem (`ITA ss. 40(2)(g)(i) + 53(1)(f)` Superficial Loss Basis Conservation Theorem)**:
Suppose Lot 1 is sold at a superficial loss (`lot1Proceeds ≤ lot1ACB`), so Lot 1's recognized
gain and recognized loss are both `0`, and its denied loss `lot1ACB - lot1Proceeds` is added to
Lot 2's `ACB` under `ITA s. 53(1)(f)`. When Lot 2 is later sold at any price `lot2FinalProceeds`
(whether at a net gain or a net loss!), the recognized net capital gain minus recognized capital
loss on Lot 2 equals *identically* the true combined two-lot economic profit/loss
`(lot1Proceeds - lot1ACB) + (lot2FinalProceeds - lot2PurchaseCost)`! -/
theorem superficial_loss_basis_conservation (s : SuperficialLossRollover)
    (hLoss1 : s.lot1Proceeds ≤ s.lot1ACB) :
    s.lot2RecognizedGain - s.lot2RecognizedLoss =
      (s.lot1Proceeds - s.lot1ACB) + (s.lot2FinalProceeds - s.lot2PurchaseCost) := by
  unfold SuperficialLossRollover.lot2RecognizedGain SuperficialLossRollover.lot2RecognizedLoss
  rw [excess_sub_excess]
  unfold SuperficialLossRollover.lot2BumpedACB SuperficialLossRollover.deniedLossLot1
  rw [excess_eq_sub hLoss1]
  ring

end CanadianTax

end
