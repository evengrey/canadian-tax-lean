/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import Mathlib.Algebra.Order.Field.Basic
public import Mathlib.Algebra.Order.Group.MinMax
public import Mathlib.Data.Rat.Init
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Ring
public import CanadianTaxLean.Corpus

/-!
# Foundations of Canadian Tax Law & Statutory Algebra (`ITA ss. 248, 251, 257`)

This module establishes the foundational types, exact rational monetary arithmetic (`ℚ`),
and the universal statutory truncation algebra of the Canadian *Income Tax Act*
(R.S.C., 1985, c. 1 (5th Supp.)).

## Statutory Foundations
* **Exact Rational Currency (`Amount := ℚ`)**: Statutory rates (`14%`, `20.5%`, `38%`,
  `9/13`, `6/11`, `1/2`) and algebraic formulas in the *Income Tax Act* are exact rational
  expressions; floating-point arithmetic introduces rounding errors forbidden in formal
  verification.
* **ITA s. 257 (Universal Algebraic Non-Negativity Rule)**:
  *"Except as specifically otherwise provided, where an amount or a number is required under
  this Act to be determined or calculated by or in accordance with an algebraic formula, if
  the amount or number when so determined or calculated would, but for this section, be a
  negative amount or number, it shall be deemed to be nil."*
* **Verbal Excess Operator (`"the amount, if any, by which A exceeds B"`)**:
  Throughout `ITA ss. 3, 13, 38–40, 82, 111`, Parliament expresses truncated subtraction
  verbally as `excess a b := max 0 (a - b)`.

## Main Results
* `itaFormula_nonneg`, `excess_nonneg`: Statutory formulas never yield negative amounts.
* `excess_sub_excess`: Exact Jordan decomposition `excess a b - excess b a = a - b`,
  governing the duality between positive net income (`ITA s. 3`) and loss carryforwards
  (`ITA s. 111(8)`).
* `excess_mul_excess_swap`: Complementary slackness `excess a b * excess b a = 0` —
  an income inclusion and its dual loss carryforward cannot both be strictly positive.
-/

@[expose] public section

namespace CanadianTax

/-- Exact rational Canadian dollar amount (`ℚ`). -/
abbrev Amount := ℚ

/-- Exact rational rate or proportion (`ℚ`). -/
abbrev Rate := ℚ

/-- Calendar or fiscal taxation year (`ITA s. 249(1)`). -/
abbrev TaxYear := ℕ

/-- Legal classification of a `person` / `taxpayer` under `ITA s. 248(1)`. -/
inductive EntityKind where
  /-- Natural person (`individual` other than a trust, `ITA s. 248(1)`). -/
  | individual
  /-- Body corporate (`corporation`, `ITA s. 248(1)`), potentially a CCPC (`s. 125(7)`). -/
  | corporation (isCCPC : Bool)
  /-- Trust deemed to be an individual under `ITA s. 104(2)`. -/
  | trust
  deriving Repr, DecidableEq

/-- Identification of a taxpayer under `ITA s. 248(1)`. -/
structure Taxpayer where
  /-- Unique taxpayer identifier. -/
  id : ℕ
  /-- Display name or label. -/
  name : String
  /-- Legal entity kind. -/
  kind : EntityKind
  deriving Repr, DecidableEq

/-- Arm's-length and affiliation relationship classification (`ITA ss. 251, 251.1`). -/
structure Relationship where
  /-- Related persons under `ITA s. 251(2)` (blood, marriage/common-law, corporate control). -/
  areRelated : Bool
  /-- Factual non-arm's-length dealing (`ITA s. 251(1)(c)`). -/
  factualNonArmsLength : Bool
  /-- Affiliated persons under `ITA s. 251.1(1)` (spouses, majority-interest control, etc.),
  relevant for the `ITA s. 54` superficial loss rule. -/
  areAffiliated : Bool
  deriving Repr, DecidableEq

/-- **ITA s. 251(1)(a) & (c)**: Related persons are conclusively deemed not to deal with each
other at arm's length; unrelated persons deal at arm's length unless factually non-arm's-length. -/
def dealsAtArmsLength (rel : Relationship) : Bool :=
  !rel.areRelated && !rel.factualNonArmsLength

/-- Related persons never deal at arm's length (`ITA s. 251(1)(a)`). -/
theorem related_not_arms_length (rel : Relationship) (h : rel.areRelated = true) :
    dealsAtArmsLength rel = false := by
  simp [dealsAtArmsLength, h]

/-! ### ITA s. 257 & Statutory Truncation Algebra -/

/-- **ITA s. 257**: Universal statutory non-negativity operator clamping negative algebraic
formula evaluations to zero (`nil`). -/
def itaFormula (x : Amount) : Amount :=
  max 0 x

