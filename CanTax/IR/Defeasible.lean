/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Core.Types

/-!
# `CanTax` Layer L2: Transitive Partial-Order Default Calculus (`Defeasible`)

Embeds Catala-style prioritized default logic directly inside Lean 4 per statutory variable,
incorporating all soundness checks from the Gemini–Claude–GPT architectural reviews:
- **Transitive Override Reachability (`reaches`)**: Drafters specify only direct statutory Hasse
  override edges (`r3 ≻ r2 ≻ r1 ≻ r0`); transitive defeat is computed mechanically.
- **Cycle & Antichain Conflict Soundness**
  (`active_cycle_yields_conflict`, `antichain_yields_conflict`):
  If one or more rules fire and *every* active rule is defeated (a priority cycle `A ≻ B ≻ A`),
  or if `≥ 2` undefeated active rules survive (an incomparable antichain), evaluation returns
  `.conflict`—never `.empty` and never silent list-order tie-breaking.
- **Decidable Graph Well-Formedness (`DefeasibleSpec.wellFormed`)**: Verifies unique non-empty
  rule IDs, valid edge endpoints, and global priority acyclicity.
- **Structural Spec Digest (`DefeasibleSpec.specHash`)**: Computes a deterministic 64-bit hash
  over rule ids, clause digests, and priority edges. It cannot see a rule's `cond` or `val`
  (functions), so on its own it does not detect an edit to what a rule tests or returns.
  Bind reviews to `DefeasibleSpec.reviewHash spec (logic_hash% decl)` instead, which mixes in the
  elaboration-time logic hash of the defining declaration (`CanTax.Elab.LogicHash`).
-/

@[expose] public section

namespace CanTax.IR

open CanTax.Core

/-- Explicit legal justification required on every priority override edge. -/
inductive PriorityJustification where
  | notwithstanding (source : ClauseRef)
  | subjectTo (source : ClauseRef)
  | lexSpecialis (authority : Authority)
  | lexPosterior (authority : Authority)
  | administrativeOverlay (divergence : DeclaredDivergence)
  deriving Repr, DecidableEq

/-- Single defeasible statutory rule contributing to a target variable. -/
structure Rule (σ α : Type) where
  id : String
  clause : ClauseRef
  summary : String
  onlyInAdminMode : Bool := false
  cond : σ → Bool
  val : σ → α

/-- Directed override edge `higher ≻ lower` (`higher` defeats `lower` when both apply). -/
structure PriorityEdge where
  higher : String
  lower : String
  justification : PriorityJustification
  onlyInAdminMode : Bool := false
  deriving Repr, DecidableEq

/-- Result of evaluating a variable's defeasible rule graph under strict partial-order semantics. -/
inductive EvalOutcome (α : Type) where
  /-- Zero rules fired (distinct from `0`; `"if any"` requires an explicit default-zero rule). -/
  | empty
  /-- Exactly one undefeated maximal active rule prevailed. -/
  | ok (value : α) (winningRule : String) (defeatedRules : List String)
  /-- Active priority cycle (`maxRules = []`, `active ≠ []`) or incomparable antichain (`≥ 2`). -/
  | conflict (conflictingRules : List String)
  deriving Repr, DecidableEq

/-- Predicate checking whether an `EvalOutcome` produced a unique conflict-free value. -/
def EvalOutcome.isUniqueOk {α : Type} : EvalOutcome α → Bool
  | .ok _ _ _ => true
  | _ => false

/-- Complete defeasible rule specification for one statutory variable `varId`. -/
structure DefeasibleSpec (σ α : Type) where
  varId : String
  primaryClause : ClauseRef
  fidelity : Fidelity
  rules : List (Rule σ α)
  edges : List PriorityEdge

/-- Structural 64-bit digest over a `DefeasibleSpec`'s rule ids, clause hashes, and priority edges.
It does not cover the rules' `cond` / `val` functions: use `reviewHash` to bind a review. -/
def DefeasibleSpec.specHash {σ α : Type} (spec : DefeasibleSpec σ α) : UInt64 :=
  let hRules := spec.rules.foldl (fun acc r =>
    mixHash acc (mixHash (hash r.id) (mixHash r.clause.hashEn r.clause.hashFr))) (hash spec.varId)
  spec.edges.foldl (fun acc e =>
    mixHash acc (mixHash (hash e.higher) (hash e.lower))) hRules

