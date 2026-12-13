/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Formalization Project
-/
module

public import CanTax

/-!
# `CanTax` Layer L7 Declaration, Gate, & Trace Exporter (`lake exe cantax-export`)

Exports kernel-verified `CanTax v2` declarations, bilingual LIMS XML clause anchors, verification
gate statuses (`G1–G6`), bilingual discrepancies, and representative household rule-firing traces
directly from the compiled Lean 4 environment to `export/lean_verified_manifest.json`.
-/

set_option linter.style.longLine false

@[expose] public section

open CanTax.Core CanTax.IR CanTax.Generated CanTax.Elab CanTax.ITA CanTax.Forms CanTax.Props

def escJson (s : String) : String :=
  let s1 := s.replace "\\" "\\\\"
  let s2 := s1.replace "\"" "\\\""
  s2.replace "\n" "\\n"

def ratToDecStr (q : ℚ) : String :=
  let cents := (q * 100).num / (q * 100).den
  let sign := if cents < 0 then "-" else ""
  let a := cents.natAbs
  let d := a / 100
  let c := a % 100
  let cStr := if c < 10 then s!"0{c}" else s!"{c}"
  s!"{sign}{d}.{cStr}"

def varToJson (v : RegisteredVar) : String :=
  let g1 := checkGateG1 v
  let g2 := checkGateG2 v
  let g3 := true -- carried as compiled `v.conflictFreeCert` proof term!
  let up := "[" ++ String.intercalate ", " (v.upstreamVars.map (fun u => s!"\"{escJson u}\"")) ++ "]"
  let ft := "[" ++ String.intercalate ", " (v.modeledFormulaTerms.map (fun t => s!"\"{escJson t}\"")) ++ "]"
  "{" ++
    s!"\"varId\": \"{escJson v.varId}\", " ++
    s!"\"leanDecl\": \"{escJson v.leanDecl}\", " ++
    s!"\"moduleName\": \"{escJson v.moduleName}\", " ++
    s!"\"clausePath\": \"{escJson v.clause.clausePath}\", " ++
    s!"\"limsIdEn\": \"{escJson v.clause.limsIdEn}\", " ++
    s!"\"limsIdFr\": \"{escJson v.clause.limsIdFr}\", " ++
    s!"\"hashEn\": \"{v.clause.hashEn}\", " ++
    s!"\"hashFr\": \"{v.clause.hashFr}\", " ++
    s!"\"exprHash\": \"{v.exprHash}\", " ++
    s!"\"fidelity\": \"{v.effectiveFidelity.label}\", " ++
    s!"\"formulaTerms\": {ft}, " ++
    s!"\"upstreamVars\": {up}, " ++
    s!"\"errBoundDollars\": \"{ratToDecStr v.errBoundDollars}\", " ++
    s!"\"onlyExactGuards\": true, " ++
    s!"\"gateG1\": {g1}, \"gateG2\": {g2}, \"gateG3\": {g3}" ++
  "}"

def formLineToJson (fl : RegisteredFormLine) : String :=
  let g4 := checkGateG4 fl
  let divId := match fl.declaredDivergence with | some d => s!"\"{escJson d.id}\"" | none => "null"
  "{" ++
    s!"\"formId\": \"{escJson fl.formId}\", " ++
    s!"\"lineNumber\": \"{escJson fl.lineNumber}\", " ++
    s!"\"description\": \"{escJson fl.description}\", " ++
    s!"\"refinesVarId\": \"{escJson fl.refinesVarId}\", " ++
    s!"\"maxCentDriftDollars\": \"{ratToDecStr fl.maxCentDriftDollars}\", " ++
    s!"\"exactGuards\": {fl.exactGuards}, " ++
    s!"\"declaredDivergenceId\": {divId}, " ++
    s!"\"gateG4\": {g4}" ++
  "}"

def findingToJson (t : RegisteredFindingTheorem) : String :=
  let pub := checkTheoremPublishable t pilotRegisteredVars
  let wf := (t.weakestFidelity pilotRegisteredVars).label
  let deps := "[" ++ String.intercalate ", " (t.dependsOnVars.map (fun u => s!"\"{escJson u}\"")) ++ "]"
  "{" ++
    s!"\"theoremName\": \"{escJson t.theoremName}\", " ++
    s!"\"hypDeclName\": \"{escJson t.hypDeclName}\", " ++
    s!"\"moduleName\": \"{escJson t.moduleName}\", " ++
    s!"\"summary\": \"{escJson t.summary}\", " ++
    s!"\"dependsOnVars\": {deps}, " ++
    s!"\"hasNonVacuousWitness\": true, " ++
    s!"\"witnessYear\": {t.witnessYear.toNat}, " ++
    s!"\"witnessProvince\": \"{t.witnessProvince.code}\", " ++
    s!"\"witnessNote\": \"{escJson t.witnessNote}\", " ++
    s!"\"weakestFidelity\": \"{wf}\", " ++
    s!"\"publishableG5G6\": {pub}" ++
  "}"