/-- Verbal statutory excess operator: *"the amount, if any, by which `a` exceeds `b`"*
(used across `ITA ss. 3(b)–(d), 40(1), 82(1), 111(8), 117(2)`). -/
def excess (a b : Amount) : Amount :=
  max 0 (a - b)

@[simp]
theorem itaFormula_zero : itaFormula 0 = 0 := by
  simp [itaFormula]

theorem itaFormula_nonneg (x : Amount) : 0 ≤ itaFormula x :=
  le_max_left 0 x

theorem itaFormula_of_nonneg {x : Amount} (hx : 0 ≤ x) : itaFormula x = x :=
  max_eq_right hx

theorem itaFormula_of_nonpos {x : Amount} (hx : x ≤ 0) : itaFormula x = 0 :=
  max_eq_left hx

theorem itaFormula_idempotent (x : Amount) : itaFormula (itaFormula x) = itaFormula x :=
  itaFormula_of_nonneg (itaFormula_nonneg x)

theorem itaFormula_mono {x y : Amount} (h : x ≤ y) : itaFormula x ≤ itaFormula y :=
  max_le_max_left 0 h

theorem excess_eq_itaFormula (a b : Amount) : excess a b = itaFormula (a - b) :=
  rfl

theorem excess_nonneg (a b : Amount) : 0 ≤ excess a b :=
  le_max_left 0 (a - b)

@[simp]
theorem excess_self (a : Amount) : excess a a = 0 := by
  simp [excess]

@[simp]
theorem excess_zero_right {a : Amount} (ha : 0 ≤ a) : excess a 0 = a := by
  simp [excess, max_eq_right ha]

theorem excess_eq_sub {a b : Amount} (h : b ≤ a) : excess a b = a - b := by
  unfold excess
  exact max_eq_right (sub_nonneg.mpr h)

theorem excess_eq_zero_of_le {a b : Amount} (h : a ≤ b) : excess a b = 0 := by
  unfold excess
  exact max_eq_left (sub_nonpos.mpr h)

theorem excess_eq_zero_iff (a b : Amount) : excess a b = 0 ↔ a ≤ b := by
  unfold excess
  constructor
  · intro h
    have hle : a - b ≤ max 0 (a - b) := le_max_right 0 (a - b)
    linarith
  · intro h
    exact max_eq_left (sub_nonpos.mpr h)

theorem excess_pos_iff (a b : Amount) : 0 < excess a b ↔ b < a := by
  unfold excess
  constructor
  · intro h
    by_contra hle
    push Not at hle
    rw [max_eq_left (sub_nonpos.mpr hle)] at h
    exact lt_irrefl 0 h
  · intro h
    have hpos : 0 < a - b := sub_pos.mpr h
    exact lt_of_lt_of_le hpos (le_max_right 0 (a - b))

theorem excess_mono_left {a₁ a₂ b : Amount} (h : a₁ ≤ a₂) :
    excess a₁ b ≤ excess a₂ b := by
  unfold excess
  exact max_le_max_left 0 (sub_le_sub_right h b)

theorem excess_anti_right {a b₁ b₂ : Amount} (h : b₁ ≤ b₂) :
    excess a b₂ ≤ excess a b₁ := by
  unfold excess
  exact max_le_max_left 0 (sub_le_sub_left h a)

/-- **Statutory Jordan Decomposition Identity**: The difference between `"the amount, if any,
by which a exceeds b"` and `"the amount, if any, by which b exceeds a"` reconstructs the exact
signed difference `a - b`. -/
theorem excess_sub_excess (a b : Amount) : excess a b - excess b a = a - b := by
  rcases le_total b a with h | h
  · rw [excess_eq_sub h, excess_eq_zero_of_le h]
    ring
  · rw [excess_eq_zero_of_le h, excess_eq_sub h]
    ring

/-- **Statutory Complementary Slackness**: At least one of `excess a b` and `excess b a`
is strictly zero; a statutory net gain and its dual statutory loss cannot simultaneously
be positive. -/
theorem excess_mul_excess_swap (a b : Amount) : excess a b * excess b a = 0 := by
  rcases le_total b a with h | h
  · rw [excess_eq_zero_of_le h, mul_zero]
  · rw [excess_eq_zero_of_le h, zero_mul]

/-- Scaling non-negative rate through `excess` (`r * max 0 (a - b) = max 0 (r*a - r*b)`). -/
theorem mul_excess_of_nonneg {r : Rate} (hr : 0 ≤ r) (a b : Amount) :
    r * excess a b = excess (r * a) (r * b) := by
  rcases le_total b a with h | h
  · have hrb : r * b ≤ r * a := mul_le_mul_of_nonneg_left h hr
    rw [excess_eq_sub h, excess_eq_sub hrb]
    ring
  · have hra : r * a ≤ r * b := mul_le_mul_of_nonneg_left h hr
    rw [excess_eq_zero_of_le h, excess_eq_zero_of_le hra, mul_zero]

end CanadianTax

end
