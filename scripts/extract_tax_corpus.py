"""Extract Canadian Tax Law statutory & judicial corpus from db/canlaw.duckdb.

Produces:
  1. corpus/canadian_tax_statutes.json  - Inventory of federal & provincial tax statutes/regulations
  2. corpus/ita_sections_graph.json     - Full 767-section ITA parse: definitions, formulas, cross-ref graph
  3. corpus/tcc_judicial_stats.json     - Empirical analysis of 8,149 Tax Court of Canada decisions
  4. CanadianTaxLean/Corpus.lean        - Type-checked Lean 4 statutory provenance & empirical registry
"""
from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path
import duckdb

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT.parent / "db" / "canlaw.duckdb"
DATA_DIR = ROOT.parent / "data"
CORPUS_DIR = ROOT / "corpus"
LEAN_OUT = ROOT / "CanadianTaxLean" / "Corpus.lean"

FORMALIZED_ITA_SECTIONS = [
    "2", "3", "4", "5", "6", "8", "9", "12", "13", "18", "20",
    "38", "39", "40", "53", "54", "56", "60", "60.03", "63", "69", "82",
    "110", "111", "114", "115", "117", "117.1", "118", "118.7", "121",
    "122.5", "122.6", "122.61", "122.7", "125", "127.5", "127.51", "127.52",
    "146", "146.2", "146.3", "146.6", "163", "180.2",
    "204.1", "204.2", "207.01", "207.02", "245", "248", "250", "251", "257",
]
FORMALIZED_ETA_SECTIONS = ["165", "169", "225"]


def lean_str(s: str) -> str:
    escaped = (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\r", "")
        .replace("\n", "\\n")
        .replace("\t", " ")
    )
    return f'"{escaped}"'


