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
import os
from pathlib import Path
import re
from typing import Any

import duckdb
import math

REPO = Path(__file__).resolve().parents[1]
# External data (db/canlaw.duckdb) is expected in the repo's parent directory by
# default; set CANTAX_DATA_ROOT to override.
ROOT = Path(os.environ.get("CANTAX_DATA_ROOT", REPO.parent))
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


GALAXY_CLUSTERS = [
    {"id": 0,  "short": "CORE INCOME",           "name": "Core Charging & Net Income (Div. A & s.1–4)", "color": "#38bdf8", "cx": 0,    "cy": -40},
    {"id": 1,  "short": "EMPLOYMENT & BUSINESS", "name": "Employment, Business & Property (s.5–37.3)", "color": "#4ade80", "cx": -680, "cy": -330},
    {"id": 2,  "short": "CAPITAL GAINS",         "name": "Capital Gains & Dispositions (s.38–55)", "color": "#fbbf24", "cx": -810, "cy": 85},
    {"id": 3,  "short": "DEDUCTIONS & FAMILY",   "name": "Other Income, Subdiv. E & Rules (s.56–80.6)", "color": "#a78bfa", "cx": -520, "cy": 460},
    {"id": 4,  "short": "CORPS & TRUSTS",        "name": "Corporations, Partnerships & Trusts (s.81–109)", "color": "#60a5fa", "cx": -85,  "cy": -520},
    {"id": 5,  "short": "TAX, LOSSES & CREDITS", "name": "Losses, Tax & CWB/CCB (Div. C/E/E.1: s.110–127.55)", "color": "#2dd4bf", "cx": 530,  "cy": -320},
    {"id": 6,  "short": "SAVINGS & PENSIONS",    "name": "Registered Plans & OAS (s.146–147.5, 180.2, 204–207.7)", "color": "#f472b6", "cx": 815,  "cy": 60},
    {"id": 7,  "short": "INTERNATIONAL",         "name": "Non-Residents & Special Entities (s.115–116, 128–219)", "color": "#fb923c", "cx": 590,  "cy": 465},
    {"id": 8,  "short": "ADMIN & APPEALS",       "name": "Returns, Assessments, Appeals & Admin (s.150–180, 220–244)", "color": "#818cf8", "cx": 115,  "cy": 535},
    {"id": 9,  "short": "ANTI-AVOIDANCE",        "name": "GAAR & Transfer Pricing (Part XVI, s.245–247)", "color": "#f43f5e", "cx": -225, "cy": 265},
    {"id": 10, "short": "DEFINITIONS",           "name": "Interpretation, FATCA/CRS & Schedules (s.248–295)", "color": "#eab308", "cx": 245,  "cy": 135},
]


def classify_ita_cluster(sec_str: str) -> int:
    m = re.match(r"^(\d+(?:\.\d+)?)", sec_str)
    if not m:
        return 10  # Non-numeric Schedules
    v = float(m.group(1))
    if v <= 4.9:
        return 0
    if v < 38:
        return 1
    if v < 56:
        return 2
    if v < 81:
        return 3
    if v < 110:
        return 4
    if 115 <= v < 117:
        return 7  # Division D: Non-resident taxable income in Canada
    if v < 128:
        return 5  # Divisions C, E, E.1 (s. 110–114.2, s. 117–127.55)
    if (146 <= v < 148) or (180.15 <= v < 180.3) or (204 <= v < 208):
        return 6  # Registered plans (RRSP/RESP/TFSA/RRIF/FHSA/RPP), Part I.2 OAS s. 180.2, Part XI.01
    if (150 <= v < 181) or (220 <= v < 245):
        return 8  # Divisions I–J (Returns, Assessments, Payment, Appeals) & Part XV Administration
    if v < 220:
        return 7  # Divisions F–H (Bankruptcy, Special Corps, s. 148 Insurance, s. 149 Exempts) & Parts II–XIV (s. 212+ Non-Resident Tax)
    if v < 248:
        return 9  # Part XVI: GAAR (s. 245), Benefit Conferral (s. 246), Transfer Pricing (s. 247)
    return 10     # Part XVII Interpretation (s. 248–262) & Parts XVIII–XX International Reporting (s. 263–295)


