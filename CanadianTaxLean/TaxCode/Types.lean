/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

/-!
# Statutory AST & Section Specification Types (`CanadianTaxLean.TaxCode`)

Defines the typed representation for every section of the consolidated Federal *Income Tax Act*
(`R.S.C., 1985, c. 1 (5th Supp.)`, all 767 sections).
-/

@[expose] public section

namespace CanadianTax.TaxCode

/-- Lifecycle status of a consolidated section in the Federal *Income Tax Act*. -/
inductive ProvisionStatus where
  /-- Currently in force in the consolidated statute. -/
  | active
  /-- Expressly marked `[Repealed, ...]` in the consolidated statute. -/
  | repealed
  deriving Repr, DecidableEq

/-- Typed statutory specification for a section of the Federal *Income Tax Act*. -/
structure ITASectionSpec where
  /-- 1-based ordinal index in the consolidated *Income Tax Act* (`1..767`). -/
  ordinal : Nat
  /-- Official section number string (e.g. `"2"`, `"3"`, `"117"`, `"245"`). -/
  sectionNum : String
  /-- Active vs. repealed status. -/
  status : ProvisionStatus
  /-- Total character count in `db/canlaw.duckdb`. -/
  charLength : Nat
  /-- Number of parsed top-level subsections. -/
  subsectionCount : Nat
  /-- Total bolded statutory terms (`**term** means ...`) defined in this section. -/
  definedTermCount : Nat
  /-- Up to 6 representative defined terms introduced in this section. -/
  sampleDefinedTerms : List String
  /-- Number of explicit `determined by the formula` algebraic blocks. -/
  algebraicFormulaCount : Nat
  /-- Whether this section invokes `"Notwithstanding any other provision of this Act"`. -/
  claimsSupremeNotwithstanding : Bool
  /-- Normalized outgoing internal ITA section cross-references. -/
  crossReferences : List String
  /-- Number of Tax Court of Canada decisions (out of 8,149) citing this section. -/
  tccLitigationCases : Nat
  /-- Number of legislative drafting faults detected in this section by `contradiction_detector.py`. -/
  draftingFaultCount : Nat
  /-- Verbatim opening statutory text / repeal note from `db/canlaw.duckdb`. -/
  openingExcerpt : String
  deriving Repr, DecidableEq

end CanadianTax.TaxCode

end
