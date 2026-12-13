/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax Differential Fuzzer (`oracles/fuzz_100k_oracles.py`)
-/
module

/-!
# Multi-Oracle Fuzzing Digest (`CanTax.Generated.FuzzDigest`)

Machine-generated evidence dynamically binding only the statutory variable IDs actually
executed against external reference oracles over `≥ 100,000` synthetic households to
`Gate G6` (`ita.s111_8.non_capital_loss` is excluded because no external reference oracle
models `ITA s. 111(8)` loss creation, so `Gate G6` holds it at `L1_structural`).
-/

@[expose] public section

namespace CanTax.Generated

/-- Total synthetic households differential-tested in the latest fuzz run. -/
def fuzzTestedHouseholds : Nat := 100000

/-- Whether zero cent-refinement or external-oracle parity violations occurred. -/
def fuzzZeroViolations : Bool := true

/-- Variable IDs dynamically populated by executed `≥ 100,000`-case external-oracle runs. -/
def fuzzVerifiedVarIds : List String := [
  "ita.s3.net_income",
  "ita.s122_7.eligible_individual",
  "ita.s122_7_1_3.effective_family_ani",
  "ita.s122_7_2.basic_cwb",
  "ita.s122_7_3.disability_cwb"
]

end CanTax.Generated

end
