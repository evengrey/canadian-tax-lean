/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Core.Types
public import Mathlib.Algebra.Order.Ring.Abs
public import Mathlib.Tactic.Ring

/-!
# `CanTax` Layer L3: `FormulaIR` & Path-Sensitive `ℚ` vs. `ℤ` Refinement Metatheorem

Solves the Dual-Arithmetic dilemma identified in the Gemini–Claude–GPT architectural review:
1. **`evalQ` (`EnvQ → ℚ`)** is marked `@[simp]` so every statutory formula unfolds directly to
   native `ℚ` expressions where Mathlib's `linarith`, `ring`, `positivity`, and `ConvexOn` fire
   with zero typeclass abstraction penalty.
2. **`evalCents` (`EnvCents → ℤ`)** executes integer-cent worksheet arithmetic with half-up
   basis-point rounding (`roundHalfUpBps`) and statutory whole-dollar indexation
   (`statIndexDollar`).
3. **`evalCents_close` (`0 sorry` Inductive Reflection Metatheorem)**:
   Proves once for *every* `FormulaIR` term that
   `|(f.evalCents e : ℚ) / 100 - f.evalQ e.toQ| ≤ f.errBound`
   whenever `f.guardSafe e.toQ` holds—propagating upstream rounding error **path-sensitively**
   into nested `iteNonneg` guards (`branchSafe`) and automatically collapsing guard bands to the
   empty set whenever the guard expression itself has `errBound = 0`!
-/

@[expose] public section

namespace CanTax.IR

open CanTax.Core

/-- Exact rational variable environment (values in dollars `ℚ`). -/
abbrev EnvQ := String → ℚ

/-- Worksheet integer-cent variable environment (values in cents `ℤ`). -/
abbrev EnvCents := String → ℤ

/-- Embed an integer-cent environment into exact rational dollars (`c / 100`). -/
def EnvCents.toQ (e : EnvCents) : EnvQ :=
  fun k => (e k : ℚ) / 100

/-- Half-up basis-point rate application in integer cents: `roundHalfUp((bps * cents) / 10000)`. -/
def roundHalfUpBps (bps : ℕ) (cents : ℤ) : ℤ :=
  ((bps : ℤ) * cents + 5000) / 10000

/-- Statutory whole-dollar indexation (`ITA s. 117.1(1), (3)`): multiplies an unindexed statutory
dollar base `baseDollars` by a 3-decimal CPI factor `factorMilli / 1000`, rounding `$0.50` up
to the nearest whole dollar identically in statute and form. -/
def statIndexWholeDollars (baseDollars factorMilli : ℤ) : ℤ :=
  (baseDollars * factorMilli + 500) / 1000

/-- Canonical piecewise-rational formula IR shared between `ℚ` statutes and `ℤ` forms. -/
inductive FormulaIR where
  /-- Exact statutory whole-dollar literal (`$3,000` -> `3000 : ℚ`, `300000 : ℤ` cents). -/
  | litDollars (d : ℤ)
  /-- Exact cent literal (`c` cents -> `c / 100 : ℚ`, `c : ℤ` cents). -/
  | litCents (c : ℤ)
  /-- Statutory whole-dollar indexed parameter (`ITA s. 117.1(3)`, exact in both semantics). -/
  | statIndexDollar (baseDollars factorMilli : ℤ)
  /-- Environment variable lookup. -/
  | var (name : String)
  /-- Sum `a + b`. -/
  | add (a b : FormulaIR)
  /-- Difference `a - b`. -/
  | sub (a b : FormulaIR)
  /-- Statutory `"the amount, if any, by which a exceeds b"` (`max 0 (a - b)` / `ITA s. 257`). -/
  | excess (a b : FormulaIR)
  /-- Statutory `"the lesser of a and b"`. -/
  | min2 (a b : FormulaIR)
  /-- Statutory `"the greater of a and b"`. -/
  | max2 (a b : FormulaIR)
  /-- Basis-point rate multiplication (`bps / 10000 * a`, e.g. `2700` = `27%`). -/
  | mulBps (bps : ℕ) (a : FormulaIR)
  /-- Guarded conditional `if 0 ≤ cond then thenBr else elseBr`. -/
  | iteNonneg (cond thenBr elseBr : FormulaIR)
  deriving Repr, DecidableEq, Inhabited

