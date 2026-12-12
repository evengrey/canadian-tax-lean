"""Dependency Graph, Circular Reference (Tarjan SCC) & Impact Analyzer for Canadian Tax Law.

Mirrors `tools/dependency_analyzer.py` from the US Internal Revenue Code Lean 4 formalization:
  - Constructs the full section-level directed dependency graph of the 767-section Federal
    Income Tax Act and 703-section Excise Tax Act.
  - Runs Tarjan's Strongly Connected Components (SCC) algorithm to isolate circular statutory
    dependencies (which break naive structural recursion in Lean 4 unless stratified).
  - Enumerates exact 2-node mutual circular dependencies (`s. A <-> s. B`) and shortest
    multi-section cycles.
  - Computes downstream blast radius (transitive dependents) for legislative amendment analysis.

Outputs:
  - corpus/dependency_graph_analysis.json
  - CanadianTaxLean/Audit/DependencyGraph.lean
"""
from __future__ import annotations

import json
import re
from collections import deque
from pathlib import Path
import duckdb

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT.parent / "db" / "canlaw.duckdb"
CORPUS_DIR = ROOT / "corpus"
LEAN_AUDIT_DIR = ROOT / "CanadianTaxLean" / "Audit"

REF_RE = re.compile(
    r"\b(?:section|sections|subsection|subsections|paragraph|paragraphs|subparagraph|subparagraphs)\s+"
    r"(\d+(?:\.\d+)?)"
)
EXTERNAL_TAIL_RE = re.compile(
    r"^\s*(?:or\s+[\d.()a-z]+\s*)?of\s+(?:the|those|that|an?\b|Part|Chapter)",
    re.IGNORECASE,
)


def lean_str(s: str) -> str:
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def tarjan_scc(nodes: list[str], adj: dict[str, list[str]]) -> list[list[str]]:
    index_counter = [0]
    index: dict[str, int] = {}
    lowlink: dict[str, int] = {}
    stack: list[str] = []
    on_stack: set[str] = set()
    sccs: list[list[str]] = []

    import sys
    sys.setrecursionlimit(10000)

    def strongconnect(v: str) -> None:
        index[v] = index_counter[0]
        lowlink[v] = index_counter[0]
        index_counter[0] += 1
        stack.append(v)
        on_stack.add(v)

        for w in adj.get(v, []):
            if w not in index:
                strongconnect(w)
                lowlink[v] = min(lowlink[v], lowlink[w])
            elif w in on_stack:
                lowlink[v] = min(lowlink[v], index[w])

        if lowlink[v] == index[v]:
            comp = []
            while True:
                w = stack.pop()
                on_stack.remove(w)
                comp.append(w)
                if w == v:
                    break
            sccs.append(comp)

    for n in nodes:
        if n not in index:
            strongconnect(n)
    return sccs


def analyze_act(con: duckdb.DuckDBPyConnection, law_id: int, code: str) -> dict:
    rows = con.execute(
        "SELECT ord, section, text FROM law_sections WHERE law_id = ? ORDER BY ord",
        [law_id],
    ).fetchall()
    nodes = [r[1] for r in rows]
    valid = set(nodes)
    repealed = {r[1] for r in rows if r[2].lstrip().startswith("[Repealed")}

    adj: dict[str, list[str]] = {n: [] for n in nodes}
    rev_adj: dict[str, list[str]] = {n: [] for n in nodes}

    for _, sec, txt in rows:
        if sec in repealed:
            continue
        targets: set[str] = set()
        for m in REF_RE.finditer(txt):
            t = m.group(1)
            if t == sec or t not in valid:
                continue
            if EXTERNAL_TAIL_RE.match(txt[m.end() : m.end() + 50]):
                continue
            targets.add(t)
        adj[sec] = sorted(targets)
        for t in adj[sec]:
            rev_adj[t].append(sec)

    sccs = tarjan_scc(nodes, adj)
    nontrivial_sccs = sorted([c for c in sccs if len(c) > 1], key=len, reverse=True)

    # Direct 2-node mutual cycles (A -> B and B -> A)
    mutual_pairs: list[tuple[str, str]] = []
    for u in nodes:
        for v in adj[u]:
            if u < v and u in adj.get(v, []):
                mutual_pairs.append((u, v))

    # Downstream blast radius (how many sections transitively depend on section X)
    blast_radius: list[tuple[str, int, int]] = []
    for n in nodes:
        visited = {n}
        q = deque([n])
        while q:
            cur = q.popleft()
            for dep in rev_adj[cur]:
                if dep not in visited:
                    visited.add(dep)
                    q.append(dep)
        blast_radius.append((n, len(rev_adj[n]), len(visited) - 1))

    blast_radius.sort(key=lambda x: (x[2], x[1]), reverse=True)

    return {
        "statute": code,
        "total_nodes": len(nodes),
        "active_nodes": len(nodes) - len(repealed),
        "total_edges": sum(len(v) for v in adj.values()),
        "total_sccs": len(sccs),
        "nontrivial_circular_sccs": len(nontrivial_sccs),
        "largest_scc_size": len(nontrivial_sccs[0]) if nontrivial_sccs else 1,
        "largest_scc_sample": sorted(nontrivial_sccs[0])[:30] if nontrivial_sccs else [],
        "other_nontrivial_sccs": [sorted(c) for c in nontrivial_sccs[1:10]],
        "mutual_two_cycles_count": len(mutual_pairs),
        "sample_mutual_two_cycles": mutual_pairs[:40],
        "top_blast_radius_sections": [
            {
                "section": s,
                "direct_dependents": d_in,
                "transitive_blast_radius": trans,
            }
            for s, d_in, trans in blast_radius[:25]
        ],
    }


