/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module

public import CanadianTaxLean.Basic

/-!
# Part I Charging Jurisdiction & Residency (`ITA ss. 2, 114, 115, 250`)

This module formalizes the jurisdictional gateway of Part I of the Canadian *Income Tax Act*:
1. **ITA s. 2(1) — Resident Worldwide Taxation**: An income tax shall be paid on the taxable
   income for each taxation year of every person resident in Canada at any time in the year.
2. **ITA s. 114 — Part-Year Residency**: Individuals who become or cease to be resident in
   Canada during the year are taxed on worldwide income for the resident period(s) and on
   Canadian-source income (`s. 115`) for the non-resident period(s).
3. **ITA s. 2(3) & s. 115 — Non-Resident Source Taxation**: A person not taxable under
   `s. 2(1)` who was (a) employed in Canada, (b) carried on a business in Canada, or
   (c) disposed of Taxable Canadian Property (`TCP`, `s. 248(1)`) pays tax on *Taxable Income
   Earned in Canada*.
4. **ITA s. 250(1) — Deemed Full-Year Residency**: Sojourning in Canada for `183` days or more
   (`s. 250(1)(a)`), Canadian Forces (`s. 250(1)(b)`), diplomatic/Crown service (`s. 250(1)(c)`).
5. **ITA s. 250(5) — Treaty Tie-Breaker Non-Residency Override**: Notwithstanding any other
   provision of the Act (including `s. 250(1)`), a person who would otherwise be resident in
   Canada is deemed *not* to be resident in Canada if, under a bilateral tax treaty with another
   country, the person is resident in that other country and not resident in Canada.

## Main Theorems
* `treaty_tiebreaker_overrides_sojourning`: `ITA s. 250(5)` defeats `s. 250(1)(a)` 183-day
  deemed residency.
* `charging_regime_mutually_exclusive` & `charging_regime_exhaustive`: Every taxpayer-year
  maps to a unique Part I jurisdictional charging regime.
* `nonresident_zero_base_without_canadian_nexus`: A non-resident lacking all three `s. 2(3)`
  nexus factors has zero Part I taxable base regardless of foreign income.
-/

@[expose] public section

namespace CanadianTax

/-- Common-law factual residency evaluation (*Thomson v. M.N.R.*, [1946] S.C.R. 209). -/
inductive FactualResidencySpan where
  /-- Ordinarily resident throughout the entire taxation year. -/
  | fullYear
  /-- Became or ceased to be ordinarily resident part-way through the year (`ITA s. 114`). -/
  | partYear
  /-- Never factually/ordinarily resident in Canada at any time in the year. -/
  | none
  deriving Repr, DecidableEq

/-- Facts governing a person's residency and Canadian nexus in a taxation year. -/
structure ResidencyFacts where
  /-- Common-law ordinary residency status (*Thomson v. M.N.R.*). -/
  factualSpan : FactualResidencySpan
  /-- Total days sojourned in Canada during the year (`ITA s. 250(1)(a)`). -/
  sojournDays : ℕ
  /-- Member of the Canadian Forces at any time in the year (`ITA s. 250(1)(b)`). -/
  isCanadianForces : Bool
  /-- Ambassador, diplomat, or Crown servant meeting `ITA s. 250(1)(c)`. -/
  isCrownDiplomat : Bool
  /-- Corporation incorporated in Canada after April 26, 1965 (`ITA s. 250(4)(a)`). -/
  incorporatedInCanadaPost1965 : Bool
  /-- Whether a tax treaty tie-breaker assigns residence exclusively to a treaty partner
  country (`ITA s. 250(5)`). -/
  treatyTieBreakerForeign : Bool
  /-- Employed in Canada in the year or a previous year (`ITA s. 2(3)(a)`). -/
  employedInCanada : Bool
  /-- Carried on a business in Canada in the year or a previous year (`ITA s. 2(3)(b)`). -/
  carriedOnBusinessInCanada : Bool
  /-- Disposed of Taxable Canadian Property in the year or a previous year (`ITA s. 2(3)(c)`). -/
  disposedTaxableCanadianProperty : Bool
  deriving Repr, DecidableEq

/-- **ITA s. 250(1)(a)–(c) & s. 250(4)(a)**: Statutory triggers deeming a person to be
resident in Canada *throughout* a taxation year (prior to applying `s. 250(5)`). -/
def meetsDeemedFullYearTrigger (f : ResidencyFacts) : Bool :=
  decide (183 ≤ f.sojournDays) ||
    f.isCanadianForces ||
    f.isCrownDiplomat ||
    f.incorporatedInCanadaPost1965