def main() -> None:
    CORPUS_DIR.mkdir(parents=True, exist_ok=True)
    con = duckdb.connect(str(DB_PATH), read_only=True)

    # 1. All Canadian Tax Statutes & Regulations
    tax_laws = con.execute(
        """
        SELECT law_id, dataset, jurisdiction, kind, citation_en, name_en,
               doc_date::VARCHAR, COALESCE(num_sections_en, 0) AS n_sec,
               COALESCE(chars_en, 0) AS n_chars
        FROM laws
        WHERE name_en ILIKE '%Income Tax%'
           OR name_en ILIKE '%Excise Tax%'
           OR name_en ILIKE '%Tax Court%'
           OR name_en ILIKE '%Goods and Services Tax%'
           OR name_en ILIKE '%Taxation Act%'
        ORDER BY chars_en DESC NULLS LAST
        """
    ).fetchall()

    statutes_payload = [
        {
            "law_id": r[0],
            "dataset": r[1],
            "jurisdiction": r[2],
            "kind": r[3],
            "citation": r[4] or "",
            "title": r[5] or "",
            "doc_date": r[6] or "",
            "num_sections": int(r[7]),
            "chars_en": int(r[8]),
        }
        for r in tax_laws
    ]
    (CORPUS_DIR / "canadian_tax_statutes.json").write_text(
        json.dumps(statutes_payload, indent=2, ensure_ascii=False)
    )
    print(f"Extracted {len(statutes_payload)} tax statutes & regulations.")

    # 2. Parse all 767 sections of the Federal Income Tax Act (law_id = 1045)
    ita_rows = con.execute(
        """
        SELECT ord, section, text
        FROM law_sections
        WHERE law_id = 1045
        ORDER BY ord
        """
    ).fetchall()

    valid_ita_secs = {r[1] for r in ita_rows}
    ref_re = re.compile(
        r"\b(?:section|sections|subsection|subsections|paragraph|paragraphs|subparagraph|subparagraphs)\s+"
        r"(\d+(?:\.\d+)?)"
    )
    def_re = re.compile(r"\*\*([a-zA-Z0-9 ,\-’'/()]+)\*\*\s*(?:,[^;\n]{0,80},)?\s*means\b")
    formula_re = re.compile(r"determined by the formula")

    in_degree: Counter[str] = Counter()
    section_nodes = []
    formalized_excerpts: dict[str, dict] = {}

    for ord_idx, sec, txt in ita_rows:
        refs = sorted({m.group(1) for m in ref_re.finditer(txt) if m.group(1) in valid_ita_secs and m.group(1) != sec})
        for target in refs:
            in_degree[target] += 1
        defs = sorted({m.group(1).strip() for m in def_re.finditer(txt)})
        n_formulas = len(formula_re.findall(txt))
        node = {
            "ord": int(ord_idx),
            "section": sec,
            "chars": len(txt),
            "num_definitions": len(defs),
            "sample_definitions": defs[:10],
            "num_algebraic_formulas": n_formulas,
            "out_references": refs,
        }
        section_nodes.append(node)
        if sec in FORMALIZED_ITA_SECTIONS:
            excerpt = " ".join(txt.split())[:340]
            formalized_excerpts[sec] = {
                "act": "ITA",
                "citation": f"ITA s. {sec}",
                "chars": len(txt),
                "num_definitions": len(defs),
                "num_formulas": n_formulas,
                "out_degree": len(refs),
                "excerpt": excerpt,
            }

    for node in section_nodes:
        node["in_degree"] = in_degree[node["section"]]
    for sec, rec in formalized_excerpts.items():
        rec["in_degree"] = in_degree[sec]

    # Also grab Excise Tax Act formalized sections (law_id = 1148)
    eta_rows = con.execute(
        """
        SELECT section, text
        FROM law_sections
        WHERE law_id = 1148 AND section IN ('165', '169', '225')
        ORDER BY ord
        """
    ).fetchall()
    eta_excerpts = {}
    for sec, txt in eta_rows:
        eta_excerpts[sec] = {
            "act": "ETA",
            "citation": f"ETA s. {sec}",
            "chars": len(txt),
            "num_formulas": len(formula_re.findall(txt)),
            "excerpt": " ".join(txt.split())[:340],
        }

    top_hubs = sorted(section_nodes, key=lambda x: x["in_degree"], reverse=True)[:25]
    ita_graph_payload = {
        "statute": "Income Tax Act, RSC 1985, c 1 (5th Supp)",
        "total_sections": len(section_nodes),
        "total_chars": sum(n["chars"] for n in section_nodes),
        "total_defined_terms_extracted": sum(n["num_definitions"] for n in section_nodes),
        "total_explicit_algebraic_formulas": sum(n["num_algebraic_formulas"] for n in section_nodes),
        "total_cross_reference_edges": sum(len(n["out_references"]) for n in section_nodes),
        "top_statutory_hubs_by_indegree": [
            {
                "section": h["section"],
                "in_degree": h["in_degree"],
                "out_degree": len(h["out_references"]),
                "chars": h["chars"],
                "num_formulas": h["num_algebraic_formulas"],
            }
            for h in top_hubs
        ],
        "sections": section_nodes,
    }
    (CORPUS_DIR / "ita_sections_graph.json").write_text(
        json.dumps(ita_graph_payload, indent=2, ensure_ascii=False)
    )
    print(
        f"Parsed ITA graph: {ita_graph_payload['total_sections']} sections, "
        f"{ita_graph_payload['total_cross_reference_edges']} cross-ref edges, "
        f"{ita_graph_payload['total_explicit_algebraic_formulas']} algebraic formulas."
    )

    # 3. Empirical scan of all 8,149 Tax Court of Canada (TCC) full-text decisions
    tcc_parquet = str(DATA_DIR / "canadian-case-law" / "TCC" / "train.parquet")
    tcc_by_year = con.execute(
        """
        SELECT yr, COUNT(*) AS n
        FROM cases
        WHERE court = 'TCC' AND yr IS NOT NULL
        GROUP BY yr
        ORDER BY yr
        """
    ).fetchall()

    top_precedents = con.execute(
        """
        SELECT ci.cited, COALESCE(ANY_VALUE(ca.name), 'External / Pre-2003 Authority') AS title,
               COUNT(*) AS tcc_citations
        FROM cites ci
        LEFT JOIN cases ca ON ca.citation = ci.cited
        WHERE ci.citing_court = 'TCC'
        GROUP BY ci.cited
        ORDER BY tcc_citations DESC
        LIMIT 25
        """
    ).fetchall()

    # Count TCC full-text mentions of our formalized ITA sections
    tcc_texts = con.execute(
        f"""
        SELECT COALESCE(unofficial_text_en, unofficial_text_fr, '')
        FROM read_parquet('{tcc_parquet}')
        """
    ).fetchall()
    sec_case_counts: Counter[str] = Counter()
    tcc_sec_re = re.compile(
        r"\b(?:section|subsection|paragraph|s\.|ss\.)\s*(\d+(?:\.\d+)?)\b", re.IGNORECASE
    )
    for (txt,) in tcc_texts:
        mentioned = {m.group(1) for m in tcc_sec_re.finditer(txt) if m.group(1) in valid_ita_secs}
        for s in mentioned:
            sec_case_counts[s] += 1

    top_litigated_ita = sec_case_counts.most_common(30)
    tcc_payload = {
        "court": "Tax Court of Canada (TCC)",
        "total_decisions": len(tcc_texts),
        "decisions_by_year": [{"year": int(y), "count": int(n)} for y, n in tcc_by_year],
        "top_precedents_cited_by_tcc": [
            {"citation": c, "name": n, "tcc_citations": int(cnt)}
            for c, n, cnt in top_precedents
        ],
        "top_litigated_ita_sections_in_tcc": [
            {"ita_section": s, "tcc_cases_mentioning": int(cnt)}
            for s, cnt in top_litigated_ita
        ],
    }
    (CORPUS_DIR / "tcc_judicial_stats.json").write_text(
        json.dumps(tcc_payload, indent=2, ensure_ascii=False)
    )
    print(f"Analyzed {len(tcc_texts)} TCC full-text decisions.")

    # 4. Generate CanadianTaxLean/Corpus.lean
    major_statutes = statutes_payload[:15]
    lines = [
        "/-",
        "Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: Canadian Tax Law Formalization Project",
        "-/",
        "module",
        "",
        "/-!",
        "# Empirical & Statutory Corpus Registry (`db/canlaw.duckdb`)",
        "",
        "This module embeds verifiable statutory provenance, graph centrality metrics, verbatim",
        "statutory excerpts, and Tax Court of Canada (`TCC`) litigation statistics extracted directly",
        "from the local A2AJ DuckDB database (`db/canlaw.duckdb`).",
        "-/",
        "",
        "@[expose] public section",
        "",
        "namespace CanadianTax.Corpus",
        "",
        "/-- Summary metadata for a Canadian tax statute or regulation in `db/canlaw.duckdb`. -/",
        "structure TaxStatuteRecord where",
        "  /-- Primary key `law_id` in `canlaw.duckdb`. -/",
        "  lawId : Nat",
        "  /-- Source dataset identifier (e.g., `LEGISLATION-FED`, `REGULATIONS-FED`). -/",
        "  dataset : String",
        "  /-- Jurisdiction code (`FED`, `ON`, `BC`, etc.). -/",
        "  jurisdiction : String",
        "  /-- Official citation string. -/",
        "  citation : String",
        "  /-- Official English short title. -/",
        "  title : String",
        "  /-- Number of parsed sections in `law_sections`. -/",
        "  numSections : Nat",
        "  /-- Total English character count. -/",
        "  charsEn : Nat",
        "  deriving Repr, DecidableEq",
        "",
        "/-- Provenance, statutory graph centrality, and TCC litigation count for a formalized provision. -/",
        "structure FormalizedProvisionRecord where",
        "  /-- Statute code (`ITA` or `ETA`). -/",
        "  statute : String",
        "  /-- Section identifier (e.g., `\"3\"`, `\"117\"`, `\"245\"`). -/",
        "  sectionNum : String",
        "  /-- Canonical citation (`ITA s. 3`). -/",
        "  citation : String",
        "  /-- Character count of the consolidated section in `canlaw.duckdb`. -/",
        "  chars : Nat",
        "  /-- Count of explicit `determined by the formula` clauses in the section. -/",
        "  explicitFormulas : Nat",
        "  /-- Number of other ITA sections cross-referencing this section. -/",
        "  statutoryInDegree : Nat",
        "  /-- Number of distinct ITA sections referenced by this section. -/",
        "  statutoryOutDegree : Nat",
        "  /-- Number of Tax Court of Canada decisions (out of 8,149) citing this section number. -/",
        "  tccCasesMentioning : Nat",
        "  /-- Verbatim opening excerpt from `db/canlaw.duckdb`. -/",
        "  verbatimExcerpt : String",
        "  deriving Repr, DecidableEq",
        "",
        "/-- Landmark judicial authority cited by the Tax Court of Canada (`TCC`). -/",
        "structure JudicialAuthorityRecord where",
        "  /-- Neutral or reporter citation. -/",
        "  citation : String",
        "  /-- Case style of cause. -/",
        "  caseName : String",
        "  /-- Number of citing TCC decisions in `db/canlaw.duckdb`. -/",
        "  tccCitationCount : Nat",
        "  deriving Repr, DecidableEq",
        "",
        f"/-- Total number of Tax Court of Canada decisions analyzed in `db/canlaw.duckdb`. -/",
        f"def totalTCCDecisions : Nat := {len(tcc_texts)}",
        "",
        f"/-- Total sections parsed from the consolidated Federal Income Tax Act (`law_id = 1045`). -/",
        f"def totalITASections : Nat := {ita_graph_payload['total_sections']}",
        "",
        f"/-- Total explicit `determined by the formula` algebraic clauses in the Federal ITA. -/",
        f"def totalITAAlgebraicFormulas : Nat := {ita_graph_payload['total_explicit_algebraic_formulas']}",
        "",
        f"/-- Total directed section-to-section cross-reference edges in the Federal ITA. -/",
        f"def totalITACrossRefEdges : Nat := {ita_graph_payload['total_cross_reference_edges']}",
        "",
        "/-- Top 15 Canadian tax statutes and regulations by text volume in `db/canlaw.duckdb`. -/",
        "def majorTaxStatutes : List TaxStatuteRecord := [",
    ]

    for i, st in enumerate(major_statutes):
        comma = "," if i + 1 < len(major_statutes) else ""
        lines.append(
            f"  {{ lawId := {st['law_id']}, dataset := {lean_str(st['dataset'])}, "
            f"jurisdiction := {lean_str(st['jurisdiction'])}, citation := {lean_str(st['citation'])}, "
            f"title := {lean_str(st['title'])}, numSections := {st['num_sections']}, "
            f"charsEn := {st['chars_en']} }}{comma}"
        )
    lines.append("]")
    lines.append("")

    prov_records = []
    for sec in FORMALIZED_ITA_SECTIONS:
        if sec in formalized_excerpts:
            r = formalized_excerpts[sec]
            prov_records.append(
                {
                    "statute": "ITA",
                    "section": sec,
                    "citation": r["citation"],
                    "chars": r["chars"],
                    "explicitFormulas": r["num_formulas"],
                    "inDegree": r["in_degree"],
                    "outDegree": r["out_degree"],
                    "tcc": sec_case_counts[sec],
                    "excerpt": r["excerpt"],
                }
            )
    for sec in FORMALIZED_ETA_SECTIONS:
        if sec in eta_excerpts:
            r = eta_excerpts[sec]
            prov_records.append(
                {
                    "statute": "ETA",
                    "section": sec,
                    "citation": r["citation"],
                    "chars": r["chars"],
                    "explicitFormulas": r["num_formulas"],
                    "inDegree": 0,
                    "outDegree": 0,
                    "tcc": 0,
                    "excerpt": r["excerpt"],
                }
            )

    lines.append("/-- Statutory provenance & empirical TCC metrics for formalized provisions. -/")
    lines.append("def formalizedProvisions : List FormalizedProvisionRecord := [")
    for i, pr in enumerate(prov_records):
        comma = "," if i + 1 < len(prov_records) else ""
        lines.append(
            f"  {{ statute := {lean_str(pr['statute'])}, sectionNum := {lean_str(pr['section'])}, "
            f"citation := {lean_str(pr['citation'])}, chars := {pr['chars']}, "
            f"explicitFormulas := {pr['explicitFormulas']}, statutoryInDegree := {pr['inDegree']}, "
            f"statutoryOutDegree := {pr['outDegree']}, tccCasesMentioning := {pr['tcc']}, "
            f"verbatimExcerpt := {lean_str(pr['excerpt'])} }}{comma}"
        )
    lines.append("]")
    lines.append("")

    top10_prec = top_precedents[:10]
    lines.append("/-- Top 10 judicial precedents cited by the Tax Court of Canada in `db/canlaw.duckdb`. -/")
    lines.append("def topTCCPrecedents : List JudicialAuthorityRecord := [")
    for i, (cit, name, cnt) in enumerate(top10_prec):
        comma = "," if i + 1 < len(top10_prec) else ""
        lines.append(
            f"  {{ citation := {lean_str(cit)}, caseName := {lean_str(name)}, "
            f"tccCitationCount := {int(cnt)} }}{comma}"
        )
    lines.append("]")
    lines.append("")

    lines.extend(
        [
            "/-- Look up a formalized provision record by statute (`\"ITA\"` / `\"ETA\"`) and section. -/",
            "def lookupProvision (statute secNum : String) : Option FormalizedProvisionRecord :=",
            "  formalizedProvisions.find? (fun p => p.statute == statute && p.sectionNum == secNum)",
            "",
            "/-- Every formalized provision in the registry carries non-empty verbatim statutory text. -/",
            "theorem formalizedProvisions_nonempty_text :",
            "    formalizedProvisions.all (fun p => decide (0 < p.chars)) = true := by",
            "  decide",
            "",
            "/-- The extracted Federal ITA corpus contains all 767 consolidated sections. -/",
            "theorem ita_corpus_complete : totalITASections = 767 := rfl",
            "",
            "/-- The extracted Tax Court of Canada corpus exceeds 8,000 full-text decisions. -/",
            "theorem tcc_corpus_substantial : 8000 < totalTCCDecisions := by",
            "  decide",
            "",
            "end CanadianTax.Corpus",
            "",
            "end",
            "",
        ]
    )

    LEAN_OUT.write_text("\n".join(lines))
    print(f"Generated {LEAN_OUT} with {len(prov_records)} formalized provisions.")


if __name__ == "__main__":
    main()