/-- The hash a review certificate binds for a `DefeasibleSpec`: `specHash` mixed with
`logicHash`, which must be `logic_hash% decl` for the declaration that defines `spec`. Unlike
`specHash` alone, this changes whenever a rule's condition or value, a helper it calls, or the fact
structure it reads is edited. -/
def DefeasibleSpec.reviewHash {σ α : Type} (spec : DefeasibleSpec σ α) (logicHash : UInt64) :
    UInt64 :=
  mixHash spec.specHash logicHash

/-- Bounded transitive reachability `u ≻⁺ v` along `edges` in at most `fuel` steps. -/
def reaches (edges : List PriorityEdge) : Nat → String → String → Bool
  | 0, _, _ => false
  | fuel + 1, u, v =>
      edges.any (fun e =>
        (e.higher == u) && ((e.lower == v) || reaches edges fuel e.lower v))

/-- Decidable duplicate-free check on a list of rule IDs. -/
def nodupIds : List String → Bool
  | [] => true
  | x :: xs => (!xs.contains x) && nodupIds xs

/-- Decidable graph well-formedness check: unique non-empty rule IDs, valid edge endpoints,
and global priority acyclicity (`¬ (r ≻⁺ r)` for every rule `r`). -/
def DefeasibleSpec.wellFormed {σ α : Type} (spec : DefeasibleSpec σ α) : Bool :=
  let ids := spec.rules.map (·.id)
  let nonEmptyIds := ids.all (fun s => !s.isEmpty)
  let validEndpoints := spec.edges.all (fun e => ids.contains e.higher && ids.contains e.lower)
  let acyclic := spec.rules.all (fun r => !reaches spec.edges spec.rules.length r.id r.id)
  !ids.isEmpty && nonEmptyIds && nodupIds ids && validEndpoints && acyclic

/-- Whether a rule is eligible for consideration under `mode`. -/
def Rule.enabledInMode {σ α : Type} (mode : RegimeMode) (r : Rule σ α) : Bool :=
  match mode with
  | .enactedStatute => !r.onlyInAdminMode
  | .craAdministered => true

/-- Whether a priority edge is active under `mode`. -/
def PriorityEdge.enabledInMode (mode : RegimeMode) (e : PriorityEdge) : Bool :=
  match mode with
  | .enactedStatute => !e.onlyInAdminMode
  | .craAdministered => true

/-- Active rules firing on state `s` under `mode`. -/
def DefeasibleSpec.activeRules {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) : List (Rule σ α) :=
  spec.rules.filter (fun r => r.enabledInMode mode && r.cond s)

/-- Active priority edges under `mode`. -/
def DefeasibleSpec.activeEdges {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) : List PriorityEdge :=
  spec.edges.filter (PriorityEdge.enabledInMode mode)

/-- Whether rule `r` is transitively defeated (`r' ≻⁺ r`) by another active rule `r'`. -/
def isDefeatedBy {σ α : Type} (active : List (Rule σ α)) (edges : List PriorityEdge)
    (r : Rule σ α) : Bool :=
  let fuel := active.length + edges.length
  active.any (fun r' => (r'.id != r.id) && reaches edges fuel r'.id r.id)

/-- Undefeated maximal active rules on state `s` under `mode`. -/
def DefeasibleSpec.maximalRules {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) : List (Rule σ α) :=
  let act := spec.activeRules mode s
  let edg := spec.activeEdges mode
  act.filter (fun r => !isDefeatedBy act edg r)

