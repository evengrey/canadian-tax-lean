/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import Mathlib.Algebra.Order.Group.MinMax
public import Mathlib.Algebra.Order.Ring.Defs
public import Mathlib.Tactic.Linarith

/-!
# Exact-Cent Currency & Form Computation Atoms (`CanadianTaxLean.Common.Currency`)

Mirrors the exact integer-cent currency and constrained form-evaluation atom layer of US IRS
Lean 4 tax formalizations (`Common/Currency.lean` in `lean-us-tax-code` and `emmilco/us-tax-model`):
* Represents monetary values on CRA tax forms as exact integer cents (`Cents := ℤ`), avoiding
  floating-point inaccuracy while matching form line-item rounding rules.
* Defines deterministic arithmetic atoms (`subtractFloor0`, `roundToWholeDollarCents`,
  `prorateFloorCents`, `applyBpsFloor`) and proves core safety invariants:
  * `subtractFloor0_nonneg` & `subtractFloor0_le_max`
  * `roundToWholeDollarCents_idem` (idempotence of half-up dollar rounding!)
  * `roundToWholeDollarCents_error_le_50` (rounding error bounded by `≤ 50` cents)
  * `prorateFloorCents_bounds` (`0 ≤ prorated ≤ amount` for `0 ≤ num ≤ den`).
-/

@[expose] public section

namespace CanadianTax.Common

/-- Exact monetary value in integer Canadian cents (`$1.00 = 100` cents). -/
abbrev Cents := ℤ

/-- Convert whole Canadian dollars to exact integer cents. -/
def dollarsToCents (d : ℤ) : Cents :=
  100 * d

/-- Constrained floored-subtraction atom (`max 0 (a - b)`) used on CRA T1 lines (`ITA s. 257`). -/
def subtractFloor0 (a b : Cents) : Cents :=
  max 0 (a - b)

/-- Round non-negative integer cents half-up to the nearest whole dollar (expressed in cents,
i.e. a multiple of `100` cents: `$12.50 -> $13.00`, `$12.49 -> $12.00`). -/
def roundToWholeDollarCents (c : Cents) : Cents :=
  100 * ((c + 50) / 100)

/-- Exact integer proration atom `(amount * num) / den` (truncated toward `-∞` / `0` on `≥ 0`). -/
def prorateFloorCents (amount num den : ℤ) : Cents :=
  (amount * num) / den

/-- Apply a rate in basis points (`10000 bps = 100%`, `1400 bps = 14.00%`) with half-up cent
rounding: `(amount * bps + 5000) / 10000`. -/
def applyBpsHalfUp (amount bps : Cents) : Cents :=
  (amount * bps + 5000) / 10000

/-! ### Formal Safety & Stability Theorems on Exact-Cent Form Atoms -/

/-- **Theorem (`subtractFloor0_nonneg`)**: Floored subtraction never yields a negative line. -/
theorem subtractFloor0_nonneg (a b : Cents) : 0 ≤ subtractFloor0 a b :=
  le_max_left 0 (a - b)

/-- **Theorem (`subtractFloor0_le_max`)**: Subtracting a non-negative deduction `0 ≤ b` never
increases a form line above `max 0 a`. -/
theorem subtractFloor0_le_max (a b : Cents) (hb : 0 ≤ b) :
    subtractFloor0 a b ≤ max 0 a := by
  unfold subtractFloor0
  exact max_le (le_max_left 0 a) (le_trans (by linarith) (le_max_right 0 a))

/-- **Theorem (`roundToWholeDollarCents_idem` — Rounding Idempotence)**:
Rounding an amount to the nearest whole dollar in cents is strictly idempotent:
`roundToWholeDollarCents (roundToWholeDollarCents c) = roundToWholeDollarCents c`. -/
theorem roundToWholeDollarCents_idem (c : Cents) :
    roundToWholeDollarCents (roundToWholeDollarCents c) = roundToWholeDollarCents c := by
  unfold roundToWholeDollarCents
  set q : ℤ := (c + 50) / 100
  have hRew : 100 * q + 50 = 50 + q * 100 := by linarith
  rw [hRew, Int.add_mul_ediv_right 50 q (by decide : (100 : ℤ) ≠ 0)]
  have h50 : (50 : ℤ) / 100 = 0 := by decide
  rw [h50, zero_add]

/-- **Theorem (`roundToWholeDollarCents_error_le_50` — Half-Dollar Error Bound)**:
Whole-dollar half-up rounding changes any cent value by at most `50` cents (`$0.50`). -/
theorem roundToWholeDollarCents_error_le_50 (c : Cents) :
    c - 50 ≤ roundToWholeDollarCents c ∧ roundToWholeDollarCents c ≤ c + 50 := by
  unfold roundToWholeDollarCents
  have hDiv : 100 * ((c + 50) / 100) + (c + 50) % 100 = c + 50 :=
    Int.mul_ediv_add_emod (c + 50) 100
  have hRem0 : 0 ≤ (c + 50) % 100 := Int.emod_nonneg (c + 50) (by decide)
  have hRem100 : (c + 50) % 100 < 100 := Int.emod_lt_of_pos (c + 50) (by decide)
  constructor <;> linarith

/-- **Theorem (`prorateFloorCents_bounds` — Proration Soundness)**:
For any `0 ≤ amount` and valid proportion `0 ≤ num ≤ den` with `0 < den`,
`0 ≤ prorateFloorCents amount num den ≤ amount`. -/
theorem prorateFloorCents_bounds (amount num den : ℤ)
    (hAmt : 0 ≤ amount) (hNum : 0 ≤ num) (hLe : num ≤ den) (hDen : 0 < den) :
    0 ≤ prorateFloorCents amount num den ∧ prorateFloorCents amount num den ≤ amount := by
  unfold prorateFloorCents
  constructor
  · exact Int.ediv_nonneg (mul_nonneg hAmt hNum) (le_of_lt hDen)
  · have hMulLe : amount * num ≤ amount * den := mul_le_mul_of_nonneg_left hLe hAmt
    have hDiv : (amount * num) / den ≤ (amount * den) / den :=
      Int.ediv_le_ediv hDen hMulLe
    rw [Int.mul_ediv_cancel amount (ne_of_gt hDen)] at hDiv
    exact hDiv

end CanadianTax.Common

end