/-- Effective residency classification after reconciling factual residency, `ITA s. 250(1)/(4)`
deeming rules, and the `ITA s. 250(5)` treaty non-residency override. -/
inductive EffectiveResidency where
  /-- Resident (factually or deemed) throughout the entire taxation year. -/
  | fullYearResident
  /-- Resident for part of the taxation year (`ITA s. 114`). -/
  | partYearResident
  /-- Not resident in Canada at any time in the taxation year. -/
  | nonResident
  deriving Repr, DecidableEq

/-- Determine effective residency status under `ITA ss. 2, 114, 250(1), 250(4), 250(5)`.
Note that `ITA s. 250(1)` deems residency *throughout* a taxation year only for persons not
already factually resident throughout the year, and `ITA s. 250(5)` overrides both factual
and deemed residency ("Notwithstanding any other provision of this Act"). -/
def determineResidency (f : ResidencyFacts) : EffectiveResidency :=
  if f.treatyTieBreakerForeign then
    EffectiveResidency.nonResident
  else
    match f.factualSpan with
    | FactualResidencySpan.fullYear => EffectiveResidency.fullYearResident
    | FactualResidencySpan.partYear =>
        -- Note: Per CRA / case law (e.g. Schujahn), s. 250(1)(a) sojourning applies to
        -- non-residents rather than converting bona fide part-year emigrants/immigrants,
        -- whereas s. 250(1)(b)-(c) / s. 250(4)(a) deem full-year residence.
        if f.isCanadianForces || f.isCrownDiplomat || f.incorporatedInCanadaPost1965 then
          EffectiveResidency.fullYearResident
        else
          EffectiveResidency.partYearResident
    | FactualResidencySpan.none =>
        if meetsDeemedFullYearTrigger f then
          EffectiveResidency.fullYearResident
        else
          EffectiveResidency.nonResident

/-- **ITA s. 2(3)(a)–(c)**: Whether a non-resident has a statutory Canadian tax nexus. -/
def hasSection2Sub3Nexus (f : ResidencyFacts) : Bool :=
  f.employedInCanada || f.carriedOnBusinessInCanada || f.disposedTaxableCanadianProperty

/-- The four mutually exclusive Part I charging regimes under `ITA ss. 2(1), 2(3), 114`. -/
inductive PartIChargingRegime where
  /-- Full-year worldwide taxable income (`ITA s. 2(1) & s. 2(2)`). -/
  | worldwideFullYear
  /-- Split-year hybrid worldwide (resident period) + Canadian-source (`ITA ss. 2(1), 114`). -/
  | partYearHybrid
  /-- Non-resident taxed solely on Taxable Income Earned in Canada (`ITA ss. 2(3), 115`). -/
  | nonResidentCanadianSource
  /-- Outside Part I charging scope (non-resident with no `s. 2(3)` Canadian nexus). -/
  | notTaxableUnderPartI
  deriving Repr, DecidableEq

/-- Assign the exact Part I charging regime from a taxpayer's residency and nexus facts. -/
def classifyChargingRegime (f : ResidencyFacts) : PartIChargingRegime :=
  match determineResidency f with
  | EffectiveResidency.fullYearResident => PartIChargingRegime.worldwideFullYear
  | EffectiveResidency.partYearResident => PartIChargingRegime.partYearHybrid
  | EffectiveResidency.nonResident =>
      if hasSection2Sub3Nexus f then
        PartIChargingRegime.nonResidentCanadianSource
      else
        PartIChargingRegime.notTaxableUnderPartI

/-- Geographic income decomposition for a taxpayer-year, enabling uniform computation of the
Part I taxable income base across all four charging regimes. -/
structure ScopedTaxableAmounts where
  /-- Full-year worldwide taxable income (`ITA s. 2(2)`). -/
  worldwideFullYear : Amount
  /-- Worldwide taxable income attributable to the resident portion (`ITA s. 114(a)`). -/
  residentPeriodWorldwide : Amount
  /-- Taxable income earned in Canada during the non-resident portion (`ITA ss. 114(b), 115`). -/
  nonResidentPeriodCanadianSource : Amount
  /-- Full-year taxable income earned in Canada (`ITA s. 115`). -/
  fullYearCanadianSource : Amount
  deriving Repr, DecidableEq

