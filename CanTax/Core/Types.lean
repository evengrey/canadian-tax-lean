/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import Mathlib.Data.Rat.Defs
public import Mathlib.Tactic.Linarith

/-!
# `CanTax` v2 Core Types (`L0–L6` Provenance, Fidelity, Regimes, & Oracles)

Core foundational types for the `CanTax v2` architecture co-designed by Gemini, Claude, and GPT:
- Bilingual LIMS XML clause anchors (`ClauseRef`) with SHA-256 `UInt64` hash verification (`G1`).
- Measurable statutory fidelity ladder (`Fidelity`) with cryptographic review invalidation (`G6`).
- Explicit `RegimeMode` separating `enactedStatute` from `craAdministered` overlays.
- Temporal `Applicability`, single-snapshot `(TaxYear, Province)` `ParamVector` (`G5`), and
  precedent-constrained judicial oracle hypotheses (`Finding`).
-/

@[expose] public section

namespace CanTax.Core

/-- Exact rational dollar quantity (`ℚ`) for statutory semantics. -/
abbrev Amount := ℚ

/-- Exact integer cent quantity (`ℤ`) for CRA worksheet and administrative schedules. -/
abbrev Cents := ℤ

/-- Enacted legislative instruments modeled in `CanTax`. -/
inductive ActId where
  | ITA
  | ITR
  | ETA
  | OTA
  | QTA
  | InterpretationAct
  deriving Repr, DecidableEq, Inhabited

/-- Print short citation code for an `ActId`. -/
def ActId.code : ActId → String
  | .ITA => "ITA"
  | .ITR => "ITR"
  | .ETA => "ETA"
  | .OTA => "OTA"
  | .QTA => "QTA"
  | .InterpretationAct => "InterpAct"

/-- Official bilingual Justice Canada LIMS XML anchor for a specific statutory clause. -/
structure ClauseRef where
  /-- Enacted statute or regulation identifier. -/
  act : ActId
  /-- Canonical clause path (e.g. `"3(c)"`, `"122.7(2)[A]"`). -/
  clausePath : String
  /-- Official English LIMS XML `lims:id` attribute. -/
  limsIdEn : String
  /-- Official French LIMS XML `lims:id` attribute. -/
  limsIdFr : String
  /-- Leading 64 bits of SHA-256 over canonical English LIMS XML element bytes. -/
  hashEn : UInt64
  /-- Leading 64 bits of SHA-256 over canonical French LIMS XML element bytes. -/
  hashFr : UInt64
  /-- LIMS `inforce-start-date` attribute (`YYYY-MM-DD`). -/
  inForceStart : String
  /-- LIMS `lastAmendedDate` or `enacted-date` attribute (`YYYY-MM-DD`). -/
  lastAmended : String
  /-- Algebraic `<FormulaTerm>` symbols extracted directly from LIMS XML (`["A", "B"]`). -/
  xmlFormulaTerms : List String := []
  deriving Repr, DecidableEq, Inhabited

/-- Gate `G1`: checks whether a `ClauseRef` still matches live EN & FR LIMS XML hashes. -/
def ClauseRef.matchesLiveXml (c : ClauseRef) (liveHashEn liveHashFr : UInt64) : Bool :=
  c.hashEn == liveHashEn && c.hashFr == liveHashFr

/-- Gate `G1`: checks whether the formal model's formula term symbols match LIMS XML 1-to-1. -/
def ClauseRef.matchesXmlFormulaTerms (c : ClauseRef) (modeledTerms : List String) : Bool :=
  c.xmlFormulaTerms.isEmpty || c.xmlFormulaTerms == modeledTerms

/-- Statutory formalization fidelity ladder (`L0` through `L3`; theorems add `L4`). -/
inductive Fidelity where
  /-- Not yet linked to an official LIMS XML clause. -/
  | unmodeled
  /-- `L0`: Linked to bilingual LIMS XML `ClauseRef` with verified hashes. -/
  | anchored
  /-- `L1`: Context-closure packet consumed & XML `<FormulaTerm>` structure matched. -/
  | structural
  /-- `L2`: Passed independent EN/FR check + `10^5` multi-oracle differential fuzzing. -/
  | diffTested
  /-- `L3`: Signed off by human review bound to `(hashEn, hashFr, exprHash)`. -/
  | reviewed
  deriving Repr, DecidableEq, Inhabited

/-- Numeric rank of `Fidelity` for lattice `min` computation across theorem dependencies. -/
def Fidelity.rank : Fidelity → Nat
  | .unmodeled => 0
  | .anchored => 1
  | .structural => 2
  | .diffTested => 3
  | .reviewed => 4

/-- Label string for visualization & audit export. -/
def Fidelity.label : Fidelity → String
  | .unmodeled => "unmodeled"
  | .anchored => "L0_anchored"
  | .structural => "L1_structural"
  | .diffTested => "L2_diffTested"
  | .reviewed => "L3_reviewed"

/-- Minimum (weakest-link) fidelity across two dependencies. -/
def Fidelity.min (a b : Fidelity) : Fidelity :=
  if a.rank ≤ b.rank then a else b

/-- Minimum (weakest-link) fidelity across a non-empty dependency list (defaults to `.reviewed`
for pure arithmetic lemmas with zero statutory dependencies). -/
def Fidelity.minList (fs : List Fidelity) : Fidelity :=
  fs.foldl Fidelity.min .reviewed

