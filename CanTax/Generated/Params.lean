/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Dated Parameter Compiler (from params/*.yaml)
-/
module

public import CanTax.Core.Types

/-!
# Dated & Sourced Statutory Parameter Snapshots (`CanTax.Generated.Params`)

Auto-generated from `params/ita_117_1_indexation.yaml` and `params/ita_122_7_cwb.yaml`.
Locks every calculation and `NonVacuous` witness to a single `(TaxYear, Province)` snapshot.
-/

set_option linter.style.longLine false

@[expose] public section

namespace CanTax.Generated

open CanTax.Core

/-- Single-year, single-jurisdiction statutory parameter vector (`ITA ss. 117(2), 117.1, 122.7, 122.71`). -/
structure DatedParams where
  year : TaxYear
  province : Province
  fedLowestRateBps : ℕ
  fedRate2Bps : ℕ
  fedRate3Bps : ℕ
  fedRate4Bps : ℕ
  fedRate5Bps : ℕ
  fedThreshold1Dollars : ℤ
  fedThreshold2Dollars : ℤ
  fedThreshold3Dollars : ℤ
  fedThreshold4Dollars : ℤ
  bpaMinDollars : ℤ
  bpaMaxDollars : ℤ
  cwbWorkFloorBasicDollars : ℤ
  cwbWorkFloorDisabilityDollars : ℤ
  cwbPhaseInRateBps : ℕ
  cwbDisabilityPhaseInRateBps : ℕ
  cwbPhaseOutRateBps : ℕ
  cwbPhaseOutFamilyRateBps : ℕ
  cwbDisabilityPhaseOutRateBps : ℕ
  cwbPhaseOutDualDisBps : ℕ
  cwbMaxSingleDollars : ℤ
  cwbMaxFamilyDollars : ℤ
  cwbMaxDisabilityDollars : ℤ
  cwbPhaseOutSingleDollars : ℤ
  cwbPhaseOutFamilyDollars : ℤ
  cwbDisabilityPhaseOutSingleDollars : ℤ
  cwbDisabilityPhaseOutFamilyDollars : ℤ
  cwbSecondaryEarnerExemptionDollars : ℤ
  sourceCitation : String
  deriving Repr, DecidableEq, Inhabited

/-- Official dated parameter snapshot for `(2024, FedDefault)`. -/
def params_2024_FedDefault : DatedParams :=
  { year := .Y2024
    province := .FedDefault
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2024, ON)`. -/
def params_2024_ON : DatedParams :=
  { year := .Y2024
    province := .ON
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2024, BC)`. -/
def params_2024_BC : DatedParams :=
  { year := .Y2024
    province := .BC
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2024, AB)`. -/
def params_2024_AB : DatedParams :=
  { year := .Y2024
    province := .AB
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2024, QC)`. -/
def params_2024_QC : DatedParams :=
  { year := .Y2024
    province := .QC
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2024, NU)`. -/
def params_2024_NU : DatedParams :=
  { year := .Y2024
    province := .NU
    fedLowestRateBps := 1500
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 55867
    fedThreshold2Dollars := 111733
    fedThreshold3Dollars := 173205
    fedThreshold4Dollars := 246752
    bpaMinDollars := 14156
    bpaMaxDollars := 15705
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1590
    cwbMaxFamilyDollars := 2739
    cwbMaxDisabilityDollars := 821
    cwbPhaseOutSingleDollars := 26149
    cwbPhaseOutFamilyDollars := 29833
    cwbDisabilityPhaseOutSingleDollars := 36748
    cwbDisabilityPhaseOutFamilyDollars := 48091
    cwbSecondaryEarnerExemptionDollars := 15955
    sourceCitation := "CRA Indexation Chart 2024; ITA s. 117(2) in force 2024 | CRA Schedule 6 (5000-S6-24e) & CRA Indexation Chart 2024" }

/-- Official dated parameter snapshot for `(2025, FedDefault)`. -/
def params_2025_FedDefault : DatedParams :=
  { year := .Y2025
    province := .FedDefault
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1633
    cwbMaxFamilyDollars := 2813
    cwbMaxDisabilityDollars := 843
    cwbPhaseOutSingleDollars := 26855
    cwbPhaseOutFamilyDollars := 30639
    cwbDisabilityPhaseOutSingleDollars := 37740
    cwbDisabilityPhaseOutFamilyDollars := 49389
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5000-S6 E (25) Lines 14–38 & CRA Indexation Chart 2025" }

/-- Official dated parameter snapshot for `(2025, ON)`. -/
def params_2025_ON : DatedParams :=
  { year := .Y2025
    province := .ON
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1633
    cwbMaxFamilyDollars := 2813
    cwbMaxDisabilityDollars := 843
    cwbPhaseOutSingleDollars := 26855
    cwbPhaseOutFamilyDollars := 30639
    cwbDisabilityPhaseOutSingleDollars := 37740
    cwbDisabilityPhaseOutFamilyDollars := 49389
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5000-S6 E (25) Lines 14–38 & CRA Indexation Chart 2025" }

/-- Official dated parameter snapshot for `(2025, BC)`. -/
def params_2025_BC : DatedParams :=
  { year := .Y2025
    province := .BC
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1633
    cwbMaxFamilyDollars := 2813
    cwbMaxDisabilityDollars := 843
    cwbPhaseOutSingleDollars := 26855
    cwbPhaseOutFamilyDollars := 30639
    cwbDisabilityPhaseOutSingleDollars := 37740
    cwbDisabilityPhaseOutFamilyDollars := 49389
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5000-S6 E (25) Lines 14–38 & CRA Indexation Chart 2025" }

/-- Official dated parameter snapshot for `(2025, AB)`. -/
def params_2025_AB : DatedParams :=
  { year := .Y2025
    province := .AB
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 2760
    cwbWorkFloorDisabilityDollars := 910
    cwbPhaseInRateBps := 2100
    cwbDisabilityPhaseInRateBps := 2600
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1750
    cwbMaxFamilyDollars := 2619
    cwbMaxDisabilityDollars := 843
    cwbPhaseOutSingleDollars := 26159
    cwbPhaseOutFamilyDollars := 32772
    cwbDisabilityPhaseOutSingleDollars := 37826
    cwbDisabilityPhaseOutFamilyDollars := 50232
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5009-S6 E (25) (Alberta Schedule 6, 2025: 21%/26% phase-in, $1,750/$2,619 max, $37,826/$50,232 cutoffs)" }

/-- Official dated parameter snapshot for `(2025, QC)`. -/
def params_2025_QC : DatedParams :=
  { year := .Y2025
    province := .QC
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 2400
    cwbWorkFloorDisabilityDollars := 1200
    cwbPhaseInRateBps := 3730
    cwbDisabilityPhaseInRateBps := 4000
    cwbPhaseOutRateBps := 2000
    cwbPhaseOutFamilyRateBps := 2000
    cwbDisabilityPhaseOutRateBps := 2000
    cwbPhaseOutDualDisBps := 1000
    cwbMaxSingleDollars := 3812
    cwbMaxFamilyDollars := 5943
    cwbMaxDisabilityDollars := 851
    cwbPhaseOutSingleDollars := 14170
    cwbPhaseOutFamilyDollars := 21787
    cwbDisabilityPhaseOutSingleDollars := 33230
    cwbDisabilityPhaseOutFamilyDollars := 51504
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5005-S6 E (25) (Quebec Schedule 6, 2025: 37.3% in, 20% out, $33,230.35 / $51,504.09 cutoffs)" }

/-- Official dated parameter snapshot for `(2025, NU)`. -/
def params_2025_NU : DatedParams :=
  { year := .Y2025
    province := .NU
    fedLowestRateBps := 1450
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 57375
    fedThreshold2Dollars := 114750
    fedThreshold3Dollars := 177882
    fedThreshold4Dollars := 253414
    bpaMinDollars := 14538
    bpaMaxDollars := 16129
    cwbWorkFloorBasicDollars := 6000
    cwbWorkFloorDisabilityDollars := 4800
    cwbPhaseInRateBps := 1400
    cwbDisabilityPhaseInRateBps := 2600
    cwbPhaseOutRateBps := 400
    cwbPhaseOutFamilyRateBps := 800
    cwbDisabilityPhaseOutRateBps := 1200
    cwbPhaseOutDualDisBps := 600
    cwbMaxSingleDollars := 1621
    cwbMaxFamilyDollars := 2435
    cwbMaxDisabilityDollars := 936
    cwbPhaseOutSingleDollars := 26832
    cwbPhaseOutFamilyDollars := 36927
    cwbDisabilityPhaseOutSingleDollars := 67357
    cwbDisabilityPhaseOutFamilyDollars := 67365
    cwbSecondaryEarnerExemptionDollars := 16386
    sourceCitation := "CRA Indexation Chart 2025; S.C. 2026, c. 2, s. 2(3) | CRA Form 5014-S6 E (25) (Nunavut Schedule 6, 2025: $6,000 floor, 14% in, $1,621/$2,435 max, 4%/8% taper to $67,357/$67,365)" }

/-- Official dated parameter snapshot for `(2026, FedDefault)`. -/
def params_2026_FedDefault : DatedParams :=
  { year := .Y2026
    province := .FedDefault
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Official dated parameter snapshot for `(2026, ON)`. -/
def params_2026_ON : DatedParams :=
  { year := .Y2026
    province := .ON
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Official dated parameter snapshot for `(2026, BC)`. -/
def params_2026_BC : DatedParams :=
  { year := .Y2026
    province := .BC
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Official dated parameter snapshot for `(2026, AB)`. -/
def params_2026_AB : DatedParams :=
  { year := .Y2026
    province := .AB
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Official dated parameter snapshot for `(2026, QC)`. -/
def params_2026_QC : DatedParams :=
  { year := .Y2026
    province := .QC
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Official dated parameter snapshot for `(2026, NU)`. -/
def params_2026_NU : DatedParams :=
  { year := .Y2026
    province := .NU
    fedLowestRateBps := 1400
    fedRate2Bps := 2050
    fedRate3Bps := 2600
    fedRate4Bps := 2900
    fedRate5Bps := 3300
    fedThreshold1Dollars := 58523
    fedThreshold2Dollars := 117045
    fedThreshold3Dollars := 181440
    fedThreshold4Dollars := 258482
    bpaMinDollars := 14829
    bpaMaxDollars := 16452
    cwbWorkFloorBasicDollars := 3000
    cwbWorkFloorDisabilityDollars := 1150
    cwbPhaseInRateBps := 2700
    cwbDisabilityPhaseInRateBps := 2700
    cwbPhaseOutRateBps := 1500
    cwbPhaseOutFamilyRateBps := 1500
    cwbDisabilityPhaseOutRateBps := 1500
    cwbPhaseOutDualDisBps := 750
    cwbMaxSingleDollars := 1665
    cwbMaxFamilyDollars := 2869
    cwbMaxDisabilityDollars := 860
    cwbPhaseOutSingleDollars := 27392
    cwbPhaseOutFamilyDollars := 31251
    cwbDisabilityPhaseOutSingleDollars := 38495
    cwbDisabilityPhaseOutFamilyDollars := 50377
    cwbSecondaryEarnerExemptionDollars := 16714
    sourceCitation := "CRA Indexation Chart 2026 (+2.0% CPI); S.C. 2026, c. 2, s. 2(2) | CRA Indexation Chart 2026 (+2.0% unrounded s. 117.1(1) CPI chain)" }

/-- Total dated parameter lookup for any `(TaxYear, Province)` pair (`2024–2026`). -/
def lookupDatedParams (y : TaxYear) (p : Province) : DatedParams :=
  match y, p with
  | .Y2024, .FedDefault => params_2024_FedDefault
  | .Y2024, .ON => params_2024_ON
  | .Y2024, .BC => params_2024_BC
  | .Y2024, .AB => params_2024_AB
  | .Y2024, .QC => params_2024_QC
  | .Y2024, .NU => params_2024_NU
  | .Y2025, .FedDefault => params_2025_FedDefault
  | .Y2025, .ON => params_2025_ON
  | .Y2025, .BC => params_2025_BC
  | .Y2025, .AB => params_2025_AB
  | .Y2025, .QC => params_2025_QC
  | .Y2025, .NU => params_2025_NU
  | .Y2026, .FedDefault => params_2026_FedDefault
  | .Y2026, .ON => params_2026_ON
  | .Y2026, .BC => params_2026_BC
  | .Y2026, .AB => params_2026_AB
  | .Y2026, .QC => params_2026_QC
  | .Y2026, .NU => params_2026_NU

end CanTax.Generated

end
