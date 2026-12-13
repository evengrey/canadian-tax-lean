window.CANTAX_ATLAS_DATA = {
  "generatedAt": "2026-12-12",
  "manifest": {
    "consolidationDate": "2026-11-12",
    "allPilotGatesPass": true,
    "billC4StalenessDetected": true,
    "bilingualDiscrepancies": [
      {
        "id": "XML-TYPO-ITA-3c",
        "clause": "3(c)",
        "limsIdEn": "279758",
        "limsIdFr": "272970",
        "en": "Official EN LIMS XML omits second closing parenthesis: `...referred to in paragraph (a), and`",
        "fr": "Official FR LIMS XML closes parenthetical at end of 3(c): `...visé à l’alinéa a));`",
        "resolution": "English consolidation typographical defect with unambiguous intended scope; French XML confirms parenthetical closes at end of paragraph 3(c)."
      },
      {
        "id": "XML-TYPO-ITA-12.4b",
        "clause": "12.4(b)",
        "limsIdEn": "280795",
        "limsIdFr": "273918",
        "en": "Official EN LIMS XML has malformed `<Label>(b</Label>` missing `)`.",
        "fr": "Official FR LIMS XML has well-formed `<Label>b)</Label>`.",
        "resolution": "English consolidation XML `<Label>` typographical defect; intended label is paragraph 12.4(b)."
      }
    ],
    "registeredVars": [
      {
        "varId": "ita.s3.net_income",
        "leanDecl": "CanTax.ITA.s3NetIncomeIR",
        "moduleName": "CanTax.ITA.S003_S111",
        "clausePath": "3",
        "limsIdEn": "279749",
        "limsIdFr": "272962",
        "hashEn": "1379760645474058978",
        "hashFr": "298168536496421105",
        "exprHash": "9245151537500727953",
        "fidelity": "L2_diffTested",
        "formulaTerms": [],
        "upstreamVars": [],
        "errBoundDollars": "0.00",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      },
      {
        "varId": "ita.s111_8.non_capital_loss",
        "leanDecl": "CanTax.ITA.s111_8_nonCapLossFullIR",
        "moduleName": "CanTax.ITA.S003_S111",
        "clausePath": "111(8)[\"non-capital loss\"]",
        "limsIdEn": "297031",
        "limsIdFr": "289584",
        "hashEn": "7701596233725194484",
        "hashFr": "4691952804967321513",
        "exprHash": "6345410253467098563",
        "fidelity": "L1_structural",
        "formulaTerms": [
          "A",
          "B",
          "C",
          "D",
          "D.1",
          "D.2",
          "E",
          "F"
        ],
        "upstreamVars": [
          "ita.s3.net_income"
        ],
        "errBoundDollars": "0.00",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      },
      {
        "varId": "ita.s122_7.eligible_individual",
        "leanDecl": "CanTax.ITA.cwbPersonEligibleSpec",
        "moduleName": "CanTax.ITA.S122_7_CWB",
        "clausePath": "122.7(1)",
        "limsIdEn": "299728",
        "limsIdFr": "292211",
        "hashEn": "4873140152234514680",
        "hashFr": "5443781545847979521",
        "exprHash": "12549623629516706654",
        "fidelity": "L2_diffTested",
        "formulaTerms": [],
        "upstreamVars": [],
        "errBoundDollars": "0.00",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      },
      {
        "varId": "ita.s122_7_1_3.effective_family_ani",
        "leanDecl": "CanTax.ITA.cwbEffectiveAniIR",
        "moduleName": "CanTax.ITA.S122_7_CWB",
        "clausePath": "122.7(1.3)",
        "limsIdEn": "1310098",
        "limsIdFr": "1300486",
        "hashEn": "9462736101213424038",
        "hashFr": "4931233652865328645",
        "exprHash": "9180557944531732164",
        "fidelity": "L2_diffTested",
        "formulaTerms": [],
        "upstreamVars": [
          "ita.s122_7.eligible_individual"
        ],
        "errBoundDollars": "0.00",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      },
      {
        "varId": "ita.s122_7_2.basic_cwb",
        "leanDecl": "CanTax.ITA.cwbBasicIR",
        "moduleName": "CanTax.ITA.S122_7_CWB",
        "clausePath": "122.7(2)",
        "limsIdEn": "299755",
        "limsIdFr": "292238",
        "hashEn": "7083076966788073153",
        "hashFr": "11264330895766548997",
        "exprHash": "13381018926585888608",
        "fidelity": "L2_diffTested",
        "formulaTerms": [
          "A",
          "B"
        ],
        "upstreamVars": [
          "ita.s122_7.eligible_individual",
          "ita.s122_7_1_3.effective_family_ani"
        ],
        "errBoundDollars": "0.01",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      },
      {
        "varId": "ita.s122_7_3.disability_cwb",
        "leanDecl": "CanTax.ITA.cwbDisabilityIR",
        "moduleName": "CanTax.ITA.S122_7_CWB",
        "clausePath": "122.7(3)",
        "limsIdEn": "299765",
        "limsIdFr": "292248",
        "hashEn": "11284954773858351421",
        "hashFr": "15205813284572549556",
        "exprHash": "12697966992637311937",
        "fidelity": "L2_diffTested",
        "formulaTerms": [
          "C",
          "D"
        ],
        "upstreamVars": [
          "ita.s122_7.eligible_individual",
          "ita.s122_7_1_3.effective_family_ani"
        ],
        "errBoundDollars": "0.01",
        "onlyExactGuards": true,
        "gateG1": true,
        "gateG2": true,
        "gateG3": true
      }
    ],
    "registeredFormLines": [
      {
        "formId": "T1_General",
        "lineNumber": "23600",
        "description": "Standalone CRA T1 Line 23600 Net Income (paired with Form T1A)",
        "refinesVarId": "ita.s3.net_income",
        "maxCentDriftDollars": "0.00",
        "exactGuards": true,
        "declaredDivergenceId": "DIV-CRA-T1-23600-T1A",
        "gateG4": true
      },
      {
        "formId": "Form_T1A",
        "lineNumber": "Part_1_Line_D",
        "description": "Standalone CRA Form T1A Part 1 Non-Capital Loss Worksheet",
        "refinesVarId": "ita.s111_8.non_capital_loss",
        "maxCentDriftDollars": "0.00",
        "exactGuards": true,
        "declaredDivergenceId": null,
        "gateG4": true
      },
      {
        "formId": "Schedule_6",
        "lineNumber": "Line_30",
        "description": "Standalone CRA Schedule 6 (Form 5000-S6) Lines 10–30 Basic CWB",
        "refinesVarId": "ita.s122_7_2.basic_cwb",
        "maxCentDriftDollars": "0.01",
        "exactGuards": true,
        "declaredDivergenceId": null,
        "gateG4": true
      },
      {
        "formId": "Schedule_6",
        "lineNumber": "Line_42",
        "description": "Standalone CRA Schedule 6 (Form 5000-S6) Lines 31–42 Disability Supplement",
        "refinesVarId": "ita.s122_7_3.disability_cwb",
        "maxCentDriftDollars": "0.01",
        "exactGuards": true,
        "declaredDivergenceId": null,
        "gateG4": true
      }
    ],
    "registeredFindings": [
      {
        "theoremName": "CanTax.ITA.s3_s111_8_complementary_slackness",
        "hypDeclName": "CanTax.Props.S3LossDualityHyp",
        "moduleName": "CanTax.ITA.S003_S111",
        "summary": "Jordan complementary slackness and 0-cent standalone T1+T1A linked worksheet agreement for ITA s. 3 and s. 111(8) (held at L1_structural by Gate G6 until an external s. 111(8) oracle is added).",
        "dependsOnVars": [
          "ita.s3.net_income",
          "ita.s111_8.non_capital_loss"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "ON",
        "witnessNote": "cert_s3_duality on params_2025_ON (emp=$20k, subdivE=$5k, loss=$25k -> NCL=$10k).",
        "weakestFidelity": "L1_structural",
        "publishableG5G6": false
      },
      {
        "theoremName": "CanTax.Props.s122_7_equal_working_income_claimant_asymmetry",
        "hypDeclName": "CanTax.Props.EqualWiAsymmetryHyp",
        "moduleName": "CanTax.Props.PilotTheorems",
        "summary": "Under literal s. 122.7(1.3)(b) individual-ANI deeming, swapping which equal-wage ($15,000) spouse claims CWB under s. 122.7(5)(a) shifts 2025 Basic CWB by $2,154.15.",
        "dependsOnVars": [
          "ita.s122_7.eligible_individual",
          "ita.s122_7_1_3.effective_family_ani",
          "ita.s122_7_2.basic_cwb"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "ON",
        "witnessNote": "cert_finding1 on params_2025_ON ($658.85 vs $2,813.00).",
        "weakestFidelity": "L2_diffTested",
        "publishableG5G6": true
      },
      {
        "theoremName": "CanTax.Props.s122_7_2025_indexation_double_clawback_window",
        "hypDeclName": "CanTax.Props.DoubleClawbackOverlapHyp",
        "moduleName": "CanTax.Props.PilotTheorems",
        "summary": "Proves s. 117.1 CPI chain ($32,244 -> $37,740) and resulting $1.67-wide ($0.25 max) [$37,740, $37,741.67) 30% double-clawback overlap in 2025.",
        "dependsOnVars": [
          "ita.s122_7_2.basic_cwb",
          "ita.s122_7_3.disability_cwb"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "ON",
        "witnessNote": "cert_finding2 at ANI = $37,740 -> $37,741 on params_2025_ON.",
        "weakestFidelity": "L2_diffTested",
        "publishableG5G6": true
      },
      {
        "theoremName": "CanTax.Props.s122_7_disability_requires_individual_working_income",
        "hypDeclName": "CanTax.Props.IndivWorkingIncomeDisabilityHyp",
        "moduleName": "CanTax.Props.PilotTheorems",
        "summary": "ITA s. 122.7(3)[C] gates disability supplement phase-in on individual (not family) working income, exposing an $843 discrepancy in PolicyEngine-Canada.",
        "dependsOnVars": [
          "ita.s122_7_3.disability_cwb"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "ON",
        "witnessNote": "cert_finding3 on params_2025_ON (wi_claimant=$0, wi_spouse=$22,000).",
        "weakestFidelity": "L2_diffTested",
        "publishableG5G6": true
      },
      {
        "theoremName": "CanTax.Props.s122_7_ineligible_student_spouse_excludes_income",
        "hypDeclName": "CanTax.Props.IneligibleStudentSpouseShieldHyp",
        "moduleName": "CanTax.Props.PilotTheorems",
        "summary": "Cohabiting full-time student spouse (>13w, no child) is not an 'eligible spouse' under s. 122.7(1), excluding their $60,000 income so claimant receives $1,633 single CWB.",
        "dependsOnVars": [
          "ita.s122_7.eligible_individual",
          "ita.s122_7_2.basic_cwb"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "ON",
        "witnessNote": "cert_finding4 on params_2025_ON.",
        "weakestFidelity": "L2_diffTested",
        "publishableG5G6": true
      },
      {
        "theoremName": "CanTax.Props.s122_72_provincial_reconfiguration_spread_2025",
        "hypDeclName": "CanTax.Props.ProvincialSpreadHyp",
        "moduleName": "CanTax.Props.PilotTheorems",
        "summary": "ITA s. 122.72(1) provincial agreements produce $0.00 (QC), $411.25 (ON), $423.85 (AB), and $2,913.05 (NU) at identical $35,000 single income in 2025.",
        "dependsOnVars": [
          "ita.s122_7_2.basic_cwb"
        ],
        "hasNonVacuousWitness": true,
        "witnessYear": 2025,
        "witnessProvince": "NU",
        "witnessNote": "cert_finding5 across ON/QC/AB/NU 2025 snapshots.",
        "weakestFidelity": "L2_diffTested",
        "publishableG5G6": true
      }
    ],
    "verifiedTraces": [
      {
        "caseId": "equal_wi_spouse1_claims",
        "description": "Equal $15k wages, Spouse 1 ($45k ANI) claims: secondary earner exemption wasted on Spouse 2 ($0 ANI after RRSP)",
        "year": 2025,
        "province": "ON",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": true,
        "basicCwbDollars": "658.85",
        "disabilityCwbDollars": "0.00"
      },
      {
        "caseId": "equal_wi_spouse2_claims",
        "description": "Equal $15k wages, Spouse 2 ($0 ANI) claims under s. 122.7(5)(a): secondary earner exemption reduces Spouse 1 ANI by $15k (+$2,154.15 CWB)",
        "year": 2025,
        "province": "ON",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": true,
        "basicCwbDollars": "2813.00",
        "disabilityCwbDollars": "0.00"
      },
      {
        "caseId": "indexation_overlap_37740",
        "description": "2025 single DTC worker at $37,740 inside [$37,740, $37,741.67) 30% double-clawback overlap window",
        "year": 2025,
        "province": "ON",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": false,
        "basicCwbDollars": "0.25",
        "disabilityCwbDollars": "843.00"
      },
      {
        "caseId": "zero_own_wage_disabled_spouse",
        "description": "DTC spouse with $0 own working income and $22k spouse wages: s. 122.7(3)[C] yields $0 (vs PolicyEngine $843 bug)",
        "year": 2025,
        "province": "ON",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": true,
        "basicCwbDollars": "2813.00",
        "disabilityCwbDollars": "0.00"
      },
      {
        "caseId": "ft_student_spouse_shield",
        "description": "Worker ($18k) with full-time student spouse ($60k income, >13w, no child): spouse excluded as ineligible individual",
        "year": 2025,
        "province": "ON",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": false,
        "basicCwbDollars": "1633.00",
        "disabilityCwbDollars": "0.00"
      },
      {
        "caseId": "nunavut_35k_reconfiguration",
        "description": "Single worker at $35,000 in Nunavut under s. 122.72(1) reconfiguration ($2,913.05 vs $411.25 ON / $0 QC)",
        "year": 2025,
        "province": "NU",
        "winningEligibilityRule": "r1_resident_adult_or_family",
        "defeatedEligibilityRules": [
          "r0_default_false"
        ],
        "hasEligibleSpouse": false,
        "basicCwbDollars": "2913.05",
        "disabilityCwbDollars": "0.00"
      }
    ]
  },
  "clauses": {
    "3": {
      "path": "3",
      "section": "3",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279749",
      "lims_id_fr": "272962",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "3The income of a taxpayer for a taxation year for the purposes of this Part is the taxpayer’s income for the year determined by the following rules:(a)determine the total of all amounts each of which is the taxpayer’s income for the year (other than a taxable capital gain from the disposition of a property) from a source inside or outside Canada, including, without restricting the generality of the foregoing, the taxpayer’s income for the year from each office, employment, business and property,(b)determine the amount, if any, by which(i)the total of(A)all of the taxpayer’s taxable capital gains for the year from dispositions of property other than listed personal property, and(B)the taxpayer’s taxable net gain for the year from dispositions of listed personal property,exceeds(ii)the amount, if any, by which the taxpayer’s allowable capital losses for the year from dispositions of property other than listed personal property exceed the taxpayer’s allowable business investment losses for the year,(c)determine the amount, if any, by which the total determined under paragraph (a) plus the amount determined under paragraph (b) exceeds the total of the deductions permitted by Subdivision E in computing the taxpayer’s income for the year (except to the extent that those deductions, if any, have been taken into account in determining the total referred to in paragraph (a), and(d)determine the amount, if any, by which the amount determined under paragraph (c) exceeds the total of all amounts each of which is the taxpayer’s loss for the year from an office, employment, business or property or the taxpayer’s allowable business investment loss for the year,and for the purposes of this Part,(e)where an amount is determined under paragraph (d) for the year in respect of the taxpayer, the taxpayer’s income for the year is the amount so determined, and(f)in any other case, the taxpayer shall be deemed to have income for the year in an amount equal to zero.",
      "text_fr": "3Pour déterminer le revenu d’un contribuable pour une année d’imposition, pour l’application de la présente partie, les calculs suivants sont à effectuer :a)le calcul du total des sommes qui constituent chacune le revenu du contribuable pour l’année (autre qu’un gain en capital imposable résultant de la disposition d’un bien) dont la source se situe au Canada ou à l’étranger, y compris, sans que soit limitée la portée générale de ce qui précède, le revenu tiré de chaque charge, emploi, entreprise et bien;b)le calcul de l’excédent éventuel du montant visé au sous-alinéa (i) sur le montant visé au sous-alinéa (ii):(i)le total des montants suivants :(A)ses gains en capital imposables pour l’année tirés de la disposition de biens, autres que des biens meubles déterminés,(B)son gain net imposable pour l’année tiré de la disposition de biens meubles déterminés,(ii)l’excédent éventuel de ses pertes en capital déductibles pour l’année, résultant de la disposition de biens autres que des biens meubles déterminés sur les pertes déductibles au titre d’un placement d’entreprise pour l’année, subies par le contribuable;c)le calcul de l’excédent éventuel du total établi selon l’alinéa a) plus le montant établi selon l’alinéa b) sur le total des déductions permises par la sous-section E dans le calcul du revenu du contribuable pour l’année (sauf dans la mesure où il a été tenu compte de ces déductions dans le calcul du total visé à l’alinéa a));d)le calcul de l’excédent éventuel de l’excédent calculé selon l’alinéa c) sur le total des pertes subies par le contribuable pour l’année qui résultent d’une charge, d’un emploi, d’une entreprise ou d’un bien et des pertes déductibles au titre d’un placement d’entreprise subies par le contribuable pour l’année;Pour l’application de la présente partie, les règles suivantes s’appliquent :e)si un montant est calculé selon l’alinéa d) à l’égard du contribuable pour l’année, le revenu du contribuable pour l’année correspond à ce montant;f)sinon, le revenu du contribuable pour l’année est réputé égal à zéro.",
      "hash64_en": "1379760645474058978",
      "hash64_fr": "298168536496421105",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(a)": {
      "path": "3(a)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279751",
      "lims_id_fr": "272964",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(a)determine the total of all amounts each of which is the taxpayer’s income for the year (other than a taxable capital gain from the disposition of a property) from a source inside or outside Canada, including, without restricting the generality of the foregoing, the taxpayer’s income for the year from each office, employment, business and property,",
      "text_fr": "a)le calcul du total des sommes qui constituent chacune le revenu du contribuable pour l’année (autre qu’un gain en capital imposable résultant de la disposition d’un bien) dont la source se situe au Canada ou à l’étranger, y compris, sans que soit limitée la portée générale de ce qui précède, le revenu tiré de chaque charge, emploi, entreprise et bien;",
      "hash64_en": "2836464186283941487",
      "hash64_fr": "2993671997833631330",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(b)": {
      "path": "3(b)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279752",
      "lims_id_fr": "272965",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(b)determine the amount, if any, by which(i)the total of(A)all of the taxpayer’s taxable capital gains for the year from dispositions of property other than listed personal property, and(B)the taxpayer’s taxable net gain for the year from dispositions of listed personal property,exceeds(ii)the amount, if any, by which the taxpayer’s allowable capital losses for the year from dispositions of property other than listed personal property exceed the taxpayer’s allowable business investment losses for the year,",
      "text_fr": "b)le calcul de l’excédent éventuel du montant visé au sous-alinéa (i) sur le montant visé au sous-alinéa (ii):(i)le total des montants suivants :(A)ses gains en capital imposables pour l’année tirés de la disposition de biens, autres que des biens meubles déterminés,(B)son gain net imposable pour l’année tiré de la disposition de biens meubles déterminés,(ii)l’excédent éventuel de ses pertes en capital déductibles pour l’année, résultant de la disposition de biens autres que des biens meubles déterminés sur les pertes déductibles au titre d’un placement d’entreprise pour l’année, subies par le contribuable;",
      "hash64_en": "10599952769635640098",
      "hash64_fr": "16483862798123037135",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(b)(i)": {
      "path": "3(b)(i)",
      "section": "3",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279753",
      "lims_id_fr": "272966",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(i)the total of(A)all of the taxpayer’s taxable capital gains for the year from dispositions of property other than listed personal property, and(B)the taxpayer’s taxable net gain for the year from dispositions of listed personal property,",
      "text_fr": "(i)le total des montants suivants :(A)ses gains en capital imposables pour l’année tirés de la disposition de biens, autres que des biens meubles déterminés,(B)son gain net imposable pour l’année tiré de la disposition de biens meubles déterminés,",
      "hash64_en": "18340305309077298738",
      "hash64_fr": "14068651875130753196",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(b)(i)(A)": {
      "path": "3(b)(i)(A)",
      "section": "3",
      "kind": "Clause",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279754",
      "lims_id_fr": "272967",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(A)all of the taxpayer’s taxable capital gains for the year from dispositions of property other than listed personal property, and",
      "text_fr": "(A)ses gains en capital imposables pour l’année tirés de la disposition de biens, autres que des biens meubles déterminés,",
      "hash64_en": "10716426289545894493",
      "hash64_fr": "7192276906163355089",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(b)(i)(B)": {
      "path": "3(b)(i)(B)",
      "section": "3",
      "kind": "Clause",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279755",
      "lims_id_fr": "272968",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(B)the taxpayer’s taxable net gain for the year from dispositions of listed personal property,",
      "text_fr": "(B)son gain net imposable pour l’année tiré de la disposition de biens meubles déterminés,",
      "hash64_en": "14617025267666559514",
      "hash64_fr": "8380817975826971245",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(b)(ii)": {
      "path": "3(b)(ii)",
      "section": "3",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279757",
      "lims_id_fr": "272969",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(ii)the amount, if any, by which the taxpayer’s allowable capital losses for the year from dispositions of property other than listed personal property exceed the taxpayer’s allowable business investment losses for the year,",
      "text_fr": "(ii)l’excédent éventuel de ses pertes en capital déductibles pour l’année, résultant de la disposition de biens autres que des biens meubles déterminés sur les pertes déductibles au titre d’un placement d’entreprise pour l’année, subies par le contribuable;",
      "hash64_en": "14281444263386462820",
      "hash64_fr": "13811823616719405929",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(c)": {
      "path": "3(c)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279758",
      "lims_id_fr": "272970",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(c)determine the amount, if any, by which the total determined under paragraph (a) plus the amount determined under paragraph (b) exceeds the total of the deductions permitted by Subdivision E in computing the taxpayer’s income for the year (except to the extent that those deductions, if any, have been taken into account in determining the total referred to in paragraph (a), and",
      "text_fr": "c)le calcul de l’excédent éventuel du total établi selon l’alinéa a) plus le montant établi selon l’alinéa b) sur le total des déductions permises par la sous-section E dans le calcul du revenu du contribuable pour l’année (sauf dans la mesure où il a été tenu compte de ces déductions dans le calcul du total visé à l’alinéa a));",
      "hash64_en": "16794194105973082949",
      "hash64_fr": "9282123794245621351",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(d)": {
      "path": "3(d)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279759",
      "lims_id_fr": "272971",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(d)determine the amount, if any, by which the amount determined under paragraph (c) exceeds the total of all amounts each of which is the taxpayer’s loss for the year from an office, employment, business or property or the taxpayer’s allowable business investment loss for the year,",
      "text_fr": "d)le calcul de l’excédent éventuel de l’excédent calculé selon l’alinéa c) sur le total des pertes subies par le contribuable pour l’année qui résultent d’une charge, d’un emploi, d’une entreprise ou d’un bien et des pertes déductibles au titre d’un placement d’entreprise subies par le contribuable pour l’année;",
      "hash64_en": "10109592909040369425",
      "hash64_fr": "17909395010662731316",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(e)": {
      "path": "3(e)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279761",
      "lims_id_fr": "272973",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(e)where an amount is determined under paragraph (d) for the year in respect of the taxpayer, the taxpayer’s income for the year is the amount so determined, and",
      "text_fr": "e)si un montant est calculé selon l’alinéa d) à l’égard du contribuable pour l’année, le revenu du contribuable pour l’année correspond à ce montant;",
      "hash64_en": "620428000532729811",
      "hash64_fr": "15875885173478902577",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "3(f)": {
      "path": "3(f)",
      "section": "3",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279762",
      "lims_id_fr": "272974",
      "marginal_en": "Income for taxation year",
      "marginal_fr": "Revenu pour l’année d’imposition",
      "text_en": "(f)in any other case, the taxpayer shall be deemed to have income for the year in an amount equal to zero.",
      "text_fr": "f)sinon, le revenu du contribuable pour l’année est réputé égal à zéro.",
      "hash64_en": "14550114622277025705",
      "hash64_fr": "17547884160661838902",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "12.4": {
      "path": "12.4",
      "section": "12.4",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "SUBDIVISION B — Income or Loss from a Business or Property",
      "lims_id_en": "280791",
      "lims_id_fr": "273915",
      "marginal_en": "Bad debt inclusion",
      "marginal_fr": "Inclusion des créances irrécouvrables",
      "text_en": "12.4Where, in a taxation year, a taxpayer disposes of a property that was a property described in an inventory of the taxpayer and in the year or a preceding taxation year an amount has been deducted under paragraph 20(1)(p) in computing the taxpayer’s income in respect of the property, there shall be included in computing the taxpayer’s income for the year from the business in which the property was used or held, the amount, if any, by which(a)the total of all amounts deducted under paragraph 20(1)(p) by the taxpayer in respect of the property in computing the taxpayer’s income for the year or a preceding taxation yearexceeds(bthe total of all amounts included under paragraph 12(1)(i) by the taxpayer in respect of the property in computing the taxpayer’s income for the year or a preceding taxation year.",
      "text_fr": "12.4Dans le cas où, au cours d’une année d’imposition, un contribuable dispose d’un bien figurant à un de ses inventaires et où un montant est déduit au titre du bien en application de l’alinéa 20(1)p) dans le calcul de son revenu pour l’année ou pour une année d’imposition antérieure, l’excédent éventuel du total visé à l’alinéa a) sur le total visé à l’alinéa b) doit être inclus dans le calcul de son revenu pour l’année tiré de l’entreprise dans laquelle le bien est utilisé ou détenu :a)le total des montants que le contribuable déduit au titre du bien en application de l’alinéa 20(1)p) dans le calcul de son revenu pour l’année ou pour une année d’imposition antérieure;b)le total des montants que le contribuable inclut au titre du bien en application de l’alinéa 12(1)i) dans le calcul de son revenu pour l’année ou pour une année d’imposition antérieure.",
      "hash64_en": "3212085275806462831",
      "hash64_fr": "16613218753858762536",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "12.4(a)": {
      "path": "12.4(a)",
      "section": "12.4",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "SUBDIVISION B — Income or Loss from a Business or Property",
      "lims_id_en": "280793",
      "lims_id_fr": "273917",
      "marginal_en": "Bad debt inclusion",
      "marginal_fr": "Inclusion des créances irrécouvrables",
      "text_en": "(a)the total of all amounts deducted under paragraph 20(1)(p) by the taxpayer in respect of the property in computing the taxpayer’s income for the year or a preceding taxation year",
      "text_fr": "a)le total des montants que le contribuable déduit au titre du bien en application de l’alinéa 20(1)p) dans le calcul de son revenu pour l’année ou pour une année d’imposition antérieure;",
      "hash64_en": "11594407435114090509",
      "hash64_fr": "15699005953555258871",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "12.4(b)": {
      "path": "12.4(b)",
      "section": "12.4",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "SUBDIVISION B — Income or Loss from a Business or Property",
      "lims_id_en": "280795",
      "lims_id_fr": "273918",
      "marginal_en": "Bad debt inclusion",
      "marginal_fr": "Inclusion des créances irrécouvrables",
      "text_en": "(bthe total of all amounts included under paragraph 12(1)(i) by the taxpayer in respect of the property in computing the taxpayer’s income for the year or a preceding taxation year.",
      "text_fr": "b)le total des montants que le contribuable inclut au titre du bien en application de l’alinéa 12(1)i) dans le calcul de son revenu pour l’année ou pour une année d’imposition antérieure.",
      "hash64_en": "9816358739807977242",
      "hash64_fr": "13637557449190516426",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    },
    "111": {
      "path": "111",
      "section": "111",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296874",
      "lims_id_fr": "289444",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "111(1)For the purpose of computing the taxable income of a taxpayer for a taxation year, there may be deducted such portion as the taxpayer may claim of the taxpayer’s(a)non-capital losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year;(a.1)restricted interest and financing expenses for taxation years preceding the year, but no amount is deductible for the year in respect of restricted interest and financing expenses except to the extent of the amount determined by the formulaA + BwhereAis the amount that would be the taxpayer’s excess capacity for the year if the amount determined for C in paragraph (b) of the definition excess capacity in subsection 18.2(1) were nil, andBis the total of all amounts, each of which is an amount of received capacity (as defined in subsection 18.2(1)) of the taxpayer for the year;(b)net capital losses for taxation years preceding and the three taxation years immediately following the year;(c)restricted farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year, but no amount is deductible for the year in respect of restricted farm losses except to the extent of the taxpayer’s incomes for the year from all farming businesses carried on by the taxpayer;(d)farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year; and(e)limited partnership losses in respect of a partnership for taxation years preceding the year, but no amount is deductible for the year in respect of a limited partnership loss except to the extent of the amount by which(i)the taxpayer’s at-risk amount in respect of the partnership (within the meaning assigned by subsection 96(2.2)) at the end of the last fiscal period of the partnership ending in the taxation yearexceeds(ii)the total of all amounts each of which is(A)the amount required by subsection 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) or 127.491(12) in respect of the partnership to be added in computing the investment tax credit, the CCUS tax credit (as defined in subsection 127.44(1)), the clean technology investment tax credit (as defined in subsection 127.45(1)), the clean hydrogen tax credit (as defined in subsection 127.48(1)), the CTM investment tax credit (as defined in subsection 127.49(1)) or the clean electricity inve",
      "text_fr": "111(1)Pour le calcul du revenu imposable d’un contribuable pour une année d’imposition, peuvent être déduites les sommes appropriées suivantes :a)ses pertes autres que des pertes en capital subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;a.1)ses dépenses d’intérêts et de financement restreintes pour les années d’imposition précédant l’année; toutefois, la somme déductible pour l’année à titre de dépenses d’intérêts et de financement restreintes ne peut excéder la somme obtenue par la formule suivante :A + Boù :Areprésente le montant qui serait la capacité excédentaire du contribuable pour l’année si la valeur de l’élément C de l’alinéa b) de la formule figurant à la définition de capacité excédentaire au paragraphe 18.2(1) était nulle,Ble total des montants représentant chacun un montant de capacité reçue (au sens du paragraphe 18.2(1)) du contribuable pour l’année;b)les pertes en capital nettes que le contribuable subit pour les années d’imposition qui précèdent et pour les trois années d’imposition qui suivent l’année;c)ses pertes agricoles restreintes subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes; toutefois, la somme déductible pour l’année à titre de pertes agricoles restreintes ne peut excéder le revenu tiré, pour l’année, des entreprises agricoles exploitées par le contribuable;d)ses pertes agricoles subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;e)les pertes comme commanditaire subies dans une société de personnes par le contribuable pour les années d’imposition précédant l’année; toutefois, le montant déductible pour l’année au titre d’une perte comme commanditaire ne l’est qu’à concurrence de l’excédent du montant visé au sous-alinéa (i) sur le total visé au sous-alinéa (ii) :(i)la fraction à risques de l’intérêt du contribuable dans la société de personnes, au sens du paragraphe 96(2.2), à la fin du dernier exercice de la société de personnes se terminant au cours de l’année,(ii)le total des montants dont chacun représente :(A)la partie du montant déterminé à l’égard de la société de personnes que les paragraphes 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) ou 127.491(12) prévoient d’ajouter au crédit d’impôt à l’investissement, au crédit d’impôt pour le CUSC (au sens du paragraphe 127.44(1)), au crédi",
      "hash64_en": "7494194046659018655",
      "hash64_fr": "15208622900060229923",
      "inforce_en": "2018-01-01",
      "amended_en": "2026-03-26",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "D.1",
        "D.2",
        "E",
        "F",
        "E.1",
        "G",
        "H",
        "I",
        "J",
        "K"
      ]
    },
    "111(1)": {
      "path": "111(1)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296876",
      "lims_id_fr": "289446",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(1)For the purpose of computing the taxable income of a taxpayer for a taxation year, there may be deducted such portion as the taxpayer may claim of the taxpayer’s(a)non-capital losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year;(a.1)restricted interest and financing expenses for taxation years preceding the year, but no amount is deductible for the year in respect of restricted interest and financing expenses except to the extent of the amount determined by the formulaA + BwhereAis the amount that would be the taxpayer’s excess capacity for the year if the amount determined for C in paragraph (b) of the definition excess capacity in subsection 18.2(1) were nil, andBis the total of all amounts, each of which is an amount of received capacity (as defined in subsection 18.2(1)) of the taxpayer for the year;(b)net capital losses for taxation years preceding and the three taxation years immediately following the year;(c)restricted farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year, but no amount is deductible for the year in respect of restricted farm losses except to the extent of the taxpayer’s incomes for the year from all farming businesses carried on by the taxpayer;(d)farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year; and(e)limited partnership losses in respect of a partnership for taxation years preceding the year, but no amount is deductible for the year in respect of a limited partnership loss except to the extent of the amount by which(i)the taxpayer’s at-risk amount in respect of the partnership (within the meaning assigned by subsection 96(2.2)) at the end of the last fiscal period of the partnership ending in the taxation yearexceeds(ii)the total of all amounts each of which is(A)the amount required by subsection 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) or 127.491(12) in respect of the partnership to be added in computing the investment tax credit, the CCUS tax credit (as defined in subsection 127.44(1)), the clean technology investment tax credit (as defined in subsection 127.45(1)), the clean hydrogen tax credit (as defined in subsection 127.48(1)), the CTM investment tax credit (as defined in subsection 127.49(1)) or the clean electricity investm",
      "text_fr": "(1)Pour le calcul du revenu imposable d’un contribuable pour une année d’imposition, peuvent être déduites les sommes appropriées suivantes :a)ses pertes autres que des pertes en capital subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;a.1)ses dépenses d’intérêts et de financement restreintes pour les années d’imposition précédant l’année; toutefois, la somme déductible pour l’année à titre de dépenses d’intérêts et de financement restreintes ne peut excéder la somme obtenue par la formule suivante :A + Boù :Areprésente le montant qui serait la capacité excédentaire du contribuable pour l’année si la valeur de l’élément C de l’alinéa b) de la formule figurant à la définition de capacité excédentaire au paragraphe 18.2(1) était nulle,Ble total des montants représentant chacun un montant de capacité reçue (au sens du paragraphe 18.2(1)) du contribuable pour l’année;b)les pertes en capital nettes que le contribuable subit pour les années d’imposition qui précèdent et pour les trois années d’imposition qui suivent l’année;c)ses pertes agricoles restreintes subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes; toutefois, la somme déductible pour l’année à titre de pertes agricoles restreintes ne peut excéder le revenu tiré, pour l’année, des entreprises agricoles exploitées par le contribuable;d)ses pertes agricoles subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;e)les pertes comme commanditaire subies dans une société de personnes par le contribuable pour les années d’imposition précédant l’année; toutefois, le montant déductible pour l’année au titre d’une perte comme commanditaire ne l’est qu’à concurrence de l’excédent du montant visé au sous-alinéa (i) sur le total visé au sous-alinéa (ii) :(i)la fraction à risques de l’intérêt du contribuable dans la société de personnes, au sens du paragraphe 96(2.2), à la fin du dernier exercice de la société de personnes se terminant au cours de l’année,(ii)le total des montants dont chacun représente :(A)la partie du montant déterminé à l’égard de la société de personnes que les paragraphes 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) ou 127.491(12) prévoient d’ajouter au crédit d’impôt à l’investissement, au crédit d’impôt pour le CUSC (au sens du paragraphe 127.44(1)), au crédit d",
      "hash64_en": "2362396441943981646",
      "hash64_fr": "1432561012145319988",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "111(1)(a)": {
      "path": "111(1)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296877",
      "lims_id_fr": "289447",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(a)non-capital losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year;",
      "text_fr": "a)ses pertes autres que des pertes en capital subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;",
      "hash64_en": "10158878757006158278",
      "hash64_fr": "2141746441060385786",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(a.1)": {
      "path": "111(1)(a.1)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480045",
      "lims_id_fr": "1466878",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(a.1)restricted interest and financing expenses for taxation years preceding the year, but no amount is deductible for the year in respect of restricted interest and financing expenses except to the extent of the amount determined by the formulaA + BwhereAis the amount that would be the taxpayer’s excess capacity for the year if the amount determined for C in paragraph (b) of the definition excess capacity in subsection 18.2(1) were nil, andBis the total of all amounts, each of which is an amount of received capacity (as defined in subsection 18.2(1)) of the taxpayer for the year;",
      "text_fr": "a.1)ses dépenses d’intérêts et de financement restreintes pour les années d’imposition précédant l’année; toutefois, la somme déductible pour l’année à titre de dépenses d’intérêts et de financement restreintes ne peut excéder la somme obtenue par la formule suivante :A + Boù :Areprésente le montant qui serait la capacité excédentaire du contribuable pour l’année si la valeur de l’élément C de l’alinéa b) de la formule figurant à la définition de capacité excédentaire au paragraphe 18.2(1) était nulle,Ble total des montants représentant chacun un montant de capacité reçue (au sens du paragraphe 18.2(1)) du contribuable pour l’année;",
      "hash64_en": "16830883479848294389",
      "hash64_fr": "13131744354055605961",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "111(1)(b)": {
      "path": "111(1)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296879",
      "lims_id_fr": "289449",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(b)net capital losses for taxation years preceding and the three taxation years immediately following the year;",
      "text_fr": "b)les pertes en capital nettes que le contribuable subit pour les années d’imposition qui précèdent et pour les trois années d’imposition qui suivent l’année;",
      "hash64_en": "14106424013120239321",
      "hash64_fr": "15437747403860883720",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(c)": {
      "path": "111(1)(c)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296881",
      "lims_id_fr": "289451",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(c)restricted farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year, but no amount is deductible for the year in respect of restricted farm losses except to the extent of the taxpayer’s incomes for the year from all farming businesses carried on by the taxpayer;",
      "text_fr": "c)ses pertes agricoles restreintes subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes; toutefois, la somme déductible pour l’année à titre de pertes agricoles restreintes ne peut excéder le revenu tiré, pour l’année, des entreprises agricoles exploitées par le contribuable;",
      "hash64_en": "8626591931641484893",
      "hash64_fr": "10506498306982916120",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(d)": {
      "path": "111(1)(d)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296883",
      "lims_id_fr": "289453",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(d)farm losses for the 20 taxation years immediately preceding and the 3 taxation years immediately following the year; and",
      "text_fr": "d)ses pertes agricoles subies au cours des 20 années d’imposition précédentes et des 3 années d’imposition suivantes;",
      "hash64_en": "2484211688989720474",
      "hash64_fr": "16594680335419169369",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(e)": {
      "path": "111(1)(e)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296885",
      "lims_id_fr": "289455",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(e)limited partnership losses in respect of a partnership for taxation years preceding the year, but no amount is deductible for the year in respect of a limited partnership loss except to the extent of the amount by which(i)the taxpayer’s at-risk amount in respect of the partnership (within the meaning assigned by subsection 96(2.2)) at the end of the last fiscal period of the partnership ending in the taxation yearexceeds(ii)the total of all amounts each of which is(A)the amount required by subsection 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) or 127.491(12) in respect of the partnership to be added in computing the investment tax credit, the CCUS tax credit (as defined in subsection 127.44(1)), the clean technology investment tax credit (as defined in subsection 127.45(1)), the clean hydrogen tax credit (as defined in subsection 127.48(1)), the CTM investment tax credit (as defined in subsection 127.49(1)) or the clean electricity investment tax credit (as defined in subsection 127.491(1)) of the taxpayer for the taxation year,(B)the taxpayer’s share of any losses of the partnership for that fiscal period from a business or property, or(C)the taxpayer’s share of(I)the foreign resource pool expenses, if any, incurred by the partnership in that fiscal period,(II)the Canadian exploration expense, if any, incurred by the partnership in that fiscal period,(III)the Canadian development expense, if any, incurred by the partnership in that fiscal period, and(IV)the Canadian oil and gas property expense, if any, incurred by the partnership in that fiscal period.",
      "text_fr": "e)les pertes comme commanditaire subies dans une société de personnes par le contribuable pour les années d’imposition précédant l’année; toutefois, le montant déductible pour l’année au titre d’une perte comme commanditaire ne l’est qu’à concurrence de l’excédent du montant visé au sous-alinéa (i) sur le total visé au sous-alinéa (ii) :(i)la fraction à risques de l’intérêt du contribuable dans la société de personnes, au sens du paragraphe 96(2.2), à la fin du dernier exercice de la société de personnes se terminant au cours de l’année,(ii)le total des montants dont chacun représente :(A)la partie du montant déterminé à l’égard de la société de personnes que les paragraphes 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) ou 127.491(12) prévoient d’ajouter au crédit d’impôt à l’investissement, au crédit d’impôt pour le CUSC (au sens du paragraphe 127.44(1)), au crédit d’impôt à l’investissement dans les technologies propres (au sens du paragraphe 127.45(1)), au crédit d’impôt pour l’hydrogène propre (au sens du paragraphe 127.48(1)), au crédit d’impôt à l’investissement pour la FTP (au sens du paragraphe 127.49(1)) ou au crédit d’impôt à l’investissement pour l’électricité propre (au sens du paragraphe 127.491(1)) du contribuable pour l’année,(B)la part dont le contribuable est tenu des pertes de la société de personnes résultant d’une entreprise ou d’un bien pour le dernier exercice de la société de personnes se terminant au cours de l’année,(C)la part attribuable au contribuable des frais globaux relatifs à des ressources à l’étranger, des frais d’exploration au Canada, des frais d’aménagement au Canada et des frais à l’égard de biens canadiens relatifs au pétrole et au gaz, engagés par la société de personnes au cours de cet exercice.",
      "hash64_en": "7963660755596686413",
      "hash64_fr": "9059651147785225466",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(e)(i)": {
      "path": "111(1)(e)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296887",
      "lims_id_fr": "289457",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(i)the taxpayer’s at-risk amount in respect of the partnership (within the meaning assigned by subsection 96(2.2)) at the end of the last fiscal period of the partnership ending in the taxation year",
      "text_fr": "(i)la fraction à risques de l’intérêt du contribuable dans la société de personnes, au sens du paragraphe 96(2.2), à la fin du dernier exercice de la société de personnes se terminant au cours de l’année,",
      "hash64_en": "7873455965417042503",
      "hash64_fr": "16890190140817217411",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1)(e)(ii)": {
      "path": "111(1)(e)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296889",
      "lims_id_fr": "289458",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(ii)the total of all amounts each of which is(A)the amount required by subsection 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) or 127.491(12) in respect of the partnership to be added in computing the investment tax credit, the CCUS tax credit (as defined in subsection 127.44(1)), the clean technology investment tax credit (as defined in subsection 127.45(1)), the clean hydrogen tax credit (as defined in subsection 127.48(1)), the CTM investment tax credit (as defined in subsection 127.49(1)) or the clean electricity investment tax credit (as defined in subsection 127.491(1)) of the taxpayer for the taxation year,(B)the taxpayer’s share of any losses of the partnership for that fiscal period from a business or property, or(C)the taxpayer’s share of(I)the foreign resource pool expenses, if any, incurred by the partnership in that fiscal period,(II)the Canadian exploration expense, if any, incurred by the partnership in that fiscal period,(III)the Canadian development expense, if any, incurred by the partnership in that fiscal period, and(IV)the Canadian oil and gas property expense, if any, incurred by the partnership in that fiscal period.",
      "text_fr": "(ii)le total des montants dont chacun représente :(A)la partie du montant déterminé à l’égard de la société de personnes que les paragraphes 127(8), 127.44(11), 127.45(8), 127.48(12), 127.49(8) ou 127.491(12) prévoient d’ajouter au crédit d’impôt à l’investissement, au crédit d’impôt pour le CUSC (au sens du paragraphe 127.44(1)), au crédit d’impôt à l’investissement dans les technologies propres (au sens du paragraphe 127.45(1)), au crédit d’impôt pour l’hydrogène propre (au sens du paragraphe 127.48(1)), au crédit d’impôt à l’investissement pour la FTP (au sens du paragraphe 127.49(1)) ou au crédit d’impôt à l’investissement pour l’électricité propre (au sens du paragraphe 127.491(1)) du contribuable pour l’année,(B)la part dont le contribuable est tenu des pertes de la société de personnes résultant d’une entreprise ou d’un bien pour le dernier exercice de la société de personnes se terminant au cours de l’année,(C)la part attribuable au contribuable des frais globaux relatifs à des ressources à l’étranger, des frais d’exploration au Canada, des frais d’aménagement au Canada et des frais à l’égard de biens canadiens relatifs au pétrole et au gaz, engagés par la société de personnes au cours de cet exercice.",
      "hash64_en": "17068852583441351276",
      "hash64_fr": "650451417431624800",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)": {
      "path": "111(1.1)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296897",
      "lims_id_fr": "289462",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(1.1)Notwithstanding paragraph 111(1)(b), the amount that may be deducted under that paragraph in computing a taxpayer’s taxable income for a particular taxation year is the total of(a)the lesser of(i)the amount, if any, determined under paragraph 3(b) in respect of the taxpayer for the particular year, and(ii)the total of all amounts each of which is an amount determined by the formulaA × B/CwhereAis the amount claimed under paragraph 111(1)(b) for the particular year by the taxpayer in respect of a net capital loss for a taxation year (in this paragraph referred to as the “loss year”),Bis the fraction that would be used for the particular year under section 38 in respect of the taxpayer if the taxpayer had a capital loss for the particular year, andCis the fraction required to be used under section 38 in respect of the taxpayer for the loss year;(b)where the taxpayer is an individual, the least of(i)$2,000,(ii)the taxpayer’s pre-1986 capital loss balance for the particular year, and(iii)the amount, if any, by which(A)the amount claimed under paragraph 111(1)(b) in respect of the taxpayer’s net capital losses for the particular yearexceeds(B)the total of the amounts in respect of the taxpayer’s net capital losses that, using the formula in subparagraph 111(1.1)(a)(ii), would be required to be claimed under paragraph 111(1)(b) for the particular year to produce the amount determined under paragraph 111(1.1)(a) for the particular year; and(c)the amount, if any, that the Minister determines to be reasonable in the circumstances for the particular year and after considering the application to the taxpayer of subsections 104(21.6), 130.1(4), 131(1) and 138.1(3.2) as they read in their application to the taxpayer’s last taxation year that began before November 2011.",
      "text_fr": "(1.1)Malgré l’alinéa (1)b), le montant qu’un contribuable peut déduire en application de cet alinéa dans le calcul de son revenu imposable pour une année d’imposition donnée correspond au total des montants suivants :a)le moins élevé des montants suivants :(i)l’excédent calculé selon l’alinéa 3b) à l’égard du contribuable pour l’année donnée,(ii)le total des montants dont chacun représente un montant calculé selon la formule suivante :A × B/Coù :Areprésente le montant dont le contribuable a demandé la déduction pour l’année donnée selon l’alinéa (1)b) au titre d’une perte en capital nette pour une année d’imposition (appelée « année de la perte » au présent alinéa),Bla fraction qui serait utilisée pour l’année donnée pour l’application de l’article 38 en ce qui concerne le contribuable s’il avait subi une perte en capital pour l’année donnée,Cla fraction à utiliser pour l’application de l’article 38 en ce qui concerne le contribuable pour l’année de la perte;b)si le contribuable est un particulier, le moins élevé des montants suivants :(i)2 000 $,(ii)le solde, pour l’année donnée, des pertes en capital subies par le contribuable avant 1986,(iii)l’excédent éventuel du montant visé à la division (A) sur le montant visé à la division (B) :(A)le montant dont le contribuable a demandé la déduction selon l’alinéa (1)b) pour l’année donnée au titre de ses pertes en capital nettes,(B)le total — déterminé au moyen de la formule visée au sous-alinéa a)(ii) — des montants au titre des pertes en capital nettes du contribuable, dont celui-ci devrait demander la déduction pour l’année donnée selon l’alinéa (1)b) afin d’obtenir le montant calculé selon l’alinéa a) pour l’année donnée;c)la somme que le ministre estime raisonnable dans les circonstances pour l’année donnée et compte tenu de l’application au contribuable des paragraphes 104(21.6), 130.1(4), 131(1) et 138.1(3.2), dans leur version applicable à la dernière année d’imposition du contribuable ayant commencé avant novembre 2011.",
      "hash64_en": "13645743948717507485",
      "hash64_fr": "16262449713210409464",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(1.1)(a)": {
      "path": "111(1.1)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296899",
      "lims_id_fr": "289464",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(a)the lesser of(i)the amount, if any, determined under paragraph 3(b) in respect of the taxpayer for the particular year, and(ii)the total of all amounts each of which is an amount determined by the formulaA × B/CwhereAis the amount claimed under paragraph 111(1)(b) for the particular year by the taxpayer in respect of a net capital loss for a taxation year (in this paragraph referred to as the “loss year”),Bis the fraction that would be used for the particular year under section 38 in respect of the taxpayer if the taxpayer had a capital loss for the particular year, andCis the fraction required to be used under section 38 in respect of the taxpayer for the loss year;",
      "text_fr": "a)le moins élevé des montants suivants :(i)l’excédent calculé selon l’alinéa 3b) à l’égard du contribuable pour l’année donnée,(ii)le total des montants dont chacun représente un montant calculé selon la formule suivante :A × B/Coù :Areprésente le montant dont le contribuable a demandé la déduction pour l’année donnée selon l’alinéa (1)b) au titre d’une perte en capital nette pour une année d’imposition (appelée « année de la perte » au présent alinéa),Bla fraction qui serait utilisée pour l’année donnée pour l’application de l’article 38 en ce qui concerne le contribuable s’il avait subi une perte en capital pour l’année donnée,Cla fraction à utiliser pour l’application de l’article 38 en ce qui concerne le contribuable pour l’année de la perte;",
      "hash64_en": "9342982872216626310",
      "hash64_fr": "3157019522706982259",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(1.1)(a)(i)": {
      "path": "111(1.1)(a)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296900",
      "lims_id_fr": "289465",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(i)the amount, if any, determined under paragraph 3(b) in respect of the taxpayer for the particular year, and",
      "text_fr": "(i)l’excédent calculé selon l’alinéa 3b) à l’égard du contribuable pour l’année donnée,",
      "hash64_en": "17213255504555818122",
      "hash64_fr": "4912876002130231150",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)(a)(ii)": {
      "path": "111(1.1)(a)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296901",
      "lims_id_fr": "289466",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(ii)the total of all amounts each of which is an amount determined by the formulaA × B/CwhereAis the amount claimed under paragraph 111(1)(b) for the particular year by the taxpayer in respect of a net capital loss for a taxation year (in this paragraph referred to as the “loss year”),Bis the fraction that would be used for the particular year under section 38 in respect of the taxpayer if the taxpayer had a capital loss for the particular year, andCis the fraction required to be used under section 38 in respect of the taxpayer for the loss year;",
      "text_fr": "(ii)le total des montants dont chacun représente un montant calculé selon la formule suivante :A × B/Coù :Areprésente le montant dont le contribuable a demandé la déduction pour l’année donnée selon l’alinéa (1)b) au titre d’une perte en capital nette pour une année d’imposition (appelée « année de la perte » au présent alinéa),Bla fraction qui serait utilisée pour l’année donnée pour l’application de l’article 38 en ce qui concerne le contribuable s’il avait subi une perte en capital pour l’année donnée,Cla fraction à utiliser pour l’application de l’article 38 en ce qui concerne le contribuable pour l’année de la perte;",
      "hash64_en": "2418147954834467375",
      "hash64_fr": "4276538186617466603",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(1.1)(b)": {
      "path": "111(1.1)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296907",
      "lims_id_fr": "289472",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(b)where the taxpayer is an individual, the least of(i)$2,000,(ii)the taxpayer’s pre-1986 capital loss balance for the particular year, and(iii)the amount, if any, by which(A)the amount claimed under paragraph 111(1)(b) in respect of the taxpayer’s net capital losses for the particular yearexceeds(B)the total of the amounts in respect of the taxpayer’s net capital losses that, using the formula in subparagraph 111(1.1)(a)(ii), would be required to be claimed under paragraph 111(1)(b) for the particular year to produce the amount determined under paragraph 111(1.1)(a) for the particular year; and",
      "text_fr": "b)si le contribuable est un particulier, le moins élevé des montants suivants :(i)2 000 $,(ii)le solde, pour l’année donnée, des pertes en capital subies par le contribuable avant 1986,(iii)l’excédent éventuel du montant visé à la division (A) sur le montant visé à la division (B) :(A)le montant dont le contribuable a demandé la déduction selon l’alinéa (1)b) pour l’année donnée au titre de ses pertes en capital nettes,(B)le total — déterminé au moyen de la formule visée au sous-alinéa a)(ii) — des montants au titre des pertes en capital nettes du contribuable, dont celui-ci devrait demander la déduction pour l’année donnée selon l’alinéa (1)b) afin d’obtenir le montant calculé selon l’alinéa a) pour l’année donnée;",
      "hash64_en": "18297907739400810791",
      "hash64_fr": "6639051768395084376",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)(b)(i)": {
      "path": "111(1.1)(b)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296908",
      "lims_id_fr": "289473",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(i)$2,000,",
      "text_fr": "(i)2 000 $,",
      "hash64_en": "8849192906727506248",
      "hash64_fr": "17817017971444527093",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)(b)(ii)": {
      "path": "111(1.1)(b)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296909",
      "lims_id_fr": "289474",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(ii)the taxpayer’s pre-1986 capital loss balance for the particular year, and",
      "text_fr": "(ii)le solde, pour l’année donnée, des pertes en capital subies par le contribuable avant 1986,",
      "hash64_en": "11306034298577824972",
      "hash64_fr": "4034285564036467673",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)(b)(iii)": {
      "path": "111(1.1)(b)(iii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296910",
      "lims_id_fr": "289475",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(iii)the amount, if any, by which(A)the amount claimed under paragraph 111(1)(b) in respect of the taxpayer’s net capital losses for the particular yearexceeds(B)the total of the amounts in respect of the taxpayer’s net capital losses that, using the formula in subparagraph 111(1.1)(a)(ii), would be required to be claimed under paragraph 111(1)(b) for the particular year to produce the amount determined under paragraph 111(1.1)(a) for the particular year; and",
      "text_fr": "(iii)l’excédent éventuel du montant visé à la division (A) sur le montant visé à la division (B) :(A)le montant dont le contribuable a demandé la déduction selon l’alinéa (1)b) pour l’année donnée au titre de ses pertes en capital nettes,(B)le total — déterminé au moyen de la formule visée au sous-alinéa a)(ii) — des montants au titre des pertes en capital nettes du contribuable, dont celui-ci devrait demander la déduction pour l’année donnée selon l’alinéa (1)b) afin d’obtenir le montant calculé selon l’alinéa a) pour l’année donnée;",
      "hash64_en": "17426789877625737669",
      "hash64_fr": "7901299311506182511",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(1.1)(c)": {
      "path": "111(1.1)(c)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296914",
      "lims_id_fr": "289478",
      "marginal_en": "Net capital losses",
      "marginal_fr": "Pertes en capital nettes",
      "text_en": "(c)the amount, if any, that the Minister determines to be reasonable in the circumstances for the particular year and after considering the application to the taxpayer of subsections 104(21.6), 130.1(4), 131(1) and 138.1(3.2) as they read in their application to the taxpayer’s last taxation year that began before November 2011.",
      "text_fr": "c)la somme que le ministre estime raisonnable dans les circonstances pour l’année donnée et compte tenu de l’application au contribuable des paragraphes 104(21.6), 130.1(4), 131(1) et 138.1(3.2), dans leur version applicable à la dernière année d’imposition du contribuable ayant commencé avant novembre 2011.",
      "hash64_en": "4346626614634141590",
      "hash64_fr": "10802675291544375404",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(2)": {
      "path": "111(2)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296915",
      "lims_id_fr": "289479",
      "marginal_en": "Year of death",
      "marginal_fr": "Pertes en capital nettes en cas de décès",
      "text_en": "(2)Where a taxpayer dies in a taxation year, for the purpose of computing the taxpayer’s taxable income for that year and the immediately preceding taxation year, the following rules apply:(a)paragraph 111(1)(b) shall be read as follows:“111(1)(b)the taxpayer’s net capital losses for all taxation years not claimed for the purpose of computing the taxpayer’s taxable income for any other taxation year;”; and(b)paragraph (1.1)(b) is to be read as follows:“(b)the amount, if any, by which(i)the amount claimed under paragraph (1)(b) in respect of the taxpayer’s net capital losses for the particular yearexceeds the total of(ii)all amounts in respect of the taxpayer’s net capital losses that, using the formula in subparagraph (a)(ii), would be required to be claimed under paragraph (1)(b) for the particular year to produce the amount determined under paragraph (a) for the particular year, and(iii)all amounts each of which is an amount deducted under section 110.6, 110.61 or 110.62 in computing the taxpayer’s taxable income for a taxation year, except to the extent that, where the particular year is the year in which the taxpayer died, the amount, if any, by which the amount determined under subparagraph (i) in respect of the taxpayer for the immediately preceding taxation year exceeds the amount so determined under subparagraph (ii).”",
      "text_fr": "(2)En cas de décès d’un contribuable, les règles suivantes s’appliquent au calcul du revenu imposable du contribuable pour l’année d’imposition au cours de laquelle il est décédé et pour l’année d’imposition précédente :a)l’alinéa (1)b) est remplacé par ce qui suit :« b)les pertes en capital nettes pour les années d’imposition dont le contribuable n’a pas demandé la déduction pour le calcul de son revenu imposable pour une autre année d’imposition; »b)l’alinéa (1.1)b) est remplacé par ce qui suit :« b)l’excédent éventuel :(i)du montant dont le contribuable a demandé la déduction au titre de ses pertes en capital nettes selon l’alinéa (1)b) pour l’année donnée,sur le total des montants suivants :(ii)l’ensemble — déterminé au moyen de la formule visée au sous-alinéa a)(ii) — des montants au titre des pertes en capital nettes du contribuable, dont celui-ci devrait demander la déduction pour l’année donnée selon l’alinéa (1)b) afin d’obtenir le montant calculé selon l’alinéa a) pour l’année donnée,(iii)l’ensemble des montants dont chacun représente un montant que le contribuable a déduit en application des articles 110.6, 110.61 ou 110.62 dans le calcul de son revenu imposable pour une année d’imposition, sauf dans la mesure où, l’année donnée étant l’année du décès du contribuable, l’excédent du montant calculé selon le sous-alinéa (i) à l’égard du contribuable pour l’année d’imposition précédente dépasse le montant ainsi déterminé selon le sous-alinéa (ii). »",
      "hash64_en": "3739015572554559666",
      "hash64_fr": "8242105764026781123",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(2)(a)": {
      "path": "111(2)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296917",
      "lims_id_fr": "289481",
      "marginal_en": "Year of death",
      "marginal_fr": "Pertes en capital nettes en cas de décès",
      "text_en": "(a)paragraph 111(1)(b) shall be read as follows:“111(1)(b)the taxpayer’s net capital losses for all taxation years not claimed for the purpose of computing the taxpayer’s taxable income for any other taxation year;”; and",
      "text_fr": "a)l’alinéa (1)b) est remplacé par ce qui suit :« b)les pertes en capital nettes pour les années d’imposition dont le contribuable n’a pas demandé la déduction pour le calcul de son revenu imposable pour une autre année d’imposition; »",
      "hash64_en": "16633412294556719032",
      "hash64_fr": "3725019977843503979",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(2)(b)": {
      "path": "111(2)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1568888",
      "lims_id_fr": "1556637",
      "marginal_en": "Year of death",
      "marginal_fr": "Pertes en capital nettes en cas de décès",
      "text_en": "(b)paragraph (1.1)(b) is to be read as follows:“(b)the amount, if any, by which(i)the amount claimed under paragraph (1)(b) in respect of the taxpayer’s net capital losses for the particular yearexceeds the total of(ii)all amounts in respect of the taxpayer’s net capital losses that, using the formula in subparagraph (a)(ii), would be required to be claimed under paragraph (1)(b) for the particular year to produce the amount determined under paragraph (a) for the particular year, and(iii)all amounts each of which is an amount deducted under section 110.6, 110.61 or 110.62 in computing the taxpayer’s taxable income for a taxation year, except to the extent that, where the particular year is the year in which the taxpayer died, the amount, if any, by which the amount determined under subparagraph (i) in respect of the taxpayer for the immediately preceding taxation year exceeds the amount so determined under subparagraph (ii).”",
      "text_fr": "b)l’alinéa (1.1)b) est remplacé par ce qui suit :« b)l’excédent éventuel :(i)du montant dont le contribuable a demandé la déduction au titre de ses pertes en capital nettes selon l’alinéa (1)b) pour l’année donnée,sur le total des montants suivants :(ii)l’ensemble — déterminé au moyen de la formule visée au sous-alinéa a)(ii) — des montants au titre des pertes en capital nettes du contribuable, dont celui-ci devrait demander la déduction pour l’année donnée selon l’alinéa (1)b) afin d’obtenir le montant calculé selon l’alinéa a) pour l’année donnée,(iii)l’ensemble des montants dont chacun représente un montant que le contribuable a déduit en application des articles 110.6, 110.61 ou 110.62 dans le calcul de son revenu imposable pour une année d’imposition, sauf dans la mesure où, l’année donnée étant l’année du décès du contribuable, l’excédent du montant calculé selon le sous-alinéa (i) à l’égard du contribuable pour l’année d’imposition précédente dépasse le montant ainsi déterminé selon le sous-alinéa (ii). »",
      "hash64_en": "9828358662311551097",
      "hash64_fr": "15578643713644432709",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "111(3)": {
      "path": "111(3)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296929",
      "lims_id_fr": "289493",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(3)For the purposes of subsection (1),(a)an amount in respect of a non-capital loss, restricted interest and financing expense, restricted farm loss, farm loss or limited partnership loss, as the case may be, for a taxation year is deductible, and an amount in respect of a net capital loss for a taxation year may be claimed, in computing the taxable income of a taxpayer for a particular taxation year only to the extent that it exceeds the total of(i)amounts deducted under this section in respect of that non-capital loss, restricted interest and financing expense, restricted farm loss, farm loss or limited partnership loss in computing taxable income (or, in the case of a restricted interest and financing expense, in computing a non-capital loss) for taxation years preceding the particular taxation year,(i.1)the amount that was claimed under paragraph 111(1)(b) in respect of that net capital loss for taxation years preceding the particular taxation year,(ii)amounts claimed in respect of that loss under paragraph 186(1)(c) for the year in which the loss was incurred or under paragraph 186(1)(d) for the particular taxation year and taxation years preceding the particular taxation year, and(iii)amounts claimed in respect of that limited partnership loss in computing taxable income for taxation years preceding the particular taxation year to the extent that subsection 18.2(2) denied a deduction in respect of those amounts for the preceding taxation year; and(b)no amount is deductible in respect of a non-capital loss, restricted interest and financing expense, net capital loss, restricted farm loss, farm loss or limited partnership loss, as the case may be, for a taxation year until(i)in the case of a non-capital loss, the deductible non-capital losses,(i.1)in the case of a restricted interest and financing expense, the restricted interest and financing expenses,(ii)in the case of a net capital loss, the deductible net capital losses,(iii)in the case of a restricted farm loss, the deductible restricted farm losses,(iv)in the case of a farm loss, the deductible farm losses, and(v)in the case of a limited partnership loss, the deductible limited partnership losses,for preceding taxation years have been deducted.",
      "text_fr": "(3)Pour l’application du paragraphe (1) :a)une somme au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte, d’une perte agricole restreinte, d’une perte agricole ou d’une perte comme commanditaire pour une année d’imposition n’est déductible, et la déduction d’une somme au titre d’une perte en capital nette pour une année d’imposition ne peut être demandée, dans le calcul du revenu imposable d’un contribuable pour une année d’imposition donnée que dans la mesure où la somme dépasse le total des montants suivants :(i)les sommes déduites selon le présent article, au titre de cette perte autre qu’une perte en capital, de cette dépense d’intérêts et de financement restreinte, de cette perte agricole restreinte, perte agricole ou perte comme commanditaire, dans le calcul du revenu imposable (ou, dans le cas d’une dépense d’intérêts et de financement restreinte, dans le calcul d’une perte autre qu’une perte en capital) pour les années d’imposition antérieures à l’année donnée,(i.1)le montant demandé en déduction selon l’alinéa (1)b) au titre de cette perte en capital nette pour les années d’imposition antérieures à l’année donnée,(ii)les sommes réclamées au titre de cette perte en vertu de l’alinéa 186(1)c) pour l’année au cours de laquelle la perte a été subie ou en vertu de l’alinéa 186(1)d) pour l’année d’imposition donnée et les années d’imposition antérieures à l’année d’imposition donnée,(iii)les sommes demandées relativement à cette perte comme commanditaire dans le calcul du revenu imposable pour les années d’imposition précédant l’année d’imposition donnée dans la mesure où le paragraphe 18.2(2) a refusé une déduction relativement à ces sommes pour l’année d’imposition précédente;b)aucune somme n’est déductible au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte, d’une perte en capital nette, d’une perte agricole restreinte, d’une perte agricole ou d’une perte comme commanditaire pour une année d’imposition avant que :(i)dans le cas d’une perte autre qu’une perte en capital, les pertes autres que les pertes en capital déductibles,(i.1)dans le cas d’une dépense d’intérêts et de financement restreinte, les dépenses d’intérêts et de financement restreintes,(ii)dans le cas d’une perte en capital nette, les pertes en capital nettes déductibles,(iii)dans le",
      "hash64_en": "5764331377916797721",
      "hash64_fr": "5637676886501308442",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(a)": {
      "path": "111(3)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296931",
      "lims_id_fr": "289495",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(a)an amount in respect of a non-capital loss, restricted interest and financing expense, restricted farm loss, farm loss or limited partnership loss, as the case may be, for a taxation year is deductible, and an amount in respect of a net capital loss for a taxation year may be claimed, in computing the taxable income of a taxpayer for a particular taxation year only to the extent that it exceeds the total of(i)amounts deducted under this section in respect of that non-capital loss, restricted interest and financing expense, restricted farm loss, farm loss or limited partnership loss in computing taxable income (or, in the case of a restricted interest and financing expense, in computing a non-capital loss) for taxation years preceding the particular taxation year,(i.1)the amount that was claimed under paragraph 111(1)(b) in respect of that net capital loss for taxation years preceding the particular taxation year,(ii)amounts claimed in respect of that loss under paragraph 186(1)(c) for the year in which the loss was incurred or under paragraph 186(1)(d) for the particular taxation year and taxation years preceding the particular taxation year, and(iii)amounts claimed in respect of that limited partnership loss in computing taxable income for taxation years preceding the particular taxation year to the extent that subsection 18.2(2) denied a deduction in respect of those amounts for the preceding taxation year; and",
      "text_fr": "a)une somme au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte, d’une perte agricole restreinte, d’une perte agricole ou d’une perte comme commanditaire pour une année d’imposition n’est déductible, et la déduction d’une somme au titre d’une perte en capital nette pour une année d’imposition ne peut être demandée, dans le calcul du revenu imposable d’un contribuable pour une année d’imposition donnée que dans la mesure où la somme dépasse le total des montants suivants :(i)les sommes déduites selon le présent article, au titre de cette perte autre qu’une perte en capital, de cette dépense d’intérêts et de financement restreinte, de cette perte agricole restreinte, perte agricole ou perte comme commanditaire, dans le calcul du revenu imposable (ou, dans le cas d’une dépense d’intérêts et de financement restreinte, dans le calcul d’une perte autre qu’une perte en capital) pour les années d’imposition antérieures à l’année donnée,(i.1)le montant demandé en déduction selon l’alinéa (1)b) au titre de cette perte en capital nette pour les années d’imposition antérieures à l’année donnée,(ii)les sommes réclamées au titre de cette perte en vertu de l’alinéa 186(1)c) pour l’année au cours de laquelle la perte a été subie ou en vertu de l’alinéa 186(1)d) pour l’année d’imposition donnée et les années d’imposition antérieures à l’année d’imposition donnée,(iii)les sommes demandées relativement à cette perte comme commanditaire dans le calcul du revenu imposable pour les années d’imposition précédant l’année d’imposition donnée dans la mesure où le paragraphe 18.2(2) a refusé une déduction relativement à ces sommes pour l’année d’imposition précédente;",
      "hash64_en": "7578119919850394963",
      "hash64_fr": "4325345239321067297",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(a)(i)": {
      "path": "111(3)(a)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480073",
      "lims_id_fr": "1466889",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(i)amounts deducted under this section in respect of that non-capital loss, restricted interest and financing expense, restricted farm loss, farm loss or limited partnership loss in computing taxable income (or, in the case of a restricted interest and financing expense, in computing a non-capital loss) for taxation years preceding the particular taxation year,",
      "text_fr": "(i)les sommes déduites selon le présent article, au titre de cette perte autre qu’une perte en capital, de cette dépense d’intérêts et de financement restreinte, de cette perte agricole restreinte, perte agricole ou perte comme commanditaire, dans le calcul du revenu imposable (ou, dans le cas d’une dépense d’intérêts et de financement restreinte, dans le calcul d’une perte autre qu’une perte en capital) pour les années d’imposition antérieures à l’année donnée,",
      "hash64_en": "17495995232925878436",
      "hash64_fr": "18393838669610854613",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": []
    },
    "111(3)(a)(i.1)": {
      "path": "111(3)(a)(i.1)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480052",
      "lims_id_fr": "289497",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(i.1)the amount that was claimed under paragraph 111(1)(b) in respect of that net capital loss for taxation years preceding the particular taxation year,",
      "text_fr": "(i.1)le montant demandé en déduction selon l’alinéa (1)b) au titre de cette perte en capital nette pour les années d’imposition antérieures à l’année donnée,",
      "hash64_en": "7095489051902857566",
      "hash64_fr": "8759655762247482419",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": []
    },
    "111(3)(a)(ii)": {
      "path": "111(3)(a)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296934",
      "lims_id_fr": "1466890",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(ii)amounts claimed in respect of that loss under paragraph 186(1)(c) for the year in which the loss was incurred or under paragraph 186(1)(d) for the particular taxation year and taxation years preceding the particular taxation year, and",
      "text_fr": "(ii)les sommes réclamées au titre de cette perte en vertu de l’alinéa 186(1)c) pour l’année au cours de laquelle la perte a été subie ou en vertu de l’alinéa 186(1)d) pour l’année d’imposition donnée et les années d’imposition antérieures à l’année d’imposition donnée,",
      "hash64_en": "9755454582632033877",
      "hash64_fr": "14516077592553543815",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(a)(iii)": {
      "path": "111(3)(a)(iii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480053",
      "lims_id_fr": "1466888",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(iii)amounts claimed in respect of that limited partnership loss in computing taxable income for taxation years preceding the particular taxation year to the extent that subsection 18.2(2) denied a deduction in respect of those amounts for the preceding taxation year; and",
      "text_fr": "(iii)les sommes demandées relativement à cette perte comme commanditaire dans le calcul du revenu imposable pour les années d’imposition précédant l’année d’imposition donnée dans la mesure où le paragraphe 18.2(2) a refusé une déduction relativement à ces sommes pour l’année d’imposition précédente;",
      "hash64_en": "11419858560450145901",
      "hash64_fr": "3079423292509757925",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": []
    },
    "111(3)(b)": {
      "path": "111(3)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296935",
      "lims_id_fr": "289499",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(b)no amount is deductible in respect of a non-capital loss, restricted interest and financing expense, net capital loss, restricted farm loss, farm loss or limited partnership loss, as the case may be, for a taxation year until(i)in the case of a non-capital loss, the deductible non-capital losses,(i.1)in the case of a restricted interest and financing expense, the restricted interest and financing expenses,(ii)in the case of a net capital loss, the deductible net capital losses,(iii)in the case of a restricted farm loss, the deductible restricted farm losses,(iv)in the case of a farm loss, the deductible farm losses, and(v)in the case of a limited partnership loss, the deductible limited partnership losses,for preceding taxation years have been deducted.",
      "text_fr": "b)aucune somme n’est déductible au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte, d’une perte en capital nette, d’une perte agricole restreinte, d’une perte agricole ou d’une perte comme commanditaire pour une année d’imposition avant que :(i)dans le cas d’une perte autre qu’une perte en capital, les pertes autres que les pertes en capital déductibles,(i.1)dans le cas d’une dépense d’intérêts et de financement restreinte, les dépenses d’intérêts et de financement restreintes,(ii)dans le cas d’une perte en capital nette, les pertes en capital nettes déductibles,(iii)dans le cas d’une perte agricole restreinte, les pertes agricoles restreintes déductibles,(iv)dans le cas d’une perte agricole, les pertes agricoles déductibles,(v)dans le cas d’une perte comme commanditaire, les pertes comme commanditaire déductibles,pour les années d’imposition antérieures n’aient été déduites.",
      "hash64_en": "8719593851744459150",
      "hash64_fr": "3882485319699035908",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(b)(i)": {
      "path": "111(3)(b)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296936",
      "lims_id_fr": "289500",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(i)in the case of a non-capital loss, the deductible non-capital losses,",
      "text_fr": "(i)dans le cas d’une perte autre qu’une perte en capital, les pertes autres que les pertes en capital déductibles,",
      "hash64_en": "11513558006329765962",
      "hash64_fr": "15368335225473471361",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(b)(i.1)": {
      "path": "111(3)(b)(i.1)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480055",
      "lims_id_fr": "1466892",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(i.1)in the case of a restricted interest and financing expense, the restricted interest and financing expenses,",
      "text_fr": "(i.1)dans le cas d’une dépense d’intérêts et de financement restreinte, les dépenses d’intérêts et de financement restreintes,",
      "hash64_en": "6725401708610171201",
      "hash64_fr": "9755298659564867497",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": []
    },
    "111(3)(b)(ii)": {
      "path": "111(3)(b)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296937",
      "lims_id_fr": "289501",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(ii)in the case of a net capital loss, the deductible net capital losses,",
      "text_fr": "(ii)dans le cas d’une perte en capital nette, les pertes en capital nettes déductibles,",
      "hash64_en": "2363912870203894340",
      "hash64_fr": "18094084710438053261",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(b)(iii)": {
      "path": "111(3)(b)(iii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296938",
      "lims_id_fr": "289502",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(iii)in the case of a restricted farm loss, the deductible restricted farm losses,",
      "text_fr": "(iii)dans le cas d’une perte agricole restreinte, les pertes agricoles restreintes déductibles,",
      "hash64_en": "11010875076776813951",
      "hash64_fr": "10895217660007798220",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(b)(iv)": {
      "path": "111(3)(b)(iv)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296939",
      "lims_id_fr": "289503",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(iv)in the case of a farm loss, the deductible farm losses, and",
      "text_fr": "(iv)dans le cas d’une perte agricole, les pertes agricoles déductibles,",
      "hash64_en": "11616238223330203869",
      "hash64_fr": "12988920408313212497",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(3)(b)(v)": {
      "path": "111(3)(b)(v)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296940",
      "lims_id_fr": "289504",
      "marginal_en": "Limitation on deductibility",
      "marginal_fr": "Restriction des déductions",
      "text_en": "(v)in the case of a limited partnership loss, the deductible limited partnership losses,",
      "text_fr": "(v)dans le cas d’une perte comme commanditaire, les pertes comme commanditaire déductibles,",
      "hash64_en": "10371138371682309246",
      "hash64_fr": "11758458407814006453",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)": {
      "path": "111(4)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296942",
      "lims_id_fr": "289506",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(4)Notwithstanding subsection (1), and subject to subsection (5.5), if at any time (in this subsection referred to as “that time”) a taxpayer is subject to a loss restriction event,(a)no amount in respect of a net capital loss for a taxation year that ended before that time is deductible in computing the taxpayer’s taxable income for a taxation year that ends after that time;(b)no amount in respect of a net capital loss for a taxation year that ends after that time is deductible in computing the taxpayer’s taxable income for a taxation year that ends before that time;(c)in computing the adjusted cost base to the taxpayer at and after that time of each capital property, other than a depreciable property, of the taxpayer immediately before that time, there is to be deducted the amount, if any, by which the adjusted cost base to the taxpayer of the property immediately before that time exceeds its fair market value immediately before that time;(d)each amount required by paragraph (c) to be deducted in computing the adjusted cost base to the taxpayer of a property is deemed to be a capital loss of the taxpayer for the taxation year that ended immediately before that time from the disposition of the property;(e)if the taxpayer designates — in its return of income under this Part for the taxation year that ended immediately before that time or in a prescribed form filed with the Minister on or before the day that is 90 days after the day on which a notice of assessment of tax payable for the year or notification that no tax is payable for the year is sent to the taxpayer — a property that was a capital property of the taxpayer immediately before that time (other than a property in respect of which an amount would, but for this paragraph, be required by paragraph (c) to be deducted in computing its adjusted cost base to the taxpayer or a depreciable property of a prescribed class to which, but for this paragraph, subsection (5.1) would apply),(i)the taxpayer is deemed to have disposed of the property at the time that is immediately before the time that is immediately before that time for proceeds of disposition equal to the lesser of(A)the fair market value of the property immediately before that time, and(B)the greater of the adjusted cost base to the taxpayer of the property immediately before the disposition and such amount as is designated by the taxpayer in re",
      "text_fr": "(4)Malgré le paragraphe (1), sous réserve du paragraphe (5.5), dans le cas où un contribuable est assujetti à un fait lié à la restriction de pertes à un moment donné, les règles ci-après s’appliquent :a)aucune somme au titre d’une perte en capital nette pour une année d’imposition s’étant terminée avant ce moment n’est déductible dans le calcul du revenu imposable du contribuable pour une année d’imposition se terminant après ce moment;b)aucune somme au titre d’une perte en capital nette pour une année d’imposition se terminant après ce moment n’est déductible dans le calcul du revenu imposable du contribuable pour une année d’imposition s’étant terminée avant ce moment;c)l’excédent éventuel du prix de base rajusté pour le contribuable, immédiatement avant ce moment, de chaque immobilisation (sauf un bien amortissable) lui appartenant immédiatement avant ce moment sur la juste valeur marchande de l’immobilisation immédiatement avant ce moment est à déduire dans le calcul du prix de base rajusté de l’immobilisation pour le contribuable à ce moment et par la suite;d)cet excédent est réputé être une perte en capital du contribuable provenant de la disposition de l’immobilisation pour l’année d’imposition s’étant terminée immédiatement avant ce moment;e)si le contribuable désigne — dans sa déclaration de revenu produite en vertu de la présente partie pour l’année d’imposition s’étant terminée immédiatement avant ce moment ou sur le formulaire prescrit présenté au ministre au plus tard le quatre-vingt-dixième jour suivant l’envoi au contribuable d’un avis de cotisation concernant l’impôt payable pour l’année ou d’un avis portant qu’aucun impôt n’est payable pour l’année — un bien qui était une immobilisation lui appartenant immédiatement avant ce moment (sauf un bien pour lequel une somme serait à déduire en application de l’alinéa c), en l’absence du présent alinéa, dans le calcul de son prix de base rajusté pour le contribuable ou un bien amortissable d’une catégorie prescrite auquel le paragraphe (5.1) s’appliquerait en l’absence du présent alinéa) :(i)le contribuable est réputé avoir disposé du bien immédiatement avant le moment qui est immédiatement avant le moment donné pour un produit de disposition égal à la moins élevée des sommes suivantes :(A)la juste valeur marchande du bien immédiatement avant le moment donné,(B)son prix de base rajusté pour le cont",
      "hash64_en": "1957487567735947965",
      "hash64_fr": "17469718178973147084",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(a)": {
      "path": "111(4)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296944",
      "lims_id_fr": "289508",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(a)no amount in respect of a net capital loss for a taxation year that ended before that time is deductible in computing the taxpayer’s taxable income for a taxation year that ends after that time;",
      "text_fr": "a)aucune somme au titre d’une perte en capital nette pour une année d’imposition s’étant terminée avant ce moment n’est déductible dans le calcul du revenu imposable du contribuable pour une année d’imposition se terminant après ce moment;",
      "hash64_en": "3860602962802629517",
      "hash64_fr": "14188762527591147058",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(b)": {
      "path": "111(4)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296945",
      "lims_id_fr": "289509",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(b)no amount in respect of a net capital loss for a taxation year that ends after that time is deductible in computing the taxpayer’s taxable income for a taxation year that ends before that time;",
      "text_fr": "b)aucune somme au titre d’une perte en capital nette pour une année d’imposition se terminant après ce moment n’est déductible dans le calcul du revenu imposable du contribuable pour une année d’imposition s’étant terminée avant ce moment;",
      "hash64_en": "4573492727128120923",
      "hash64_fr": "15531803635995467991",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(c)": {
      "path": "111(4)(c)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296946",
      "lims_id_fr": "289510",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(c)in computing the adjusted cost base to the taxpayer at and after that time of each capital property, other than a depreciable property, of the taxpayer immediately before that time, there is to be deducted the amount, if any, by which the adjusted cost base to the taxpayer of the property immediately before that time exceeds its fair market value immediately before that time;",
      "text_fr": "c)l’excédent éventuel du prix de base rajusté pour le contribuable, immédiatement avant ce moment, de chaque immobilisation (sauf un bien amortissable) lui appartenant immédiatement avant ce moment sur la juste valeur marchande de l’immobilisation immédiatement avant ce moment est à déduire dans le calcul du prix de base rajusté de l’immobilisation pour le contribuable à ce moment et par la suite;",
      "hash64_en": "2796371845867878976",
      "hash64_fr": "15541006461250386409",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(d)": {
      "path": "111(4)(d)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296947",
      "lims_id_fr": "289511",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(d)each amount required by paragraph (c) to be deducted in computing the adjusted cost base to the taxpayer of a property is deemed to be a capital loss of the taxpayer for the taxation year that ended immediately before that time from the disposition of the property;",
      "text_fr": "d)cet excédent est réputé être une perte en capital du contribuable provenant de la disposition de l’immobilisation pour l’année d’imposition s’étant terminée immédiatement avant ce moment;",
      "hash64_en": "7227024970769735284",
      "hash64_fr": "382131443723964522",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(e)": {
      "path": "111(4)(e)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296948",
      "lims_id_fr": "289512",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(e)if the taxpayer designates — in its return of income under this Part for the taxation year that ended immediately before that time or in a prescribed form filed with the Minister on or before the day that is 90 days after the day on which a notice of assessment of tax payable for the year or notification that no tax is payable for the year is sent to the taxpayer — a property that was a capital property of the taxpayer immediately before that time (other than a property in respect of which an amount would, but for this paragraph, be required by paragraph (c) to be deducted in computing its adjusted cost base to the taxpayer or a depreciable property of a prescribed class to which, but for this paragraph, subsection (5.1) would apply),(i)the taxpayer is deemed to have disposed of the property at the time that is immediately before the time that is immediately before that time for proceeds of disposition equal to the lesser of(A)the fair market value of the property immediately before that time, and(B)the greater of the adjusted cost base to the taxpayer of the property immediately before the disposition and such amount as is designated by the taxpayer in respect of the property,(ii)subject to subparagraph (iii), the taxpayer is deemed to have reacquired the property at that time at a cost equal to those proceeds of disposition, and(iii)if the property is depreciable property of the taxpayer the capital cost of which to the taxpayer immediately before the disposition exceeds those proceeds of disposition, for the purposes of sections 13 and 20 and any regulations made for the purposes of paragraph 20(1)(a),(A)the capital cost of the property to the taxpayer at that time is deemed to be the amount that was its capital cost immediately before the disposition, and(B)the excess is deemed to have been allowed to the taxpayer in respect of the property under regulations made for the purposes of paragraph 20(1)(a) in computing the taxpayer’s income for taxation years that ended before that time; and",
      "text_fr": "e)si le contribuable désigne — dans sa déclaration de revenu produite en vertu de la présente partie pour l’année d’imposition s’étant terminée immédiatement avant ce moment ou sur le formulaire prescrit présenté au ministre au plus tard le quatre-vingt-dixième jour suivant l’envoi au contribuable d’un avis de cotisation concernant l’impôt payable pour l’année ou d’un avis portant qu’aucun impôt n’est payable pour l’année — un bien qui était une immobilisation lui appartenant immédiatement avant ce moment (sauf un bien pour lequel une somme serait à déduire en application de l’alinéa c), en l’absence du présent alinéa, dans le calcul de son prix de base rajusté pour le contribuable ou un bien amortissable d’une catégorie prescrite auquel le paragraphe (5.1) s’appliquerait en l’absence du présent alinéa) :(i)le contribuable est réputé avoir disposé du bien immédiatement avant le moment qui est immédiatement avant le moment donné pour un produit de disposition égal à la moins élevée des sommes suivantes :(A)la juste valeur marchande du bien immédiatement avant le moment donné,(B)son prix de base rajusté pour le contribuable immédiatement avant la disposition ou, si elle est plus élevée, la somme qu’il a désignée relativement au bien,(ii)sous réserve du sous-alinéa (iii), le contribuable est réputé avoir acquis le bien de nouveau au moment donné à un coût égal à ce produit de disposition,(iii)si le bien est un bien amortissable du contribuable dont le coût en capital, pour lui, immédiatement avant la disposition excède ce produit de disposition, pour l’application des articles 13 et 20 et des dispositions réglementaires prises pour l’application de l’alinéa 20(1)a) :(A)le coût en capital du bien pour le contribuable au moment donné est réputé être le montant qui correspondait à son coût en capital immédiatement avant la disposition,(B)la déduction de l’excédent par le contribuable est réputée avoir été autorisée relativement au bien selon les dispositions réglementaires prises pour l’application de l’alinéa 20(1)a) dans le calcul de son revenu pour les années d’imposition s’étant terminées avant le moment donné;",
      "hash64_en": "17246306888881705952",
      "hash64_fr": "5233937154023682855",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(e)(i)": {
      "path": "111(4)(e)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296949",
      "lims_id_fr": "289513",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(i)the taxpayer is deemed to have disposed of the property at the time that is immediately before the time that is immediately before that time for proceeds of disposition equal to the lesser of(A)the fair market value of the property immediately before that time, and(B)the greater of the adjusted cost base to the taxpayer of the property immediately before the disposition and such amount as is designated by the taxpayer in respect of the property,",
      "text_fr": "(i)le contribuable est réputé avoir disposé du bien immédiatement avant le moment qui est immédiatement avant le moment donné pour un produit de disposition égal à la moins élevée des sommes suivantes :(A)la juste valeur marchande du bien immédiatement avant le moment donné,(B)son prix de base rajusté pour le contribuable immédiatement avant la disposition ou, si elle est plus élevée, la somme qu’il a désignée relativement au bien,",
      "hash64_en": "10579435110375319179",
      "hash64_fr": "16622828333724588254",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(e)(ii)": {
      "path": "111(4)(e)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296952",
      "lims_id_fr": "289516",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(ii)subject to subparagraph (iii), the taxpayer is deemed to have reacquired the property at that time at a cost equal to those proceeds of disposition, and",
      "text_fr": "(ii)sous réserve du sous-alinéa (iii), le contribuable est réputé avoir acquis le bien de nouveau au moment donné à un coût égal à ce produit de disposition,",
      "hash64_en": "16934876566008436695",
      "hash64_fr": "11094610174426472822",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(e)(iii)": {
      "path": "111(4)(e)(iii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296953",
      "lims_id_fr": "289517",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(iii)if the property is depreciable property of the taxpayer the capital cost of which to the taxpayer immediately before the disposition exceeds those proceeds of disposition, for the purposes of sections 13 and 20 and any regulations made for the purposes of paragraph 20(1)(a),(A)the capital cost of the property to the taxpayer at that time is deemed to be the amount that was its capital cost immediately before the disposition, and(B)the excess is deemed to have been allowed to the taxpayer in respect of the property under regulations made for the purposes of paragraph 20(1)(a) in computing the taxpayer’s income for taxation years that ended before that time; and",
      "text_fr": "(iii)si le bien est un bien amortissable du contribuable dont le coût en capital, pour lui, immédiatement avant la disposition excède ce produit de disposition, pour l’application des articles 13 et 20 et des dispositions réglementaires prises pour l’application de l’alinéa 20(1)a) :(A)le coût en capital du bien pour le contribuable au moment donné est réputé être le montant qui correspondait à son coût en capital immédiatement avant la disposition,(B)la déduction de l’excédent par le contribuable est réputée avoir été autorisée relativement au bien selon les dispositions réglementaires prises pour l’application de l’alinéa 20(1)a) dans le calcul de son revenu pour les années d’imposition s’étant terminées avant le moment donné;",
      "hash64_en": "12296838452283036687",
      "hash64_fr": "16161600573790230060",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(4)(f)": {
      "path": "111(4)(f)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296956",
      "lims_id_fr": "289520",
      "marginal_en": "Loss restriction event — capital losses",
      "marginal_fr": "Fait lié à la restriction de pertes — pertes en capital",
      "text_en": "(f)for the purposes of the definition capital dividend account in subsection 89(1), each amount that because of paragraph (d) or (e) is a capital loss or gain of the taxpayer from a disposition of a property for the taxation year that ended immediately before that time is deemed to be a capital loss or gain, as the case may be, of the taxpayer from the disposition of the property immediately before the time that a capital property of the taxpayer in respect of which paragraph (e) would be applicable would be deemed by that paragraph to have been disposed of by the taxpayer.",
      "text_fr": "f)pour l’application de la définition de compte de dividendes en capital au paragraphe 89(1), chaque somme qui constitue, par l’effet des alinéas d) ou e), une perte en capital ou un gain en capital du contribuable provenant de la disposition d’un bien pour l’année d’imposition s’étant terminée immédiatement avant le moment donné est réputée être une perte en capital ou un gain en capital, selon le cas, du contribuable provenant de la disposition du bien immédiatement avant le moment où le contribuable serait réputé, en vertu de l’alinéa e), avoir disposé d’une immobilisation à laquelle cet alinéa serait applicable.",
      "hash64_en": "13978911325746180142",
      "hash64_fr": "8391582090513687648",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)": {
      "path": "111(5)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296957",
      "lims_id_fr": "289521",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(5)If at any time a taxpayer is subject to a loss restriction event,(a)no amount in respect of the taxpayer’s non-capital loss, restricted interest and financing expense or farm loss for a taxation year that ended before that time is deductible by the taxpayer for a taxation year that ends after that time, except that the portion of the taxpayer’s non-capital loss, restricted interest and financing expense or farm loss, as the case may be, for a taxation year that ended before that time as may reasonably be regarded as the taxpayer’s loss from carrying on a business or the taxpayer’s expense or loss incurred in the course of carrying on a business, as the case may be, and, if a business was carried on by the taxpayer in that year, the portion of the non-capital loss as may reasonably be regarded as being in respect of an amount deductible under paragraph 110(1)(k) in computing the taxpayer’s taxable income for that year is deductible by the taxpayer for a particular taxation year that ends after that time(i)only if that business was carried on by the taxpayer for profit or with a reasonable expectation of profit throughout the particular year, and(ii)only to the extent of the total of the taxpayer’s income for the particular year from(A)that business, and(B)if properties were sold, leased, rented or developed or services rendered in the course of carrying on that business before that time, any other business substantially all the income of which was derived from the sale, leasing, rental or development, as the case may be, of similar properties or the rendering of similar services; and(b)no amount in respect of the taxpayer’s non-capital loss or farm loss for a taxation year that ends after that time is deductible by the taxpayer for a taxation year that ended before that time, except that the portion of the taxpayer’s non-capital loss or farm loss, as the case may be, for a taxation year that ended after that time as may reasonably be regarded as the taxpayer’s loss from carrying on a business and, if a business was carried on by the taxpayer in that year, the portion of the non-capital loss as may reasonably be regarded as being in respect of an amount deductible under paragraph 110(1)(k) in computing the taxpayer’s taxable income for that year is deductible by the taxpayer for a particular taxation year that ends before that time(i)only if throughout the ",
      "text_fr": "(5)Si à un moment donné un contribuable est assujetti à un fait lié à la restriction de pertes :a)aucune somme au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte ou d’une perte agricole pour une année d’imposition s’étant terminée avant ce moment n’est déductible par le contribuable pour une année d’imposition se terminant après ce moment; toutefois, la partie de la perte autre qu’une perte en capital, de la dépense d’intérêts et de financement restreinte ou de la perte agricole, selon le cas, du contribuable pour une année d’imposition s’étant terminée avant ce moment qu’il est raisonnable de considérer comme étant la perte du contribuable provenant de l’exploitation d’une entreprise ou la dépense engagée ou la perte subie par le contribuable dans le cadre de l’exploitation d’une entreprise, selon le cas, et, si le contribuable exploitait une entreprise au cours de cette année, la partie de la perte autre qu’une perte en capital qu’il est raisonnable de considérer comme se rapportant à une somme déductible en application de l’alinéa 110(1)k) dans le calcul de son revenu imposable pour l’année, ne sont déductibles par le contribuable pour une année d’imposition donnée se terminant après ce moment :(i)que si le contribuable a exploité cette entreprise à profit ou dans une attente raisonnable de profit tout au long de l’année donnée,(ii)concurrence du total du revenu du contribuable pour l’année donnée provenant :(A)de cette entreprise,(B)si des biens ont été vendus, loués ou mis en valeur, ou des services rendus, dans le cadre de l’exploitation de cette entreprise avant ce moment, de toute autre entreprise dont la presque totalité du revenu est dérivée de la vente, de la location ou de la mise en valeur, selon le cas, de biens semblables ou de la prestation de services semblables;b)aucune somme au titre d’une perte autre qu’une perte en capital ou d’une perte agricole pour une année d’imposition se terminant après ce moment n’est déductible par le contribuable pour une année d’imposition s’étant terminée avant ce moment; toutefois, la partie de la perte autre qu’une perte en capital ou de la perte agricole, selon le cas, du contribuable pour une année d’imposition se terminant après ce moment qu’il est raisonnable de considérer comme provenant de l’exploitation d’une entreprise et, si le contribuable expl",
      "hash64_en": "1774028674658277713",
      "hash64_fr": "8852018281430691451",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(a)": {
      "path": "111(5)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296959",
      "lims_id_fr": "289523",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(a)no amount in respect of the taxpayer’s non-capital loss, restricted interest and financing expense or farm loss for a taxation year that ended before that time is deductible by the taxpayer for a taxation year that ends after that time, except that the portion of the taxpayer’s non-capital loss, restricted interest and financing expense or farm loss, as the case may be, for a taxation year that ended before that time as may reasonably be regarded as the taxpayer’s loss from carrying on a business or the taxpayer’s expense or loss incurred in the course of carrying on a business, as the case may be, and, if a business was carried on by the taxpayer in that year, the portion of the non-capital loss as may reasonably be regarded as being in respect of an amount deductible under paragraph 110(1)(k) in computing the taxpayer’s taxable income for that year is deductible by the taxpayer for a particular taxation year that ends after that time(i)only if that business was carried on by the taxpayer for profit or with a reasonable expectation of profit throughout the particular year, and(ii)only to the extent of the total of the taxpayer’s income for the particular year from(A)that business, and(B)if properties were sold, leased, rented or developed or services rendered in the course of carrying on that business before that time, any other business substantially all the income of which was derived from the sale, leasing, rental or development, as the case may be, of similar properties or the rendering of similar services; and",
      "text_fr": "a)aucune somme au titre d’une perte autre qu’une perte en capital, d’une dépense d’intérêts et de financement restreinte ou d’une perte agricole pour une année d’imposition s’étant terminée avant ce moment n’est déductible par le contribuable pour une année d’imposition se terminant après ce moment; toutefois, la partie de la perte autre qu’une perte en capital, de la dépense d’intérêts et de financement restreinte ou de la perte agricole, selon le cas, du contribuable pour une année d’imposition s’étant terminée avant ce moment qu’il est raisonnable de considérer comme étant la perte du contribuable provenant de l’exploitation d’une entreprise ou la dépense engagée ou la perte subie par le contribuable dans le cadre de l’exploitation d’une entreprise, selon le cas, et, si le contribuable exploitait une entreprise au cours de cette année, la partie de la perte autre qu’une perte en capital qu’il est raisonnable de considérer comme se rapportant à une somme déductible en application de l’alinéa 110(1)k) dans le calcul de son revenu imposable pour l’année, ne sont déductibles par le contribuable pour une année d’imposition donnée se terminant après ce moment :(i)que si le contribuable a exploité cette entreprise à profit ou dans une attente raisonnable de profit tout au long de l’année donnée,(ii)concurrence du total du revenu du contribuable pour l’année donnée provenant :(A)de cette entreprise,(B)si des biens ont été vendus, loués ou mis en valeur, ou des services rendus, dans le cadre de l’exploitation de cette entreprise avant ce moment, de toute autre entreprise dont la presque totalité du revenu est dérivée de la vente, de la location ou de la mise en valeur, selon le cas, de biens semblables ou de la prestation de services semblables;",
      "hash64_en": "5144382179608729048",
      "hash64_fr": "5574060603608220686",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(a)(i)": {
      "path": "111(5)(a)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296960",
      "lims_id_fr": "289524",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(i)only if that business was carried on by the taxpayer for profit or with a reasonable expectation of profit throughout the particular year, and",
      "text_fr": "(i)que si le contribuable a exploité cette entreprise à profit ou dans une attente raisonnable de profit tout au long de l’année donnée,",
      "hash64_en": "6991965794636191061",
      "hash64_fr": "17575556771950538936",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(a)(ii)": {
      "path": "111(5)(a)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296961",
      "lims_id_fr": "289525",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(ii)only to the extent of the total of the taxpayer’s income for the particular year from(A)that business, and(B)if properties were sold, leased, rented or developed or services rendered in the course of carrying on that business before that time, any other business substantially all the income of which was derived from the sale, leasing, rental or development, as the case may be, of similar properties or the rendering of similar services; and",
      "text_fr": "(ii)concurrence du total du revenu du contribuable pour l’année donnée provenant :(A)de cette entreprise,(B)si des biens ont été vendus, loués ou mis en valeur, ou des services rendus, dans le cadre de l’exploitation de cette entreprise avant ce moment, de toute autre entreprise dont la presque totalité du revenu est dérivée de la vente, de la location ou de la mise en valeur, selon le cas, de biens semblables ou de la prestation de services semblables;",
      "hash64_en": "11484478583367306616",
      "hash64_fr": "8641087038619132586",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(b)": {
      "path": "111(5)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296964",
      "lims_id_fr": "289528",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(b)no amount in respect of the taxpayer’s non-capital loss or farm loss for a taxation year that ends after that time is deductible by the taxpayer for a taxation year that ended before that time, except that the portion of the taxpayer’s non-capital loss or farm loss, as the case may be, for a taxation year that ended after that time as may reasonably be regarded as the taxpayer’s loss from carrying on a business and, if a business was carried on by the taxpayer in that year, the portion of the non-capital loss as may reasonably be regarded as being in respect of an amount deductible under paragraph 110(1)(k) in computing the taxpayer’s taxable income for that year is deductible by the taxpayer for a particular taxation year that ends before that time(i)only if throughout the taxation year and in the particular year that business was carried on by the taxpayer for profit or with a reasonable expectation of profit, and(ii)only to the extent of the taxpayer’s income for the particular year from(A)that business, and(B)if properties were sold, leased, rented or developed or services rendered in the course of carrying on that business before that time, any other business substantially all the income of which was derived from the sale, leasing, rental or development, as the case may be, of similar properties or the rendering of similar services.",
      "text_fr": "b)aucune somme au titre d’une perte autre qu’une perte en capital ou d’une perte agricole pour une année d’imposition se terminant après ce moment n’est déductible par le contribuable pour une année d’imposition s’étant terminée avant ce moment; toutefois, la partie de la perte autre qu’une perte en capital ou de la perte agricole, selon le cas, du contribuable pour une année d’imposition se terminant après ce moment qu’il est raisonnable de considérer comme provenant de l’exploitation d’une entreprise et, si le contribuable exploitait une entreprise au cours de cette année, la partie de la perte autre qu’une perte en capital qu’il est raisonnable de considérer comme se rapportant à une somme déductible en application de l’alinéa 110(1)k) dans le calcul de son revenu imposable pour l’année, ne sont déductibles par le contribuable pour une année d’imposition donnée s’étant terminée avant ce moment :(i)que si le contribuable a exploité cette entreprise à profit ou dans une attente raisonnable de profit tout au long de l’année d’imposition et au cours de l’année donnée,(ii)concurrence du revenu du contribuable pour l’année donnée provenant :(A)de cette entreprise,(B)si des biens ont été vendus, loués ou mis en valeur, ou des services rendus, dans le cadre de l’exploitation de cette entreprise avant ce moment, de toute autre entreprise dont la presque totalité du revenu est dérivée de la vente, de la location ou de la mise en valeur, selon le cas, de biens semblables ou de la prestation de services semblables.",
      "hash64_en": "16819677086419045342",
      "hash64_fr": "12857698785913032359",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(b)(i)": {
      "path": "111(5)(b)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296965",
      "lims_id_fr": "289529",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(i)only if throughout the taxation year and in the particular year that business was carried on by the taxpayer for profit or with a reasonable expectation of profit, and",
      "text_fr": "(i)que si le contribuable a exploité cette entreprise à profit ou dans une attente raisonnable de profit tout au long de l’année d’imposition et au cours de l’année donnée,",
      "hash64_en": "2942859145302083384",
      "hash64_fr": "18206139362294653633",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5)(b)(ii)": {
      "path": "111(5)(b)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296966",
      "lims_id_fr": "289530",
      "marginal_en": "Loss restriction event — certain losses and expenses",
      "marginal_fr": "Fait lié à la restriction de pertes — certaines pertes et certaines dépenses",
      "text_en": "(ii)only to the extent of the taxpayer’s income for the particular year from(A)that business, and(B)if properties were sold, leased, rented or developed or services rendered in the course of carrying on that business before that time, any other business substantially all the income of which was derived from the sale, leasing, rental or development, as the case may be, of similar properties or the rendering of similar services.",
      "text_fr": "(ii)concurrence du revenu du contribuable pour l’année donnée provenant :(A)de cette entreprise,(B)si des biens ont été vendus, loués ou mis en valeur, ou des services rendus, dans le cadre de l’exploitation de cette entreprise avant ce moment, de toute autre entreprise dont la presque totalité du revenu est dérivée de la vente, de la location ou de la mise en valeur, selon le cas, de biens semblables ou de la prestation de services semblables.",
      "hash64_en": "10465568804820311274",
      "hash64_fr": "14572543546102629011",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.01)": {
      "path": "111(5.01)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480057",
      "lims_id_fr": "1466884",
      "marginal_en": "Loss restriction event – cumulative unused excess capacity",
      "marginal_fr": "Fait lié à la restriction de pertes — capacité excédentaire cumulative inutilisée",
      "text_en": "(5.01)If at any time a particular taxpayer is subject to a loss restriction event, the cumulative unused excess capacity of any taxpayer for any taxation year that ends after that time shall be determined without regard to any absorbed capacity, excess capacity or transferred capacity of the particular taxpayer for any taxation year that ended before that time.",
      "text_fr": "(5.01)Si un contribuable donné est assujetti à un fait lié à la restriction de pertes à un moment donné, la capacité excédentaire cumulative inutilisée de tout contribuable pour toute année d’imposition qui se termine après ce moment est déterminée compte non tenu de toute capacité absorbée, capacité excédentaire ou capacité transférée du contribuable donné pour une année d’imposition qui s’est terminée avant ce moment.",
      "hash64_en": "5084559621839106307",
      "hash64_fr": "8721280875052936778",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": []
    },
    "111(5.1)": {
      "path": "111(5.1)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296969",
      "lims_id_fr": "289533",
      "marginal_en": "Loss restriction event — UCC computation",
      "marginal_fr": "Fait lié à la restriction de pertes — calcul de la FNACC",
      "text_en": "(5.1)Subject to subsection (5.5), if at any time a taxpayer is subject to a loss restriction event and, if this Act were read without reference to subsection 13(24), the undepreciated capital cost to the taxpayer of depreciable property of a prescribed class immediately before that time would have exceeded the total of(a)the fair market value of all the property of that class immediately before that time, and(b)the amount in respect of property of that class otherwise allowed under regulations made under paragraph 20(1)(a) or deductible under subsection 20(16) in computing the taxpayer’s income for the taxation year that ended immediately before that time,the excess is to be deducted in computing the taxpayer’s income for the taxation year that ended immediately before that time and is deemed to have been allowed in respect of property of that class under regulations made under paragraph 20(1)(a).",
      "text_fr": "(5.1)Sous réserve du paragraphe (5.5), dans le cas où un contribuable est assujetti à un fait lié à la restriction de pertes à un moment donné et où la fraction non amortie du coût en capital pour lui de biens amortissables d’une catégorie prescrite immédiatement avant ce moment aurait excédé le total des sommes ci-après si la présente loi s’appliquait compte non tenu du paragraphe 13(24) :a)la juste valeur marchande de tous les biens de cette catégorie immédiatement avant ce moment,b)la somme relative aux biens de cette catégorie dont la déduction est autorisée par ailleurs par les dispositions réglementaires prises en application de l’alinéa 20(1)a) ou qui est déductible en application du paragraphe 20(16) dans le calcul du revenu du contribuable pour l’année d’imposition s’étant terminée immédiatement avant ce moment,l’excédent est à déduire dans le calcul du revenu du contribuable pour l’année d’imposition s’étant terminée immédiatement avant ce moment et est réputé être une déduction autorisée par les dispositions réglementaires prises en application de l’alinéa 20(1)a) pour les biens de cette catégorie.",
      "hash64_en": "13808015610763531586",
      "hash64_fr": "11020172147369454336",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.1)(a)": {
      "path": "111(5.1)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296971",
      "lims_id_fr": "289535",
      "marginal_en": "Loss restriction event — UCC computation",
      "marginal_fr": "Fait lié à la restriction de pertes — calcul de la FNACC",
      "text_en": "(a)the fair market value of all the property of that class immediately before that time, and",
      "text_fr": "a)la juste valeur marchande de tous les biens de cette catégorie immédiatement avant ce moment,",
      "hash64_en": "796613516320923114",
      "hash64_fr": "4313572615578989767",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.1)(b)": {
      "path": "111(5.1)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296972",
      "lims_id_fr": "289536",
      "marginal_en": "Loss restriction event — UCC computation",
      "marginal_fr": "Fait lié à la restriction de pertes — calcul de la FNACC",
      "text_en": "(b)the amount in respect of property of that class otherwise allowed under regulations made under paragraph 20(1)(a) or deductible under subsection 20(16) in computing the taxpayer’s income for the taxation year that ended immediately before that time,",
      "text_fr": "b)la somme relative aux biens de cette catégorie dont la déduction est autorisée par ailleurs par les dispositions réglementaires prises en application de l’alinéa 20(1)a) ou qui est déductible en application du paragraphe 20(16) dans le calcul du revenu du contribuable pour l’année d’imposition s’étant terminée immédiatement avant ce moment,",
      "hash64_en": "6119972966888115193",
      "hash64_fr": "3486391892718865937",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.2)": {
      "path": "111(5.2)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296974",
      "lims_id_fr": "289538",
      "marginal_en": "Losses deductible",
      "marginal_fr": "Pertes déductibles",
      "text_en": "(5.2)[Repealed, 2016, c. 12, s. 40]",
      "text_fr": "(5.2)[Abrogé, 2016, ch. 12, art. 40]",
      "hash64_en": "9781621635716513138",
      "hash64_fr": "13099786131974261910",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.3)": {
      "path": "111(5.3)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296975",
      "lims_id_fr": "289539",
      "marginal_en": "Loss restriction event — doubtful debts and bad debts",
      "marginal_fr": "Fait lié à la restriction de pertes — créances douteuses ou irrécouvrables",
      "text_en": "(5.3)Subject to subsection (5.5), if at any time a taxpayer is subject to a loss restriction event,(a)no amount may be deducted under paragraph 20(1)(l) in computing the taxpayer’s income for the taxation year that ended immediately before that time; and(b)in respect of each debt owing to the taxpayer immediately before that time(i)the amount that is the greatest amount that would, but for this subsection and subsection 26(2) of this Act and subsection 33(1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, have been deductible under paragraph 20(1)(l)(A)is deemed to be a separate debt, and(B)notwithstanding any other provision of this Act, is to be deducted as a bad debt under paragraph 20(1)(p) in computing the taxpayer’s income for its taxation year that ended immediately before that time, and(ii)the amount by which the debt exceeds that separate debt is deemed to be a separate debt incurred at the same time and under the same circumstances as the debt was incurred.",
      "text_fr": "(5.3)Sous réserve du paragraphe (5.5), si un contribuable est assujetti à un fait lié à la restriction de pertes à un moment donné, les règles ci-après s’appliquent :a)aucune somme n’est déductible en application de l’alinéa 20(1)l) dans le calcul du revenu du contribuable pour l’année d’imposition s’étant terminée immédiatement avant ce moment;b)en ce qui a trait à chaque créance du contribuable immédiatement avant ce moment :(i)la somme maximale qui, en l’absence du présent paragraphe, du paragraphe 26(2) de la présente loi et du paragraphe 33(1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, aurait été déductible en application de l’alinéa 20(1)l) :(A)d’une part, est réputée être une créance distincte,(B)d’autre part, est à déduire, malgré les autres dispositions de la présente loi, à titre de créance irrécouvrable en application de l’alinéa 20(1)p) dans le calcul du revenu du contribuable pour son année d’imposition s’étant terminée immédiatement avant ce moment,(ii)l’excédent du montant de la créance sur le montant de cette créance distincte est réputé être une créance distincte née au même moment et dans les mêmes circonstances que la créance.",
      "hash64_en": "4067356032535961453",
      "hash64_fr": "4071459010887159801",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.3)(a)": {
      "path": "111(5.3)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296977",
      "lims_id_fr": "289541",
      "marginal_en": "Loss restriction event — doubtful debts and bad debts",
      "marginal_fr": "Fait lié à la restriction de pertes — créances douteuses ou irrécouvrables",
      "text_en": "(a)no amount may be deducted under paragraph 20(1)(l) in computing the taxpayer’s income for the taxation year that ended immediately before that time; and",
      "text_fr": "a)aucune somme n’est déductible en application de l’alinéa 20(1)l) dans le calcul du revenu du contribuable pour l’année d’imposition s’étant terminée immédiatement avant ce moment;",
      "hash64_en": "392356574641381437",
      "hash64_fr": "7660589386730818595",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.3)(b)": {
      "path": "111(5.3)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296978",
      "lims_id_fr": "289542",
      "marginal_en": "Loss restriction event — doubtful debts and bad debts",
      "marginal_fr": "Fait lié à la restriction de pertes — créances douteuses ou irrécouvrables",
      "text_en": "(b)in respect of each debt owing to the taxpayer immediately before that time(i)the amount that is the greatest amount that would, but for this subsection and subsection 26(2) of this Act and subsection 33(1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, have been deductible under paragraph 20(1)(l)(A)is deemed to be a separate debt, and(B)notwithstanding any other provision of this Act, is to be deducted as a bad debt under paragraph 20(1)(p) in computing the taxpayer’s income for its taxation year that ended immediately before that time, and(ii)the amount by which the debt exceeds that separate debt is deemed to be a separate debt incurred at the same time and under the same circumstances as the debt was incurred.",
      "text_fr": "b)en ce qui a trait à chaque créance du contribuable immédiatement avant ce moment :(i)la somme maximale qui, en l’absence du présent paragraphe, du paragraphe 26(2) de la présente loi et du paragraphe 33(1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, aurait été déductible en application de l’alinéa 20(1)l) :(A)d’une part, est réputée être une créance distincte,(B)d’autre part, est à déduire, malgré les autres dispositions de la présente loi, à titre de créance irrécouvrable en application de l’alinéa 20(1)p) dans le calcul du revenu du contribuable pour son année d’imposition s’étant terminée immédiatement avant ce moment,(ii)l’excédent du montant de la créance sur le montant de cette créance distincte est réputé être une créance distincte née au même moment et dans les mêmes circonstances que la créance.",
      "hash64_en": "17242500650654845468",
      "hash64_fr": "9106739570089965922",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.3)(b)(i)": {
      "path": "111(5.3)(b)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296979",
      "lims_id_fr": "289543",
      "marginal_en": "Loss restriction event — doubtful debts and bad debts",
      "marginal_fr": "Fait lié à la restriction de pertes — créances douteuses ou irrécouvrables",
      "text_en": "(i)the amount that is the greatest amount that would, but for this subsection and subsection 26(2) of this Act and subsection 33(1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, have been deductible under paragraph 20(1)(l)(A)is deemed to be a separate debt, and(B)notwithstanding any other provision of this Act, is to be deducted as a bad debt under paragraph 20(1)(p) in computing the taxpayer’s income for its taxation year that ended immediately before that time, and",
      "text_fr": "(i)la somme maximale qui, en l’absence du présent paragraphe, du paragraphe 26(2) de la présente loi et du paragraphe 33(1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, aurait été déductible en application de l’alinéa 20(1)l) :(A)d’une part, est réputée être une créance distincte,(B)d’autre part, est à déduire, malgré les autres dispositions de la présente loi, à titre de créance irrécouvrable en application de l’alinéa 20(1)p) dans le calcul du revenu du contribuable pour son année d’imposition s’étant terminée immédiatement avant ce moment,",
      "hash64_en": "3089829546338367113",
      "hash64_fr": "14174373060507245766",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.3)(b)(ii)": {
      "path": "111(5.3)(b)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296982",
      "lims_id_fr": "289546",
      "marginal_en": "Loss restriction event — doubtful debts and bad debts",
      "marginal_fr": "Fait lié à la restriction de pertes — créances douteuses ou irrécouvrables",
      "text_en": "(ii)the amount by which the debt exceeds that separate debt is deemed to be a separate debt incurred at the same time and under the same circumstances as the debt was incurred.",
      "text_fr": "(ii)l’excédent du montant de la créance sur le montant de cette créance distincte est réputé être une créance distincte née au même moment et dans les mêmes circonstances que la créance.",
      "hash64_en": "16786328594820395491",
      "hash64_fr": "6086171073669474361",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.4)": {
      "path": "111(5.4)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296983",
      "lims_id_fr": "289547",
      "marginal_en": "Non-capital loss",
      "marginal_fr": "Perte autre qu’une perte en capital",
      "text_en": "(5.4)Where, at any time, control of a corporation has been acquired by a person or persons, such portion of the corporation’s non-capital loss for a taxation year ending before that time as111(5.4)(a)was not deductible in computing the corporation’s income for a taxation year ending before that time, and(b)can reasonably be considered to be a non-capital loss of a subsidiary corporation (in this subsection referred to as the “former subsidiary corporation”) from carrying on a particular business (in this subsection referred to as the “former subsidiary corporation’s loss business”) that was deemed by subsection 88(1.1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, as it read on November 12, 1981 to be the non-capital loss of the corporation for the taxation year of the corporation in which the former subsidiary corporation’s loss year endedshall be deemed to be a non-capital loss of the corporation from carrying on the former subsidiary corporation’s loss business.",
      "text_fr": "(5.4)Lorsque, à un moment donné, le contrôle d’une société a été acquis par une ou plusieurs personnes, la partie de la perte autre qu’une perte en capital de la société pour une année d’imposition se terminant avant ce moment, dans la mesure où :a)d’une part, elle n’était pas déductible dans le calcul du revenu de la société pour une année d’imposition se terminant avant ce moment;b)d’autre part, il est raisonnable de la considérer comme étant une perte autre qu’une perte en capital d’une filiale (appelée l’« ancienne filiale » au présent paragraphe) résultant de l’exploitation d’une entreprise donnée (appelée l’« entreprise déficitaire de l’ancienne filiale » au présent paragraphe) et réputée, en vertu du paragraphe 88(1.1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, dans sa version applicable au 12 novembre 1981, être la perte autre qu’une perte en capital de la société pour l’année d’imposition de la société pendant laquelle l’année au cours de laquelle a été subie la perte de l’ancienne filiale s’est terminée,est réputée être une perte autre qu’une perte en capital subie par la société résultant de l’exploitation de l’entreprise déficitaire de l’ancienne filiale.",
      "hash64_en": "13999646410516603104",
      "hash64_fr": "3031302639106803407",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.4)(111(5.4)(a)": {
      "path": "111(5.4)(111(5.4)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296985",
      "lims_id_fr": "",
      "marginal_en": "Non-capital loss",
      "marginal_fr": "",
      "text_en": "111(5.4)(a)was not deductible in computing the corporation’s income for a taxation year ending before that time, and",
      "text_fr": "",
      "hash64_en": "17611062287881977808",
      "hash64_fr": "0",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.4)(b)": {
      "path": "111(5.4)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296986",
      "lims_id_fr": "289550",
      "marginal_en": "Non-capital loss",
      "marginal_fr": "Perte autre qu’une perte en capital",
      "text_en": "(b)can reasonably be considered to be a non-capital loss of a subsidiary corporation (in this subsection referred to as the “former subsidiary corporation”) from carrying on a particular business (in this subsection referred to as the “former subsidiary corporation’s loss business”) that was deemed by subsection 88(1.1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, as it read on November 12, 1981 to be the non-capital loss of the corporation for the taxation year of the corporation in which the former subsidiary corporation’s loss year ended",
      "text_fr": "b)d’autre part, il est raisonnable de la considérer comme étant une perte autre qu’une perte en capital d’une filiale (appelée l’« ancienne filiale » au présent paragraphe) résultant de l’exploitation d’une entreprise donnée (appelée l’« entreprise déficitaire de l’ancienne filiale » au présent paragraphe) et réputée, en vertu du paragraphe 88(1.1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, dans sa version applicable au 12 novembre 1981, être la perte autre qu’une perte en capital de la société pour l’année d’imposition de la société pendant laquelle l’année au cours de laquelle a été subie la perte de l’ancienne filiale s’est terminée,",
      "hash64_en": "9799665187164224530",
      "hash64_fr": "14961943460838173252",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.5)": {
      "path": "111(5.5)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296988",
      "lims_id_fr": "289552",
      "marginal_en": "Loss restriction event — special rules",
      "marginal_fr": "Fait lié à la restriction de pertes — règles spéciales",
      "text_en": "(5.5)If at any time a taxpayer is subject to a loss restriction event,(a)paragraphs (4)(c) to (f) and subsections (5.1) to (5.3) do not apply to the taxpayer in respect of the loss restriction event if at that time the taxpayer becomes or ceases to be exempt from tax under this Part on its taxable income; and(b)if it can reasonably be considered that the main reason that the taxpayer is subject to the loss restriction event is to cause paragraph (4)(d) or any of subsections (5.1) to (5.3) to apply with respect to the loss restriction event, the following do not apply with respect to the loss restriction event:(i)that provision and paragraph (4)(e), and(ii)if that provision is paragraph (4)(d), paragraph (4)(c).",
      "text_fr": "(5.5)Si un contribuable est assujetti à un fait lié à la restriction de pertes à un moment donné, les règles ci-après s’appliquent :a)les alinéas (4)c) à f) et les paragraphes (5.1) à (5.3) ne s’appliquent pas au contribuable relativement au fait lié à la restriction de pertes si, à ce moment, il devient exonéré de l’impôt payable en vertu de la présente partie sur son revenu imposable ou cesse de l’être;b)s’il est raisonnable de considérer que la principale raison pour laquelle le contribuable est assujetti au fait lié à la restriction de pertes consiste à rendre l’alinéa (4)d) ou l’un des paragraphes (5.1) à (5.3) applicables au fait, les dispositions ci-après ne s’appliquent pas relativement à ce fait :(i)la disposition en cause et l’alinéa (4)e),(ii)si la disposition en cause est l’alinéa (4)d), l’alinéa (4)c).",
      "hash64_en": "12306092640586556766",
      "hash64_fr": "3236578827502950830",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.5)(a)": {
      "path": "111(5.5)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296990",
      "lims_id_fr": "289554",
      "marginal_en": "Loss restriction event — special rules",
      "marginal_fr": "Fait lié à la restriction de pertes — règles spéciales",
      "text_en": "(a)paragraphs (4)(c) to (f) and subsections (5.1) to (5.3) do not apply to the taxpayer in respect of the loss restriction event if at that time the taxpayer becomes or ceases to be exempt from tax under this Part on its taxable income; and",
      "text_fr": "a)les alinéas (4)c) à f) et les paragraphes (5.1) à (5.3) ne s’appliquent pas au contribuable relativement au fait lié à la restriction de pertes si, à ce moment, il devient exonéré de l’impôt payable en vertu de la présente partie sur son revenu imposable ou cesse de l’être;",
      "hash64_en": "3314899186716182626",
      "hash64_fr": "11524091772015910687",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.5)(b)": {
      "path": "111(5.5)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296991",
      "lims_id_fr": "289555",
      "marginal_en": "Loss restriction event — special rules",
      "marginal_fr": "Fait lié à la restriction de pertes — règles spéciales",
      "text_en": "(b)if it can reasonably be considered that the main reason that the taxpayer is subject to the loss restriction event is to cause paragraph (4)(d) or any of subsections (5.1) to (5.3) to apply with respect to the loss restriction event, the following do not apply with respect to the loss restriction event:(i)that provision and paragraph (4)(e), and(ii)if that provision is paragraph (4)(d), paragraph (4)(c).",
      "text_fr": "b)s’il est raisonnable de considérer que la principale raison pour laquelle le contribuable est assujetti au fait lié à la restriction de pertes consiste à rendre l’alinéa (4)d) ou l’un des paragraphes (5.1) à (5.3) applicables au fait, les dispositions ci-après ne s’appliquent pas relativement à ce fait :(i)la disposition en cause et l’alinéa (4)e),(ii)si la disposition en cause est l’alinéa (4)d), l’alinéa (4)c).",
      "hash64_en": "14468552986438003247",
      "hash64_fr": "95682536757327934",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.5)(b)(i)": {
      "path": "111(5.5)(b)(i)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296992",
      "lims_id_fr": "289556",
      "marginal_en": "Loss restriction event — special rules",
      "marginal_fr": "Fait lié à la restriction de pertes — règles spéciales",
      "text_en": "(i)that provision and paragraph (4)(e), and",
      "text_fr": "(i)la disposition en cause et l’alinéa (4)e),",
      "hash64_en": "15327491866810350696",
      "hash64_fr": "144999976979135135",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(5.5)(b)(ii)": {
      "path": "111(5.5)(b)(ii)",
      "section": "111",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296993",
      "lims_id_fr": "289557",
      "marginal_en": "Loss restriction event — special rules",
      "marginal_fr": "Fait lié à la restriction de pertes — règles spéciales",
      "text_en": "(ii)if that provision is paragraph (4)(d), paragraph (4)(c).",
      "text_fr": "(ii)si la disposition en cause est l’alinéa (4)d), l’alinéa (4)c).",
      "hash64_en": "9963157826971120929",
      "hash64_fr": "11872595821401254141",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(6)": {
      "path": "111(6)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296994",
      "lims_id_fr": "289558",
      "marginal_en": "Limitation",
      "marginal_fr": "Restriction",
      "text_en": "(6)For the purposes of this section and paragraph 53(1)(i), any loss of a taxpayer for a taxation year from a farming business shall, after the taxpayer disposes of the land used in that farming business and to the extent that the amount of the loss is required by paragraph 53(1)(i) to be added in computing the adjusted cost base to the taxpayer of the land immediately before the disposition, be deemed not to be a loss.",
      "text_fr": "(6)Pour l’application du présent article et de l’alinéa 53(1)i), toute perte subie par un contribuable pour une année d’imposition et découlant d’une entreprise agricole est réputée, après que le contribuable a disposé du fonds de terre utilisé dans cette entreprise agricole et dans la mesure où cette perte doit, en vertu de l’alinéa 53(1)i), être ajoutée dans le calcul du prix de base rajusté du fonds de terre du contribuable, immédiatement avant la disposition, ne pas être une perte.",
      "hash64_en": "16771698873161464982",
      "hash64_fr": "13571179598171011985",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7)": {
      "path": "111(7)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296996",
      "lims_id_fr": "289560",
      "marginal_en": "Idem",
      "marginal_fr": "Idem",
      "text_en": "(7)For the purposes of this section, any loss of a taxpayer for a taxation year from a farming business shall, to the extent that the loss is included in the amount of any deduction permitted by section 101 in computing the taxpayer’s income for any subsequent taxation year, be deemed not to be a loss of the taxpayer for the purpose of computing the taxpayer’s taxable income for that subsequent year or any taxation year subsequent thereto.",
      "text_fr": "(7)Pour l’application du présent article, toute perte subie par un contribuable pour une année d’imposition et résultant de l’exploitation d’une entreprise agricole est réputée, dans la mesure où cette perte est incluse dans le montant de toute déduction permise par l’article 101, dans le calcul de son revenu pour toute année d’imposition suivante, ne pas être une perte pour le contribuable pour le calcul de son revenu imposable pour cette année suivante ou toute année d’imposition postérieure à celle-ci.",
      "hash64_en": "17516321464034019889",
      "hash64_fr": "3802865032210882092",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7.1) to (7.2)": {
      "path": "111(7.1) to (7.2)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296998",
      "lims_id_fr": "",
      "marginal_en": "Losses deductible",
      "marginal_fr": "",
      "text_en": "(7.1) to (7.2)[Repealed, 2013, c. 34, s. 241]",
      "text_fr": "",
      "hash64_en": "15783599290967043584",
      "hash64_fr": "0",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7.3)": {
      "path": "111(7.3)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296999",
      "lims_id_fr": "289563",
      "marginal_en": "Non-capital losses of employee life and health trusts",
      "marginal_fr": "Pertes autres qu’en capital d’une fiducie de soins de santé au bénéfice d’employés",
      "text_en": "(7.3)Paragraph (1)(a) does not apply in computing the taxable income of a trust for a taxation year if the trust is, in the year, an employee life and health trust.",
      "text_fr": "(7.3)L’alinéa (1)a) ne s’applique pas au calcul du revenu imposable pour une année d’imposition de toute fiducie qui est une fiducie de soins de santé au bénéfice d’employés au cours de l’année.",
      "hash64_en": "10751137134375991624",
      "hash64_fr": "6697096152362066384",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7.4)": {
      "path": "111(7.4)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1309958",
      "lims_id_fr": "1300410",
      "marginal_en": "Non-capital losses of employee life and health trusts",
      "marginal_fr": "Pertes autres qu’en capital d’une fiducie de soins de santé au bénéfice d’employés",
      "text_en": "(7.4)For the purposes of computing the taxable income of an employee life and health trust for a taxation year, there may be deducted such portion as the trust may claim of the trust’s non-capital losses for the seven taxation years immediately preceding and the three taxation years immediately following the year.",
      "text_fr": "(7.4)Est déductible dans le calcul du revenu imposable d’une fiducie de soins de santé au bénéfice d’employés pour une année d’imposition toute partie qu’elle peut déduire de ses pertes autres que des pertes en capital subies au cours des sept années d’imposition précédentes et des trois années d’imposition suivantes.",
      "hash64_en": "11162248523789038733",
      "hash64_fr": "6166046709337375280",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "111(7.5)": {
      "path": "111(7.5)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297003",
      "lims_id_fr": "289567",
      "marginal_en": "Non-capital losses of employee life and health trusts",
      "marginal_fr": "Pertes autres qu’en capital d’une fiducie de soins de santé au bénéfice d’employés",
      "text_en": "(7.5)Notwithstanding paragraph (1)(a) and subsection (7.4), no amount in respect of the trust’s non-capital losses for a taxation year in which the trust was an employee life and health trust may be deducted in computing the trust’s taxable income for another taxation year (referred to in this subsection as the “specified year”) if(a)the trust was not an employee life and health trust for the specified year; or(b)the trust is an employee life and health trust that, because of the application of subsection 144.1(3), is not permitted to deduct any amount under subsection 104(6) for the specified year.",
      "text_fr": "(7.5)Malgré l’alinéa (1)a) et le paragraphe (7.4), aucune somme au titre des pertes autres que des pertes en capital subies par une fiducie au cours d’une année d’imposition où elle était une fiducie de soins de santé au bénéfice d’employés n’est déductible dans le calcul de son revenu imposable pour une autre année d’imposition (appelée « année déterminée » au présent paragraphe) s’il s’avère que, selon le cas :a)la fiducie n’était pas une fiducie de soins de santé au bénéfice d’employés pour l’année déterminée;b)la fiducie est une fiducie de soins de santé au bénéfice d’employés qui, en raison de l’application du paragraphe 144.1(3), n’est pas autorisée à déduire une somme en application du paragraphe 104(6) pour l’année déterminée.",
      "hash64_en": "8895138642241515710",
      "hash64_fr": "6639283801568060419",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7.5)(a)": {
      "path": "111(7.5)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297005",
      "lims_id_fr": "289569",
      "marginal_en": "Non-capital losses of employee life and health trusts",
      "marginal_fr": "Pertes autres qu’en capital d’une fiducie de soins de santé au bénéfice d’employés",
      "text_en": "(a)the trust was not an employee life and health trust for the specified year; or",
      "text_fr": "a)la fiducie n’était pas une fiducie de soins de santé au bénéfice d’employés pour l’année déterminée;",
      "hash64_en": "10058430313493427945",
      "hash64_fr": "9001100746341355628",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(7.5)(b)": {
      "path": "111(7.5)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297006",
      "lims_id_fr": "289570",
      "marginal_en": "Non-capital losses of employee life and health trusts",
      "marginal_fr": "Pertes autres qu’en capital d’une fiducie de soins de santé au bénéfice d’employés",
      "text_en": "(b)the trust is an employee life and health trust that, because of the application of subsection 144.1(3), is not permitted to deduct any amount under subsection 104(6) for the specified year.",
      "text_fr": "b)la fiducie est une fiducie de soins de santé au bénéfice d’employés qui, en raison de l’application du paragraphe 144.1(3), n’est pas autorisée à déduire une somme en application du paragraphe 104(6) pour l’année déterminée.",
      "hash64_en": "14165022850660104914",
      "hash64_fr": "6021187291318013781",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(8)": {
      "path": "111(8)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297007",
      "lims_id_fr": "289571",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(8)In this section,exchange rate, at any time in respect of a currency of a country other than Canada, means the rate of exchange between that currency and Canadian currency quoted by the Bank of Canada on the day that includes that time or, if that day is not a business day, on the day that immediately precedes that day, or a rate of exchange acceptable to the Minister; (taux de change)farm loss of a taxpayer for a taxation year means the amount determined by the formulaA - CwhereAis the lesser of(a)the amount, if any, by which(i)the total of all amounts each of which is the taxpayer’s loss for the year from a farming or fishing businessexceeds(ii)the total of all amounts each of which is the taxpayer’s income for the year from a farming or fishing business, and(b)the amount that would be the taxpayer’s non-capital loss for the year if the amount determined for D in the definition non-capital loss in this subsection were nil, andB[Repealed, 2000, c. 19, s. 19]Cis the total of all amounts by which the farm loss of the taxpayer for the year is required to be reduced because of section 80; (perte agricole)foreign currency debt means a debt obligation denominated in a currency of a country other than Canada; (dette en monnaie étrangère)net capital loss of a taxpayer for a taxation year means the amount determined by the formulaA - B + C - DwhereAis the amount, if any, determined under subparagraph 3(b)(ii) in respect of the taxpayer for the year,Bis the lesser of the total determined under subparagraph 3(b)(i) in respect of the taxpayer for the year and the amount determined for A in respect of the taxpayer for the year,Cis the least of(a)the amount of the allowable business investment losses of the taxpayer for the taxpayer’s tenth preceding taxation year,(b)the amount, if any, by which the amount of the non-capital loss of the taxpayer for the taxpayer’s tenth preceding taxation year exceeds the total of all amounts in respect of that non-capital loss deducted in computing the taxpayer’s taxable income or claimed by the taxpayer under paragraph 186(1)(c) or (d) for the year or for any preceding taxation year, and(c)if the taxpayer was subject to a loss restriction event before the end of the year and after the end of the taxpayer’s tenth preceding taxation year, nil, andDis the total of all amounts by which the net capital loss of the taxpayer for the year is",
      "text_fr": "(8)Les définitions qui suivent s’appliquent au présent article.dépense d’intérêts et de financement restreinte Quant à un contribuable pour une année d’imposition, s’entend de la somme obtenue par la formule suivante :A + B + Coù :Areprésente le total des sommes dont chacune représente la fraction d’un montant qui n’est pas déductible dans le calcul du revenu du contribuable pour l’année d’imposition provenant d’une entreprise ou d’un bien, ou le revenu imposable du contribuable, ou ne réduit pas la somme déterminée selon l’alinéa 3b) relativement au contribuable pour l’année, pour l’année, par l’effet du paragraphe 18.2(2);Bla somme déterminée selon l’alinéa 12(1)l.2) relativement au contribuable pour l’année d’imposition;Cle total des sommes dont chacune représente une somme obtenue par la formule suivante :D × Eoù :Dreprésente la fraction d’une somme qui n’est pas déductible par l’effet de la subdivision 95(2)f.11)(ii)(D)(I), ou une somme qui est incluse par l’effet de la subdivision 95(2)f.11)(ii)(D)(II), dans le calcul, relativement au contribuable pour une année d’imposition de la société affiliée (au sens du paragraphe 18.2(1)) d’une société étrangère affiliée contrôlée du contribuable se terminant dans l’année d’imposition, une somme de la société affiliée visée au sous-alinéa 95(2)f)(ii);Ele pourcentage de participation déterminé (au sens du paragraphe 18.2(1)) du contribuable relativement à la société affiliée pour l’année d’imposition de la société affiliée. (restricted interest and financing expense)dette en monnaie étrangère Titre de créance libellé dans la monnaie d’un pays étranger. (foreign currency debt)perte agricole S’agissant de la perte agricole d’un contribuable pour une année d’imposition, le montant calculé selon la formule suivante :A - Coù :Areprésente le moins élevé des montants suivants :a)l’excédent éventuel du total visé au sous-alinéa (i) sur le total visé au sous-alinéa (ii) :(i)le total des montants dont chacun représente la perte qu’il a subie pour l’année relativement à une entreprise agricole ou à une entreprise de pêche,(ii)le total des montants dont chacun représente son revenu tiré pour l’année d’une entreprise agricole ou d’une entreprise de pêche;b)le montant qui constituerait la perte autre qu’une perte en capital du contribuable pour l’année si la valeur de l’élément D de la formule applicable figurant à la définiti",
      "hash64_en": "16750824818546770584",
      "hash64_fr": "6563737744480036762",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "D.1",
        "D.2",
        "E",
        "F",
        "E.1",
        "G",
        "H",
        "I",
        "J",
        "K"
      ]
    },
    "111(8)[\"exchange rate\"]": {
      "path": "111(8)[\"exchange rate\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297009",
      "lims_id_fr": "289636",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "exchange rate, at any time in respect of a currency of a country other than Canada, means the rate of exchange between that currency and Canadian currency quoted by the Bank of Canada on the day that includes that time or, if that day is not a business day, on the day that immediately precedes that day, or a rate of exchange acceptable to the Minister; (taux de change)",
      "text_fr": "taux de change En ce qui concerne la monnaie d’un pays étranger à un moment donné, le taux de change entre cette monnaie et le dollar canadien, affiché par la Banque du Canada le jour qui comprend ce moment ou, si ce jour n’est pas un jour ouvrable, la veille de ce jour, ou tout taux de change que le ministre estime acceptable. (exchange rate)",
      "hash64_en": "4129407798480999786",
      "hash64_fr": "2293884918962418589",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(8)[\"farm loss\"]": {
      "path": "111(8)[\"farm loss\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297010",
      "lims_id_fr": "289574",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "farm loss of a taxpayer for a taxation year means the amount determined by the formulaA - CwhereAis the lesser of(a)the amount, if any, by which(i)the total of all amounts each of which is the taxpayer’s loss for the year from a farming or fishing businessexceeds(ii)the total of all amounts each of which is the taxpayer’s income for the year from a farming or fishing business, and(b)the amount that would be the taxpayer’s non-capital loss for the year if the amount determined for D in the definition non-capital loss in this subsection were nil, andB[Repealed, 2000, c. 19, s. 19]Cis the total of all amounts by which the farm loss of the taxpayer for the year is required to be reduced because of section 80; (perte agricole)",
      "text_fr": "perte agricole S’agissant de la perte agricole d’un contribuable pour une année d’imposition, le montant calculé selon la formule suivante :A - Coù :Areprésente le moins élevé des montants suivants :a)l’excédent éventuel du total visé au sous-alinéa (i) sur le total visé au sous-alinéa (ii) :(i)le total des montants dont chacun représente la perte qu’il a subie pour l’année relativement à une entreprise agricole ou à une entreprise de pêche,(ii)le total des montants dont chacun représente son revenu tiré pour l’année d’une entreprise agricole ou d’une entreprise de pêche;b)le montant qui constituerait la perte autre qu’une perte en capital du contribuable pour l’année si la valeur de l’élément D de la formule applicable figurant à la définition de perte autre qu’une perte en capital au présent paragraphe était nulle;B[Abrogé, 2000, ch. 19, art. 19]Cle total des montants à appliquer en réduction de la perte agricole du contribuable pour l’année par l’effet de l’article 80. (farm loss)",
      "hash64_en": "7323836790679032301",
      "hash64_fr": "12884433344627143354",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(8)[\"foreign currency debt\"]": {
      "path": "111(8)[\"foreign currency debt\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297020",
      "lims_id_fr": "289573",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "foreign currency debt means a debt obligation denominated in a currency of a country other than Canada; (dette en monnaie étrangère)",
      "text_fr": "dette en monnaie étrangère Titre de créance libellé dans la monnaie d’un pays étranger. (foreign currency debt)",
      "hash64_en": "17804313559332128958",
      "hash64_fr": "2121854604794556933",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(8)[\"net capital loss\"]": {
      "path": "111(8)[\"net capital loss\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297021",
      "lims_id_fr": "289601",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "net capital loss of a taxpayer for a taxation year means the amount determined by the formulaA - B + C - DwhereAis the amount, if any, determined under subparagraph 3(b)(ii) in respect of the taxpayer for the year,Bis the lesser of the total determined under subparagraph 3(b)(i) in respect of the taxpayer for the year and the amount determined for A in respect of the taxpayer for the year,Cis the least of(a)the amount of the allowable business investment losses of the taxpayer for the taxpayer’s tenth preceding taxation year,(b)the amount, if any, by which the amount of the non-capital loss of the taxpayer for the taxpayer’s tenth preceding taxation year exceeds the total of all amounts in respect of that non-capital loss deducted in computing the taxpayer’s taxable income or claimed by the taxpayer under paragraph 186(1)(c) or (d) for the year or for any preceding taxation year, and(c)if the taxpayer was subject to a loss restriction event before the end of the year and after the end of the taxpayer’s tenth preceding taxation year, nil, andDis the total of all amounts by which the net capital loss of the taxpayer for the year is required to be reduced because of section 80; (perte en capital nette)",
      "text_fr": "perte en capital nette S’agissant de la perte en capital nette subie par un contribuable pour une année d’imposition, le résultat du calcul suivant :A - B + C - Doù :Areprésente le montant éventuel calculé selon le sous-alinéa 3b)(ii) à l’égard du contribuable pour l’année;Ble moins élevé du total calculé selon le sous-alinéa 3b)(i) à l’égard du contribuable pour l’année ou de l’élément A déterminé à l’égard du contribuable pour l’année;Cle moins élevé des montants suivants :a)le montant des pertes déductibles au titre d’un placement d’entreprise du contribuable pour sa dixième année d’imposition précédente,b)l’excédent éventuel de la perte autre qu’une perte en capital du contribuable pour sa dixième année d’imposition précédente sur le total des montants à l’égard de cette perte que le contribuable a déduits dans le calcul de son revenu imposable ou demandés en vertu des alinéas 186(1)c) ou d) pour l’année ou pour une année d’imposition antérieure,c)si le contribuable est assujetti à un fait lié à la restriction de pertes avant la fin de l’année et après la fin de la dixième année d’imposition précédente, zéro;Dle total des montants à appliquer en réduction de la perte en capital nette du contribuable pour l’année par l’effet de l’article 80. (net capital loss)",
      "hash64_en": "2031443823907352222",
      "hash64_fr": "3541648290012455479",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    "111(8)[\"non-capital loss\"]": {
      "path": "111(8)[\"non-capital loss\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297031",
      "lims_id_fr": "289584",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "non-capital loss of a taxpayer for a taxation year means, at any time, the amount determined by the formula(A + B) - (D + D.1 + D.2)whereAis the amount determined by the formulaE - FwhereEis the total of all amounts each of which is(a)the taxpayer’s loss for the year from an office, employment, business or property,(a.1)an amount deductible under paragraph 104(6)(a.4) in computing the taxpayer’s income for the year,(b)an amount deducted under paragraph (1)(a.1) or (b) or section 110.6, 110.61 or 110.62, or deductible under any of paragraphs 110(1)(d) to (g) and (k), section 112 and subsections 113(1) and 138(6), in computing the taxpayer’s taxable income for the year, or(c)if that time is before the taxpayer’s eleventh following taxation year, the taxpayer’s allowable business investment loss for the year, andFis the amount determined under paragraph 3(c) in respect of the taxpayer for the year,Bis the amount, if any, determined in respect of the taxpayer for the year under section 110.5 or subparagraph 115(1)(a)(vii),C[Repealed, 2000, c. 19, s. 19]Dis the amount that would be the taxpayer’s farm loss for the year if the amount determined for B in the definition farm loss in this subsection were zero,D.1is the total of all amounts deducted under subsection 111(10) in respect of the taxpayer for the year, andD.2is the total of all amounts by which the non-capital loss of the taxpayer for the year is required to be reduced because of section 80; (perte autre qu’une perte en capital)",
      "text_fr": "perte autre qu’une perte en capital La perte autre qu’une perte en capital d’un contribuable pour une année d’imposition correspond, à un moment donné, au montant obtenu par la formule suivante :(A + B) - (D + D.1 + D.2)où :Areprésente le montant obtenu par la formule suivante :E - Foù :Ereprésente le total des sommes représentant chacune :a)la perte que le contribuable a subie pour l’année relativement à une charge, à un emploi, à une entreprise ou à un bien,a.1)une somme déductible en application de l’alinéa 104(6)a.4) dans le calcul du revenu du contribuable pour l’année,b)une somme déduite en application des alinéas (1)a.1) ou b) ou des articles 110.6, 110.61 ou 110.62, ou déductible en application de l’un des alinéas 110(1)d) à g) et k), de l’article 112 et des paragraphes 113(1) et 138(6), dans le calcul de son revenu imposable pour l’année,c)si le moment donné est antérieur à la onzième année d’imposition postérieure du contribuable, sa perte déductible au titre d’un placement d’entreprise pour l’année,Fla fraction calculée selon l’alinéa 3c) à l’égard du contribuable pour l’année;Ble montant déterminé à l’égard du contribuable pour l’année selon l’article 110.5 ou le sous-alinéa 115(1)a)(vii);C[Abrogé, 2000, ch. 19, art. 19]Dle montant qui constituerait sa perte agricole pour l’année, si le montant représenté par l’élément B dans la formule figurant à la définition de perte agricole au présent paragraphe était zéro;D.1le total des montants déduits en application du paragraphe (10) relativement au contribuable pour l’année;D.2le total des montants à appliquer en réduction de la perte autre qu’une perte en capital du contribuable pour l’année par l’effet de l’article 80. (non-capital loss)",
      "hash64_en": "7701596233725194484",
      "hash64_fr": "4691952804967321513",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "D.1",
        "D.2",
        "E",
        "F"
      ]
    },
    "111(8)[\"pre-1986 capital loss balance\"]": {
      "path": "111(8)[\"pre-1986 capital loss balance\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297048",
      "lims_id_fr": "289611",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "pre-1986 capital loss balance of an individual for a particular taxation year means the amount determined by the formula(A + B) - (C + D + E + E.1)whereAis the total of all amounts each of which is an amount determined by the formulaF - GwhereFis the individual’s net capital loss for a taxation year ending before 1985, andGis the total of all amounts claimed under this section by the individual in respect of that loss in computing the individual’s taxable income for taxation years preceding the particular taxation year, andBis the amount determined by the formulaH - IwhereHis the lesser of(a)the amount of the individual’s net capital loss for the 1985 taxation year, and(b)the amount, if any, by which the amount determined under subparagraph 3(e)(ii) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952, in respect of the individual for the 1985 taxation year exceeds the amount deductible by reason of paragraph 3(e) of that Act in computing the individual’s taxable income for the 1985 taxation year, andI is the total of all amounts claimed under this section by the individual in respect of the individual’s net capital loss for the 1985 taxation year in computing the individual’s taxable income for taxation years preceding the particular taxation year, andIis the total of all amounts claimed under this section by the individual in respect of the individual’s net capital loss for the 1985 taxation year in computing the individual’s taxable income for taxation years preceding the particular taxation year,Cis the total of all amounts deducted under section 110.6 in computing the individual’s taxable income for taxation years that ended before 1988 or begin after October 17, 2000,Dis 3/4 of the total of all amounts each of which is an amount deducted under section 110.6 in computing the individual’s taxable income for a taxation year, preceding the particular year, that(a)ended after 1987 and before 1990, or(b)began after February 27, 2000 and ended before October 18, 2000,Eis 2/3 of the total of all amounts deducted under section 110.6 in computing the individual’s taxable income for taxation years, preceding the particular year, that ended after 1989 and before February 28, 2000, andE.1is the amount determined by the formulaJ × (0.5/K)whereJis the amount deducted by the individual under section 110.6 for a taxation year of the individual, pr",
      "text_fr": "solde des pertes en capital subies avant 1986 À l’égard d’un particulier pour une année d’imposition donnée, le montant calculé selon la formule suivante :(A + B) - (C + D + E + E.1)où :Areprésente le total des montants dont chacun est un montant calculé selon la formule suivante :F - Goù :Freprésente la perte en capital nette que ce particulier a subie pour une année d’imposition se terminant avant 1985,Gle total des montants dont il a demandé la déduction selon le présent article au titre de cette perte dans le calcul de son revenu imposable pour les années d’imposition précédant l’année d’imposition donnée;Ble montant calculé selon la formule suivante :H - Ioù :Hreprésente le moins élevé des montants suivants :a)le montant de la perte en capital nette que le particulier a subie pour l’année d’imposition 1985,b)l’excédent du montant calculé selon le sous-alinéa 3e)(ii) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952, à l’égard du particulier pour l’année d’imposition 1985 sur le montant déductible en vertu de l’alinéa 3e) de la même loi dans le calcul de son revenu imposable pour l’année d’imposition 1985,Ile total des montants dont il a demandé la déduction selon le présent article au titre de la perte en capital nette qu’il a subie pour l’année d’imposition 1985 dans le calcul de son revenu imposable pour les années d’imposition précédant l’année d’imposition donnée;Cle total des montants déduits en application de l’article 110.6 dans le calcul de son revenu imposable pour les années d’imposition s’étant terminées avant 1988 ou commençant après le 17 octobre 2000;Dles 3/4 du total des montants déduits en application de l’article 110.6 dans le calcul de son revenu imposable pour les années d’imposition antérieures à l’année donnée qui :a)soit se sont terminées après 1987 et avant 1990,b)soit ont commencé après le 27 février 2000 et se sont terminées avant le 18 octobre 2000;Eles 2/3 du total des montants déduits en application de l’article 110.6 dans le calcul de son revenu imposable pour les années d’imposition antérieures à l’année donnée qui se sont terminées après 1989 et avant le 28 février 2000;E.1le montant obtenu par la formule suivante :J × (0,5/K)où :Jreprésente le montant qu’il a déduit en application de l’article 110.6 pour une année d’imposition, antérieure à l’année donnée, qui comprend le 28 février 20",
      "hash64_en": "17032551349755839808",
      "hash64_fr": "3127173205836222810",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "E.1",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K"
      ]
    },
    "111(8)[\"restricted interest and financing expense\"]": {
      "path": "111(8)[\"restricted interest and financing expense\"]",
      "section": "111",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "1480060",
      "lims_id_fr": "1466896",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "restricted interest and financing expense of a taxpayer for a taxation year means the amount determined by the formulaA + B + CwhereAis the total of all amounts each of which is the portion of an amount that is not deductible in computing the income for the taxation year of the taxpayer from a business or property, or the taxable income of the taxpayer for the year, or does not reduce the amount determined under paragraph 3(b) in respect of the taxpayer for the year, because of subsection 18.2(2),Bis the amount determined under paragraph 12(1)(l.2) in respect of the taxpayer for the taxation year, andCis the total of all amounts, each of which is an amount determined by the formulaD × EwhereDis the portion of an amount that is not deductible because of subclause 95(2)(f.11)(ii)(D)(I), or an amount that is included because of subclause 95(2)(f.11)(ii)(D)(II), in determining, in respect of the taxpayer for an affiliate taxation year (as defined in subsection 18.2(1)) of a controlled foreign affiliate of the taxpayer ending in the taxation year, an amount of the affiliate that is described in subparagraph 95(2)(f)(ii), andEis the taxpayer’s specified participating percentage (as defined in subsection 18.2(1)) in respect of the affiliate for the affiliate taxation year; (dépense d’intérêts et de financement restreinte)",
      "text_fr": "dépense d’intérêts et de financement restreinte Quant à un contribuable pour une année d’imposition, s’entend de la somme obtenue par la formule suivante :A + B + Coù :Areprésente le total des sommes dont chacune représente la fraction d’un montant qui n’est pas déductible dans le calcul du revenu du contribuable pour l’année d’imposition provenant d’une entreprise ou d’un bien, ou le revenu imposable du contribuable, ou ne réduit pas la somme déterminée selon l’alinéa 3b) relativement au contribuable pour l’année, pour l’année, par l’effet du paragraphe 18.2(2);Bla somme déterminée selon l’alinéa 12(1)l.2) relativement au contribuable pour l’année d’imposition;Cle total des sommes dont chacune représente une somme obtenue par la formule suivante :D × Eoù :Dreprésente la fraction d’une somme qui n’est pas déductible par l’effet de la subdivision 95(2)f.11)(ii)(D)(I), ou une somme qui est incluse par l’effet de la subdivision 95(2)f.11)(ii)(D)(II), dans le calcul, relativement au contribuable pour une année d’imposition de la société affiliée (au sens du paragraphe 18.2(1)) d’une société étrangère affiliée contrôlée du contribuable se terminant dans l’année d’imposition, une somme de la société affiliée visée au sous-alinéa 95(2)f)(ii);Ele pourcentage de participation déterminé (au sens du paragraphe 18.2(1)) du contribuable relativement à la société affiliée pour l’année d’imposition de la société affiliée. (restricted interest and financing expense)",
      "hash64_en": "1220415447840722985",
      "hash64_fr": "5237362183979995000",
      "inforce_en": "2024-06-20",
      "amended_en": "2024-06-20",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ]
    },
    "111(9)": {
      "path": "111(9)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297073",
      "lims_id_fr": "289637",
      "marginal_en": "Exception",
      "marginal_fr": "Exception",
      "text_en": "(9)In this section, a taxpayer’s non-capital loss, restricted interest and financing expense, net capital loss, restricted farm loss, farm loss and limited partnership loss for a taxation year during which the taxpayer was not resident in Canada shall be determined as if(a)in the part of the year throughout which the taxpayer was non-resident, if section 114 applies to the taxpayer in respect of the year, and(b)throughout the year, in any other case,the taxpayer had no income other than income described in any of subparagraphs 115(1)(a)(i) to (vi), the taxpayer’s only taxable capital gains, allowable capital losses and allowable business investment losses were from dispositions of taxable Canadian property (other than treaty-protected property) and the taxpayer’s only other losses were losses from the duties of an office or employment performed by the taxpayer in Canada and businesses (other than treaty-protected businesses) carried on by the taxpayer in Canada.",
      "text_fr": "(9)Au présent article, la perte autre qu’une perte en capital, la dépense d’intérêts et de financement restreinte, la perte en capital nette, la perte agricole restreinte, la perte agricole et la perte comme commanditaire engagée ou subies par un contribuable pour une année d’imposition pendant laquelle il ne résidait pas au Canada sont calculées comme si :a)pendant la partie de l’année tout au long de laquelle le contribuable était un non-résident, si l’article 114 s’applique à lui pour l’année,b)tout au long de l’année, dans les autres cas,le seul revenu du contribuable était celui visé à l’un des sous-alinéas 115(1)a)(i) à (vi), ses seuls gains en capital imposables, seules pertes en capital déductibles et seules pertes déductibles au titre de placements d’entreprise résultaient de la disposition de biens canadiens imposables (sauf des biens protégés par traité) et ses seules autres pertes étaient des pertes résultant des fonctions d’une charge ou d’un emploi qu’il exerce au Canada et d’entreprises (sauf des entreprises protégées par traité) qu’il y exploite.",
      "hash64_en": "10061066332343240527",
      "hash64_fr": "12273684800402167585",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(9)(a)": {
      "path": "111(9)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297075",
      "lims_id_fr": "289639",
      "marginal_en": "Exception",
      "marginal_fr": "Exception",
      "text_en": "(a)in the part of the year throughout which the taxpayer was non-resident, if section 114 applies to the taxpayer in respect of the year, and",
      "text_fr": "a)pendant la partie de l’année tout au long de laquelle le contribuable était un non-résident, si l’article 114 s’applique à lui pour l’année,",
      "hash64_en": "1600796739535842028",
      "hash64_fr": "7916405878745570452",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(9)(b)": {
      "path": "111(9)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297076",
      "lims_id_fr": "289640",
      "marginal_en": "Exception",
      "marginal_fr": "Exception",
      "text_en": "(b)throughout the year, in any other case,",
      "text_fr": "b)tout au long de l’année, dans les autres cas,",
      "hash64_en": "11655233002847546578",
      "hash64_fr": "6736216596403189667",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(10)": {
      "path": "111(10)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297078",
      "lims_id_fr": "289642",
      "marginal_en": "Fuel tax rebate loss abatement",
      "marginal_fr": "Réduction de perte pour remise de taxe sur le combustible",
      "text_en": "(10)Where in a particular taxation year a taxpayer received an amount (in this subsection referred to as a “rebate”) as a fuel tax rebate under subsection 68.4(2) or (3.1) of the Excise Tax Act, in computing the taxpayer’s non-capital loss for a taxation year (in this subsection referred to as the “loss year”) that is one of the 7 taxation years preceding the particular year, there shall be deducted the lesser of(a)the amount determined by the formula10(A - B) - CwhereAis the total of all rebates received by the taxpayer in the particular year,Bis the total of all amounts, in respect of rebates received by the taxpayer in the particular year, repaid by the taxpayer under subsection 68.4(7) of that Act, andCis the total of all amounts, in respect of rebates received in the particular year, deducted under this subsection in computing the taxpayer’s non-capital losses for other taxation years; and(b)such amount as the taxpayer claims, not exceeding the portion of the taxpayer’s non-capital loss for the loss year (determined without reference to this subsection) that would be deductible in computing the taxpayer’s taxable income for the particular year if the taxpayer had sufficient income for the particular year from businesses carried on by the taxpayer in the particular year.",
      "text_fr": "(10)Le contribuable qui reçoit, au cours d’une année d’imposition donnée, un montant (appelé « remise » au présent paragraphe) à titre de remise de taxe sur le combustible en vertu des paragraphes 68.4(2) ou (3.1) de la Loi sur la taxe d’accise déduit, dans le calcul de sa perte autre qu’une perte en capital pour une année d’imposition (appelée « année de perte » au présent paragraphe) qui compte parmi les sept années d’imposition précédant l’année donnée, le moins élevé des montants suivants :a)le résultat du calcul suivant :10(A - B) - Coù :Areprésente le total des remises reçues par le contribuable au cours de l’année donnée,Ble total des sommes, relatives aux remises reçues par le contribuable au cours de l’année donnée, restituées par le contribuable en application du paragraphe 68.4(7) de cette loi,Cle total des montants, relatifs aux remises reçues au cours de l’année donnée, déduits en application du présent paragraphe dans le calcul des pertes autres que les pertes en capital du contribuable pour d’autres années d’imposition;b)le montant que le contribuable demande en déduction, n’excédant pas la fraction de sa perte autre qu’une perte en capital pour l’année de perte (déterminée compte non tenu du présent paragraphe) qui serait déductible dans le calcul de son revenu imposable pour l’année donnée s’il avait suffisamment de revenu pour cette année provenant d’entreprises qu’il exploite au cours de cette même année.",
      "hash64_en": "2118390916410211866",
      "hash64_fr": "774134649795808498",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(10)(a)": {
      "path": "111(10)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297080",
      "lims_id_fr": "289644",
      "marginal_en": "Fuel tax rebate loss abatement",
      "marginal_fr": "Réduction de perte pour remise de taxe sur le combustible",
      "text_en": "(a)the amount determined by the formula10(A - B) - CwhereAis the total of all rebates received by the taxpayer in the particular year,Bis the total of all amounts, in respect of rebates received by the taxpayer in the particular year, repaid by the taxpayer under subsection 68.4(7) of that Act, andCis the total of all amounts, in respect of rebates received in the particular year, deducted under this subsection in computing the taxpayer’s non-capital losses for other taxation years; and",
      "text_fr": "a)le résultat du calcul suivant :10(A - B) - Coù :Areprésente le total des remises reçues par le contribuable au cours de l’année donnée,Ble total des sommes, relatives aux remises reçues par le contribuable au cours de l’année donnée, restituées par le contribuable en application du paragraphe 68.4(7) de cette loi,Cle total des montants, relatifs aux remises reçues au cours de l’année donnée, déduits en application du présent paragraphe dans le calcul des pertes autres que les pertes en capital du contribuable pour d’autres années d’imposition;",
      "hash64_en": "6422044388367837479",
      "hash64_fr": "16144414570259005947",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(10)(b)": {
      "path": "111(10)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297086",
      "lims_id_fr": "289650",
      "marginal_en": "Fuel tax rebate loss abatement",
      "marginal_fr": "Réduction de perte pour remise de taxe sur le combustible",
      "text_en": "(b)such amount as the taxpayer claims, not exceeding the portion of the taxpayer’s non-capital loss for the loss year (determined without reference to this subsection) that would be deductible in computing the taxpayer’s taxable income for the particular year if the taxpayer had sufficient income for the particular year from businesses carried on by the taxpayer in the particular year.",
      "text_fr": "b)le montant que le contribuable demande en déduction, n’excédant pas la fraction de sa perte autre qu’une perte en capital pour l’année de perte (déterminée compte non tenu du présent paragraphe) qui serait déductible dans le calcul de son revenu imposable pour l’année donnée s’il avait suffisamment de revenu pour cette année provenant d’entreprises qu’il exploite au cours de cette même année.",
      "hash64_en": "16725673078935446657",
      "hash64_fr": "15515867328268577086",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(11)": {
      "path": "111(11)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297087",
      "lims_id_fr": "289651",
      "marginal_en": "Fuel tax rebate — partnerships",
      "marginal_fr": "Remise de la taxe sur le combustible — sociétés de personnes",
      "text_en": "(11)Where a taxpayer was a member of a partnership at any time in a fiscal period of the partnership during which it received a fuel tax rebate under subsection 68.4(2), (3) or (3.1) of the Excise Tax Act, the taxpayer is deemed(a)to have received at that time as a rebate under subsection 68.4(2), 68.4(3) or 68.4(3.1), as the case may be, of that Act an amount equal to that proportion of the amount of the rebate received by the partnership that the member’s share of the partnership’s income or loss for that fiscal period is of the whole of that income or loss, determined without reference to any rebate under section 68.4 of that Act; and(b)to have paid as a repayment under subsection 68.4(7) of that Act an amount equal to that proportion of all amounts repaid under subsection 68.4(7) of that Act in respect of the rebate that the member’s share of the partnership’s income or loss for that fiscal period is of the whole of that income or loss, determined without reference to any rebate under section 68.4 of that Act.",
      "text_fr": "(11)Le contribuable qui est l’associé d’une société de personnes à un moment d’un exercice de celle-ci au cours duquel elle reçoit une remise de taxe sur le combustible en vertu des paragraphes 68.4(2), (3) ou (3.1) de la Loi sur la taxe d’accise est réputé :a)avoir reçu à ce moment, à titre de remise en vertu des paragraphes 68.4(2), (3) ou (3.1) de cette loi, un montant correspondant au produit de la remise reçue par la société de personnes par le rapport entre la part de l’associé sur le revenu ou la perte de la société de personnes pour cet exercice et le total de ce revenu ou de cette perte, déterminé compte non tenu d’une remise prévue à l’article 68.4 de cette loi;b)avoir restitué en application du paragraphe 68.4(7) de cette loi un montant correspondant au produit des sommes restituées en application de ce paragraphe au titre de la remise par le rapport entre la part de l’associé sur le revenu ou la perte de la société de personnes pour cet exercice et le total de ce revenu ou de cette perte, déterminé compte non tenu d’une remise prévue à l’article 68.4 de cette loi.",
      "hash64_en": "7836371191313484757",
      "hash64_fr": "10346600432169223516",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(11)(a)": {
      "path": "111(11)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297089",
      "lims_id_fr": "289653",
      "marginal_en": "Fuel tax rebate — partnerships",
      "marginal_fr": "Remise de la taxe sur le combustible — sociétés de personnes",
      "text_en": "(a)to have received at that time as a rebate under subsection 68.4(2), 68.4(3) or 68.4(3.1), as the case may be, of that Act an amount equal to that proportion of the amount of the rebate received by the partnership that the member’s share of the partnership’s income or loss for that fiscal period is of the whole of that income or loss, determined without reference to any rebate under section 68.4 of that Act; and",
      "text_fr": "a)avoir reçu à ce moment, à titre de remise en vertu des paragraphes 68.4(2), (3) ou (3.1) de cette loi, un montant correspondant au produit de la remise reçue par la société de personnes par le rapport entre la part de l’associé sur le revenu ou la perte de la société de personnes pour cet exercice et le total de ce revenu ou de cette perte, déterminé compte non tenu d’une remise prévue à l’article 68.4 de cette loi;",
      "hash64_en": "6552627343293606660",
      "hash64_fr": "10830018036264140344",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(11)(b)": {
      "path": "111(11)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297090",
      "lims_id_fr": "289654",
      "marginal_en": "Fuel tax rebate — partnerships",
      "marginal_fr": "Remise de la taxe sur le combustible — sociétés de personnes",
      "text_en": "(b)to have paid as a repayment under subsection 68.4(7) of that Act an amount equal to that proportion of all amounts repaid under subsection 68.4(7) of that Act in respect of the rebate that the member’s share of the partnership’s income or loss for that fiscal period is of the whole of that income or loss, determined without reference to any rebate under section 68.4 of that Act.",
      "text_fr": "b)avoir restitué en application du paragraphe 68.4(7) de cette loi un montant correspondant au produit des sommes restituées en application de ce paragraphe au titre de la remise par le rapport entre la part de l’associé sur le revenu ou la perte de la société de personnes pour cet exercice et le total de ce revenu ou de cette perte, déterminé compte non tenu d’une remise prévue à l’article 68.4 de cette loi.",
      "hash64_en": "2533694928164281090",
      "hash64_fr": "12425279133332435950",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "111(12)": {
      "path": "111(12)",
      "section": "111",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297091",
      "lims_id_fr": "289655",
      "marginal_en": "Foreign currency debt on loss restriction event",
      "marginal_fr": "Dette en monnaie étrangère — fait lié à la restriction de pertes",
      "text_en": "(12)For the purposes of subsection (4), if at any time a taxpayer owes a foreign currency debt in respect of which the taxpayer would have had, if the foreign currency debt had been repaid at that time, a capital loss or gain, the taxpayer is deemed to own at the time (in this subsection referred to as the “measurement time”) that is immediately before that time a property(a)the adjusted cost base of which at the measurement time is the amount determined by the formulaA + B – CwhereAis the amount of principal owed by the taxpayer under the foreign currency debt at the measurement time, calculated, for greater certainty, using the exchange rate applicable at the measurement time,Bis the portion of any gain, previously recognized in respect of the foreign currency debt because of this section, that is reasonably attributable to the amount described in A, andCis the portion of any capital loss previously recognized in respect of the foreign currency debt because of this section, that is reasonably attributable to the amount described in A; and(b)the fair market value of which is the amount that would be the amount of the principal owed by the taxpayer under the foreign currency debt at the measurement time if that amount were calculated using the exchange rate applicable at the time of the original borrowing.",
      "text_fr": "(12)Pour l’application du paragraphe (4), le contribuable qui est débiteur, à un moment donné, d’une dette en monnaie étrangère relativement à laquelle il aurait eu une perte en capital ou un gain en capital si la dette avait été remboursée à ce moment est réputé être propriétaire, au moment (appelé « moment d’évaluation » au présent paragraphe) immédiatement avant le moment donné, d’un bien :a)d’une part, dont le prix de base rajusté au moment d’évaluation correspond à la somme obtenue par la formule suivante : A + B – Coù :Areprésente le montant de principal dont le contribuable est débiteur relativement à la dette en monnaie étrangère au moment d’évaluation, étant entendu que ce montant est calculé selon le taux de change en vigueur à ce moment,Bla partie de tout gain, constaté antérieurement relativement à la dette en monnaie étrangère par l’effet du présent article, qu’il est raisonnable d’attribuer à la valeur de l’élément A,Cla partie de toute perte en capital, constatée antérieurement relativement à la dette en monnaie étrangère par l’effet du présent article, qu’il est raisonnable d’attribuer à la valeur de l’élément A;b)d’autre part, dont la juste valeur marchande correspond à la somme qui correspondrait au montant de principal dont le contribuable est débiteur relativement à la dette en monnaie étrangère au moment d’évaluation si cette somme était calculée selon le taux de change en vigueur au moment de l’emprunt initial.",
      "hash64_en": "6094296844054729892",
      "hash64_fr": "12782969598034383802",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(12)(a)": {
      "path": "111(12)(a)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297093",
      "lims_id_fr": "289657",
      "marginal_en": "Foreign currency debt on loss restriction event",
      "marginal_fr": "Dette en monnaie étrangère — fait lié à la restriction de pertes",
      "text_en": "(a)the adjusted cost base of which at the measurement time is the amount determined by the formulaA + B – CwhereAis the amount of principal owed by the taxpayer under the foreign currency debt at the measurement time, calculated, for greater certainty, using the exchange rate applicable at the measurement time,Bis the portion of any gain, previously recognized in respect of the foreign currency debt because of this section, that is reasonably attributable to the amount described in A, andCis the portion of any capital loss previously recognized in respect of the foreign currency debt because of this section, that is reasonably attributable to the amount described in A; and",
      "text_fr": "a)d’une part, dont le prix de base rajusté au moment d’évaluation correspond à la somme obtenue par la formule suivante : A + B – Coù :Areprésente le montant de principal dont le contribuable est débiteur relativement à la dette en monnaie étrangère au moment d’évaluation, étant entendu que ce montant est calculé selon le taux de change en vigueur à ce moment,Bla partie de tout gain, constaté antérieurement relativement à la dette en monnaie étrangère par l’effet du présent article, qu’il est raisonnable d’attribuer à la valeur de l’élément A,Cla partie de toute perte en capital, constatée antérieurement relativement à la dette en monnaie étrangère par l’effet du présent article, qu’il est raisonnable d’attribuer à la valeur de l’élément A;",
      "hash64_en": "5188207273670626003",
      "hash64_fr": "7998357065807146738",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": [
        "A",
        "B",
        "C"
      ]
    },
    "111(12)(b)": {
      "path": "111(12)(b)",
      "section": "111",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "297099",
      "lims_id_fr": "289663",
      "marginal_en": "Foreign currency debt on loss restriction event",
      "marginal_fr": "Dette en monnaie étrangère — fait lié à la restriction de pertes",
      "text_en": "(b)the fair market value of which is the amount that would be the amount of the principal owed by the taxpayer under the foreign currency debt at the measurement time if that amount were calculated using the exchange rate applicable at the time of the original borrowing.",
      "text_fr": "b)d’autre part, dont la juste valeur marchande correspond à la somme qui correspondrait au montant de principal dont le contribuable est débiteur relativement à la dette en monnaie étrangère au moment d’évaluation si cette somme était calculée selon le taux de change en vigueur au moment de l’emprunt initial.",
      "hash64_en": "12373788418618726441",
      "hash64_fr": "2017604484859450365",
      "inforce_en": "2018-01-01",
      "amended_en": "2018-01-01",
      "formula_terms_en": []
    },
    "117": {
      "path": "117",
      "section": "117",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297736",
      "lims_id_fr": "290279",
      "marginal_en": "Tax payable under this Part",
      "marginal_fr": "Impôt payable en vertu de la présente partie",
      "text_en": "117(1)For the purposes of this Division, except section 120 (other than subparagraph (a)(ii) of the definition tax otherwise payable under this Part in subsection 120(4)), tax payable under this Part, tax otherwise payable under this Part and tax under this Part shall be computed as if this Part were read without reference to Division E.1.(2)The tax payable under this Part by an individual on the individual’s taxable income or taxable income earned in Canada, as the case may be (in this Subdivision referred to as the “amount taxable”) for a taxation year is(a)14% of the amount taxable, if the amount taxable is equal to or less than the amount determined for the taxation year in respect of $57,375;(b)if the amount taxable is greater than $57,375, but is equal to or less than $114,750, the maximum amount determinable in respect of the taxation year under paragraph (a), plus 20.5% of the amount by which the amount taxable exceeds $57,375 for the year;(c)if the amount taxable is greater than $114,750, but is equal to or less than $177,882, the maximum amount determinable in respect of the taxation year under paragraph (b), plus 26% of the amount by which the amount taxable exceeds $114,750 for the year;(d)if the amount taxable is greater than $177,882, but is equal to or less than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (c), plus 29% of the amount by which the amount taxable exceeds $177,882 for the year; and(e)if the amount taxable is greater than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (d), plus 33% of the amount by which the amount taxable exceeds $253,414 for the year.(2.1)The tax payable under this Part on the individual’s taxable income for a taxation year, as computed under subsection (2), is deemed to be the total of the amount otherwise computed under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 and Subdivision C, the lesser of(a)the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsections 122.7(2) and (3), and(b)the amount that(i)if the individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for th",
      "text_fr": "117(1)Pour l’application de la présente section, à l’exception de l’article 120 (sauf le sous-alinéa a)(ii) de la définition de impôt qu’il est par ailleurs tenu de payer en vertu de la présente partie au paragraphe 120(4)), l’impôt payable en vertu de la présente partie, l’impôt payable par ailleurs en vertu de la présente partie, l’impôt qu’il est par ailleurs tenu de payer en vertu de la présente partie, l’impôt en vertu de la présente partie, l’impôt prévu par la présente partie, l’impôt prévu à la présente partie, l’impôt prévu sous le régime de la présente partie et l’impôt à payer en vertu de la présente partie sont calculés compte non tenu de la section E.1 de la présente partie.(2)L’impôt payable par un particulier en vertu de la présente partie sur, selon le cas, son revenu imposable ou son revenu imposable gagné au Canada (appelé « montant imposable » à la présente sous-section) pour une année d’imposition correspond à ce qui suit :a)si le montant imposable n’excède pas la somme déterminée pour l’année par rapport à 57 375 $, 14 % de ce montant;b)si le montant imposable excède 57 375 $ sans excéder 114 750 $, la somme maximale déterminable pour l’année selon l’alinéa a) plus 20,5 % de l’excédent du montant imposable sur 57 375 $ pour l’année;c)si le montant imposable excède 114 750 $ sans excéder 177 882 $, la somme maximale déterminable pour l’année selon l’alinéa b) plus 26 % de l’excédent du montant imposable sur 114 750 $ pour l’année;d)si le montant imposable excède 177 882 $ sans excéder 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa c) plus 29 % de l’excédent du montant imposable sur 177 882 $ pour l’année;e)si le montant imposable excède 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa d) plus 33 % de l’excédent du montant imposable sur 253 414 $ pour l’année.(2.1)L’impôt payable en vertu de la présente partie sur le revenu imposable d’un particulier pour une année d’imposition, déterminé selon le paragraphe (2), est réputé correspondre au total de la somme déterminée par ailleurs selon ce paragraphe et, sauf pour l’application des articles 118 à 118.9, 120.2, 121 et de la sous-section C, de la moins élevée des sommes suivantes :a)le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon les paragrap",
      "hash64_en": "13297048174329885527",
      "hash64_fr": "18194562848010859950",
      "inforce_en": "2016-12-15",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(1)": {
      "path": "117(1)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297738",
      "lims_id_fr": "290281",
      "marginal_en": "Tax payable under this Part",
      "marginal_fr": "Impôt payable en vertu de la présente partie",
      "text_en": "(1)For the purposes of this Division, except section 120 (other than subparagraph (a)(ii) of the definition tax otherwise payable under this Part in subsection 120(4)), tax payable under this Part, tax otherwise payable under this Part and tax under this Part shall be computed as if this Part were read without reference to Division E.1.",
      "text_fr": "(1)Pour l’application de la présente section, à l’exception de l’article 120 (sauf le sous-alinéa a)(ii) de la définition de impôt qu’il est par ailleurs tenu de payer en vertu de la présente partie au paragraphe 120(4)), l’impôt payable en vertu de la présente partie, l’impôt payable par ailleurs en vertu de la présente partie, l’impôt qu’il est par ailleurs tenu de payer en vertu de la présente partie, l’impôt en vertu de la présente partie, l’impôt prévu par la présente partie, l’impôt prévu à la présente partie, l’impôt prévu sous le régime de la présente partie et l’impôt à payer en vertu de la présente partie sont calculés compte non tenu de la section E.1 de la présente partie.",
      "hash64_en": "6545761985795028015",
      "hash64_fr": "1768953810636242537",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(2)": {
      "path": "117(2)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559095",
      "lims_id_fr": "1547167",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(2)The tax payable under this Part by an individual on the individual’s taxable income or taxable income earned in Canada, as the case may be (in this Subdivision referred to as the “amount taxable”) for a taxation year is(a)14% of the amount taxable, if the amount taxable is equal to or less than the amount determined for the taxation year in respect of $57,375;(b)if the amount taxable is greater than $57,375, but is equal to or less than $114,750, the maximum amount determinable in respect of the taxation year under paragraph (a), plus 20.5% of the amount by which the amount taxable exceeds $57,375 for the year;(c)if the amount taxable is greater than $114,750, but is equal to or less than $177,882, the maximum amount determinable in respect of the taxation year under paragraph (b), plus 26% of the amount by which the amount taxable exceeds $114,750 for the year;(d)if the amount taxable is greater than $177,882, but is equal to or less than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (c), plus 29% of the amount by which the amount taxable exceeds $177,882 for the year; and(e)if the amount taxable is greater than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (d), plus 33% of the amount by which the amount taxable exceeds $253,414 for the year.",
      "text_fr": "(2)L’impôt payable par un particulier en vertu de la présente partie sur, selon le cas, son revenu imposable ou son revenu imposable gagné au Canada (appelé « montant imposable » à la présente sous-section) pour une année d’imposition correspond à ce qui suit :a)si le montant imposable n’excède pas la somme déterminée pour l’année par rapport à 57 375 $, 14 % de ce montant;b)si le montant imposable excède 57 375 $ sans excéder 114 750 $, la somme maximale déterminable pour l’année selon l’alinéa a) plus 20,5 % de l’excédent du montant imposable sur 57 375 $ pour l’année;c)si le montant imposable excède 114 750 $ sans excéder 177 882 $, la somme maximale déterminable pour l’année selon l’alinéa b) plus 26 % de l’excédent du montant imposable sur 114 750 $ pour l’année;d)si le montant imposable excède 177 882 $ sans excéder 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa c) plus 29 % de l’excédent du montant imposable sur 177 882 $ pour l’année;e)si le montant imposable excède 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa d) plus 33 % de l’excédent du montant imposable sur 253 414 $ pour l’année.",
      "hash64_en": "3794320170784871807",
      "hash64_fr": "7444567947942111222",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2)(a)": {
      "path": "117(2)(a)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559097",
      "lims_id_fr": "1547169",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(a)14% of the amount taxable, if the amount taxable is equal to or less than the amount determined for the taxation year in respect of $57,375;",
      "text_fr": "a)si le montant imposable n’excède pas la somme déterminée pour l’année par rapport à 57 375 $, 14 % de ce montant;",
      "hash64_en": "17514988189840706067",
      "hash64_fr": "15447867835453487370",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2)(b)": {
      "path": "117(2)(b)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559098",
      "lims_id_fr": "1547170",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(b)if the amount taxable is greater than $57,375, but is equal to or less than $114,750, the maximum amount determinable in respect of the taxation year under paragraph (a), plus 20.5% of the amount by which the amount taxable exceeds $57,375 for the year;",
      "text_fr": "b)si le montant imposable excède 57 375 $ sans excéder 114 750 $, la somme maximale déterminable pour l’année selon l’alinéa a) plus 20,5 % de l’excédent du montant imposable sur 57 375 $ pour l’année;",
      "hash64_en": "7186336310546947124",
      "hash64_fr": "7572789133967428100",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2)(c)": {
      "path": "117(2)(c)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559099",
      "lims_id_fr": "1547171",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(c)if the amount taxable is greater than $114,750, but is equal to or less than $177,882, the maximum amount determinable in respect of the taxation year under paragraph (b), plus 26% of the amount by which the amount taxable exceeds $114,750 for the year;",
      "text_fr": "c)si le montant imposable excède 114 750 $ sans excéder 177 882 $, la somme maximale déterminable pour l’année selon l’alinéa b) plus 26 % de l’excédent du montant imposable sur 114 750 $ pour l’année;",
      "hash64_en": "11394343687592400780",
      "hash64_fr": "6180032843335089399",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2)(d)": {
      "path": "117(2)(d)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559100",
      "lims_id_fr": "1547172",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(d)if the amount taxable is greater than $177,882, but is equal to or less than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (c), plus 29% of the amount by which the amount taxable exceeds $177,882 for the year; and",
      "text_fr": "d)si le montant imposable excède 177 882 $ sans excéder 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa c) plus 29 % de l’excédent du montant imposable sur 177 882 $ pour l’année;",
      "hash64_en": "12612383972164739562",
      "hash64_fr": "15830840934534387690",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2)(e)": {
      "path": "117(2)(e)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1559101",
      "lims_id_fr": "1547173",
      "marginal_en": "Rates for taxation years after 2024",
      "marginal_fr": "Taux pour les années d’imposition postérieures à 2024",
      "text_en": "(e)if the amount taxable is greater than $253,414, the maximum amount determinable in respect of the taxation year under paragraph (d), plus 33% of the amount by which the amount taxable exceeds $253,414 for the year.",
      "text_fr": "e)si le montant imposable excède 253 414 $, la somme maximale déterminable pour l’année selon l’alinéa d) plus 33 % de l’excédent du montant imposable sur 253 414 $ pour l’année.",
      "hash64_en": "4897255023748430603",
      "hash64_fr": "6608739763255226504",
      "inforce_en": "2026-03-12",
      "amended_en": "2026-03-12",
      "formula_terms_en": []
    },
    "117(2.1)": {
      "path": "117(2.1)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1416045",
      "lims_id_fr": "1405588",
      "marginal_en": "Adjustment to tax payable – advance payment",
      "marginal_fr": "Ajustement de l’impôt payable – versement anticipé",
      "text_en": "(2.1)The tax payable under this Part on the individual’s taxable income for a taxation year, as computed under subsection (2), is deemed to be the total of the amount otherwise computed under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 and Subdivision C, the lesser of(a)the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsections 122.7(2) and (3), and(b)the amount that(i)if the individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), and(B)on account of tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(3), of a person who is the individual’s cohabiting spouse or common-law partner (as defined in subsection 122.7(1)) at the end of the taxation year, and(ii)in any other case, is the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(2).",
      "text_fr": "(2.1)L’impôt payable en vertu de la présente partie sur le revenu imposable d’un particulier pour une année d’imposition, déterminé selon le paragraphe (2), est réputé correspondre au total de la somme déterminée par ailleurs selon ce paragraphe et, sauf pour l’application des articles 118 à 118.9, 120.2, 121 et de la sous-section C, de la moins élevée des sommes suivantes :a)le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon les paragraphes 122.7(2) et (3),b)la somme qui :(i)si le particulier est un particulier admissible pour l’application du paragraphe 122.7(2), est le total des sommes réputées avoir été payées au titre de l’impôt à payer en vertu de la présente partie :(A)par le particulier pour l’année d’imposition selon le paragraphe 122.72(1) ou (3),(B)d’une personne qui est son conjoint visé (au sens du paragraphe 122.7(1)) à la fin de l’année, pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(3),(ii)sinon, est le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(2).",
      "hash64_en": "14545878499563891251",
      "hash64_fr": "414520818290311705",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "117(2.1)(a)": {
      "path": "117(2.1)(a)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1416047",
      "lims_id_fr": "1405590",
      "marginal_en": "Adjustment to tax payable – advance payment",
      "marginal_fr": "Ajustement de l’impôt payable – versement anticipé",
      "text_en": "(a)the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsections 122.7(2) and (3), and",
      "text_fr": "a)le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon les paragraphes 122.7(2) et (3),",
      "hash64_en": "13738377203763247658",
      "hash64_fr": "11432294867237982027",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "117(2.1)(b)": {
      "path": "117(2.1)(b)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1416048",
      "lims_id_fr": "1405591",
      "marginal_en": "Adjustment to tax payable – advance payment",
      "marginal_fr": "Ajustement de l’impôt payable – versement anticipé",
      "text_en": "(b)the amount that(i)if the individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), and(B)on account of tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(3), of a person who is the individual’s cohabiting spouse or common-law partner (as defined in subsection 122.7(1)) at the end of the taxation year, and(ii)in any other case, is the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(2).",
      "text_fr": "b)la somme qui :(i)si le particulier est un particulier admissible pour l’application du paragraphe 122.7(2), est le total des sommes réputées avoir été payées au titre de l’impôt à payer en vertu de la présente partie :(A)par le particulier pour l’année d’imposition selon le paragraphe 122.72(1) ou (3),(B)d’une personne qui est son conjoint visé (au sens du paragraphe 122.7(1)) à la fin de l’année, pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(3),(ii)sinon, est le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(2).",
      "hash64_en": "9753484952719485358",
      "hash64_fr": "5813429359522386162",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "117(2.1)(b)(i)": {
      "path": "117(2.1)(b)(i)",
      "section": "117",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1416049",
      "lims_id_fr": "1405592",
      "marginal_en": "Adjustment to tax payable – advance payment",
      "marginal_fr": "Ajustement de l’impôt payable – versement anticipé",
      "text_en": "(i)if the individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), and(B)on account of tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(3), of a person who is the individual’s cohabiting spouse or common-law partner (as defined in subsection 122.7(1)) at the end of the taxation year, and",
      "text_fr": "(i)si le particulier est un particulier admissible pour l’application du paragraphe 122.7(2), est le total des sommes réputées avoir été payées au titre de l’impôt à payer en vertu de la présente partie :(A)par le particulier pour l’année d’imposition selon le paragraphe 122.72(1) ou (3),(B)d’une personne qui est son conjoint visé (au sens du paragraphe 122.7(1)) à la fin de l’année, pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(3),",
      "hash64_en": "18048680184376594799",
      "hash64_fr": "5947015577774957087",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "117(2.1)(b)(ii)": {
      "path": "117(2.1)(b)(ii)",
      "section": "117",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1416052",
      "lims_id_fr": "1405595",
      "marginal_en": "Adjustment to tax payable – advance payment",
      "marginal_fr": "Ajustement de l’impôt payable – versement anticipé",
      "text_en": "(ii)in any other case, is the total of all amounts deemed to have been paid on account of the individual’s tax payable under this Part for the taxation year under subsection 122.72(1) or (3), if subsection 122.72(1) were read without reference to subsection 122.7(2).",
      "text_fr": "(ii)sinon, est le total des sommes réputées avoir été payées au titre de l’impôt à payer par le particulier en vertu de la présente partie pour l’année d’imposition selon le paragraphe 122.72(1) ou (3), si le paragraphe 122.72(1) s’appliquait compte non tenu du paragraphe 122.7(2).",
      "hash64_en": "14052107179386390569",
      "hash64_fr": "10641312752817825245",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "117(3)": {
      "path": "117(3)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297748",
      "lims_id_fr": "290291",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(3)Each of the amounts of $30,754, $61,509 and $100,000 referred to in subsection (2) is deemed, for the purposes of applying subsection (2) to the 2004 taxation year, to be the greater of(a)the amount that would be used for the 2004 taxation year if this section were read without reference to this subsection, and(b)in the case of(i)the amount of $30,754, $35,000,(ii)the amount of $61,509, $70,000, and(iii)the amount of $100,000, $113,804.",
      "text_fr": "(3)Chacune des sommes de 30 754 $, 61 509 $ et 100 000 $ mentionnées au paragraphe (2) est réputée égale à la plus élevée des sommes ci-après pour ce qui est de l’application de ce paragraphe à l’année d’imposition 2004:a)la somme qui s’appliquerait à cette année si le présent article s’appliquait compte non tenu du présent paragraphe;b)en ce qui concerne :(i)la somme de 30 754 $: 35 000 $,(ii)la somme de 61 509 $: 70 000 $,(iii)la somme de 100 000 $: 113 804 $.",
      "hash64_en": "2293808600575410753",
      "hash64_fr": "12389858683137436593",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(3)(a)": {
      "path": "117(3)(a)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297750",
      "lims_id_fr": "290293",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(a)the amount that would be used for the 2004 taxation year if this section were read without reference to this subsection, and",
      "text_fr": "a)la somme qui s’appliquerait à cette année si le présent article s’appliquait compte non tenu du présent paragraphe;",
      "hash64_en": "4393386443114686148",
      "hash64_fr": "17820490610158945301",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(3)(b)": {
      "path": "117(3)(b)",
      "section": "117",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297751",
      "lims_id_fr": "290294",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(b)in the case of(i)the amount of $30,754, $35,000,(ii)the amount of $61,509, $70,000, and(iii)the amount of $100,000, $113,804.",
      "text_fr": "b)en ce qui concerne :(i)la somme de 30 754 $: 35 000 $,(ii)la somme de 61 509 $: 70 000 $,(iii)la somme de 100 000 $: 113 804 $.",
      "hash64_en": "2699053124129193349",
      "hash64_fr": "13737096479679966448",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(3)(b)(i)": {
      "path": "117(3)(b)(i)",
      "section": "117",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297752",
      "lims_id_fr": "290295",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(i)the amount of $30,754, $35,000,",
      "text_fr": "(i)la somme de 30 754 $: 35 000 $,",
      "hash64_en": "9752821174222699044",
      "hash64_fr": "16050228461820856112",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(3)(b)(ii)": {
      "path": "117(3)(b)(ii)",
      "section": "117",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297753",
      "lims_id_fr": "290296",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(ii)the amount of $61,509, $70,000, and",
      "text_fr": "(ii)la somme de 61 509 $: 70 000 $,",
      "hash64_en": "7774096258384606517",
      "hash64_fr": "6048230759917770882",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(3)(b)(iii)": {
      "path": "117(3)(b)(iii)",
      "section": "117",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297754",
      "lims_id_fr": "290297",
      "marginal_en": "Minimum thresholds for 2004",
      "marginal_fr": "Seuils minimaux pour 2004",
      "text_en": "(iii)the amount of $100,000, $113,804.",
      "text_fr": "(iii)la somme de 100 000 $: 113 804 $.",
      "hash64_en": "66254058035847061",
      "hash64_fr": "520244139150753441",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(6)": {
      "path": "117(6)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297755",
      "lims_id_fr": "290298",
      "marginal_en": "Tax payable under this Part",
      "marginal_fr": "Impôt payable en vertu de la présente partie",
      "text_en": "(6)[Repealed, 2000, c. 19, s. 22]",
      "text_fr": "(6)[Abrogé, 2000, ch. 19, art. 22]",
      "hash64_en": "9042596395418398378",
      "hash64_fr": "2949777805681939466",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117(7)": {
      "path": "117(7)",
      "section": "117",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297756",
      "lims_id_fr": "290299",
      "marginal_en": "Tax payable under this Part",
      "marginal_fr": "Impôt payable en vertu de la présente partie",
      "text_en": "(7)[Repealed, 1994, c. 7, Sch. VII, s. 6]",
      "text_fr": "(7)[Abrogé, 1994, ch. 7, ann. VII, art. 6]",
      "hash64_en": "14326242101762721094",
      "hash64_fr": "3230101273735598851",
      "inforce_en": "2016-12-15",
      "amended_en": "2016-12-15",
      "formula_terms_en": []
    },
    "117.1": {
      "path": "117.1",
      "section": "117.1",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297760",
      "lims_id_fr": "290303",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "Ajustement annuel",
      "text_en": "117.1(1)Each specified amount in relation to tax payable under this Part or Part I.2 for a taxation year shall be adjusted so that the amount to be used for the year under the provision for which the amount is relevant is the total of(a)the amount that would, but for subsection (3), be the amount to be used under the relevant provision for the preceding taxation year, and(b)the product obtained by multiplying(i)the amount referred to in paragraph (a)by(ii)the amount, adjusted in such manner as may be prescribed and rounded to the nearest one-thousandth, or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof, that is determined by the formula(A/B) - 1whereAis the Consumer Price Index for the 12 month period that ended on September 30 next before that year, andBis the Consumer Price Index for the 12 month period immediately preceding the period mentioned in the description of A.(1.1)[Repealed, 2017, c. 20, s. 11](2)For the purposes of subsection (1), each of the following amounts is a specified amount in relation to tax payable under this Part or Part I.2 for a taxation year:(a)the amount of $300 referred to in subparagraph 6(1)(b)(v.1);(b)the amount of $1,000 referred to in the formula in paragraph 8(1)(s);(b.1)the amount of $10,000 referred to in subparagraph 8(1)(t)(i), for a taxation year that begins after 2026;(c)the amount of $625,000 referred to in paragraph 110.6(2)(a), for a taxation year that begins after 2025;(d)each of the amounts expressed in dollars in subsection 117(2);(e)each of the amounts expressed in dollars in the description of B in subsection 118(1);(f)the amount of $12,298 in the description of A in subsection 118(1.1);(g)the amount of $15,000 in paragraph (d) of the description of F in subsection 118(1.1);(h)each of the amounts expressed in dollars in subsection 118(2);(i)the amount of $1,000 referred to in subsection 118(10);(j)the amount of $15,000 referred to in subsection 118.01(2);(k)each of the amounts expressed in dollars in subsection 118.2(1);(l)each of the amounts expressed in dollars in subsection 118.3(1);(m)each of the amounts expressed in dollars in subsection 122.5(3);(m.1)each of the amounts expressed in dollars in subsection 122.5(3.005), for a taxation year that begins after 2026;(n)the amount of $2,500 referred to in subsection 122.51(1);(o)each of the amounts expresse",
      "text_fr": "117.1(1)Chaque somme déterminée relativement à l’impôt à payer en vertu de la présente partie ou de la partie I.2 pour une année d’imposition est rajustée de façon que la somme applicable à l’année en vertu de la disposition pour laquelle elle est prise en compte soit égale au total de la somme applicable — compte non tenu du paragraphe (3) — à l’année d’imposition précédente et du produit de cette dernière somme par le montant — rajusté de la manière prévue par règlement et arrêté à la troisième décimale, les résultats ayant au moins cinq en quatrième décimale étant arrondis à la troisième décimale supérieure — obtenu par la formule suivante :(A/B) - 1où :Areprésente l’indice des prix à la consommation pour la période de 12 mois se terminant le 30 septembre précédant l’année;Bl’indice des prix à la consommation pour la période de 12 mois qui précède la période visée à l’élément A.(1.1)[Abrogé, 2017, ch. 20, art. 11](2)Pour l’application du paragraphe (1), chacune des sommes ci-après est une somme déterminée relativement à l’impôt à payer en vertu de la présente partie ou de la partie I.2 pour une année d’imposition :a)la somme de 300 $ visée au sous-alinéa 6(1)b)(v.1);b)la somme de 1 000 $ visée à la formule figurant à l’alinéa 8(1)s);b.1)la somme de 10 000 $ visée au sous-alinéa 8(1)t)(i), pour une année d’imposition qui commence après 2026;c)la somme de 625 000 $ visée à l’alinéa 110.6(2)a), pour une année d’imposition qui commence après 2025;d)chacune des sommes exprimées en dollars visées au paragraphe 117(2);e)chacune des sommes exprimées en dollars visées aux alinéas 118(1)a) à e);f)la somme de 12 298 $ visée à l’élément A au paragraphe 118(1.1);g)la somme de 15 000 $ visée à l’alinéa d) de l’élément F au paragraphe 118(1.1);h)chacune des sommes exprimées en dollars visées au paragraphe 118(2);i)la somme de 1 000 $ visée au paragraphe 118(10);j)la somme de 15 000 $ visée au paragraphe 118.01(2);k)chacune des sommes exprimées en dollars visées au paragraphe 118.2(1);l)chacune des sommes exprimées en dollars visées au paragraphe 118.3(1);m)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3);m.1)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3.005), pour une année d’imposition qui commence après 2026;n)la somme de 2 500 $ visée au paragraphe 122.51(1);o)chacune des sommes exprimées en dollars visées au paragraphe 122",
      "hash64_en": "16851708554784603435",
      "hash64_fr": "17493741928348614428",
      "inforce_en": "2019-01-01",
      "amended_en": "2026-06-18",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "117.1(1)": {
      "path": "117.1(1)",
      "section": "117.1",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297762",
      "lims_id_fr": "290305",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "Ajustement annuel",
      "text_en": "(1)Each specified amount in relation to tax payable under this Part or Part I.2 for a taxation year shall be adjusted so that the amount to be used for the year under the provision for which the amount is relevant is the total of(a)the amount that would, but for subsection (3), be the amount to be used under the relevant provision for the preceding taxation year, and(b)the product obtained by multiplying(i)the amount referred to in paragraph (a)by(ii)the amount, adjusted in such manner as may be prescribed and rounded to the nearest one-thousandth, or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof, that is determined by the formula(A/B) - 1whereAis the Consumer Price Index for the 12 month period that ended on September 30 next before that year, andBis the Consumer Price Index for the 12 month period immediately preceding the period mentioned in the description of A.",
      "text_fr": "(1)Chaque somme déterminée relativement à l’impôt à payer en vertu de la présente partie ou de la partie I.2 pour une année d’imposition est rajustée de façon que la somme applicable à l’année en vertu de la disposition pour laquelle elle est prise en compte soit égale au total de la somme applicable — compte non tenu du paragraphe (3) — à l’année d’imposition précédente et du produit de cette dernière somme par le montant — rajusté de la manière prévue par règlement et arrêté à la troisième décimale, les résultats ayant au moins cinq en quatrième décimale étant arrondis à la troisième décimale supérieure — obtenu par la formule suivante :(A/B) - 1où :Areprésente l’indice des prix à la consommation pour la période de 12 mois se terminant le 30 septembre précédant l’année;Bl’indice des prix à la consommation pour la période de 12 mois qui précède la période visée à l’élément A.",
      "hash64_en": "3967680650880757170",
      "hash64_fr": "10188138779188376485",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "117.1(1)(a)": {
      "path": "117.1(1)(a)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309976",
      "lims_id_fr": "",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "",
      "text_en": "(a)the amount that would, but for subsection (3), be the amount to be used under the relevant provision for the preceding taxation year, and",
      "text_fr": "",
      "hash64_en": "6527843887560829600",
      "hash64_fr": "0",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(1)(b)": {
      "path": "117.1(1)(b)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297764",
      "lims_id_fr": "",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "",
      "text_en": "(b)the product obtained by multiplying(i)the amount referred to in paragraph (a)by(ii)the amount, adjusted in such manner as may be prescribed and rounded to the nearest one-thousandth, or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof, that is determined by the formula(A/B) - 1whereAis the Consumer Price Index for the 12 month period that ended on September 30 next before that year, andBis the Consumer Price Index for the 12 month period immediately preceding the period mentioned in the description of A.",
      "text_fr": "",
      "hash64_en": "15903945205698756539",
      "hash64_fr": "0",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "117.1(1)(b)(i)": {
      "path": "117.1(1)(b)(i)",
      "section": "117.1",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297765",
      "lims_id_fr": "",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "",
      "text_en": "(i)the amount referred to in paragraph (a)",
      "text_fr": "",
      "hash64_en": "15078165403879442709",
      "hash64_fr": "0",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(1)(b)(ii)": {
      "path": "117.1(1)(b)(ii)",
      "section": "117.1",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297767",
      "lims_id_fr": "",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "",
      "text_en": "(ii)the amount, adjusted in such manner as may be prescribed and rounded to the nearest one-thousandth, or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof, that is determined by the formula(A/B) - 1whereAis the Consumer Price Index for the 12 month period that ended on September 30 next before that year, andBis the Consumer Price Index for the 12 month period immediately preceding the period mentioned in the description of A.",
      "text_fr": "",
      "hash64_en": "17912488938278682660",
      "hash64_fr": "0",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "117.1(1.1)": {
      "path": "117.1(1.1)",
      "section": "117.1",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297772",
      "lims_id_fr": "290310",
      "marginal_en": "Annual adjustment",
      "marginal_fr": "Ajustement annuel",
      "text_en": "(1.1)[Repealed, 2017, c. 20, s. 11]",
      "text_fr": "(1.1)[Abrogé, 2017, ch. 20, art. 11]",
      "hash64_en": "2795078282339519923",
      "hash64_fr": "5019694953980628166",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(2)": {
      "path": "117.1(2)",
      "section": "117.1",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309977",
      "lims_id_fr": "1300416",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(2)For the purposes of subsection (1), each of the following amounts is a specified amount in relation to tax payable under this Part or Part I.2 for a taxation year:(a)the amount of $300 referred to in subparagraph 6(1)(b)(v.1);(b)the amount of $1,000 referred to in the formula in paragraph 8(1)(s);(b.1)the amount of $10,000 referred to in subparagraph 8(1)(t)(i), for a taxation year that begins after 2026;(c)the amount of $625,000 referred to in paragraph 110.6(2)(a), for a taxation year that begins after 2025;(d)each of the amounts expressed in dollars in subsection 117(2);(e)each of the amounts expressed in dollars in the description of B in subsection 118(1);(f)the amount of $12,298 in the description of A in subsection 118(1.1);(g)the amount of $15,000 in paragraph (d) of the description of F in subsection 118(1.1);(h)each of the amounts expressed in dollars in subsection 118(2);(i)the amount of $1,000 referred to in subsection 118(10);(j)the amount of $15,000 referred to in subsection 118.01(2);(k)each of the amounts expressed in dollars in subsection 118.2(1);(l)each of the amounts expressed in dollars in subsection 118.3(1);(m)each of the amounts expressed in dollars in subsection 122.5(3);(m.1)each of the amounts expressed in dollars in subsection 122.5(3.005), for a taxation year that begins after 2026;(n)the amount of $2,500 referred to in subsection 122.51(1);(o)each of the amounts expressed in dollars in subsection 122.51(2);(p)the amount of $14,000 referred to in subsection 122.7(1.3);(q)the amounts of $1,395 and $2,403 in the description of A, and each of the amounts expressed in dollars in the description of B, in subsection 122.7(2);(r)the amount of $720 in the description of C, and each of the amounts expressed in dollars in the description of D, in subsection 122.7(3);(s)the amount of $10,000 in the description of B in subsection 122.91(2); and(t)each of the amounts expressed in dollars in Part I.2.",
      "text_fr": "(2)Pour l’application du paragraphe (1), chacune des sommes ci-après est une somme déterminée relativement à l’impôt à payer en vertu de la présente partie ou de la partie I.2 pour une année d’imposition :a)la somme de 300 $ visée au sous-alinéa 6(1)b)(v.1);b)la somme de 1 000 $ visée à la formule figurant à l’alinéa 8(1)s);b.1)la somme de 10 000 $ visée au sous-alinéa 8(1)t)(i), pour une année d’imposition qui commence après 2026;c)la somme de 625 000 $ visée à l’alinéa 110.6(2)a), pour une année d’imposition qui commence après 2025;d)chacune des sommes exprimées en dollars visées au paragraphe 117(2);e)chacune des sommes exprimées en dollars visées aux alinéas 118(1)a) à e);f)la somme de 12 298 $ visée à l’élément A au paragraphe 118(1.1);g)la somme de 15 000 $ visée à l’alinéa d) de l’élément F au paragraphe 118(1.1);h)chacune des sommes exprimées en dollars visées au paragraphe 118(2);i)la somme de 1 000 $ visée au paragraphe 118(10);j)la somme de 15 000 $ visée au paragraphe 118.01(2);k)chacune des sommes exprimées en dollars visées au paragraphe 118.2(1);l)chacune des sommes exprimées en dollars visées au paragraphe 118.3(1);m)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3);m.1)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3.005), pour une année d’imposition qui commence après 2026;n)la somme de 2 500 $ visée au paragraphe 122.51(1);o)chacune des sommes exprimées en dollars visées au paragraphe 122.51(2);p)la somme de 14 000 $ visée au paragraphe 122.7(1.3);q)les sommes de 1 395 $ et de 2 403 $ visées à l’élément A de la formule figurant au paragraphe 122.7(2) et chacune des sommes exprimées en dollars visées à l’élément B de cette formule;r)la somme de 720 $ visée à l’élément C de la formule figurant au paragraphe 122.7(3) et chacune des sommes exprimées en dollars visées à l’élément D de cette formule;s)la somme de 10 000 $ visée à l’élément B de la formule figurant au paragraphe 122.91(2);t)chacune des sommes exprimées en dollars visées par la partie I.2.",
      "hash64_en": "6482468461611446712",
      "hash64_fr": "13072473085178023274",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(a)": {
      "path": "117.1(2)(a)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309979",
      "lims_id_fr": "1300418",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(a)the amount of $300 referred to in subparagraph 6(1)(b)(v.1);",
      "text_fr": "a)la somme de 300 $ visée au sous-alinéa 6(1)b)(v.1);",
      "hash64_en": "466000118973927403",
      "hash64_fr": "15062694667197358629",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(b)": {
      "path": "117.1(2)(b)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309980",
      "lims_id_fr": "1300419",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(b)the amount of $1,000 referred to in the formula in paragraph 8(1)(s);",
      "text_fr": "b)la somme de 1 000 $ visée à la formule figurant à l’alinéa 8(1)s);",
      "hash64_en": "3560783584442819238",
      "hash64_fr": "2720793617491127093",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(b.1)": {
      "path": "117.1(2)(b.1)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1589870",
      "lims_id_fr": "1577827",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(b.1)the amount of $10,000 referred to in subparagraph 8(1)(t)(i), for a taxation year that begins after 2026;",
      "text_fr": "b.1)la somme de 10 000 $ visée au sous-alinéa 8(1)t)(i), pour une année d’imposition qui commence après 2026;",
      "hash64_en": "12274691629374825667",
      "hash64_fr": "12425555547251059869",
      "inforce_en": "2026-06-18",
      "amended_en": "2026-06-18",
      "formula_terms_en": []
    },
    "117.1(2)(c)": {
      "path": "117.1(2)(c)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1568910",
      "lims_id_fr": "1556659",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(c)the amount of $625,000 referred to in paragraph 110.6(2)(a), for a taxation year that begins after 2025;",
      "text_fr": "c)la somme de 625 000 $ visée à l’alinéa 110.6(2)a), pour une année d’imposition qui commence après 2025;",
      "hash64_en": "2810948209366323994",
      "hash64_fr": "6869957409963452580",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "117.1(2)(d)": {
      "path": "117.1(2)(d)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309982",
      "lims_id_fr": "1300421",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(d)each of the amounts expressed in dollars in subsection 117(2);",
      "text_fr": "d)chacune des sommes exprimées en dollars visées au paragraphe 117(2);",
      "hash64_en": "6898935122747819866",
      "hash64_fr": "10544408348410838248",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(e)": {
      "path": "117.1(2)(e)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309983",
      "lims_id_fr": "1300422",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(e)each of the amounts expressed in dollars in the description of B in subsection 118(1);",
      "text_fr": "e)chacune des sommes exprimées en dollars visées aux alinéas 118(1)a) à e);",
      "hash64_en": "18123696619009170060",
      "hash64_fr": "6761782099423135732",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(f)": {
      "path": "117.1(2)(f)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309984",
      "lims_id_fr": "1300423",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(f)the amount of $12,298 in the description of A in subsection 118(1.1);",
      "text_fr": "f)la somme de 12 298 $ visée à l’élément A au paragraphe 118(1.1);",
      "hash64_en": "16015181763599353070",
      "hash64_fr": "2187624356857453903",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(g)": {
      "path": "117.1(2)(g)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309985",
      "lims_id_fr": "1300424",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(g)the amount of $15,000 in paragraph (d) of the description of F in subsection 118(1.1);",
      "text_fr": "g)la somme de 15 000 $ visée à l’alinéa d) de l’élément F au paragraphe 118(1.1);",
      "hash64_en": "14464754207926119153",
      "hash64_fr": "2489458362325060049",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(h)": {
      "path": "117.1(2)(h)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309986",
      "lims_id_fr": "1300425",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(h)each of the amounts expressed in dollars in subsection 118(2);",
      "text_fr": "h)chacune des sommes exprimées en dollars visées au paragraphe 118(2);",
      "hash64_en": "9025038021741420483",
      "hash64_fr": "12819977283715120739",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(i)": {
      "path": "117.1(2)(i)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309987",
      "lims_id_fr": "1300426",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(i)the amount of $1,000 referred to in subsection 118(10);",
      "text_fr": "i)la somme de 1 000 $ visée au paragraphe 118(10);",
      "hash64_en": "13268663401731920883",
      "hash64_fr": "8899086982941623756",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(j)": {
      "path": "117.1(2)(j)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309988",
      "lims_id_fr": "1300427",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(j)the amount of $15,000 referred to in subsection 118.01(2);",
      "text_fr": "j)la somme de 15 000 $ visée au paragraphe 118.01(2);",
      "hash64_en": "4769830476394806670",
      "hash64_fr": "18359681651270664930",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(k)": {
      "path": "117.1(2)(k)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309989",
      "lims_id_fr": "1300428",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(k)each of the amounts expressed in dollars in subsection 118.2(1);",
      "text_fr": "k)chacune des sommes exprimées en dollars visées au paragraphe 118.2(1);",
      "hash64_en": "9351825012593965468",
      "hash64_fr": "7684790650360995015",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(l)": {
      "path": "117.1(2)(l)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309990",
      "lims_id_fr": "1300429",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(l)each of the amounts expressed in dollars in subsection 118.3(1);",
      "text_fr": "l)chacune des sommes exprimées en dollars visées au paragraphe 118.3(1);",
      "hash64_en": "4066424207943402716",
      "hash64_fr": "1939632871764169721",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(m)": {
      "path": "117.1(2)(m)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309991",
      "lims_id_fr": "1300430",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(m)each of the amounts expressed in dollars in subsection 122.5(3);",
      "text_fr": "m)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3);",
      "hash64_en": "2348277876393430525",
      "hash64_fr": "3487298074262721648",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(m.1)": {
      "path": "117.1(2)(m.1)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1556117",
      "lims_id_fr": "1544821",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(m.1)each of the amounts expressed in dollars in subsection 122.5(3.005), for a taxation year that begins after 2026;",
      "text_fr": "m.1)chacune des sommes exprimées en dollars visées au paragraphe 122.5(3.005), pour une année d’imposition qui commence après 2026;",
      "hash64_en": "12308470266418589800",
      "hash64_fr": "13639582392105709242",
      "inforce_en": "2026-02-12",
      "amended_en": "2026-02-12",
      "formula_terms_en": []
    },
    "117.1(2)(n)": {
      "path": "117.1(2)(n)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309992",
      "lims_id_fr": "1300431",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(n)the amount of $2,500 referred to in subsection 122.51(1);",
      "text_fr": "n)la somme de 2 500 $ visée au paragraphe 122.51(1);",
      "hash64_en": "1728028366177872467",
      "hash64_fr": "817694248211975825",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(o)": {
      "path": "117.1(2)(o)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309993",
      "lims_id_fr": "1300432",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(o)each of the amounts expressed in dollars in subsection 122.51(2);",
      "text_fr": "o)chacune des sommes exprimées en dollars visées au paragraphe 122.51(2);",
      "hash64_en": "2129456158364136649",
      "hash64_fr": "9343612414511923386",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(p)": {
      "path": "117.1(2)(p)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309994",
      "lims_id_fr": "1300433",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(p)the amount of $14,000 referred to in subsection 122.7(1.3);",
      "text_fr": "p)la somme de 14 000 $ visée au paragraphe 122.7(1.3);",
      "hash64_en": "2187453942916582719",
      "hash64_fr": "17724419415235011424",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(q)": {
      "path": "117.1(2)(q)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309995",
      "lims_id_fr": "1300434",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(q)the amounts of $1,395 and $2,403 in the description of A, and each of the amounts expressed in dollars in the description of B, in subsection 122.7(2);",
      "text_fr": "q)les sommes de 1 395 $ et de 2 403 $ visées à l’élément A de la formule figurant au paragraphe 122.7(2) et chacune des sommes exprimées en dollars visées à l’élément B de cette formule;",
      "hash64_en": "8097666805735264788",
      "hash64_fr": "1776180735508337597",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(r)": {
      "path": "117.1(2)(r)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309996",
      "lims_id_fr": "1300435",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(r)the amount of $720 in the description of C, and each of the amounts expressed in dollars in the description of D, in subsection 122.7(3);",
      "text_fr": "r)la somme de 720 $ visée à l’élément C de la formule figurant au paragraphe 122.7(3) et chacune des sommes exprimées en dollars visées à l’élément D de cette formule;",
      "hash64_en": "17481022556877666404",
      "hash64_fr": "12830822086396685189",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(s)": {
      "path": "117.1(2)(s)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309997",
      "lims_id_fr": "1300436",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(s)the amount of $10,000 in the description of B in subsection 122.91(2); and",
      "text_fr": "s)la somme de 10 000 $ visée à l’élément B de la formule figurant au paragraphe 122.91(2);",
      "hash64_en": "6980421831140336783",
      "hash64_fr": "1318330171208305961",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(2)(t)": {
      "path": "117.1(2)(t)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1309998",
      "lims_id_fr": "1300437",
      "marginal_en": "Annual adjustment — amounts",
      "marginal_fr": "Ajustement annuel — montants",
      "text_en": "(t)each of the amounts expressed in dollars in Part I.2.",
      "text_fr": "t)chacune des sommes exprimées en dollars visées par la partie I.2.",
      "hash64_en": "10478334601500875424",
      "hash64_fr": "15735842919916975930",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "117.1(3)": {
      "path": "117.1(3)",
      "section": "117.1",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297774",
      "lims_id_fr": "290312",
      "marginal_en": "Rounding",
      "marginal_fr": "Arrondissement",
      "text_en": "(3)Where an amount referred to in this section, when adjusted as provided in this section, is not a multiple of one dollar, it shall be rounded to the nearest multiple of one dollar or, where it is equidistant from two such consecutive multiples, to the higher thereof.",
      "text_fr": "(3)Pour toute somme visée au présent article qui est à rajuster conformément au présent article, les résultats sont arrêtés à l’unité, ceux qui ont au moins cinq en première décimale étant arrondis à l’unité supérieure.",
      "hash64_en": "2962486769385071845",
      "hash64_fr": "18201831316457455345",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(4)": {
      "path": "117.1(4)",
      "section": "117.1",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297776",
      "lims_id_fr": "290314",
      "marginal_en": "Consumer Price Index",
      "marginal_fr": "Indice des prix à la consommation pour 12 mois",
      "text_en": "(4)In this section, the Consumer Price Index for any 12 month period is the result arrived at by(a)aggregating the Consumer Price Index for Canada, as published by Statistics Canada under the authority of the Statistics Act, adjusted in such manner as is prescribed, for each month in that period;(b)dividing the aggregate obtained under paragraph 117.1(4)(a) by twelve; and(c)rounding the result obtained under paragraph 117.1(4)(b) to the nearest one-thousandth or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof.",
      "text_fr": "(4)Au présent article, l’indice des prix à la consommation pour une période de 12 mois est obtenu par :a)l’addition des indices mensuels des prix à la consommation de la période pour le Canada, publiés par Statistique Canada en application de la Loi sur la statistique, rajustés de la manière prévue par règlement;b)la division de ce total par 12;c)l’arrêt du quotient ainsi obtenu à la troisième décimale, les résultats ayant au moins cinq en quatrième décimale étant arrondis à la troisième décimale supérieure.",
      "hash64_en": "10266528231688985894",
      "hash64_fr": "9046478930138181019",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(4)(a)": {
      "path": "117.1(4)(a)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297778",
      "lims_id_fr": "290316",
      "marginal_en": "Consumer Price Index",
      "marginal_fr": "Indice des prix à la consommation pour 12 mois",
      "text_en": "(a)aggregating the Consumer Price Index for Canada, as published by Statistics Canada under the authority of the Statistics Act, adjusted in such manner as is prescribed, for each month in that period;",
      "text_fr": "a)l’addition des indices mensuels des prix à la consommation de la période pour le Canada, publiés par Statistique Canada en application de la Loi sur la statistique, rajustés de la manière prévue par règlement;",
      "hash64_en": "7685485112727832382",
      "hash64_fr": "12293854343897065690",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(4)(b)": {
      "path": "117.1(4)(b)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297779",
      "lims_id_fr": "290317",
      "marginal_en": "Consumer Price Index",
      "marginal_fr": "Indice des prix à la consommation pour 12 mois",
      "text_en": "(b)dividing the aggregate obtained under paragraph 117.1(4)(a) by twelve; and",
      "text_fr": "b)la division de ce total par 12;",
      "hash64_en": "5327571367035795544",
      "hash64_fr": "7541045218036345485",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "117.1(4)(c)": {
      "path": "117.1(4)(c)",
      "section": "117.1",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297780",
      "lims_id_fr": "290318",
      "marginal_en": "Consumer Price Index",
      "marginal_fr": "Indice des prix à la consommation pour 12 mois",
      "text_en": "(c)rounding the result obtained under paragraph 117.1(4)(b) to the nearest one-thousandth or, where the result obtained is equidistant from two consecutive one-thousandths, to the higher thereof.",
      "text_fr": "c)l’arrêt du quotient ainsi obtenu à la troisième décimale, les résultats ayant au moins cinq en quatrième décimale étant arrondis à la troisième décimale supérieure.",
      "hash64_en": "7629037816961366770",
      "hash64_fr": "9097885902059329765",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "118": {
      "path": "118",
      "section": "118",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297783",
      "lims_id_fr": "290321",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "118(1)For the purpose of computing the tax payable under this Part by an individual for a taxation year, there may be deducted an amount determined by the formulaA × BwhereAis the appropriate percentage for the year, andBis the total of,(a)in the case of an individual who at any time in the year is a married person or a person who is in a common-law partnership who supports the individual’s spouse or common-law partner and is not living separate and apart from the spouse or common-law partner by reason of a breakdown of their marriage or common-law partnership, an amount equal to the total of(i)the basic personal amount of the individual for the year, and(ii)the amount determined by the formulaC + C.01 − C.1whereC is(A)$2,150 if the spouse or common-law partner is dependent on the individual by reason of mental or physical infirmity, and(B)in any other case, nil,C.01is the basic personal amount of the individual for the year, andC.1is the income of the individual’s spouse or common-law partner for the year or, if the individual and the individual’s spouse or common-law partner are living separate and apart at the end of the year because of a breakdown of their marriage or common-law partnership, the spouse’s or common-law partner’s income for the year while married to, or in a common-law partnership with, the individual and not so separated,(b)in the case of an individual who does not claim a deduction for the year because of paragraph 118(1)(a) and who, at any time in the year,(i)is(A)a person who is unmarried and who does not live in a common-law partnership, or(B)a person who is married or in a common-law partnership, who neither supported nor lived with their spouse or common-law partner and who is not supported by that spouse or common-law partner, and(ii)whether alone or jointly with one or more other persons, maintains a self-contained domestic establishment (in which the individual lives) and actually supports in that establishment a person who, at that time, is(A)except in the case of a child of the individual, resident in Canada,(B)wholly dependent for support on the individual, or the individual and the other person or persons, as the case may be,(C)related to the individual, and(D)except in the case of a parent or grandparent of the individual, either under 18 years of age or so dependent by reason of mental or physical infirmity,an amount equal ",
      "text_fr": "118(1)Le produit de la multiplication du total des montants visés aux alinéas a) à e) par le taux de base pour l’année est déductible dans le calcul de l’impôt payable par un particulier en vertu de la présente partie pour une année d’imposition;a)si, à un moment de l’année, le particulier est marié ou vit en union de fait et subvient aux besoins de son époux ou conjoint de fait dont il ne vit pas séparé pour cause d’échec de leur mariage ou union de fait, le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule suivante :C + C.01 − C.1où :Creprésente :(i)2 150 $, si l’époux ou le conjoint de fait est à la charge du particulier en raison d’une infirmité mentale ou physique,(ii)zéro, dans les autres cas,C.01le montant personnel de base du particulier pour l’année,C.1 le revenu de l’époux ou du conjoint de fait pour l’année ou, si le particulier et son époux ou conjoint de fait vivent séparés à la fin de l’année pour cause d’échec de leur mariage ou union de fait, le revenu de l’époux ou du conjoint de fait pour l’année pendant le mariage ou l’union de fait, selon le cas, et pendant qu’il ne vivait pas ainsi séparé du particulier;b)le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule ci-après si le particulier ne demande pas de déduction pour l’année par l’effet de l’alinéa a) et si, à un moment de l’année :(i)d’une part, il n’est pas marié ou ne vit pas en union de fait ou, dans le cas contraire, ne vit pas avec son époux ou conjoint de fait ni ne subvient aux besoins de celui-ci, pas plus que son époux ou conjoint de fait ne subvient à ses besoins,(ii)d’autre part, il tient, seul ou avec une ou plusieurs autres personnes, et habite un établissement domestique autonome où il subvient aux besoins d’une personne qui, à ce moment, remplit les conditions suivantes :(A)elle réside au Canada, sauf s’il s’agit d’un enfant du particulier,(B)elle est entièrement à charge soit du particulier, soit du particulier et d’une ou de plusieurs de ces autres personnes,(C)elle est liée au particulier,(D)sauf s’il s’agit du père, de la mère, du grand-père ou de la grand-mère du particulier, elle est soit âgée de moins de 18 ans, soit à charge en raison d’une infirmité mentale ou physique,D + D.01 − D.1où :Dreprésente :(i)2 150 $, si :(A)la personne à charge est âgée de 18 ans ou plu",
      "hash64_en": "14686227839221397814",
      "hash64_fr": "3347375505662618310",
      "inforce_en": "2018-06-21",
      "amended_en": "2026-03-26",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "C.01",
        "C.1",
        "D",
        "D.01",
        "D.1",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L"
      ]
    },
    "118(1)": {
      "path": "118(1)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297785",
      "lims_id_fr": "290323",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(1)For the purpose of computing the tax payable under this Part by an individual for a taxation year, there may be deducted an amount determined by the formulaA × BwhereAis the appropriate percentage for the year, andBis the total of,(a)in the case of an individual who at any time in the year is a married person or a person who is in a common-law partnership who supports the individual’s spouse or common-law partner and is not living separate and apart from the spouse or common-law partner by reason of a breakdown of their marriage or common-law partnership, an amount equal to the total of(i)the basic personal amount of the individual for the year, and(ii)the amount determined by the formulaC + C.01 − C.1whereC is(A)$2,150 if the spouse or common-law partner is dependent on the individual by reason of mental or physical infirmity, and(B)in any other case, nil,C.01is the basic personal amount of the individual for the year, andC.1is the income of the individual’s spouse or common-law partner for the year or, if the individual and the individual’s spouse or common-law partner are living separate and apart at the end of the year because of a breakdown of their marriage or common-law partnership, the spouse’s or common-law partner’s income for the year while married to, or in a common-law partnership with, the individual and not so separated,(b)in the case of an individual who does not claim a deduction for the year because of paragraph 118(1)(a) and who, at any time in the year,(i)is(A)a person who is unmarried and who does not live in a common-law partnership, or(B)a person who is married or in a common-law partnership, who neither supported nor lived with their spouse or common-law partner and who is not supported by that spouse or common-law partner, and(ii)whether alone or jointly with one or more other persons, maintains a self-contained domestic establishment (in which the individual lives) and actually supports in that establishment a person who, at that time, is(A)except in the case of a child of the individual, resident in Canada,(B)wholly dependent for support on the individual, or the individual and the other person or persons, as the case may be,(C)related to the individual, and(D)except in the case of a parent or grandparent of the individual, either under 18 years of age or so dependent by reason of mental or physical infirmity,an amount equal to ",
      "text_fr": "(1)Le produit de la multiplication du total des montants visés aux alinéas a) à e) par le taux de base pour l’année est déductible dans le calcul de l’impôt payable par un particulier en vertu de la présente partie pour une année d’imposition;a)si, à un moment de l’année, le particulier est marié ou vit en union de fait et subvient aux besoins de son époux ou conjoint de fait dont il ne vit pas séparé pour cause d’échec de leur mariage ou union de fait, le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule suivante :C + C.01 − C.1où :Creprésente :(i)2 150 $, si l’époux ou le conjoint de fait est à la charge du particulier en raison d’une infirmité mentale ou physique,(ii)zéro, dans les autres cas,C.01le montant personnel de base du particulier pour l’année,C.1 le revenu de l’époux ou du conjoint de fait pour l’année ou, si le particulier et son époux ou conjoint de fait vivent séparés à la fin de l’année pour cause d’échec de leur mariage ou union de fait, le revenu de l’époux ou du conjoint de fait pour l’année pendant le mariage ou l’union de fait, selon le cas, et pendant qu’il ne vivait pas ainsi séparé du particulier;b)le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule ci-après si le particulier ne demande pas de déduction pour l’année par l’effet de l’alinéa a) et si, à un moment de l’année :(i)d’une part, il n’est pas marié ou ne vit pas en union de fait ou, dans le cas contraire, ne vit pas avec son époux ou conjoint de fait ni ne subvient aux besoins de celui-ci, pas plus que son époux ou conjoint de fait ne subvient à ses besoins,(ii)d’autre part, il tient, seul ou avec une ou plusieurs autres personnes, et habite un établissement domestique autonome où il subvient aux besoins d’une personne qui, à ce moment, remplit les conditions suivantes :(A)elle réside au Canada, sauf s’il s’agit d’un enfant du particulier,(B)elle est entièrement à charge soit du particulier, soit du particulier et d’une ou de plusieurs de ces autres personnes,(C)elle est liée au particulier,(D)sauf s’il s’agit du père, de la mère, du grand-père ou de la grand-mère du particulier, elle est soit âgée de moins de 18 ans, soit à charge en raison d’une infirmité mentale ou physique,D + D.01 − D.1où :Dreprésente :(i)2 150 $, si :(A)la personne à charge est âgée de 18 ans ou plus à",
      "hash64_en": "9058585781093787684",
      "hash64_fr": "3858113893719149673",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "C.01",
        "C.1",
        "D",
        "D.01",
        "D.1",
        "E"
      ]
    },
    "118(1)(a)": {
      "path": "118(1)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297790",
      "lims_id_fr": "290324",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(a)in the case of an individual who at any time in the year is a married person or a person who is in a common-law partnership who supports the individual’s spouse or common-law partner and is not living separate and apart from the spouse or common-law partner by reason of a breakdown of their marriage or common-law partnership, an amount equal to the total of(i)the basic personal amount of the individual for the year, and(ii)the amount determined by the formulaC + C.01 − C.1whereC is(A)$2,150 if the spouse or common-law partner is dependent on the individual by reason of mental or physical infirmity, and(B)in any other case, nil,C.01is the basic personal amount of the individual for the year, andC.1is the income of the individual’s spouse or common-law partner for the year or, if the individual and the individual’s spouse or common-law partner are living separate and apart at the end of the year because of a breakdown of their marriage or common-law partnership, the spouse’s or common-law partner’s income for the year while married to, or in a common-law partnership with, the individual and not so separated,",
      "text_fr": "a)si, à un moment de l’année, le particulier est marié ou vit en union de fait et subvient aux besoins de son époux ou conjoint de fait dont il ne vit pas séparé pour cause d’échec de leur mariage ou union de fait, le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule suivante :C + C.01 − C.1où :Creprésente :(i)2 150 $, si l’époux ou le conjoint de fait est à la charge du particulier en raison d’une infirmité mentale ou physique,(ii)zéro, dans les autres cas,C.01le montant personnel de base du particulier pour l’année,C.1 le revenu de l’époux ou du conjoint de fait pour l’année ou, si le particulier et son époux ou conjoint de fait vivent séparés à la fin de l’année pour cause d’échec de leur mariage ou union de fait, le revenu de l’époux ou du conjoint de fait pour l’année pendant le mariage ou l’union de fait, selon le cas, et pendant qu’il ne vivait pas ainsi séparé du particulier;",
      "hash64_en": "16025413246157227958",
      "hash64_fr": "5153300007545792678",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "C",
        "C.01",
        "C.1"
      ]
    },
    "118(1)(a)(i)": {
      "path": "118(1)(a)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310000",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "(i)the basic personal amount of the individual for the year, and",
      "text_fr": "",
      "hash64_en": "2170456053862094972",
      "hash64_fr": "0",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "118(1)(a)(ii)": {
      "path": "118(1)(a)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297793",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "(ii)the amount determined by the formulaC + C.01 − C.1whereC is(A)$2,150 if the spouse or common-law partner is dependent on the individual by reason of mental or physical infirmity, and(B)in any other case, nil,C.01is the basic personal amount of the individual for the year, andC.1is the income of the individual’s spouse or common-law partner for the year or, if the individual and the individual’s spouse or common-law partner are living separate and apart at the end of the year because of a breakdown of their marriage or common-law partnership, the spouse’s or common-law partner’s income for the year while married to, or in a common-law partnership with, the individual and not so separated,",
      "text_fr": "",
      "hash64_en": "10370050207272208260",
      "hash64_fr": "0",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "C",
        "C.01",
        "C.1"
      ]
    },
    "118(1)(b)": {
      "path": "118(1)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297800",
      "lims_id_fr": "290332",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(b)in the case of an individual who does not claim a deduction for the year because of paragraph 118(1)(a) and who, at any time in the year,(i)is(A)a person who is unmarried and who does not live in a common-law partnership, or(B)a person who is married or in a common-law partnership, who neither supported nor lived with their spouse or common-law partner and who is not supported by that spouse or common-law partner, and(ii)whether alone or jointly with one or more other persons, maintains a self-contained domestic establishment (in which the individual lives) and actually supports in that establishment a person who, at that time, is(A)except in the case of a child of the individual, resident in Canada,(B)wholly dependent for support on the individual, or the individual and the other person or persons, as the case may be,(C)related to the individual, and(D)except in the case of a parent or grandparent of the individual, either under 18 years of age or so dependent by reason of mental or physical infirmity,an amount equal to the total of(iii)the basic personal amount of the individual for the year, and(iv)the amount determined by the formulaD + D.01 − D.1whereD is(A)$2,150 if(I)the dependent person is, at the end of the taxation year, 18 years of age or older and is, at any time in the year, dependent on the individual by reason of mental or physical infirmity, or(II)the dependent person is a person, other than a child of the individual in respect of whom paragraph (b.1) applies, who, at the end of the taxation year, is under the age of 18 years and who, by reason of mental or physical infirmity, is likely to be, for a long and continuous period of indefinite duration, dependent on others for significantly more assistance in attending to the dependent person’s personal needs and care, when compared to persons of the same age, and is so dependent on the individual at any time in the year, and(B)in any other case, nil,D.01is the basic personal amount of the individual for the year, andD.1is the dependent person’s income for the year,",
      "text_fr": "b)le total du montant personnel de base du particulier pour l’année et de la somme obtenue par la formule ci-après si le particulier ne demande pas de déduction pour l’année par l’effet de l’alinéa a) et si, à un moment de l’année :(i)d’une part, il n’est pas marié ou ne vit pas en union de fait ou, dans le cas contraire, ne vit pas avec son époux ou conjoint de fait ni ne subvient aux besoins de celui-ci, pas plus que son époux ou conjoint de fait ne subvient à ses besoins,(ii)d’autre part, il tient, seul ou avec une ou plusieurs autres personnes, et habite un établissement domestique autonome où il subvient aux besoins d’une personne qui, à ce moment, remplit les conditions suivantes :(A)elle réside au Canada, sauf s’il s’agit d’un enfant du particulier,(B)elle est entièrement à charge soit du particulier, soit du particulier et d’une ou de plusieurs de ces autres personnes,(C)elle est liée au particulier,(D)sauf s’il s’agit du père, de la mère, du grand-père ou de la grand-mère du particulier, elle est soit âgée de moins de 18 ans, soit à charge en raison d’une infirmité mentale ou physique,D + D.01 − D.1où :Dreprésente :(i)2 150 $, si :(A)la personne à charge est âgée de 18 ans ou plus à la fin de l’année et était à la charge du particulier au cours de l’année en raison d’une infirmité mentale ou physique,(B)la personne à charge est une personne, sauf un enfant du particulier relativement auquel l’alinéa b.1) s’applique, qui, à la fin de l’année, est âgée de moins de 18 ans et qui, en raison d’une infirmité mentale ou physique, dépendra vraisemblablement d’autrui, pour une longue période continue d’une durée indéterminée, pour ses besoins et soins personnels, et ce dans une mesure plus importante que d’autres personnes du même âge, et qui dépendait ainsi du particulier au cours de l’année,(ii)zéro, dans les autres cas,D.01le montant personnel de base du particulier pour l’année,D.1 le revenu de la personne à charge pour l’année;",
      "hash64_en": "13110122485486288022",
      "hash64_fr": "4070711904338448593",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "D",
        "D.01",
        "D.1"
      ]
    },
    "118(1)(b)(i)": {
      "path": "118(1)(b)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297802",
      "lims_id_fr": "290334",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(i)is(A)a person who is unmarried and who does not live in a common-law partnership, or(B)a person who is married or in a common-law partnership, who neither supported nor lived with their spouse or common-law partner and who is not supported by that spouse or common-law partner, and",
      "text_fr": "(i)d’une part, il n’est pas marié ou ne vit pas en union de fait ou, dans le cas contraire, ne vit pas avec son époux ou conjoint de fait ni ne subvient aux besoins de celui-ci, pas plus que son époux ou conjoint de fait ne subvient à ses besoins,",
      "hash64_en": "13282848585278157867",
      "hash64_fr": "11688576297673114496",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(b)(ii)": {
      "path": "118(1)(b)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297805",
      "lims_id_fr": "290335",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(ii)whether alone or jointly with one or more other persons, maintains a self-contained domestic establishment (in which the individual lives) and actually supports in that establishment a person who, at that time, is(A)except in the case of a child of the individual, resident in Canada,(B)wholly dependent for support on the individual, or the individual and the other person or persons, as the case may be,(C)related to the individual, and(D)except in the case of a parent or grandparent of the individual, either under 18 years of age or so dependent by reason of mental or physical infirmity,",
      "text_fr": "(ii)d’autre part, il tient, seul ou avec une ou plusieurs autres personnes, et habite un établissement domestique autonome où il subvient aux besoins d’une personne qui, à ce moment, remplit les conditions suivantes :(A)elle réside au Canada, sauf s’il s’agit d’un enfant du particulier,(B)elle est entièrement à charge soit du particulier, soit du particulier et d’une ou de plusieurs de ces autres personnes,(C)elle est liée au particulier,(D)sauf s’il s’agit du père, de la mère, du grand-père ou de la grand-mère du particulier, elle est soit âgée de moins de 18 ans, soit à charge en raison d’une infirmité mentale ou physique,",
      "hash64_en": "11144160017133033293",
      "hash64_fr": "1787010907997077100",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(b)(iii)": {
      "path": "118(1)(b)(iii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310007",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "(iii)the basic personal amount of the individual for the year, and",
      "text_fr": "",
      "hash64_en": "12734876886406629904",
      "hash64_fr": "0",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "118(1)(b)(iv)": {
      "path": "118(1)(b)(iv)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297812",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "(iv)the amount determined by the formulaD + D.01 − D.1whereD is(A)$2,150 if(I)the dependent person is, at the end of the taxation year, 18 years of age or older and is, at any time in the year, dependent on the individual by reason of mental or physical infirmity, or(II)the dependent person is a person, other than a child of the individual in respect of whom paragraph (b.1) applies, who, at the end of the taxation year, is under the age of 18 years and who, by reason of mental or physical infirmity, is likely to be, for a long and continuous period of indefinite duration, dependent on others for significantly more assistance in attending to the dependent person’s personal needs and care, when compared to persons of the same age, and is so dependent on the individual at any time in the year, and(B)in any other case, nil,D.01is the basic personal amount of the individual for the year, andD.1is the dependent person’s income for the year,",
      "text_fr": "",
      "hash64_en": "16659229397311474758",
      "hash64_fr": "0",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "D",
        "D.01",
        "D.1"
      ]
    },
    "118(1)(b.1)": {
      "path": "118(1)(b.1)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297821",
      "lims_id_fr": "290348",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(b.1)$2,150 for each child, who is under the age of 18 years at the end of the taxation year, of the individual and who, by reason of mental or physical infirmity, is likely to be, for a long and continuous period of indefinite duration, dependent on others for significantly more assistance in attending to the child’s personal needs and care, when compared to children of the same age if(i)the child ordinarily resides throughout the taxation year with the individual together with another parent of the child, or(ii)except if subparagraph (i) applies, the individual(A)may deduct an amount under paragraph (b) in respect of the child, or(B)could deduct an amount under paragraph (b) in respect of the child if(I)paragraph (4)(a) and the reference in paragraph (4)(b) to “or the same domestic establishment” did not apply to the individual for the taxation year, and(II)the child had no income for the year,",
      "text_fr": "b.1)2 150 $ pour chaque enfant du particulier qui est âgé de moins de 18 ans à la fin de l’année et qui, en raison d’une infirmité mentale ou physique, dépendra vraisemblablement d’autrui, pour une longue période continue d’une durée indéterminée, pour ses besoins et soins personnels dans une mesure plus importante que d’autres enfants du même âge si l’une des conditions ci-après est remplie :(i)l’enfant réside habituellement, tout au long de l’année, avec le particulier et un autre parent de l’enfant,(ii)sauf en cas d’application du sous-alinéa (i), le particulier :(A)soit peut déduire une somme en application de l’alinéa b) relativement à l’enfant,(B)soit pourrait déduire une somme en application de l’alinéa b) relativement à l’enfant si les faits ci-après étaient avérés :(I)l’alinéa (4)a) et le passage « ou pour le même établissement domestique autonome » à l’alinéa (4)b) ne s’appliquaient pas au particulier pour l’année,(II)l’enfant n’avait pas de revenu pour l’année.",
      "hash64_en": "11317512278333946065",
      "hash64_fr": "12886458728826606544",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(b.1)(i)": {
      "path": "118(1)(b.1)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297823",
      "lims_id_fr": "290350",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(i)the child ordinarily resides throughout the taxation year with the individual together with another parent of the child, or",
      "text_fr": "(i)l’enfant réside habituellement, tout au long de l’année, avec le particulier et un autre parent de l’enfant,",
      "hash64_en": "9868302136314981853",
      "hash64_fr": "9579815837535879759",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(b.1)(ii)": {
      "path": "118(1)(b.1)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297824",
      "lims_id_fr": "290351",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(ii)except if subparagraph (i) applies, the individual(A)may deduct an amount under paragraph (b) in respect of the child, or(B)could deduct an amount under paragraph (b) in respect of the child if(I)paragraph (4)(a) and the reference in paragraph (4)(b) to “or the same domestic establishment” did not apply to the individual for the taxation year, and(II)the child had no income for the year,",
      "text_fr": "(ii)sauf en cas d’application du sous-alinéa (i), le particulier :(A)soit peut déduire une somme en application de l’alinéa b) relativement à l’enfant,(B)soit pourrait déduire une somme en application de l’alinéa b) relativement à l’enfant si les faits ci-après étaient avérés :(I)l’alinéa (4)a) et le passage « ou pour le même établissement domestique autonome » à l’alinéa (4)b) ne s’appliquaient pas au particulier pour l’année,(II)l’enfant n’avait pas de revenu pour l’année.",
      "hash64_en": "9729342992193501385",
      "hash64_fr": "2209156898264875985",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(c)": {
      "path": "118(1)(c)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310011",
      "lims_id_fr": "1300445",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(c)except in the case of an individual entitled to a deduction because of paragraph (a) or (b), the basic personal amount of the individual for the year,",
      "text_fr": "c)le montant personnel de base du particulier pour l’année, sauf si le particulier a droit à une déduction en application de l’alinéa a) ou b);",
      "hash64_en": "6581879074715606935",
      "hash64_fr": "3641912890208198955",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "118(1)(c.1)": {
      "path": "118(1)(c.1)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297831",
      "lims_id_fr": "290358",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(c.1)[Repealed, 2017, c. 20, s. 12]",
      "text_fr": "c.1)[Abrogé, 2017, ch. 20, art. 12]",
      "hash64_en": "9058931027737045333",
      "hash64_fr": "18006840993635819076",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(d)": {
      "path": "118(1)(d)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297832",
      "lims_id_fr": "290359",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(d)for each person who, at any time in the year,(i)is dependent on the individual because of mental or physical infirmity, and(ii)either(A)is a spouse or common-law partner of the individual, or(B)has attained the age of 18 years and is a dependant of the individual,the amount determined by the formula$6,883 − EwhereEis the amount, if any, by which the dependant’s income for the year exceeds $16,163, and",
      "text_fr": "d)le montant obtenu par la formule ci-après, pour chaque personne qui, à un moment de l’année, remplit les conditions suivantes :(i)elle est à la charge du particulier en raison d’une infirmité mentale ou physique,(ii)l’un des énoncés ci-après se vérifie à l’égard d’elle :(A)elle est l’époux ou le conjoint de fait du particulier,(B)elle est âgée d’au moins 18 ans et est une personne à charge du particulier,6 883 $ – Eoù : Ereprésente l’excédent éventuel du revenu de la personne pour l’année sur 16 163 $;",
      "hash64_en": "7392338961701162437",
      "hash64_fr": "14987276168542521718",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "E"
      ]
    },
    "118(1)(d)(i)": {
      "path": "118(1)(d)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297834",
      "lims_id_fr": "290361",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(i)is dependent on the individual because of mental or physical infirmity, and",
      "text_fr": "(i)elle est à la charge du particulier en raison d’une infirmité mentale ou physique,",
      "hash64_en": "13769439250700616733",
      "hash64_fr": "2808873440245782306",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(d)(ii)": {
      "path": "118(1)(d)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297835",
      "lims_id_fr": "290362",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(ii)either(A)is a spouse or common-law partner of the individual, or(B)has attained the age of 18 years and is a dependant of the individual,",
      "text_fr": "(ii)l’un des énoncés ci-après se vérifie à l’égard d’elle :(A)elle est l’époux ou le conjoint de fait du particulier,(B)elle est âgée d’au moins 18 ans et est une personne à charge du particulier,",
      "hash64_en": "12309110442175651837",
      "hash64_fr": "10365947581029336269",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)(e)": {
      "path": "118(1)(e)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297842",
      "lims_id_fr": "290368",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(e)in the case of an individual entitled to a deduction in respect of a person because of paragraph (a) or (b) and who would also be entitled, but for paragraph (4)(c), to a deduction because of paragraph (d) in respect of the person, the amount by which the amount that would be determined under paragraph (d) exceeds the amount determined under paragraph (a) or (b), as the case may be, in respect of the person.",
      "text_fr": "e)dans le cas où le particulier a droit à une déduction pour une personne par l’effet des alinéas a) ou b) et aurait droit à une déduction pour la même personne par l’effet de l’alinéa d) si ce n’était l’alinéa (4)c), l’excédent du montant qui serait déterminé selon l’alinéa d) sur celui déterminé selon les alinéas a) ou b), selon le cas, relativement à la personne.",
      "hash64_en": "4090071940617282985",
      "hash64_fr": "663559058050779116",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)[A]": {
      "path": "118(1)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297788",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "Ais the appropriate percentage for the year, and",
      "text_fr": "",
      "hash64_en": "6474018248478434308",
      "hash64_fr": "0",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1)[B]": {
      "path": "118(1)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297789",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "Bis the total of,",
      "text_fr": "",
      "hash64_en": "14159980889535637044",
      "hash64_fr": "0",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(1.1)": {
      "path": "118(1.1)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310014",
      "lims_id_fr": "1300447",
      "marginal_en": "Definition of",
      "marginal_fr": "Définition de",
      "text_en": "(1.1)For the purposes of subsection (1), basic personal amount, of an individual for a taxation year, means the amount determined by the formulaA + BwhereAis $12,298; andBis the amount determined by the formulaC − D × EwhereCis the amount determined by the formulaF − GwhereFis(a)for the 2020 taxation year, $13,229,(b)for the 2021 taxation year, $13,808,(c)for the 2022 taxation year, $14,398, and(d)for the 2023 and subsequent taxation years, $15,000, andGis the amount determined for A,Dis the amount determined for C, andEis(a)if the individual’s income for the year is less than or equal to the first dollar amount for the year referred to in paragraph 117(2)(d), nil, and(b)in any other case, the lesser of 1 and the amount determined by the formula(H − I)/JwhereHis the individual’s income for the year,Iis the first dollar amount for the year referred to in paragraph 117(2)(d), andJis the amount determined by the formulaK − LwhereKis the first dollar amount for the year referred to in paragraph 117(2)(e), andLis the amount determined for I.",
      "text_fr": "(1.1)Pour l’application du paragraphe (1), le montant personnel de base d’un particulier pour une année d’imposition s’entend de la somme obtenue par la formule suivante :A + Boù :Areprésente 12 298 $;Bla somme obtenue par la formule suivante :C − D × Eoù :Creprésente la somme obtenue par la formule suivante :F − Goù :Freprésente :a)13 229 $ pour l’année d’imposition 2020,b)13 808 $ pour l’année d’imposition 2021,c)14 398 $ pour l’année d’imposition 2022,d)15 000 $ pour les années d’imposition 2023 et suivantes,Gla valeur de l’élément A,Dla valeur de l’élément C,E :a)si le revenu du particulier pour l’année n’excède pas la première somme pour l’année mentionnée à l’alinéa 117(2)d), zéro,b)dans les autres cas, le moins élevé entre 1 et la somme obtenue par la formule suivante :(H − I)/Joù :Hreprésente le revenu du particulier pour l’année,Ila première somme pour l’année mentionnée à l’alinéa 117(2)d),Jla somme obtenue par la formule suivante :K − Loù :Kreprésente la première somme pour l’année mentionnée à l’alinéa 117(2)e),Lla valeur de l’élément I.",
      "hash64_en": "7890375591571983154",
      "hash64_fr": "17284189432458691827",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L"
      ]
    },
    "118(1.1)[A]": {
      "path": "118(1.1)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310018",
      "lims_id_fr": "1300451",
      "marginal_en": "Definition of",
      "marginal_fr": "Définition de",
      "text_en": "Ais $12,298; and",
      "text_fr": "Areprésente 12 298 $;",
      "hash64_en": "1032907503111646007",
      "hash64_fr": "687241632294801307",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "118(1.1)[B]": {
      "path": "118(1.1)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1310019",
      "lims_id_fr": "1300452",
      "marginal_en": "Definition of",
      "marginal_fr": "Définition de",
      "text_en": "Bis the amount determined by the formulaC − D × EwhereCis the amount determined by the formulaF − GwhereFis(a)for the 2020 taxation year, $13,229,(b)for the 2021 taxation year, $13,808,(c)for the 2022 taxation year, $14,398, and(d)for the 2023 and subsequent taxation years, $15,000, andGis the amount determined for A,Dis the amount determined for C, andEis(a)if the individual’s income for the year is less than or equal to the first dollar amount for the year referred to in paragraph 117(2)(d), nil, and(b)in any other case, the lesser of 1 and the amount determined by the formula(H − I)/JwhereHis the individual’s income for the year,Iis the first dollar amount for the year referred to in paragraph 117(2)(d), andJis the amount determined by the formulaK − LwhereKis the first dollar amount for the year referred to in paragraph 117(2)(e), andLis the amount determined for I.",
      "text_fr": "Bla somme obtenue par la formule suivante :C − D × Eoù :Creprésente la somme obtenue par la formule suivante :F − Goù :Freprésente :a)13 229 $ pour l’année d’imposition 2020,b)13 808 $ pour l’année d’imposition 2021,c)14 398 $ pour l’année d’imposition 2022,d)15 000 $ pour les années d’imposition 2023 et suivantes,Gla valeur de l’élément A,Dla valeur de l’élément C,E :a)si le revenu du particulier pour l’année n’excède pas la première somme pour l’année mentionnée à l’alinéa 117(2)d), zéro,b)dans les autres cas, le moins élevé entre 1 et la somme obtenue par la formule suivante :(H − I)/Joù :Hreprésente le revenu du particulier pour l’année,Ila première somme pour l’année mentionnée à l’alinéa 117(2)d),Jla somme obtenue par la formule suivante :K − Loù :Kreprésente la première somme pour l’année mentionnée à l’alinéa 117(2)e),Lla valeur de l’élément I.",
      "hash64_en": "16539875196023337004",
      "hash64_fr": "14463237405631262438",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": [
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L"
      ]
    },
    "118(2)": {
      "path": "118(2)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297844",
      "lims_id_fr": "290370",
      "marginal_en": "Age credit",
      "marginal_fr": "Crédit pour personnes âgées",
      "text_en": "(2)For the purpose of computing the tax payable under this Part for a taxation year by an individual who, before the end of the year, has attained the age of 65 years, there may be deducted the amount determined by the formulaA × ($6,408 – B)whereAis the appropriate percentage for the year; andBis 15% of the amount, if any, by which the individual’s income for the year would exceed $25,921 if, in computing that income, no amount were included in respect of a gain from a disposition of property to which section 79 applies and no amount were deductible under paragraph 20(1)(ww).",
      "text_fr": "(2)Le particulier qui a atteint l’âge de 65 ans avant la fin d’une année d’imposition peut déduire le résultat du calcul suivant dans le calcul de son impôt payable en vertu de la présente partie pour l’année :A × (6 408 $ – B)où :Areprésente le taux de base pour l’année;Ble montant qui représenterait 15 % de l’excédent éventuel du revenu du particulier pour l’année sur 25 921 $ si, dans le calcul de ce revenu, aucun montant n’était inclus au titre d’un gain provenant d’une disposition de bien à laquelle s’applique l’article 79 et aucun montant n’était déductible en application de l’alinéa 20(1)ww).",
      "hash64_en": "18390191527298136557",
      "hash64_fr": "10543470955404013196",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "118(2)[A]": {
      "path": "118(2)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297848",
      "lims_id_fr": "290374",
      "marginal_en": "Age credit",
      "marginal_fr": "Crédit pour personnes âgées",
      "text_en": "Ais the appropriate percentage for the year; and",
      "text_fr": "Areprésente le taux de base pour l’année;",
      "hash64_en": "12893492937630127293",
      "hash64_fr": "8886616974222413210",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(2)[B]": {
      "path": "118(2)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297849",
      "lims_id_fr": "290375",
      "marginal_en": "Age credit",
      "marginal_fr": "Crédit pour personnes âgées",
      "text_en": "Bis 15% of the amount, if any, by which the individual’s income for the year would exceed $25,921 if, in computing that income, no amount were included in respect of a gain from a disposition of property to which section 79 applies and no amount were deductible under paragraph 20(1)(ww).",
      "text_fr": "Ble montant qui représenterait 15 % de l’excédent éventuel du revenu du particulier pour l’année sur 25 921 $ si, dans le calcul de ce revenu, aucun montant n’était inclus au titre d’un gain provenant d’une disposition de bien à laquelle s’applique l’article 79 et aucun montant n’était déductible en application de l’alinéa 20(1)ww).",
      "hash64_en": "6720277660229423055",
      "hash64_fr": "792836099597135106",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3)": {
      "path": "118(3)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297850",
      "lims_id_fr": "290376",
      "marginal_en": "Pension credit",
      "marginal_fr": "Crédit pour pension",
      "text_en": "(3)For the purpose of computing the tax payable under this Part by an individual for a taxation year, there may be deducted an amount determined by the formulaA × BwhereAis the appropriate percentage for the year; andBis the lesser of(a)$2,000, and(b)the total of(i)the eligible pension income of the individual for the taxation year,(ii)the total of all amounts received by the individual in the year on account of a retirement income security benefit under Part 2 of the Veterans Well-being Act, and(iii)the total of all amounts received by the individual in the year on account of an income replacement benefit payable to the individual under Part 2 of the Veterans Well-being Act, if the amount is determined under subsection 19.1(1), paragraph 23(1)(b) or subsection 26.1(1) of that Act (as modified, where applicable, under Part 5 of that Act).",
      "text_fr": "(3)Le montant déterminé selon la formule suivante est déductible dans le calcul de l’impôt payable par un particulier en vertu de la présente partie pour une année d’imposition :A × Boù :Areprésente le taux de base pour l’année;Bla moins élevée des sommes suivantes :a)2 000 $;b)le total des sommes suivantes :(i)le revenu de pension déterminé du particulier pour l’année,(ii)le total des sommes qu’il reçoit au cours de l’année au titre d’une allocation de sécurité du revenu de retraite qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans,(iii)le total des sommes qu’il reçoit au cours de l’année au titre d’une prestation de remplacement du revenu qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans et dont le montant est déterminé en vertu du paragraphe 19.1(1), de l’alinéa 23(1)b) ou du paragraphe 26.1(1) de cette loi, tel que ce montant est modifié, le cas échéant, en vertu de la partie 5 de cette loi.",
      "hash64_en": "15383663473009344917",
      "hash64_fr": "10018841376464747234",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "118(3)[A]": {
      "path": "118(3)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297854",
      "lims_id_fr": "290380",
      "marginal_en": "Pension credit",
      "marginal_fr": "Crédit pour pension",
      "text_en": "Ais the appropriate percentage for the year; and",
      "text_fr": "Areprésente le taux de base pour l’année;",
      "hash64_en": "5781262076160635584",
      "hash64_fr": "13848521438167317502",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3)[B]": {
      "path": "118(3)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297855",
      "lims_id_fr": "290381",
      "marginal_en": "Pension credit",
      "marginal_fr": "Crédit pour pension",
      "text_en": "Bis the lesser of(a)$2,000, and(b)the total of(i)the eligible pension income of the individual for the taxation year,(ii)the total of all amounts received by the individual in the year on account of a retirement income security benefit under Part 2 of the Veterans Well-being Act, and(iii)the total of all amounts received by the individual in the year on account of an income replacement benefit payable to the individual under Part 2 of the Veterans Well-being Act, if the amount is determined under subsection 19.1(1), paragraph 23(1)(b) or subsection 26.1(1) of that Act (as modified, where applicable, under Part 5 of that Act).",
      "text_fr": "Bla moins élevée des sommes suivantes :a)2 000 $;b)le total des sommes suivantes :(i)le revenu de pension déterminé du particulier pour l’année,(ii)le total des sommes qu’il reçoit au cours de l’année au titre d’une allocation de sécurité du revenu de retraite qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans,(iii)le total des sommes qu’il reçoit au cours de l’année au titre d’une prestation de remplacement du revenu qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans et dont le montant est déterminé en vertu du paragraphe 19.1(1), de l’alinéa 23(1)b) ou du paragraphe 26.1(1) de cette loi, tel que ce montant est modifié, le cas échéant, en vertu de la partie 5 de cette loi.",
      "hash64_en": "1853274767201756350",
      "hash64_fr": "5567212435831541352",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3)[B](a)": {
      "path": "118(3)[B](a)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297856",
      "lims_id_fr": "290382",
      "marginal_en": "Pension credit",
      "marginal_fr": "Crédit pour pension",
      "text_en": "(a)$2,000, and",
      "text_fr": "a)2 000 $;",
      "hash64_en": "12844083760681379305",
      "hash64_fr": "15276720535230831286",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3)[B](b)": {
      "path": "118(3)[B](b)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297857",
      "lims_id_fr": "290383",
      "marginal_en": "Pension credit",
      "marginal_fr": "Crédit pour pension",
      "text_en": "(b)the total of(i)the eligible pension income of the individual for the taxation year,(ii)the total of all amounts received by the individual in the year on account of a retirement income security benefit under Part 2 of the Veterans Well-being Act, and(iii)the total of all amounts received by the individual in the year on account of an income replacement benefit payable to the individual under Part 2 of the Veterans Well-being Act, if the amount is determined under subsection 19.1(1), paragraph 23(1)(b) or subsection 26.1(1) of that Act (as modified, where applicable, under Part 5 of that Act).",
      "text_fr": "b)le total des sommes suivantes :(i)le revenu de pension déterminé du particulier pour l’année,(ii)le total des sommes qu’il reçoit au cours de l’année au titre d’une allocation de sécurité du revenu de retraite qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans,(iii)le total des sommes qu’il reçoit au cours de l’année au titre d’une prestation de remplacement du revenu qui lui est à verser en vertu de la partie 2 de la Loi sur le bien-être des vétérans et dont le montant est déterminé en vertu du paragraphe 19.1(1), de l’alinéa 23(1)b) ou du paragraphe 26.1(1) de cette loi, tel que ce montant est modifié, le cas échéant, en vertu de la partie 5 de cette loi.",
      "hash64_en": "11396137586997533866",
      "hash64_fr": "3715488207850913693",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3.1) and (3.2)": {
      "path": "118(3.1) and (3.2)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297860",
      "lims_id_fr": "",
      "marginal_en": "Personal credits",
      "marginal_fr": "",
      "text_en": "(3.1) and (3.2)[Repealed, 2009, c. 2, s. 34]",
      "text_fr": "",
      "hash64_en": "1715644627666520207",
      "hash64_fr": "0",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(3.3)": {
      "path": "118(3.3)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297861",
      "lims_id_fr": "290387",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(3.3)[Repealed, 2007, c. 29, s. 9]",
      "text_fr": "(3.3)[Abrogé, 2007, ch. 29, art. 9]",
      "hash64_en": "553906810576510631",
      "hash64_fr": "4245375046155240988",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)": {
      "path": "118(4)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297862",
      "lims_id_fr": "290388",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(4)For the purposes of subsection 118(1), the following rules apply:(a)no amount may be deducted under subsection 118(1) because of paragraphs (a) and (b) of the description of B in subsection 118(1) by an individual in a taxation year for more than one other person;(a.1)no amount may be deducted under subsection (1) because of paragraph (b) of the description of B in subsection (1) by an individual for a taxation year for a person in respect of whom an amount is deducted because of paragraph (a) of that description by another individual for the year if, throughout the year, the person and that other individual are married to each other or in a common-law partnership with each other and are not living separate and apart because of a breakdown of their marriage or the common-law partnership, as the case may be;(a.2)a reference to income for a year is to be read as a reference to that income determined as if, in computing that income, no amount were deductible under paragraph 20(1)(ww);(b)not more than one individual is entitled to a deduction under subsection (1) because of paragraph (b) of the description of B in that subsection for a taxation year in respect of the same person or the same domestic establishment and where two or more individuals otherwise entitled to such a deduction fail to agree as to the individual by whom the deduction may be made, no such deduction for the year shall be allowed to either or any of them;(b.1)not more than one individual is entitled to a deduction under subsection (1) because of paragraph (b.1) of the description of B in that subsection for a taxation year in respect of the same child and where two or more individuals otherwise entitled to such a deduction fail to agree as to the individual by whom the deduction may be made, no such deduction for the year shall be allowed to either or any of them;(c)if an individual is entitled to a deduction under subsection (1) because of paragraph (a) or (b) of the description of B in subsection (1) for a taxation year in respect of any person, no amount may be deducted because of paragraph (d) of that description by any individual for the year in respect of the person; and(d)if more than one individual is entitled to a deduction under subsection (1) because of paragraph (d) of the description of B in subsection (1) for a taxation year in respect of the same person,(i)the total of all ",
      "text_fr": "(4)Les règles suivantes s’appliquent aux déductions prévues au paragraphe (1):a)un montant ne peut être déduit par un particulier pour une année d’imposition en application de l’alinéa (1)a) ou b) pour plus qu’une seule autre personne;a.1)aucun montant n’est déductible en application du paragraphe (1) par l’effet de l’alinéa (1)b) par un particulier pour une année d’imposition relativement à une personne à l’égard de laquelle un montant est déduit par l’effet de l’alinéa (1)a) par un autre particulier pour l’année si, tout au long de l’année, la personne et l’autre particulier sont mariés l’un à l’autre, ou vivent en union de fait l’un avec l’autre, et ne vivent pas séparés en raison de l’échec de leur mariage ou de leur union de fait;a.2)toute mention d’un revenu pour une année s’entend d’un revenu déterminé comme si aucune somme n’était déductible dans le calcul de ce revenu en application de l’alinéa 20(1)ww);b)un seul particulier a droit pour une année d’imposition à une déduction prévue au paragraphe (1), par application de l’alinéa (1)b), pour la même personne ou pour le même établissement domestique autonome; dans le cas où plusieurs particuliers auraient droit par ailleurs à cette déduction, mais ne s’entendent pas sur celui d’entre eux qui la fait, elle n’est accordée à aucun d’eux pour l’année;b.1)un seul particulier a droit pour une année d’imposition à une déduction prévue au paragraphe (1), par application de l’alinéa (1)b.1), pour le même enfant; dans le cas où plusieurs particuliers auraient droit par ailleurs à cette déduction, mais ne s’entendent pas sur celui d’entre eux qui la fait, elle n’est accordée à aucun d’eux pour l’année;c)si un particulier a droit, pour une année d’imposition, à la déduction prévue au paragraphe (1) par l’effet des alinéas (1)a) ou b) à l’égard d’une personne, aucun montant n’est déductible par l’effet de l’alinéa (1)d) par un particulier pour l’année à l’égard de la personne;d)si plus d’un particulier a droit, pour une année d’imposition, à la déduction prévue au paragraphe (1) par l’effet de l’alinéa (1)d) relativement à la même personne, les règles ci-après s’appliquent :(i)le total des montants ainsi déductibles pour l’année ne peut dépasser le maximum qu’un seul de ces particuliers pourrait déduire pour l’année pour cette personne,(ii)si ces particuliers ne s’entendent pas sur la répartition de ce maximum ent",
      "hash64_en": "18435334163824846420",
      "hash64_fr": "14830268775724998988",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(a)": {
      "path": "118(4)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297864",
      "lims_id_fr": "290390",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(a)no amount may be deducted under subsection 118(1) because of paragraphs (a) and (b) of the description of B in subsection 118(1) by an individual in a taxation year for more than one other person;",
      "text_fr": "a)un montant ne peut être déduit par un particulier pour une année d’imposition en application de l’alinéa (1)a) ou b) pour plus qu’une seule autre personne;",
      "hash64_en": "6155843125250871722",
      "hash64_fr": "6325785861376302851",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(a.1)": {
      "path": "118(4)(a.1)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297865",
      "lims_id_fr": "290391",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(a.1)no amount may be deducted under subsection (1) because of paragraph (b) of the description of B in subsection (1) by an individual for a taxation year for a person in respect of whom an amount is deducted because of paragraph (a) of that description by another individual for the year if, throughout the year, the person and that other individual are married to each other or in a common-law partnership with each other and are not living separate and apart because of a breakdown of their marriage or the common-law partnership, as the case may be;",
      "text_fr": "a.1)aucun montant n’est déductible en application du paragraphe (1) par l’effet de l’alinéa (1)b) par un particulier pour une année d’imposition relativement à une personne à l’égard de laquelle un montant est déduit par l’effet de l’alinéa (1)a) par un autre particulier pour l’année si, tout au long de l’année, la personne et l’autre particulier sont mariés l’un à l’autre, ou vivent en union de fait l’un avec l’autre, et ne vivent pas séparés en raison de l’échec de leur mariage ou de leur union de fait;",
      "hash64_en": "1191326476729775518",
      "hash64_fr": "16859067563720666185",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(a.2)": {
      "path": "118(4)(a.2)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297866",
      "lims_id_fr": "290392",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(a.2)a reference to income for a year is to be read as a reference to that income determined as if, in computing that income, no amount were deductible under paragraph 20(1)(ww);",
      "text_fr": "a.2)toute mention d’un revenu pour une année s’entend d’un revenu déterminé comme si aucune somme n’était déductible dans le calcul de ce revenu en application de l’alinéa 20(1)ww);",
      "hash64_en": "16117893231727018327",
      "hash64_fr": "17474978906630148881",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(b)": {
      "path": "118(4)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297867",
      "lims_id_fr": "290393",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(b)not more than one individual is entitled to a deduction under subsection (1) because of paragraph (b) of the description of B in that subsection for a taxation year in respect of the same person or the same domestic establishment and where two or more individuals otherwise entitled to such a deduction fail to agree as to the individual by whom the deduction may be made, no such deduction for the year shall be allowed to either or any of them;",
      "text_fr": "b)un seul particulier a droit pour une année d’imposition à une déduction prévue au paragraphe (1), par application de l’alinéa (1)b), pour la même personne ou pour le même établissement domestique autonome; dans le cas où plusieurs particuliers auraient droit par ailleurs à cette déduction, mais ne s’entendent pas sur celui d’entre eux qui la fait, elle n’est accordée à aucun d’eux pour l’année;",
      "hash64_en": "9289364438409364341",
      "hash64_fr": "5516906190178826306",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(b.1)": {
      "path": "118(4)(b.1)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297868",
      "lims_id_fr": "290394",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(b.1)not more than one individual is entitled to a deduction under subsection (1) because of paragraph (b.1) of the description of B in that subsection for a taxation year in respect of the same child and where two or more individuals otherwise entitled to such a deduction fail to agree as to the individual by whom the deduction may be made, no such deduction for the year shall be allowed to either or any of them;",
      "text_fr": "b.1)un seul particulier a droit pour une année d’imposition à une déduction prévue au paragraphe (1), par application de l’alinéa (1)b.1), pour le même enfant; dans le cas où plusieurs particuliers auraient droit par ailleurs à cette déduction, mais ne s’entendent pas sur celui d’entre eux qui la fait, elle n’est accordée à aucun d’eux pour l’année;",
      "hash64_en": "1126424434070196796",
      "hash64_fr": "17506476415924094741",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(c)": {
      "path": "118(4)(c)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297869",
      "lims_id_fr": "290395",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(c)if an individual is entitled to a deduction under subsection (1) because of paragraph (a) or (b) of the description of B in subsection (1) for a taxation year in respect of any person, no amount may be deducted because of paragraph (d) of that description by any individual for the year in respect of the person; and",
      "text_fr": "c)si un particulier a droit, pour une année d’imposition, à la déduction prévue au paragraphe (1) par l’effet des alinéas (1)a) ou b) à l’égard d’une personne, aucun montant n’est déductible par l’effet de l’alinéa (1)d) par un particulier pour l’année à l’égard de la personne;",
      "hash64_en": "12323593960148107998",
      "hash64_fr": "3804440418991058991",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(d)": {
      "path": "118(4)(d)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297870",
      "lims_id_fr": "290396",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(d)if more than one individual is entitled to a deduction under subsection (1) because of paragraph (d) of the description of B in subsection (1) for a taxation year in respect of the same person,(i)the total of all amounts so deductible for the year shall not exceed the maximum amount that would be so deductible for the year by any one of those individuals for that person if that individual were the only individual entitled to deduct an amount for the year because of that paragraph for that person, and(ii)if the individuals cannot agree as to what portion of the amount each can so deduct, the Minister may fix the portions.",
      "text_fr": "d)si plus d’un particulier a droit, pour une année d’imposition, à la déduction prévue au paragraphe (1) par l’effet de l’alinéa (1)d) relativement à la même personne, les règles ci-après s’appliquent :(i)le total des montants ainsi déductibles pour l’année ne peut dépasser le maximum qu’un seul de ces particuliers pourrait déduire pour l’année pour cette personne,(ii)si ces particuliers ne s’entendent pas sur la répartition de ce maximum entre eux, le ministre peut faire cette répartition.",
      "hash64_en": "1350903158157786991",
      "hash64_fr": "7164350560296008392",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(d)(i)": {
      "path": "118(4)(d)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297871",
      "lims_id_fr": "290397",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(i)the total of all amounts so deductible for the year shall not exceed the maximum amount that would be so deductible for the year by any one of those individuals for that person if that individual were the only individual entitled to deduct an amount for the year because of that paragraph for that person, and",
      "text_fr": "(i)le total des montants ainsi déductibles pour l’année ne peut dépasser le maximum qu’un seul de ces particuliers pourrait déduire pour l’année pour cette personne,",
      "hash64_en": "16494454726246885515",
      "hash64_fr": "9906651336617142982",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(d)(ii)": {
      "path": "118(4)(d)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297872",
      "lims_id_fr": "290398",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(ii)if the individuals cannot agree as to what portion of the amount each can so deduct, the Minister may fix the portions.",
      "text_fr": "(ii)si ces particuliers ne s’entendent pas sur la répartition de ce maximum entre eux, le ministre peut faire cette répartition.",
      "hash64_en": "10210458576701418507",
      "hash64_fr": "8701283170985978511",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(4)(e)": {
      "path": "118(4)(e)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297873",
      "lims_id_fr": "290399",
      "marginal_en": "Limitations re s. (1)",
      "marginal_fr": "Restriction au crédit pour personne entièrement à charge",
      "text_en": "(e)[Repealed, 2017, c. 20, s. 12]",
      "text_fr": "e)[Abrogé, 2017, ch. 20, art. 12]",
      "hash64_en": "3770275061334992696",
      "hash64_fr": "14157368702265091385",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(5)": {
      "path": "118(5)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297874",
      "lims_id_fr": "290400",
      "marginal_en": "Support",
      "marginal_fr": "Pension alimentaire",
      "text_en": "(5)No amount may be deducted under subsection (1) in computing an individual’s tax payable under this Part for a taxation year in respect of a person where the individual is required to pay a support amount (within the meaning assigned by subsection 56.1(4)) to the individual’s spouse or common-law partner or former spouse or common-law partner in respect of the person and the individual(a)lives separate and apart from the spouse or common-law partner or former spouse or common-law partner throughout the year because of the breakdown of their marriage or common-law partnership; or(b)claims a deduction for the year because of section 60 in respect of a support amount paid to the spouse or common-law partner or former spouse or common-law partner.",
      "text_fr": "(5)Aucun montant n’est déductible en application du paragraphe (1) relativement à une personne dans le calcul de l’impôt payable par un particulier en vertu de la présente partie pour une année d’imposition si le particulier, d’une part, est tenu de payer une pension alimentaire au sens du paragraphe 56.1(4) à son époux ou conjoint de fait ou ex-époux ou ancien conjoint de fait pour la personne et, d’autre part, selon le cas :a)vit séparé de son époux ou conjoint de fait ou ex-époux ou ancien conjoint de fait tout au long de l’année pour cause d’échec de leur mariage ou union de fait;b)demande une déduction pour l’année par l’effet de l’article 60 au titre de la pension alimentaire versée à son époux ou conjoint de fait ou ex-époux ou ancien conjoint de fait.",
      "hash64_en": "11372370835166058550",
      "hash64_fr": "1598055521081456348",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(5)(a)": {
      "path": "118(5)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297876",
      "lims_id_fr": "290402",
      "marginal_en": "Support",
      "marginal_fr": "Pension alimentaire",
      "text_en": "(a)lives separate and apart from the spouse or common-law partner or former spouse or common-law partner throughout the year because of the breakdown of their marriage or common-law partnership; or",
      "text_fr": "a)vit séparé de son époux ou conjoint de fait ou ex-époux ou ancien conjoint de fait tout au long de l’année pour cause d’échec de leur mariage ou union de fait;",
      "hash64_en": "10387403881886843686",
      "hash64_fr": "14733956113315576888",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(5)(b)": {
      "path": "118(5)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297877",
      "lims_id_fr": "290403",
      "marginal_en": "Support",
      "marginal_fr": "Pension alimentaire",
      "text_en": "(b)claims a deduction for the year because of section 60 in respect of a support amount paid to the spouse or common-law partner or former spouse or common-law partner.",
      "text_fr": "b)demande une déduction pour l’année par l’effet de l’article 60 au titre de la pension alimentaire versée à son époux ou conjoint de fait ou ex-époux ou ancien conjoint de fait.",
      "hash64_en": "8508528961179841534",
      "hash64_fr": "8368905335163330413",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(5.1)": {
      "path": "118(5.1)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297878",
      "lims_id_fr": "290404",
      "marginal_en": "Where subsection (5) does not apply",
      "marginal_fr": "Non-application du par. (5)",
      "text_en": "(5.1)Where, if this Act were read without reference to this subsection, solely because of the application of subsection (5), no individual is entitled to a deduction under paragraph (b) or (b.1) of the description of B in subsection (1) for a taxation year in respect of a child, subsection (5) shall not apply in respect of that child for that taxation year.",
      "text_fr": "(5.1)À supposer que la présente loi s’applique compte non tenu du présent paragraphe, dans le cas où personne n’a droit, par le seul effet du paragraphe (5), à la déduction prévue aux alinéas (1)b) ou b.1) pour une année d’imposition relativement à un enfant, le paragraphe (5) ne s’applique pas relativement à l’enfant pour l’année en cause.",
      "hash64_en": "4476256626353684817",
      "hash64_fr": "18082183511176428222",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(6)": {
      "path": "118(6)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297880",
      "lims_id_fr": "290406",
      "marginal_en": "Definition of",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(6)For the purposes of paragraph (d) of the description of B in subsection (1), dependant, of an individual for a taxation year, means a person who at any time in the year is dependent on the individual for support and is(a)the child or grandchild of the individual or of the individual’s spouse or common-law partner; or(b)the parent, grandparent, brother, sister, uncle, aunt, niece or nephew, if resident in Canada at any time in the year, of the individual or of the individual’s spouse or common-law partner.",
      "text_fr": "(6)Pour l’application de l’alinéa (1)d), est une personne à charge, relativement à un particulier au cours d’une année d’imposition, la personne aux besoins de laquelle le particulier subvient à un moment de l’année si elle est, par rapport au particulier ou à son époux ou conjoint de fait :a)son enfant ou petit-enfant;b)son père ou sa mère, son grand-père ou sa grand-mère, son oncle ou sa tante, son frère ou sa soeur, son neveu ou sa nièce, qui réside au Canada à un moment de l’année.",
      "hash64_en": "1859095720425884940",
      "hash64_fr": "14120706619858745089",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(6)(a)": {
      "path": "118(6)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297882",
      "lims_id_fr": "290408",
      "marginal_en": "Definition of",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(a)the child or grandchild of the individual or of the individual’s spouse or common-law partner; or",
      "text_fr": "a)son enfant ou petit-enfant;",
      "hash64_en": "12696090502254175932",
      "hash64_fr": "12810868107405096062",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(6)(b)": {
      "path": "118(6)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297883",
      "lims_id_fr": "290409",
      "marginal_en": "Definition of",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(b)the parent, grandparent, brother, sister, uncle, aunt, niece or nephew, if resident in Canada at any time in the year, of the individual or of the individual’s spouse or common-law partner.",
      "text_fr": "b)son père ou sa mère, son grand-père ou sa grand-mère, son oncle ou sa tante, son frère ou sa soeur, son neveu ou sa nièce, qui réside au Canada à un moment de l’année.",
      "hash64_en": "10355327558353240079",
      "hash64_fr": "13356010143479918978",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(7)": {
      "path": "118(7)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297884",
      "lims_id_fr": "290410",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(7)Subject to subsections (8) and (8.1), for the purposes of this subsection and subsection (3),eligible pension income of an individual for a taxation year means(a)if the individual has attained the age of 65 years before the end of the taxation year, the pension income received by the individ-ual in the taxation year, and(b)if the individual has not attained the age of 65 years before the end of the taxation year, the qualified pension income received by the individual in the taxation year; (revenu de pension déterminé)pension income received by an individual in a taxation year means the total of(a)the total of all amounts each of which is an amount included in computing the individual’s income for the year that is(i)a payment in respect of a life annuity out of or under a superannuation or pension plan (other than a pooled registered pension plan) or a specified pension plan,(ii)an annuity payment under a registered retirement savings plan, under an “amended plan” as referred to in subsection 146(12) or under an annuity in respect of which an amount is included in computing the individual’s income by reason of paragraph 56(1)(d.2),(iii)a payment out of or under a registered retirement income fund or under an “amended fund” as referred to in subsection 146.3(11),(iii.1)a payment (other than a payment described in subparagraph (i)) under a money purchase provision (as defined in subsection 147.1(1)) of a registered pension plan or under a specified pension plan,(iii.2)an amount included under section 147.5,(iii.3)an amount included under subsection 146.5(2),(iv)an annuity payment under a deferred profit sharing plan or under a “revoked plan” as referred to in subsection 147(15),(v)a payment described in subparagraph 147(2)(k)(v), or(vi)the amount by which an annuity payment included in computing the individual’s income for the year by reason of paragraph 56(1)(d) exceeds the capital element of that payment as determined or established under paragraph 60(a), and(b)the total of all amounts each of which is an amount included in computing the individual’s income for the year by reason of section 12.2 of this Act or paragraph 56(1)(d.1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952; (revenu de pension)qualified pension income received by an individual in a taxation year means the total of all amounts each of which is an amount inclu",
      "text_fr": "(7)Sous réserve des paragraphes (8) et (8.1), les définitions qui suivent s’appliquent au présent paragraphe et au paragraphe (3) :revenu de pension S’agissant du revenu de pension qu’un particulier a reçu au cours d’une année d’imposition, le total des montants suivants :a)les montants que le particulier inclut dans le calcul de son revenu pour l’année :(i)à titre de rente viagère reçue dans le cadre d’un régime de retraite ou de pension (sauf un régime de pension agréé collectif) ou d’un régime de pension déterminé,(ii)à titre de versement de rente dans le cadre d’un régime enregistré d’épargne-retraite, d’un régime modifié visé au paragraphe 146(12) ou d’une rente au titre de laquelle une somme est incluse dans le calcul du revenu du particulier par application de l’alinéa 56(1)d.2),(iii)à titre de paiement prévu par un fonds enregistré de revenu de retraite, ou en provenant, ou prévu par un fonds modifié visé au paragraphe 146.3(11),(iii.1)à titre de paiement périodique (sauf le versement visé au sous-alinéa (i)) prévu par la disposition à cotisations déterminées, au sens du paragraphe 147.1(1), d’un régime de pension agréé ou dans le cadre d’un régime de pension déterminé,(iii.2)en application de l’article 147.5,(iii.3)en application du paragraphe 146.5(2),(iv)à titre de versement de rente d’un régime de participation différée aux bénéfices ou d’un régime dont l’enregistrement est révoqué visé au paragraphe 147(15),(v)à titre de versement visé au sous-alinéa 147(2)k)(v),(vi)à titre d’excédent d’un versement de rente inclus dans le calcul du revenu du particulier pour l’année par application de l’alinéa 56(1)d) sur la partie représentant le capital de ce versement visée à l’alinéa 60a);b)les montants inclus dans le calcul du revenu du particulier pour l’année par application de l’article 12.2 de la présente loi ou de l’alinéa 56(1)d.1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952. (pension income)revenu de pension admissible S’agissant du revenu de pension admissible qu’un particulier a reçu au cours d’une année d’imposition, le total des montants suivants inclus dans le calcul de son revenu pour l’année :a)les montants visés au sous-alinéa a)(i) de la définition de revenu de pension au présent paragraphe;b)les montants visés aux sous-alinéas a)(ii) à (vi) et à l’alinéa b) de la définition de revenu de pension au",
      "hash64_en": "18004752429222228423",
      "hash64_fr": "10930111281160148813",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(7)[\"eligible pension income\"]": {
      "path": "118(7)[\"eligible pension income\"]",
      "section": "118",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297886",
      "lims_id_fr": "290426",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "eligible pension income of an individual for a taxation year means(a)if the individual has attained the age of 65 years before the end of the taxation year, the pension income received by the individ-ual in the taxation year, and(b)if the individual has not attained the age of 65 years before the end of the taxation year, the qualified pension income received by the individual in the taxation year; (revenu de pension déterminé)",
      "text_fr": "revenu de pension déterminé Le revenu de pension déterminé d’un particulier pour une année d’imposition correspond à ce qui suit :a)si le particulier a atteint 65 ans avant la fin de l’année d’imposition, le revenu de pension qu’il a reçu au cours de l’année;b)sinon, le revenu de pension admissible qu’il a reçu au cours de l’année d’imposition. (eligible pension income)",
      "hash64_en": "7815712540594171963",
      "hash64_fr": "9463595915036741344",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(7)[\"pension income\"]": {
      "path": "118(7)[\"pension income\"]",
      "section": "118",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297889",
      "lims_id_fr": "290412",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "pension income received by an individual in a taxation year means the total of(a)the total of all amounts each of which is an amount included in computing the individual’s income for the year that is(i)a payment in respect of a life annuity out of or under a superannuation or pension plan (other than a pooled registered pension plan) or a specified pension plan,(ii)an annuity payment under a registered retirement savings plan, under an “amended plan” as referred to in subsection 146(12) or under an annuity in respect of which an amount is included in computing the individual’s income by reason of paragraph 56(1)(d.2),(iii)a payment out of or under a registered retirement income fund or under an “amended fund” as referred to in subsection 146.3(11),(iii.1)a payment (other than a payment described in subparagraph (i)) under a money purchase provision (as defined in subsection 147.1(1)) of a registered pension plan or under a specified pension plan,(iii.2)an amount included under section 147.5,(iii.3)an amount included under subsection 146.5(2),(iv)an annuity payment under a deferred profit sharing plan or under a “revoked plan” as referred to in subsection 147(15),(v)a payment described in subparagraph 147(2)(k)(v), or(vi)the amount by which an annuity payment included in computing the individual’s income for the year by reason of paragraph 56(1)(d) exceeds the capital element of that payment as determined or established under paragraph 60(a), and(b)the total of all amounts each of which is an amount included in computing the individual’s income for the year by reason of section 12.2 of this Act or paragraph 56(1)(d.1) of the Income Tax Act, chapter 148 of the Revised Statutes of Canada, 1952; (revenu de pension)",
      "text_fr": "revenu de pension S’agissant du revenu de pension qu’un particulier a reçu au cours d’une année d’imposition, le total des montants suivants :a)les montants que le particulier inclut dans le calcul de son revenu pour l’année :(i)à titre de rente viagère reçue dans le cadre d’un régime de retraite ou de pension (sauf un régime de pension agréé collectif) ou d’un régime de pension déterminé,(ii)à titre de versement de rente dans le cadre d’un régime enregistré d’épargne-retraite, d’un régime modifié visé au paragraphe 146(12) ou d’une rente au titre de laquelle une somme est incluse dans le calcul du revenu du particulier par application de l’alinéa 56(1)d.2),(iii)à titre de paiement prévu par un fonds enregistré de revenu de retraite, ou en provenant, ou prévu par un fonds modifié visé au paragraphe 146.3(11),(iii.1)à titre de paiement périodique (sauf le versement visé au sous-alinéa (i)) prévu par la disposition à cotisations déterminées, au sens du paragraphe 147.1(1), d’un régime de pension agréé ou dans le cadre d’un régime de pension déterminé,(iii.2)en application de l’article 147.5,(iii.3)en application du paragraphe 146.5(2),(iv)à titre de versement de rente d’un régime de participation différée aux bénéfices ou d’un régime dont l’enregistrement est révoqué visé au paragraphe 147(15),(v)à titre de versement visé au sous-alinéa 147(2)k)(v),(vi)à titre d’excédent d’un versement de rente inclus dans le calcul du revenu du particulier pour l’année par application de l’alinéa 56(1)d) sur la partie représentant le capital de ce versement visée à l’alinéa 60a);b)les montants inclus dans le calcul du revenu du particulier pour l’année par application de l’article 12.2 de la présente loi ou de l’alinéa 56(1)d.1) de la Loi de l’impôt sur le revenu, chapitre 148 des Statuts revisés du Canada de 1952. (pension income)",
      "hash64_en": "11870402918887357077",
      "hash64_fr": "1285769511436453419",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(7)[\"qualified pension income\"]": {
      "path": "118(7)[\"qualified pension income\"]",
      "section": "118",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297900",
      "lims_id_fr": "290423",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "qualified pension income received by an individual in a taxation year means the total of all amounts each of which is an amount included in computing the individual’s income for the year and described in(a)subparagraph (a)(i) of the definition pension income in this subsection, or(b)any of subparagraphs 118(7) qualified pension income (a)(ii) to 118(7) qualified pension income (a)(vi) or paragraph (b) of the definition pension income in this subsection received by the individual as a consequence of the death of a spouse or common-law partner of the individual. (revenu de pension admissible)",
      "text_fr": "revenu de pension admissible S’agissant du revenu de pension admissible qu’un particulier a reçu au cours d’une année d’imposition, le total des montants suivants inclus dans le calcul de son revenu pour l’année :a)les montants visés au sous-alinéa a)(i) de la définition de revenu de pension au présent paragraphe;b)les montants visés aux sous-alinéas a)(ii) à (vi) et à l’alinéa b) de la définition de revenu de pension au présent paragraphe, reçus par le particulier par suite du décès de son époux ou conjoint de fait. (qualified pension income)",
      "hash64_en": "2599192575436052649",
      "hash64_fr": "15245167976189398823",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)": {
      "path": "118(8)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297903",
      "lims_id_fr": "290429",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(8)For the purposes of subsection (7), pension income and qualified pension income received by an individual in a taxation year do not include any amount that is(a)the amount of a pension or supplement under the Old Age Security Act or of any similar payment under a law of a province;(b)the amount of a benefit under the Canada Pension Plan or under a provincial pension plan as defined in section 3 of that Act;(c)a death benefit;(d)the amount, if any, by which(i)an amount required to be included in computing the individual’s income for the yearexceeds(ii)the amount, if any, by which the amount referred to in subparagraph (i) exceeds the total of all amounts deducted (other than under paragraph 60(c)) by the individual for the year in respect of that amount;(e)a payment received out of or under a salary deferral arrangement, a retirement compensation arrangement, an employee benefit plan or an employee trust; or(f)a payment (other than a payment under the Judges Act or the Lieutenant Governors Superannuation Act) received out of or under an unfunded supplemental plan or arrangement, being a plan or arrangement where(i)the payment was in respect of services rendered to an employer by the individual or the individual’s spouse or common-law partner or former spouse or common-law partner as an employee, and(ii)the plan or arrangement would have been a retirement compensation arrangement or an employee benefit plan had the employer made a contribution in respect of the payment to a trust governed by the plan or arrangement.",
      "text_fr": "(8)Pour l’application du paragraphe (7), sont exclues du revenu de pension et du revenu de pension admissible qu’un particulier reçoit au cours d’une année d’imposition les sommes reçues :a)au titre de la pension ou du supplément prévu par la Loi sur la sécurité de la vieillesse ou d’un paiement analogue prévu par une loi provinciale;b)au titre d’une prestation prévue par le Régime de pensions du Canada ou par un régime provincial de pensions au sens de l’article 3 de cette loi;c)à titre de prestation consécutive au décès;d)au titre de l’excédent éventuel de la somme visée au sous-alinéa (i) sur la somme visée au sous-alinéa (ii) :(i)toute somme à inclure dans le calcul du revenu du particulier pour l’année,(ii)l’excédent éventuel de la somme visée au sous-alinéa (i) sur le total des sommes déduites par le particulier pour l’année (sauf celle visée à l’alinéa 60c)) au titre de cette somme;e)au titre d’un paiement reçu dans le cadre d’une convention de retraite, d’une entente d’échelonnement du traitement, d’un régime de prestations aux employés ou d’une fiducie d’employés;f)au titre d’un paiement (sauf un paiement prévu par la Loi sur les juges ou la Loi sur la pension de retraite des lieutenants-gouverneurs) reçu dans le cadre d’un régime ou mécanisme complémentaire sans capitalisation, à savoir un régime ou mécanisme à l’égard duquel il s’avère, à la fois :(i)que le paiement se rapporte à des services que le particulier, son époux ou conjoint de fait ou son ex-époux ou ancien conjoint de fait a rendus, à titre d’employé, à un employeur,(ii)que le régime ou mécanisme aurait été une convention de retraite ou un régime de prestations aux employés si l’employeur avait versé, au titre du paiement, une cotisation à une fiducie régie par le régime ou mécanisme.",
      "hash64_en": "737805983289121314",
      "hash64_fr": "3917235946931170511",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(a)": {
      "path": "118(8)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297905",
      "lims_id_fr": "290431",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(a)the amount of a pension or supplement under the Old Age Security Act or of any similar payment under a law of a province;",
      "text_fr": "a)au titre de la pension ou du supplément prévu par la Loi sur la sécurité de la vieillesse ou d’un paiement analogue prévu par une loi provinciale;",
      "hash64_en": "11778643669316885478",
      "hash64_fr": "3858460301535888651",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(b)": {
      "path": "118(8)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297906",
      "lims_id_fr": "290432",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(b)the amount of a benefit under the Canada Pension Plan or under a provincial pension plan as defined in section 3 of that Act;",
      "text_fr": "b)au titre d’une prestation prévue par le Régime de pensions du Canada ou par un régime provincial de pensions au sens de l’article 3 de cette loi;",
      "hash64_en": "18434059085383775357",
      "hash64_fr": "10588998204047071872",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(c)": {
      "path": "118(8)(c)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297907",
      "lims_id_fr": "290433",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(c)a death benefit;",
      "text_fr": "c)à titre de prestation consécutive au décès;",
      "hash64_en": "1923057568650681254",
      "hash64_fr": "8764491272077901639",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(d)": {
      "path": "118(8)(d)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297908",
      "lims_id_fr": "290434",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(d)the amount, if any, by which(i)an amount required to be included in computing the individual’s income for the yearexceeds(ii)the amount, if any, by which the amount referred to in subparagraph (i) exceeds the total of all amounts deducted (other than under paragraph 60(c)) by the individual for the year in respect of that amount;",
      "text_fr": "d)au titre de l’excédent éventuel de la somme visée au sous-alinéa (i) sur la somme visée au sous-alinéa (ii) :(i)toute somme à inclure dans le calcul du revenu du particulier pour l’année,(ii)l’excédent éventuel de la somme visée au sous-alinéa (i) sur le total des sommes déduites par le particulier pour l’année (sauf celle visée à l’alinéa 60c)) au titre de cette somme;",
      "hash64_en": "15398028228744155823",
      "hash64_fr": "16631241388792941346",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(d)(i)": {
      "path": "118(8)(d)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297909",
      "lims_id_fr": "290435",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(i)an amount required to be included in computing the individual’s income for the year",
      "text_fr": "(i)toute somme à inclure dans le calcul du revenu du particulier pour l’année,",
      "hash64_en": "13198759506670241170",
      "hash64_fr": "12417689945922594374",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(d)(ii)": {
      "path": "118(8)(d)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297911",
      "lims_id_fr": "290436",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(ii)the amount, if any, by which the amount referred to in subparagraph (i) exceeds the total of all amounts deducted (other than under paragraph 60(c)) by the individual for the year in respect of that amount;",
      "text_fr": "(ii)l’excédent éventuel de la somme visée au sous-alinéa (i) sur le total des sommes déduites par le particulier pour l’année (sauf celle visée à l’alinéa 60c)) au titre de cette somme;",
      "hash64_en": "1946205018289316845",
      "hash64_fr": "6635333614926693437",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(e)": {
      "path": "118(8)(e)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297912",
      "lims_id_fr": "290437",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(e)a payment received out of or under a salary deferral arrangement, a retirement compensation arrangement, an employee benefit plan or an employee trust; or",
      "text_fr": "e)au titre d’un paiement reçu dans le cadre d’une convention de retraite, d’une entente d’échelonnement du traitement, d’un régime de prestations aux employés ou d’une fiducie d’employés;",
      "hash64_en": "15787811351172849270",
      "hash64_fr": "12801771088260443392",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(f)": {
      "path": "118(8)(f)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297913",
      "lims_id_fr": "290438",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(f)a payment (other than a payment under the Judges Act or the Lieutenant Governors Superannuation Act) received out of or under an unfunded supplemental plan or arrangement, being a plan or arrangement where(i)the payment was in respect of services rendered to an employer by the individual or the individual’s spouse or common-law partner or former spouse or common-law partner as an employee, and(ii)the plan or arrangement would have been a retirement compensation arrangement or an employee benefit plan had the employer made a contribution in respect of the payment to a trust governed by the plan or arrangement.",
      "text_fr": "f)au titre d’un paiement (sauf un paiement prévu par la Loi sur les juges ou la Loi sur la pension de retraite des lieutenants-gouverneurs) reçu dans le cadre d’un régime ou mécanisme complémentaire sans capitalisation, à savoir un régime ou mécanisme à l’égard duquel il s’avère, à la fois :(i)que le paiement se rapporte à des services que le particulier, son époux ou conjoint de fait ou son ex-époux ou ancien conjoint de fait a rendus, à titre d’employé, à un employeur,(ii)que le régime ou mécanisme aurait été une convention de retraite ou un régime de prestations aux employés si l’employeur avait versé, au titre du paiement, une cotisation à une fiducie régie par le régime ou mécanisme.",
      "hash64_en": "7252175926924494990",
      "hash64_fr": "17397897298783072558",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(f)(i)": {
      "path": "118(8)(f)(i)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297914",
      "lims_id_fr": "290439",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(i)the payment was in respect of services rendered to an employer by the individual or the individual’s spouse or common-law partner or former spouse or common-law partner as an employee, and",
      "text_fr": "(i)que le paiement se rapporte à des services que le particulier, son époux ou conjoint de fait ou son ex-époux ou ancien conjoint de fait a rendus, à titre d’employé, à un employeur,",
      "hash64_en": "4086763877310318692",
      "hash64_fr": "1512077696048471274",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8)(f)(ii)": {
      "path": "118(8)(f)(ii)",
      "section": "118",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297915",
      "lims_id_fr": "290440",
      "marginal_en": "Interpretation",
      "marginal_fr": "Restriction",
      "text_en": "(ii)the plan or arrangement would have been a retirement compensation arrangement or an employee benefit plan had the employer made a contribution in respect of the payment to a trust governed by the plan or arrangement.",
      "text_fr": "(ii)que le régime ou mécanisme aurait été une convention de retraite ou un régime de prestations aux employés si l’employeur avait versé, au titre du paiement, une cotisation à une fiducie régie par le régime ou mécanisme.",
      "hash64_en": "2668230347500952130",
      "hash64_fr": "1233886548007764299",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8.1)": {
      "path": "118(8.1)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297916",
      "lims_id_fr": "290441",
      "marginal_en": "Bridging benefits",
      "marginal_fr": "Prestations de raccordement",
      "text_en": "(8.1)For the purposes of subsection (7), a payment in respect of a life annuity under a superannuation or pension plan is deemed to include a payment in respect of bridging benefits, being benefits payable under a registered pension plan on a periodic basis and not less frequently than annually to an individual where(a)the individual or the individual’s spouse or common-law partner or former spouse or common-law partner was a member (as defined in subsection 147.1(1)) of the registered pension plan;(b)the benefits are payable for a period ending no later than the end of the month following the month in which the member attains 65 years of age or would have attained that age if the member had survived to that day; and(c)the amount (expressed on an annualized basis) of the benefits payable to the individual for a calendar year does not exceed the total of the maximum amount of benefits payable for that year under Part I of the Old Age Security Act and the maximum amount of benefits (other than disability, death or survivor benefits) payable for that year under either the Canada Pension Plan or a provincial pension plan as defined in section 3 of that Act.",
      "text_fr": "(8.1)Pour l’application du paragraphe (7), tout paiement au titre d’une rente viagère prévue par un régime de retraite ou de pension est réputé comprendre un paiement au titre de prestations de raccordement, à savoir des prestations prévues par un régime de pension agréé qui sont payables périodiquement et au moins annuellement à un particulier, dans le cas où, à la fois :a)le particulier, son époux ou conjoint de fait ou son ex-époux ou ancien conjoint de fait était un participant, au sens du paragraphe 147.1(1), au régime de pension agréé;b)les prestations sont payables pendant une période se terminant au plus tard le jour qui marque la fin du mois suivant celui au cours duquel le participant atteint 65 ans ou aurait atteint cet âge s’il avait survécu jusqu’à ce jour;c)le montant, calculé sur une année, des prestations payables au particulier pour une année civile n’excède pas le total du maximum des prestations payables pour cette année en vertu de la partie I de la Loi sur la sécurité de la vieillesse et du maximum des prestations (sauf les prestations pour invalidité, les prestations de décès et les prestations au survivant) payables pour cette année en vertu du Régime de pensions du Canada ou d’un régime provincial de pensions au sens de l’article 3 de cette loi.",
      "hash64_en": "4969879695211618827",
      "hash64_fr": "3070280328428081853",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8.1)(a)": {
      "path": "118(8.1)(a)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297918",
      "lims_id_fr": "290443",
      "marginal_en": "Bridging benefits",
      "marginal_fr": "Prestations de raccordement",
      "text_en": "(a)the individual or the individual’s spouse or common-law partner or former spouse or common-law partner was a member (as defined in subsection 147.1(1)) of the registered pension plan;",
      "text_fr": "a)le particulier, son époux ou conjoint de fait ou son ex-époux ou ancien conjoint de fait était un participant, au sens du paragraphe 147.1(1), au régime de pension agréé;",
      "hash64_en": "17115001116910334850",
      "hash64_fr": "8341853208649958627",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8.1)(b)": {
      "path": "118(8.1)(b)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297919",
      "lims_id_fr": "290444",
      "marginal_en": "Bridging benefits",
      "marginal_fr": "Prestations de raccordement",
      "text_en": "(b)the benefits are payable for a period ending no later than the end of the month following the month in which the member attains 65 years of age or would have attained that age if the member had survived to that day; and",
      "text_fr": "b)les prestations sont payables pendant une période se terminant au plus tard le jour qui marque la fin du mois suivant celui au cours duquel le participant atteint 65 ans ou aurait atteint cet âge s’il avait survécu jusqu’à ce jour;",
      "hash64_en": "5393921877336711204",
      "hash64_fr": "12754671677895342862",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(8.1)(c)": {
      "path": "118(8.1)(c)",
      "section": "118",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297920",
      "lims_id_fr": "290445",
      "marginal_en": "Bridging benefits",
      "marginal_fr": "Prestations de raccordement",
      "text_en": "(c)the amount (expressed on an annualized basis) of the benefits payable to the individual for a calendar year does not exceed the total of the maximum amount of benefits payable for that year under Part I of the Old Age Security Act and the maximum amount of benefits (other than disability, death or survivor benefits) payable for that year under either the Canada Pension Plan or a provincial pension plan as defined in section 3 of that Act.",
      "text_fr": "c)le montant, calculé sur une année, des prestations payables au particulier pour une année civile n’excède pas le total du maximum des prestations payables pour cette année en vertu de la partie I de la Loi sur la sécurité de la vieillesse et du maximum des prestations (sauf les prestations pour invalidité, les prestations de décès et les prestations au survivant) payables pour cette année en vertu du Régime de pensions du Canada ou d’un régime provincial de pensions au sens de l’article 3 de cette loi.",
      "hash64_en": "7674656692385745195",
      "hash64_fr": "3653932370685786917",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(9)": {
      "path": "118(9)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297921",
      "lims_id_fr": "290446",
      "marginal_en": "Personal credits",
      "marginal_fr": "Crédits d’impôt personnels",
      "text_en": "(9)[Repealed, 2009, c. 2, s. 34]",
      "text_fr": "(9)[Abrogé, 2009, ch. 2, art. 34]",
      "hash64_en": "12581752640657189257",
      "hash64_fr": "18275214523288716630",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(9.1)": {
      "path": "118(9.1)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297922",
      "lims_id_fr": "290447",
      "marginal_en": "Child tax credit",
      "marginal_fr": "Crédit d’impôt pour enfants",
      "text_en": "(9.1)For greater certainty, in the case of a child who in a taxation year is born, adopted or dies, the reference to “throughout the taxation year” in subparagraph 118(1)(b.1)(i) is to be read as a reference to “throughout the portion of the taxation year that is after the child’s birth or adoption or before the child’s death”.",
      "text_fr": "(9.1)Il est entendu que, dans le cas d’un enfant qui naît, est adopté ou décède dans une année d’imposition, la mention « tout au long de l’année » au sous-alinéa 118(1)b.1)(i) vaut mention de « tout au long de la partie de l’année qui est postérieure à sa naissance ou son adoption ou antérieure à son décès ».",
      "hash64_en": "13833220349312993178",
      "hash64_fr": "1231959387460535264",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(10)": {
      "path": "118(10)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297924",
      "lims_id_fr": "290449",
      "marginal_en": "Canada Employment Credit",
      "marginal_fr": "Crédit canadien pour emploi",
      "text_en": "(10)For the purpose of computing the tax payable under this Part by an individual for a taxation year, there may be deducted the amount determined by the formulaA × BwhereAis the appropriate percentage for the taxation year; andBis the lesser of(a)$1,000, and(b)the total of all amounts, each of which is an amount included in computing the individual’s income for the taxation year from an office or employment or an amount included in the taxpayer’s income for the taxation year because of subparagraph 56(1)(r)(v).",
      "text_fr": "(10)Est déductible dans le calcul de l’impôt à payer par un particulier en vertu de la présente partie pour une année d’imposition la somme obtenue par la formule suivante :A × Boù :Areprésente le taux de base pour l’année;Bla moins élevée des sommes suivantes :a)1 000 $,b)le total des sommes représentant chacune une somme incluse dans le calcul du revenu du particulier pour l’année provenant d’une charge ou d’un emploi ou une somme incluse dans le calcul de son revenu pour l’année par l’effet du sous-alinéa 56(1)r)(v).",
      "hash64_en": "9833119500945168185",
      "hash64_fr": "11465054496959308920",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "118(10)[A]": {
      "path": "118(10)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297928",
      "lims_id_fr": "290453",
      "marginal_en": "Canada Employment Credit",
      "marginal_fr": "Crédit canadien pour emploi",
      "text_en": "Ais the appropriate percentage for the taxation year; and",
      "text_fr": "Areprésente le taux de base pour l’année;",
      "hash64_en": "13352973897624112546",
      "hash64_fr": "14047327812719488423",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(10)[B]": {
      "path": "118(10)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297929",
      "lims_id_fr": "290454",
      "marginal_en": "Canada Employment Credit",
      "marginal_fr": "Crédit canadien pour emploi",
      "text_en": "Bis the lesser of(a)$1,000, and(b)the total of all amounts, each of which is an amount included in computing the individual’s income for the taxation year from an office or employment or an amount included in the taxpayer’s income for the taxation year because of subparagraph 56(1)(r)(v).",
      "text_fr": "Bla moins élevée des sommes suivantes :a)1 000 $,b)le total des sommes représentant chacune une somme incluse dans le calcul du revenu du particulier pour l’année provenant d’une charge ou d’un emploi ou une somme incluse dans le calcul de son revenu pour l’année par l’effet du sous-alinéa 56(1)r)(v).",
      "hash64_en": "6505590550828832846",
      "hash64_fr": "3777260361825598189",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(10)[B](a)": {
      "path": "118(10)[B](a)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297930",
      "lims_id_fr": "290455",
      "marginal_en": "Canada Employment Credit",
      "marginal_fr": "Crédit canadien pour emploi",
      "text_en": "(a)$1,000, and",
      "text_fr": "a)1 000 $,",
      "hash64_en": "17024444687069442593",
      "hash64_fr": "14086290079440956924",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(10)[B](b)": {
      "path": "118(10)[B](b)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297931",
      "lims_id_fr": "290456",
      "marginal_en": "Canada Employment Credit",
      "marginal_fr": "Crédit canadien pour emploi",
      "text_en": "(b)the total of all amounts, each of which is an amount included in computing the individual’s income for the taxation year from an office or employment or an amount included in the taxpayer’s income for the taxation year because of subparagraph 56(1)(r)(v).",
      "text_fr": "b)le total des sommes représentant chacune une somme incluse dans le calcul du revenu du particulier pour l’année provenant d’une charge ou d’un emploi ou une somme incluse dans le calcul de son revenu pour l’année par l’effet du sous-alinéa 56(1)r)(v).",
      "hash64_en": "10695912336546420466",
      "hash64_fr": "13183109541412521226",
      "inforce_en": "2018-06-21",
      "amended_en": "2018-06-21",
      "formula_terms_en": []
    },
    "118(11)": {
      "path": "118(11)",
      "section": "118",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569089",
      "lims_id_fr": "1558341",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "(11)For the purpose of computing the tax payable under this Part by an individual for a taxation year that is after 2024 and before 2031, there may be deducted the amount determined by the formula(A − B × C) × DwhereAis the amount determined by the formulaE + FwhereEis the total of all amounts each of which is an amount deducted by the individual in computing the individual’s tax payable for the year under this Part under any of subsections (1), (2), (3) and (10) or any of sections 118.01, 118.041, 118.05, 118.06, 118.07, 118.2, 118.3, 118.5, 118.61, 118.62, 118.7, 118.8 and 118.9, andFis the lesser of(a)the amount deducted by the individual in computing the individual’s tax payable for the year under this Part under section 118.1, and(b)$200 multiplied by the appropriate percentage for the year;Bis the appropriate percentage for the year;Cis the first dollar amount for the year referred to in paragraph 117(2)(b); andDis,(a)if the taxation year is 2025, 3.45%, and(b)in any other case, 7.14%.",
      "text_fr": "(11)Est déductible dans le calcul de l’impôt payable par un particulier en vertu de la présente partie pour une année d’imposition postérieure à 2024 et antérieure à 2031 la somme obtenue par la formule suivante :(A − B × C) × Doù :Areprésente la somme obtenue par la formule suivante :E + Foù :Ereprésente le total des sommes représentant chacune une somme déduite par le particulier dans le calcul de son impôt payable pour l’année en vertu de la présente partie par l’effet de l’un des paragraphes (1), (2), (3) et (10) ou de l’un des articles 118.01, 118.041, 118.05, 118.06, 118.07, 118.2, 118.3, 118.5, 118.61, 118.62, 118.7, 118.8 et 118.9,Fla moins élevée des sommes suivantes :a)la somme déduite par le particulier dans le calcul de son impôt payable pour l’année en vertu de la présente partie par l’effet de l’article 118.1,b)le produit de la multiplication de 200 $ par le taux de base pour l’année;Ble taux de base pour l’année;Cla première somme visée à l’alinéa 117(2)b) pour l’année;D:a)si l’année d’imposition est 2025, 3,45 %,b)sinon, 7,14 %.",
      "hash64_en": "6066038142823620571",
      "hash64_fr": "14688850408240438901",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
      ]
    },
    "118(11)[A]": {
      "path": "118(11)[A]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569093",
      "lims_id_fr": "1558345",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "Ais the amount determined by the formulaE + FwhereEis the total of all amounts each of which is an amount deducted by the individual in computing the individual’s tax payable for the year under this Part under any of subsections (1), (2), (3) and (10) or any of sections 118.01, 118.041, 118.05, 118.06, 118.07, 118.2, 118.3, 118.5, 118.61, 118.62, 118.7, 118.8 and 118.9, andFis the lesser of(a)the amount deducted by the individual in computing the individual’s tax payable for the year under this Part under section 118.1, and(b)$200 multiplied by the appropriate percentage for the year;",
      "text_fr": "Areprésente la somme obtenue par la formule suivante :E + Foù :Ereprésente le total des sommes représentant chacune une somme déduite par le particulier dans le calcul de son impôt payable pour l’année en vertu de la présente partie par l’effet de l’un des paragraphes (1), (2), (3) et (10) ou de l’un des articles 118.01, 118.041, 118.05, 118.06, 118.07, 118.2, 118.3, 118.5, 118.61, 118.62, 118.7, 118.8 et 118.9,Fla moins élevée des sommes suivantes :a)la somme déduite par le particulier dans le calcul de son impôt payable pour l’année en vertu de la présente partie par l’effet de l’article 118.1,b)le produit de la multiplication de 200 $ par le taux de base pour l’année;",
      "hash64_en": "17902882808463446027",
      "hash64_fr": "4538170109670878291",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": [
        "E",
        "F"
      ]
    },
    "118(11)[B]": {
      "path": "118(11)[B]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569100",
      "lims_id_fr": "1558352",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "Bis the appropriate percentage for the year;",
      "text_fr": "Ble taux de base pour l’année;",
      "hash64_en": "5723139053882257664",
      "hash64_fr": "5564350765834153358",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "118(11)[C]": {
      "path": "118(11)[C]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569101",
      "lims_id_fr": "1558353",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "Cis the first dollar amount for the year referred to in paragraph 117(2)(b); and",
      "text_fr": "Cla première somme visée à l’alinéa 117(2)b) pour l’année;",
      "hash64_en": "4041333762073449434",
      "hash64_fr": "4235126744229223484",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "118(11)[D]": {
      "path": "118(11)[D]",
      "section": "118",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569102",
      "lims_id_fr": "1558354",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "Dis,(a)if the taxation year is 2025, 3.45%, and(b)in any other case, 7.14%.",
      "text_fr": "D:a)si l’année d’imposition est 2025, 3,45 %,b)sinon, 7,14 %.",
      "hash64_en": "18197954703068244205",
      "hash64_fr": "3084911384994856679",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "118(11)[D](a)": {
      "path": "118(11)[D](a)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569103",
      "lims_id_fr": "1558355",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "(a)if the taxation year is 2025, 3.45%, and",
      "text_fr": "a)si l’année d’imposition est 2025, 3,45 %,",
      "hash64_en": "4005056222798081509",
      "hash64_fr": "4944608167710074684",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "118(11)[D](b)": {
      "path": "118(11)[D](b)",
      "section": "118",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "1569104",
      "lims_id_fr": "1558356",
      "marginal_en": "Top-up tax credit",
      "marginal_fr": "Crédit d’impôt compensatoire",
      "text_en": "(b)in any other case, 7.14%.",
      "text_fr": "b)sinon, 7,14 %.",
      "hash64_en": "5469423607113031838",
      "hash64_fr": "15451026789866535763",
      "inforce_en": "2026-03-26",
      "amended_en": "2026-03-26",
      "formula_terms_en": []
    },
    "122.7": {
      "path": "122.7",
      "section": "122.7",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299726",
      "lims_id_fr": "292209",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "122.7(1)The following definitions apply in this Subdivision.adjusted net income of an individual for a taxation year means the amount that would be the individual’s income for the taxation year if (a)[Repealed, 2018, c. 27, s. 12](b)in computing that income, no amount were included under paragraph 56(1)(q.1) or subsection 56(6), in respect of any gain from a disposition of property to which section 79 applies or in respect of a gain described in subsection 40(3.21); and(c)in computing that income, no amount were deductible under paragraph 20(1)(ww) or 60(y) or (z). (revenu net rajusté)cohabiting spouse or common-law partner of an individual at any time has the meaning assigned by section 122.6. (conjoint visé)designated educational institution has the meaning assigned by subsection 118.6(1). (établissement d’enseignement agréé)eligible dependant of an individual for a taxation year means a child of the individual who, at the end of the year,(a)resided with the individual;(b)was under the age of 19 years; and(c)was not an eligible individual. (personne à charge admissible)eligible individual for a taxation year means an individual (other than an ineligible individ-ual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, (a)19 years of age or older;(b)the cohabiting spouse or common-law partner of another individual; or(c)the parent of a child with whom the individual resides. (particulier admissible)eligible spouse of an eligible individual for a taxation year means an individual (other than an ineligible individual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, the cohabiting spouse or common-law partner of the eligible individual. (conjoint admissible)ineligible individual for a taxation year means an individual (a)who is described in paragraph 149(1)(a) or (b) at any time in the taxation year;(b)who, except where the individual has an eligible dependant for the taxation year, was enrolled as a full-time student at a designated educational institution for a total of more than 13 weeks in the taxation year; or(c)who was confined to a prison or similar institution for a period of at least 90 days during the taxation year. (particulier non admissible)return of income filed by an individual for a taxation year means a return of income (other than a return o",
      "text_fr": "122.7(1)Les définitions qui suivent s’appliquent à la présente sous-section.conjoint admissible Est le conjoint admissible d’un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année, le conjoint visé du particulier admissible. (eligible spouse)conjoint visé S’entend au sens de l’article 122.6. (cohabiting spouse or common-law partner)déclaration de revenu Déclaration de revenu, sauf celle qui est à produire aux termes des paragraphes 70(2) ou 104(23), de l’alinéa 128(2)e) ou du paragraphe 150(4), qu’un particulier est tenu de produire pour une année d’imposition ou qu’il serait tenu de produire s’il avait un impôt à payer en vertu de la présente partie pour l’année. (return of income)établissement d’enseignement agréé S’entend au sens du paragraphe 118.6(1). (designated educational institution)particulier admissible Est un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année :a)soit âgé de 19 ans ou plus;b)soit le conjoint visé d’un autre particulier;c)soit le parent d’un enfant avec lequel le particulier réside. (eligible individual)particulier non admissible Est un particulier non admissible pour une année d’imposition le particulier qui, selon le cas :a)est visé aux alinéas 149(1)a) ou b) à un moment de l’année;b)sauf s’il a une personne à charge admissible pour l’année, est inscrit comme étudiant à temps plein à un établissement d’enseignement agréé pendant une période de plus de treize semaines comprise dans l’année;c)est détenu dans une prison ou dans un établissement semblable pendant une période d’au moins 90 jours comprise dans l’année. (ineligible individual)personne à charge admissible Est une personne à charge admissible d’un particulier pour une année d’imposition l’enfant du particulier qui, à la fin de l’année, à la fois :a)réside avec le particulier;b)est âgé de moins de 19 ans;c)n’est pas un particulier admissible. (eligible dependant)revenu de travail Le revenu de travail d’un particulier pour une année d’imposition correspond au total des sommes suivantes :a)le total des sommes dont chacune représenterait le revenu du particulier pour l’année tiré d’une charge ou d’un emploi si la pr",
      "hash64_en": "7047406729893632980",
      "hash64_fr": "7194918920483288634",
      "inforce_en": "2019-01-01",
      "amended_en": "2023-06-22",
      "formula_terms_en": [
        "A",
        "B",
        "C",
        "D"
      ]
    },
    "122.7(1)": {
      "path": "122.7(1)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299728",
      "lims_id_fr": "292211",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(1)The following definitions apply in this Subdivision.adjusted net income of an individual for a taxation year means the amount that would be the individual’s income for the taxation year if (a)[Repealed, 2018, c. 27, s. 12](b)in computing that income, no amount were included under paragraph 56(1)(q.1) or subsection 56(6), in respect of any gain from a disposition of property to which section 79 applies or in respect of a gain described in subsection 40(3.21); and(c)in computing that income, no amount were deductible under paragraph 20(1)(ww) or 60(y) or (z). (revenu net rajusté)cohabiting spouse or common-law partner of an individual at any time has the meaning assigned by section 122.6. (conjoint visé)designated educational institution has the meaning assigned by subsection 118.6(1). (établissement d’enseignement agréé)eligible dependant of an individual for a taxation year means a child of the individual who, at the end of the year,(a)resided with the individual;(b)was under the age of 19 years; and(c)was not an eligible individual. (personne à charge admissible)eligible individual for a taxation year means an individual (other than an ineligible individ-ual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, (a)19 years of age or older;(b)the cohabiting spouse or common-law partner of another individual; or(c)the parent of a child with whom the individual resides. (particulier admissible)eligible spouse of an eligible individual for a taxation year means an individual (other than an ineligible individual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, the cohabiting spouse or common-law partner of the eligible individual. (conjoint admissible)ineligible individual for a taxation year means an individual (a)who is described in paragraph 149(1)(a) or (b) at any time in the taxation year;(b)who, except where the individual has an eligible dependant for the taxation year, was enrolled as a full-time student at a designated educational institution for a total of more than 13 weeks in the taxation year; or(c)who was confined to a prison or similar institution for a period of at least 90 days during the taxation year. (particulier non admissible)return of income filed by an individual for a taxation year means a return of income (other than a return of inc",
      "text_fr": "(1)Les définitions qui suivent s’appliquent à la présente sous-section.conjoint admissible Est le conjoint admissible d’un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année, le conjoint visé du particulier admissible. (eligible spouse)conjoint visé S’entend au sens de l’article 122.6. (cohabiting spouse or common-law partner)déclaration de revenu Déclaration de revenu, sauf celle qui est à produire aux termes des paragraphes 70(2) ou 104(23), de l’alinéa 128(2)e) ou du paragraphe 150(4), qu’un particulier est tenu de produire pour une année d’imposition ou qu’il serait tenu de produire s’il avait un impôt à payer en vertu de la présente partie pour l’année. (return of income)établissement d’enseignement agréé S’entend au sens du paragraphe 118.6(1). (designated educational institution)particulier admissible Est un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année :a)soit âgé de 19 ans ou plus;b)soit le conjoint visé d’un autre particulier;c)soit le parent d’un enfant avec lequel le particulier réside. (eligible individual)particulier non admissible Est un particulier non admissible pour une année d’imposition le particulier qui, selon le cas :a)est visé aux alinéas 149(1)a) ou b) à un moment de l’année;b)sauf s’il a une personne à charge admissible pour l’année, est inscrit comme étudiant à temps plein à un établissement d’enseignement agréé pendant une période de plus de treize semaines comprise dans l’année;c)est détenu dans une prison ou dans un établissement semblable pendant une période d’au moins 90 jours comprise dans l’année. (ineligible individual)personne à charge admissible Est une personne à charge admissible d’un particulier pour une année d’imposition l’enfant du particulier qui, à la fin de l’année, à la fois :a)réside avec le particulier;b)est âgé de moins de 19 ans;c)n’est pas un particulier admissible. (eligible dependant)revenu de travail Le revenu de travail d’un particulier pour une année d’imposition correspond au total des sommes suivantes :a)le total des sommes dont chacune représenterait le revenu du particulier pour l’année tiré d’une charge ou d’un emploi si la présent",
      "hash64_en": "4873140152234514680",
      "hash64_fr": "5443781545847979521",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"adjusted net income\"]": {
      "path": "122.7(1)[\"adjusted net income\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299729",
      "lims_id_fr": "292232",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "adjusted net income of an individual for a taxation year means the amount that would be the individual’s income for the taxation year if (a)[Repealed, 2018, c. 27, s. 12](b)in computing that income, no amount were included under paragraph 56(1)(q.1) or subsection 56(6), in respect of any gain from a disposition of property to which section 79 applies or in respect of a gain described in subsection 40(3.21); and(c)in computing that income, no amount were deductible under paragraph 20(1)(ww) or 60(y) or (z). (revenu net rajusté)",
      "text_fr": "revenu net rajusté Le revenu net rajusté d’un particulier pour une année d’imposition correspond à la somme qui représenterait son revenu pour l’année si, à la fois :a)[Abrogé, 2018, ch. 27, art. 12]b)dans le calcul de ce revenu, aucune somme n’était incluse en application de l’alinéa 56(1)q.1) ou du paragraphe 56(6), au titre d’un gain provenant d’une disposition de bien à laquelle s’applique l’article 79 ou au titre d’un gain visé au paragraphe 40(3.21);c)dans le calcul de ce revenu, aucune somme n’était déductible en application des alinéas 20(1)ww) ou 60y) ou z). (adjusted net income)",
      "hash64_en": "7195106525081136912",
      "hash64_fr": "14244969227625779536",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"cohabiting spouse or common-law partner\"]": {
      "path": "122.7(1)[\"cohabiting spouse or common-law partner\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299733",
      "lims_id_fr": "292213",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "cohabiting spouse or common-law partner of an individual at any time has the meaning assigned by section 122.6. (conjoint visé)",
      "text_fr": "conjoint visé S’entend au sens de l’article 122.6. (cohabiting spouse or common-law partner)",
      "hash64_en": "4726427232339393561",
      "hash64_fr": "5813197068003650827",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"designated educational institution\"]": {
      "path": "122.7(1)[\"designated educational institution\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299734",
      "lims_id_fr": "292215",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "designated educational institution has the meaning assigned by subsection 118.6(1). (établissement d’enseignement agréé)",
      "text_fr": "établissement d’enseignement agréé S’entend au sens du paragraphe 118.6(1). (designated educational institution)",
      "hash64_en": "6008000345066408585",
      "hash64_fr": "158206020946497382",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"eligible dependant\"]": {
      "path": "122.7(1)[\"eligible dependant\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299735",
      "lims_id_fr": "292224",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "eligible dependant of an individual for a taxation year means a child of the individual who, at the end of the year,(a)resided with the individual;(b)was under the age of 19 years; and(c)was not an eligible individual. (personne à charge admissible)",
      "text_fr": "personne à charge admissible Est une personne à charge admissible d’un particulier pour une année d’imposition l’enfant du particulier qui, à la fin de l’année, à la fois :a)réside avec le particulier;b)est âgé de moins de 19 ans;c)n’est pas un particulier admissible. (eligible dependant)",
      "hash64_en": "17739486295647582979",
      "hash64_fr": "11803327821850626708",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"eligible individual\"]": {
      "path": "122.7(1)[\"eligible individual\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299739",
      "lims_id_fr": "292216",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "eligible individual for a taxation year means an individual (other than an ineligible individ-ual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, (a)19 years of age or older;(b)the cohabiting spouse or common-law partner of another individual; or(c)the parent of a child with whom the individual resides. (particulier admissible)",
      "text_fr": "particulier admissible Est un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année :a)soit âgé de 19 ans ou plus;b)soit le conjoint visé d’un autre particulier;c)soit le parent d’un enfant avec lequel le particulier réside. (eligible individual)",
      "hash64_en": "4581736428296540935",
      "hash64_fr": "13709051843408588988",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"eligible spouse\"]": {
      "path": "122.7(1)[\"eligible spouse\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299743",
      "lims_id_fr": "292212",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "eligible spouse of an eligible individual for a taxation year means an individual (other than an ineligible individual) who was resident in Canada throughout the taxation year and who was, at the end of the taxation year, the cohabiting spouse or common-law partner of the eligible individual. (conjoint admissible)",
      "text_fr": "conjoint admissible Est le conjoint admissible d’un particulier admissible pour une année d’imposition le particulier (sauf un particulier non admissible) qui a résidé au Canada tout au long de l’année et qui était, à la fin de l’année, le conjoint visé du particulier admissible. (eligible spouse)",
      "hash64_en": "14689071132193511302",
      "hash64_fr": "10305086117811011660",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"ineligible individual\"]": {
      "path": "122.7(1)[\"ineligible individual\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299744",
      "lims_id_fr": "292220",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "ineligible individual for a taxation year means an individual (a)who is described in paragraph 149(1)(a) or (b) at any time in the taxation year;(b)who, except where the individual has an eligible dependant for the taxation year, was enrolled as a full-time student at a designated educational institution for a total of more than 13 weeks in the taxation year; or(c)who was confined to a prison or similar institution for a period of at least 90 days during the taxation year. (particulier non admissible)",
      "text_fr": "particulier non admissible Est un particulier non admissible pour une année d’imposition le particulier qui, selon le cas :a)est visé aux alinéas 149(1)a) ou b) à un moment de l’année;b)sauf s’il a une personne à charge admissible pour l’année, est inscrit comme étudiant à temps plein à un établissement d’enseignement agréé pendant une période de plus de treize semaines comprise dans l’année;c)est détenu dans une prison ou dans un établissement semblable pendant une période d’au moins 90 jours comprise dans l’année. (ineligible individual)",
      "hash64_en": "2751294271195305802",
      "hash64_fr": "13736882657862985853",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"return of income\"]": {
      "path": "122.7(1)[\"return of income\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299748",
      "lims_id_fr": "292214",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "return of income filed by an individual for a taxation year means a return of income (other than a return of income filed under subsection 70(2) or 104(23), paragraph 128(2)(e) or subsection 150(4)) that is required to be filed for the taxation year or that would be required to be filed if the individual had tax payable under this Part for the taxation year. (déclaration de revenu)",
      "text_fr": "déclaration de revenu Déclaration de revenu, sauf celle qui est à produire aux termes des paragraphes 70(2) ou 104(23), de l’alinéa 128(2)e) ou du paragraphe 150(4), qu’un particulier est tenu de produire pour une année d’imposition ou qu’il serait tenu de produire s’il avait un impôt à payer en vertu de la présente partie pour l’année. (return of income)",
      "hash64_en": "1463961180619485954",
      "hash64_fr": "15536071492492130329",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1)[\"working income\"]": {
      "path": "122.7(1)[\"working income\"]",
      "section": "122.7",
      "kind": "Definition",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299749",
      "lims_id_fr": "292228",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "working income, of an individual for a taxation year, means the total of(a)the total of all amounts each of which would, if this Act were read without reference to section 8, be the individual’s income for the taxation year from an office or employment,(b)all amounts that are included because of paragraph 56(1)(n) or (o) or subparagraph 56(1)(r)(v) in computing the individual’s income for a period in the taxation year, and(c)the total of all amounts each of which is the individual’s income for the taxation year from a business carried on by the individual otherwise than as a specified member of a partnership. (revenu de travail)",
      "text_fr": "revenu de travail Le revenu de travail d’un particulier pour une année d’imposition correspond au total des sommes suivantes :a)le total des sommes dont chacune représenterait le revenu du particulier pour l’année tiré d’une charge ou d’un emploi si la présente loi s’appliquait compte non tenu de l’article 8;b)les sommes qui sont incluses, par l’effet des alinéas 56(1)n) ou o) ou du sous-alinéa 56(1)r)(v), dans le calcul du revenu du particulier pour une période de l’année;c)le total des sommes dont chacune représente le revenu du particulier pour l’année tiré d’une entreprise qu’il exploite autrement qu’à titre d’associé déterminé d’une société de personnes. (working income)",
      "hash64_en": "8582138136467298226",
      "hash64_fr": "10899104431003597078",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1.1)": {
      "path": "122.7(1.1)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299753",
      "lims_id_fr": "292236",
      "marginal_en": "Optional amounts",
      "marginal_fr": "Choix — sommes",
      "text_en": "(1.1)An individual may determine the total amount for the definition working income for both the individual and the individual’s eligible spouse, if applicable, for a taxation year as if the Act were read without reference to paragraph 81(1)(a) and subsection 81(4) and if so, the individual shall determine the total amount for the definition adjusted net income for both the individual and the individual’s eligible spouse, if applicable, for the taxation year as if the Act were read without reference to paragraph 81(1)(a) and subsection 81(4).",
      "text_fr": "(1.1)Un particulier peut établir la somme totale pour la définition de revenu de travail pour lui-même, et pour son conjoint admissible s’il en a un, pour une année d’imposition comme si la présente loi s’appliquait compte non tenu de l’alinéa 81(1)a) et du paragraphe 81(4). Le cas échéant, le particulier doit établir la somme totale pour la définition de revenu net rajusté pour lui-même, et pour son conjoint admissible s’il en a un, pour l’année comme si la présente loi s’appliquait compte non tenu de ces mêmes dispositions.",
      "hash64_en": "11159594990053651891",
      "hash64_fr": "15315305398956539488",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(1.2)": {
      "path": "122.7(1.2)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1367299",
      "lims_id_fr": "1356508",
      "marginal_en": "Receipt of social assistance",
      "marginal_fr": "Réception de prestations d’assistance sociale",
      "text_en": "(1.2)For the purposes of applying the definitions eligible dependant and eligible individual in subsection (1) for a taxation year, an individual shall not fail to qualify as a parent (within the meaning assigned by section 252) of another individual solely because of the receipt of a social assistance amount that is payable under a program of the Government of Canada, the government of a province or an Indigenous governing body (as defined in section 2 of the Children’s Special Allowances Act) for the benefit of the other individual, unless the amount is a special allowance under the Children’s Special Allowances Act in respect of the other individual in the taxation year.",
      "text_fr": "(1.2)Pour l’application des définitions de personne à charge admissible et particulier admissible au paragraphe (1) pour une année d’imposition, un particulier demeure le père ou la mère (au sens de l’article 252) d’un autre particulier même si une prestation d’assistance sociale est versée dans le cadre d’un programme fédéral, provincial ou d’un corps dirigeant autochtone, au sens de l’article 2 de la Loi sur les allocations spéciales pour enfants au profit de l’autre particulier, sauf s’il s’agit d’une allocation spéciale en vertu de la Loi sur les allocations spéciales pour enfants relativement à l’autre particulier au cours de l’année d’imposition.",
      "hash64_en": "2718425796424497638",
      "hash64_fr": "2807779303760273786",
      "inforce_en": "2022-06-23",
      "amended_en": "2022-06-23",
      "formula_terms_en": []
    },
    "122.7(1.3)": {
      "path": "122.7(1.3)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310098",
      "lims_id_fr": "1300486",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(1.3)For the purposes of subsections (2) and (3),(a)if an eligible individual had an eligible spouse for a taxation year and the working income for the year of the eligible individual was less than the working income for the year of the eligible spouse, the eligible individual’s adjusted net income for the year is deemed to be the amount, if any, by which the eligible individual’s adjusted net income for the year (determined without reference to this subsection) exceeds the lesser of(i)the eligible individual’s working income for the year, and(ii)$14,000; and(b)if an eligible individual had an eligible spouse for a taxation year and the working income for the year of the eligible individual was greater than or equal to the working income for the year of the eligible spouse, the eligible spouse’s adjusted net income for the year is deemed to be the amount, if any, by which the eligible spouse’s adjusted net income for the year (determined without reference to this subsection) exceeds the lesser of(i)the eligible spouse’s working income for the year, and(ii)$14,000.",
      "text_fr": "(1.3)Pour l’application des paragraphes (2) et (3) :a)si un particulier admissible avait un conjoint admissible pour une année d’imposition et si le revenu de travail pour l’année du particulier admissible était inférieur à celui de son conjoint admissible, le revenu net rajusté du particulier admissible pour l’année est réputé être l’excédent éventuel de ce revenu pour l’année (déterminé compte non tenu du présent paragraphe) sur le moins élevé des montants suivants :(i)le revenu de travail du particulier admissible pour l’année,(ii)14 000 $;b)si un particulier admissible avait un conjoint admissible pour une année d’imposition et si le revenu de travail pour l’année du particulier admissible était égal ou supérieur à celui de son conjoint admissible, le revenu net rajusté du conjoint admissible pour l’année est réputé être l’excédent éventuel de ce revenu pour l’année (déterminé compte non tenu du présent paragraphe) sur le moins élevé des montants suivants :(i)le revenu de travail du conjoint admissible pour l’année,(ii)14 000 $.",
      "hash64_en": "9462736101213424038",
      "hash64_fr": "4931233652865328645",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(a)": {
      "path": "122.7(1.3)(a)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310100",
      "lims_id_fr": "1300488",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(a)if an eligible individual had an eligible spouse for a taxation year and the working income for the year of the eligible individual was less than the working income for the year of the eligible spouse, the eligible individual’s adjusted net income for the year is deemed to be the amount, if any, by which the eligible individual’s adjusted net income for the year (determined without reference to this subsection) exceeds the lesser of(i)the eligible individual’s working income for the year, and(ii)$14,000; and",
      "text_fr": "a)si un particulier admissible avait un conjoint admissible pour une année d’imposition et si le revenu de travail pour l’année du particulier admissible était inférieur à celui de son conjoint admissible, le revenu net rajusté du particulier admissible pour l’année est réputé être l’excédent éventuel de ce revenu pour l’année (déterminé compte non tenu du présent paragraphe) sur le moins élevé des montants suivants :(i)le revenu de travail du particulier admissible pour l’année,(ii)14 000 $;",
      "hash64_en": "11159881506378506201",
      "hash64_fr": "2234715455355024500",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(a)(i)": {
      "path": "122.7(1.3)(a)(i)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310101",
      "lims_id_fr": "1300489",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(i)the eligible individual’s working income for the year, and",
      "text_fr": "(i)le revenu de travail du particulier admissible pour l’année,",
      "hash64_en": "10897326552419211617",
      "hash64_fr": "605030606396945373",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(a)(ii)": {
      "path": "122.7(1.3)(a)(ii)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310102",
      "lims_id_fr": "1300490",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(ii)$14,000; and",
      "text_fr": "(ii)14 000 $;",
      "hash64_en": "5631579957152973157",
      "hash64_fr": "2419405890071945787",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(b)": {
      "path": "122.7(1.3)(b)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310103",
      "lims_id_fr": "1300491",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(b)if an eligible individual had an eligible spouse for a taxation year and the working income for the year of the eligible individual was greater than or equal to the working income for the year of the eligible spouse, the eligible spouse’s adjusted net income for the year is deemed to be the amount, if any, by which the eligible spouse’s adjusted net income for the year (determined without reference to this subsection) exceeds the lesser of(i)the eligible spouse’s working income for the year, and(ii)$14,000.",
      "text_fr": "b)si un particulier admissible avait un conjoint admissible pour une année d’imposition et si le revenu de travail pour l’année du particulier admissible était égal ou supérieur à celui de son conjoint admissible, le revenu net rajusté du conjoint admissible pour l’année est réputé être l’excédent éventuel de ce revenu pour l’année (déterminé compte non tenu du présent paragraphe) sur le moins élevé des montants suivants :(i)le revenu de travail du conjoint admissible pour l’année,(ii)14 000 $.",
      "hash64_en": "1903408452549893916",
      "hash64_fr": "312903421701839441",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(b)(i)": {
      "path": "122.7(1.3)(b)(i)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310104",
      "lims_id_fr": "1300492",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(i)the eligible spouse’s working income for the year, and",
      "text_fr": "(i)le revenu de travail du conjoint admissible pour l’année,",
      "hash64_en": "8798697344935432169",
      "hash64_fr": "2423517697233036478",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(1.3)(b)(ii)": {
      "path": "122.7(1.3)(b)(ii)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310105",
      "lims_id_fr": "1300493",
      "marginal_en": "Secondary earner exemption",
      "marginal_fr": "Exemption pour le second titulaire de revenu de travail",
      "text_en": "(ii)$14,000.",
      "text_fr": "(ii)14 000 $.",
      "hash64_en": "4704863826169081045",
      "hash64_fr": "9315307424033087160",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)": {
      "path": "122.7(2)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299755",
      "lims_id_fr": "292238",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "(2)Subject to subsection (5), an eligible individual for a taxation year who files a return of income for the taxation year is deemed to have paid, at the end of the taxation year, on account of tax payable under this Part for the taxation year, an amount equal to the amount, if any, determined by the formulaA - BwhereAis(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, the lesser of $1,395 and 27% of the amount, if any, by which the individual’s working income for the taxation year exceeds $3,000, and(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, the lesser of $2,403 and 27% of the amount, if any, by which the total of the working incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $3,000; andBis(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the adjusted net income of the individual for the taxation year exceeds $22,944, and(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $26,177.",
      "text_fr": "(2)Sous réserve du paragraphe (5), le particulier admissible pour une année d’imposition qui produit une déclaration de revenu pour l’année est réputé avoir payé, à la fin de l’année, au titre de son impôt à payer en vertu de la présente partie pour l’année, une somme égale à la somme positive obtenue par la formule suivante :A - Boù :Areprésente :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, de son revenu de travail pour l’année, jusqu’à concurrence de 1 395 $,b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, du total des revenus de travail pour l’année du particulier et, le cas échéant, de son conjoint admissible, jusqu’à concurrence de 2 403 $;B :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 22 944 $, de son revenu net rajusté pour l’année,b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 15 % de l’excédent, sur 26 177 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "7083076966788073153",
      "hash64_fr": "11264330895766548997",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "122.7(2)[A]": {
      "path": "122.7(2)[A]",
      "section": "122.7",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310107",
      "lims_id_fr": "1300498",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "Ais(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, the lesser of $1,395 and 27% of the amount, if any, by which the individual’s working income for the taxation year exceeds $3,000, and(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, the lesser of $2,403 and 27% of the amount, if any, by which the total of the working incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $3,000; and",
      "text_fr": "Areprésente :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, de son revenu de travail pour l’année, jusqu’à concurrence de 1 395 $,b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, du total des revenus de travail pour l’année du particulier et, le cas échéant, de son conjoint admissible, jusqu’à concurrence de 2 403 $;",
      "hash64_en": "11522403107537448456",
      "hash64_fr": "6346438719790618854",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)[A](a)": {
      "path": "122.7(2)[A](a)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310108",
      "lims_id_fr": "1300499",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, the lesser of $1,395 and 27% of the amount, if any, by which the individual’s working income for the taxation year exceeds $3,000, and",
      "text_fr": "a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, de son revenu de travail pour l’année, jusqu’à concurrence de 1 395 $,",
      "hash64_en": "16939311944537208626",
      "hash64_fr": "3811412306972350148",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)[A](b)": {
      "path": "122.7(2)[A](b)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310109",
      "lims_id_fr": "1300500",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, the lesser of $2,403 and 27% of the amount, if any, by which the total of the working incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $3,000; and",
      "text_fr": "b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 27 % de l’excédent, sur 3 000 $, du total des revenus de travail pour l’année du particulier et, le cas échéant, de son conjoint admissible, jusqu’à concurrence de 2 403 $;",
      "hash64_en": "14570485171763123947",
      "hash64_fr": "9747150405801052270",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)[B]": {
      "path": "122.7(2)[B]",
      "section": "122.7",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310110",
      "lims_id_fr": "1300501",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "Bis(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the adjusted net income of the individual for the taxation year exceeds $22,944, and(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $26,177.",
      "text_fr": "B :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 22 944 $, de son revenu net rajusté pour l’année,b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 15 % de l’excédent, sur 26 177 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "1942996385475104656",
      "hash64_fr": "17725901009900056535",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)[B](a)": {
      "path": "122.7(2)[B](a)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310111",
      "lims_id_fr": "1300502",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the adjusted net income of the individual for the taxation year exceeds $22,944, and",
      "text_fr": "a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 22 944 $, de son revenu net rajusté pour l’année,",
      "hash64_en": "3909811924503530662",
      "hash64_fr": "5398894441629183434",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(2)[B](b)": {
      "path": "122.7(2)[B](b)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310112",
      "lims_id_fr": "1300503",
      "marginal_en": "Deemed payment on account of tax",
      "marginal_fr": "Paiement réputé au titre de l’impôt",
      "text_en": "(b)if the individual had an eligible spouse or an eligible dependant, for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $26,177.",
      "text_fr": "b)si le particulier avait un conjoint admissible ou une personne à charge admissible pour l’année, 15 % de l’excédent, sur 26 177 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "9122794134314375864",
      "hash64_fr": "6084594520595121869",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(3)": {
      "path": "122.7(3)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299765",
      "lims_id_fr": "292248",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "(3)An eligible individual for a taxation year who files a return of income for the taxation year and who may deduct an amount under subsection 118.3(1) in computing tax payable under this Part for the taxation year is deemed to have paid, at the end of the taxation year, on account of tax payable under this Part for the taxation year, an amount equal to the amount, if any, determined by the formulaC - DwhereCis the lesser of $720 and 27% of the amount, if any, by which the individual’s working income for the taxation year exceeds $1,150; andDis(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the individual’s adjusted net income for the taxation year exceeds $32,244,(b)if the individual had an eligible spouse for the taxation year who was not entitled to deduct an amount under subsection 118.3(1) for the taxation year, or had an eligible dependant for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $42,197, and(c)if the individual had an eligible spouse for the taxation year who was entitled to deduct an amount under subsection 118.3(1) for the taxation year, 7.5% of the amount, if any, by which the total of the adjusted net incomes of the individual and of the eligible spouse, for the taxation year, exceeds $42,197.",
      "text_fr": "(3)Le particulier admissible pour une année d’imposition qui produit une déclaration de revenu pour l’année et qui peut déduire une somme en application du paragraphe 118.3(1) dans le calcul de son impôt à payer en vertu de la présente partie pour l’année est réputé avoir payé, à la fin de l’année, au titre de son impôt à payer en vertu de la présente partie pour l’année, une somme égale à la somme positive obtenue par la formule suivante :C - Doù :Creprésente 27 % de l’excédent, sur 1 150 $, de son revenu de travail pour l’année, jusqu’à concurrence de 720 $;D :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 32 244 $, de son revenu net rajusté pour l’année,b)si le particulier avait un conjoint admissible pour l’année qui n’avait pas droit à la déduction prévue au paragraphe 118.3(1) pour l’année, ou s’il avait une personne à charge admissible pour l’année, 15 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible,c)si le particulier avait un conjoint admissible pour l’année qui avait droit à la déduction prévue au paragraphe 118.3(1) pour l’année, 7,5 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "11284954773858351421",
      "hash64_fr": "15205813284572549556",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": [
        "C",
        "D"
      ]
    },
    "122.7(3)[C]": {
      "path": "122.7(3)[C]",
      "section": "122.7",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310114",
      "lims_id_fr": "1300504",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "Cis the lesser of $720 and 27% of the amount, if any, by which the individual’s working income for the taxation year exceeds $1,150; and",
      "text_fr": "Creprésente 27 % de l’excédent, sur 1 150 $, de son revenu de travail pour l’année, jusqu’à concurrence de 720 $;",
      "hash64_en": "5530677631392652393",
      "hash64_fr": "813492743913754806",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(3)[D]": {
      "path": "122.7(3)[D]",
      "section": "122.7",
      "kind": "FormulaTerm",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310115",
      "lims_id_fr": "1300505",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "Dis(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the individual’s adjusted net income for the taxation year exceeds $32,244,(b)if the individual had an eligible spouse for the taxation year who was not entitled to deduct an amount under subsection 118.3(1) for the taxation year, or had an eligible dependant for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $42,197, and(c)if the individual had an eligible spouse for the taxation year who was entitled to deduct an amount under subsection 118.3(1) for the taxation year, 7.5% of the amount, if any, by which the total of the adjusted net incomes of the individual and of the eligible spouse, for the taxation year, exceeds $42,197.",
      "text_fr": "D :a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 32 244 $, de son revenu net rajusté pour l’année,b)si le particulier avait un conjoint admissible pour l’année qui n’avait pas droit à la déduction prévue au paragraphe 118.3(1) pour l’année, ou s’il avait une personne à charge admissible pour l’année, 15 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible,c)si le particulier avait un conjoint admissible pour l’année qui avait droit à la déduction prévue au paragraphe 118.3(1) pour l’année, 7,5 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "4925303444537479138",
      "hash64_fr": "2788384211417151623",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(3)[D](a)": {
      "path": "122.7(3)[D](a)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310116",
      "lims_id_fr": "1300506",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "(a)if the individual had neither an eligible spouse nor an eligible dependant, for the taxation year, 15% of the amount, if any, by which the individual’s adjusted net income for the taxation year exceeds $32,244,",
      "text_fr": "a)si le particulier n’avait pas de conjoint admissible ni de personne à charge admissible pour l’année, 15 % de l’excédent, sur 32 244 $, de son revenu net rajusté pour l’année,",
      "hash64_en": "2790168316747098522",
      "hash64_fr": "261620716410450545",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(3)[D](b)": {
      "path": "122.7(3)[D](b)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310117",
      "lims_id_fr": "1300507",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "(b)if the individual had an eligible spouse for the taxation year who was not entitled to deduct an amount under subsection 118.3(1) for the taxation year, or had an eligible dependant for the taxation year, 15% of the amount, if any, by which the total of the adjusted net incomes of the individual and, if applicable, of the eligible spouse, for the taxation year, exceeds $42,197, and",
      "text_fr": "b)si le particulier avait un conjoint admissible pour l’année qui n’avait pas droit à la déduction prévue au paragraphe 118.3(1) pour l’année, ou s’il avait une personne à charge admissible pour l’année, 15 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible,",
      "hash64_en": "14617123651343159038",
      "hash64_fr": "10623844215842569165",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(3)[D](c)": {
      "path": "122.7(3)[D](c)",
      "section": "122.7",
      "kind": "FormulaParagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1310118",
      "lims_id_fr": "1300508",
      "marginal_en": "Deemed payment on account of tax — disability supplement",
      "marginal_fr": "Paiement réputé au titre de l’impôt — supplément pour les personnes handicapées",
      "text_en": "(c)if the individual had an eligible spouse for the taxation year who was entitled to deduct an amount under subsection 118.3(1) for the taxation year, 7.5% of the amount, if any, by which the total of the adjusted net incomes of the individual and of the eligible spouse, for the taxation year, exceeds $42,197.",
      "text_fr": "c)si le particulier avait un conjoint admissible pour l’année qui avait droit à la déduction prévue au paragraphe 118.3(1) pour l’année, 7,5 % de l’excédent, sur 42 197 $, du total des revenus nets rajustés pour l’année du particulier et, le cas échéant, de son conjoint admissible.",
      "hash64_en": "13554838319170232019",
      "hash64_fr": "17695603538192382811",
      "inforce_en": "2021-06-29",
      "amended_en": "2021-06-29",
      "formula_terms_en": []
    },
    "122.7(4)": {
      "path": "122.7(4)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416069",
      "lims_id_fr": "1405612",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(4)[Repealed, 2023, c. 26, s. 30]",
      "text_fr": "(4)[Abrogé, 2023, ch. 26, art. 30]",
      "hash64_en": "4568328579290369863",
      "hash64_fr": "12467553237434496497",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.7(5)": {
      "path": "122.7(5)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299776",
      "lims_id_fr": "292259",
      "marginal_en": "Only one eligible individual",
      "marginal_fr": "Un seul particulier admissible",
      "text_en": "(5)If an eligible individual has an eligible spouse for a taxation year and both those individuals would be, but for this subsection, eligible individuals for the purposes of subsection (2) in respect of the taxation year,(a)if the individuals agree on which individual is the eligible individual for the taxation year, only that individual shall be an eligible individual for the purposes of subsection (2) in respect of the taxation year; and(b)in any other case, only the individual that the Minister designates is the eligible individual for the purposes of subsection (2) in respect of the taxation year.",
      "text_fr": "(5)Dans le cas où un particulier admissible a un conjoint admissible pour une année d’imposition et où ils seraient tous deux, en l’absence du présent paragraphe, des particuliers admissibles pour l’application du paragraphe (2) pour l’année :a)si les particuliers s’entendent sur celui d’entre eux qui est le particulier admissible pour l’année, seul celui convenu est le particulier admissible pour l’application du paragraphe (2) pour l’année;b)sinon, seul celui que le ministre désigne est un particulier admissible pour l’application du paragraphe (2) pour l’année.",
      "hash64_en": "13582620200001374030",
      "hash64_fr": "13730396459769558741",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(5)(a)": {
      "path": "122.7(5)(a)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299778",
      "lims_id_fr": "292261",
      "marginal_en": "Only one eligible individual",
      "marginal_fr": "Un seul particulier admissible",
      "text_en": "(a)if the individuals agree on which individual is the eligible individual for the taxation year, only that individual shall be an eligible individual for the purposes of subsection (2) in respect of the taxation year; and",
      "text_fr": "a)si les particuliers s’entendent sur celui d’entre eux qui est le particulier admissible pour l’année, seul celui convenu est le particulier admissible pour l’application du paragraphe (2) pour l’année;",
      "hash64_en": "1541790604460124190",
      "hash64_fr": "3274791151286300705",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(5)(b)": {
      "path": "122.7(5)(b)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299779",
      "lims_id_fr": "292262",
      "marginal_en": "Only one eligible individual",
      "marginal_fr": "Un seul particulier admissible",
      "text_en": "(b)in any other case, only the individual that the Minister designates is the eligible individual for the purposes of subsection (2) in respect of the taxation year.",
      "text_fr": "b)sinon, seul celui que le ministre désigne est un particulier admissible pour l’application du paragraphe (2) pour l’année.",
      "hash64_en": "13822062084884412526",
      "hash64_fr": "14278607171513538347",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(6)": {
      "path": "122.7(6)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416070",
      "lims_id_fr": "1405614",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(6)[Repealed, 2023, c. 26, s. 30]",
      "text_fr": "(6)[Abrogé, 2023, ch. 26, art. 30]",
      "hash64_en": "4821218929485000414",
      "hash64_fr": "2648779190916228873",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.7(7)": {
      "path": "122.7(7)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416071",
      "lims_id_fr": "1405615",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(7)[Repealed, 2023, c. 26, s. 30]",
      "text_fr": "(7)[Abrogé, 2023, ch. 26, art. 30]",
      "hash64_en": "4145092336119114557",
      "hash64_fr": "4114023568894603618",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.7(8)": {
      "path": "122.7(8)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416072",
      "lims_id_fr": "1405616",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(8)[Repealed, 2023, c. 26, s. 30]",
      "text_fr": "(8)[Abrogé, 2023, ch. 26, art. 30]",
      "hash64_en": "507751001621971481",
      "hash64_fr": "2958889330596890683",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.7(9)": {
      "path": "122.7(9)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416073",
      "lims_id_fr": "1405617",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "(9)[Repealed, 2023, c. 26, s. 30]",
      "text_fr": "(9)[Abrogé, 2023, ch. 26, art. 30]",
      "hash64_en": "5825835118347482328",
      "hash64_fr": "4842419001761787255",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.7(10)": {
      "path": "122.7(10)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299798",
      "lims_id_fr": "292281",
      "marginal_en": "Special rules for eligible dependant",
      "marginal_fr": "Règle spéciale — personne à charge admissible",
      "text_en": "(10)For the purpose of applying subsections (2) and (3), if an individual (referred to in this subsection as the “child”) would be, but for this subsection, an eligible dependant of more than one eligible individual for a taxation year, the child is deemed only to be an eligible dependant of(a)if the individuals agree, the agreed upon individual; and(b)in any other case, the individual designated by the Minister.",
      "text_fr": "(10)Pour l’application des paragraphes (2) et (3), dans le cas où un particulier (appelé « enfant » au présent paragraphe) serait, en l’absence du présent paragraphe, une personne à charge admissible de plus d’un particulier admissible pour une année d’imposition, l’enfant est réputé n’être une personne admissible que du particulier suivant :a)si les particuliers s’entendent à cet égard, le particulier convenu;b)sinon, le particulier que le ministre désigne.",
      "hash64_en": "11006688615517924497",
      "hash64_fr": "16063308473454788627",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(10)(a)": {
      "path": "122.7(10)(a)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299800",
      "lims_id_fr": "292283",
      "marginal_en": "Special rules for eligible dependant",
      "marginal_fr": "Règle spéciale — personne à charge admissible",
      "text_en": "(a)if the individuals agree, the agreed upon individual; and",
      "text_fr": "a)si les particuliers s’entendent à cet égard, le particulier convenu;",
      "hash64_en": "12797568311356122503",
      "hash64_fr": "16199915948188101620",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(10)(b)": {
      "path": "122.7(10)(b)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299801",
      "lims_id_fr": "292284",
      "marginal_en": "Special rules for eligible dependant",
      "marginal_fr": "Règle spéciale — personne à charge admissible",
      "text_en": "(b)in any other case, the individual designated by the Minister.",
      "text_fr": "b)sinon, le particulier que le ministre désigne.",
      "hash64_en": "6112036428741743338",
      "hash64_fr": "13794113357087451041",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(11)": {
      "path": "122.7(11)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299802",
      "lims_id_fr": "292285",
      "marginal_en": "Effect of bankruptcy",
      "marginal_fr": "Faillite",
      "text_en": "(11)For the purpose of this Subdivision, if an individual becomes bankrupt in a particular calendar year(a)notwithstanding subsection 128(2), any reference to the taxation year of the individual (other than in this subsection) is deemed to be a reference to the particular calendar year; and(b)the individual’s working income and adjusted net income for the taxation year ending on December 31 of the particular calendar year is deemed to include the individual’s working income and adjusted net income for the taxation year that begins on January 1 of the particular calendar year.",
      "text_fr": "(11)Pour l’application de la présente sous-section, les règles ci-après s’appliquent à l’égard du particulier qui fait faillite au cours d’une année civile :a)malgré le paragraphe 128(2), toute mention (sauf au présent paragraphe) de l’année d’imposition du particulier vaut mention de l’année civile en cause;b)le revenu de travail et le revenu net rajusté du particulier pour l’année d’imposition se terminant le 31 décembre de l’année civile en cause sont réputés comprendre ses revenu de travail et revenu net rajusté pour l’année d’imposition qui commence le 1er janvier de l’année civile en cause.",
      "hash64_en": "16347770490254482265",
      "hash64_fr": "6550099227371790004",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(11)(a)": {
      "path": "122.7(11)(a)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299804",
      "lims_id_fr": "292287",
      "marginal_en": "Effect of bankruptcy",
      "marginal_fr": "Faillite",
      "text_en": "(a)notwithstanding subsection 128(2), any reference to the taxation year of the individual (other than in this subsection) is deemed to be a reference to the particular calendar year; and",
      "text_fr": "a)malgré le paragraphe 128(2), toute mention (sauf au présent paragraphe) de l’année d’imposition du particulier vaut mention de l’année civile en cause;",
      "hash64_en": "10638750170265724778",
      "hash64_fr": "5560047163737523013",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(11)(b)": {
      "path": "122.7(11)(b)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299805",
      "lims_id_fr": "292288",
      "marginal_en": "Effect of bankruptcy",
      "marginal_fr": "Faillite",
      "text_en": "(b)the individual’s working income and adjusted net income for the taxation year ending on December 31 of the particular calendar year is deemed to include the individual’s working income and adjusted net income for the taxation year that begins on January 1 of the particular calendar year.",
      "text_fr": "b)le revenu de travail et le revenu net rajusté du particulier pour l’année d’imposition se terminant le 31 décembre de l’année civile en cause sont réputés comprendre ses revenu de travail et revenu net rajusté pour l’année d’imposition qui commence le 1er janvier de l’année civile en cause.",
      "hash64_en": "5115950321537406648",
      "hash64_fr": "17638964245292040102",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)": {
      "path": "122.7(12)",
      "section": "122.7",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299806",
      "lims_id_fr": "292289",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(12)For the purpose of this Subdivision, if an individual dies after June 30 of a calendar year(a)the individual is deemed to be resident in Canada from the time of death until the end of the year and to reside at the same place in Canada as the place where the individual resided immediately before death;(b)the individual is deemed to be the same age at the end of the year as the individual would have been if the individual were alive at the end of the year;(c)the individual is deemed to be the cohabiting spouse or common-law partner of another individual (referred to in this paragraph as the “surviving spouse”) at the end of the year if,(i)immediately before death, the individual was the cohabiting spouse or common-law partner of the surviving spouse, and(ii)the surviving spouse is not the cohabiting spouse or common-law partner of another individual at the end of the year; and(d)any return of income filed by a legal representative of the individual is deemed to be a return of income filed by the individual.",
      "text_fr": "(12)Pour l’application de la présente sous-section, les règles ci-après s’appliquent à l’égard du particulier qui décède après le 30 juin d’une année civile :a)le particulier est réputé résider au Canada depuis le moment de son décès jusqu’à la fin de l’année et avoir le même lieu de résidence au Canada que celui qu’il avait immédiatement avant son décès;b)le particulier est réputé avoir le même âge à la fin de l’année que celui qu’il aurait eu s’il avait survécu jusqu’à la fin de l’année;c)le particulier est réputé être le conjoint visé d’un autre particulier (appelé « conjoint survivant » au présent alinéa) à la fin de l’année si, à la fois :(i)immédiatement avant son décès, il était le conjoint visé du conjoint survivant,(ii)le conjoint survivant n’est pas le conjoint visé d’un autre particulier à la fin de l’année;d)toute déclaration de revenu produite par le représentant légal du particulier est réputée être une déclaration de revenu produite par le particulier.",
      "hash64_en": "16441127380716212415",
      "hash64_fr": "12959647363526383920",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(a)": {
      "path": "122.7(12)(a)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299808",
      "lims_id_fr": "292291",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(a)the individual is deemed to be resident in Canada from the time of death until the end of the year and to reside at the same place in Canada as the place where the individual resided immediately before death;",
      "text_fr": "a)le particulier est réputé résider au Canada depuis le moment de son décès jusqu’à la fin de l’année et avoir le même lieu de résidence au Canada que celui qu’il avait immédiatement avant son décès;",
      "hash64_en": "16025231452661580577",
      "hash64_fr": "4286170893101245759",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(b)": {
      "path": "122.7(12)(b)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299809",
      "lims_id_fr": "292292",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(b)the individual is deemed to be the same age at the end of the year as the individual would have been if the individual were alive at the end of the year;",
      "text_fr": "b)le particulier est réputé avoir le même âge à la fin de l’année que celui qu’il aurait eu s’il avait survécu jusqu’à la fin de l’année;",
      "hash64_en": "16289760469033733181",
      "hash64_fr": "15074995516266648992",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(c)": {
      "path": "122.7(12)(c)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299810",
      "lims_id_fr": "292293",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(c)the individual is deemed to be the cohabiting spouse or common-law partner of another individual (referred to in this paragraph as the “surviving spouse”) at the end of the year if,(i)immediately before death, the individual was the cohabiting spouse or common-law partner of the surviving spouse, and(ii)the surviving spouse is not the cohabiting spouse or common-law partner of another individual at the end of the year; and",
      "text_fr": "c)le particulier est réputé être le conjoint visé d’un autre particulier (appelé « conjoint survivant » au présent alinéa) à la fin de l’année si, à la fois :(i)immédiatement avant son décès, il était le conjoint visé du conjoint survivant,(ii)le conjoint survivant n’est pas le conjoint visé d’un autre particulier à la fin de l’année;",
      "hash64_en": "17639478750117212338",
      "hash64_fr": "16141362437401188561",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(c)(i)": {
      "path": "122.7(12)(c)(i)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299811",
      "lims_id_fr": "292294",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(i)immediately before death, the individual was the cohabiting spouse or common-law partner of the surviving spouse, and",
      "text_fr": "(i)immédiatement avant son décès, il était le conjoint visé du conjoint survivant,",
      "hash64_en": "18313636468623316679",
      "hash64_fr": "8634120567673659743",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(c)(ii)": {
      "path": "122.7(12)(c)(ii)",
      "section": "122.7",
      "kind": "Subparagraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299812",
      "lims_id_fr": "292295",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(ii)the surviving spouse is not the cohabiting spouse or common-law partner of another individual at the end of the year; and",
      "text_fr": "(ii)le conjoint survivant n’est pas le conjoint visé d’un autre particulier à la fin de l’année;",
      "hash64_en": "788011446365243340",
      "hash64_fr": "8098433161306892061",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.7(12)(d)": {
      "path": "122.7(12)(d)",
      "section": "122.7",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299813",
      "lims_id_fr": "292296",
      "marginal_en": "Special rules in the event of death",
      "marginal_fr": "Règles spéciales — décès",
      "text_en": "(d)any return of income filed by a legal representative of the individual is deemed to be a return of income filed by the individual.",
      "text_fr": "d)toute déclaration de revenu produite par le représentant légal du particulier est réputée être une déclaration de revenu produite par le particulier.",
      "hash64_en": "16006240268860589645",
      "hash64_fr": "16992345950856829009",
      "inforce_en": "2019-01-01",
      "amended_en": "2019-01-01",
      "formula_terms_en": []
    },
    "122.71": {
      "path": "122.71",
      "section": "122.71",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299816",
      "lims_id_fr": "292299",
      "marginal_en": "Modification for purposes of provincial program",
      "marginal_fr": "Programme provincial",
      "text_en": "122.71The Minister of Finance may enter into an agreement with the government of a province whereby the amounts determined under subsections 122.7(2) and (3) with respect to an eligible individual resident in the province at the end of the taxation year shall, for the purpose of calculating amounts deemed to be paid on account of the tax payable of an individual under those subsections, be replaced by amounts determined in accordance with the agreement.",
      "text_fr": "122.71Le ministre des Finances peut conclure, avec le gouvernement d’une province, un accord selon lequel les sommes déterminées selon les paragraphes 122.7(2) et (3) relativement à un particulier admissible résidant dans la province à la fin d’une année d’imposition sont remplacées, en vue du calcul des sommes réputées être payées au titre de l’impôt à payer par un particulier en vertu de ces paragraphes, par des sommes déterminées conformément à l’accord.",
      "hash64_en": "2715522573595981150",
      "hash64_fr": "13626011883219384764",
      "inforce_en": "2007-12-14",
      "amended_en": "2007-12-14",
      "formula_terms_en": []
    },
    "122.72": {
      "path": "122.72",
      "section": "122.72",
      "kind": "Section",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416075",
      "lims_id_fr": "1405618",
      "marginal_en": "Advance payment",
      "marginal_fr": "Paiement anticipé",
      "text_en": "122.72(1)Subject to subsection (5), an individual in relation to a month specified for a taxation year who is an eligible individual for the preceding taxation year who files a return of income for the preceding taxation year on or before the first day of November of the taxation year is deemed to have paid during the specified month on account of their tax payable under this Part for the taxation year an amount equal to 1/6 of the total of the amounts, if any, determined for the individual for the preceding taxation year under subsections 122.7(2) and (3).(2)Subsection (3) applies in respect of an individual in relation to a particular month specified for a taxation year, and each subsequent month specified for the taxation year, if absent subsection (3)(a)the amount deemed by subsection (1) to have been paid by the individual during the particular month specified for the taxation year would be less than $33; and(b)it is reasonable to conclude that the amount deemed by subsection (1) to have been paid by the individual during each subsequent month specified for the taxation year would be less than $33.(3)If this subsection applies(a)the total of all amounts that would otherwise be deemed by subsection (1) to have been paid on account of the individual’s tax payable under this Part for the taxation year during the particular month specified for the taxation year, and during each subsequent month specified for the taxation year, is deemed to have been paid by the individual on account of their tax payable under this Part for the taxation year during the particular specified month for the taxation year; and(b)the amount deemed by subsection (1) to have been paid by the eligible individual during those subsequent months specified for the taxation year is deemed, except for the purpose of this subsection, not to have been paid to the extent that it is included in an amount deemed to have been paid by this subsection.(4)For the purposes of this section, the months specified for a taxation year are July and October of the taxation year and January of the immediately following taxation year.(5)For the purposes of subsection (1), an individual is not an eligible individual for the preceding taxation year in relation to a month specified for a taxation year if the individual(a)dies in the taxation year before the first day of July;(b)is confined to a prison or simila",
      "text_fr": "122.72(1)Sous réserve du paragraphe (5), le particulier par rapport à un mois déterminé d’une année d’imposition qui est un particulier admissible pour l’année d’imposition antérieure et qui produit une déclaration de revenu pour l’année d’imposition antérieure, au plus tard le premier jour du mois de novembre de l’année, est réputé avoir payé au cours du mois déterminé, au titre de son impôt à payer en vertu de la présente partie pour l’année, un montant égal au 1/6 du total des montants déterminés à son égard pour l’année d’imposition antérieure en vertu des paragraphes 122.7(2) et (3).(2)Le paragraphe (3) s’applique relativement à un particulier par rapport à un mois déterminé donné d’une année d’imposition et à chaque mois déterminé postérieur pour l’année si, compte non tenu du paragraphe (3), à la fois :a)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours du mois déterminé donné pour l’année serait inférieur à 33 $;b)il est raisonnable de conclure que le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours de chaque mois déterminé postérieur pour l’année serait inférieur à 33 $.(3)Si le présent paragraphe s’applique :a)le total des montants qui par ailleurs seraient réputés, par le paragraphe (1), avoir été payés, au titre de l’impôt à payer du particulier en vertu de la présente partie pour l’année d’imposition au cours du mois déterminé donné pour l’année et au cours de chaque mois déterminé postérieur pour l’année, est réputé avoir été payé par lui au titre de son impôt à payer en vertu de la présente partie pour l’année au cours du mois déterminé donné;b)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours des mois déterminés postérieurs pour l’année est réputé, sauf pour l’application du présent paragraphe, ne pas avoir été payé dans la mesure où il est inclus dans un montant réputé par le présent paragraphe avoir été payé.(4)Pour l’application du présent article, les mois déterminés d’une année d’imposition sont juillet et octobre de l’année d’imposition et janvier de l’année d’imposition suivante.(5)Pour l’application du paragraphe (1), un particulier n’est pas un particulier admissible pour l’année d’imposition antérieure par rapport à un mois déterminé d’une année d’imposition si le particulier, selon le cas :a)décède avant le",
      "hash64_en": "4628486837386992188",
      "hash64_fr": "18428657873604068749",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(1)": {
      "path": "122.72(1)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416077",
      "lims_id_fr": "1405620",
      "marginal_en": "Advance payment",
      "marginal_fr": "Paiement anticipé",
      "text_en": "(1)Subject to subsection (5), an individual in relation to a month specified for a taxation year who is an eligible individual for the preceding taxation year who files a return of income for the preceding taxation year on or before the first day of November of the taxation year is deemed to have paid during the specified month on account of their tax payable under this Part for the taxation year an amount equal to 1/6 of the total of the amounts, if any, determined for the individual for the preceding taxation year under subsections 122.7(2) and (3).",
      "text_fr": "(1)Sous réserve du paragraphe (5), le particulier par rapport à un mois déterminé d’une année d’imposition qui est un particulier admissible pour l’année d’imposition antérieure et qui produit une déclaration de revenu pour l’année d’imposition antérieure, au plus tard le premier jour du mois de novembre de l’année, est réputé avoir payé au cours du mois déterminé, au titre de son impôt à payer en vertu de la présente partie pour l’année, un montant égal au 1/6 du total des montants déterminés à son égard pour l’année d’imposition antérieure en vertu des paragraphes 122.7(2) et (3).",
      "hash64_en": "10178496705900137550",
      "hash64_fr": "14431431020047868725",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(2)": {
      "path": "122.72(2)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416078",
      "lims_id_fr": "1405621",
      "marginal_en": "Conditions of application of subsection (3)",
      "marginal_fr": "Conditions d’application du paragraphe (3)",
      "text_en": "(2)Subsection (3) applies in respect of an individual in relation to a particular month specified for a taxation year, and each subsequent month specified for the taxation year, if absent subsection (3)(a)the amount deemed by subsection (1) to have been paid by the individual during the particular month specified for the taxation year would be less than $33; and(b)it is reasonable to conclude that the amount deemed by subsection (1) to have been paid by the individual during each subsequent month specified for the taxation year would be less than $33.",
      "text_fr": "(2)Le paragraphe (3) s’applique relativement à un particulier par rapport à un mois déterminé donné d’une année d’imposition et à chaque mois déterminé postérieur pour l’année si, compte non tenu du paragraphe (3), à la fois :a)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours du mois déterminé donné pour l’année serait inférieur à 33 $;b)il est raisonnable de conclure que le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours de chaque mois déterminé postérieur pour l’année serait inférieur à 33 $.",
      "hash64_en": "6403467204186046855",
      "hash64_fr": "17968071262871933081",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(2)(a)": {
      "path": "122.72(2)(a)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416080",
      "lims_id_fr": "1405623",
      "marginal_en": "Conditions of application of subsection (3)",
      "marginal_fr": "Conditions d’application du paragraphe (3)",
      "text_en": "(a)the amount deemed by subsection (1) to have been paid by the individual during the particular month specified for the taxation year would be less than $33; and",
      "text_fr": "a)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours du mois déterminé donné pour l’année serait inférieur à 33 $;",
      "hash64_en": "3864916776581845548",
      "hash64_fr": "5012697156187190170",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(2)(b)": {
      "path": "122.72(2)(b)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416081",
      "lims_id_fr": "1405624",
      "marginal_en": "Conditions of application of subsection (3)",
      "marginal_fr": "Conditions d’application du paragraphe (3)",
      "text_en": "(b)it is reasonable to conclude that the amount deemed by subsection (1) to have been paid by the individual during each subsequent month specified for the taxation year would be less than $33.",
      "text_fr": "b)il est raisonnable de conclure que le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours de chaque mois déterminé postérieur pour l’année serait inférieur à 33 $.",
      "hash64_en": "10911485808856993699",
      "hash64_fr": "1217939541337113042",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(3)": {
      "path": "122.72(3)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416082",
      "lims_id_fr": "1405625",
      "marginal_en": "Single advance payment",
      "marginal_fr": "Paiement anticipé unique",
      "text_en": "(3)If this subsection applies(a)the total of all amounts that would otherwise be deemed by subsection (1) to have been paid on account of the individual’s tax payable under this Part for the taxation year during the particular month specified for the taxation year, and during each subsequent month specified for the taxation year, is deemed to have been paid by the individual on account of their tax payable under this Part for the taxation year during the particular specified month for the taxation year; and(b)the amount deemed by subsection (1) to have been paid by the eligible individual during those subsequent months specified for the taxation year is deemed, except for the purpose of this subsection, not to have been paid to the extent that it is included in an amount deemed to have been paid by this subsection.",
      "text_fr": "(3)Si le présent paragraphe s’applique :a)le total des montants qui par ailleurs seraient réputés, par le paragraphe (1), avoir été payés, au titre de l’impôt à payer du particulier en vertu de la présente partie pour l’année d’imposition au cours du mois déterminé donné pour l’année et au cours de chaque mois déterminé postérieur pour l’année, est réputé avoir été payé par lui au titre de son impôt à payer en vertu de la présente partie pour l’année au cours du mois déterminé donné;b)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours des mois déterminés postérieurs pour l’année est réputé, sauf pour l’application du présent paragraphe, ne pas avoir été payé dans la mesure où il est inclus dans un montant réputé par le présent paragraphe avoir été payé.",
      "hash64_en": "8605222093304306375",
      "hash64_fr": "7091871432180250952",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(3)(a)": {
      "path": "122.72(3)(a)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416084",
      "lims_id_fr": "1405627",
      "marginal_en": "Single advance payment",
      "marginal_fr": "Paiement anticipé unique",
      "text_en": "(a)the total of all amounts that would otherwise be deemed by subsection (1) to have been paid on account of the individual’s tax payable under this Part for the taxation year during the particular month specified for the taxation year, and during each subsequent month specified for the taxation year, is deemed to have been paid by the individual on account of their tax payable under this Part for the taxation year during the particular specified month for the taxation year; and",
      "text_fr": "a)le total des montants qui par ailleurs seraient réputés, par le paragraphe (1), avoir été payés, au titre de l’impôt à payer du particulier en vertu de la présente partie pour l’année d’imposition au cours du mois déterminé donné pour l’année et au cours de chaque mois déterminé postérieur pour l’année, est réputé avoir été payé par lui au titre de son impôt à payer en vertu de la présente partie pour l’année au cours du mois déterminé donné;",
      "hash64_en": "15317237929343050044",
      "hash64_fr": "1555910781787326892",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(3)(b)": {
      "path": "122.72(3)(b)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416085",
      "lims_id_fr": "1405628",
      "marginal_en": "Single advance payment",
      "marginal_fr": "Paiement anticipé unique",
      "text_en": "(b)the amount deemed by subsection (1) to have been paid by the eligible individual during those subsequent months specified for the taxation year is deemed, except for the purpose of this subsection, not to have been paid to the extent that it is included in an amount deemed to have been paid by this subsection.",
      "text_fr": "b)le montant qui est réputé, par le paragraphe (1), avoir été payé par le particulier au cours des mois déterminés postérieurs pour l’année est réputé, sauf pour l’application du présent paragraphe, ne pas avoir été payé dans la mesure où il est inclus dans un montant réputé par le présent paragraphe avoir été payé.",
      "hash64_en": "1789453395006464670",
      "hash64_fr": "4299240545759781179",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(4)": {
      "path": "122.72(4)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416086",
      "lims_id_fr": "1405629",
      "marginal_en": "Months specified",
      "marginal_fr": "Mois déterminés",
      "text_en": "(4)For the purposes of this section, the months specified for a taxation year are July and October of the taxation year and January of the immediately following taxation year.",
      "text_fr": "(4)Pour l’application du présent article, les mois déterminés d’une année d’imposition sont juillet et octobre de l’année d’imposition et janvier de l’année d’imposition suivante.",
      "hash64_en": "9530442454745829635",
      "hash64_fr": "9780227482921882598",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(5)": {
      "path": "122.72(5)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416088",
      "lims_id_fr": "1405631",
      "marginal_en": "No advance payment",
      "marginal_fr": "Aucun paiement anticipé",
      "text_en": "(5)For the purposes of subsection (1), an individual is not an eligible individual for the preceding taxation year in relation to a month specified for a taxation year if the individual(a)dies in the taxation year before the first day of July;(b)is confined to a prison or similar institution for a period in the taxation year of at least 90 days that begins on or before the first day of the specified month; or(c)ceases to be resident in Canada on a day in the taxation year that is on or before the first day of the specified month.",
      "text_fr": "(5)Pour l’application du paragraphe (1), un particulier n’est pas un particulier admissible pour l’année d’imposition antérieure par rapport à un mois déterminé d’une année d’imposition si le particulier, selon le cas :a)décède avant le premier jour du mois de juillet de l’année d’imposition;b)est détenu dans une prison ou dans un établissement semblable pendant une période au cours de l’année d’imposition d’au moins quatre-vingt-dix jours commençant au plus tard le premier jour du mois déterminé;c)cesse de résider au Canada un jour de l’année d’imposition qui tombe au plus tard le premier jour du mois déterminé.",
      "hash64_en": "3355587009763938406",
      "hash64_fr": "14242580435324056100",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(5)(a)": {
      "path": "122.72(5)(a)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416090",
      "lims_id_fr": "1405633",
      "marginal_en": "No advance payment",
      "marginal_fr": "Aucun paiement anticipé",
      "text_en": "(a)dies in the taxation year before the first day of July;",
      "text_fr": "a)décède avant le premier jour du mois de juillet de l’année d’imposition;",
      "hash64_en": "7160973179018100129",
      "hash64_fr": "13013076849342495425",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(5)(b)": {
      "path": "122.72(5)(b)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416091",
      "lims_id_fr": "1405634",
      "marginal_en": "No advance payment",
      "marginal_fr": "Aucun paiement anticipé",
      "text_en": "(b)is confined to a prison or similar institution for a period in the taxation year of at least 90 days that begins on or before the first day of the specified month; or",
      "text_fr": "b)est détenu dans une prison ou dans un établissement semblable pendant une période au cours de l’année d’imposition d’au moins quatre-vingt-dix jours commençant au plus tard le premier jour du mois déterminé;",
      "hash64_en": "346465997618526891",
      "hash64_fr": "11742421879705196529",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(5)(c)": {
      "path": "122.72(5)(c)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416092",
      "lims_id_fr": "1405635",
      "marginal_en": "No advance payment",
      "marginal_fr": "Aucun paiement anticipé",
      "text_en": "(c)ceases to be resident in Canada on a day in the taxation year that is on or before the first day of the specified month.",
      "text_fr": "c)cesse de résider au Canada un jour de l’année d’imposition qui tombe au plus tard le premier jour du mois déterminé.",
      "hash64_en": "18166343877359399000",
      "hash64_fr": "2595981346796546514",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(6)": {
      "path": "122.72(6)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416093",
      "lims_id_fr": "1405636",
      "marginal_en": "Notification to Minister",
      "marginal_fr": "Avis au ministre",
      "text_en": "(6)If, in the absence of subsection (5), an individual or their cohabiting spouse or common-law partner at the end of the preceding taxation year would be deemed in a taxation year to have paid an amount on account of tax payable for the taxation year under this section, the individual (or, in the case of a deceased individual, their legal representative) shall notify the Minister of the occurrence of any of the following events before the end of the month following the month in which the event occurs:(a)the individual dies in the taxation year;(b)the individual ceases to be resident in Canada in the taxation year; or(c)the individual is confined to a prison or similar institution for a period of at least 90 days in the taxation year.",
      "text_fr": "(6)Si, en l’absence du paragraphe (5), un particulier ou son conjoint visé à la fin de l’année d’imposition précédente est réputé, au cours d’une année d’imposition, avoir payé un montant au titre de son impôt à payer pour l’année en vertu du présent article, le particulier (ou, dans le cas d’un particulier décédé, son représentant légal) est tenu d’aviser le ministre des événements ci-après avant la fin du mois suivant celui où l’événement se produit :a)le particulier décède au cours de l’année d’imposition;b)le particulier cesse de résider au Canada au cours de l’année d’imposition;c)le particulier est détenu dans une prison ou dans un établissement semblable pour une période d’au moins quatre-vingt-dix jours au cours de l’année d’imposition.",
      "hash64_en": "13650291082542230301",
      "hash64_fr": "16347508471594390678",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(6)(a)": {
      "path": "122.72(6)(a)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416095",
      "lims_id_fr": "1405638",
      "marginal_en": "Notification to Minister",
      "marginal_fr": "Avis au ministre",
      "text_en": "(a)the individual dies in the taxation year;",
      "text_fr": "a)le particulier décède au cours de l’année d’imposition;",
      "hash64_en": "9839731861881784261",
      "hash64_fr": "2023194348734403942",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(6)(b)": {
      "path": "122.72(6)(b)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416096",
      "lims_id_fr": "1405639",
      "marginal_en": "Notification to Minister",
      "marginal_fr": "Avis au ministre",
      "text_en": "(b)the individual ceases to be resident in Canada in the taxation year; or",
      "text_fr": "b)le particulier cesse de résider au Canada au cours de l’année d’imposition;",
      "hash64_en": "9442625634545015408",
      "hash64_fr": "13053658634700053511",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(6)(c)": {
      "path": "122.72(6)(c)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416097",
      "lims_id_fr": "1405640",
      "marginal_en": "Notification to Minister",
      "marginal_fr": "Avis au ministre",
      "text_en": "(c)the individual is confined to a prison or similar institution for a period of at least 90 days in the taxation year.",
      "text_fr": "c)le particulier est détenu dans une prison ou dans un établissement semblable pour une période d’au moins quatre-vingt-dix jours au cours de l’année d’imposition.",
      "hash64_en": "18147662795592107185",
      "hash64_fr": "14762631638308313465",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(7)": {
      "path": "122.72(7)",
      "section": "122.72",
      "kind": "Subsection",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416098",
      "lims_id_fr": "1405641",
      "marginal_en": "Advance payment – no eligible spouse",
      "marginal_fr": "Paiement anticipé – aucun conjoint admissible",
      "text_en": "(7)Subsection (1) is to be applied to a particular individual in relation to a month specified for a taxation year as if section 122.7 applied to the particular individual for the preceding taxation year on the basis that the particular individual had no eligible spouse for the preceding taxation year, if(a)another individual was, for the purposes of section 122.7, the eligible spouse of the particular individual for the preceding taxation year; and(b)the other individual is not, for the purposes of subsection (1), an eligible individual for the preceding taxation year in relation to the month specified for the taxation year because of subsection (5).",
      "text_fr": "(7)Le paragraphe (1) s’applique à un particulier donné par rapport à un mois déterminé pour une année d’imposition comme si l’article 122.7 s’appliquait à ce particulier pour l’année d’imposition antérieure et comme si le particulier n’avait pas de conjoint admissible pour l’année d’imposition antérieure, si, à la fois :a)un autre particulier était, pour l’application de l’article 122.7, le conjoint admissible du particulier donné pour l’année d’imposition antérieure;b)l’autre particulier n’est pas, pour l’application du paragraphe (1), un particulier admissible pour l’année d’imposition antérieure par rapport au mois déterminé pour l’année d’imposition en application du paragraphe (5).",
      "hash64_en": "12361523224123011900",
      "hash64_fr": "14601878973556309683",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(7)(a)": {
      "path": "122.72(7)(a)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416100",
      "lims_id_fr": "1405643",
      "marginal_en": "Advance payment – no eligible spouse",
      "marginal_fr": "Paiement anticipé – aucun conjoint admissible",
      "text_en": "(a)another individual was, for the purposes of section 122.7, the eligible spouse of the particular individual for the preceding taxation year; and",
      "text_fr": "a)un autre particulier était, pour l’application de l’article 122.7, le conjoint admissible du particulier donné pour l’année d’imposition antérieure;",
      "hash64_en": "16735641056241225861",
      "hash64_fr": "719961619395310757",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "122.72(7)(b)": {
      "path": "122.72(7)(b)",
      "section": "122.72",
      "kind": "Paragraph",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416101",
      "lims_id_fr": "1405644",
      "marginal_en": "Advance payment – no eligible spouse",
      "marginal_fr": "Paiement anticipé – aucun conjoint admissible",
      "text_en": "(b)the other individual is not, for the purposes of subsection (1), an eligible individual for the preceding taxation year in relation to the month specified for the taxation year because of subsection (5).",
      "text_fr": "b)l’autre particulier n’est pas, pour l’application du paragraphe (1), un particulier admissible pour l’année d’imposition antérieure par rapport au mois déterminé pour l’année d’imposition en application du paragraphe (5).",
      "hash64_en": "14435425560402388892",
      "hash64_fr": "14766570963535227661",
      "inforce_en": "2023-06-22",
      "amended_en": "2023-06-22",
      "formula_terms_en": []
    },
    "248": {
      "path": "248",
      "section": "248",
      "kind": "Section",
      "part": "PART XVII — Interpretation",
      "division": "",
      "subdivision": "",
      "lims_id_en": "317485",
      "lims_id_fr": "309355",
      "marginal_en": "Definitions",
      "marginal_fr": "Définitions",
      "text_en": "248(1)In this Act,absorbed capacity has the same meaning as in subsection 18.2(1); (capacité absorbée)active business, in relation to any business carried on by a taxpayer resident in Canada, means any business carried on by the taxpayer other than a specified investment business or a personal services business; (entreprise exploitée activement)additional voluntary contribution to a registered pension plan means a contribution that is made by a member to the plan, that is used to provide benefits under a money purchase provision (within the meaning assigned by subsection 147.1(1)) of the plan and that is not required as a general condition of membership in the plan; (cotisation facultative)adjusted cost base has the meaning assigned by section 54; (prix de base rajusté)adjustment time[Repealed, 2016, c. 12, s. 63]advanced life deferred annuity has the meaning assigned by subsection 146.5(1); (rente viagère différée à un âge avancé)aggregate investment income has the meaning assigned by subsection 129(4); (revenu de placement total)allowable business investment loss has the meaning assigned by section 38; (perte déductible au titre d’un placement d’entreprise)allowable capital loss has the meaning assigned by section 38; (perte en capital déductible)alter ego trust means a trust to which paragraph 104(4)(a) would apply if that paragraph were read without reference to subparagraph 104(4)(a)(iii) and clauses 104(4)(a)(iv)(B) and (C); (fiducie en faveur de soi-même)amateur athlete trust has the meaning assigned by subsection 143.1(1.2); (fiducie au profit d’un athlète amateur)amortized cost of a loan or lending asset at any time to a taxpayer means the amount, if any, by which the total of(a)in the case of a loan made by the taxpayer, the total of all amounts advanced in respect of the loan at or before that time,(b)in the case of a loan or lending asset acquired by the taxpayer, the cost of the loan or lending asset to the taxpayer,(c)in the case of a loan or lending asset acquired by the taxpayer, the part of the amount, if any, by which(i)the principal amount of the loan or lending asset at the time it was so acquiredexceeds(ii)the cost to the taxpayer of the loan or lending assetthat was included in computing the taxpayer’s income for any taxation year ending at or before that time,(c.1)the total of all amounts each of which is an amount in respect of the lo",
      "text_fr": "248(1)Les définitions qui suivent s’appliquent à la présente loi.abri fiscal S’entend au sens du paragraphe 237.1(1). (tax shelter)accord de séparation Est comprise parmi les accords de séparation la convention en vertu de laquelle une personne s’engage à effectuer des versements périodiques après la dissolution de son mariage ou union de fait, en vue de subvenir aux besoins de son ex-époux ou ancien conjoint de fait, d’enfants issus du mariage ou union de fait, ou, à la fois, de son ex-conjoint et d’enfants issus du mariage ou union de fait, que la convention ait été conclue avant ou après la dissolution de ce mariage ou union de fait. (separation agreement)accord international désignéa)La Convention concernant l’assistance administrative mutuelle en matière fiscale, conclue à Strasbourg le 25 janvier 1988 et modifiée par tout protocole ou autre instrument international, tel que ratifié par le Canada;b)tout accord général d’échange de renseignements fiscaux qui a été conclu par le Canada, et qui est en vigueur, à l’égard d’un autre pays ou territoire. (listed international agreement)actifs du failli S’entend au sens de la Loi sur la faillite et l’insolvabilité. (estate of the bankrupt)action Sauf indication contraire du contexte, action ou fraction d’action du capital-actions d’une société. Il est entendu que l’action comprend la part du capital social d’une société coopérative, au sens du paragraphe 136(2), la part du capital social d’une coopérative agricole, au sens du paragraphe 135.1(1), et la part du capital social d’une caisse de crédit. (share)action accréditive S’entend au sens du paragraphe 66(15). (flow-through share)action admissible S’entend au sens du paragraphe 192(6). (qualifying share)action de mécanisme de transfert de dividendes ou AMTD S’entend, à l’égard d’une personne ou d’une société de personnes, de chacune des actions suivantes :a)l’action dont la personne ou la société de personnes est propriétaire;b)l’action relativement à laquelle la personne ou la société de personnes est réputée avoir reçu un dividende en vertu du paragraphe 260(5.1) et obtenu la totalité ou la presque totalité des possibilités de subir des pertes et de réaliser des gains ou des bénéfices dans le cadre d’un accord ou d’un arrangement;c)l’action qui est détenue par une fiducie dont la personne ou la société de personnes est bénéficiaire et relativement à laquell",
      "hash64_en": "15266263354692608997",
      "hash64_fr": "15715674485222452260",
      "inforce_en": "2018-06-21",
      "amended_en": "2026-03-26",
      "formula_terms_en": [
        "A",
        "B"
      ]
    },
    "257": {
      "path": "257",
      "section": "257",
      "kind": "Section",
      "part": "PART XVII — Interpretation",
      "division": "",
      "subdivision": "",
      "lims_id_en": "319519",
      "lims_id_fr": "311262",
      "marginal_en": "Negative amounts",
      "marginal_fr": "Résultats négatifs",
      "text_en": "257Except as specifically otherwise provided, where an amount or a number is required under this Act to be determined or calculated by or in accordance with an algebraic formula, if the amount or number when so determined or calculated would, but for this section, be a negative amount or number, it shall be deemed to be nil.",
      "text_fr": "257Sauf disposition contraire, tout montant ou nombre dont la présente loi prévoit le calcul selon une formule algébrique et qui, une fois calculé, est négatif doit être considéré comme égal à zéro.",
      "hash64_en": "1537793202899094819",
      "hash64_fr": "13014632121363095109",
      "inforce_en": "2004-08-31",
      "amended_en": "2004-08-31",
      "formula_terms_en": []
    }
  },
  "contextPackets": {
    "3": {
      "section": "3",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "Basic Rules",
      "lims_id_en": "279749",
      "lims_id_fr": "272962",
      "sha256_en": "1325e4ff2c8b82e2c7a5d8fbb503547703c0f9a408669cc6dfa08e0329909a6c",
      "sha256_fr": "04234eb4451138f1be8221523cbe03bd8cce9836b6efe94bf273e5303c94b0a9",
      "subclause_count": 11,
      "active_scoped_definitions": [
        {
          "term_en": "allowable business investment loss",
          "term_fr": "perte déductible au titre d’un placement d’entreprise",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317493",
          "shadowed_definitions": []
        },
        {
          "term_en": "allowable capital loss",
          "term_fr": "perte en capital déductible",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317494",
          "shadowed_definitions": []
        },
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "business",
          "term_fr": "commerce",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317570",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital gain",
          "term_fr": "gain en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317606",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital loss",
          "term_fr": "perte en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317608",
          "shadowed_definitions": []
        },
        {
          "term_en": "disposition",
          "term_fr": "disposition",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317681",
          "shadowed_definitions": []
        },
        {
          "term_en": "employment",
          "term_fr": "emploi",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317791",
          "shadowed_definitions": []
        },
        {
          "term_en": "listed personal property",
          "term_fr": "biens meubles déterminés",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317942",
          "shadowed_definitions": []
        },
        {
          "term_en": "office",
          "term_fr": "charge",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317985",
          "shadowed_definitions": []
        },
        {
          "term_en": "person",
          "term_fr": "personne",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317995",
          "shadowed_definitions": []
        },
        {
          "term_en": "property",
          "term_fr": "biens",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318026",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable capital gain",
          "term_fr": "gain en capital imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318320",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable net gain",
          "term_fr": "gain net imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318324",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxpayer",
          "term_fr": "contribuables",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318395",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "31",
          "source_section": "31",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "source of income for the taxpayer, then for the purposes of sections 3 and 111 the taxpayer’s loss, if any, for the year from all farming businesses carried on by the taxpayer is deemed to be the total of(a)the lesser of(i)the amount by w",
          "matched_phrase": "for the purposes of sections 3 and 111 the taxpayer’s loss"
        },
        {
          "source_clause": "31(1)",
          "source_section": "31",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "source of income for the taxpayer, then for the purposes of sections 3 and 111 the taxpayer’s loss, if any, for the year from all farming businesses carried on by the taxpayer is deemed to be the total of(a)the lesser of(i)the amount by w",
          "matched_phrase": "for the purposes of sections 3 and 111 the taxpayer’s loss"
        },
        {
          "source_clause": "55",
          "source_section": "55",
          "target_section": "3",
          "modifier_kind": "deeming",
          "excerpt": "hout which it was a private corporation is deemed to be its income for the period otherwise determined on the assumption that(i)no amounts were deductible by the corporation under section 3",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "55(5)",
          "source_section": "55",
          "target_section": "3",
          "modifier_kind": "deeming",
          "excerpt": "hout which it was a private corporation is deemed to be its income for the period otherwise determined on the assumption that(i)no amounts were deductible by the corporation under section 3",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "66",
          "source_section": "66",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "umber of days in the year is of 365.(14)For the purposes of section 3, any amount deductible under the Income Tax Application Rules in respect of this subsection shall be deemed to be deductible under this Sub",
          "matched_phrase": "For the purposes of section 3"
        },
        {
          "source_clause": "66(14)",
          "source_section": "66",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(14)For the purposes of section 3, any amount deductible under the Income Tax Application Rules in respect of this subsection shall be deemed to be deductible under this Sub",
          "matched_phrase": "For the purposes of section 3"
        },
        {
          "source_clause": "67.5",
          "source_section": "67.5",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "t of an outlay made or expense incurred for the purpose of doing anything that is an offence under section 3 of the Corruption of Foreign Public Officials Act or under any of sections 119 to 121, 123 to 125, 393 and 426 of the Criminal Code, or an offence under section 465 of the Criminal",
          "matched_phrase": "for the purpose of doing anything that is an offence under section 3 of the Corruption of Foreign Public Offi"
        },
        {
          "source_clause": "67.5(1)",
          "source_section": "67.5",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "t of an outlay made or expense incurred for the purpose of doing anything that is an offence under section 3 of the Corruption of Foreign Public Officials Act or under any of sections 119 to 121, 123 to 125, 393 and 426 of the Criminal Code, or an offence under section 465 of the Criminal",
          "matched_phrase": "for the purpose of doing anything that is an offence under section 3 of the Corruption of Foreign Public Offi"
        },
        {
          "source_clause": "74.2",
          "source_section": "74.2",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "of an individual for a taxation year,(a)for the purposes of sections 3 and 111, as they apply for the purposes of sections 110.6 to 110.62, such portion of the gain or loss as may reasonably be considered to relate to",
          "matched_phrase": "for the purposes of sections 3 and 111"
        },
        {
          "source_clause": "74.2(2)",
          "source_section": "74.2",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "of an individual for a taxation year,(a)for the purposes of sections 3 and 111, as they apply for the purposes of sections 110.6 to 110.62, such portion of the gain or loss as may reasonably be considered to relate to",
          "matched_phrase": "for the purposes of sections 3 and 111"
        },
        {
          "source_clause": "80.03",
          "source_section": "80.03",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "om the disposition of another property, for the purposes of sections 3, 74.3 and 111, as they apply for the purposes of section 110.6, the other property is deemed to be a qualified farm or fishing property of",
          "matched_phrase": "for the purposes of sections 3"
        },
        {
          "source_clause": "80.03",
          "source_section": "80.03",
          "target_section": "3",
          "modifier_kind": "deeming",
          "excerpt": "in subsection 110.6(1)), the individual is deemed by subsection (2) to have a capital gain at that time from the disposition of another property, for the purposes of sections 3, 74.3 and 11",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "80.03(8)",
          "source_section": "80.03",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "om the disposition of another property, for the purposes of sections 3, 74.3 and 111, as they apply for the purposes of section 110.6, the other property is deemed to be a qualified farm or fishing property of",
          "matched_phrase": "for the purposes of sections 3"
        },
        {
          "source_clause": "80.03(8)",
          "source_section": "80.03",
          "target_section": "3",
          "modifier_kind": "deeming",
          "excerpt": "in subsection 110.6(1)), the individual is deemed by subsection (2) to have a capital gain at that time from the disposition of another property, for the purposes of sections 3, 74.3 and 11",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "104",
          "source_section": "104",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "turn of the trust’s income for the year for the purposes of subclause 53(2)(h)(i.1)(B)(II), paragraphs 107(1)(c) and 107(1)(d) and subsections 112(3.1), 112(3.2), 112(3.31) and 112(4.2).(21)For the purposes of sections 3",
          "matched_phrase": "for the purposes of subclause 53(2)(h)(i"
        },
        {
          "source_clause": "104(21)",
          "source_section": "104",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(21)For the purposes of sections 3 and 111, except as they apply for the purposes of section 110.6, and subject to paragraph 132(5.1)(b), an amount in respect of a trust’s net taxabl",
          "matched_phrase": "For the purposes of sections 3 and 111"
        },
        {
          "source_clause": "104(21.2)",
          "source_section": "104",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "21.2)(b)(ii); and(b)the beneficiary is, for the purposes of section 120.4 and for the purposes of sections 3, 74.3 and 111 as they apply for the purposes of section 110.6,(i)deemed to have disposed of the capita",
          "matched_phrase": "for the purposes of section 120"
        },
        {
          "source_clause": "110.6",
          "source_section": "110.6",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": ").(12)[Repealed, 2014, c. 39, s. 30](13)For the purposes of this section, the amount determined under paragraph 3(b) in respect of an individual for a period throughout which the individual was not resident in Ca",
          "matched_phrase": "For the purposes of this section"
        },
        {
          "source_clause": "110.6(13)",
          "source_section": "110.6",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(13)For the purposes of this section, the amount determined under paragraph 3(b) in respect of an individual for a period throughout which the individual was not resident in Ca",
          "matched_phrase": "For the purposes of this section"
        },
        {
          "source_clause": "197",
          "source_section": "197",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "if the SIFT partnership were a taxpayer for the purposes of Part I and if subsection 96(1) were read without reference to its paragraph (d), be its income for the taxation year as determined under section 3; and(b)its non-portfolio earnings for the taxation year. (gains hors por",
          "matched_phrase": "for the purposes of Part I and if subsection 96(1) were read without reference to its paragraph (d)"
        },
        {
          "source_clause": "197(1)",
          "source_section": "197",
          "target_section": "3",
          "modifier_kind": "forPurposesOf",
          "excerpt": "if the SIFT partnership were a taxpayer for the purposes of Part I and if subsection 96(1) were read without reference to its paragraph (d), be its income for the taxation year as determined under section 3; and(b)its non-portfolio earnings for the taxation year. (gains hors por",
          "matched_phrase": "for the purposes of Part I and if subsection 96(1) were read without reference to its paragraph (d)"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "12.4": {
      "section": "12.4",
      "part": "PART I — Income Tax",
      "division": "DIVISION B — Computation of Income",
      "subdivision": "SUBDIVISION B — Income or Loss from a Business or Property",
      "lims_id_en": "280791",
      "lims_id_fr": "273915",
      "sha256_en": "2c939e8a3cb4f36f45bba13aa302ac48c07bec4ac6e8818f1105051cda969a41",
      "sha256_fr": "e68e026f9f9bf7286bd2b7e40e0bc124296d0e4fdf7cf89420602fcc085eb481",
      "subclause_count": 3,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "business",
          "term_fr": "commerce",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317570",
          "shadowed_definitions": []
        },
        {
          "term_en": "inventory",
          "term_fr": "inventaire",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317913",
          "shadowed_definitions": []
        },
        {
          "term_en": "property",
          "term_fr": "biens",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318026",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxpayer",
          "term_fr": "contribuables",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318395",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "26",
          "source_section": "26",
          "target_section": "12.4",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ne 17, 1987 and ends after 1987, shall, for the purposes of paragraph 12(1)(i) and section 12.4, be deemed to have been deducted by the bank under paragraph 20(1)(p) in computing its income for the year for which it was so recorded;",
          "matched_phrase": "for the purposes of paragraph 12(1)(i) and section 12"
        },
        {
          "source_clause": "26(3)",
          "source_section": "26",
          "target_section": "12.4",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ne 17, 1987 and ends after 1987, shall, for the purposes of paragraph 12(1)(i) and section 12.4, be deemed to have been deducted by the bank under paragraph 20(1)(p) in computing its income for the year for which it was so recorded;",
          "matched_phrase": "for the purposes of paragraph 12(1)(i) and section 12"
        },
        {
          "source_clause": "87",
          "source_section": "87",
          "target_section": "12.4",
          "modifier_kind": "forPurposesOf",
          "excerpt": "preceding its first taxation year;(g.1)for the purposes of sections 12.4 and 26, subsection 97(3) and section 256.1, the new corporation is deemed to be the same corporation as, and a continuation of, each pred",
          "matched_phrase": "for the purposes of sections 12"
        },
        {
          "source_clause": "87(2)",
          "source_section": "87",
          "target_section": "12.4",
          "modifier_kind": "forPurposesOf",
          "excerpt": "preceding its first taxation year;(g.1)for the purposes of sections 12.4 and 26, subsection 97(3) and section 256.1, the new corporation is deemed to be the same corporation as, and a continuation of, each pred",
          "matched_phrase": "for the purposes of sections 12"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "111": {
      "section": "111",
      "part": "PART I — Income Tax",
      "division": "DIVISION C — Computation of Taxable Income",
      "subdivision": "Lump-sum Payments",
      "lims_id_en": "296874",
      "lims_id_fr": "289444",
      "sha256_en": "6800b9c78cf53f9f7226e78a5a41a9a77a5a3c71b39d4828e31ab0301273c480",
      "sha256_fr": "d30fe1f2e8f61123d1aac053b63c83688f485f5814fb6983b7f7090f5d658d47",
      "subclause_count": 98,
      "active_scoped_definitions": [
        {
          "term_en": "absorbed capacity",
          "term_fr": "capacité absorbée",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "1483286",
          "shadowed_definitions": []
        },
        {
          "term_en": "adjusted cost base",
          "term_fr": "prix de base rajusté",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317490",
          "shadowed_definitions": []
        },
        {
          "term_en": "allowable business investment loss",
          "term_fr": "perte déductible au titre d’un placement d’entreprise",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317493",
          "shadowed_definitions": []
        },
        {
          "term_en": "allowable capital loss",
          "term_fr": "perte en capital déductible",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317494",
          "shadowed_definitions": []
        },
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "assessment",
          "term_fr": "cotisation",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317530",
          "shadowed_definitions": []
        },
        {
          "term_en": "bank",
          "term_fr": "banque",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317563",
          "shadowed_definitions": []
        },
        {
          "term_en": "business",
          "term_fr": "commerce",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317570",
          "shadowed_definitions": []
        },
        {
          "term_en": "Canadian development expense",
          "term_fr": "frais d’aménagement au Canada",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317579",
          "shadowed_definitions": []
        },
        {
          "term_en": "Canadian exploration expense",
          "term_fr": "frais d’exploration au Canada",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317581",
          "shadowed_definitions": []
        },
        {
          "term_en": "Canadian oil and gas property expense",
          "term_fr": "frais à l’égard de biens canadiens relatifs au pétrole et au gaz",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317592",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital dividend",
          "term_fr": "dividende en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317605",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital gain",
          "term_fr": "gain en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317606",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital loss",
          "term_fr": "perte en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317608",
          "shadowed_definitions": []
        },
        {
          "term_en": "capital property",
          "term_fr": "immobilisation",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317609",
          "shadowed_definitions": []
        },
        {
          "term_en": "controlled foreign affiliate",
          "term_fr": "société étrangère affiliée contrôlée",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317618",
          "shadowed_definitions": []
        },
        {
          "term_en": "corporation",
          "term_fr": "société",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317619",
          "shadowed_definitions": []
        },
        {
          "term_en": "cumulative unused excess capacity",
          "term_fr": "capacité excédentaire cumulative inutilisée",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "1483287",
          "shadowed_definitions": []
        },
        {
          "term_en": "depreciable property",
          "term_fr": "bien amortissable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317666",
          "shadowed_definitions": []
        },
        {
          "term_en": "disposition",
          "term_fr": "disposition",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317681",
          "shadowed_definitions": []
        },
        {
          "term_en": "dividend",
          "term_fr": "dividende",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317727",
          "shadowed_definitions": []
        },
        {
          "term_en": "employee",
          "term_fr": "employé",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317766",
          "shadowed_definitions": []
        },
        {
          "term_en": "employee life and health trust",
          "term_fr": "fiducie de soins de santé au bénéfice d’employés",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317775",
          "shadowed_definitions": []
        },
        {
          "term_en": "employment",
          "term_fr": "emploi",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317791",
          "shadowed_definitions": []
        },
        {
          "term_en": "excess capacity",
          "term_fr": "capacité excédentaire",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "1483288",
          "shadowed_definitions": []
        },
        {
          "term_en": "exchange rate",
          "term_fr": "taux de change",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297009",
          "shadowed_definitions": []
        },
        {
          "term_en": "farm loss",
          "term_fr": "perte agricole",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297010",
          "shadowed_definitions": [
            "248(1)"
          ]
        },
        {
          "term_en": "farming",
          "term_fr": "agriculture",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317796",
          "shadowed_definitions": []
        },
        {
          "term_en": "fiscal period",
          "term_fr": "",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317800",
          "shadowed_definitions": []
        },
        {
          "term_en": "fishing",
          "term_fr": "pêche",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317801",
          "shadowed_definitions": []
        },
        {
          "term_en": "foreign affiliate",
          "term_fr": "société étrangère affiliée",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317804",
          "shadowed_definitions": []
        },
        {
          "term_en": "foreign currency",
          "term_fr": "monnaie étrangère",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317805",
          "shadowed_definitions": []
        },
        {
          "term_en": "foreign currency debt",
          "term_fr": "dette en monnaie étrangère",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297020",
          "shadowed_definitions": [
            "248(1)"
          ]
        },
        {
          "term_en": "foreign resource pool expenses",
          "term_fr": "frais globaux relatifs à des ressources à l’étranger",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317809",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "interest and financing expenses",
          "term_fr": "dépenses d’intérêts et de financement",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "1483289",
          "shadowed_definitions": []
        },
        {
          "term_en": "investment tax credit",
          "term_fr": "crédit d’impôt à l’investissement",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317917",
          "shadowed_definitions": []
        },
        {
          "term_en": "limited partnership loss",
          "term_fr": "perte comme commanditaire",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317937",
          "shadowed_definitions": []
        },
        {
          "term_en": "Minister",
          "term_fr": "ministre",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317958",
          "shadowed_definitions": []
        },
        {
          "term_en": "net capital loss",
          "term_fr": "perte en capital nette",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297021",
          "shadowed_definitions": [
            "248(1)"
          ]
        },
        {
          "term_en": "non-capital loss",
          "term_fr": "perte autre qu’une perte en capital",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297031",
          "shadowed_definitions": [
            "248(1)"
          ]
        },
        {
          "term_en": "non-resident",
          "term_fr": "non-résident",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317982",
          "shadowed_definitions": []
        },
        {
          "term_en": "office",
          "term_fr": "charge",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317985",
          "shadowed_definitions": []
        },
        {
          "term_en": "person",
          "term_fr": "personne",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317995",
          "shadowed_definitions": []
        },
        {
          "term_en": "pre-1986 capital loss balance",
          "term_fr": "solde des pertes en capital subies avant 1986",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "297048",
          "shadowed_definitions": []
        },
        {
          "term_en": "prescribed",
          "term_fr": "prescrit",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318011",
          "shadowed_definitions": []
        },
        {
          "term_en": "property",
          "term_fr": "biens",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318026",
          "shadowed_definitions": []
        },
        {
          "term_en": "regulation",
          "term_fr": "réglementaire",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318063",
          "shadowed_definitions": []
        },
        {
          "term_en": "restricted farm loss",
          "term_fr": "perte agricole restreinte",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318071",
          "shadowed_definitions": []
        },
        {
          "term_en": "restricted interest and financing expense",
          "term_fr": "dépense d’intérêts et de financement restreinte",
          "winning_scope": "Section",
          "defined_at": "111(8)",
          "lims_id": "1480060",
          "shadowed_definitions": [
            "248(1)"
          ]
        },
        {
          "term_en": "share",
          "term_fr": "action",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318143",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable Canadian property",
          "term_fr": "bien canadien imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318296",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable capital gain",
          "term_fr": "gain en capital imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318320",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable income",
          "term_fr": "revenu imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318322",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxpayer",
          "term_fr": "contribuables",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318395",
          "shadowed_definitions": []
        },
        {
          "term_en": "transferred capacity",
          "term_fr": "capacité transférée",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "1483292",
          "shadowed_definitions": []
        },
        {
          "term_en": "treaty-protected business",
          "term_fr": "entreprise protégée par traité",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318491",
          "shadowed_definitions": []
        },
        {
          "term_en": "treaty-protected property",
          "term_fr": "bien protégé par traité",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318492",
          "shadowed_definitions": []
        },
        {
          "term_en": "trust",
          "term_fr": "fiducie",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318493",
          "shadowed_definitions": []
        },
        {
          "term_en": "undepreciated capital cost",
          "term_fr": "fraction non amortie du coût en capital",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318497",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "13",
          "source_section": "13",
          "target_section": "111",
          "modifier_kind": "deeming",
          "excerpt": "itself at arm’s length;(f)if a taxpayer is deemed under paragraph 111(4)(e) to have disposed of and reacquired depreciable property (other than a timber resource property), the capital cost",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "13(7)",
          "source_section": "13",
          "target_section": "111",
          "modifier_kind": "deeming",
          "excerpt": "itself at arm’s length;(f)if a taxpayer is deemed under paragraph 111(4)(e) to have disposed of and reacquired depreciable property (other than a timber resource property), the capital cost",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "53",
          "source_section": "53",
          "target_section": "111",
          "modifier_kind": "subjectTo",
          "excerpt": "erty is property of a taxpayer that was subject to a loss restriction event at or before that time, any amount required by paragraph 111(4)(c) to be deducted in computing the adjusted cost base of the property;(c)where the property is an",
          "matched_phrase": "subject to a loss restriction event at or before that time"
        },
        {
          "source_clause": "53(2)",
          "source_section": "53",
          "target_section": "111",
          "modifier_kind": "subjectTo",
          "excerpt": "erty is property of a taxpayer that was subject to a loss restriction event at or before that time, any amount required by paragraph 111(4)(c) to be deducted in computing the adjusted cost base of the property;(c)where the property is an",
          "matched_phrase": "subject to a loss restriction event at or before that time"
        },
        {
          "source_clause": "66.8",
          "source_section": "66.8",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "partnership in the fiscal period; and(c)for the purposes of subparagraph 53(2)(c)(ii), sections 66 to 66.7, subsection 96(2.1) and section 111, the taxpayer’s share of each class of expenses described in subparagraph 66.8(1)(",
          "matched_phrase": "for the purposes of subparagraph 53(2)(c)(ii)"
        },
        {
          "source_clause": "66.8(1)",
          "source_section": "66.8",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "partnership in the fiscal period; and(c)for the purposes of subparagraph 53(2)(c)(ii), sections 66 to 66.7, subsection 96(2.1) and section 111, the taxpayer’s share of each class of expenses described in subparagraph 66.8(1)(",
          "matched_phrase": "for the purposes of subparagraph 53(2)(c)(ii)"
        },
        {
          "source_clause": "87",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "on of, each predecessor corporation;(uu)for the purposes of paragraph 12(1)(x.1), the description of D.1 in the definition non-capital loss in subsection 111(8), and subsections 111(10) and 111(11), the new corporatio",
          "matched_phrase": "for the purposes of paragraph 12(1)(x"
        },
        {
          "source_clause": "87",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "deeming",
          "excerpt": "owned corporations, the new corporation is deemed to be the same corporation as, and a continuation of, the particular corporation for the purposes of applying sections 111 and 126, subsect",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "87(2)",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "on of, each predecessor corporation;(uu)for the purposes of paragraph 12(1)(x.1), the description of D.1 in the definition non-capital loss in subsection 111(8), and subsections 111(10) and 111(11), the new corporatio",
          "matched_phrase": "for the purposes of paragraph 12(1)(x"
        },
        {
          "source_clause": "87(2.11)",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "inuation of, the particular corporation for the purposes of applying sections 111 and 126, subsections 127(5) to 127(26) and 181.1(4) to 181.1(7), Part IV and subsections 190.1(3) to 190.1(6) in respect of the particular corporat",
          "matched_phrase": "for the purposes of applying sections 111 and 126"
        },
        {
          "source_clause": "87(2.11)",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "deeming",
          "excerpt": "owned corporations, the new corporation is deemed to be the same corporation as, and a continuation of, the particular corporation for the purposes of applying sections 111 and 126, subsect",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "87(2.12)",
          "source_section": "87",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "algamation of two or more corporations, for the purpose of determining the amount for paragraph (h) in the description of B in the definition adjusted taxable income in subsection 18.2(1) in respect of an amount deducted by the new corporation under paragraph 111(1)(a) in computing its ta",
          "matched_phrase": "for the purpose of determining the amount for paragraph (h) in the description of B in the definition adjuste"
        },
        {
          "source_clause": "88",
          "source_section": "88",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "sufficient income for that year,shall, for the purposes of this subsection, paragraphs 111(1)(a), (a.1), (c), (d) and (e), subsection 111(3) and Part IV,(c)in the case of such portion of any non-capital loss, restr",
          "matched_phrase": "for the purposes of this subsection"
        },
        {
          "source_clause": "88(1.1)",
          "source_section": "88",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "sufficient income for that year,shall, for the purposes of this subsection, paragraphs 111(1)(a), (a.1), (c), (d) and (e), subsection 111(3) and Part IV,(c)in the case of such portion of any non-capital loss, restr",
          "matched_phrase": "for the purposes of this subsection"
        },
        {
          "source_clause": "88(1.2)",
          "source_section": "88",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "able capital gains for that year,shall, for the purposes of this subsection, paragraph 111(1)(b) and subsection 111(3), be deemed to be a net capital loss of the parent for its taxation year in which the particular",
          "matched_phrase": "for the purposes of this subsection"
        },
        {
          "source_clause": "88(1.3)",
          "source_section": "88",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(1.3)For the purpose of paragraphs 88(1)(e.3), 88(1)(e.6) and 88(1)(e.7), subsections 88(1.1) and 88(1.2), section 110.1, subsections 111(1) and 111(3) and Part IV, where a parent co",
          "matched_phrase": "For the purpose of paragraphs 88(1)(e"
        },
        {
          "source_clause": "96",
          "source_section": "96",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "yer that end after February 26, 2018:(a)for the purpose of applying section 111, the taxpayer’s non-capital loss, or limited partnership loss in respect of a partnership, for a preceding taxation year shall be determine",
          "matched_phrase": "for the purpose of applying section 111"
        },
        {
          "source_clause": "96(2.11)",
          "source_section": "96",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "yer that end after February 26, 2018:(a)for the purpose of applying section 111, the taxpayer’s non-capital loss, or limited partnership loss in respect of a partnership, for a preceding taxation year shall be determine",
          "matched_phrase": "for the purpose of applying section 111"
        },
        {
          "source_clause": "96(2.2)",
          "source_section": "96",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(2.2)For the purposes of this section and sections 111, 127, 127.44, 127.45, 127.47, 127.48, 127.49 and 127.491, the at-risk amount of a taxpayer, in respect of a partnership of which the taxpay",
          "matched_phrase": "For the purposes of this section and sections 111"
        },
        {
          "source_clause": "96(2.4)",
          "source_section": "96",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(2.4)For the purposes of this section and sections 111, 127, 127.44, 127.45, 127.47, 127.48, 127.49 and 127.491, a taxpayer who is a member of a partnership at a particular time is a limited par",
          "matched_phrase": "For the purposes of this section and sections 111"
        },
        {
          "source_clause": "107.3",
          "source_section": "107.3",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "be a qualifying environmental trust,(a)for the purposes of subsections 111(5.5) and 149(10), the trust is deemed to cease at that time to be exempt from tax under this Part on its taxable income;(b)each beneficiary u",
          "matched_phrase": "for the purposes of subsections 111(5"
        },
        {
          "source_clause": "107.3(3)",
          "source_section": "107.3",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "be a qualifying environmental trust,(a)for the purposes of subsections 111(5.5) and 149(10), the trust is deemed to cease at that time to be exempt from tax under this Part on its taxable income;(b)each beneficiary u",
          "matched_phrase": "for the purposes of subsections 111(5"
        },
        {
          "source_clause": "128",
          "source_section": "128",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "granted in respect of the corporation, for the purposes of section 111 any loss of the corporation for any taxation year preceding the year in which the order of discharge was granted is not deductible by the corporation in computing its taxable income for the taxation year of the corpora",
          "matched_phrase": "for the purposes of section 111 any loss of the corporation for any taxation year preceding the year in which"
        },
        {
          "source_clause": "128(1)",
          "source_section": "128",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "granted in respect of the corporation, for the purposes of section 111 any loss of the corporation for any taxation year preceding the year in which the order of discharge was granted is not deductible by the corporation in computing its taxable income for the taxation year of the corpora",
          "matched_phrase": "for the purposes of section 111 any loss of the corporation for any taxation year preceding the year in which"
        },
        {
          "source_clause": "130",
          "source_section": "130",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "any, deducted under paragraph 111(1)(b) for the purpose of computing its taxable income for the year.(4)Where a corporation so elects in its return of income under this Part for a taxation year, each of the corporation’s properties that is",
          "matched_phrase": "for the purpose of computing its taxable income for the year"
        },
        {
          "source_clause": "130(3)",
          "source_section": "130",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "any, deducted under paragraph 111(1)(b) for the purpose of computing its taxable income for the year.",
          "matched_phrase": "for the purpose of computing its taxable income for the year"
        },
        {
          "source_clause": "131",
          "source_section": "131",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ponsored venture capital corporation,(a)for the purposes of subparagraphs (a)(i) and (ii) of the definition non-eligible refundable dividend tax on hand in subsection 129(4), the amount deducted under paragraph 111(1)(b) from the corporation’s income for each taxation year ending after tha",
          "matched_phrase": "for the purposes of subparagraphs (a)(i) and (ii) of the definition non-eligible refundable dividend tax on ha"
        },
        {
          "source_clause": "131(11)",
          "source_section": "131",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ponsored venture capital corporation,(a)for the purposes of subparagraphs (a)(i) and (ii) of the definition non-eligible refundable dividend tax on hand in subsection 129(4), the amount deducted under paragraph 111(1)(b) from the corporation’s income for each taxation year ending after tha",
          "matched_phrase": "for the purposes of subparagraphs (a)(i) and (ii) of the definition non-eligible refundable dividend tax on ha"
        },
        {
          "source_clause": "142.7",
          "source_section": "142.7",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ction applythen in applying section 111 for the purpose of computing the taxable income earned in Canada of the entrant bank for any taxation year that begins after the date of the dissolution order or the commencement of the winding up, as the case may be,(d)subject to paragraphs (e) and",
          "matched_phrase": "for the purpose of computing the taxable income earned in Canada of the entrant bank for any taxation year th"
        },
        {
          "source_clause": "142.7(12)",
          "source_section": "142.7",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ction applythen in applying section 111 for the purpose of computing the taxable income earned in Canada of the entrant bank for any taxation year that begins after the date of the dissolution order or the commencement of the winding up, as the case may be,(d)subject to paragraphs (e) and",
          "matched_phrase": "for the purpose of computing the taxable income earned in Canada of the entrant bank for any taxation year th"
        },
        {
          "source_clause": "163",
          "source_section": "163",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "f section 111) from the person’s income for the purpose of computing the person’s taxable income for the year reported by the person in the person’s returnexceeds(ii)the total of all amounts deductible by the person (otherwise than by virtue of section 111) from the person’s income for th",
          "matched_phrase": "for the purpose of computing the person’s taxable income for the year reported by the person in the person’s"
        },
        {
          "source_clause": "163(2.1)",
          "source_section": "163",
          "target_section": "111",
          "modifier_kind": "forPurposesOf",
          "excerpt": "f section 111) from the person’s income for the purpose of computing the person’s taxable income for the year reported by the person in the person’s returnexceeds(ii)the total of all amounts deductible by the person (otherwise than by virtue of section 111) from the person’s income for th",
          "matched_phrase": "for the purpose of computing the person’s taxable income for the year reported by the person in the person’s"
        },
        {
          "source_clause": "180.01",
          "source_section": "180.01",
          "target_section": "111",
          "modifier_kind": "notwithstanding",
          "excerpt": "assessment under subsection 152(4.2);(e)notwithstanding subsection 152(4) and as the circumstances require, the Minister shall re-determine the taxpayer’s net capital loss (as defined in subsection 111(8)) for the taxation year and reassess any t",
          "matched_phrase": "notwithstanding subsection 152(4) and as the circumstances require"
        },
        {
          "source_clause": "180.01(2)",
          "source_section": "180.01",
          "target_section": "111",
          "modifier_kind": "notwithstanding",
          "excerpt": "assessment under subsection 152(4.2);(e)notwithstanding subsection 152(4) and as the circumstances require, the Minister shall re-determine the taxpayer’s net capital loss (as defined in subsection 111(8)) for the taxation year and reassess any t",
          "matched_phrase": "notwithstanding subsection 152(4) and as the circumstances require"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "117": {
      "section": "117",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297736",
      "lims_id_fr": "290279",
      "sha256_en": "b8889add20307357f95c81e1249801541d5a0183dd1011289304154e830fa01a",
      "sha256_fr": "fc801282e734f5aec9dc343438d9cf6ac7cf72be14666347f52c997e8b28a8cd",
      "subclause_count": 21,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "common-law partner",
          "term_fr": "conjoint de fait",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317612",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "person",
          "term_fr": "personne",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317995",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable income",
          "term_fr": "revenu imposable",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318322",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxable income earned in Canada",
          "term_fr": "revenu imposable gagné au Canada",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318323",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "118.1",
          "source_section": "118.1",
          "target_section": "117",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ndividual’s amount taxable for the year for the purposes of subsection 117(2) exceeds the first dollar amount for the year referred to in paragraph 117(2)(e);Eis 29%; andFis the amount, if any, by which the individual’s total gifts for the year exceeds the total of $200 and the amount dete",
          "matched_phrase": "for the purposes of subsection 117(2) exceeds the first dollar amount for the year referred to in paragraph 11"
        },
        {
          "source_clause": "118.1(3)",
          "source_section": "118.1",
          "target_section": "117",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ndividual’s amount taxable for the year for the purposes of subsection 117(2) exceeds the first dollar amount for the year referred to in paragraph 117(2)(e);Eis 29%; andFis the amount, if any, by which the individual’s total gifts for the year exceeds the total of $200 and the amount dete",
          "matched_phrase": "for the purposes of subsection 117(2) exceeds the first dollar amount for the year referred to in paragraph 11"
        },
        {
          "source_clause": "122",
          "source_section": "122",
          "target_section": "117",
          "modifier_kind": "notwithstanding",
          "excerpt": "122(1)Notwithstanding section 117, the tax payable under this Part for a taxation year by a trust (other than a graduated rate estate or qualified disability trust) is the t",
          "matched_phrase": "Notwithstanding section 117"
        },
        {
          "source_clause": "122(1)",
          "source_section": "122",
          "target_section": "117",
          "modifier_kind": "notwithstanding",
          "excerpt": "(1)Notwithstanding section 117, the tax payable under this Part for a taxation year by a trust (other than a graduated rate estate or qualified disability trust) is the t",
          "matched_phrase": "Notwithstanding section 117"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "117.1": {
      "section": "117.1",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297760",
      "lims_id_fr": "290303",
      "sha256_en": "e9dd4ba57a58fd2bbc2c5da7fd00500c8da631af321dc050138c65c73018054e",
      "sha256_fr": "f2c6419917937f1c58521ba336990503697ae2b6f076eff759c917cadac98a62",
      "subclause_count": 35,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "prescribed",
          "term_fr": "prescrit",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318011",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "118": {
      "section": "118",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A — Rules Applicable to Individuals",
      "lims_id_en": "297783",
      "lims_id_fr": "290321",
      "sha256_en": "cbcff668a73e79360c3ae00f99127b69cf2085b3e069cb2a3baf0d8f856a4779",
      "sha256_fr": "2e74444988dd2ac681e7c97c2c1e44d4d5804fbba19b1c1fee428fe5bec85834",
      "subclause_count": 85,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "annuity",
          "term_fr": "rente",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317528",
          "shadowed_definitions": []
        },
        {
          "term_en": "appropriate percentage",
          "term_fr": "taux de base pour l’année",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317529",
          "shadowed_definitions": []
        },
        {
          "term_en": "common-law partner",
          "term_fr": "conjoint de fait",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317612",
          "shadowed_definitions": []
        },
        {
          "term_en": "common-law partnership",
          "term_fr": "union de fait",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317616",
          "shadowed_definitions": []
        },
        {
          "term_en": "death benefit",
          "term_fr": "prestation consécutive au décès",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317649",
          "shadowed_definitions": []
        },
        {
          "term_en": "deferred profit sharing plan",
          "term_fr": "régime de participation différée aux bénéfices",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317665",
          "shadowed_definitions": []
        },
        {
          "term_en": "disposition",
          "term_fr": "disposition",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317681",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible pension income",
          "term_fr": "revenu de pension déterminé",
          "winning_scope": "Section",
          "defined_at": "118(7)",
          "lims_id": "297886",
          "shadowed_definitions": []
        },
        {
          "term_en": "employee",
          "term_fr": "employé",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317766",
          "shadowed_definitions": []
        },
        {
          "term_en": "employee benefit plan",
          "term_fr": "régime de prestations aux employés",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317767",
          "shadowed_definitions": []
        },
        {
          "term_en": "employee trust",
          "term_fr": "fiducie d’employés",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317776",
          "shadowed_definitions": []
        },
        {
          "term_en": "employer",
          "term_fr": "employeur",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317790",
          "shadowed_definitions": []
        },
        {
          "term_en": "employment",
          "term_fr": "emploi",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317791",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "Minister",
          "term_fr": "ministre",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317958",
          "shadowed_definitions": []
        },
        {
          "term_en": "office",
          "term_fr": "charge",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317985",
          "shadowed_definitions": []
        },
        {
          "term_en": "pension income",
          "term_fr": "revenu de pension",
          "winning_scope": "Section",
          "defined_at": "118(7)",
          "lims_id": "297889",
          "shadowed_definitions": []
        },
        {
          "term_en": "person",
          "term_fr": "personne",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317995",
          "shadowed_definitions": []
        },
        {
          "term_en": "pooled registered pension plan",
          "term_fr": "régime de pension agréé collectif",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318008",
          "shadowed_definitions": []
        },
        {
          "term_en": "profit sharing plan",
          "term_fr": "régime de participation aux bénéfices",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318025",
          "shadowed_definitions": []
        },
        {
          "term_en": "property",
          "term_fr": "biens",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318026",
          "shadowed_definitions": []
        },
        {
          "term_en": "qualified pension income",
          "term_fr": "revenu de pension admissible",
          "winning_scope": "Section",
          "defined_at": "118(7)",
          "lims_id": "297900",
          "shadowed_definitions": []
        },
        {
          "term_en": "registered pension plan",
          "term_fr": "régime de pension agréé",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318058",
          "shadowed_definitions": []
        },
        {
          "term_en": "registered retirement income fund",
          "term_fr": "fonds enregistré de revenu de retraite",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318059",
          "shadowed_definitions": []
        },
        {
          "term_en": "registered retirement savings plan",
          "term_fr": "régime enregistré d’épargne-retraite",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318060",
          "shadowed_definitions": []
        },
        {
          "term_en": "retirement compensation arrangement",
          "term_fr": "convention de retraite",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318080",
          "shadowed_definitions": []
        },
        {
          "term_en": "retirement income fund",
          "term_fr": "fonds de revenu de retraite",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318100",
          "shadowed_definitions": []
        },
        {
          "term_en": "retirement savings plan",
          "term_fr": "régime d’épargne-retraite",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318101",
          "shadowed_definitions": []
        },
        {
          "term_en": "salary deferral arrangement",
          "term_fr": "entente d’échelonnement du traitement",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318108",
          "shadowed_definitions": []
        },
        {
          "term_en": "self-contained domestic establishment",
          "term_fr": "établissement domestique autonome",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318141",
          "shadowed_definitions": []
        },
        {
          "term_en": "specified pension plan",
          "term_fr": "régime de pension déterminé",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318251",
          "shadowed_definitions": []
        },
        {
          "term_en": "taxpayer",
          "term_fr": "contribuables",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318395",
          "shadowed_definitions": []
        },
        {
          "term_en": "trust",
          "term_fr": "fiducie",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318493",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "56.1",
          "source_section": "56.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "56.1(1)For the purposes of paragraph 56(1)(b) and subsection 118(5), where an order or agreement, or any variation thereof, provides for the payment of an amount to a taxpayer or for the benefit of the taxpa",
          "matched_phrase": "For the purposes of paragraph 56(1)(b) and subsection 118(5)"
        },
        {
          "source_clause": "56.1",
          "source_section": "56.1",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": "vable by the taxpayer; and(b)when paid, is deemed to have been paid to and received by the taxpayer.(2)For the purposes of section 56, this section and subsection 118(5), the amount determi",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "56.1(1)",
          "source_section": "56.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(1)For the purposes of paragraph 56(1)(b) and subsection 118(5), where an order or agreement, or any variation thereof, provides for the payment of an amount to a taxpayer or for the benefit of the taxpa",
          "matched_phrase": "For the purposes of paragraph 56(1)(b) and subsection 118(5)"
        },
        {
          "source_clause": "56.1(2)",
          "source_section": "56.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(2)For the purposes of section 56, this section and subsection 118(5), the amount determined by the formulaA - BwhereAis the total of all amounts each of which is an amount",
          "matched_phrase": "For the purposes of section 56"
        },
        {
          "source_clause": "60.03",
          "source_section": "60.03",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "year. (montant de pension fractionné)(2)For the purpose of subsection 118(3), if a pensioner and a pension transferee have made a joint election in a taxation year,(a)the pensioner is deemed not to have received the",
          "matched_phrase": "For the purpose of subsection 118(3)"
        },
        {
          "source_clause": "60.03(2)",
          "source_section": "60.03",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(2)For the purpose of subsection 118(3), if a pensioner and a pension transferee have made a joint election in a taxation year,(a)the pensioner is deemed not to have received the",
          "matched_phrase": "For the purpose of subsection 118(3)"
        },
        {
          "source_clause": "60.1",
          "source_section": "60.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "60.1(1)For the purposes of paragraph 60(b) and subsection 118(5), where an order or agreement, or any variation thereof, provides for the payment of an amount by a taxpayer to a person or for the benefit",
          "matched_phrase": "For the purposes of paragraph 60(b) and subsection 118(5)"
        },
        {
          "source_clause": "60.1",
          "source_section": "60.1",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": "ivable by that person; and(b)when paid, is deemed to have been paid to and received by that person.(2)For the purposes of section 60, this section and subsection 118(5), the amount determin",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "60.1(1)",
          "source_section": "60.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(1)For the purposes of paragraph 60(b) and subsection 118(5), where an order or agreement, or any variation thereof, provides for the payment of an amount by a taxpayer to a person or for the benefit",
          "matched_phrase": "For the purposes of paragraph 60(b) and subsection 118(5)"
        },
        {
          "source_clause": "60.1(2)",
          "source_section": "60.1",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "(2)For the purposes of section 60, this section and subsection 118(5), the amount determined by the formulaA - BwhereAis the total of all amounts each of which is an amount",
          "matched_phrase": "For the purposes of section 60"
        },
        {
          "source_clause": "82",
          "source_section": "82",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": "the purposes of this Act, the dividend shall be deemed to have been received by the taxpayer.(3)Where the amount that would, but for this subsection, be deductible under subsection 118(1) by rea",
          "matched_phrase": "shall be deemed"
        },
        {
          "source_clause": "104",
          "source_section": "104",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "s share of the benefit shall be deemed, for the purposes of subsections 118(3) and 118(7), to be a payment described in subparagraph (a)(i) of the definition pension income in subsection 118(7) that is included in computing the b",
          "matched_phrase": "for the purposes of subsections 118(3) and 118(7)"
        },
        {
          "source_clause": "104",
          "source_section": "104",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": ",the beneficiary’s share of the benefit shall be deemed, for the purposes of subsections 118(3) and 118(7), to be a payment described in subparagraph (a)(i) of the definition pension income in su",
          "matched_phrase": "shall be deemed"
        },
        {
          "source_clause": "104(27)",
          "source_section": "104",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "s share of the benefit shall be deemed, for the purposes of subsections 118(3) and 118(7), to be a payment described in subparagraph (a)(i) of the definition pension income in subsection 118(7) that is included in computing the b",
          "matched_phrase": "for the purposes of subsections 118(3) and 118(7)"
        },
        {
          "source_clause": "104(27)",
          "source_section": "104",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": ",the beneficiary’s share of the benefit shall be deemed, for the purposes of subsections 118(3) and 118(7), to be a payment described in subparagraph (a)(i) of the definition pension income in su",
          "matched_phrase": "shall be deemed"
        },
        {
          "source_clause": "117",
          "source_section": "117",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "puted under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 and Subdivision C, the lesser of(a)the total of all amounts deemed to have been paid on account of the individual’s tax payab",
          "matched_phrase": "for the purposes of sections 118 to 118"
        },
        {
          "source_clause": "117",
          "source_section": "117",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": "year, as computed under subsection (2), is deemed to be the total of the amount otherwise computed under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 an",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "117(2.1)",
          "source_section": "117",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "puted under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 and Subdivision C, the lesser of(a)the total of all amounts deemed to have been paid on account of the individual’s tax payab",
          "matched_phrase": "for the purposes of sections 118 to 118"
        },
        {
          "source_clause": "117(2.1)",
          "source_section": "117",
          "target_section": "118",
          "modifier_kind": "deeming",
          "excerpt": "year, as computed under subsection (2), is deemed to be the total of the amount otherwise computed under that subsection and, except for the purposes of sections 118 to 118.9, 120.2, 121 an",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "118.93",
          "source_section": "118.93",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "ar in which the particular period ends, for the purpose of computing the tax payable under this Part by the taxpayer in those returns, the total of all deductions claimed in all those returns under any of subsections 118(3) and (10) and sections 118.01 to 118.7 and 118.9 s",
          "matched_phrase": "for the purpose of computing the tax payable under this Part by the taxpayer in those returns"
        },
        {
          "source_clause": "118.95",
          "source_section": "118.95",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "5Notwithstanding sections 118 to 118.9, for the purpose of computing an individual’s tax payable under this Part for a taxation year that ends in a calendar year in which the individual becomes bankrupt, the individual shall be allowed only(a)such of the deductions as the individual is en",
          "matched_phrase": "for the purpose of computing an individual’s tax payable under this Part for a taxation year that ends in a c"
        },
        {
          "source_clause": "216",
          "source_section": "216",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "e entitled to no deductions from income for the purpose of computing the non-resident person’s taxable income;(d)the non-resident person were entitled to no deductions under sections 118 to 118.9 in computing the non-resident person’s tax payable un",
          "matched_phrase": "for the purpose of computing the non-resident person’s taxable income"
        },
        {
          "source_clause": "216(1)",
          "source_section": "216",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "e entitled to no deductions from income for the purpose of computing the non-resident person’s taxable income;(d)the non-resident person were entitled to no deductions under sections 118 to 118.9 in computing the non-resident person’s tax payable un",
          "matched_phrase": "for the purpose of computing the non-resident person’s taxable income"
        },
        {
          "source_clause": "216(5)",
          "source_section": "216",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "e entitled to no deductions from income for the purpose of computing the person’s taxable income; and(d)the person were entitled to no deductions under sections 118 to 118.9 in computing the person’s tax payable under Part I for the yea",
          "matched_phrase": "for the purpose of computing the person’s taxable income"
        },
        {
          "source_clause": "217",
          "source_section": "217",
          "target_section": "118",
          "modifier_kind": "forPurposesOf",
          "excerpt": "tal of such of the deductions permitted for the purpose of computing taxable income as can reasonably be considered wholly applicable to the amounts described in subparagraphs 115(1)(a)(i) to (vi).(4)Sections 118 to 118.91 and 118.94 do not apply in computing the tax payable under Part I",
          "matched_phrase": "for the purpose of computing taxable income as can reasonably be considered wholly applicable to the amounts"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "122.7": {
      "section": "122.7",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299726",
      "lims_id_fr": "292209",
      "sha256_en": "61cd6b150301dbd43242fb79e3183c464ad2047b54a56fba07f258fe013aa905",
      "sha256_fr": "63d97ca34b24b63a77b84097f5df890940e5abeb3a4b9f47e69c058809d016bd",
      "subclause_count": 54,
      "active_scoped_definitions": [
        {
          "term_en": "adjusted net income",
          "term_fr": "revenu net rajusté",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299729",
          "shadowed_definitions": []
        },
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "bank",
          "term_fr": "banque",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317563",
          "shadowed_definitions": []
        },
        {
          "term_en": "bankrupt",
          "term_fr": "failli",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317564",
          "shadowed_definitions": []
        },
        {
          "term_en": "business",
          "term_fr": "commerce",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317570",
          "shadowed_definitions": []
        },
        {
          "term_en": "cohabiting spouse or common-law partner",
          "term_fr": "conjoint visé",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299733",
          "shadowed_definitions": []
        },
        {
          "term_en": "common-law partner",
          "term_fr": "conjoint de fait",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317612",
          "shadowed_definitions": []
        },
        {
          "term_en": "designated educational institution",
          "term_fr": "établissement d’enseignement agréé",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299734",
          "shadowed_definitions": []
        },
        {
          "term_en": "disposition",
          "term_fr": "disposition",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317681",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible dependant",
          "term_fr": "personne à charge admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299735",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible individual",
          "term_fr": "particulier admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299739",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible spouse",
          "term_fr": "conjoint admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299743",
          "shadowed_definitions": []
        },
        {
          "term_en": "employment",
          "term_fr": "emploi",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317791",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "ineligible individual",
          "term_fr": "particulier non admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299744",
          "shadowed_definitions": []
        },
        {
          "term_en": "legal representative",
          "term_fr": "représentant légal",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317920",
          "shadowed_definitions": []
        },
        {
          "term_en": "Minister",
          "term_fr": "ministre",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317958",
          "shadowed_definitions": []
        },
        {
          "term_en": "office",
          "term_fr": "charge",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317985",
          "shadowed_definitions": []
        },
        {
          "term_en": "person",
          "term_fr": "personne",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317995",
          "shadowed_definitions": []
        },
        {
          "term_en": "property",
          "term_fr": "biens",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318026",
          "shadowed_definitions": []
        },
        {
          "term_en": "return of income",
          "term_fr": "déclaration de revenu",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299748",
          "shadowed_definitions": []
        },
        {
          "term_en": "specified member",
          "term_fr": "associé déterminé",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "318244",
          "shadowed_definitions": []
        },
        {
          "term_en": "working income",
          "term_fr": "revenu de travail",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299749",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [
        {
          "source_clause": "117",
          "source_section": "117",
          "target_section": "122.7",
          "modifier_kind": "forPurposesOf",
          "excerpt": "he individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for the taxation ye",
          "matched_phrase": "for the purposes of subsection 122"
        },
        {
          "source_clause": "117(2.1)",
          "source_section": "117",
          "target_section": "122.7",
          "modifier_kind": "forPurposesOf",
          "excerpt": "he individual is an eligible individual for the purposes of subsection 122.7(2), is the total of all amounts deemed to have been paid(A)on account of the individual’s tax payable under this Part for the taxation ye",
          "matched_phrase": "for the purposes of subsection 122"
        },
        {
          "source_clause": "122.72",
          "source_section": "122.72",
          "target_section": "122.7",
          "modifier_kind": "forPurposesOf",
          "excerpt": "tion year, if(a)another individual was, for the purposes of section 122.7, the eligible spouse of the particular individual for the preceding taxation year; and(b)the other individual is not, for the purposes of",
          "matched_phrase": "for the purposes of section 122"
        },
        {
          "source_clause": "122.72(7)",
          "source_section": "122.72",
          "target_section": "122.7",
          "modifier_kind": "forPurposesOf",
          "excerpt": "tion year, if(a)another individual was, for the purposes of section 122.7, the eligible spouse of the particular individual for the preceding taxation year; and(b)the other individual is not, for the purposes of",
          "matched_phrase": "for the purposes of section 122"
        },
        {
          "source_clause": "163",
          "source_section": "163",
          "target_section": "122.7",
          "modifier_kind": "deeming",
          "excerpt": "amounts each of which is an amount that is deemed by subsection 122.7(2) or (3) to be a payment on account of the person’s tax payable under this Part and, where applicable, the other perso",
          "matched_phrase": "is deemed"
        },
        {
          "source_clause": "163(2)",
          "source_section": "163",
          "target_section": "122.7",
          "modifier_kind": "deeming",
          "excerpt": "amounts each of which is an amount that is deemed by subsection 122.7(2) or (3) to be a payment on account of the person’s tax payable under this Part and, where applicable, the other perso",
          "matched_phrase": "is deemed"
        }
      ],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "122.71": {
      "section": "122.71",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "299816",
      "lims_id_fr": "292299",
      "sha256_en": "25af7964aabe355e16ea825cf51da410472b096b7a2f1b1948aea786e686b19c",
      "sha256_fr": "bd19519d348af9bc7ceeb47695334cef2f80da70ed4a1d2d7858904abc02f3a2",
      "subclause_count": 1,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible individual",
          "term_fr": "particulier admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299739",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "Minister",
          "term_fr": "ministre",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317958",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "122.72": {
      "section": "122.72",
      "part": "PART I — Income Tax",
      "division": "DIVISION E — Computation of Tax",
      "subdivision": "SUBDIVISION A.2 — Canada Workers Benefit",
      "lims_id_en": "1416075",
      "lims_id_fr": "1405618",
      "sha256_en": "403bb0417e05da3c7a4616538634ce31c0fdadf4e0797c553a77878b5b929546",
      "sha256_fr": "ffbfbeb26360458d3319eb2255875db5b8e6755e902b8ceb5b617ee0bd0c82d1",
      "subclause_count": 20,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        },
        {
          "term_en": "cohabiting spouse or common-law partner",
          "term_fr": "conjoint visé",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299733",
          "shadowed_definitions": []
        },
        {
          "term_en": "common-law partner",
          "term_fr": "conjoint de fait",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317612",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible individual",
          "term_fr": "particulier admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299739",
          "shadowed_definitions": []
        },
        {
          "term_en": "eligible spouse",
          "term_fr": "conjoint admissible",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299743",
          "shadowed_definitions": []
        },
        {
          "term_en": "individual",
          "term_fr": "particulier",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317894",
          "shadowed_definitions": []
        },
        {
          "term_en": "legal representative",
          "term_fr": "représentant légal",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317920",
          "shadowed_definitions": []
        },
        {
          "term_en": "Minister",
          "term_fr": "ministre",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317958",
          "shadowed_definitions": []
        },
        {
          "term_en": "return of income",
          "term_fr": "déclaration de revenu",
          "winning_scope": "Subdivision",
          "defined_at": "122.7(1)",
          "lims_id": "299748",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    },
    "257": {
      "section": "257",
      "part": "PART XVII — Interpretation",
      "division": "",
      "subdivision": "",
      "lims_id_en": "319519",
      "lims_id_fr": "311262",
      "sha256_en": "155756c53ccf8d23efa93fcbd4a4637939e334e33f86c33d79cc93120acb4bc2",
      "sha256_fr": "b49d42f5bc3c5e45ec2229ff86791437dc739922b2e3e6cda9e4e20e364b9883",
      "subclause_count": 1,
      "active_scoped_definitions": [
        {
          "term_en": "amount",
          "term_fr": "montant",
          "winning_scope": "Act",
          "defined_at": "248(1)",
          "lims_id": "317518",
          "shadowed_definitions": []
        }
      ],
      "inbound_modifiers": [],
      "act_wide_rules": [
        {
          "provision": "ITA s. 257",
          "rule": "Where a formula produces a negative algebraic value, it is deemed to be zero unless expressly otherwise provided."
        },
        {
          "provision": "ITA s. 248(1)",
          "rule": "Global Act-wide definitions apply unless overridden by a narrower Part/Division/Subdivision/Section definition."
        },
        {
          "provision": "ITA s. 4(1)",
          "rule": "Income or loss from each source is computed separately as if the taxpayer had no other source."
        },
        {
          "provision": "Interpretation Act ss. 33, 35, 44",
          "rule": "Singular/plural & gender neutrality; temporal preservation on amendment."
        },
        {
          "provision": "Official Languages Act / R. v. Daoust",
          "rule": "English and French texts are equally authoritative; ambiguity resolves via the Shared Meaning Rule."
        }
      ]
    }
  },
  "historicalDiff": {
    "baseline_snapshot": "2025-02-18 (commit 05d53246)",
    "current_snapshot": "2026-11-12 (commit 37bd482b, post-Bill C-4 S.C. 2026, c. 2)",
    "tracked_clauses": [
      {
        "clause_path": "3",
        "lims_id_en": "279749",
        "hash64_2025_02_18": 1379760645474058978,
        "hash64_2026_11_12": 1379760645474058978,
        "stale_after_amendment": false,
        "last_amended_2025": "2004-08-31",
        "last_amended_2026": "2004-08-31"
      },
      {
        "clause_path": "3(c)",
        "lims_id_en": "279758",
        "hash64_2025_02_18": 16794194105973082949,
        "hash64_2026_11_12": 16794194105973082949,
        "stale_after_amendment": false,
        "last_amended_2025": "2004-08-31",
        "last_amended_2026": "2004-08-31"
      },
      {
        "clause_path": "111(8)",
        "lims_id_en": "297007",
        "hash64_2025_02_18": 17794535244213855425,
        "hash64_2026_11_12": 16750824818546770584,
        "stale_after_amendment": true,
        "last_amended_2025": "2018-01-01",
        "last_amended_2026": "2018-01-01"
      },
      {
        "clause_path": "117(2)",
        "lims_id_en": "1559095",
        "hash64_2025_02_18": 15036516839393601704,
        "hash64_2026_11_12": 3794320170784871807,
        "stale_after_amendment": true,
        "last_amended_2025": "2016-12-15",
        "last_amended_2026": "2026-03-12"
      },
      {
        "clause_path": "117.1(1)",
        "lims_id_en": "297762",
        "hash64_2025_02_18": 3967680650880757170,
        "hash64_2026_11_12": 3967680650880757170,
        "stale_after_amendment": false,
        "last_amended_2025": "2019-01-01",
        "last_amended_2026": "2019-01-01"
      },
      {
        "clause_path": "118(1)",
        "lims_id_en": "297785",
        "hash64_2025_02_18": 9058585781093787684,
        "hash64_2026_11_12": 9058585781093787684,
        "stale_after_amendment": false,
        "last_amended_2025": "2018-06-21",
        "last_amended_2026": "2018-06-21"
      },
      {
        "clause_path": "122.7(1)",
        "lims_id_en": "299728",
        "hash64_2025_02_18": 4873140152234514680,
        "hash64_2026_11_12": 4873140152234514680,
        "stale_after_amendment": false,
        "last_amended_2025": "2019-01-01",
        "last_amended_2026": "2019-01-01"
      },
      {
        "clause_path": "122.7(2)",
        "lims_id_en": "299755",
        "hash64_2025_02_18": 7083076966788073153,
        "hash64_2026_11_12": 7083076966788073153,
        "stale_after_amendment": false,
        "last_amended_2025": "2019-01-01",
        "last_amended_2026": "2019-01-01"
      },
      {
        "clause_path": "122.7(3)",
        "lims_id_en": "299765",
        "hash64_2025_02_18": 11284954773858351421,
        "hash64_2026_11_12": 11284954773858351421,
        "stale_after_amendment": false,
        "last_amended_2025": "2019-01-01",
        "last_amended_2026": "2019-01-01"
      },
      {
        "clause_path": "257",
        "lims_id_en": "319519",
        "hash64_2025_02_18": 1537793202899094819,
        "hash64_2026_11_12": 1537793202899094819,
        "stale_after_amendment": false,
        "last_amended_2025": "2004-08-31",
        "last_amended_2026": "2004-08-31"
      }
    ]
  },
  "v1FaultReauditSummary": {
    "v1_reported_total": 67,
    "verdict_breakdown": {
      "CONFIRMED_IN_OFFICIAL_JUSTICE_CANADA_LIMS_XML": 32,
      "CONFIRMED_DANGLING_REPEALED_REF_IN_LIMS_XML": 31,
      "RETRACTED_SECTION_NUMBER_MISMATCH_IN_A2AJ": 4
    },
    "all_ita_official_en_xml_paren_or_label_defects": 34
  },
  "officialXmlDefectsSample": [
    {
      "section": "3",
      "element_lims_id_en": "279749",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 4,
      "close_parens_en": 3,
      "excerpt_en": "determine the amount, if any, by which the total determined under paragraph (a) plus the amount determined under paragraph (b) exceeds the total of the deductions permitted by Subdivision E in computing the taxpayer’s income for the year (except to the extent that those deduction",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "12.4",
      "lims_id_en": "280791",
      "defect_kind": "malformed_xml_label_tag",
      "raw_xml_value_en": "(b",
      "fr_balanced": true,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "18",
      "element_lims_id_en": "281929",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 1,
      "close_parens_en": 0,
      "excerpt_en": "making a payment as consideration for an annuity the payment for which was deductible in computing the taxpayer’s income by virtue of paragraph 60(l;",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "55",
      "element_lims_id_en": "285816",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 5,
      "close_parens_en": 3,
      "excerpt_en": "the property or any other property (other than property received by the transferee corporation on the (distribution) acquired by any person or partnership in substitution therefor was acquired (otherwise than on a permitted acquisition, permitted exchange or permitted redemption ",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "55",
      "element_lims_id_en": "285816",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 2,
      "close_parens_en": 1,
      "excerpt_en": "control of a distributing corporation that made a distribution as part of the series or of a transferee corporation in relation to the distributing corporation was acquired (otherwise than as a result of a permitted acquisition, permitted exchange or permitted redemption in relat",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "56",
      "element_lims_id_en": "286073",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 1,
      "close_parens_en": 0,
      "excerpt_en": "legal costs awarded to the taxpayer by a court on an appeal in relation to an assessment of any tax, interest or penalties referred to in paragraph 60(o,",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "58",
      "element_lims_id_en": "286470",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 4,
      "close_parens_en": 3,
      "excerpt_en": "The amount remaining after deducting from the total of the annuity payments to which this section applies received in a taxation year the deductions permitted by subsection 58(1), 58(2) or 58(3) shall be deemed to be the annuity payment in respect of which the capital element is ",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "59.1",
      "element_lims_id_en": "286557",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 1,
      "close_parens_en": 0,
      "excerpt_en": "the amount deducted under paragraph 59.1(a",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "59.1",
      "element_lims_id_en": "286557",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 7,
      "close_parens_en": 6,
      "excerpt_en": "any Canadian exploration expense, Canadian development expense or Canadian oil and gas property expense made or incurred by the taxpayer and designated in the taxpayer’s return of income in accordance with subparagraph 59.1(b(ii) shall (except for the purposes of subsections 66(1",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 5,
      "close_parens_en": 4,
      "excerpt_en": "as a premium (within the meaning assigned by subsection 146(1)) under a registered retirement savings plan under which the taxpayer is the annuitant (within the meaning assigned by subsection 146(1)), other than the portion thereof designated for a taxation year for the purposes ",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 7,
      "close_parens_en": 6,
      "excerpt_en": "as a premium (within the meaning assigned by subsection 146(1)) under a registered retirement savings plan under which the taxpayer is the annuitant (within the meaning assigned by subsection 146(1)), other than the portion thereof that has been designated for the purposes of par",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 4,
      "close_parens_en": 3,
      "excerpt_en": "as a premium (within the meaning assigned by section 146) under a registered retirement savings plan under which the taxpayer is the annuitant (within the meaning assigned by section 146), other than the portion thereof that has been designated for the purposes of paragraph 60(j)",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 3,
      "close_parens_en": 2,
      "excerpt_en": "beginning not later than one year after the date of the payment referred to in clause 60(l(ii)(C), and",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 3,
      "close_parens_en": 2,
      "excerpt_en": "the amount paid by or on behalf of the taxpayer to acquire an annuity that would be described in subparagraph 60(l(ii) if that subparagraph were read without reference to clause (A) thereof,",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 2,
      "close_parens_en": 1,
      "excerpt_en": "as a result of the failure of the taxpayer to fulfil the condition referred to in subparagraph 60(q(ii) the taxpayer was required to repay the amount to the payer,",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    },
    {
      "section": "60",
      "element_lims_id_en": "286572",
      "defect_kind": "unbalanced_parentheses_in_xml_text_node",
      "open_parens_en": 2,
      "close_parens_en": 1,
      "excerpt_en": "during the period for which the amount referred to in subparagraph 60(q(i) was paid the taxpayer did not provide other than occasional services to the payer as an officer or under a contract of employment, and",
      "fr_section_parens_balanced": false,
      "classification": "CONFIRMED_OFFICIAL_LIMS_XML_DEFECT"
    }
  ],
  "fuzzReport": {
    "households_fuzzed": 100000,
    "years_covered": [
      2024,
      2025,
      2026
    ],
    "dynamically_verified_diffTested_vars": [
      "ita.s3.net_income",
      "ita.s122_7.eligible_individual",
      "ita.s122_7_1_3.effective_family_ani",
      "ita.s122_7_2.basic_cwb",
      "ita.s122_7_3.disability_cwb"
    ],
    "held_at_L1_structural_no_external_oracle": [
      "ita.s111_8.non_capital_loss"
    ],
    "oracle_0_catax_s3_net_income": {
      "scope_note": "Compares CanTax s3NetIncomeIR (ITA s. 3(a)-(f)) against lexifina/lean-tax-models CaTax.income.net over 100,000 synthetic returns with positive & negative self-employment/rental sources and Subdivision E deductions.",
      "taxpayers_compared": 100000,
      "exact_cent_matches": 100000,
      "agreement_rate_pct": 100.0
    },
    "q_vs_schedule6_standalone_cents_refinement": {
      "theoretical_errBound_dollars": 0.01,
      "empirical_max_basic_drift_dollars": 0.0095,
      "empirical_max_disability_drift_dollars": 0.008,
      "bound_violations_over_100k": 0
    },
    "oracle_1_lean_canadian_law_2021_base_formulas": {
      "scope_note": "Evaluates richardsondx/lean-canadian-law's verbatim 2021 unindexed CWB Expr rules (benefit2Single/Family, supp3Single/Family/SpouseDTC, deemedAniSpouse).",
      "households_compared_at_2021_base": 100000,
      "exact_rational_agreement": 100000,
      "agreement_rate_pct": 100.0
    },
    "oracle_2_catax_lexifina_basic_cwb": {
      "households_compared": 100000,
      "raw_unfiltered_exact_cent_matches": 99581,
      "raw_unfiltered_agreement_pct": 99.58,
      "nonfiler_claimant_with_filer_spouse_household_routing_diffs": 419,
      "documented_scope_differences": [
        "CaTax models s. 122.7(2) basic CWB only (omits s. 122.7(3) disability supplement).",
        "When claimant did not file a return (419 cases) while eligible spouse filed, CaTax computes household CWB on spouse's return whereas CanTax evaluates the specific claimant's return."
      ]
    },
    "oracle_3_policyengine_canada": {
      "households_compared_all": 100000,
      "agreement_all_pct": 84.93,
      "in_scope_households_without_student_prison_nonfiler_149": 79260,
      "in_scope_agreement_count": 71407,
      "in_scope_agreement_pct": 90.09,
      "in_scope_formula_divergent_households": 7853,
      "total_divergent_households": 15074,
      "divergences_by_statutory_root_cause": {
        "missing_secondary_earner_exemption_s122_7_1_3": 10964,
        "disability_family_working_income_bug_s122_7_3_C": 238,
        "ineligible_student_prison_or_nonfiler_gate_s122_7_1": 7221
      },
      "multilabel_attribution_note": "Counts are multi-label (a household can trigger both secondary-earner exemption and disability working-income divergences). `sample_counterexamples` shows strictly in-scope households (resident filers with no student/prison/149 flags).",
      "sample_counterexamples": [
        {
          "household_index": 1,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 10778.11,
          "ani_claimant": 30323.57,
          "wi_spouse": 12009.88,
          "ani_spouse": 23035.99,
          "cantax_basic": 1021.63,
          "cantax_disability": 0.0,
          "policyengine_basic": 0.0,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 1021.63
        },
        {
          "household_index": 26,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 37163.35,
          "ani_claimant": 22629.92,
          "wi_spouse": 16458.19,
          "ani_spouse": 29126.75,
          "cantax_basic": 2103.25,
          "cantax_disability": 843.0,
          "policyengine_basic": 0.0,
          "policyengine_disability": 488.15,
          "dollar_discrepancy": 2458.1
        },
        {
          "household_index": 32,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 51662.21,
          "ani_claimant": 36824.6,
          "wi_spouse": 3290.87,
          "ani_spouse": 10826.03,
          "cantax_basic": 754.89,
          "cantax_disability": 0.0,
          "policyengine_basic": 261.26,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 493.63
        },
        {
          "household_index": 34,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 50052.6,
          "ani_claimant": 39156.44,
          "wi_spouse": 10719.32,
          "ani_spouse": 15434.9,
          "cantax_basic": 828.05,
          "cantax_disability": 0.0,
          "policyengine_basic": 0.0,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 828.05
        },
        {
          "household_index": 41,
          "year": 2024,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 822.04,
          "ani_claimant": 3945.39,
          "wi_spouse": 56434.43,
          "ani_spouse": 43441.12,
          "cantax_basic": 229.28,
          "cantax_disability": 0.0,
          "policyengine_basic": 105.97,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 123.31
        },
        {
          "household_index": 47,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 1863.91,
          "ani_claimant": 3606.42,
          "wi_spouse": 35468.43,
          "ani_spouse": 43497.0,
          "cantax_basic": 622.92,
          "cantax_disability": 0.0,
          "policyengine_basic": 343.34,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 279.59
        },
        {
          "household_index": 60,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 5449.65,
          "ani_claimant": 11760.58,
          "wi_spouse": 15190.0,
          "ani_spouse": 22693.07,
          "cantax_basic": 2813.0,
          "cantax_disability": 0.0,
          "policyengine_basic": 2240.8,
          "policyengine_disability": 0.0,
          "dollar_discrepancy": 572.2
        },
        {
          "household_index": 70,
          "year": 2025,
          "causes": [
            "missing_s122_7_1_3_secondary_earner_exemption"
          ],
          "cause": "missing_s122_7_1_3_secondary_earner_exemption",
          "wi_claimant": 18444.99,
          "ani_claimant": 13063.89,
          "wi_spouse": 14473.76,
          "ani_spouse": 18008.96,
          "cantax_basic": 2813.0,
          "cantax_disability": 843.0,
          "policyengine_basic": 2747.92,
          "policyengine_disability": 843.0,
          "dollar_discrepancy": 65.08
        }
      ]
    }
  },
  "sweeps": {
    "single_dtc_2025_ON": [
      {
        "income": 0,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 1000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 1500,
        "cantax_total": 94.5,
        "cantax_basic": 0.0,
        "cantax_disability": 94.5,
        "schedule6_cents_total": 94.5,
        "policyengine_total": 94.5
      },
      {
        "income": 2000,
        "cantax_total": 229.5,
        "cantax_basic": 0.0,
        "cantax_disability": 229.5,
        "schedule6_cents_total": 229.5,
        "policyengine_total": 229.5
      },
      {
        "income": 2500,
        "cantax_total": 364.5,
        "cantax_basic": 0.0,
        "cantax_disability": 364.5,
        "schedule6_cents_total": 364.5,
        "policyengine_total": 364.5
      },
      {
        "income": 3000,
        "cantax_total": 499.5,
        "cantax_basic": 0.0,
        "cantax_disability": 499.5,
        "schedule6_cents_total": 499.5,
        "policyengine_total": 499.5
      },
      {
        "income": 3500,
        "cantax_total": 769.5,
        "cantax_basic": 135.0,
        "cantax_disability": 634.5,
        "schedule6_cents_total": 769.5,
        "policyengine_total": 769.5
      },
      {
        "income": 4000,
        "cantax_total": 1039.5,
        "cantax_basic": 270.0,
        "cantax_disability": 769.5,
        "schedule6_cents_total": 1039.5,
        "policyengine_total": 1039.5
      },
      {
        "income": 4500,
        "cantax_total": 1248.0,
        "cantax_basic": 405.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1248.0,
        "policyengine_total": 1248.0
      },
      {
        "income": 5000,
        "cantax_total": 1383.0,
        "cantax_basic": 540.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1383.0,
        "policyengine_total": 1383.0
      },
      {
        "income": 5500,
        "cantax_total": 1518.0,
        "cantax_basic": 675.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1518.0,
        "policyengine_total": 1518.0
      },
      {
        "income": 6000,
        "cantax_total": 1653.0,
        "cantax_basic": 810.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1653.0,
        "policyengine_total": 1653.0
      },
      {
        "income": 6500,
        "cantax_total": 1788.0,
        "cantax_basic": 945.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1788.0,
        "policyengine_total": 1788.0
      },
      {
        "income": 7000,
        "cantax_total": 1923.0,
        "cantax_basic": 1080.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1923.0,
        "policyengine_total": 1923.0
      },
      {
        "income": 7500,
        "cantax_total": 2058.0,
        "cantax_basic": 1215.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2058.0,
        "policyengine_total": 2058.0
      },
      {
        "income": 8000,
        "cantax_total": 2193.0,
        "cantax_basic": 1350.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2193.0,
        "policyengine_total": 2193.0
      },
      {
        "income": 8500,
        "cantax_total": 2328.0,
        "cantax_basic": 1485.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2328.0,
        "policyengine_total": 2328.0
      },
      {
        "income": 9000,
        "cantax_total": 2463.0,
        "cantax_basic": 1620.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2463.0,
        "policyengine_total": 2463.0
      },
      {
        "income": 9500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 10000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 10500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 11000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 11500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 12000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 12500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 13000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 13500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 14000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 14500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 15000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 15500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 16000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 16500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 17000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 17500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 18000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 18500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 19000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 19500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 20000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 20500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 21000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 21500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 22000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 22500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 23000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 23500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 24000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 24500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 25000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 25500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 26000,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 26500,
        "cantax_total": 2476.0,
        "cantax_basic": 1633.0,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2476.0,
        "policyengine_total": 2476.0
      },
      {
        "income": 27000,
        "cantax_total": 2454.25,
        "cantax_basic": 1611.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2454.25,
        "policyengine_total": 2454.25
      },
      {
        "income": 27500,
        "cantax_total": 2379.25,
        "cantax_basic": 1536.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2379.25,
        "policyengine_total": 2379.25
      },
      {
        "income": 28000,
        "cantax_total": 2304.25,
        "cantax_basic": 1461.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2304.25,
        "policyengine_total": 2304.25
      },
      {
        "income": 28500,
        "cantax_total": 2229.25,
        "cantax_basic": 1386.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2229.25,
        "policyengine_total": 2229.25
      },
      {
        "income": 29000,
        "cantax_total": 2154.25,
        "cantax_basic": 1311.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2154.25,
        "policyengine_total": 2154.25
      },
      {
        "income": 29500,
        "cantax_total": 2079.25,
        "cantax_basic": 1236.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2079.25,
        "policyengine_total": 2079.25
      },
      {
        "income": 30000,
        "cantax_total": 2004.25,
        "cantax_basic": 1161.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 2004.25,
        "policyengine_total": 2004.25
      },
      {
        "income": 30500,
        "cantax_total": 1929.25,
        "cantax_basic": 1086.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1929.25,
        "policyengine_total": 1929.25
      },
      {
        "income": 31000,
        "cantax_total": 1854.25,
        "cantax_basic": 1011.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1854.25,
        "policyengine_total": 1854.25
      },
      {
        "income": 31500,
        "cantax_total": 1779.25,
        "cantax_basic": 936.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1779.25,
        "policyengine_total": 1779.25
      },
      {
        "income": 32000,
        "cantax_total": 1704.25,
        "cantax_basic": 861.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1704.25,
        "policyengine_total": 1704.25
      },
      {
        "income": 32500,
        "cantax_total": 1629.25,
        "cantax_basic": 786.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1629.25,
        "policyengine_total": 1629.25
      },
      {
        "income": 33000,
        "cantax_total": 1554.25,
        "cantax_basic": 711.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1554.25,
        "policyengine_total": 1554.25
      },
      {
        "income": 33500,
        "cantax_total": 1479.25,
        "cantax_basic": 636.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1479.25,
        "policyengine_total": 1479.25
      },
      {
        "income": 34000,
        "cantax_total": 1404.25,
        "cantax_basic": 561.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1404.25,
        "policyengine_total": 1404.25
      },
      {
        "income": 34500,
        "cantax_total": 1329.25,
        "cantax_basic": 486.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1329.25,
        "policyengine_total": 1329.25
      },
      {
        "income": 35000,
        "cantax_total": 1254.25,
        "cantax_basic": 411.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1254.25,
        "policyengine_total": 1254.25
      },
      {
        "income": 35500,
        "cantax_total": 1179.25,
        "cantax_basic": 336.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1179.25,
        "policyengine_total": 1179.25
      },
      {
        "income": 36000,
        "cantax_total": 1104.25,
        "cantax_basic": 261.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1104.25,
        "policyengine_total": 1104.25
      },
      {
        "income": 36500,
        "cantax_total": 1029.25,
        "cantax_basic": 186.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 1029.25,
        "policyengine_total": 1029.25
      },
      {
        "income": 37000,
        "cantax_total": 954.25,
        "cantax_basic": 111.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 954.25,
        "policyengine_total": 954.25
      },
      {
        "income": 37500,
        "cantax_total": 879.25,
        "cantax_basic": 36.25,
        "cantax_disability": 843.0,
        "schedule6_cents_total": 879.25,
        "policyengine_total": 879.25
      },
      {
        "income": 38000,
        "cantax_total": 804.0,
        "cantax_basic": 0.0,
        "cantax_disability": 804.0,
        "schedule6_cents_total": 804.0,
        "policyengine_total": 804.0
      },
      {
        "income": 38500,
        "cantax_total": 729.0,
        "cantax_basic": 0.0,
        "cantax_disability": 729.0,
        "schedule6_cents_total": 729.0,
        "policyengine_total": 729.0
      },
      {
        "income": 39000,
        "cantax_total": 654.0,
        "cantax_basic": 0.0,
        "cantax_disability": 654.0,
        "schedule6_cents_total": 654.0,
        "policyengine_total": 654.0
      },
      {
        "income": 39500,
        "cantax_total": 579.0,
        "cantax_basic": 0.0,
        "cantax_disability": 579.0,
        "schedule6_cents_total": 579.0,
        "policyengine_total": 579.0
      },
      {
        "income": 40000,
        "cantax_total": 504.0,
        "cantax_basic": 0.0,
        "cantax_disability": 504.0,
        "schedule6_cents_total": 504.0,
        "policyengine_total": 504.0
      },
      {
        "income": 40500,
        "cantax_total": 429.0,
        "cantax_basic": 0.0,
        "cantax_disability": 429.0,
        "schedule6_cents_total": 429.0,
        "policyengine_total": 429.0
      },
      {
        "income": 41000,
        "cantax_total": 354.0,
        "cantax_basic": 0.0,
        "cantax_disability": 354.0,
        "schedule6_cents_total": 354.0,
        "policyengine_total": 354.0
      },
      {
        "income": 41500,
        "cantax_total": 279.0,
        "cantax_basic": 0.0,
        "cantax_disability": 279.0,
        "schedule6_cents_total": 279.0,
        "policyengine_total": 279.0
      },
      {
        "income": 42000,
        "cantax_total": 204.0,
        "cantax_basic": 0.0,
        "cantax_disability": 204.0,
        "schedule6_cents_total": 204.0,
        "policyengine_total": 204.0
      },
      {
        "income": 42500,
        "cantax_total": 129.0,
        "cantax_basic": 0.0,
        "cantax_disability": 129.0,
        "schedule6_cents_total": 129.0,
        "policyengine_total": 129.0
      },
      {
        "income": 43000,
        "cantax_total": 54.0,
        "cantax_basic": 0.0,
        "cantax_disability": 54.0,
        "schedule6_cents_total": 54.0,
        "policyengine_total": 54.0
      },
      {
        "income": 43500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 44000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 44500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 45000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 45500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 46000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 46500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 47000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 47500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 48000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 48500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 49000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 49500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 50000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 50500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 51000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 51500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 52000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 52500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 53000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 53500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 54000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 54500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 55000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 55500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 56000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 56500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 57000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 57500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 58000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 58500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 59000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 59500,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      },
      {
        "income": 60000,
        "cantax_total": 0.0,
        "cantax_basic": 0.0,
        "cantax_disability": 0.0,
        "schedule6_cents_total": 0.0,
        "policyengine_total": 0.0
      }
    ],
    "dual_earner_couple_2025_ON_spouse15k": [
      {
        "primary_income": 0,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 1000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 1500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 2000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 2500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 3000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 3500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 4000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 4500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 5000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 5500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 6000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 6500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 7000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 7500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 8000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 8500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 9000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 9500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 10000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 10500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 11000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 11500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 12000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 12500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 13000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 13500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 14000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 14500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 15000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 15500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2813.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 16000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2758.85,
        "pe_disagreement": 54.15
      },
      {
        "primary_income": 16500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2683.85,
        "pe_disagreement": 129.15
      },
      {
        "primary_income": 17000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2608.85,
        "pe_disagreement": 204.15
      },
      {
        "primary_income": 17500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2533.85,
        "pe_disagreement": 279.15
      },
      {
        "primary_income": 18000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2458.85,
        "pe_disagreement": 354.15
      },
      {
        "primary_income": 18500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2383.85,
        "pe_disagreement": 429.15
      },
      {
        "primary_income": 19000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2308.85,
        "pe_disagreement": 504.15
      },
      {
        "primary_income": 19500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2233.85,
        "pe_disagreement": 579.15
      },
      {
        "primary_income": 20000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2158.85,
        "pe_disagreement": 654.15
      },
      {
        "primary_income": 20500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2083.85,
        "pe_disagreement": 729.15
      },
      {
        "primary_income": 21000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 2008.85,
        "pe_disagreement": 804.15
      },
      {
        "primary_income": 21500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1933.85,
        "pe_disagreement": 879.15
      },
      {
        "primary_income": 22000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1858.85,
        "pe_disagreement": 954.15
      },
      {
        "primary_income": 22500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1783.85,
        "pe_disagreement": 1029.15
      },
      {
        "primary_income": 23000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1708.85,
        "pe_disagreement": 1104.15
      },
      {
        "primary_income": 23500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1633.85,
        "pe_disagreement": 1179.15
      },
      {
        "primary_income": 24000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1558.85,
        "pe_disagreement": 1254.15
      },
      {
        "primary_income": 24500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1483.85,
        "pe_disagreement": 1329.15
      },
      {
        "primary_income": 25000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1408.85,
        "pe_disagreement": 1404.15
      },
      {
        "primary_income": 25500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1333.85,
        "pe_disagreement": 1479.15
      },
      {
        "primary_income": 26000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1258.85,
        "pe_disagreement": 1554.15
      },
      {
        "primary_income": 26500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1183.85,
        "pe_disagreement": 1629.15
      },
      {
        "primary_income": 27000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1108.85,
        "pe_disagreement": 1704.15
      },
      {
        "primary_income": 27500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 1033.85,
        "pe_disagreement": 1779.15
      },
      {
        "primary_income": 28000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 958.85,
        "pe_disagreement": 1854.15
      },
      {
        "primary_income": 28500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 883.85,
        "pe_disagreement": 1929.15
      },
      {
        "primary_income": 29000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 808.85,
        "pe_disagreement": 2004.15
      },
      {
        "primary_income": 29500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 733.85,
        "pe_disagreement": 2079.15
      },
      {
        "primary_income": 30000,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 658.85,
        "pe_disagreement": 2154.15
      },
      {
        "primary_income": 30500,
        "spouse_income": 15000,
        "cantax_basic": 2813.0,
        "catax_basic": 2813.0,
        "policyengine_basic": 583.85,
        "pe_disagreement": 2229.15
      },
      {
        "primary_income": 31000,
        "spouse_income": 15000,
        "cantax_basic": 2758.85,
        "catax_basic": 2758.85,
        "policyengine_basic": 508.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 31500,
        "spouse_income": 15000,
        "cantax_basic": 2683.85,
        "catax_basic": 2683.85,
        "policyengine_basic": 433.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 32000,
        "spouse_income": 15000,
        "cantax_basic": 2608.85,
        "catax_basic": 2608.85,
        "policyengine_basic": 358.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 32500,
        "spouse_income": 15000,
        "cantax_basic": 2533.85,
        "catax_basic": 2533.85,
        "policyengine_basic": 283.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 33000,
        "spouse_income": 15000,
        "cantax_basic": 2458.85,
        "catax_basic": 2458.85,
        "policyengine_basic": 208.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 33500,
        "spouse_income": 15000,
        "cantax_basic": 2383.85,
        "catax_basic": 2383.85,
        "policyengine_basic": 133.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 34000,
        "spouse_income": 15000,
        "cantax_basic": 2308.85,
        "catax_basic": 2308.85,
        "policyengine_basic": 58.85,
        "pe_disagreement": 2250.0
      },
      {
        "primary_income": 34500,
        "spouse_income": 15000,
        "cantax_basic": 2233.85,
        "catax_basic": 2233.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 2233.85
      },
      {
        "primary_income": 35000,
        "spouse_income": 15000,
        "cantax_basic": 2158.85,
        "catax_basic": 2158.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 2158.85
      },
      {
        "primary_income": 35500,
        "spouse_income": 15000,
        "cantax_basic": 2083.85,
        "catax_basic": 2083.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 2083.85
      },
      {
        "primary_income": 36000,
        "spouse_income": 15000,
        "cantax_basic": 2008.85,
        "catax_basic": 2008.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 2008.85
      },
      {
        "primary_income": 36500,
        "spouse_income": 15000,
        "cantax_basic": 1933.85,
        "catax_basic": 1933.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1933.85
      },
      {
        "primary_income": 37000,
        "spouse_income": 15000,
        "cantax_basic": 1858.85,
        "catax_basic": 1858.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1858.85
      },
      {
        "primary_income": 37500,
        "spouse_income": 15000,
        "cantax_basic": 1783.85,
        "catax_basic": 1783.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1783.85
      },
      {
        "primary_income": 38000,
        "spouse_income": 15000,
        "cantax_basic": 1708.85,
        "catax_basic": 1708.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1708.85
      },
      {
        "primary_income": 38500,
        "spouse_income": 15000,
        "cantax_basic": 1633.85,
        "catax_basic": 1633.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1633.85
      },
      {
        "primary_income": 39000,
        "spouse_income": 15000,
        "cantax_basic": 1558.85,
        "catax_basic": 1558.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1558.85
      },
      {
        "primary_income": 39500,
        "spouse_income": 15000,
        "cantax_basic": 1483.85,
        "catax_basic": 1483.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1483.85
      },
      {
        "primary_income": 40000,
        "spouse_income": 15000,
        "cantax_basic": 1408.85,
        "catax_basic": 1408.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1408.85
      },
      {
        "primary_income": 40500,
        "spouse_income": 15000,
        "cantax_basic": 1333.85,
        "catax_basic": 1333.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1333.85
      },
      {
        "primary_income": 41000,
        "spouse_income": 15000,
        "cantax_basic": 1258.85,
        "catax_basic": 1258.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1258.85
      },
      {
        "primary_income": 41500,
        "spouse_income": 15000,
        "cantax_basic": 1183.85,
        "catax_basic": 1183.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1183.85
      },
      {
        "primary_income": 42000,
        "spouse_income": 15000,
        "cantax_basic": 1108.85,
        "catax_basic": 1108.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1108.85
      },
      {
        "primary_income": 42500,
        "spouse_income": 15000,
        "cantax_basic": 1033.85,
        "catax_basic": 1033.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 1033.85
      },
      {
        "primary_income": 43000,
        "spouse_income": 15000,
        "cantax_basic": 958.85,
        "catax_basic": 958.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 958.85
      },
      {
        "primary_income": 43500,
        "spouse_income": 15000,
        "cantax_basic": 883.85,
        "catax_basic": 883.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 883.85
      },
      {
        "primary_income": 44000,
        "spouse_income": 15000,
        "cantax_basic": 808.85,
        "catax_basic": 808.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 808.85
      },
      {
        "primary_income": 44500,
        "spouse_income": 15000,
        "cantax_basic": 733.85,
        "catax_basic": 733.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 733.85
      },
      {
        "primary_income": 45000,
        "spouse_income": 15000,
        "cantax_basic": 658.85,
        "catax_basic": 658.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 658.85
      },
      {
        "primary_income": 45500,
        "spouse_income": 15000,
        "cantax_basic": 583.85,
        "catax_basic": 583.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 583.85
      },
      {
        "primary_income": 46000,
        "spouse_income": 15000,
        "cantax_basic": 508.85,
        "catax_basic": 508.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 508.85
      },
      {
        "primary_income": 46500,
        "spouse_income": 15000,
        "cantax_basic": 433.85,
        "catax_basic": 433.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 433.85
      },
      {
        "primary_income": 47000,
        "spouse_income": 15000,
        "cantax_basic": 358.85,
        "catax_basic": 358.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 358.85
      },
      {
        "primary_income": 47500,
        "spouse_income": 15000,
        "cantax_basic": 283.85,
        "catax_basic": 283.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 283.85
      },
      {
        "primary_income": 48000,
        "spouse_income": 15000,
        "cantax_basic": 208.85,
        "catax_basic": 208.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 208.85
      },
      {
        "primary_income": 48500,
        "spouse_income": 15000,
        "cantax_basic": 133.85,
        "catax_basic": 133.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 133.85
      },
      {
        "primary_income": 49000,
        "spouse_income": 15000,
        "cantax_basic": 58.85,
        "catax_basic": 58.85,
        "policyengine_basic": 0.0,
        "pe_disagreement": 58.85
      },
      {
        "primary_income": 49500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 50000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 50500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 51000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 51500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 52000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 52500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 53000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 53500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 54000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 54500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 55000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 55500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 56000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 56500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 57000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 57500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 58000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 58500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 59000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 59500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 60000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 60500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 61000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 61500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 62000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 62500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 63000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 63500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 64000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 64500,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      },
      {
        "primary_income": 65000,
        "spouse_income": 15000,
        "cantax_basic": 0.0,
        "catax_basic": 0.0,
        "policyengine_basic": 0.0,
        "pe_disagreement": 0.0
      }
    ],
    "provincial_single_2025_comparison": [
      {
        "income": 0,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      },
      {
        "income": 1000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      },
      {
        "income": 2000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      },
      {
        "income": 3000,
        "ON_Fed": 0.0,
        "AB": 64.8,
        "QC": 186.0,
        "NU": 0.0
      },
      {
        "income": 4000,
        "ON_Fed": 270.0,
        "AB": 334.8,
        "QC": 496.0,
        "NU": 120.0
      },
      {
        "income": 5000,
        "ON_Fed": 540.0,
        "AB": 604.8,
        "QC": 806.0,
        "NU": 240.0
      },
      {
        "income": 6000,
        "ON_Fed": 810.0,
        "AB": 874.8,
        "QC": 1116.0,
        "NU": 360.0
      },
      {
        "income": 7000,
        "ON_Fed": 1080.0,
        "AB": 1144.8,
        "QC": 1426.0,
        "NU": 480.0
      },
      {
        "income": 8000,
        "ON_Fed": 1350.0,
        "AB": 1414.8,
        "QC": 1736.0,
        "NU": 600.0
      },
      {
        "income": 9000,
        "ON_Fed": 1620.0,
        "AB": 1681.0,
        "QC": 2046.0,
        "NU": 720.0
      },
      {
        "income": 10000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2356.0,
        "NU": 840.0
      },
      {
        "income": 11000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2666.0,
        "NU": 960.0
      },
      {
        "income": 12000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2976.0,
        "NU": 1080.0
      },
      {
        "income": 13000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3286.0,
        "NU": 1200.0
      },
      {
        "income": 14000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3596.0,
        "NU": 1320.0
      },
      {
        "income": 15000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3646.0,
        "NU": 1440.0
      },
      {
        "income": 16000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3446.0,
        "NU": 1560.0
      },
      {
        "income": 17000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3246.0,
        "NU": 1680.0
      },
      {
        "income": 18000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 3046.0,
        "NU": 1800.0
      },
      {
        "income": 19000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2846.0,
        "NU": 1920.0
      },
      {
        "income": 20000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2646.0,
        "NU": 2040.0
      },
      {
        "income": 21000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2446.0,
        "NU": 2160.0
      },
      {
        "income": 22000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2246.0,
        "NU": 2280.0
      },
      {
        "income": 23000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 2046.0,
        "NU": 2400.0
      },
      {
        "income": 24000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 1846.0,
        "NU": 2520.0
      },
      {
        "income": 25000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 1646.0,
        "NU": 2640.0
      },
      {
        "income": 26000,
        "ON_Fed": 1633.0,
        "AB": 1681.0,
        "QC": 1446.0,
        "NU": 2760.0
      },
      {
        "income": 27000,
        "ON_Fed": 1611.25,
        "AB": 1623.85,
        "QC": 1246.0,
        "NU": 2880.0
      },
      {
        "income": 28000,
        "ON_Fed": 1461.25,
        "AB": 1473.85,
        "QC": 1046.0,
        "NU": 3000.0
      },
      {
        "income": 29000,
        "ON_Fed": 1311.25,
        "AB": 1323.85,
        "QC": 846.0,
        "NU": 3120.0
      },
      {
        "income": 30000,
        "ON_Fed": 1161.25,
        "AB": 1173.85,
        "QC": 646.0,
        "NU": 3240.0
      },
      {
        "income": 31000,
        "ON_Fed": 1011.25,
        "AB": 1023.85,
        "QC": 446.0,
        "NU": 3251.0
      },
      {
        "income": 32000,
        "ON_Fed": 861.25,
        "AB": 873.85,
        "QC": 246.0,
        "NU": 3183.05
      },
      {
        "income": 33000,
        "ON_Fed": 711.25,
        "AB": 723.85,
        "QC": 46.0,
        "NU": 3093.05
      },
      {
        "income": 34000,
        "ON_Fed": 561.25,
        "AB": 573.85,
        "QC": 0.0,
        "NU": 3003.05
      },
      {
        "income": 35000,
        "ON_Fed": 411.25,
        "AB": 423.85,
        "QC": 0.0,
        "NU": 2913.05
      },
      {
        "income": 36000,
        "ON_Fed": 261.25,
        "AB": 273.85,
        "QC": 0.0,
        "NU": 2823.05
      },
      {
        "income": 37000,
        "ON_Fed": 111.25,
        "AB": 123.85,
        "QC": 0.0,
        "NU": 2733.05
      },
      {
        "income": 38000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2643.05
      },
      {
        "income": 39000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2553.05
      },
      {
        "income": 40000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2463.05
      },
      {
        "income": 41000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2373.05
      },
      {
        "income": 42000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2283.05
      },
      {
        "income": 43000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2193.05
      },
      {
        "income": 44000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2103.05
      },
      {
        "income": 45000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 2013.05
      },
      {
        "income": 46000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1923.05
      },
      {
        "income": 47000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1833.05
      },
      {
        "income": 48000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1743.05
      },
      {
        "income": 49000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1653.05
      },
      {
        "income": 50000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1563.05
      },
      {
        "income": 51000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1473.05
      },
      {
        "income": 52000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1383.05
      },
      {
        "income": 53000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1293.05
      },
      {
        "income": 54000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1203.05
      },
      {
        "income": 55000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1113.05
      },
      {
        "income": 56000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 1023.05
      },
      {
        "income": 57000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 933.05
      },
      {
        "income": 58000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 843.05
      },
      {
        "income": 59000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 753.05
      },
      {
        "income": 60000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 663.05
      },
      {
        "income": 61000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 573.05
      },
      {
        "income": 62000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 483.05
      },
      {
        "income": 63000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 393.05
      },
      {
        "income": 64000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 303.05
      },
      {
        "income": 65000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 213.05
      },
      {
        "income": 66000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 123.05
      },
      {
        "income": 67000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 33.05
      },
      {
        "income": 68000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      },
      {
        "income": 69000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      },
      {
        "income": 70000,
        "ON_Fed": 0.0,
        "AB": 0.0,
        "QC": 0.0,
        "NU": 0.0
      }
    ]
  },
  "mutationReport": {
    "total_seeded_mutants": 10,
    "channel_catch_rates": {
      "C1_mechanical_context_and_ci_gates_only": {
        "caught": 7,
        "total": 10,
        "rate_pct": 70.0
      },
      "C2_blind_french_statute_spec_only": {
        "caught": 6,
        "total": 10,
        "rate_pct": 60.0
      },
      "C3_multi_oracle_fuzzing_only": {
        "caught": 10,
        "total": 10,
        "rate_pct": 100.0
      },
      "C1_plus_C2_pre_oracle": {
        "caught": 10,
        "total": 10,
        "rate_pct": 100.0
      },
      "full_3_channel_sieve": {
        "caught": 10,
        "total": 10,
        "rate_pct": 100.0
      },
      "caught_by_2_or_more_independent_channels": {
        "caught": 10,
        "total": 10,
        "rate_pct": 100.0
      }
    },
    "key_empirical_takeaway": "Confirms our Round 2 hypothesis: Blind French verification alone catches 60% (excelling at local comparators, entity attribution, and attachment), Mechanical L1 Context+Gates alone catches 70% (excelling at scoped terms, invisible inbound modifiers like s. 122.7(1.3), and cross-year type safety), C1+C2 pre-oracle catches 100%, and with C3 Multi-Oracle Fuzzing 100% of mutants are caught by ≥ 2 independent channels!",
    "mutants": [
      {
        "id": "M01",
        "category": "wrong_defined_term_scope",
        "provision": "ITA s. 122.7(1) 'working income'",
        "bug_description": "Substitutes general ITA s. 248(1) / s. 3 total income for Subdivision a.2 scoped `working income` (including passive investment income in phase-in).",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": false,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "If translated from local s. 122.7(2) prose alone, both EN ('working income') and FR ('revenu de travail') look like ordinary phrases unless L1 context closure binds s. 122.7(1)."
      },
      {
        "id": "M02",
        "category": "omitted_inbound_modifier",
        "provision": "ITA s. 122.7(1.3) Secondary Earner Exemption",
        "bug_description": "Omits inbound `For the purposes of subsections (2) and (3)` deeming reduction of secondary earner's adjusted net income (actual live bug in PolicyEngine-Canada!).",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": false,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "Neither EN s. 122.7(2) nor FR s. 122.7(2) cites subsection (1.3); only L1 reverse-inbound packaging (`G2`) and CaTax/Schedule 6 differential fuzzing catch it."
      },
      {
        "id": "M03",
        "category": "omitted_act_wide_rule",
        "provision": "ITA s. 257 Negative Formula Floor",
        "bug_description": "Allows `A - B` in s. 122.7(2) or `E - F` in s. 111(8) to evaluate negative instead of clamping at zero under Act-wide s. 257.",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "French 'l’excédent éventuel' explicitly reinforces non-negativity alongside L1's s. 257 rule and C3 fuzzing."
      },
      {
        "id": "M04",
        "category": "entity_attribution_error",
        "provision": "ITA s. 122.7(3)[C] Disability Phase-In",
        "bug_description": "Uses combined `family_working_income` instead of `the individual's working income` in Variable C (actual live bug in PolicyEngine-Canada!).",
        "caught_by_C1_context_closure": false,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "French s. 122.7(3) C ('le revenu de travail du particulier' vs 'le total des revenus de travail du particulier et de son conjoint admissible' in A(b)) catches this immediately."
      },
      {
        "id": "M05",
        "category": "off_by_one_comparator",
        "provision": "ITA s. 122.7(1) Prison Exclusion (90 days)",
        "bug_description": "Encodes `prisonDays > 90` instead of statutory `'at least 90 days'` (`prisonDays ≥ 90`).",
        "caught_by_C1_context_closure": false,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "French `'au moins 90 jours'` boundary test at `prisonDays = 90` plus CaTax (`above ... 90 true`) catches the off-by-one boundary."
      },
      {
        "id": "M06",
        "category": "off_by_one_comparator",
        "provision": "ITA s. 122.7(1) Full-Time Student Exclusion (13 weeks)",
        "bug_description": "Encodes `studentWeeks ≥ 13` instead of statutory `'more than 13 weeks'` (`studentWeeks > 13`).",
        "caught_by_C1_context_closure": false,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "French `'plus de treize semaines'` boundary check at `studentWeeks = 13` plus CaTax/lean-canadian-law boundary suite catches it."
      },
      {
        "id": "M07",
        "category": "modifier_attachment_ambiguity",
        "provision": "ITA s. 122.7(1) 'ineligible individual' (b) Student-with-Dependant Carve-out",
        "bug_description": "Misattaches `'unless the individual has an eligible dependant'` to also excuse 90-day imprisonment `(c)` instead of attaching solely to student paragraph `(b)`.",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "LIMS XML `<Paragraph>` tree (`L0/L1`) and French clause structure isolate `sauf s'il a une personne à charge admissible` inside alinéa `b)`."
      },
      {
        "id": "M08",
        "category": "cross_year_parameter_mixing",
        "provision": "ITA s. 117(2) & s. 117.1 (2025 Brackets + 2026 14% Rate)",
        "bug_description": "Pairs 2025 indexed bracket thresholds ($57,375) with 2026's 14.0% lowest rate instead of 2025's 14.5% blended rate (`v1` bug!).",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": false,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "Single-snapshot `DatedParams` (`Gate G5`) makes cross-year mixing a compile-time/gate impossibility, and CaTax 2025 cent checks catch the 0.5% rate error."
      },
      {
        "id": "M09",
        "category": "temporal_base_year_lag",
        "provision": "Benefit Base Year vs. Current Taxation Year Income",
        "bug_description": "Uses prior-year AFNI (CCB base-year convention) instead of current taxation-year ANI for CWB s. 122.7(2).",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": true,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "French `'son revenu net rajusté pour l’année d’imposition'` + `DatedParams` applicability typing + C3 household vectors catch base-year confusion."
      },
      {
        "id": "M10",
        "category": "unlinked_form_strawman",
        "provision": "T1 Line 23600 vs. ITA s. 111(8) Non-Capital Loss",
        "bug_description": "Evaluates T1 Line 23600 (`max 0`) without linking Form T1A loss worksheet, falsely reporting $0 non-capital loss carryforward (`v1` bug!).",
        "caught_by_C1_context_closure": true,
        "caught_by_C2_blind_french_spec": false,
        "caught_by_C3_oracle_fuzzing": true,
        "why_C2_misses_or_catches": "Gate `G4` linked-form refinement requires every `s. 111(8)` variable to map to its Form T1A worksheet line or a `DeclaredDivergence`."
      }
    ]
  },
  "blindFrenchAudit": {
    "auditor_model": "gpt-5.6-luna",
    "protocol": "Blind French-only LIMS XML audit (zero English text or Lean code exposed to auditor)",
    "all_checks_matched": false,
    "comparator_matches": "7/7",
    "golden_vector_matches": "4/5",
    "comparators": [
      {
        "check": "prison_excluded_at_exactly_90_days",
        "blind_fr_gpt": true,
        "cantax_en_lean": true,
        "match": true
      },
      {
        "check": "student_excluded_at_exactly_13_weeks",
        "blind_fr_gpt": false,
        "cantax_en_lean": false,
        "match": true
      },
      {
        "check": "student_with_eligible_dependant_exempt_from_student_exclusion",
        "blind_fr_gpt": true,
        "cantax_en_lean": true,
        "match": true
      },
      {
        "check": "student_with_eligible_dependant_exempt_from_prison_exclusion",
        "blind_fr_gpt": false,
        "cantax_en_lean": false,
        "match": true
      },
      {
        "check": "disability_C_uses_individual_only_not_family_working_income",
        "blind_fr_gpt": true,
        "cantax_en_lean": true,
        "match": true
      },
      {
        "check": "equal_working_income_122_7_1_3_reduces_spouse_not_claimant",
        "blind_fr_gpt": true,
        "cantax_en_lean": true,
        "match": true
      },
      {
        "check": "dual_disabled_spouses_phase_out_rate_pct",
        "blind_fr_gpt": 7.5,
        "cantax_en_lean": 7.5,
        "match": true
      }
    ],
    "golden_vectors": [
      {
        "id": "FR_V1_single_10k",
        "blind_fr_gpt_basic": 1395.0,
        "cantax_lean_basic": 1395.0,
        "blind_fr_gpt_disability": 720.0,
        "cantax_lean_disability": 0.0,
        "match": false
      },
      {
        "id": "FR_V2_disabled_zero_own_wi_spouse_20k",
        "blind_fr_gpt_basic": 2403.0,
        "cantax_lean_basic": 2403.0,
        "blind_fr_gpt_disability": 0.0,
        "cantax_lean_disability": 0.0,
        "match": true
      },
      {
        "id": "FR_V3_couple_secondary_earner_exemption",
        "blind_fr_gpt_basic": 1829.55,
        "cantax_lean_basic": 1829.55,
        "blind_fr_gpt_disability": 0.0,
        "cantax_lean_disability": 0.0,
        "match": true
      },
      {
        "id": "FR_V4_equal_wi_15k_claimant_40k_spouse_0_ani",
        "blind_fr_gpt_basic": 329.55,
        "cantax_lean_basic": 329.55,
        "blind_fr_gpt_disability": 0.0,
        "cantax_lean_disability": 0.0,
        "match": true
      },
      {
        "id": "FR_V5_dual_dtc_couple_50k",
        "blind_fr_gpt_basic": 929.55,
        "cantax_lean_basic": 929.55,
        "blind_fr_gpt_disability": 720.0,
        "cantax_lean_disability": 720.0,
        "match": true
      }
    ]
  },
  "tccCases": {
    "3": [
      {
        "citation": "2026 TCC 54",
        "name": "Darville v. The King",
        "date": "2026-03-18",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521601/index.do"
      },
      {
        "citation": "2024 TCC 167",
        "name": "Boles v. The King",
        "date": "2024-12-19",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521380/index.do"
      },
      {
        "citation": "2024 TCC 136",
        "name": "Cambridge Leasing Ltd. v. The King",
        "date": "2024-10-23",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521346/index.do"
      },
      {
        "citation": "2023 TCC 142",
        "name": "Québecor Inc. v. The King",
        "date": "2023-10-02",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521165/index.do"
      },
      {
        "citation": "2023 TCC 45",
        "name": "Bell Telephone Company of Canada v. The King",
        "date": "2023-04-11",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521075/index.do"
      },
      {
        "citation": "2022 TCC 75",
        "name": "Potash Corporation of Saskatchewan Inc. v. The Queen",
        "date": "2022-07-06",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/520955/index.do"
      }
    ],
    "111": [
      {
        "citation": "2025 TCC 147",
        "name": "Wuswig Inc. v. The King",
        "date": "2025-10-13",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521511/index.do"
      },
      {
        "citation": "2024 TCC 27",
        "name": "DEML Investments Limited v. The King",
        "date": "2024-02-28",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521231/index.do"
      },
      {
        "citation": "2019 TCC 156",
        "name": "Moose Factory Restaurant Properties Ltd. v. The Queen",
        "date": "2019-07-25",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/419324/index.do"
      },
      {
        "citation": "2016 TCC 77",
        "name": "Turner v. The Queen",
        "date": "2016-03-31",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/143278/index.do"
      },
      {
        "citation": "2016 TCC 10",
        "name": "Green v. The Queen",
        "date": "2016-01-10",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/127577/index.do"
      },
      {
        "citation": "2015 TCC 207",
        "name": "Hatt v. The Queen",
        "date": "2015-08-18",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/111396/index.do"
      }
    ],
    "117.1": [
      {
        "citation": "2020 TCC 93",
        "name": "Mamdani Family Trust v. The Queen",
        "date": "2020-08-26",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/484615/index.do"
      },
      {
        "citation": "2018 TCC 26",
        "name": "Ngai v. The Queen",
        "date": "2018-01-25",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/305681/index.do"
      },
      {
        "citation": "2016 TCC 92",
        "name": "Post v. The Queen",
        "date": "2016-04-13",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/143686/index.do"
      },
      {
        "citation": "2013 TCC 292",
        "name": "Severinov v. The Queen",
        "date": "2013-09-18",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/62878/index.do"
      },
      {
        "citation": "2012 TCC 180",
        "name": "D'Elia v. The Queen",
        "date": "2012-05-30",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/30819/index.do"
      },
      {
        "citation": "2008 TCC 60",
        "name": "Pellerin v. The Queen",
        "date": "2008-02-07",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/28473/index.do"
      }
    ],
    "122.7": [
      {
        "citation": "2026 TCC 49",
        "name": "Bouchard v. The King",
        "date": "2026-03-15",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521599/index.do"
      },
      {
        "citation": "2024 TCC 34",
        "name": "Prospera Credit Union v. The King",
        "date": "2024-03-12",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521239/index.do"
      },
      {
        "citation": "2023 TCC 17",
        "name": "Canadian Western Trust Company v. The King",
        "date": "2023-02-05",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521057/index.do"
      },
      {
        "citation": "2022 TCC 20",
        "name": "Fyfe v. The Queen",
        "date": "2022-02-15",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/520903/index.do"
      },
      {
        "citation": "2020 TCC 81",
        "name": "Fono v. The Queen",
        "date": "2020-08-05",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/483652/index.do"
      },
      {
        "citation": "2020 TCC 71",
        "name": "Contact Lens King Inc. v. The Queen",
        "date": "2020-07-27",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/483060/index.do"
      }
    ],
    "257": [
      {
        "citation": "2026 TCC 147",
        "name": "Asadi v. The King",
        "date": "2026-08-09",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521684/index.do"
      },
      {
        "citation": "2026 TCC 71",
        "name": "Zhang v. The King",
        "date": "2026-04-30",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/521619/index.do"
      },
      {
        "citation": "2020 TCC 92",
        "name": "Rogers Enterprises (2015) Inc. v. The Queen",
        "date": "2020-08-26",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/484573/index.do"
      },
      {
        "citation": "2019 TCC 60",
        "name": "Villa Ste-Rose Inc. v. The Queen",
        "date": "2019-03-14",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/365828/index.do"
      },
      {
        "citation": "2015 TCC 169",
        "name": "Grondin v. The Queen",
        "date": "2015-07-02",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/110630/index.do"
      },
      {
        "citation": "2010 TCC 53",
        "name": "The Ottawa Hospital Corporation v. The Queen",
        "date": "2010-01-28",
        "url": "https://decision.tcc-cci.gc.ca/tcc-cci/decisions/en/item/29621/index.do"
      }
    ]
  },
  "paramsCwb": {
    "metadata": {
      "statute": "Income Tax Act, R.S.C. 1985, c. 1 (5th Supp.)",
      "provisions": [
        "ITA s. 122.7(1), (1.2), (2), (3), (4)",
        {
          "ITA s. 122.72(1) (Provincial/Territorial reconfiguration agreements": "AB, QC, NU)"
        },
        "ITA s. 117.1(1)(b.1), (3) (CWB annual CPI indexation from 2021 statutory base)"
      ],
      "official_sources": [
        "CRA Schedule 6 (Form 5000-S6, 2024 & 2025 editions)",
        "CRA RC201 Canada Workers Benefit Chart & Indexation Table (2024, 2025, 2026)"
      ]
    },
    "statutory_unindexed_base_2021": {
      "work_floor_basic_dollars": 3000,
      "work_floor_disability_dollars": 1150,
      "phase_in_rate_bps": 2700,
      "phase_out_rate_bps": 1500,
      "phase_out_dual_disability_bps": 750,
      "max_single_base_dollars": 1395,
      "max_family_base_dollars": 2403,
      "max_disability_base_dollars": 720,
      "phase_out_single_base_dollars": 22944,
      "phase_out_family_base_dollars": 26177,
      "secondary_earner_base_dollars": 14000
    },
    "federal_standard_schedule_by_year": {
      "2024": {
        "work_floor_basic_dollars": 3000,
        "work_floor_disability_dollars": 1150,
        "phase_in_rate_bps": 2700,
        "phase_out_rate_bps": 1500,
        "phase_out_dual_disability_bps": 750,
        "max_single_dollars": 1590,
        "max_family_dollars": 2739,
        "max_disability_dollars": 821,
        "phase_out_single_dollars": 26149,
        "phase_out_family_dollars": 29833,
        "secondary_earner_exemption_dollars": 15955,
        "sched6_disability_threshold_single_dollars": 36748,
        "sched6_disability_threshold_family_dollars": 48091,
        "source_ref": "CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024"
      },
      "2025": {
        "work_floor_basic_dollars": 3000,
        "work_floor_disability_dollars": 1150,
        "phase_in_rate_bps": 2700,
        "phase_out_rate_bps": 1500,
        "phase_out_dual_disability_bps": 750,
        "max_single_dollars": 1633,
        "max_family_dollars": 2813,
        "max_disability_dollars": 843,
        "phase_out_single_dollars": 26855,
        "phase_out_family_dollars": 30639,
        "secondary_earner_exemption_dollars": 16386,
        "sched6_disability_threshold_single_dollars": 37740,
        "sched6_disability_threshold_family_dollars": 49391,
        "source_ref": "CRA Schedule 6 (5000-S6-25e) & CRA Indexation Chart 2025"
      },
      "2026": {
        "work_floor_basic_dollars": 3000,
        "work_floor_disability_dollars": 1150,
        "phase_in_rate_bps": 2700,
        "phase_out_rate_bps": 1500,
        "phase_out_dual_disability_bps": 750,
        "max_single_dollars": 1665,
        "max_family_dollars": 2869,
        "max_disability_dollars": 860,
        "phase_out_single_dollars": 27392,
        "phase_out_family_dollars": 31252,
        "secondary_earner_exemption_dollars": 16714,
        "sched6_disability_threshold_single_dollars": 38492,
        "sched6_disability_threshold_family_dollars": 50379,
        "source_ref": "CRA Indexation Chart 2026 (+2.0% CPI chained under ITA s. 117.1(1))"
      }
    },
    "provincial_reconfigurations_2025": {
      "AB": {
        "work_floor_basic_dollars": 2760,
        "work_floor_disability_dollars": 1150,
        "phase_in_rate_bps": 2700,
        "phase_out_rate_bps": 1500,
        "phase_out_dual_disability_bps": 750,
        "max_single_dollars": 1681,
        "max_family_dollars": 2856,
        "max_disability_dollars": 843,
        "phase_out_single_dollars": 26619,
        "phase_out_family_dollars": 31192,
        "secondary_earner_exemption_dollars": 16386,
        "sched6_disability_threshold_single_dollars": 37826,
        "sched6_disability_threshold_family_dollars": 50232,
        "source_ref": "CRA 5009-S6 (Alberta Schedule 6, 2025; upper cutoffs $37,826 single / $50,232 family)"
      },
      "NU": {
        "work_floor_basic_dollars": 3000,
        "work_floor_disability_dollars": 3000,
        "phase_in_rate_bps": 1200,
        "phase_out_rate_bps": 900,
        "phase_out_dual_disability_bps": 450,
        "max_single_dollars": 3251,
        "max_family_dollars": 3251,
        "max_disability_dollars": 843,
        "phase_out_single_dollars": 31245,
        "phase_out_family_dollars": 31243,
        "secondary_earner_exemption_dollars": 16386,
        "sched6_disability_threshold_single_dollars": 67367,
        "sched6_disability_threshold_family_dollars": 67365,
        "source_ref": "CRA 5014-S6 (Nunavut Schedule 6, 2025; extended high-cost-of-living phase-out ~$67,365)"
      },
      "QC": {
        "work_floor_basic_dollars": 2400,
        "work_floor_disability_dollars": 1200,
        "phase_in_rate_bps": 3100,
        "phase_out_rate_bps": 2000,
        "phase_out_dual_disability_bps": 1000,
        "max_single_dollars": 3768,
        "max_family_dollars": 5874,
        "max_disability_dollars": 843,
        "phase_out_single_dollars": 14390,
        "phase_out_family_dollars": 22134,
        "secondary_earner_exemption_dollars": 16386,
        "sched6_disability_threshold_single_dollars": 33230,
        "sched6_disability_threshold_family_dollars": 51504,
        "source_ref": "CRA 5005-S6 (Quebec Schedule 6, 2025; coordinated with Quebec Work Premium, single no-child cutoff ~$33,230)"
      }
    }
  },
  "params117": {
    "metadata": {
      "statute": "Income Tax Act, R.S.C. 1985, c. 1 (5th Supp.)",
      "provisions": [
        "ITA s. 117(2) (as amended by Making Life More Affordable for Canadians Act, S.C. 2026, c. 2, s. 2)",
        "ITA s. 117.1(1), (3) (annual CPI indexation & whole-dollar rounding)"
      ],
      "official_sources": [
        "CRA Indexation Adjustment for Personal Income Tax and Benefit Amounts (canada.ca, 2024-2026)",
        "CRA T4127 Payroll Deductions Formulas (119th, 120th, 121st editions)"
      ]
    },
    "cpi_indexation_factors_milli": {
      "2022": 1024,
      "2023": 1063,
      "2024": 1047,
      "2025": 1027,
      "2026": 1020
    },
    "federal_brackets": {
      "2024": {
        "lowest_rate_bps": 1500,
        "rate2_bps": 2050,
        "rate3_bps": 2600,
        "rate4_bps": 2900,
        "rate5_bps": 3300,
        "threshold1_dollars": 55867,
        "threshold2_dollars": 111733,
        "threshold3_dollars": 173205,
        "threshold4_dollars": 246752,
        "bpa_min_dollars": 14156,
        "bpa_max_dollars": 15705,
        "source_ref": "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024"
      },
      "2025": {
        "lowest_rate_bps": 1450,
        "rate2_bps": 2050,
        "rate3_bps": 2600,
        "rate4_bps": 2900,
        "rate5_bps": 3300,
        "threshold1_dollars": 57375,
        "threshold2_dollars": 114750,
        "threshold3_dollars": 177882,
        "threshold4_dollars": 253414,
        "bpa_min_dollars": 14538,
        "bpa_max_dollars": 16129,
        "source_ref": "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3)"
      },
      "2026": {
        "lowest_rate_bps": 1400,
        "rate2_bps": 2050,
        "rate3_bps": 2600,
        "rate4_bps": 2900,
        "rate5_bps": 3300,
        "threshold1_dollars": 58523,
        "threshold2_dollars": 117045,
        "threshold3_dollars": 181440,
        "threshold4_dollars": 258482,
        "bpa_min_dollars": 14829,
        "bpa_max_dollars": 16452,
        "source_ref": "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2)"
      }
    }
  },
  "graph": {
    "nodes": [
      {
        "id": "clause:111",
        "nodeType": "Clause",
        "label": "ITA s. 111",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296874",
        "limsIdFr": "289444"
      },
      {
        "id": "clause:111(1)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296876",
        "limsIdFr": "289446"
      },
      {
        "id": "clause:111(1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296877",
        "limsIdFr": "289447"
      },
      {
        "id": "clause:111(1)(a.1)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(a.1)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "1480045",
        "limsIdFr": "1466878"
      },
      {
        "id": "clause:111(1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296879",
        "limsIdFr": "289449"
      },
      {
        "id": "clause:111(1)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(c)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296881",
        "limsIdFr": "289451"
      },
      {
        "id": "clause:111(1)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(d)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296883",
        "limsIdFr": "289453"
      },
      {
        "id": "clause:111(1)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1)(e)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296885",
        "limsIdFr": "289455"
      },
      {
        "id": "clause:111(1.1)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1.1)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296897",
        "limsIdFr": "289462"
      },
      {
        "id": "clause:111(1.1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1.1)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296899",
        "limsIdFr": "289464"
      },
      {
        "id": "clause:111(1.1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1.1)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296907",
        "limsIdFr": "289472"
      },
      {
        "id": "clause:111(1.1)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 111(1.1)(c)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296914",
        "limsIdFr": "289478"
      },
      {
        "id": "clause:111(10)",
        "nodeType": "Clause",
        "label": "ITA s. 111(10)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297078",
        "limsIdFr": "289642"
      },
      {
        "id": "clause:111(10)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(10)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297080",
        "limsIdFr": "289644"
      },
      {
        "id": "clause:111(10)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(10)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297086",
        "limsIdFr": "289650"
      },
      {
        "id": "clause:111(11)",
        "nodeType": "Clause",
        "label": "ITA s. 111(11)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297087",
        "limsIdFr": "289651"
      },
      {
        "id": "clause:111(11)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(11)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297089",
        "limsIdFr": "289653"
      },
      {
        "id": "clause:111(11)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(11)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297090",
        "limsIdFr": "289654"
      },
      {
        "id": "clause:111(12)",
        "nodeType": "Clause",
        "label": "ITA s. 111(12)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297091",
        "limsIdFr": "289655"
      },
      {
        "id": "clause:111(12)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(12)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297093",
        "limsIdFr": "289657"
      },
      {
        "id": "clause:111(12)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(12)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297099",
        "limsIdFr": "289663"
      },
      {
        "id": "clause:111(2)",
        "nodeType": "Clause",
        "label": "ITA s. 111(2)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296915",
        "limsIdFr": "289479"
      },
      {
        "id": "clause:111(2)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(2)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296917",
        "limsIdFr": "289481"
      },
      {
        "id": "clause:111(2)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(2)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "1568888",
        "limsIdFr": "1556637"
      },
      {
        "id": "clause:111(3)",
        "nodeType": "Clause",
        "label": "ITA s. 111(3)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296929",
        "limsIdFr": "289493"
      },
      {
        "id": "clause:111(3)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(3)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296931",
        "limsIdFr": "289495"
      },
      {
        "id": "clause:111(3)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(3)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296935",
        "limsIdFr": "289499"
      },
      {
        "id": "clause:111(4)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296942",
        "limsIdFr": "289506"
      },
      {
        "id": "clause:111(4)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296944",
        "limsIdFr": "289508"
      },
      {
        "id": "clause:111(4)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296945",
        "limsIdFr": "289509"
      },
      {
        "id": "clause:111(4)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(c)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296946",
        "limsIdFr": "289510"
      },
      {
        "id": "clause:111(4)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(d)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296947",
        "limsIdFr": "289511"
      },
      {
        "id": "clause:111(4)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(e)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296948",
        "limsIdFr": "289512"
      },
      {
        "id": "clause:111(4)(f)",
        "nodeType": "Clause",
        "label": "ITA s. 111(4)(f)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296956",
        "limsIdFr": "289520"
      },
      {
        "id": "clause:111(5)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296957",
        "limsIdFr": "289521"
      },
      {
        "id": "clause:111(5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296959",
        "limsIdFr": "289523"
      },
      {
        "id": "clause:111(5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296964",
        "limsIdFr": "289528"
      },
      {
        "id": "clause:111(5.01)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.01)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "1480057",
        "limsIdFr": "1466884"
      },
      {
        "id": "clause:111(5.1)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.1)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296969",
        "limsIdFr": "289533"
      },
      {
        "id": "clause:111(5.1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.1)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296971",
        "limsIdFr": "289535"
      },
      {
        "id": "clause:111(5.1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.1)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296972",
        "limsIdFr": "289536"
      },
      {
        "id": "clause:111(5.2)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.2)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296974",
        "limsIdFr": "289538"
      },
      {
        "id": "clause:111(5.3)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.3)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296975",
        "limsIdFr": "289539"
      },
      {
        "id": "clause:111(5.3)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.3)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296977",
        "limsIdFr": "289541"
      },
      {
        "id": "clause:111(5.3)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.3)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296978",
        "limsIdFr": "289542"
      },
      {
        "id": "clause:111(5.4)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.4)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296983",
        "limsIdFr": "289547"
      },
      {
        "id": "clause:111(5.4)(111(5.4)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.4)(111(5.4)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296985",
        "limsIdFr": ""
      },
      {
        "id": "clause:111(5.4)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.4)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296986",
        "limsIdFr": "289550"
      },
      {
        "id": "clause:111(5.5)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.5)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296988",
        "limsIdFr": "289552"
      },
      {
        "id": "clause:111(5.5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.5)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296990",
        "limsIdFr": "289554"
      },
      {
        "id": "clause:111(5.5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(5.5)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296991",
        "limsIdFr": "289555"
      },
      {
        "id": "clause:111(6)",
        "nodeType": "Clause",
        "label": "ITA s. 111(6)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296994",
        "limsIdFr": "289558"
      },
      {
        "id": "clause:111(7)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296996",
        "limsIdFr": "289560"
      },
      {
        "id": "clause:111(7.1) to (7.2)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.1) to (7.2)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296998",
        "limsIdFr": ""
      },
      {
        "id": "clause:111(7.3)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.3)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "296999",
        "limsIdFr": "289563"
      },
      {
        "id": "clause:111(7.4)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.4)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "1309958",
        "limsIdFr": "1300410"
      },
      {
        "id": "clause:111(7.5)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.5)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297003",
        "limsIdFr": "289567"
      },
      {
        "id": "clause:111(7.5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.5)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297005",
        "limsIdFr": "289569"
      },
      {
        "id": "clause:111(7.5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(7.5)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297006",
        "limsIdFr": "289570"
      },
      {
        "id": "clause:111(8)",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297007",
        "limsIdFr": "289571"
      },
      {
        "id": "clause:111(8)[\"exchange rate\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"exchange rate\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297009",
        "limsIdFr": "289636"
      },
      {
        "id": "clause:111(8)[\"farm loss\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"farm loss\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297010",
        "limsIdFr": "289574"
      },
      {
        "id": "clause:111(8)[\"foreign currency debt\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"foreign currency debt\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297020",
        "limsIdFr": "289573"
      },
      {
        "id": "clause:111(8)[\"net capital loss\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"net capital loss\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297021",
        "limsIdFr": "289601"
      },
      {
        "id": "clause:111(8)[\"non-capital loss\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"non-capital loss\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297031",
        "limsIdFr": "289584"
      },
      {
        "id": "clause:111(8)[\"pre-1986 capital loss balance\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"pre-1986 capital loss balance\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297048",
        "limsIdFr": "289611"
      },
      {
        "id": "clause:111(8)[\"restricted interest and financing expense\"]",
        "nodeType": "Clause",
        "label": "ITA s. 111(8)[\"restricted interest and financing expense\"]",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "1480060",
        "limsIdFr": "1466896"
      },
      {
        "id": "clause:111(9)",
        "nodeType": "Clause",
        "label": "ITA s. 111(9)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297073",
        "limsIdFr": "289637"
      },
      {
        "id": "clause:111(9)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 111(9)(a)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297075",
        "limsIdFr": "289639"
      },
      {
        "id": "clause:111(9)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 111(9)(b)",
        "section": "111",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L1_structural",
        "limsIdEn": "297076",
        "limsIdFr": "289640"
      },
      {
        "id": "clause:117",
        "nodeType": "Clause",
        "label": "ITA s. 117",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297736",
        "limsIdFr": "290279"
      },
      {
        "id": "clause:117(1)",
        "nodeType": "Clause",
        "label": "ITA s. 117(1)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297738",
        "limsIdFr": "290281"
      },
      {
        "id": "clause:117(2)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559095",
        "limsIdFr": "1547167"
      },
      {
        "id": "clause:117(2)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)(a)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559097",
        "limsIdFr": "1547169"
      },
      {
        "id": "clause:117(2)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)(b)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559098",
        "limsIdFr": "1547170"
      },
      {
        "id": "clause:117(2)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)(c)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559099",
        "limsIdFr": "1547171"
      },
      {
        "id": "clause:117(2)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)(d)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559100",
        "limsIdFr": "1547172"
      },
      {
        "id": "clause:117(2)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2)(e)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1559101",
        "limsIdFr": "1547173"
      },
      {
        "id": "clause:117(2.1)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2.1)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416045",
        "limsIdFr": "1405588"
      },
      {
        "id": "clause:117(2.1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2.1)(a)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416047",
        "limsIdFr": "1405590"
      },
      {
        "id": "clause:117(2.1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117(2.1)(b)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416048",
        "limsIdFr": "1405591"
      },
      {
        "id": "clause:117(3)",
        "nodeType": "Clause",
        "label": "ITA s. 117(3)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297748",
        "limsIdFr": "290291"
      },
      {
        "id": "clause:117(3)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117(3)(a)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297750",
        "limsIdFr": "290293"
      },
      {
        "id": "clause:117(3)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117(3)(b)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297751",
        "limsIdFr": "290294"
      },
      {
        "id": "clause:117(6)",
        "nodeType": "Clause",
        "label": "ITA s. 117(6)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297755",
        "limsIdFr": "290298"
      },
      {
        "id": "clause:117(7)",
        "nodeType": "Clause",
        "label": "ITA s. 117(7)",
        "section": "117",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297756",
        "limsIdFr": "290299"
      },
      {
        "id": "clause:117.1",
        "nodeType": "Clause",
        "label": "ITA s. 117.1",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297760",
        "limsIdFr": "290303"
      },
      {
        "id": "clause:117.1(1)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(1)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297762",
        "limsIdFr": "290305"
      },
      {
        "id": "clause:117.1(1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(1)(a)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309976",
        "limsIdFr": ""
      },
      {
        "id": "clause:117.1(1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(1)(b)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297764",
        "limsIdFr": ""
      },
      {
        "id": "clause:117.1(1.1)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(1.1)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297772",
        "limsIdFr": "290310"
      },
      {
        "id": "clause:117.1(2)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309977",
        "limsIdFr": "1300416"
      },
      {
        "id": "clause:117.1(2)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(a)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309979",
        "limsIdFr": "1300418"
      },
      {
        "id": "clause:117.1(2)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(b)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309980",
        "limsIdFr": "1300419"
      },
      {
        "id": "clause:117.1(2)(b.1)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(b.1)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1589870",
        "limsIdFr": "1577827"
      },
      {
        "id": "clause:117.1(2)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(c)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1568910",
        "limsIdFr": "1556659"
      },
      {
        "id": "clause:117.1(2)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(d)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309982",
        "limsIdFr": "1300421"
      },
      {
        "id": "clause:117.1(2)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(e)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309983",
        "limsIdFr": "1300422"
      },
      {
        "id": "clause:117.1(2)(f)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(f)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309984",
        "limsIdFr": "1300423"
      },
      {
        "id": "clause:117.1(2)(g)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(g)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309985",
        "limsIdFr": "1300424"
      },
      {
        "id": "clause:117.1(2)(h)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(h)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309986",
        "limsIdFr": "1300425"
      },
      {
        "id": "clause:117.1(2)(i)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(i)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309987",
        "limsIdFr": "1300426"
      },
      {
        "id": "clause:117.1(2)(j)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(j)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309988",
        "limsIdFr": "1300427"
      },
      {
        "id": "clause:117.1(2)(k)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(k)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309989",
        "limsIdFr": "1300428"
      },
      {
        "id": "clause:117.1(2)(l)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(l)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309990",
        "limsIdFr": "1300429"
      },
      {
        "id": "clause:117.1(2)(m)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(m)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309991",
        "limsIdFr": "1300430"
      },
      {
        "id": "clause:117.1(2)(m.1)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(m.1)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1556117",
        "limsIdFr": "1544821"
      },
      {
        "id": "clause:117.1(2)(n)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(n)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309992",
        "limsIdFr": "1300431"
      },
      {
        "id": "clause:117.1(2)(o)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(o)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309993",
        "limsIdFr": "1300432"
      },
      {
        "id": "clause:117.1(2)(p)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(p)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309994",
        "limsIdFr": "1300433"
      },
      {
        "id": "clause:117.1(2)(q)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(q)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309995",
        "limsIdFr": "1300434"
      },
      {
        "id": "clause:117.1(2)(r)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(r)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309996",
        "limsIdFr": "1300435"
      },
      {
        "id": "clause:117.1(2)(s)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(s)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309997",
        "limsIdFr": "1300436"
      },
      {
        "id": "clause:117.1(2)(t)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(2)(t)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "1309998",
        "limsIdFr": "1300437"
      },
      {
        "id": "clause:117.1(3)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(3)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297774",
        "limsIdFr": "290312"
      },
      {
        "id": "clause:117.1(4)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(4)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297776",
        "limsIdFr": "290314"
      },
      {
        "id": "clause:117.1(4)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(4)(a)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297778",
        "limsIdFr": "290316"
      },
      {
        "id": "clause:117.1(4)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(4)(b)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297779",
        "limsIdFr": "290317"
      },
      {
        "id": "clause:117.1(4)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 117.1(4)(c)",
        "section": "117.1",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L1_structural",
        "limsIdEn": "297780",
        "limsIdFr": "290318"
      },
      {
        "id": "clause:118",
        "nodeType": "Clause",
        "label": "ITA s. 118",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297783",
        "limsIdFr": "290321"
      },
      {
        "id": "clause:118(1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297785",
        "limsIdFr": "290323"
      },
      {
        "id": "clause:118(1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297790",
        "limsIdFr": "290324"
      },
      {
        "id": "clause:118(1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297800",
        "limsIdFr": "290332"
      },
      {
        "id": "clause:118(1)(b.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(b.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297821",
        "limsIdFr": "290348"
      },
      {
        "id": "clause:118(1)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(c)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1310011",
        "limsIdFr": "1300445"
      },
      {
        "id": "clause:118(1)(c.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(c.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297831",
        "limsIdFr": "290358"
      },
      {
        "id": "clause:118(1)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(d)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297832",
        "limsIdFr": "290359"
      },
      {
        "id": "clause:118(1)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)(e)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297842",
        "limsIdFr": "290368"
      },
      {
        "id": "clause:118(1)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297788",
        "limsIdFr": ""
      },
      {
        "id": "clause:118(1)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(1)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297789",
        "limsIdFr": ""
      },
      {
        "id": "clause:118(1.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(1.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1310014",
        "limsIdFr": "1300447"
      },
      {
        "id": "clause:118(1.1)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(1.1)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1310018",
        "limsIdFr": "1300451"
      },
      {
        "id": "clause:118(1.1)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(1.1)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1310019",
        "limsIdFr": "1300452"
      },
      {
        "id": "clause:118(10)",
        "nodeType": "Clause",
        "label": "ITA s. 118(10)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297924",
        "limsIdFr": "290449"
      },
      {
        "id": "clause:118(10)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(10)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297928",
        "limsIdFr": "290453"
      },
      {
        "id": "clause:118(10)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(10)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297929",
        "limsIdFr": "290454"
      },
      {
        "id": "clause:118(11)",
        "nodeType": "Clause",
        "label": "ITA s. 118(11)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1569089",
        "limsIdFr": "1558341"
      },
      {
        "id": "clause:118(11)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(11)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1569093",
        "limsIdFr": "1558345"
      },
      {
        "id": "clause:118(11)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(11)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1569100",
        "limsIdFr": "1558352"
      },
      {
        "id": "clause:118(11)[C]",
        "nodeType": "Clause",
        "label": "ITA s. 118(11)[C]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1569101",
        "limsIdFr": "1558353"
      },
      {
        "id": "clause:118(11)[D]",
        "nodeType": "Clause",
        "label": "ITA s. 118(11)[D]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "1569102",
        "limsIdFr": "1558354"
      },
      {
        "id": "clause:118(2)",
        "nodeType": "Clause",
        "label": "ITA s. 118(2)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297844",
        "limsIdFr": "290370"
      },
      {
        "id": "clause:118(2)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(2)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297848",
        "limsIdFr": "290374"
      },
      {
        "id": "clause:118(2)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(2)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297849",
        "limsIdFr": "290375"
      },
      {
        "id": "clause:118(3)",
        "nodeType": "Clause",
        "label": "ITA s. 118(3)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297850",
        "limsIdFr": "290376"
      },
      {
        "id": "clause:118(3)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 118(3)[A]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297854",
        "limsIdFr": "290380"
      },
      {
        "id": "clause:118(3)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 118(3)[B]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297855",
        "limsIdFr": "290381"
      },
      {
        "id": "clause:118(3.1) and (3.2)",
        "nodeType": "Clause",
        "label": "ITA s. 118(3.1) and (3.2)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297860",
        "limsIdFr": ""
      },
      {
        "id": "clause:118(3.3)",
        "nodeType": "Clause",
        "label": "ITA s. 118(3.3)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297861",
        "limsIdFr": "290387"
      },
      {
        "id": "clause:118(4)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297862",
        "limsIdFr": "290388"
      },
      {
        "id": "clause:118(4)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297864",
        "limsIdFr": "290390"
      },
      {
        "id": "clause:118(4)(a.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(a.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297865",
        "limsIdFr": "290391"
      },
      {
        "id": "clause:118(4)(a.2)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(a.2)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297866",
        "limsIdFr": "290392"
      },
      {
        "id": "clause:118(4)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297867",
        "limsIdFr": "290393"
      },
      {
        "id": "clause:118(4)(b.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(b.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297868",
        "limsIdFr": "290394"
      },
      {
        "id": "clause:118(4)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(c)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297869",
        "limsIdFr": "290395"
      },
      {
        "id": "clause:118(4)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(d)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297870",
        "limsIdFr": "290396"
      },
      {
        "id": "clause:118(4)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 118(4)(e)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297873",
        "limsIdFr": "290399"
      },
      {
        "id": "clause:118(5)",
        "nodeType": "Clause",
        "label": "ITA s. 118(5)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297874",
        "limsIdFr": "290400"
      },
      {
        "id": "clause:118(5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(5)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297876",
        "limsIdFr": "290402"
      },
      {
        "id": "clause:118(5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(5)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297877",
        "limsIdFr": "290403"
      },
      {
        "id": "clause:118(5.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(5.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297878",
        "limsIdFr": "290404"
      },
      {
        "id": "clause:118(6)",
        "nodeType": "Clause",
        "label": "ITA s. 118(6)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297880",
        "limsIdFr": "290406"
      },
      {
        "id": "clause:118(6)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(6)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297882",
        "limsIdFr": "290408"
      },
      {
        "id": "clause:118(6)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(6)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297883",
        "limsIdFr": "290409"
      },
      {
        "id": "clause:118(7)",
        "nodeType": "Clause",
        "label": "ITA s. 118(7)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297884",
        "limsIdFr": "290410"
      },
      {
        "id": "clause:118(7)[\"eligible pension income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 118(7)[\"eligible pension income\"]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297886",
        "limsIdFr": "290426"
      },
      {
        "id": "clause:118(7)[\"pension income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 118(7)[\"pension income\"]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297889",
        "limsIdFr": "290412"
      },
      {
        "id": "clause:118(7)[\"qualified pension income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 118(7)[\"qualified pension income\"]",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297900",
        "limsIdFr": "290423"
      },
      {
        "id": "clause:118(8)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297903",
        "limsIdFr": "290429"
      },
      {
        "id": "clause:118(8)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297905",
        "limsIdFr": "290431"
      },
      {
        "id": "clause:118(8)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297906",
        "limsIdFr": "290432"
      },
      {
        "id": "clause:118(8)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(c)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297907",
        "limsIdFr": "290433"
      },
      {
        "id": "clause:118(8)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(d)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297908",
        "limsIdFr": "290434"
      },
      {
        "id": "clause:118(8)(e)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(e)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297912",
        "limsIdFr": "290437"
      },
      {
        "id": "clause:118(8)(f)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8)(f)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297913",
        "limsIdFr": "290438"
      },
      {
        "id": "clause:118(8.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297916",
        "limsIdFr": "290441"
      },
      {
        "id": "clause:118(8.1)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8.1)(a)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297918",
        "limsIdFr": "290443"
      },
      {
        "id": "clause:118(8.1)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8.1)(b)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297919",
        "limsIdFr": "290444"
      },
      {
        "id": "clause:118(8.1)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 118(8.1)(c)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297920",
        "limsIdFr": "290445"
      },
      {
        "id": "clause:118(9)",
        "nodeType": "Clause",
        "label": "ITA s. 118(9)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297921",
        "limsIdFr": "290446"
      },
      {
        "id": "clause:118(9.1)",
        "nodeType": "Clause",
        "label": "ITA s. 118(9.1)",
        "section": "118",
        "navCluster": "Rates, CPI Indexation & Credits",
        "fidelity": "L0_anchored",
        "limsIdEn": "297922",
        "limsIdFr": "290447"
      },
      {
        "id": "clause:12.4",
        "nodeType": "Clause",
        "label": "ITA s. 12.4",
        "section": "12.4",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L0_anchored",
        "limsIdEn": "280791",
        "limsIdFr": "273915"
      },
      {
        "id": "clause:12.4(a)",
        "nodeType": "Clause",
        "label": "ITA s. 12.4(a)",
        "section": "12.4",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L0_anchored",
        "limsIdEn": "280793",
        "limsIdFr": "273917"
      },
      {
        "id": "clause:12.4(b)",
        "nodeType": "Clause",
        "label": "ITA s. 12.4(b)",
        "section": "12.4",
        "navCluster": "Business Inclusions & Loss Carryforwards",
        "fidelity": "L0_anchored",
        "limsIdEn": "280795",
        "limsIdFr": "273918"
      },
      {
        "id": "clause:122.7",
        "nodeType": "Clause",
        "label": "ITA s. 122.7",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299726",
        "limsIdFr": "292209"
      },
      {
        "id": "clause:122.7(1)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299728",
        "limsIdFr": "292211"
      },
      {
        "id": "clause:122.7(1)[\"adjusted net income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"adjusted net income\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299729",
        "limsIdFr": "292232"
      },
      {
        "id": "clause:122.7(1)[\"cohabiting spouse or common-law partner\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"cohabiting spouse or common-law partner\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299733",
        "limsIdFr": "292213"
      },
      {
        "id": "clause:122.7(1)[\"designated educational institution\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"designated educational institution\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299734",
        "limsIdFr": "292215"
      },
      {
        "id": "clause:122.7(1)[\"eligible dependant\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"eligible dependant\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299735",
        "limsIdFr": "292224"
      },
      {
        "id": "clause:122.7(1)[\"eligible individual\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"eligible individual\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299739",
        "limsIdFr": "292216"
      },
      {
        "id": "clause:122.7(1)[\"eligible spouse\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"eligible spouse\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299743",
        "limsIdFr": "292212"
      },
      {
        "id": "clause:122.7(1)[\"ineligible individual\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"ineligible individual\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299744",
        "limsIdFr": "292220"
      },
      {
        "id": "clause:122.7(1)[\"return of income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"return of income\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299748",
        "limsIdFr": "292214"
      },
      {
        "id": "clause:122.7(1)[\"working income\"]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1)[\"working income\"]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299749",
        "limsIdFr": "292228"
      },
      {
        "id": "clause:122.7(1.1)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1.1)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299753",
        "limsIdFr": "292236"
      },
      {
        "id": "clause:122.7(1.2)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1.2)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1367299",
        "limsIdFr": "1356508"
      },
      {
        "id": "clause:122.7(1.3)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1.3)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L2_diffTested",
        "limsIdEn": "1310098",
        "limsIdFr": "1300486"
      },
      {
        "id": "clause:122.7(1.3)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1.3)(a)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310100",
        "limsIdFr": "1300488"
      },
      {
        "id": "clause:122.7(1.3)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(1.3)(b)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310103",
        "limsIdFr": "1300491"
      },
      {
        "id": "clause:122.7(10)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(10)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299798",
        "limsIdFr": "292281"
      },
      {
        "id": "clause:122.7(10)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(10)(a)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299800",
        "limsIdFr": "292283"
      },
      {
        "id": "clause:122.7(10)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(10)(b)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299801",
        "limsIdFr": "292284"
      },
      {
        "id": "clause:122.7(11)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(11)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299802",
        "limsIdFr": "292285"
      },
      {
        "id": "clause:122.7(11)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(11)(a)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299804",
        "limsIdFr": "292287"
      },
      {
        "id": "clause:122.7(11)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(11)(b)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299805",
        "limsIdFr": "292288"
      },
      {
        "id": "clause:122.7(12)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(12)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299806",
        "limsIdFr": "292289"
      },
      {
        "id": "clause:122.7(12)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(12)(a)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299808",
        "limsIdFr": "292291"
      },
      {
        "id": "clause:122.7(12)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(12)(b)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299809",
        "limsIdFr": "292292"
      },
      {
        "id": "clause:122.7(12)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(12)(c)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299810",
        "limsIdFr": "292293"
      },
      {
        "id": "clause:122.7(12)(d)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(12)(d)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299813",
        "limsIdFr": "292296"
      },
      {
        "id": "clause:122.7(2)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(2)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299755",
        "limsIdFr": "292238"
      },
      {
        "id": "clause:122.7(2)[A]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(2)[A]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310107",
        "limsIdFr": "1300498"
      },
      {
        "id": "clause:122.7(2)[B]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(2)[B]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310110",
        "limsIdFr": "1300501"
      },
      {
        "id": "clause:122.7(3)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(3)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299765",
        "limsIdFr": "292248"
      },
      {
        "id": "clause:122.7(3)[C]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(3)[C]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310114",
        "limsIdFr": "1300504"
      },
      {
        "id": "clause:122.7(3)[D]",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(3)[D]",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1310115",
        "limsIdFr": "1300505"
      },
      {
        "id": "clause:122.7(4)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(4)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1416069",
        "limsIdFr": "1405612"
      },
      {
        "id": "clause:122.7(5)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(5)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299776",
        "limsIdFr": "292259"
      },
      {
        "id": "clause:122.7(5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(5)(a)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299778",
        "limsIdFr": "292261"
      },
      {
        "id": "clause:122.7(5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(5)(b)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "299779",
        "limsIdFr": "292262"
      },
      {
        "id": "clause:122.7(6)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(6)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1416070",
        "limsIdFr": "1405614"
      },
      {
        "id": "clause:122.7(7)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(7)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1416071",
        "limsIdFr": "1405615"
      },
      {
        "id": "clause:122.7(8)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(8)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1416072",
        "limsIdFr": "1405616"
      },
      {
        "id": "clause:122.7(9)",
        "nodeType": "Clause",
        "label": "ITA s. 122.7(9)",
        "section": "122.7",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L1_structural",
        "limsIdEn": "1416073",
        "limsIdFr": "1405617"
      },
      {
        "id": "clause:122.71",
        "nodeType": "Clause",
        "label": "ITA s. 122.71",
        "section": "122.71",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "299816",
        "limsIdFr": "292299"
      },
      {
        "id": "clause:122.72",
        "nodeType": "Clause",
        "label": "ITA s. 122.72",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416075",
        "limsIdFr": "1405618"
      },
      {
        "id": "clause:122.72(1)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(1)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416077",
        "limsIdFr": "1405620"
      },
      {
        "id": "clause:122.72(2)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(2)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416078",
        "limsIdFr": "1405621"
      },
      {
        "id": "clause:122.72(2)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(2)(a)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416080",
        "limsIdFr": "1405623"
      },
      {
        "id": "clause:122.72(2)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(2)(b)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416081",
        "limsIdFr": "1405624"
      },
      {
        "id": "clause:122.72(3)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(3)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416082",
        "limsIdFr": "1405625"
      },
      {
        "id": "clause:122.72(3)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(3)(a)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416084",
        "limsIdFr": "1405627"
      },
      {
        "id": "clause:122.72(3)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(3)(b)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416085",
        "limsIdFr": "1405628"
      },
      {
        "id": "clause:122.72(4)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(4)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416086",
        "limsIdFr": "1405629"
      },
      {
        "id": "clause:122.72(5)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(5)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416088",
        "limsIdFr": "1405631"
      },
      {
        "id": "clause:122.72(5)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(5)(a)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416090",
        "limsIdFr": "1405633"
      },
      {
        "id": "clause:122.72(5)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(5)(b)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416091",
        "limsIdFr": "1405634"
      },
      {
        "id": "clause:122.72(5)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(5)(c)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416092",
        "limsIdFr": "1405635"
      },
      {
        "id": "clause:122.72(6)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(6)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416093",
        "limsIdFr": "1405636"
      },
      {
        "id": "clause:122.72(6)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(6)(a)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416095",
        "limsIdFr": "1405638"
      },
      {
        "id": "clause:122.72(6)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(6)(b)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416096",
        "limsIdFr": "1405639"
      },
      {
        "id": "clause:122.72(6)(c)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(6)(c)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416097",
        "limsIdFr": "1405640"
      },
      {
        "id": "clause:122.72(7)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(7)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416098",
        "limsIdFr": "1405641"
      },
      {
        "id": "clause:122.72(7)(a)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(7)(a)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416100",
        "limsIdFr": "1405643"
      },
      {
        "id": "clause:122.72(7)(b)",
        "nodeType": "Clause",
        "label": "ITA s. 122.72(7)(b)",
        "section": "122.72",
        "navCluster": "Canada Workers Benefit (Subdivision a.2)",
        "fidelity": "L0_anchored",
        "limsIdEn": "1416101",
        "limsIdFr": "1405644"
      },
      {
        "id": "clause:257",
        "nodeType": "Clause",
        "label": "ITA s. 257",
        "section": "257",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "319519",
        "limsIdFr": "311262"
      },
      {
        "id": "clause:3",
        "nodeType": "Clause",
        "label": "ITA s. 3",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L2_diffTested",
        "limsIdEn": "279749",
        "limsIdFr": "272962"
      },
      {
        "id": "clause:3(a)",
        "nodeType": "Clause",
        "label": "ITA s. 3(a)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279751",
        "limsIdFr": "272964"
      },
      {
        "id": "clause:3(b)",
        "nodeType": "Clause",
        "label": "ITA s. 3(b)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279752",
        "limsIdFr": "272965"
      },
      {
        "id": "clause:3(c)",
        "nodeType": "Clause",
        "label": "ITA s. 3(c)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279758",
        "limsIdFr": "272970"
      },
      {
        "id": "clause:3(d)",
        "nodeType": "Clause",
        "label": "ITA s. 3(d)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279759",
        "limsIdFr": "272971"
      },
      {
        "id": "clause:3(e)",
        "nodeType": "Clause",
        "label": "ITA s. 3(e)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279761",
        "limsIdFr": "272973"
      },
      {
        "id": "clause:3(f)",
        "nodeType": "Clause",
        "label": "ITA s. 3(f)",
        "section": "3",
        "navCluster": "Income Aggregation & Algebraic Rules",
        "fidelity": "L1_structural",
        "limsIdEn": "279762",
        "limsIdFr": "272974"
      },
      {
        "id": "var:ita.s3.net_income",
        "nodeType": "Var",
        "label": "ita.s3.net_income",
        "section": "3",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L2_diffTested",
        "limsIdEn": "279749",
        "limsIdFr": "272962"
      },
      {
        "id": "var:ita.s111_8.non_capital_loss",
        "nodeType": "Var",
        "label": "ita.s111_8.non_capital_loss",
        "section": "111",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L1_structural",
        "limsIdEn": "297031",
        "limsIdFr": "289584"
      },
      {
        "id": "var:ita.s122_7.eligible_individual",
        "nodeType": "Var",
        "label": "ita.s122_7.eligible_individual",
        "section": "122.7",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299728",
        "limsIdFr": "292211"
      },
      {
        "id": "var:ita.s122_7_1_3.effective_family_ani",
        "nodeType": "Var",
        "label": "ita.s122_7_1_3.effective_family_ani",
        "section": "122.7",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L2_diffTested",
        "limsIdEn": "1310098",
        "limsIdFr": "1300486"
      },
      {
        "id": "var:ita.s122_7_2.basic_cwb",
        "nodeType": "Var",
        "label": "ita.s122_7_2.basic_cwb",
        "section": "122.7",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299755",
        "limsIdFr": "292238"
      },
      {
        "id": "var:ita.s122_7_3.disability_cwb",
        "nodeType": "Var",
        "label": "ita.s122_7_3.disability_cwb",
        "section": "122.7",
        "navCluster": "Formalized Statutory Variables",
        "fidelity": "L2_diffTested",
        "limsIdEn": "299765",
        "limsIdFr": "292248"
      },
      {
        "id": "form:T1_General:23600",
        "nodeType": "FormLine",
        "label": "T1_General 23600",
        "section": "Forms",
        "navCluster": "CRA Linked Form Graph",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "form:Form_T1A:Part_1_Line_D",
        "nodeType": "FormLine",
        "label": "Form_T1A Part_1_Line_D",
        "section": "Forms",
        "navCluster": "CRA Linked Form Graph",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "form:Schedule_6:Line_30",
        "nodeType": "FormLine",
        "label": "Schedule_6 Line_30",
        "section": "Forms",
        "navCluster": "CRA Linked Form Graph",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "form:Schedule_6:Line_42",
        "nodeType": "FormLine",
        "label": "Schedule_6 Line_42",
        "section": "Forms",
        "navCluster": "CRA Linked Form Graph",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s3_s111_8_complementary_slackness",
        "nodeType": "Theorem",
        "label": "s3_s111_8_complementary_slackness",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L1_structural",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s122_7_equal_working_income_claimant_asymmetry",
        "nodeType": "Theorem",
        "label": "s122_7_equal_working_income_claimant_asymmetry",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s122_7_2025_indexation_double_clawback_window",
        "nodeType": "Theorem",
        "label": "s122_7_2025_indexation_double_clawback_window",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s122_7_disability_requires_individual_working_income",
        "nodeType": "Theorem",
        "label": "s122_7_disability_requires_individual_working_income",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s122_7_ineligible_student_spouse_excludes_income",
        "nodeType": "Theorem",
        "label": "s122_7_ineligible_student_spouse_excludes_income",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      },
      {
        "id": "thm:s122_72_provincial_reconfiguration_spread_2025",
        "nodeType": "Theorem",
        "label": "s122_72_provincial_reconfiguration_spread_2025",
        "section": "Theorems",
        "navCluster": "Witnessed Finding Theorems",
        "fidelity": "L2_diffTested",
        "limsIdEn": "",
        "limsIdFr": ""
      }
    ],
    "edges": [
      {
        "source": "var:ita.s3.net_income",
        "target": "clause:3",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s111_8.non_capital_loss",
        "target": "clause:111(8)[\"non-capital loss\"]",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s3.net_income",
        "target": "var:ita.s111_8.non_capital_loss",
        "edgeType": "reads"
      },
      {
        "source": "var:ita.s122_7.eligible_individual",
        "target": "clause:122.7(1)",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s122_7_1_3.effective_family_ani",
        "target": "clause:122.7(1.3)",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s122_7.eligible_individual",
        "target": "var:ita.s122_7_1_3.effective_family_ani",
        "edgeType": "reads"
      },
      {
        "source": "var:ita.s122_7_2.basic_cwb",
        "target": "clause:122.7(2)",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s122_7.eligible_individual",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "reads"
      },
      {
        "source": "var:ita.s122_7_1_3.effective_family_ani",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "reads"
      },
      {
        "source": "var:ita.s122_7_3.disability_cwb",
        "target": "clause:122.7(3)",
        "edgeType": "anchors"
      },
      {
        "source": "var:ita.s122_7.eligible_individual",
        "target": "var:ita.s122_7_3.disability_cwb",
        "edgeType": "reads"
      },
      {
        "source": "var:ita.s122_7_1_3.effective_family_ani",
        "target": "var:ita.s122_7_3.disability_cwb",
        "edgeType": "reads"
      },
      {
        "source": "form:T1_General:23600",
        "target": "var:ita.s3.net_income",
        "edgeType": "refines"
      },
      {
        "source": "form:Form_T1A:Part_1_Line_D",
        "target": "var:ita.s111_8.non_capital_loss",
        "edgeType": "refines"
      },
      {
        "source": "form:Schedule_6:Line_30",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "refines"
      },
      {
        "source": "form:Schedule_6:Line_42",
        "target": "var:ita.s122_7_3.disability_cwb",
        "edgeType": "refines"
      },
      {
        "source": "thm:s3_s111_8_complementary_slackness",
        "target": "var:ita.s3.net_income",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s3_s111_8_complementary_slackness",
        "target": "var:ita.s111_8.non_capital_loss",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_equal_working_income_claimant_asymmetry",
        "target": "var:ita.s122_7.eligible_individual",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_equal_working_income_claimant_asymmetry",
        "target": "var:ita.s122_7_1_3.effective_family_ani",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_equal_working_income_claimant_asymmetry",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_2025_indexation_double_clawback_window",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_2025_indexation_double_clawback_window",
        "target": "var:ita.s122_7_3.disability_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_disability_requires_individual_working_income",
        "target": "var:ita.s122_7_3.disability_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_ineligible_student_spouse_excludes_income",
        "target": "var:ita.s122_7.eligible_individual",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_7_ineligible_student_spouse_excludes_income",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "thm:s122_72_provincial_reconfiguration_spread_2025",
        "target": "var:ita.s122_7_2.basic_cwb",
        "edgeType": "dependsOn"
      },
      {
        "source": "clause:31",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:31",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:55",
        "target": "clause:3",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:55",
        "target": "clause:3",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:66",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:66",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:67.5",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:67.5",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:74.2",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:74.2",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:80.03",
        "target": "clause:3",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:80.03",
        "target": "clause:3",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:26",
        "target": "clause:12.4",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:26",
        "target": "clause:12.4",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:12.4",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:12.4",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:13",
        "target": "clause:111",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:13",
        "target": "clause:111",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:53",
        "target": "clause:111",
        "edgeType": "modifies_subjectTo"
      },
      {
        "source": "clause:53",
        "target": "clause:111",
        "edgeType": "modifies_subjectTo"
      },
      {
        "source": "clause:66.8",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:66.8",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:87",
        "target": "clause:111",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:118.1",
        "target": "clause:117",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:118.1",
        "target": "clause:117",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:122",
        "target": "clause:117",
        "edgeType": "modifies_notwithstanding"
      },
      {
        "source": "clause:122",
        "target": "clause:117",
        "edgeType": "modifies_notwithstanding"
      },
      {
        "source": "clause:56.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:56.1",
        "target": "clause:118",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:56.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:56.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:60.03",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:60.03",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:60.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:60.1",
        "target": "clause:118",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:60.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:60.1",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:82",
        "target": "clause:118",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:104",
        "target": "clause:118",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:117",
        "target": "clause:122.7",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:117",
        "target": "clause:122.7",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:122.72",
        "target": "clause:122.7",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:122.72",
        "target": "clause:122.7",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:163",
        "target": "clause:122.7",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:163",
        "target": "clause:122.7",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:18.2",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:18.2",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:20",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:49",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:49",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:55",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:55",
        "target": "clause:248",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:55",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:55",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      },
      {
        "source": "clause:55",
        "target": "clause:248",
        "edgeType": "modifies_deeming"
      },
      {
        "source": "clause:87",
        "target": "clause:248",
        "edgeType": "modifies_notwithstanding"
      },
      {
        "source": "clause:87",
        "target": "clause:248",
        "edgeType": "modifies_forPurposesOf"
      }
    ]
  }
};
