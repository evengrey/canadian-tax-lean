/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public meta import Lean.Elab.Term

/-!
# Logic hash of a declaration (`logic_hash% decl`)

`DefeasibleSpec.specHash` sees only a rule's id, its clause hashes and the priority edges: the
rule's `cond` and `val` are functions, which a runtime hash cannot look into. A review sign-off
bound to `specHash` alone therefore survived any edit to what a rule actually tests or returns.

`logic_hash% decl` closes that gap at elaboration time. It walks the elaborated definition of
`decl` and, transitively, every constant it uses that is declared in a `CanTax` module (or in the
current file), and mixes together each constant's name, the structural hash of its type and, for
definitions, of its body. Inductive types contribute their constructors. Theorems contribute their
statement only: a new proof of the same statement does not change the logic. Constants from Lean
core, Batteries and Mathlib are hashed by name only.

So any edit to a rule's condition or value, to a helper it calls, to the fact structure it reads,
or to the summary text, yields a different hash. The hash is the structural `Expr.hash` of the
elaborated terms, so a Lean toolchain upgrade may also change it; that errs on the safe side (a
review is invalidated, never kept).

A `CanTax` constant whose body is not visible here (not exposed by its module) is refused with an
error rather than silently hashed by name, since an edit to it could not be seen.
-/

public section

namespace CanTax.Elab

open Lean Elab Term Meta

/-- Whether `n` belongs to this project: declared in the current file or in a `CanTax` module. -/
meta def isProjectConst (env : Environment) (n : Name) : Bool :=
  match env.getModuleIdxFor? n with
  | none => true
  | some idx =>
      match env.header.moduleNames[idx.toNat]? with
      | some m => (`CanTax).isPrefixOf m
      | none => false

/-- Mix the hashes of `root` and of every project constant it reaches, in a fixed order. -/
meta partial def logicHashOf (root : Name) : MetaM UInt64 := do
  let env ← getEnv
  let rec visit (todo : List Name) (seen : NameSet) (acc : Array (Name × UInt64)) :
      MetaM (Array (Name × UInt64)) := do
    match todo with
    | [] => return acc
    | n :: rest =>
      if seen.contains n then visit rest seen acc else
      let seen := seen.insert n
      if !isProjectConst env n then
        visit rest seen (acc.push (n, hash n))
      else
        let some ci := env.find? n
          | throwError "logic_hash%: unknown constant {n}"
        let tyH := ci.type.hash
        let (h, deps) ← match ci with
          | .defnInfo d => pure (mixHash tyH d.value.hash, d.type.getUsedConstants ++ d.value.getUsedConstants)
          | .opaqueInfo d => pure (mixHash tyH d.value.hash, d.type.getUsedConstants ++ d.value.getUsedConstants)
          | .thmInfo d => pure (tyH, d.type.getUsedConstants)
          | .inductInfo d =>
              pure (mixHash tyH (hash d.ctors), d.type.getUsedConstants ++ d.ctors.toArray)
          | .ctorInfo d => pure (tyH, d.type.getUsedConstants.push d.induct)
          | .recInfo d => pure (tyH, d.type.getUsedConstants)
          | .quotInfo _ => pure (tyH, #[])
          | .axiomInfo _ =>
              throwError "logic_hash%: the body of {n} is not visible here (axiom or \
                not exposed by its module), so an edit to it could not be detected"
        visit (deps.toList ++ rest) seen (acc.push (n, h))
  let entries ← visit [root] {} #[]
  let sorted := entries.qsort (fun a b => a.1.toString < b.1.toString)
  return sorted.foldl (fun acc (n, h) => mixHash acc (mixHash (hash n) h)) 7

/-- `logic_hash% decl`: a `UInt64` literal fingerprinting the logic of `decl` and of every project
declaration it depends on (see the module docstring). -/
syntax (name := logicHashStx) "logic_hash% " ident : term

@[term_elab logicHashStx]
meta def elabLogicHash : TermElab := fun stx _ => do
  match stx with
  | `(logic_hash% $id:ident) =>
      let n ← realizeGlobalConstNoOverloadWithInfo id
      let h ← logicHashOf n
      return toExpr h
  | _ => throwUnsupportedSyntax

end CanTax.Elab

end