/-- Evaluate a `DefeasibleSpec` using cycle-safe, antichain-safe partial-order semantics:
- `act = []` -> `.empty`
- `act ≠ []` and `maxRules = []` (active priority cycle!) -> `.conflict`
- `maxRules = [winner]` -> `.ok`
- `maxRules.length ≥ 2` (incomparable antichain!) -> `.conflict` -/
def DefeasibleSpec.eval {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) : EvalOutcome α :=
  let act := spec.activeRules mode s
  match act with
  | [] => .empty
  | a₀ :: aRest =>
      let maxRules := spec.maximalRules mode s
      match maxRules with
      | [] => .conflict ((a₀ :: aRest).map (·.id))
      | [winner] =>
          let defeated := (act.filter (fun r => r.id != winner.id)).map (·.id)
          .ok (winner.val s) winner.id defeated
      | r₁ :: r₂ :: rest =>
          .conflict ((r₁ :: r₂ :: rest).map (·.id))

/-- **Layer L3 Junk-Value Total Projection (`extractTotal`)**:
Projects a `DefeasibleSpec` into a plain total function `σ → α` (returning `Inhabited.default`
on `.empty` or `.conflict`) so downstream Mathlib theorems never carry monads or subtypes. -/
def DefeasibleSpec.extractTotal {σ α : Type} [Inhabited α] (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) : α :=
  match spec.eval mode s with
  | .ok v _ _ => v
  | .empty => default
  | .conflict _ => default

/-- **Theorem (`extractTotal_eq_of_ok`)**:
Whenever `spec.eval mode s` resolves to `.ok v win defs`, `spec.extractTotal mode s = v`. -/
theorem extractTotal_eq_of_ok {σ α : Type} [Inhabited α] (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) (v : α) (win : String) (defs : List String)
    (hOk : spec.eval mode s = .ok v win defs) :
    spec.extractTotal mode s = v := by
  unfold DefeasibleSpec.extractTotal
  rw [hOk]

/-- **Theorem (`active_cycle_yields_conflict` — Priority Cycle Soundness)**:
If at least one rule fires (`activeRules = a₀ :: aRest`) yet every active rule is defeated in a
priority cycle (`maximalRules = []`), `spec.eval` returns `.conflict`, NEVER `.empty`! -/
theorem active_cycle_yields_conflict {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) (a₀ : Rule σ α) (aRest : List (Rule σ α))
    (hAct : spec.activeRules mode s = a₀ :: aRest)
    (hMaxEmpty : spec.maximalRules mode s = []) :
    spec.eval mode s = .conflict ((a₀ :: aRest).map (·.id)) := by
  unfold DefeasibleSpec.eval
  simp [hAct, hMaxEmpty]

/-- **Theorem (`antichain_yields_conflict` — No Silent Tie-Breaking)**:
If two or more undefeated active rules survive (`maximalRules = r₁ :: r₂ :: rest`), `spec.eval`
returns `.conflict`, never silently choosing by list position. -/
theorem antichain_yields_conflict {σ α : Type} (spec : DefeasibleSpec σ α)
    (mode : RegimeMode) (s : σ) (a₀ : Rule σ α) (aRest : List (Rule σ α))
    (r₁ r₂ : Rule σ α) (rest : List (Rule σ α))
    (hAct : spec.activeRules mode s = a₀ :: aRest)
    (hMax : spec.maximalRules mode s = r₁ :: r₂ :: rest) :
    spec.eval mode s = .conflict ((r₁ :: r₂ :: rest).map (·.id)) := by
  unfold DefeasibleSpec.eval
  simp [hAct, hMax]

/-- **Theorem (`enactedStatute_immune_to_admin_rule` — Statutory Purity Invariant)**:
Appending a CRA administrative rule (`onlyInAdminMode = true`) has zero effect on `activeRules`
in `.enactedStatute` mode. -/
theorem enactedStatute_immune_to_admin_rule {σ α : Type} (spec : DefeasibleSpec σ α)
    (adminRule : Rule σ α) (hAdmin : adminRule.onlyInAdminMode = true) (s : σ) :
    ({ spec with rules := spec.rules ++ [adminRule] } : DefeasibleSpec σ α).activeRules
      .enactedStatute s = spec.activeRules .enactedStatute s := by
  simp [DefeasibleSpec.activeRules, List.filter_append, Rule.enabledInMode, hAdmin]

end CanTax.IR

end