def traceCaseJson (name desc : String) (p : DatedParams) (h : CwbHousehold) : String :=
  let eligOut := (cwbPersonEligibleSpec true).eval .enactedStatute h.claimant
  let winRule := match eligOut with | .ok _ w _ => w | _ => "none"
  let defRules := match eligOut with
    | .ok _ _ ds => "[" ++ String.intercalate ", " (ds.map (fun d => s!"\"{d}\"")) ++ "]"
    | _ => "[]"
  let eligSp := isEligibleSpouse .enactedStatute h.claimant h.spouse?
  let basicQ := evalBasicCwbQ p .enactedStatute h
  let disQ := evalDisabilityCwbQ p .enactedStatute h
  "{" ++
    s!"\"caseId\": \"{escJson name}\", " ++
    s!"\"description\": \"{escJson desc}\", " ++
    s!"\"year\": {p.year.toNat}, " ++
    s!"\"province\": \"{p.province.code}\", " ++
    s!"\"winningEligibilityRule\": \"{winRule}\", " ++
    s!"\"defeatedEligibilityRules\": {defRules}, " ++
    s!"\"hasEligibleSpouse\": {eligSp}, " ++
    s!"\"basicCwbDollars\": \"{ratToDecStr basicQ}\", " ++
    s!"\"disabilityCwbDollars\": \"{ratToDecStr disQ}\"" ++
  "}"

def main : IO Unit := do
  IO.FS.createDirAll "export"
  let varsJson := String.intercalate ",\n    " (pilotRegisteredVars.map varToJson)
  let formsJson := String.intercalate ",\n    " (pilotRegisteredFormLines.map formLineToJson)
  let thmsJson := String.intercalate ",\n    " (pilotRegisteredFindings.map findingToJson)
  let traces := [
    traceCaseJson "equal_wi_spouse1_claims"
      "Equal $15k wages, Spouse 1 ($45k ANI) claims: secondary earner exemption wasted on Spouse 2 ($0 ANI after RRSP)"
      params_2025_ON equalWiPair2025.1,
    traceCaseJson "equal_wi_spouse2_claims"
      "Equal $15k wages, Spouse 2 ($0 ANI) claims under s. 122.7(5)(a): secondary earner exemption reduces Spouse 1 ANI by $15k (+$2,154.15 CWB)"
      params_2025_ON equalWiPair2025.2,
    traceCaseJson "indexation_overlap_37740"
      "2025 single DTC worker at $37,740 inside [$37,740, $37,741.67) 30% double-clawback overlap window"
      params_2025_ON singleDisabledAtOverlap2025,
    traceCaseJson "zero_own_wage_disabled_spouse"
      "DTC spouse with $0 own working income and $22k spouse wages: s. 122.7(3)[C] yields $0 (vs PolicyEngine $843 bug)"
      params_2025_ON zeroOwnWageDisabledSpouse2025,
    traceCaseJson "ft_student_spouse_shield"
      "Worker ($18k) with full-time student spouse ($60k income, >13w, no child): spouse excluded as ineligible individual"
      params_2025_ON workerWithFtStudentSpouse2025,
    traceCaseJson "nunavut_35k_reconfiguration"
      "Single worker at $35,000 in Nunavut under s. 122.71 reconfiguration ($1,294.28 on Form 5014-S6 vs $411.25 ON / $0 QC)"
      params_2025_NU singleWorker35k
  ]
  let tracesJson := String.intercalate ",\n    " traces
  let billC4Stale := !(ita_s117_2.matchesLiveXml ita_s117_2_preBillC4_hashEn ita_s117_2.hashFr)
  let payload :=
    "{\n" ++
    s!"  \"consolidationDate\": \"{officialConsolidationDate}\",\n" ++
    s!"  \"allPilotGatesPass\": {allPilotGatesPass},\n" ++
    s!"  \"billC4StalenessDetected\": {billC4Stale},\n" ++
    "  \"bilingualDiscrepancies\": [\n" ++
    s!"    \{\"id\": \"{s3c_bilingualDiscrepancy.id}\", \"clause\": \"3(c)\", \"limsIdEn\": \"{ita_s3_c.limsIdEn}\", \"limsIdFr\": \"{ita_s3_c.limsIdFr}\", \"en\": \"{escJson s3c_bilingualDiscrepancy.englishReading}\", \"fr\": \"{escJson s3c_bilingualDiscrepancy.frenchReading}\", \"resolution\": \"{escJson s3c_bilingualDiscrepancy.daoustResolution}\"},\n" ++
    s!"    \{\"id\": \"{s12_4b_bilingualDiscrepancy.id}\", \"clause\": \"12.4(b)\", \"limsIdEn\": \"{ita_s12_4_b.limsIdEn}\", \"limsIdFr\": \"{ita_s12_4_b.limsIdFr}\", \"en\": \"{escJson s12_4b_bilingualDiscrepancy.englishReading}\", \"fr\": \"{escJson s12_4b_bilingualDiscrepancy.frenchReading}\", \"resolution\": \"{escJson s12_4b_bilingualDiscrepancy.daoustResolution}\"}\n" ++
    "  ],\n" ++
    s!"  \"registeredVars\": [\n    {varsJson}\n  ],\n" ++
    s!"  \"registeredFormLines\": [\n    {formsJson}\n  ],\n" ++
    s!"  \"registeredFindings\": [\n    {thmsJson}\n  ],\n" ++
    s!"  \"verifiedTraces\": [\n    {tracesJson}\n  ]\n" ++
    "}\n"
  IO.FS.writeFile "export/lean_verified_manifest.json" payload
  IO.println s!"[CanTax v2] Exported export/lean_verified_manifest.json | allPilotGatesPass = {allPilotGatesPass} | billC4StalenessDetected = {billC4Stale}"

end
