#!/usr/bin/env python3
"""
CanTax v2 — Layer L7 Unified Graph Store (`export/graph_*.parquet`) & Offline-Safe
Dual-Lens Workbench Bundle Builder (`web/data/cantax_atlas_bundle.js`).

Combines:
  1. `export/lean_verified_manifest.json` (direct output of `lake exe cantax-export`)
  2. `ingest/out/pilot_clauses.json`, `context_packets.json`, `historical_amendment_diff.json`,
     `v1_fault_reaudit.json` (official bilingual LIMS XML + L1 context closure)
  3. `oracles/out/differential_fuzz_report.json` & `emtr_disagreement_curves.json` (100k fuzzing)
  4. `oracles/out/blind_french_verification.json` (GPT `gpt-5.6-luna` blind FR audit check)
  5. `mutation/out/catch_rate_report.json` (10-mutant 3-channel catch-rate table)
  6. Tax Court of Canada (`TCC`) decisions citing our slice from `db/canlaw.duckdb`
"""

from __future__ import annotations

from fractions import Fraction
import json
from pathlib import Path
import re
from typing import Any

import duckdb

REPO = Path(__file__).resolve().parents[1]
ROOT = REPO.parent
EXPORT_DIR = REPO / "export"
WEB_DATA_DIR = REPO / "web" / "data"


def verify_blind_french_spec() -> dict[str, Any]:
    """Verifies GPT (`gpt-5.6-luna`)'s blind French-only statutory spec against CanTax 2021 base rules."""
    spec_path = REPO / "oracles" / "out" / "gpt_blind_french_spec.json"
    out_path = REPO / "oracles" / "out" / "blind_french_verification.json"
    if not spec_path.exists():
        res = {"status": "pending", "checks": []}
        out_path.write_text(json.dumps(res, indent=2))
        return res

    raw_txt = spec_path.read_text().strip()
    # Strip markdown fences if any
    raw_txt = re.sub(r"^```(?:json)?\s*", "", raw_txt)
    raw_txt = re.sub(r"\s*```$", "", raw_txt)
    spec = json.loads(raw_txt)

    expected_comp = {
        "prison_excluded_at_exactly_90_days": True,
        "student_excluded_at_exactly_13_weeks": False,
        "student_with_eligible_dependant_exempt_from_student_exclusion": True,
        "student_with_eligible_dependant_exempt_from_prison_exclusion": False,
        "disability_C_uses_individual_only_not_family_working_income": True,
        "equal_working_income_122_7_1_3_reduces_spouse_not_claimant": True,
        "dual_disabled_spouses_phase_out_rate_pct": 7.5,
    }
    comp_results = []
    for k, exp_v in expected_comp.items():
        got_v = spec.get("extracted_comparators", {}).get(k)
        comp_results.append({"check": k, "blind_fr_gpt": got_v, "cantax_en_lean": exp_v, "match": got_v == exp_v})

    # Verify golden vectors on 2021 unindexed statutory numbers printed directly in LIMS XML
    p2021 = {
        "work_floor_basic_dollars": 3000,
        "work_floor_disability_dollars": 1150,
        "phase_in_rate_bps": 2700,
        "phase_out_rate_bps": 1500,
        "phase_out_dual_disability_bps": 750,
        "max_single_dollars": 1395,
        "max_family_dollars": 2403,
        "max_disability_dollars": 720,
        "phase_out_single_dollars": 22944,
        "phase_out_family_dollars": 26177,
        "secondary_earner_exemption_dollars": 14000,
        "sched6_disability_threshold_single_dollars": 32244,
        "sched6_disability_threshold_family_dollars": 42197,
    }

    vec_results = []
    for gv in spec.get("golden_vectors_2021_unindexed_base", []):
        elig_sp = bool(gv["has_eligible_spouse"])
        has_dep = bool(gv["has_eligible_dep"])
        is_fam = elig_sp or has_dep
        wi_c = Fraction(str(gv["wi_claimant"]))
        ani_c = Fraction(str(gv["ani_claimant"]))
        wi_s = Fraction(str(gv["wi_spouse"])) if elig_sp else Fraction(0)
        ani_s = Fraction(str(gv["ani_spouse"])) if elig_sp else Fraction(0)
        ex = Fraction(14000)
        if not elig_sp:
            eff_ani = ani_c
        elif wi_c >= wi_s:
            eff_ani = ani_c + max(Fraction(0), ani_s - min(wi_s, ex))
        else:
            eff_ani = max(Fraction(0), ani_c - min(wi_c, ex)) + ani_s
        wi_tot = (wi_c + wi_s) if elig_sp else wi_c
        max_a = Fraction(2403 if is_fam else 1395)
        thr_b = Fraction(26177 if is_fam else 22944)
        a = min(max_a, Fraction(27, 100) * max(Fraction(0), wi_tot - 3000))
        b = Fraction(15, 100) * max(Fraction(0), eff_ani - thr_b)
        basic_q = float(max(Fraction(0), a - b))
        if not gv["claimant_dtc"]:
            dis_q = 0.0
        else:
            thr_d = Fraction(42197 if is_fam else 32244)
            rate_d = Fraction(75, 1000) if (elig_sp and gv["spouse_dtc"]) else Fraction(15, 100)
            c_val = min(Fraction(720), Fraction(27, 100) * max(Fraction(0), wi_c - 1150))
            d_val = rate_d * max(Fraction(0), eff_ani - thr_d)
            dis_q = float(max(Fraction(0), c_val - d_val))

        got_b = float(gv["expected_basic_2021"])
        got_d = float(gv["expected_disability_2021"])
        ok = abs(got_b - basic_q) <= 0.02 and abs(got_d - dis_q) <= 0.02
        vec_results.append(
            {
                "id": gv["id"],
                "blind_fr_gpt_basic": got_b,
                "cantax_lean_basic": round(basic_q, 2),
                "blind_fr_gpt_disability": got_d,
                "cantax_lean_disability": round(dis_q, 2),
                "match": ok,
            }
        )

    all_pass = all(x["match"] for x in comp_results) and all(x["match"] for x in vec_results)
    result = {
        "auditor_model": spec.get("auditor_model", "gpt-5.6-luna"),
        "protocol": "Blind French-only LIMS XML audit (zero English text or Lean code exposed to auditor)",
        "all_checks_matched": all_pass,
        "comparator_matches": f"{sum(1 for x in comp_results if x['match'])}/{len(comp_results)}",
        "golden_vector_matches": f"{sum(1 for x in vec_results if x['match'])}/{len(vec_results)}",
        "comparators": comp_results,
        "golden_vectors": vec_results,
    }
    out_path.write_text(json.dumps(result, indent=2, ensure_ascii=False))
    return result


