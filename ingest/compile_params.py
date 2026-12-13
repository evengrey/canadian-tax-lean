#!/usr/bin/env python3
"""
Compiles OpenFisca-style dated YAML parameter files (`params/*.yaml`) into
type-safe single-snapshot Lean 4 `DatedParams` records (`CanTax/Generated/Params.lean`).

Guarantees at the type level (Gate G5) that parameters from different taxation years
(e.g., 2025 brackets with 2026's 14% rate) can never be mixed in a computation or witness.
"""

from __future__ import annotations

from pathlib import Path
import yaml

REPO = Path(__file__).resolve().parents[1]
PARAMS_DIR = REPO / "params"
OUT_LEAN = REPO / "CanTax" / "Generated" / "Params.lean"


def main() -> None:
    idx_data = yaml.safe_load((PARAMS_DIR / "ita_117_1_indexation.yaml").read_text())
    cwb_data = yaml.safe_load((PARAMS_DIR / "ita_122_7_cwb.yaml").read_text())

    lines = [
        "/-",
        "Copyright (c) 2026 CanTax Formalization Project. All rights reserved.",
        "Released under Apache 2.0 license as described in the file LICENSE.",
        "Authors: CanTax Dated Parameter Compiler (from params/*.yaml)",
        "-/",
        "module",
        "",
        "public import CanTax.Core.Types",
        "",
        "/-!",
        "# Dated & Sourced Statutory Parameter Snapshots (`CanTax.Generated.Params`)",
        "",
        "Auto-generated from `params/ita_117_1_indexation.yaml` and `params/ita_122_7_cwb.yaml`.",
        "Locks every calculation and `NonVacuous` witness to a single `(TaxYear, Province)` snapshot.",
        "-/",
        "",
        "set_option linter.style.longLine false",
        "",
        "@[expose] public section",
        "",
        "namespace CanTax.Generated",
        "",
        "open CanTax.Core",
        "",
        "/-- Single-year, single-jurisdiction statutory parameter vector (`ITA ss. 117(2), 117.1, 122.7, 122.71`). -/",
        "structure DatedParams where",
        "  year : TaxYear",
        "  province : Province",
        "  fedLowestRateBps : ℕ",
        "  fedRate2Bps : ℕ",
        "  fedRate3Bps : ℕ",
        "  fedRate4Bps : ℕ",
        "  fedRate5Bps : ℕ",
        "  fedThreshold1Dollars : ℤ",
        "  fedThreshold2Dollars : ℤ",
        "  fedThreshold3Dollars : ℤ",
        "  fedThreshold4Dollars : ℤ",
        "  bpaMinDollars : ℤ",
        "  bpaMaxDollars : ℤ",
        "  cwbWorkFloorBasicDollars : ℤ",
        "  cwbWorkFloorDisabilityDollars : ℤ",
        "  cwbPhaseInRateBps : ℕ",
        "  cwbDisabilityPhaseInRateBps : ℕ",
        "  cwbPhaseOutRateBps : ℕ",
        "  cwbPhaseOutFamilyRateBps : ℕ",
        "  cwbDisabilityPhaseOutRateBps : ℕ",
        "  cwbPhaseOutDualDisBps : ℕ",
        "  cwbMaxSingleDollars : ℤ",
        "  cwbMaxFamilyDollars : ℤ",
        "  cwbMaxDisabilityDollars : ℤ",
        "  cwbPhaseOutSingleDollars : ℤ",
        "  cwbPhaseOutFamilyDollars : ℤ",
        "  cwbDisabilityPhaseOutSingleDollars : ℤ",
        "  cwbDisabilityPhaseOutFamilyDollars : ℤ",
        "  cwbSecondaryEarnerExemptionDollars : ℤ",
        "  sourceCitation : String",
        "  deriving Repr, DecidableEq, Inhabited",
        "",
    ]

    year_enums = {2024: ".Y2024", 2025: ".Y2025", 2026: ".Y2026"}
    prov_enums = {
        "FedDefault": ".FedDefault",
        "ON": ".ON",
        "BC": ".BC",
        "AB": ".AB",
        "QC": ".QC",
        "NU": ".NU",
    }

    emitted_defs: list[tuple[int, str, str]] = []
    for yr in (2024, 2025, 2026):
        fb = idx_data["federal_brackets"][yr]
        cwb_fed = cwb_data["federal_standard_schedule_by_year"][yr]
        for prov in ("FedDefault", "ON", "BC", "AB", "QC", "NU"):
            if yr == 2025 and prov in cwb_data.get("provincial_reconfigurations_2025", {}):
                cw = cwb_data["provincial_reconfigurations_2025"][prov]
            else:
                cw = cwb_fed
            def_name = f"params_{yr}_{prov}"
            emitted_defs.append((yr, prov, def_name))
            src = f"{fb['source_ref']} | {cw['source_ref']}"
            lines.extend(
                [
                    f"/-- Official dated parameter snapshot for `({yr}, {prov})`. -/",
                    f"def {def_name} : DatedParams :=",
                    f"  {{ year := {year_enums[yr]}",
                    f"    province := {prov_enums[prov]}",
                    f"    fedLowestRateBps := {fb['lowest_rate_bps']}",
                    f"    fedRate2Bps := {fb['rate2_bps']}",
                    f"    fedRate3Bps := {fb['rate3_bps']}",
                    f"    fedRate4Bps := {fb['rate4_bps']}",
                    f"    fedRate5Bps := {fb['rate5_bps']}",
                    f"    fedThreshold1Dollars := {fb['threshold1_dollars']}",
                    f"    fedThreshold2Dollars := {fb['threshold2_dollars']}",
                    f"    fedThreshold3Dollars := {fb['threshold3_dollars']}",
                    f"    fedThreshold4Dollars := {fb['threshold4_dollars']}",
                    f"    bpaMinDollars := {fb['bpa_min_dollars']}",
                    f"    bpaMaxDollars := {fb['bpa_max_dollars']}",
                    f"    cwbWorkFloorBasicDollars := {cw['work_floor_basic_dollars']}",
                    f"    cwbWorkFloorDisabilityDollars := {cw['work_floor_disability_dollars']}",
                    f"    cwbPhaseInRateBps := {cw['phase_in_rate_bps']}",
                    f"    cwbDisabilityPhaseInRateBps := {cw.get('disability_phase_in_rate_bps', cw['phase_in_rate_bps'])}",
                    f"    cwbPhaseOutRateBps := {cw['phase_out_rate_bps']}",
                    f"    cwbPhaseOutFamilyRateBps := {cw.get('phase_out_family_rate_bps', cw['phase_out_rate_bps'])}",
                    f"    cwbDisabilityPhaseOutRateBps := {cw.get('disability_phase_out_rate_bps', cw['phase_out_rate_bps'])}",
                    f"    cwbPhaseOutDualDisBps := {cw['phase_out_dual_disability_bps']}",
                    f"    cwbMaxSingleDollars := {cw['max_single_dollars']}",
                    f"    cwbMaxFamilyDollars := {cw['max_family_dollars']}",
                    f"    cwbMaxDisabilityDollars := {cw['max_disability_dollars']}",
                    f"    cwbPhaseOutSingleDollars := {cw['phase_out_single_dollars']}",
                    f"    cwbPhaseOutFamilyDollars := {cw['phase_out_family_dollars']}",
                    f"    cwbDisabilityPhaseOutSingleDollars := {cw['sched6_disability_threshold_single_dollars']}",
                    f"    cwbDisabilityPhaseOutFamilyDollars := {cw['sched6_disability_threshold_family_dollars']}",
                    f"    cwbSecondaryEarnerExemptionDollars := {cw['secondary_earner_exemption_dollars']}",
                    f'    sourceCitation := "{src}" }}',
                    "",
                ]
            )

    lines.extend(
        [
            "/-- Total dated parameter lookup for any `(TaxYear, Province)` pair (`2024–2026`). -/",
            "def lookupDatedParams (y : TaxYear) (p : Province) : DatedParams :=",
            "  match y, p with",
        ]
    )
    for yr, prov, dname in emitted_defs:
        lines.append(f"  | {year_enums[yr]}, {prov_enums[prov]} => {dname}")

    lines.extend(
        [
            "",
            "end CanTax.Generated",
            "",
            "end",
            "",
        ]
    )
    OUT_LEAN.write_text("\n".join(lines))
    print(f"[OK] Compiled {len(emitted_defs)} dated parameter snapshots to {OUT_LEAN}")


if __name__ == "__main__":
    main()