def compute_full_tcc_section_counts() -> dict[str, int]:
    """Scans all 8,149 Tax Court of Canada decisions in db/canlaw.duckdb (~0.9s) so all 762 sections get real counts."""
    import os
    prev_cwd = os.getcwd()
    try:
        os.chdir(ROOT)
        db_path = ROOT / "db" / "canlaw.duckdb"
        if not db_path.exists():
            return {}
        con = duckdb.connect(str(db_path), read_only=True)
        rows = con.execute(
            """
            SELECT sec, count(*) AS cnt FROM (
                SELECT DISTINCT citation_en,
                       unnest(regexp_extract_all(
                           unofficial_text_en,
                           '(?:[Ss]ections?|[Ss]ubsections?|[Pp]aragraphs?|s\\.)\\s*(\\d+(?:\\.\\d+)?)',
                           1
                       )) AS sec
                FROM cases_full
                WHERE dataset = 'TCC' AND unofficial_text_en IS NOT NULL
            )
            GROUP BY sec
            """
        ).fetchall()
        con.close()
        return {str(r[0]): int(r[1]) for r in rows if r[0]}
    except Exception:
        return {}
    finally:
        os.chdir(prev_cwd)


def build_full_ita_galaxy(reaudit: dict[str, Any]) -> dict[str, Any]:
    """Builds a 762-section cartographic & network-science star-map of the Canadian Income Tax Act."""
    con = duckdb.connect()
    clauses_pq = REPO / "ingest" / "out" / "clauses.parquet"
    inbound_pq = REPO / "ingest" / "out" / "inbound_modifiers.parquet"
    defs_json_path = REPO / "ingest" / "out" / "defined_terms.json"
    ita_graph_json = json.loads((REPO / "corpus" / "ita_sections_graph.json").read_text())
    tcc_json = json.loads((REPO / "corpus" / "tcc_judicial_stats.json").read_text())

    in_deg_map = {s["section"]: int(s.get("in_degree", 0)) for s in ita_graph_json.get("sections", [])}
    out_ref_map = {s["section"]: s.get("out_references", []) for s in ita_graph_json.get("sections", [])}

    # Full 8,149-decision TCC scan across all 762 sections, falling back to Top-30 JSON if DuckDB absent
    tcc_map: dict[str, int] = compute_full_tcc_section_counts()
    for row in tcc_json.get("top_litigated_ita_sections_in_tcc", []):
        sec_k = str(row.get("ita_section", row.get("section", ""))).replace("ITA s. ", "").strip()
        if sec_k and sec_k not in tcc_map:
            tcc_map[sec_k] = int(row.get("tcc_cases_mentioning", row.get("decisions", row.get("count", 0))))

    # Scoped defined terms per section + polymorphic terms defined in multiple sections
    defs_by_sec: dict[str, list[dict[str, str]]] = {}
    term_locations: dict[str, list[dict[str, str]]] = {}
    if defs_json_path.exists():
        for d in json.loads(defs_json_path.read_text()):
            sec_d = str(d.get("section", ""))
            t_en = str(d.get("term_en", "")).strip()
            if not sec_d or not t_en:
                continue
            rec = {
                "t": t_en,
                "at": str(d.get("defined_at", sec_d)),
                "sc": str(d.get("scope_kind", "Section")),
                "sv": str(d.get("scope_value", sec_d)),
            }
            defs_by_sec.setdefault(sec_d, []).append(rec)
            term_locations.setdefault(t_en.lower(), []).append({"sec": sec_d, **rec})

    polymorphic_terms = [
        {"term": locs[0]["t"], "count": len(locs), "defs": locs[:6]}
        for _, locs in sorted(term_locations.items(), key=lambda kv: (-len({x["sec"] for x in kv[1]}), -len(kv[1])))
        if len({x["sec"] for x in locs}) >= 2
    ][:40]

    defect_map: dict[str, tuple[int, str]] = {}
    for d in reaudit.get("official_ita_lims_xml_defects", []):
        dk = d.get("defect_kind", d.get("defect_type", "xml_defect"))
        exc = d.get("excerpt_en", d.get("raw_xml_value_en", ""))[:105]
        lid = d.get("element_lims_id_en", d.get("section_lims_id_en", ""))
        defect_map[str(d["section"])] = (1, f"Official EN XML {dk} (lims:id={lid}): {exc}")
    for r in reaudit.get("reaudited_items", []):
        if r.get("statute") == "ITA" and "CONFIRMED" in r.get("verdict", ""):
            sec_s = str(r.get("section", ""))
            if sec_s not in defect_map:
                code = 2 if "REPEALED" in r["verdict"] else 1
                defect_map[sec_s] = (code, f"{r['verdict']}: {r.get('target', '')}")

    lean_v2_proved = {"3", "117.1", "122.7", "122.71", "257"}
    lean_v2_l1_or_param = {"111", "117"}
    lean_v1 = {
        "2", "4", "5", "6", "8", "9", "12", "12.4", "13", "18", "20", "38", "39", "40",
        "54", "56", "60", "60.03", "69", "82", "110", "110.2", "118", "118.2", "118.3",
        "118.6", "121", "122.6", "122.61", "127.5", "146", "146.01", "146.2", "146.3",
        "146.6", "149", "180.2", "204.2", "207.01", "207.02", "245", "248", "250", "251",
    }

    # Per-section structural clause counts, algebraic formula counts & semantic-zoom child subsections
    clause_cnt_map: dict[str, int] = {}
    formula_cnt_map: dict[str, int] = {}
    subs_by_sec: dict[str, list[dict[str, Any]]] = {}
    sec_rows: list[dict[str, Any]] = []
    if clauses_pq.exists():
        for sec, c_cnt, f_cnt in con.execute(
            f"""
            SELECT section,
                   count(*) AS clause_cnt,
                   sum(CASE WHEN len(formula_terms_en) > 0 THEN len(formula_terms_en) ELSE 0 END) AS form_cnt
            FROM '{clauses_pq}'
            GROUP BY section
            """
        ).fetchall():
            clause_cnt_map[str(sec)] = int(c_cnt or 1)
            formula_cnt_map[str(sec)] = int(f_cnt or 0)

        for sec, path, kind, m_en, s_en, f_terms in con.execute(
            f"""
            SELECT section, path, kind, marginal_en, substr(text_en, 1, 130), len(formula_terms_en)
            FROM '{clauses_pq}'
            WHERE kind IN ('Subsection', 'Paragraph')
            ORDER BY lims_id_en
            """
        ).fetchall():
            sec_s = str(sec)
            lst = subs_by_sec.setdefault(sec_s, [])
            is_priority = sec_s in lean_v2_proved or sec_s in lean_v2_l1_or_param or sec_s in lean_v1
            cap = 14 if sec_s in ("3", "111", "117", "117.1", "118", "122.7", "122.71", "146", "245", "257") else (7 if is_priority else 4)
            if kind == "Subsection" and len(lst) < cap:
                lst.append({
                    "p": str(path),
                    "t": (str(m_en or "").strip() or str(s_en or "").strip()[:48]),
                    "f": int(f_terms or 0),
                })
            elif kind == "Paragraph" and sec_s in ("3", "122.7", "111") and len(lst) < cap:
                lst.append({
                    "p": str(path),
                    "t": (str(m_en or "").strip() or str(s_en or "").strip()[:48]),
                    "f": int(f_terms or 0),
                })

        q = con.execute(
            f"""
            SELECT section, part, division, marginal_en, marginal_fr, lims_id_en, lims_id_fr,
                   substr(text_en, 1, 210) AS snip_en, substr(text_fr, 1, 210) AS snip_fr
            FROM '{clauses_pq}'
            WHERE kind = 'Section'
            """
        ).fetchall()
        for sec, part, div, m_en, m_fr, lid_en, lid_fr, s_en, s_fr in q:
            sec_rows.append({
                "s": sec, "part": part or "", "div": div or "",
                "tEn": m_en or f"ITA s. {sec}", "tFr": m_fr or "",
                "lidEn": lid_en or "", "lidFr": lid_fr or "",
                "snipEn": s_en or "", "snipFr": s_fr or "",
            })
    else:
        for s in ita_graph_json.get("sections", []):
            sec = s["section"]
            sec_rows.append({
                "s": sec, "part": "PART I", "div": "",
                "tEn": f"ITA s. {sec}", "tFr": "", "lidEn": "", "lidFr": "",
                "snipEn": "", "snipFr": "",
            })

    num_clusters = len(GALAXY_CLUSTERS)
    by_cluster: dict[int, list[dict[str, Any]]] = {i: [] for i in range(num_clusters)}
    g_nodes: list[dict[str, Any]] = []
    sec_to_idx: dict[str, int] = {}

    sec_rows.sort(key=lambda r: -(in_deg_map.get(r["s"], 0) * 2 + tcc_map.get(r["s"], 0)))

    for r in sec_rows:
        sec = r["s"]
        cid = classify_ita_cluster(sec)
        k = len(by_cluster[cid])
        by_cluster[cid].append(r)
        cl = GALAXY_CLUSTERS[cid]
        angle = k * 2.39996323
        rad = 18.5 * math.sqrt(k + 0.6)
        x = cl["cx"] + rad * math.cos(angle)
        y = cl["cy"] + rad * 0.82 * math.sin(angle)
        indeg = in_deg_map.get(sec, 0)
        tcc_cnt = tcc_map.get(sec, 0)
        lean_lvl = 3 if sec in lean_v2_proved else (2 if sec in lean_v2_l1_or_param else (1 if sec in lean_v1 else 0))
        def_code, def_note = defect_map.get(sec, (0, ""))
        amended_code = 1 if sec == "117" else (2 if sec == "111" else 0)
        s_defs = defs_by_sec.get(sec, [])
        node = {
            "id": len(g_nodes),
            "s": sec,
            "c": cid,
            "x": round(x, 1),
            "y": round(y, 1),
            "inDeg": indeg,
            "tcc": tcc_cnt,
            "clauseCnt": clause_cnt_map.get(sec, 1),
            "formulaCnt": formula_cnt_map.get(sec, 0),
            "defCnt": len(s_defs),
            "defs": s_defs[:6],
            "subs": subs_by_sec.get(sec, []),
            "lean": lean_lvl,
            "defect": def_code,
            "amended": amended_code,
            "defectNote": def_note,
            "tEn": r["tEn"],
            "tFr": r["tFr"],
            "part": r["part"],
            "lidEn": r["lidEn"],
            "snipEn": r["snipEn"],
            "snipFr": r["snipFr"],
        }
        sec_to_idx[sec] = node["id"]
        g_nodes.append(node)

    # Collect FULL typed cross-section edges: 3=notwithstanding, 2=subjectTo, 1=deeming, 0=forPurposesOf/ref
    edge_best: dict[tuple[int, int], int] = {}
    mod_in_cnt: dict[int, int] = {i: 0 for i in range(len(g_nodes))}
    kind_rank = {"notwithstanding": 3, "subjectTo": 2, "deeming": 1, "forPurposesOf": 0}
    if inbound_pq.exists():
        rows_e = con.execute(
            f"SELECT DISTINCT source_section, target_section, modifier_kind FROM '{inbound_pq}'"
        ).fetchall()
        for src_s, dst_s, mkind in rows_e:
            u = sec_to_idx.get(str(src_s))
            v = sec_to_idx.get(str(dst_s))
            if u is not None and v is not None and u != v:
                rk = kind_rank.get(mkind, 0)
                if rk > edge_best.get((u, v), -1):
                    edge_best[(u, v)] = rk

    for src_s, targets in out_ref_map.items():
        u = sec_to_idx.get(str(src_s))
        if u is None:
            continue
        for dst_s in targets:
            v = sec_to_idx.get(str(dst_s))
            if v is not None and u != v and (u, v) not in edge_best:
                edge_best[(u, v)] = 0

    for (u, v), rk in edge_best.items():
        if rk >= 1:
            mod_in_cnt[v] = mod_in_cnt.get(v, 0) + 1
    for nd in g_nodes:
        nd["modIn"] = mod_in_cnt.get(nd["id"], 0)
        nd["complexity"] = round(
            math.log2(1 + nd["clauseCnt"]) * 2.2
            + math.log2(1 + nd["formulaCnt"]) * 3.0
            + math.log2(1 + nd["modIn"] * 2 + nd["defCnt"]) * 2.4,
            2,
        )

    # Pure-Python PageRank on FULL unfiltered citation + modifier graph
    n_cnt = len(g_nodes)
    out_adj: list[list[int]] = [[] for _ in range(n_cnt)]
    undir_w: list[dict[int, float]] = [{} for _ in range(n_cnt)]
    for (u, v), rk in edge_best.items():
        out_adj[u].append(v)
        w = 1.0 + rk * 1.25
        undir_w[u][v] = undir_w[u].get(v, 0.0) + w
        undir_w[v][u] = undir_w[v].get(u, 0.0) + w

    pr = [1.0 / n_cnt] * n_cnt
    damping = 0.85
    for _ in range(32):
        sink_sum = sum(pr[i] for i in range(n_cnt) if not out_adj[i])
        nxt = [(1.0 - damping + damping * sink_sum) / n_cnt] * n_cnt
        for u in range(n_cnt):
            deg = len(out_adj[u])
            if deg:
                share = damping * pr[u] / deg
                for v in out_adj[u]:
                    nxt[v] += share
        pr = nxt
    max_pr = max(pr) or 1.0
    for i, nd in enumerate(g_nodes):
        nd["pr"] = round(100.0 * pr[i] / max_pr, 2)

    # Weighted asynchronous label-propagation community detection seeded from hubs to reveal cross-Part functional communities
    comm = [nd["c"] for nd in g_nodes]
    order = sorted(range(n_cnt), key=lambda i: -pr[i])
    for _ in range(10):
        for i in order:
            if not undir_w[i]:
                continue
            scores: dict[int, float] = {nd_c: 0.35 if nd_c == g_nodes[i]["c"] else 0.0 for nd_c in range(num_clusters)}
            for nb, w in undir_w[i].items():
                scores[comm[nb]] = scores.get(comm[nb], 0.0) + w
            comm[i] = max(scores.items(), key=lambda kv: kv[1])[0]
    for i, nd in enumerate(g_nodes):
        nd["netComm"] = comm[i]

    # Inter-cluster arterial highway bundles (computed over FULL edge_best before any visual edge cap!)
    hw_agg: dict[tuple[int, int], list[int]] = {}
    for (u, v), rk in edge_best.items():
        cu, cv = g_nodes[u]["c"], g_nodes[v]["c"]
        if cu != cv:
            arr = hw_agg.setdefault((cu, cv), [0, 0, 0, 0])
            arr[rk] += 1
    highways = [
        {
            "src": cu,
            "dst": cv,
            "total": sum(cnts),
            "refs": cnts[0],
            "deem": cnts[1],
            "subj": cnts[2],
            "notw": cnts[3],
        }
        for (cu, cv), cnts in sorted(hw_agg.items(), key=lambda kv: -sum(kv[1]))
        if sum(cnts) >= 3
    ]

    # Executable tax-and-benefit signal propagation spine mapped directly onto galaxy section stars
    signal_spine = [
        {"src": "5", "dst": "3", "role": "flow", "label": "Employment wages -> Net Income s.3(a)"},
        {"src": "9", "dst": "3", "role": "flow", "label": "Business profit -> Net Income s.3(a)"},
        {"src": "12", "dst": "3", "role": "flow", "label": "Property/investment income -> Net Income s.3(a)"},
        {"src": "38", "dst": "3", "role": "flow", "label": "Taxable capital gains -> Net Income s.3(b)"},
        {"src": "146", "dst": "60", "role": "deduct", "label": "RRSP contribution -> Subdiv. E deduction"},
        {"src": "60", "dst": "3", "role": "deduct", "label": "Subdiv. E deductions reduce s.3(c) Net Income"},
        {"src": "4", "dst": "3", "role": "gate", "label": "Per-source ring-fencing s.4(1)(a)"},
        {"src": "257", "dst": "3", "role": "gate", "label": "Act-wide max(0, x) floor clamps negative net income"},
        {"src": "3", "dst": "2", "role": "flow", "label": "Net Income -> Division C Taxable Income"},
        {"src": "3", "dst": "111", "role": "flow", "label": "Current-year loss enters 20-yr s.111(8) NCL pool"},
        {"src": "257", "dst": "111", "role": "gate", "label": "s.257 clamps s.111(8) NCL formula terms at $0"},
        {"src": "111", "dst": "2", "role": "deduct", "label": "Loss carryback/carryforward reduces Taxable Income"},
        {"src": "2", "dst": "117", "role": "flow", "label": "Taxable Income -> Federal bracket schedule s.117(2)"},
        {"src": "117.1", "dst": "117", "role": "index", "label": "Annual unrounded CPI chain indexes bracket thresholds"},
        {"src": "117", "dst": "118", "role": "index", "label": "Lowest marginal rate (Bill C-4: 15%->14%) scales non-refundable credits"},
        {"src": "117.1", "dst": "118", "role": "index", "label": "CPI chain indexes Basic Personal Amount"},
        {"src": "3", "dst": "122.7", "role": "flow", "label": "Adjusted Net Income drives CWB phase-out taper"},
        {"src": "5", "dst": "122.7", "role": "flow", "label": "Working income drives CWB phase-in"},
        {"src": "117.1", "dst": "122.7", "role": "index", "label": "Unrounded CPI chain indexes CWB max & thresholds"},
        {"src": "257", "dst": "122.7", "role": "gate", "label": "s.257 clamps CWB phase-in/taper excesses at $0"},
        {"src": "122.71", "dst": "122.7", "role": "override", "label": "Provincial reconfiguration overrides federal CWB (AB/QC/NU)"},
        {"src": "3", "dst": "122.61", "role": "flow", "label": "Adjusted Family Net Income drives CCB taper"},
        {"src": "3", "dst": "180.2", "role": "flow", "label": "Net Income drives Part I.2 OAS recovery tax"},
        {"src": "245", "dst": "3", "role": "override", "label": "GAAR redetermines tax consequences of abusive avoidance"},
    ]

    # Keep all override/deeming edges (types 3, 2, 1) + top hub citation edges up to 2,400 edges
    scored_edges = sorted(
        edge_best.items(),
        key=lambda kv: (kv[1], g_nodes[kv[0][0]]["lean"] + g_nodes[kv[0][1]]["lean"], g_nodes[kv[0][1]]["inDeg"]),
        reverse=True,
    )[:2400]

    # Collision & spring relaxation with larger inter-cluster breathing space so nebulae have negative space
    radii = [
        3.8 + min(13.5, math.log2(1 + nd["inDeg"] + 1) * 1.85)
        for nd in g_nodes
    ]
    for nd, rad_i in zip(g_nodes, radii):
        nd["r"] = round(rad_i, 1)

    for _ in range(32):
        for i in range(n_cnt):
            xi, yi, ri = g_nodes[i]["x"], g_nodes[i]["y"], radii[i]
            for j in range(i + 1, n_cnt):
                dx = g_nodes[j]["x"] - xi
                dy = g_nodes[j]["y"] - yi
                min_d = ri + radii[j] + 5.2
                if abs(dx) < min_d and abs(dy) < min_d:
                    d2 = dx * dx + dy * dy
                    if d2 < min_d * min_d:
                        d = math.sqrt(d2) or 0.1
                        push = (min_d - d) * 0.48 / d
                        g_nodes[i]["x"] -= dx * push
                        g_nodes[i]["y"] -= dy * push
                        g_nodes[j]["x"] += dx * push
                        g_nodes[j]["y"] += dy * push
        for i, nd in enumerate(g_nodes):
            cl = GALAXY_CLUSTERS[nd["c"]]
            nd["x"] = round(nd["x"] + (cl["cx"] - nd["x"]) * 0.038, 1)
            nd["y"] = round(nd["y"] + (cl["cy"] - nd["y"]) * 0.038, 1)

    g_edges = [[u, v, t] for (u, v), t in scored_edges]
    return {
        "clusters": GALAXY_CLUSTERS,
        "nodes": g_nodes,
        "edges": g_edges,
        "highways": highways,
        "signalSpine": signal_spine,
        "polymorphicTerms": polymorphic_terms,
    }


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
    galaxy = build_full_ita_galaxy(reaudit)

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
        "galaxy": galaxy,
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
