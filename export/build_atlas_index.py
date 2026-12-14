"""Export scope membership, terms, clause excerpts and sample case links for the offline atlas."""
import json
import os
import xml.etree.ElementTree as ET
from pathlib import Path

import duckdb

repo = Path(__file__).resolve().parents[1]
os.chdir(repo.parent)  # The local case database uses relative paths.
out = repo / "web/data"
source = repo / "ingest/out"
bundle = json.loads((out / "cantax_atlas_bundle.js").read_text().split("=", 1)[1].strip().rstrip(";"))
galaxy = bundle["galaxy"]
index = {n["s"]: {"terms": [], "cases": []} for n in galaxy["nodes"]}
for s, div in duckdb.execute("SELECT section, subdivision FROM read_parquet(?) WHERE kind = 'Section'",
                             [str(source / "clauses.parquet")]).fetchall():
    if s in index:
        index[s]["division"] = div
# Retain both language anchors for orbiting clauses outside the pilot.
paths = {sub["p"] for n in galaxy["nodes"] for sub in n["subs"]} - {k for k, v in bundle["clauses"].items() if v["text_fr"]}
for section, clause, en, fr, text_en, text_fr in duckdb.execute("""
    SELECT section, path, lims_id_en, lims_id_fr, left(text_en, 321), left(text_fr, 321)
    FROM read_parquet(?) WHERE path IN (SELECT unnest(?)) ORDER BY section, path
""", [str(source / "clauses.parquet"), sorted(paths)]).fetchall():
    index[section].setdefault("clauses", {})[clause] = [en, fr, text_en, text_fr]
# The bilingual join misses grouped repeals whose labels contain "et" or "à".
for sec in ET.parse("data/lims-xml/fra/I-3.3.xml").iter("Section"):
    section = sec.findtext("Label", "")
    excerpts = index.get(section, {}).get("clauses", {})
    for sub in sec.findall("Subsection"):
        path = section + sub.findtext("Label", "").replace(" et ", " and ").replace(" à ", " to ")
        if path in excerpts and not excerpts[path][3]:
            excerpts[path][1] = sub.get("{http://justice.gc.ca/lims}id")
            excerpts[path][3] = "".join(sub.itertext())[:321]
for d in json.loads((source / "defined_terms.json").read_text()):
    if d["section"] in index and d["term_en"].strip():
        index[d["section"]]["terms"].append([d[k] for k in ("term_en", "defined_at", "scope_kind", "scope_value")])
for item in index.values():
    item["terms"] = item["terms"][6:]  # First six included in galaxy.nodes.
with duckdb.connect("db/canlaw.duckdb", read_only=True) as con:
    # Match the section-number scan used in build_workbench_bundle.py.
    for s, cite, name, url in con.execute(r"""
        WITH mentions AS (
            SELECT DISTINCT unnest(regexp_extract_all(unofficial_text_en,
                '(?:[Ss]ections?|[Ss]ubsections?|[Pp]aragraphs?|s\.)\s*(\d+(?:\.\d+)?)', 1)) AS sec,
                citation_en, name_en, url_en, document_date_en
            FROM cases_full WHERE dataset='TCC' AND url_en LIKE 'https://%'
        )
        SELECT sec, citation_en, name_en, url_en FROM mentions
        QUALIFY row_number() OVER (PARTITION BY sec ORDER BY document_date_en DESC, citation_en) <= 3
        ORDER BY sec, document_date_en DESC, citation_en
    """).fetchall():
        if s in index:
            index[s]["cases"].append([cite, name, url])
(out / "atlas_index.js").write_text("window.CANTAX_INDEX = " + json.dumps(index, ensure_ascii=False, indent=1) + ";\n")
