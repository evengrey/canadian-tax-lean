#!/usr/bin/env python3
"""
Check our Python transcription of CaTax's basic CWB (`catax_oracle_cents` in
fuzz_100k_oracles.py) against Lexifina's own executable, `caglobal`, built from
lexifina/lean-tax-models (global/americas/ca/lean).

Both sides get the same households (tax year 2025, Ontario, the executable's only province):
one or two adults aged 19 or over, wages only, children or none, and some adults who filed no
return (`caCwbNoReturnFiled`). `caglobal` computes each adult's net income itself; the
transcription is given those net incomes (`netIncomeCents`) as adjusted net income and the wages
as working income, so what is compared is the s. 122.7(2) formula, the s. 122.7(1.3) secondary
earner exemption and the filing rule, not CaTax's net income.

Usage:
  python3 oracles/catax_binary_check.py --caglobal <path to .lake/build/bin/caglobal> \
      --commit <lean-tax-models commit> [--n 20000] [--seed 20261217]
Writes oracles/out/catax_binary_check.json.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import random
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("fuzz", HERE / "fuzz_100k_oracles.py")
fuzz = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fuzz)


def person(age: int, filed: bool, has_spouse: bool, has_child: bool) -> dict:
    return {"resident": True, "filed": filed, "age": age, "has_spouse": has_spouse,
            "has_child": has_child, "has_elig_dep": has_child, "exempt_149": False,
            "prison_days": 0, "student_weeks": 0, "dtc": False}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--caglobal", type=Path, required=True)
    ap.add_argument("--commit", required=True)
    ap.add_argument("--n", type=int, default=20000)
    ap.add_argument("--seed", type=int, default=20261217)
    a = ap.parse_args()

    rng = random.Random(a.seed)
    params = fuzz.load_cwb_params()[2025]
    cases = []
    for i in range(a.n):
        couple = rng.random() < 0.45
        kids = rng.choice([0, 0, 0, 1, 2])
        adults = []
        for _ in range(2 if couple else 1):
            ad = {"age": rng.choice([19, 22, 28, 35, 45, 58]),
                  "wages": rng.choice([0, rng.randint(0, 6000), rng.randint(0, 70000)])}
            if rng.random() < 0.08:
                ad["caCwbNoReturnFiled"] = True
            adults.append(ad)
        cases.append({"id": f"h{i}", "adults": adults, "married": couple,
                      "children": [{"age": rng.randint(0, 17)} for _ in range(kids)]})

    proc = subprocess.run([str(a.caglobal)], input="".join(json.dumps(c) + "\n" for c in cases),
                          capture_output=True, text=True, check=True)
    outs = [json.loads(l) for l in proc.stdout.splitlines() if l.strip()]
    assert len(outs) == len(cases), (len(outs), len(cases))

    match, diffs, by_kind = 0, [], {}
    nonzero = phase_out = cap = 0
    for c, o in zip(cases, outs):
        det = o["detail"]
        nets = [p["netIncomeCents"] for p in det["persons"]]
        couple = c["married"]
        kids = len(c["children"]) > 0
        ad = c["adults"]
        claimant = person(ad[0]["age"], not ad[0].get("caCwbNoReturnFiled"), couple, kids)
        spouse = person(ad[1]["age"], not ad[1].get("caCwbNoReturnFiled"), True, kids) if couple else None
        hh = {"claimant": claimant, "spouse": spouse,
              "wi_c_cents": 100 * ad[0]["wages"], "wi_s_cents": 100 * ad[1]["wages"] if couple else 0,
              "ani_c_cents": nets[0], "ani_s_cents": nets[1] if couple else 0}
        ours = fuzz.catax_oracle_cents(params, hh)
        theirs = det["cwbCents"]
        fam = couple or kids
        maxc = 100 * (params["max_family_dollars"] if fam else params["max_single_dollars"])
        thr = 100 * (params["phase_out_family_dollars"] if fam else params["phase_out_single_dollars"])
        nonzero += theirs > 0
        cap += theirs == maxc
        phase_out += 0 < theirs < maxc and sum(nets) > thr
        kind = ("couple" if couple else "single") + ("+children" if kids else "") + \
               ("+nonfiler" if any(x.get("caCwbNoReturnFiled") for x in ad) else "")
        k = by_kind.setdefault(kind, [0, 0])
        k[1] += 1
        if ours == theirs:
            match += 1
            k[0] += 1
        elif len(diffs) < 25:
            diffs.append({"case": c, "net_income_cents": nets, "transcription_cents": ours,
                          "caglobal_cents": theirs})

    report = {
        "comparator": f"lexifina/lean-tax-models@{a.commit} global/americas/ca/lean, executable caglobal "
                      "(Canada federal + Ontario 2025)",
        "transcription": "oracles/fuzz_100k_oracles.py catax_oracle_cents, 2025 parameters "
                         "(params/ita_122_7_cwb.yaml)",
        "scope": "tax year 2025; adults 19+; wages only; resident, not exempt, no student or prison "
                 "facts; no disability supplement; adjusted net income = caglobal netIncomeCents",
        "seed": a.seed,
        "households": len(cases),
        "exact_cent_matches": match,
        "agreement_pct": round(100 * match / len(cases), 3),
        "caglobal_cwb_nonzero": nonzero,
        "caglobal_cwb_at_maximum": cap,
        "caglobal_cwb_partly_phased_out": phase_out,
        "by_household_kind": {k: {"matches": v[0], "cases": v[1]} for k, v in sorted(by_kind.items())},
        "first_differences": diffs,
    }
    out = HERE / "out" / "catax_binary_check.json"
    out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: report[k] for k in ("households", "exact_cent_matches", "agreement_pct",
                                              "caglobal_cwb_nonzero", "caglobal_cwb_at_maximum",
                                              "caglobal_cwb_partly_phased_out")}, indent=2))


if __name__ == "__main__":
    main()