def query_tcc_cases_for_pilot() -> dict[str, list[dict[str, Any]]]:
    import os
    prev_cwd = os.getcwd()
    os.chdir(ROOT)
    db_path = ROOT / "db" / "canlaw.duckdb"
    if not db_path.exists():
        os.chdir(prev_cwd)
        return {}
    con = duckdb.connect(str(db_path), read_only=True)
    targets = {
        "3": "%section 3(%",
        "111": "%111(8)%",
        "117.1": "%117.1%",
        "122.7": "%122.7%",
        "257": "%section 257%",
    }
    out: dict[str, list[dict[str, Any]]] = {}
    for sec, pat in targets.items():
        rows = con.execute(
            """
            SELECT citation_en, name_en, CAST(document_date_en AS VARCHAR) AS doc_date, url_en
            FROM cases_full
            WHERE dataset = 'TCC' AND unofficial_text_en ILIKE ?
            ORDER BY document_date_en DESC NULLS LAST
            LIMIT 6
            """,
            [pat],
        ).fetchall()
        out[sec] = [
            {"citation": r[0] or "", "name": r[1] or "", "date": (r[2] or "")[:10], "url": r[3] or ""}
            for r in rows
        ]
    con.close()
    os.chdir(prev_cwd)
    return out


def build_typed_graph(
    manifest: dict[str, Any],
    pilot_clauses: dict[str, Any],
    context_packets: dict[str, Any],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    nodes: list[dict[str, Any]] = []
    edges: list[dict[str, Any]] = []

    # Topic cluster purely for LegiScout Explorer navigation (never verification color!)
    def nav_topic(sec: str) -> str:
        if sec in ("3", "257"):
            return "Income Aggregation & Algebraic Rules"
        if sec in ("12.4", "111"):
            return "Business Inclusions & Loss Carryforwards"
        if sec in ("117", "117.1", "118"):
            return "Rates, CPI Indexation & Credits"
        if sec.startswith("122.7"):
            return "Canada Workers Benefit (Subdivision a.2)"
        return "General Definitions (s. 248)"

    var_by_clause = {v["clausePath"]: v for v in manifest["registeredVars"]}

    for path, cl in sorted(pilot_clauses.items()):
        if cl["kind"] not in ("Section", "Subsection", "Paragraph", "Definition", "FormulaTerm"):
            continue
        if len(nodes) > 180 and cl["section"] == "248":
            continue
        v = var_by_clause.get(path)
        fid = v["fidelity"] if v else ("L1_structural" if cl["section"] in ("3", "111", "117.1", "122.7", "257") else "L0_anchored")
        nodes.append(
            {
                "id": f"clause:{path}",
                "nodeType": "Clause",
                "label": f"ITA s. {path}",
                "section": cl["section"],
                "navCluster": nav_topic(cl["section"]),
                "fidelity": fid,
                "limsIdEn": cl.get("lims_id_en", ""),
                "limsIdFr": cl.get("lims_id_fr", ""),
            }
        )

    for v in manifest["registeredVars"]:
        vid = f"var:{v['varId']}"
        nodes.append(
            {
                "id": vid,
                "nodeType": "Var",
                "label": v["varId"],
                "section": v["clausePath"].split("(")[0].split("[")[0],
                "navCluster": "Formalized Statutory Variables",
                "fidelity": v["fidelity"],
                "limsIdEn": v["limsIdEn"],
                "limsIdFr": v["limsIdFr"],
            }
        )
        edges.append({"source": vid, "target": f"clause:{v['clausePath']}", "edgeType": "anchors"})
        for up in v["upstreamVars"]:
            edges.append({"source": f"var:{up}", "target": vid, "edgeType": "reads"})

    for fl in manifest["registeredFormLines"]:
        fid_id = f"form:{fl['formId']}:{fl['lineNumber']}"
        nodes.append(
            {
                "id": fid_id,
                "nodeType": "FormLine",
                "label": f"{fl['formId']} {fl['lineNumber']}",
                "section": "Forms",
                "navCluster": "CRA Linked Form Graph",
                "fidelity": "L2_diffTested",
                "limsIdEn": "",
                "limsIdFr": "",
            }
        )
        edges.append({"source": fid_id, "target": f"var:{fl['refinesVarId']}", "edgeType": "refines"})

    for thm in manifest["registeredFindings"]:
        tid = f"thm:{thm['theoremName'].split('.')[-1]}"
        nodes.append(
            {
                "id": tid,
                "nodeType": "Theorem",
                "label": thm["theoremName"].split(".")[-1],
                "section": "Theorems",
                "navCluster": "Witnessed Finding Theorems",
                "fidelity": thm["weakestFidelity"],
                "limsIdEn": "",
                "limsIdFr": "",
            }
        )
        for dep in thm["dependsOnVars"]:
            edges.append({"source": tid, "target": f"var:{dep}", "edgeType": "dependsOn"})

    for sec, pkt in context_packets.items():
        for mod in pkt.get("inbound_modifiers", [])[:12]:
            edges.append(
                {
                    "source": f"clause:{mod['source_section']}",
                    "target": f"clause:{sec}",
                    "edgeType": f"modifies_{mod['modifier_kind']}",
                }
            )

    return nodes, edges


def main() -> None:
    EXPORT_DIR.mkdir(parents=True, exist_ok=True)
    WEB_DATA_DIR.mkdir(parents=True, exist_ok=True)

    manifest = json.loads((EXPORT_DIR / "lean_verified_manifest.json").read_text())
    pilot_clauses = json.loads((REPO / "ingest" / "out" / "pilot_clauses.json").read_text())
    context_packets = json.loads((REPO / "ingest" / "out" / "context_packets.json").read_text())
    hist_diff = json.loads((REPO / "ingest" / "out" / "historical_amendment_diff.json").read_text())
    reaudit = json.loads((REPO / "ingest" / "out" / "v1_fault_reaudit.json").read_text())
    fuzz_report = json.loads((REPO / "oracles" / "out" / "differential_fuzz_report.json").read_text())
    sweeps = json.loads((REPO / "oracles" / "out" / "emtr_disagreement_curves.json").read_text())
    mutation_report = json.loads((REPO / "mutation" / "out" / "catch_rate_report.json").read_text())
    params_cwb = json.loads(
        json.dumps(
            __import__("yaml").safe_load((REPO / "params" / "ita_122_7_cwb.yaml").read_text())
        )
    )
    params_117 = json.loads(
        json.dumps(
            __import__("yaml").safe_load((REPO / "params" / "ita_117_1_indexation.yaml").read_text())
        )
    )
    blind_fr = verify_blind_french_spec()
    tcc_cases = query_tcc_cases_for_pilot()

    nodes, edges = build_typed_graph(manifest, pilot_clauses, context_packets)

    # Export typed Parquet tables for DuckDB / DuckDB-WASM / programmatic SQL audits
    con = duckdb.connect()
    tmp_n = EXPORT_DIR / "_nodes.json"
    tmp_e = EXPORT_DIR / "_edges.json"
    tmp_n.write_text(json.dumps(nodes, ensure_ascii=False))
    tmp_e.write_text(json.dumps(edges, ensure_ascii=False))
    con.execute(f"COPY (SELECT * FROM read_json_auto('{tmp_n}')) TO '{EXPORT_DIR / 'graph_nodes.parquet'}' (FORMAT PARQUET)")
    con.execute(f"COPY (SELECT * FROM read_json_auto('{tmp_e}')) TO '{EXPORT_DIR / 'graph_edges.parquet'}' (FORMAT PARQUET)")
    tmp_n.unlink()
    tmp_e.unlink()

    # Keep concise Pilot Clauses dictionary (excluding huge s. 248 subclauses) so JS bundle stays lean & instant (<350 KB)
    compact_clauses = {
        k: {
            "path": v["path"],
            "section": v["section"],
            "kind": v["kind"],
            "part": v["part"],
            "division": v["division"],
            "subdivision": v["subdivision"],
            "lims_id_en": v.get("lims_id_en", ""),
            "lims_id_fr": v.get("lims_id_fr", ""),
            "marginal_en": v.get("marginal_en", ""),
            "marginal_fr": v.get("marginal_fr", ""),
            "text_en": v.get("text_en", "")[:2400],
            "text_fr": v.get("text_fr", "")[:2400],
            "hash64_en": str(v.get("hash64_en", 0)),
            "hash64_fr": str(v.get("hash64_fr", 0)),
            "inforce_en": v.get("inforce_en", ""),
            "amended_en": v.get("amended_en", ""),
            "formula_terms_en": v.get("formula_terms_en", []),
        }
        for k, v in pilot_clauses.items()
        if v["section"] != "248" or k == "248"
    }

    bundle = {
        "generatedAt": "2026-12-12",
        "manifest": manifest,
        "clauses": compact_clauses,
        "contextPackets": {k: v for k, v in context_packets.items() if k != "248"},
        "historicalDiff": hist_diff,
        "v1FaultReauditSummary": reaudit["summary"],
        "officialXmlDefectsSample": reaudit["official_ita_lims_xml_defects"][:16],
        "fuzzReport": fuzz_report,
        "sweeps": sweeps,
        "mutationReport": mutation_report,
        "blindFrenchAudit": blind_fr,
        "tccCases": tcc_cases,
        "paramsCwb": params_cwb,
        "params117": params_117,
        "graph": {"nodes": nodes, "edges": edges},
    }

    bundle_js = "window.CANTAX_ATLAS_DATA = " + json.dumps(bundle, ensure_ascii=False, indent=2) + ";\n"
    (WEB_DATA_DIR / "cantax_atlas_bundle.js").write_text(bundle_js)
    print(
        f"[OK] Built export/graph_nodes.parquet ({len(nodes)} nodes), "
        f"export/graph_edges.parquet ({len(edges)} edges), and "
        f"web/data/cantax_atlas_bundle.js ({len(bundle_js) // 1024} KB) | "
        f"blindFrenchAudit.all_checks_matched = {blind_fr.get('all_checks_matched')}"
    )


if __name__ == "__main__":
    main()