/-- Cryptographic review sign-off bound to canonical EN XML hash, FR XML hash, and IR hash. -/
structure ReviewCertificate where
  reviewer : String
  signedDate : String
  boundHashEn : UInt64
  boundHashFr : UInt64
  boundExprHash : UInt64
  deriving Repr, DecidableEq

/-- Computes effective fidelity: a `.reviewed` sign-off automatically downgrades to `.diffTested`
whenever the English XML, French XML, or canonical expression IR changes! -/
def effectiveFidelity (declared : Fidelity) (clause : ClauseRef) (currentExprHash : UInt64)
    (cert : Option ReviewCertificate) : Fidelity :=
  match declared, cert with
  | .reviewed, some c =>
      if c.boundHashEn == clause.hashEn &&
         c.boundHashFr == clause.hashFr &&
         c.boundExprHash == currentExprHash then
        .reviewed
      else
        .diffTested
  | .reviewed, none => .diffTested
  | other, _ => other

/-- **Theorem (`review_auto_downgrades_on_xml_amendment`)**:
Any Parliamentary amendment changing `clause.hashEn` (or `hashFr`) automatically invalidates a
prior `.reviewed` certificate down to `.diffTested`, preventing stale human sign-off. -/
theorem review_auto_downgrades_on_xml_amendment
    (clause : ClauseRef) (exprHash : UInt64) (cert : ReviewCertificate)
    (hAmended : cert.boundHashEn ≠ clause.hashEn) :
    effectiveFidelity .reviewed clause exprHash (some cert) = .diffTested := by
  unfold effectiveFidelity
  have hFalse : (cert.boundHashEn == clause.hashEn) = false :=
    beq_false_of_ne hAmended
  simp [hFalse]

/-- Evaluation regime: pure enacted statutory rules vs. CRA as-administered overlays. -/
inductive RegimeMode where
  /-- Strictly enacted statutory provisions & statutory priority edges only. -/
  | enactedStatute
  /-- Includes documented CRA administrative overlays/concessions (`DeclaredDivergence`). -/
  | craAdministered
  deriving Repr, DecidableEq, Inhabited

/-- Supported taxation years in the `CanTax v2` dated parameter series. -/
inductive TaxYear where
  | Y2024
  | Y2025
  | Y2026
  deriving Repr, DecidableEq, Inhabited

/-- Numeric calendar year for `TaxYear`. -/
def TaxYear.toNat : TaxYear → Nat
  | .Y2024 => 2024
  | .Y2025 => 2025
  | .Y2026 => 2026

/-- Canadian jurisdictions modeled for federal + provincial reconfiguration hooks. -/
inductive Province where
  | ON
  | QC
  | AB
  | NU
  | BC
  | FedDefault
  deriving Repr, DecidableEq, Inhabited

/-- Short code for `Province`. -/
def Province.code : Province → String
  | .ON => "ON"
  | .QC => "QC"
  | .AB => "AB"
  | .NU => "NU"
  | .BC => "BC"
  | .FedDefault => "FED"

/-- Statutory transitional applicability trigger kind (never a bare untyped year). -/
inductive ApplicabilityKind where
  | forTaxYear (y : TaxYear)
  | taxYearsBeginningOnOrAfter (isoDate : String)
  | dispositionsOnOrAfter (isoDate : String)
  | amountsPaidOnOrAfter (isoDate : String)
  deriving Repr, DecidableEq

/-- Legal authority citation (enacted clause, court decision, or CRA Folio/Guide). -/
inductive Authority where
  | statute (ref : ClauseRef)
  | caseDecision (neutralCite : String) (holding : String)
  | craGuidance (docId : String) (paragraph : String)
  deriving Repr, DecidableEq

/-- Open-textured judicial standard modeled as an explicit oracle finding carrying authority
(never reduced to an invented weighted-factor scoring formula). -/
structure Finding (P : Prop) where
  holds : Bool
  authorities : List Authority

/-- Precedent constraint restricting admissible judicial oracles on decided fact patterns. -/
structure PrecedentConstraint (FactPattern : Type) where
  caseAuthority : Authority
  facts : FactPattern
  decidedOutcome : Bool

/-- Checks whether a candidate classification oracle respects a list of decided precedents. -/
def respectsPrecedents {FactPattern : Type} (oracle : FactPattern → Bool)
    (precedents : List (PrecedentConstraint FactPattern)) : Bool :=
  precedents.all (fun p => oracle p.facts == p.decidedOutcome)

/-- Documented divergence between an administrative CRA form/worksheet and enacted statute. -/
structure DeclaredDivergence where
  id : String
  formId : String
  lineNumber : String
  statuteClause : ClauseRef
  craAuthority : Authority
  description : String
  deriving Repr, DecidableEq

/-- Bilingual discrepancy record when official EN and FR LIMS XML differ structurally or
semantically (evaluated under the Supreme Court's *R. v. Daoust* Shared Meaning Rule). -/
structure BilingualDiscrepancy where
  id : String
  clause : ClauseRef
  englishReading : String
  frenchReading : String
  daoustResolution : String
  deriving Repr, DecidableEq

/-- Gate `G5` mandatory non-vacuity witness: exhibits a single valid dated parameter vector
and concrete taxpayer environment satisfying a conditional theorem's hypothesis `H`. -/
structure NonVacuous {ParamVec Env : Type} (H : ParamVec → Env → Prop) where
  params : ParamVec
  env : Env
  witness : H params env

end CanTax.Core

end
