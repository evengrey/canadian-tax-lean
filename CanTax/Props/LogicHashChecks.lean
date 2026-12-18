/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Core.Types
public import CanTax.IR.Defeasible
public import CanTax.Elab.LogicHash
public import CanTax.Generated.LimsAnchors
-- `#guard` evaluates at elaboration time, so it needs the evaluated code as `meta` imports.
public meta import CanTax.Core.Types
public meta import CanTax.IR.Defeasible
public meta import CanTax.Generated.LimsAnchors

/-!
# Review binding sees rule logic (`reviewHash`)

Two specs that differ only in one rule's condition (the age test of s. 122.7(1) "eligible
individual", 19 against 18). Their `specHash` is the same, which is why a review bound to
`specHash` alone survived such an edit. Their `reviewHash` differs, so a review signed on one is
downgraded on the other.
-/

-- The concrete hash checks are `#guard`s by design (see above), not stray debug commands.
set_option linter.hashCommand false

@[expose] public section

namespace CanTax.Props.LogicHashChecks

open CanTax.Core CanTax.IR CanTax.Generated

/-- The reviewed version: an adult is 19 or older. -/
def specAge19 : DefeasibleSpec Nat Bool :=
  { varId := "test.age_adult"
    primaryClause := ita_s122_7_1
    fidelity := .reviewed
    rules := [
      { id := "r0", clause := ita_s122_7_1, summary := "default"
        cond := fun _ => true, val := fun _ => false },
      { id := "r1", clause := ita_s122_7_1, summary := "adult"
        cond := fun a => decide (19 ≤ a), val := fun _ => true } ]
    edges := [ { higher := "r1", lower := "r0"
                 justification := .lexSpecialis (.statute ita_s122_7_1) } ] }

/-- The same spec after an edit to the condition only (same ids, clauses, summaries and edges). -/
def specAge18 : DefeasibleSpec Nat Bool :=
  { varId := "test.age_adult"
    primaryClause := ita_s122_7_1
    fidelity := .reviewed
    rules := [
      { id := "r0", clause := ita_s122_7_1, summary := "default"
        cond := fun _ => true, val := fun _ => false },
      { id := "r1", clause := ita_s122_7_1, summary := "adult"
        cond := fun a => decide (18 ≤ a), val := fun _ => true } ]
    edges := [ { higher := "r1", lower := "r0"
                 justification := .lexSpecialis (.statute ita_s122_7_1) } ] }

/-- The edit changes behaviour (an 18-year-old is now an adult)... -/
theorem edit_changes_behaviour :
    specAge19.extractTotal .enactedStatute 18 = false ∧
    specAge18.extractTotal .enactedStatute 18 = true := by
  decide

-- ...but `specHash` cannot see it (checked by evaluation: `mixHash` does not reduce in proofs).
#guard specAge19.specHash == specAge18.specHash

def hash19 : UInt64 := specAge19.reviewHash (logic_hash% specAge19)
def hash18 : UInt64 := specAge18.reviewHash (logic_hash% specAge18)

-- `reviewHash` does see it.
#guard hash19 != hash18

/-- A review signed on the age-19 version. -/
def signedOn19 : ReviewCertificate :=
  { reviewer := "test", signedDate := "2026-12-18",
    boundHashEn := ita_s122_7_1.hashEn, boundHashFr := ita_s122_7_1.hashFr,
    boundExprHash := hash19 }

-- The review holds on the version it was signed on, and is downgraded on the edited one.
#guard effectiveFidelity .reviewed ita_s122_7_1 hash19 (some signedOn19) == .reviewed
#guard effectiveFidelity .reviewed ita_s122_7_1 hash18 (some signedOn19) == .diffTested

/-- **Theorem (`review_auto_downgrades_on_logic_edit`)**: whatever the clause, any change of the
bound logic hash downgrades a `.reviewed` certificate to `.diffTested`. With `reviewHash`, an
edit to a rule's logic is such a change (the `#guard`s above check it on a concrete edit). -/
theorem review_auto_downgrades_on_logic_edit
    (clause : ClauseRef) (current : UInt64) (cert : ReviewCertificate)
    (hEdited : cert.boundExprHash ≠ current) :
    effectiveFidelity .reviewed clause current (some cert) = .diffTested := by
  have h : (cert.boundExprHash == current) = false := beq_false_of_ne hEdited
  simp [effectiveFidelity, h]

end CanTax.Props.LogicHashChecks

end