/-- Canonical FNV-1a 64-bit structural hash over `FormulaIR` (for `ReviewCertificate` binding,
independent of whitespace or pretty-printing per GPT's architectural recommendation). -/
def FormulaIR.exprHash : FormulaIR → UInt64
  | .litDollars d => mixHash 101 (hash d)
  | .litCents c => mixHash 103 (hash c)
  | .statIndexDollar b m => mixHash 107 (mixHash (hash b) (hash m))
  | .var s => mixHash 109 (hash s)
  | .add a b => mixHash 113 (mixHash a.exprHash b.exprHash)
  | .sub a b => mixHash 127 (mixHash a.exprHash b.exprHash)
  | .excess a b => mixHash 131 (mixHash a.exprHash b.exprHash)
  | .min2 a b => mixHash 137 (mixHash a.exprHash b.exprHash)
  | .max2 a b => mixHash 139 (mixHash a.exprHash b.exprHash)
  | .mulBps bps a => mixHash 149 (mixHash (hash bps) a.exprHash)
  | .iteNonneg c t el => mixHash 151 (mixHash c.exprHash (mixHash t.exprHash el.exprHash))

/-- Collect all environment variable names referenced inside a `FormulaIR` expression. -/
def FormulaIR.usedVars : FormulaIR → List String
  | .litDollars _ | .litCents _ | .statIndexDollar _ _ => []
  | .var name => [name]
  | .add a b | .sub a b | .excess a b | .min2 a b | .max2 a b => a.usedVars ++ b.usedVars
  | .mulBps _ a => a.usedVars
  | .iteNonneg c t el => c.usedVars ++ t.usedVars ++ el.usedVars

/-- Decidable closed-scope check ensuring every `.var name` in `f` belongs to `declaredVars`
(preventing typos in string variable names from silently evaluating to `0`). -/
def FormulaIR.allVarsDeclared (f : FormulaIR) (declaredVars : List String) : Bool :=
  f.usedVars.all (fun v => declaredVars.contains v)

/-- Exact rational statutory interpreter (`ℚ` dollars). Marked `@[simp]` so Mathlib tactics
operate directly on unfolded `ℚ` algebra. -/
@[simp]
def FormulaIR.evalQ (e : EnvQ) : FormulaIR → ℚ
  | .litDollars d => (d : ℚ)
  | .litCents c => (c : ℚ) / 100
  | .statIndexDollar b m => (statIndexWholeDollars b m : ℚ)
  | .var name => e name
  | .add a b => a.evalQ e + b.evalQ e
  | .sub a b => a.evalQ e - b.evalQ e
  | .excess a b => max 0 (a.evalQ e - b.evalQ e)
  | .min2 a b => min (a.evalQ e) (b.evalQ e)
  | .max2 a b => max (a.evalQ e) (b.evalQ e)
  | .mulBps bps a => ((bps : ℚ) / 10000) * a.evalQ e
  | .iteNonneg c t el => if 0 ≤ c.evalQ e then t.evalQ e else el.evalQ e

/-- Administrative worksheet cent interpreter (`ℤ` cents, rounding intermediate rate applications
half-up to the nearest cent). -/
@[simp]
def FormulaIR.evalCents (e : EnvCents) : FormulaIR → ℤ
  | .litDollars d => 100 * d
  | .litCents c => c
  | .statIndexDollar b m => 100 * statIndexWholeDollars b m
  | .var name => e name
  | .add a b => a.evalCents e + b.evalCents e
  | .sub a b => a.evalCents e - b.evalCents e
  | .excess a b => max 0 (a.evalCents e - b.evalCents e)
  | .min2 a b => min (a.evalCents e) (b.evalCents e)
  | .max2 a b => max (a.evalCents e) (b.evalCents e)
  | .mulBps bps a => roundHalfUpBps bps (a.evalCents e)
  | .iteNonneg c t el => if 0 ≤ c.evalCents e then t.evalCents e else el.evalCents e

/-- Guaranteed worst-case dollar rounding drift `errBound` (`ℚ` dollars) between `evalCents / 100`
and `evalQ`. Each `mulBps` adds at most `1/2` cent (`1/200` dollars) plus scaled upstream drift. -/
@[simp]
def FormulaIR.errBound : FormulaIR → ℚ
  | .litDollars _ => 0
  | .litCents _ => 0
  | .statIndexDollar _ _ => 0
  | .var _ => 0
  | .add a b => a.errBound + b.errBound
  | .sub a b => a.errBound + b.errBound
  | .excess a b => a.errBound + b.errBound
  | .min2 a b => a.errBound + b.errBound
  | .max2 a b => a.errBound + b.errBound
  | .mulBps bps a => ((bps : ℚ) / 10000) * a.errBound + (1 : ℚ) / 200
  | .iteNonneg _ t el => max t.errBound el.errBound

/-- `errBound` is always non-negative. -/
theorem FormulaIR.errBound_nonneg (f : FormulaIR) : 0 ≤ f.errBound := by
  induction f with
  | litDollars _ | litCents _ | statIndexDollar _ _ | var _ => simp
  | add a b iha ihb | sub a b iha ihb | excess a b iha ihb
  | min2 a b iha ihb | max2 a b iha ihb =>
      simp only [FormulaIR.errBound]
      linarith
  | mulBps bps a iha =>
      simp only [FormulaIR.errBound]
      have hBps : (0 : ℚ) ≤ (bps : ℚ) / 10000 :=
        div_nonneg (Nat.cast_nonneg bps) (by norm_num)
      have hProd : 0 ≤ ((bps : ℚ) / 10000) * a.errBound := mul_nonneg hBps iha
      linarith
  | iteNonneg _ t el _ iht _ =>
      simp only [FormulaIR.errBound]
      exact le_max_of_le_left iht

/-- Asymmetric guard-margin condition ensuring `0 ≤ c.evalCents e ↔ 0 ≤ c.evalQ e.toQ`.
Crucially, when `c.errBound = 0`, this holds **unconditionally for every input `e`**! -/
def branchSafe (c : FormulaIR) (e : EnvQ) : Prop :=
  if 0 ≤ c.evalQ e then c.errBound ≤ c.evalQ e else c.errBound < -c.evalQ e

/-- Path-sensitive nested guard-safety predicate (incorporating GPT's nested-guard refinement). -/
def FormulaIR.guardSafe (e : EnvQ) : FormulaIR → Prop
  | .litDollars _ | .litCents _ | .statIndexDollar _ _ | .var _ => True
  | .add a b | .sub a b | .excess a b | .min2 a b | .max2 a b =>
      a.guardSafe e ∧ b.guardSafe e
  | .mulBps _ a => a.guardSafe e
  | .iteNonneg c t el =>
      c.guardSafe e ∧ branchSafe c e ∧ (if 0 ≤ c.evalQ e then t.guardSafe e else el.guardSafe e)

/-- Syntactic check that no guard in `f` tests a rounded sub-expression (all guards have
`c.errBound = 0` and contain no nested rounded guards). Holds for almost all statutory formulas! -/
def FormulaIR.hasOnlyExactGuards : FormulaIR → Bool
  | .litDollars _ | .litCents _ | .statIndexDollar _ _ | .var _ => true
  | .add a b | .sub a b | .excess a b | .min2 a b | .max2 a b =>
      a.hasOnlyExactGuards && b.hasOnlyExactGuards
  | .mulBps _ a => a.hasOnlyExactGuards
  | .iteNonneg c t el =>
      (c.errBound == 0) && c.hasOnlyExactGuards && t.hasOnlyExactGuards && el.hasOnlyExactGuards

/-- **Theorem (`guardSafe_of_hasOnlyExactGuards`)**:
Whenever every guard predicate in `f` tests unrounded quantities (`c.errBound = 0`, e.g. testing
working income against `$3,000` or `$1,150`), `f.guardSafe e` holds **for all inputs `e` with
zero guard-band exclusions**! -/
theorem FormulaIR.guardSafe_of_hasOnlyExactGuards (f : FormulaIR) (e : EnvQ)
    (hExact : f.hasOnlyExactGuards = true) : f.guardSafe e := by
  induction f with
  | litDollars _ | litCents _ | statIndexDollar _ _ | var _ => trivial
  | add a b iha ihb | sub a b iha ihb | excess a b iha ihb
  | min2 a b iha ihb | max2 a b iha ihb =>
      simp only [FormulaIR.hasOnlyExactGuards, Bool.and_eq_true] at hExact
      exact ⟨iha hExact.1, ihb hExact.2⟩
  | mulBps _ a iha =>
      simp only [FormulaIR.hasOnlyExactGuards] at hExact
      exact iha hExact
  | iteNonneg c t el ihc iht ihel =>
      simp only [FormulaIR.hasOnlyExactGuards, Bool.and_eq_true, beq_iff_eq] at hExact
      obtain ⟨⟨⟨hErr0, hcEx⟩, htEx⟩, helEx⟩ := hExact
      refine ⟨ihc hcEx, ?_, ?_⟩
      · unfold branchSafe
        split_ifs with hNonneg
        · linarith
        · linarith
      · split_ifs
        · exact iht htEx
        · exact ihel helEx

/-- Helper lemma: half-up basis-point rounding on cents introduces at most `1/2` cent (`1/200`
dollars) of error relative to exact rational rate multiplication. -/
theorem roundHalfUpBps_error_le (bps : ℕ) (c : ℤ) :
    |((roundHalfUpBps bps c : ℚ) / 100) - ((bps : ℚ) / 10000) * ((c : ℚ) / 100)| ≤
      (1 : ℚ) / 200 := by
  unfold roundHalfUpBps
  set n : ℤ := (bps : ℤ) * c + 5000
  have hDivMod : 10000 * (n / 10000) + n % 10000 = n := Int.mul_ediv_add_emod n 10000
  have hRemNonneg : 0 ≤ n % 10000 := Int.emod_nonneg n (by decide)
  have hRemLt : n % 10000 < 10000 := Int.emod_lt_of_pos n (by decide)
  have hDivModQ : (10000 : ℚ) * ((n / 10000 : ℤ) : ℚ) + ((n % 10000 : ℤ) : ℚ) = (n : ℚ) := by
    exact_mod_cast hDivMod
  have hRemNonnegQ : (0 : ℚ) ≤ ((n % 10000 : ℤ) : ℚ) := by exact_mod_cast hRemNonneg
  have hRemLeQ : ((n % 10000 : ℤ) : ℚ) ≤ 10000 := by
    have hLe : n % 10000 ≤ 10000 := le_of_lt hRemLt
    exact_mod_cast hLe
  have hNDefQ : (n : ℚ) = (bps : ℚ) * (c : ℚ) + 5000 := by
    simp [n]
  rw [abs_le]
  constructor <;> linarith

/-- Helper lemma: `max` is Lipschitz-1 in each argument. -/
theorem abs_max_sub_max_le_add (a₁ b₁ a₂ b₂ : ℚ) :
    |max a₁ b₁ - max a₂ b₂| ≤ |a₁ - a₂| + |b₁ - b₂| := by
  have ha := le_abs_self (a₁ - a₂)
  have hna := neg_le_abs (a₁ - a₂)
  have hb := le_abs_self (b₁ - b₂)
  have hnb := neg_le_abs (b₁ - b₂)
  have hAbsA := abs_nonneg (a₁ - a₂)
  have hAbsB := abs_nonneg (b₁ - b₂)
  rcases le_total a₁ b₁ with h1 | h1 <;> rcases le_total a₂ b₂ with h2 | h2
  · rw [max_eq_right h1, max_eq_right h2, abs_le]; constructor <;> linarith
  · rw [max_eq_right h1, max_eq_left h2, abs_le]; constructor <;> linarith
  · rw [max_eq_left h1, max_eq_right h2, abs_le]; constructor <;> linarith
  · rw [max_eq_left h1, max_eq_left h2, abs_le]; constructor <;> linarith

/-- Helper lemma: `min` is Lipschitz-1 in each argument. -/
theorem abs_min_sub_min_le_add (a₁ b₁ a₂ b₂ : ℚ) :
    |min a₁ b₁ - min a₂ b₂| ≤ |a₁ - a₂| + |b₁ - b₂| := by
  have ha := le_abs_self (a₁ - a₂)
  have hna := neg_le_abs (a₁ - a₂)
  have hb := le_abs_self (b₁ - b₂)
  have hnb := neg_le_abs (b₁ - b₂)
  have hAbsA := abs_nonneg (a₁ - a₂)
  have hAbsB := abs_nonneg (b₁ - b₂)
  rcases le_total a₁ b₁ with h1 | h1 <;> rcases le_total a₂ b₂ with h2 | h2
  · rw [min_eq_left h1, min_eq_left h2, abs_le]; constructor <;> linarith
  · rw [min_eq_left h1, min_eq_right h2, abs_le]; constructor <;> linarith
  · rw [min_eq_right h1, min_eq_left h2, abs_le]; constructor <;> linarith
  · rw [min_eq_right h1, min_eq_right h2, abs_le]; constructor <;> linarith

/-- Helper lemma: scaling cents by `1/100` commutes with `max` and `min`. -/
theorem cast_max_div_100 (x y : ℤ) :
    ((max x y : ℤ) : ℚ) / 100 = max ((x : ℚ) / 100) ((y : ℚ) / 100) := by
  rcases le_total x y with h | h
  · have hQ : (x : ℚ) / 100 ≤ (y : ℚ) / 100 := by
      have hx : (x : ℚ) ≤ (y : ℚ) := by exact_mod_cast h
      linarith
    rw [max_eq_right h, max_eq_right hQ]
  · have hQ : (y : ℚ) / 100 ≤ (x : ℚ) / 100 := by
      have hy : (y : ℚ) ≤ (x : ℚ) := by exact_mod_cast h
      linarith
    rw [max_eq_left h, max_eq_left hQ]

theorem cast_min_div_100 (x y : ℤ) :
    ((min x y : ℤ) : ℚ) / 100 = min ((x : ℚ) / 100) ((y : ℚ) / 100) := by
  rcases le_total x y with h | h
  · have hQ : (x : ℚ) / 100 ≤ (y : ℚ) / 100 := by
      have hx : (x : ℚ) ≤ (y : ℚ) := by exact_mod_cast h
      linarith
    rw [min_eq_left h, min_eq_left hQ]
  · have hQ : (y : ℚ) / 100 ≤ (x : ℚ) / 100 := by
      have hy : (y : ℚ) ≤ (x : ℚ) := by exact_mod_cast h
      linarith
    rw [min_eq_right h, min_eq_right hQ]

/-- **Master Refinement Metatheorem (`evalCents_close`)**:
For *every* `FormulaIR` expression `f` and integer-cent environment `e`, if `f.guardSafe e.toQ`
holds, the worksheet cent evaluation `(f.evalCents e : ℚ) / 100` stays within `f.errBound` dollars
of the exact rational statutory semantics `f.evalQ e.toQ`. -/
theorem FormulaIR.evalCents_close (f : FormulaIR) (e : EnvCents)
    (hSafe : f.guardSafe e.toQ) :
    |((f.evalCents e : ℚ) / 100) - f.evalQ e.toQ| ≤ f.errBound := by
  induction f with
  | litDollars d =>
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      have hEq : ((100 * d : ℤ) : ℚ) / 100 - (d : ℚ) = 0 := by push_cast; ring
      rw [hEq, abs_zero]
  | litCents c =>
      simp [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
  | statIndexDollar b m =>
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      have hEq : ((100 * statIndexWholeDollars b m : ℤ) : ℚ) / 100 -
          (statIndexWholeDollars b m : ℚ) = 0 := by push_cast; ring
      rw [hEq, abs_zero]
  | var name =>
      simp [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound, EnvCents.toQ]
  | add a b iha ihb =>
      obtain ⟨hSa, hSb⟩ := hSafe
      have ha := iha hSa
      have hb := ihb hSb
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      have hSplit :
          (((a.evalCents e + b.evalCents e : ℤ) : ℚ) / 100) - (a.evalQ e.toQ + b.evalQ e.toQ) =
          (((a.evalCents e : ℚ) / 100) - a.evalQ e.toQ) +
          (((b.evalCents e : ℚ) / 100) - b.evalQ e.toQ) := by push_cast; ring
      rw [hSplit]
      exact le_trans (abs_add_le _ _) (add_le_add ha hb)
  | sub a b iha ihb =>
      obtain ⟨hSa, hSb⟩ := hSafe
      have ha := iha hSa
      have hb := ihb hSb
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      have hSplit :
          (((a.evalCents e - b.evalCents e : ℤ) : ℚ) / 100) - (a.evalQ e.toQ - b.evalQ e.toQ) =
          (((a.evalCents e : ℚ) / 100) - a.evalQ e.toQ) -
          (((b.evalCents e : ℚ) / 100) - b.evalQ e.toQ) := by push_cast; ring
      rw [hSplit]
      exact le_trans (abs_sub _ _) (add_le_add ha hb)
  | excess a b iha ihb =>
      obtain ⟨hSa, hSb⟩ := hSafe
      have ha := iha hSa
      have hb := ihb hSb
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      rw [cast_max_div_100]
      have hZero : ((0 : ℤ) : ℚ) / 100 = 0 := by norm_num
      rw [hZero]
      have hSub :
          |(((a.evalCents e - b.evalCents e : ℤ) : ℚ) / 100) - (a.evalQ e.toQ - b.evalQ e.toQ)| ≤
          a.errBound + b.errBound := by
        have hSplit :
            (((a.evalCents e - b.evalCents e : ℤ) : ℚ) / 100) - (a.evalQ e.toQ - b.evalQ e.toQ) =
            (((a.evalCents e : ℚ) / 100) - a.evalQ e.toQ) -
            (((b.evalCents e : ℚ) / 100) - b.evalQ e.toQ) := by push_cast; ring
        rw [hSplit]
        exact le_trans (abs_sub _ _) (add_le_add ha hb)
      have hMax := abs_max_sub_max_le_add 0 (((a.evalCents e - b.evalCents e : ℤ) : ℚ) / 100)
        0 (a.evalQ e.toQ - b.evalQ e.toQ)
      simp only [sub_self, abs_zero, zero_add] at hMax
      exact le_trans hMax hSub
  | min2 a b iha ihb =>
      obtain ⟨hSa, hSb⟩ := hSafe
      have ha := iha hSa
      have hb := ihb hSb
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      rw [cast_min_div_100]
      exact le_trans (abs_min_sub_min_le_add _ _ _ _) (add_le_add ha hb)
  | max2 a b iha ihb =>
      obtain ⟨hSa, hSb⟩ := hSafe
      have ha := iha hSa
      have hb := ihb hSb
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      rw [cast_max_div_100]
      exact le_trans (abs_max_sub_max_le_add _ _ _ _) (add_le_add ha hb)
  | mulBps bps a iha =>
      have ha := iha hSafe
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      have hRound := roundHalfUpBps_error_le bps (a.evalCents e)
      have hBpsNonneg : (0 : ℚ) ≤ (bps : ℚ) / 10000 :=
        div_nonneg (Nat.cast_nonneg bps) (by norm_num)
      have hScale :
          |((bps : ℚ) / 10000) * ((a.evalCents e : ℚ) / 100) -
            ((bps : ℚ) / 10000) * a.evalQ e.toQ| ≤ ((bps : ℚ) / 10000) * a.errBound := by
        rw [← mul_sub, abs_mul, abs_of_nonneg hBpsNonneg]
        exact mul_le_mul_of_nonneg_left ha hBpsNonneg
      have hTri :
          |((roundHalfUpBps bps (a.evalCents e) : ℚ) / 100) - ((bps : ℚ) / 10000) * a.evalQ e.toQ| ≤
          |((roundHalfUpBps bps (a.evalCents e) : ℚ) / 100) -
            ((bps : ℚ) / 10000) * ((a.evalCents e : ℚ) / 100)| +
          |((bps : ℚ) / 10000) * ((a.evalCents e : ℚ) / 100) -
            ((bps : ℚ) / 10000) * a.evalQ e.toQ| := by
        have hDecomp :
            ((roundHalfUpBps bps (a.evalCents e) : ℚ) / 100) - ((bps : ℚ) / 10000) * a.evalQ e.toQ =
            (((roundHalfUpBps bps (a.evalCents e) : ℚ) / 100) -
              ((bps : ℚ) / 10000) * ((a.evalCents e : ℚ) / 100)) +
            (((bps : ℚ) / 10000) * ((a.evalCents e : ℚ) / 100) -
              ((bps : ℚ) / 10000) * a.evalQ e.toQ) := by ring
        rw [hDecomp]
        exact abs_add_le _ _
      linarith
  | iteNonneg c t el ihc iht ihel =>
      obtain ⟨hSc, hBr, hBranchSafe⟩ := hSafe
      have hc := ihc hSc
      rw [abs_le] at hc
      unfold branchSafe at hBr
      simp only [FormulaIR.evalCents, FormulaIR.evalQ, FormulaIR.errBound]
      by_cases hQ : 0 ≤ c.evalQ e.toQ
      · simp only [hQ, ↓reduceIte] at hBr hBranchSafe ⊢
        have hCentsQ : (0 : ℚ) ≤ (c.evalCents e : ℚ) / 100 := by linarith [hc.1]
        have hCents : 0 ≤ c.evalCents e := by
          have h100 : (0 : ℚ) ≤ (c.evalCents e : ℚ) := by linarith
          exact_mod_cast h100
        simp only [hCents, ↓reduceIte]
        exact le_trans (iht hBranchSafe) (le_max_left _ _)
      · simp only [hQ, ↓reduceIte] at hBr hBranchSafe ⊢
        have hCentsQ : (c.evalCents e : ℚ) / 100 < 0 := by linarith [hc.2]
        have hNotCents : ¬ (0 ≤ c.evalCents e) := by
          intro hGe
          have hGeQ : (0 : ℚ) ≤ (c.evalCents e : ℚ) := by exact_mod_cast hGe
          linarith
        simp only [hNotCents, ↓reduceIte]
        exact le_trans (ihel hBranchSafe) (le_max_right _ _)

/-- **Corollary (`evalCents_exact_of_zero_errBound`)**:
Any `FormulaIR` expression containing no intermediate `mulBps` rate-rounding nodes (`errBound = 0`,
e.g. `ITA s. 3(a)–(f)` and `s. 111(8)` additions, subtractions, `excess`, `min2`, `max2`, and
`statIndexDollar` thresholds) agrees **to the exact cent (`0` drift)** between `ℚ` and `ℤ`! -/
theorem FormulaIR.evalCents_exact_of_zero_errBound (f : FormulaIR) (e : EnvCents)
    (hExactGuards : f.hasOnlyExactGuards = true) (hErr0 : f.errBound = 0) :
    (f.evalCents e : ℚ) / 100 = f.evalQ e.toQ := by
  have hClose := f.evalCents_close e (f.guardSafe_of_hasOnlyExactGuards e.toQ hExactGuards)
  rw [hErr0] at hClose
  have hAbs0 : |((f.evalCents e : ℚ) / 100) - f.evalQ e.toQ| = 0 :=
    le_antisymm hClose (abs_nonneg _)
  exact sub_eq_zero.mp (abs_eq_zero.mp hAbs0)

end CanTax.IR

end