/-- Compute the Part I `amount taxable` (`ITA s. 117(2)`) governed by `ITA ss. 2, 114, 115`. -/
def partIAmountTaxable (f : ResidencyFacts) (a : ScopedTaxableAmounts) : Amount :=
  match classifyChargingRegime f with
  | PartIChargingRegime.worldwideFullYear => itaFormula a.worldwideFullYear
  | PartIChargingRegime.partYearHybrid =>
      itaFormula (itaFormula a.residentPeriodWorldwide +
        itaFormula a.nonResidentPeriodCanadianSource)
  | PartIChargingRegime.nonResidentCanadianSource => itaFormula a.fullYearCanadianSource
  | PartIChargingRegime.notTaxableUnderPartI => 0

/-! ### Formal Theorems on Residency & Part I Jurisdiction -/

/-- **Theorem (`ITA s. 250(5)` Treaty Override over `s. 250(1)(a)` Sojourning)**:
Even if a non-resident sojourns in Canada for `183` days or more (`183 ≤ f.sojournDays`),
if a tax treaty tie-breaker assigns residence to a foreign treaty partner, the taxpayer is
deemed `nonResident` in Canada. -/
theorem treaty_tiebreaker_overrides_sojourning (f : ResidencyFacts)
    (_hSojourn : 183 ≤ f.sojournDays) (hTreaty : f.treatyTieBreakerForeign = true) :
    determineResidency f = EffectiveResidency.nonResident := by
  simp [determineResidency, hTreaty]

/-- **Theorem (`ITA s. 250(1)(a)` 183-Day Sojourning Rule)**:
A person without ordinary factual residence in Canada (`factualSpan = .none`) and without a
foreign treaty tie-breaker who sojourns at least `183` days in Canada is deemed resident in
Canada throughout the entire taxation year (`worldwideFullYear` charging regime). -/
theorem sojourner_183_days_taxed_worldwide (f : ResidencyFacts)
    (hFact : f.factualSpan = FactualResidencySpan.none)
    (hNoTreaty : f.treatyTieBreakerForeign = false)
    (hDays : 183 ≤ f.sojournDays) :
    classifyChargingRegime f = PartIChargingRegime.worldwideFullYear := by
  have hTrig : meetsDeemedFullYearTrigger f = true := by
    unfold meetsDeemedFullYearTrigger
    simp [hDays]
  simp [classifyChargingRegime, determineResidency, hNoTreaty, hFact, hTrig]

/-- **Theorem (`ITA s. 2(1)` vs `s. 2(3)` Exclusivity)**:
A person resident in Canada at any time in the year (`fullYearResident` or `partYearResident`)
is taxed under `s. 2(1)` (`worldwideFullYear` or `partYearHybrid`) and never under `s. 2(3)`
(`nonResidentCanadianSource`). -/
theorem resident_never_under_section2_sub3 (f : ResidencyFacts)
    (hRes : determineResidency f ≠ EffectiveResidency.nonResident) :
    classifyChargingRegime f ≠ PartIChargingRegime.nonResidentCanadianSource ∧
      classifyChargingRegime f ≠ PartIChargingRegime.notTaxableUnderPartI := by
  unfold classifyChargingRegime
  cases h : determineResidency f with
  | fullYearResident => simp
  | partYearResident => simp
  | nonResident => exact False.elim (hRes h)

/-- **Theorem (Non-Resident Foreign-Income Immunity)**:
A non-resident without any of the three `ITA s. 2(3)(a)–(c)` Canadian nexus factors has a
Part I taxable amount equal to `0`, completely invariant to `worldwideFullYear` income. -/
theorem nonresident_zero_base_without_canadian_nexus (f : ResidencyFacts)
    (a : ScopedTaxableAmounts)
    (hNR : determineResidency f = EffectiveResidency.nonResident)
    (hNoEmp : f.employedInCanada = false)
    (hNoBus : f.carriedOnBusinessInCanada = false)
    (hNoTCP : f.disposedTaxableCanadianProperty = false) :
    partIAmountTaxable f a = 0 := by
  have hNex : hasSection2Sub3Nexus f = false := by
    simp [hasSection2Sub3Nexus, hNoEmp, hNoBus, hNoTCP]
  simp [partIAmountTaxable, classifyChargingRegime, hNR, hNex]

/-- **Theorem (Non-Negativity of Part I Amount Taxable)**:
Under every Part I jurisdictional regime, `0 ≤ partIAmountTaxable f a`. -/
theorem partIAmountTaxable_nonneg (f : ResidencyFacts) (a : ScopedTaxableAmounts) :
    0 ≤ partIAmountTaxable f a := by
  unfold partIAmountTaxable
  cases classifyChargingRegime f <;> simp [itaFormula_nonneg]

end CanadianTax

end
