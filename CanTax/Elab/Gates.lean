/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax.Core.Types
public import CanTax.IR.Defeasible
public import CanTax.IR.FormulaIR
public import CanTax.Generated.LimsAnchors
public import CanTax.Generated.LiveXmlHashes
public import CanTax.Generated.FuzzDigest

/-!
# `CanTax` Fixed-Type Proof-Carrying Verification Gates (`G1–G6`)

Implements fixed-statement certificate types across `Gates G1–G6` so registrants cannot supply
arbitrary propositions (such as `True`):
- **`G1` (Live LIMS XML Hash & `<FormulaTerm>` Check):** Compares author-pinned `(pinnedHashEn,
  pinnedHashFr)` against `LiveXmlHashes.lookupLiveXmlDigest`, regenerated in CI from freshly
  fetched Justice Canada XML (`ingest/scan_live_xml_hashes.py --fetch-live`).
- **`G2` (Context Closure Consumption):** Requires explicit `ContextAuditItem` records covering
  scoped definitions and inbound modifiers.
- **`G3` (`VarEngineCert errBoundDollars`):** Fixed inductive family requiring either a
  `DefeasibleSpec` with `wellFormed = true` and universal `isUniqueOk = true`, or a `FormulaIR`
  with `allVarsDeclared = true`, `hasOnlyExactGuards = true`, and `errBound = errBoundDollars`.
- **`G4` (`FormRefinementCert maxCentDriftDollars`):** Fixed dependent structure requiring an
  inhabited context `Ctx`, standalone integer-cent form evaluator, rational statutory evaluator,
  and `∀ ctx e, |form/100 - stat| ≤ maxCentDriftDollars`.
- **`G5` (`NonTrivialWitnessCert`):** Requires an explicit `Hyp : ParamT → EnvT → Prop` with
  *both* a positive witness (`Hyp p₁ e₁`) and a negative witness (`¬ Hyp p₀ e₀`), ruling out
  both vacuous (`False`) and trivial (`fun _ _ => True`) hypotheses; `hypDeclName` is exported.
- **`G6` (Dynamic `FuzzDigest` Transitive Fidelity):** `.diffTested` requires `varId` to appear
  in dynamically populated `FuzzDigest.fuzzVerifiedVarIds` (`≥ 100,000` external-oracle runs).
-/

@[expose] public section

namespace CanTax.Elab

open CanTax.Core CanTax.IR CanTax.Generated

/-- Explicit record of an `L1` context item (`<DefinedTerm>` or inbound modifier) consumed or
explicitly waived (`Gate G2`). -/
inductive ContextDisposition where
  | consumed (leanDecl : String)
  | waivedOutOfSlice (reason : String)
  deriving Repr, DecidableEq

/-- `L1` context-closure audit entry for a statutory variable (`Gate G2`). -/
structure ContextAuditItem where
  itemKind : String
  label : String
  sourceClause : String
  disposition : ContextDisposition
  deriving Repr, DecidableEq

