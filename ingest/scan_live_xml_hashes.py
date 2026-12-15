#!/usr/bin/env python3
"""
Standalone CI Live LIMS XML Scanner (`ingest/scan_live_xml_hashes.py`).

Independently scans freshly fetched Justice Canada English & French LIMS XML (`I-3.3.xml`)
using ONLY Python 3 stdlib (`xml.etree.ElementTree`, `hashlib`, `urllib`) and regenerates
`CanTax/Generated/LiveXmlHashes.lean` directly by `lims:id` lookup.

Separated completely from `ingest/parse_lims_ita.py` (`LimsAnchors.lean`) so Gate G1 compares
author-pinned hashes in `PilotTheorems.lean` against freshly scanned XML in CI.
"""

from __future__ import annotations

import argparse
import hashlib
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
DEFAULT_ENG_XML = REPO.parent / "data" / "lims-xml" / "eng" / "I-3.3.xml"
DEFAULT_FRA_XML = REPO.parent / "data" / "lims-xml" / "fra" / "I-3.3.xml"
ANCHORS_LEAN = REPO / "CanTax" / "Generated" / "LimsAnchors.lean"
OUT_LIVE_LEAN = REPO / "CanTax" / "Generated" / "LiveXmlHashes.lean"

LIVE_ENG_URLS = [
    "https://laws-lois.justice.gc.ca/eng/XML/I-3.3.xml",
    "https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-3.3.xml",
]
LIVE_FRA_URLS = [
    "https://laws-lois.justice.gc.ca/fra/XML/I-3.3.xml",
    "https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/fra/lois/I-3.3.xml",
]
LIMS_ID_ATTR = "{http://justice.gc.ca/lims}id"


def clean_ws(text: str) -> str:
    return " ".join(text.replace("\xa0", " ").replace("\u2002", " ").split())


def hash_u64(elem: ET.Element) -> int:
    raw = ET.tostring(elem, encoding="utf-8")
    digest = hashlib.sha256(raw).hexdigest()
    return int(digest[:16], 16)


def extract_formula_terms(elem: ET.Element) -> list[str]:
    terms: list[str] = []
    for fg in elem.iter("FormulaGroup"):
        for fd in fg.findall("./FormulaDefinition/FormulaTerm"):
            v = clean_ws("".join(fd.itertext()))
            if v and v not in terms:
                terms.append(v)
    return terms


def index_by_lims_id(xml_path: Path) -> dict[str, ET.Element]:
    tree = ET.parse(xml_path)
    idx: dict[str, ET.Element] = {}
    for elem in tree.getroot().iter():
        lid = elem.attrib.get(LIMS_ID_ATTR)
        if lid and lid not in idx:
            idx[lid] = elem
    return idx


def extract_tracked_lims_pairs(anchors_lean: Path) -> list[tuple[str, str]]:
    text = anchors_lean.read_text(encoding="utf-8")
    pairs: list[tuple[str, str]] = []
    seen: set[str] = set()
    pattern = re.compile(r'limsIdEn\s*:=\s*"([^"]+)"\s*\n\s*limsIdFr\s*:=\s*"([^"]*)"')
    for m in pattern.finditer(text):
        lid_en, lid_fr = m.group(1), m.group(2)
        if lid_en not in seen:
            seen.add(lid_en)
            pairs.append((lid_en, lid_fr))
    return pairs


def download_with_fallback(urls: list[str], dest: Path) -> None:
    last_err: Exception | None = None
    for url in urls:
        try:
            print(f"[G1-LiveScan] Fetching {url} ...")
            req = urllib.request.Request(url, headers={"User-Agent": "CanTax-CI-LiveScanner/0.2"})
            with urllib.request.urlopen(req, timeout=120) as resp:
                dest.write_bytes(resp.read())
            return
        except Exception as err:
            print(f"[G1-LiveScan] Primary/mirror failed ({url}): {err}")
            last_err = err
    assert last_err is not None
    raise last_err


def main() -> None:
    ap = argparse.ArgumentParser(description="Scan live Justice Canada LIMS XML into LiveXmlHashes.lean")
    ap.add_argument("--eng", type=Path, default=DEFAULT_ENG_XML, help="Path to English I-3.3.xml")
    ap.add_argument("--fra", type=Path, default=DEFAULT_FRA_XML, help="Path to French I-3.3.xml")
    ap.add_argument("--fetch-live", action="store_true", help="Fetch fresh XML from laws-lois.justice.gc.ca")
    ap.add_argument("--out", type=Path, default=OUT_LIVE_LEAN, help="Output Lean file")
    args = ap.parse_args()

    eng_path: Path = args.eng
    fra_path: Path = args.fra
    if args.fetch_live:
        tmp_dir = Path("/tmp/cantax_live_lims")
        tmp_dir.mkdir(parents=True, exist_ok=True)
        eng_path = tmp_dir / "I-3.3_eng.xml"
        fra_path = tmp_dir / "I-3.3_fra.xml"
        download_with_fallback(LIVE_ENG_URLS, eng_path)
        download_with_fallback(LIVE_FRA_URLS, fra_path)

    pairs = extract_tracked_lims_pairs(ANCHORS_LEAN)
    eng_idx = index_by_lims_id(eng_path)
    fra_idx = index_by_lims_id(fra_path)

    rows: list[str] = []
    for lid_en, lid_fr in pairs:
        el_en = eng_idx.get(lid_en)
        el_fr = fra_idx.get(lid_fr) if lid_fr else None
        he = hash_u64(el_en) if el_en is not None else 0
        hf = hash_u64(el_fr) if el_fr is not None else 0
        fts = extract_formula_terms(el_en) if el_en is not None else []
        fts_lean = "[" + ", ".join(f'"{t}"' for t in fts) + "]"
        rows.append(f'  ("{lid_en}", {he}, {hf}, {fts_lean})')

    lines = [
        "/-",
        "Copyright (c) 2026 CanTax Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: CanTax CI Live XML Hash Scanner (`ingest/scan_live_xml_hashes.py`)",
        "-/",
        "module",
        "",
        "public import CanTax.Core.Types",
        "",
        "/-!",
        "# Freshly Scanned Live LIMS XML Digests (`CanTax.Generated.LiveXmlHashes`)",
        "",
        "Generated independently by `ingest/scan_live_xml_hashes.py` from live Justice Canada XML",
        "so `Gate G1` verifies author-pinned hashes against freshly fetched XML in CI.",
        "-/",
        "",
        "set_option linter.style.longLine false",
        "",
        "@[expose] public section",
        "",
        "namespace CanTax.Generated",
        "",
        "/-- Freshly parsed `(limsIdEn, liveHashEn, liveHashFr, liveXmlFormulaTerms)` records. -/",
        "def liveXmlDigestTable : List (String × UInt64 × UInt64 × List String) := [",
        ",\n".join(rows),
        "]",
        "",
        "/-- Look up freshly scanned `(liveHashEn, liveHashFr, liveXmlFormulaTerms)` by `limsIdEn`. -/",
        "def lookupLiveXmlDigest (limsIdEn : String) : Option (UInt64 × UInt64 × List String) :=",
        "  match liveXmlDigestTable.find? (fun r => r.1 == limsIdEn) with",
        "  | some (_, he, hf, fts) => some (he, hf, fts)",
        "  | none => none",
        "",
        "end CanTax.Generated",
        "",
        "end",
        "",
    ]
    args.out.write_text("\n".join(lines), encoding="utf-8")
    print(f"[G1-LiveScan] Scanned {len(rows)} live LIMS XML anchors into {args.out}")


if __name__ == "__main__":
    main()