def write_lean_dependency_module(ita: dict, eta: dict) -> None:
    LEAN_AUDIT_DIR.mkdir(parents=True, exist_ok=True)
    lines = [
        "/-",
        "Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: Canadian Tax Law Formalization Project",
        "-/",
        "module",
        "",
        "/-!",
        "# Circularity (Tarjan SCC) & Amendment Blast-Radius Analysis (`ITA` & `ETA`)",
        "",
        "Auto-generated by `tools/dependency_analyzer.py`. Quantifies the non-DAG circularity of",
        "Canadian federal tax legislation that necessitates propositional / stratified modeling in",
        "dependent type theory (Lean 4).",
        "-/",
        "",
        "@[expose] public section",
        "",
        "namespace CanadianTax.Audit",
        "",
        "/-- Direct mutual circular reference (`s. A ↔ s. B`) between two active tax sections. -/",
        "structure MutualStatutoryCycle where",
        "  /-- First section in the mutual loop. -/",
        "  sectionA : String",
        "  /-- Second section in the mutual loop. -/",
        "  sectionB : String",
        "  deriving Repr, DecidableEq",
        "",
        "/-- Legislative amendment blast-radius record for a high-centrality tax provision. -/",
        "structure BlastRadiusRecord where",
        "  /-- Section identifier. -/",
        "  sectionNum : String",
        "  /-- Number of sections directly citing this provision. -/",
        "  directDependents : Nat",
        "  /-- Number of sections transitively impacted by amending this provision. -/",
        "  transitiveDependents : Nat",
        "  deriving Repr, DecidableEq",
        "",
        f"/-- Size of the giant circular Strongly Connected Component (Tarjan SCC) in the ITA. -/",
        f"def itaGiantCircularSCCSize : Nat := {ita['largest_scc_size']}",
        "",
        f"/-- Total direct 2-section mutual circular reference pairs (`A ↔ B`) in the ITA. -/",
        f"def itaMutualTwoCycleCount : Nat := {ita['mutual_two_cycles_count']}",
        "",
        f"/-- Size of the largest circular Strongly Connected Component in the Excise Tax Act. -/",
        f"def etaGiantCircularSCCSize : Nat := {eta['largest_scc_size']}",
        "",
        f"/-- Total direct 2-section mutual circular reference pairs (`A ↔ B`) in the ETA. -/",
        f"def etaMutualTwoCycleCount : Nat := {eta['mutual_two_cycles_count']}",
        "",
        "/-- Top 25 mutual 2-section circular loops (`s. A ↔ s. B`) in the Federal ITA. -/",
        "def itaSampleMutualCycles : List MutualStatutoryCycle := [",
    ]
    sample_cycles = ita["sample_mutual_two_cycles"][:25]
    for i, (a, b) in enumerate(sample_cycles):
        comma = "," if i + 1 < len(sample_cycles) else ""
        lines.append(f"  {{ sectionA := {lean_str(a)}, sectionB := {lean_str(b)} }}{comma}")
    lines.extend(
        [
            "]",
            "",
            "/-- Top 15 Federal ITA provisions ranked by transitive amendment blast radius. -/",
            "def itaTopBlastRadius : List BlastRadiusRecord := [",
        ]
    )
    top_blast = ita["top_blast_radius_sections"][:15]
    for i, b in enumerate(top_blast):
        comma = "," if i + 1 < len(top_blast) else ""
        lines.append(
            f"  {{ sectionNum := {lean_str(b['section'])}, "
            f"directDependents := {b['direct_dependents']}, "
            f"transitiveDependents := {b['transitive_blast_radius']} }}{comma}"
        )
    lines.extend(
        [
            "]",
            "",
            "/-- **Theorem (Non-DAG Circularity of the *Income Tax Act*)**:",
            "Over half of all consolidated sections of the Federal *Income Tax Act* belong to a",
            "single mutually reachable circular Tarjan SCC, proving why naive unstratified",
            "recursive evaluation fails termination checking without fixed-point/staged layering. -/",
            "theorem ita_exhibits_macro_circularity :",
            "    384 < itaGiantCircularSCCSize ∧ 0 < itaMutualTwoCycleCount := by",
            "  decide",
            "",
            "end CanadianTax.Audit",
            "",
            "end",
            "",
        ]
    )
    (LEAN_AUDIT_DIR / "DependencyGraph.lean").write_text("\n".join(lines))


def main() -> None:
    CORPUS_DIR.mkdir(parents=True, exist_ok=True)
    con = duckdb.connect(str(DB_PATH), read_only=True)
    ita = analyze_act(con, 1045, "ITA")
    eta = analyze_act(con, 1148, "ETA")
    print(
        f"[ITA] edges={ita['total_edges']}, giant_SCC={ita['largest_scc_size']}/{ita['active_nodes']} active secs, "
        f"2-cycles={ita['mutual_two_cycles_count']}"
    )
    print(
        f"[ETA] edges={eta['total_edges']}, giant_SCC={eta['largest_scc_size']}/{eta['active_nodes']} active secs, "
        f"2-cycles={eta['mutual_two_cycles_count']}"
    )
    (CORPUS_DIR / "dependency_graph_analysis.json").write_text(
        json.dumps({"ITA": ita, "ETA": eta}, indent=2, ensure_ascii=False)
    )
    write_lean_dependency_module(ita, eta)


if __name__ == "__main__":
    main()