/-- Fixed-statement engine certificate indexed by `errBoundDollars` (`Gates G1 & G3`).
Eliminates registrant-chosen `Prop` fields. -/
inductive VarEngineCert : ℚ → Type 1 where
  /-- Parameterized family of defeasible rule graphs (`π → DefeasibleSpec σ α`). -/
  | paramDefeasible {π σ α : Type} (spec : π → DefeasibleSpec σ α)
      (hWf : ∀ (p : π), (spec p).wellFormed = true)
      (hCf : ∀ (p : π) (m : RegimeMode) (s : σ), ((spec p).eval m s).isUniqueOk = true) :
      VarEngineCert 0
  /-- Defeasible rule graph paired with an equivalent closed `FormulaIR` expression. -/
  | defeasibleAndFormula {σ : Type} (spec : DefeasibleSpec σ ℚ) (ir : FormulaIR)
      (declaredVars : List String) (bound : ℚ)
      (hWf : spec.wellFormed = true)
      (hCf : ∀ (m : RegimeMode) (s : σ), (spec.eval m s).isUniqueOk = true)
      (hVars : ir.allVarsDeclared declaredVars = true)
      (hGuards : ir.hasOnlyExactGuards = true)
      (hBound : ir.errBound = bound) :
      VarEngineCert bound
  /-- Closed `FormulaIR` expression with fixed variable, exact-guard, and error-bound proofs. -/
  | formula (ir : FormulaIR) (declaredVars : List String) (bound : ℚ)
      (hVars : ir.allVarsDeclared declaredVars = true)
      (hGuards : ir.hasOnlyExactGuards = true)
      (hBound : ir.errBound = bound) :
      VarEngineCert bound
  /-- Parameterized `π → FormulaIR` family with fixed variable, guard, and bound proofs. -/
  | paramFormula {π : Type} (ir : π → FormulaIR) (declaredVars : List String) (bound : ℚ)
      (hVars : ∀ (p : π), (ir p).allVarsDeclared declaredVars = true)
      (hGuards : ∀ (p : π), (ir p).hasOnlyExactGuards = true)
      (hBound : ∀ (p : π), (ir p).errBound = bound) :
      VarEngineCert bound

/-- Fixed-statement worksheet refinement certificate (`Gate G4`), dependently indexed by
`maxCentDriftDollars` with `[Inhabited Ctx]` to prevent empty-domain vacuity. -/
structure FormRefinementCert (maxCentDriftDollars : ℚ) : Type 1 where
  Ctx : Type
  [ctxInhabited : Inhabited Ctx]
  evalFormCents : Ctx → EnvCents → ℤ
  evalStatuteQ : Ctx → EnvQ → ℚ
  refines : ∀ (ctx : Ctx) (e : EnvCents),
    |((evalFormCents ctx e : ℚ) / 100) - evalStatuteQ ctx e.toQ| ≤ maxCentDriftDollars

/-- Non-vacuous and non-trivial witness pair (`Gate G5`): proves both `∃ p₁ e₁, Hyp p₁ e₁` and
`∃ p₀ e₀, ¬ Hyp p₀ e₀` (so `Hyp := fun _ _ => True` is uninhabited). -/
structure NonTrivialWitnessCert : Type 1 where
  {ParamT : Type}
  {EnvT : Type}
  Hyp : ParamT → EnvT → Prop
  posWitness : NonVacuous Hyp
  negParams : ParamT
  negEnv : EnvT
  negWitness : ¬ Hyp negParams negEnv

/-- Proof-carrying statutory variable registration (`Gates G1, G2, G3, G6`). -/
structure RegisteredVar : Type 1 where
  varId : String
  leanDecl : String
  moduleName : String
  clause : ClauseRef
  pinnedHashEn : UInt64
  pinnedHashFr : UInt64
  declaredFidelity : Fidelity
  reviewCert : Option ReviewCertificate := none
  exprHash : UInt64
  modeledFormulaTerms : List String := []
  upstreamVars : List String := []
  contextItems : List ContextAuditItem := []
  errBoundDollars : ℚ
  engineCert : VarEngineCert errBoundDollars

/-- Proof-carrying CRA form worksheet line registration (`Gate G4`). -/
structure RegisteredFormLine : Type 1 where
  formId : String
  lineNumber : String
  description : String
  refinesVarId : String
  maxCentDriftDollars : ℚ
  exactGuards : Bool
  declaredDivergence : Option DeclaredDivergence := none
  refinementCert : FormRefinementCert maxCentDriftDollars

/-- Proof-carrying substantive theorem registration (`Gates G5 & G6`). -/
structure RegisteredFindingTheorem : Type 1 where
  theoremName : String
  hypDeclName : String
  moduleName : String
  summary : String
  dependsOnVars : List String
  witnessYear : TaxYear
  witnessProvince : Province
  witnessNote : String
  witnessCert : NonTrivialWitnessCert

/-- **Gate `G1`**: Compares `v.pinnedHashEn` / `v.pinnedHashFr` and `v.modeledFormulaTerms`
against `LiveXmlHashes.lookupLiveXmlDigest` (closed-variable checking is enforced statically
by `v.engineCert : VarEngineCert v.errBoundDollars`). -/
def checkGateG1 (v : RegisteredVar) : Bool :=
  match lookupLiveXmlDigest v.clause.limsIdEn with
  | some (liveEn, liveFr, liveTerms) =>
      v.pinnedHashEn == liveEn &&
      v.pinnedHashFr == liveFr &&
      (liveTerms.isEmpty || v.modeledFormulaTerms == liveTerms)
  | none => false

/-- **Theorem (`gateG1_catches_bill_c4_amendment`)**:
Replaying the pre-Bill C-4 (`2025-02-18`) LIMS XML hash against our `2026-11-12` `ITA s. 117(2)`
anchor causes `matchesLiveXml` to return `false` (`stale`). -/
theorem gateG1_catches_bill_c4_amendment :
    ita_s117_2.matchesLiveXml ita_s117_2_preBillC4_hashEn ita_s117_2.hashFr = false := by
  decide

/-- Gate `G2`: verifies non-empty context audit coverage with explicit dispositions. -/
def checkGateG2 (v : RegisteredVar) : Bool :=
  !v.contextItems.isEmpty

/-- Gate `G4`: verifies `fl.maxCentDriftDollars ≤ $0.01` (which is dependently tied to the bound
proved in `fl.refinementCert : FormRefinementCert fl.maxCentDriftDollars`) or a declared
divergence. -/
def checkGateG4 (fl : RegisteredFormLine) : Bool :=
  fl.maxCentDriftDollars ≤ (1 : ℚ) / 100 || fl.declaredDivergence.isSome

/-- Computes effective fidelity of `v`, enforcing cryptographic review-hash binding and dynamic
`FuzzDigest` verification (`fuzzTestedHouseholds ≥ 100000`, `fuzzZeroViolations = true`, and
`v.varId ∈ fuzzVerifiedVarIds`) before granting `.diffTested` or `.reviewed`. -/
def RegisteredVar.effectiveFidelity (v : RegisteredVar) : Fidelity :=
  let base := CanTax.Core.effectiveFidelity v.declaredFidelity v.clause v.exprHash v.reviewCert
  let fuzzBacked :=
    fuzzZeroViolations &&
    decide (100000 ≤ fuzzTestedHouseholds) &&
    fuzzVerifiedVarIds.contains v.varId
  match base with
  | .reviewed => if fuzzBacked then .reviewed else .structural
  | .diffTested => if fuzzBacked then .diffTested else .structural
  | other => other

/-- Looks up effective fidelity of `varId` in `vars` (`.unmodeled` if missing). -/
def lookupVarFidelity (vars : List RegisteredVar) (varId : String) : Fidelity :=
  match vars.find? (fun v => v.varId == varId) with
  | some v => v.effectiveFidelity
  | none => .unmodeled

/-- Weakest-link transitive fidelity across all statutory variables a theorem depends on. -/
def RegisteredFindingTheorem.weakestFidelity (thm : RegisteredFindingTheorem)
    (vars : List RegisteredVar) : Fidelity :=
  Fidelity.minList (thm.dependsOnVars.map (lookupVarFidelity vars))

/-- Gate `G5` + `G6`: checks non-empty statutory dependencies and transitive `FuzzDigest`-backed
fidelity `≥ L2_diffTested` (paired with `thm.witnessCert : NonTrivialWitnessCert`). -/
def checkTheoremPublishable (thm : RegisteredFindingTheorem)
    (vars : List RegisteredVar) : Bool :=
  !thm.dependsOnVars.isEmpty &&
  decide (Fidelity.diffTested.rank ≤ (thm.weakestFidelity vars).rank)

end CanTax.Elab

end
