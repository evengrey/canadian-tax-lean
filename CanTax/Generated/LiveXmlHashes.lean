/-
Copyright (c) 2026 CanTax Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: CanTax CI Live XML Hash Scanner (`ingest/scan_live_xml_hashes.py`)
-/
module

public import CanTax.Core.Types

/-!
# Freshly Scanned Live LIMS XML Digests (`CanTax.Generated.LiveXmlHashes`)

Generated independently by `ingest/scan_live_xml_hashes.py` from live Justice Canada XML
so `Gate G1` verifies author-pinned hashes against freshly fetched XML in CI.
-/

set_option linter.style.longLine false

@[expose] public section

namespace CanTax.Generated

/-- Freshly parsed `(limsIdEn, liveHashEn, liveHashFr, liveXmlFormulaTerms)` records. -/
def liveXmlDigestTable : List (String × UInt64 × UInt64 × List String) := [
  ("279749", 1379760645474058978, 298168536496421105, []),
  ("279751", 2836464186283941487, 2993671997833631330, []),
  ("279752", 10599952769635640098, 16483862798123037135, []),
  ("279758", 16794194105973082949, 9282123794245621351, []),
  ("279759", 10109592909040369425, 17909395010662731316, []),
  ("279761", 620428000532729811, 15875885173478902577, []),
  ("279762", 14550114622277025705, 17547884160661838902, []),
  ("280795", 9816358739807977242, 13637557449190516426, []),
  ("297007", 16750824818546770584, 6563737744480036762, ["A", "B", "C", "D", "D.1", "D.2", "E", "F", "E.1", "G", "H", "I", "J", "K"]),
  ("297031", 7701596233725194484, 4691952804967321513, ["A", "B", "C", "D", "D.1", "D.2", "E", "F"]),
  ("1559095", 3794320170784871807, 7444567947942111222, []),
  ("297762", 3967680650880757170, 10188138779188376485, ["A", "B"]),
  ("297774", 2962486769385071845, 18201831316457455345, []),
  ("299728", 4873140152234514680, 5443781545847979521, []),
  ("299729", 7195106525081136912, 14244969227625779536, []),
  ("299735", 17739486295647582979, 11803327821850626708, []),
  ("299739", 4581736428296540935, 13709051843408588988, []),
  ("299743", 14689071132193511302, 10305086117811011660, []),
  ("299749", 8582138136467298226, 10899104431003597078, []),
  ("1367299", 2718425796424497638, 2807779303760273786, []),
  ("1310098", 9462736101213424038, 4931233652865328645, []),
  ("299755", 7083076966788073153, 11264330895766548997, ["A", "B"]),
  ("1310107", 11522403107537448456, 6346438719790618854, []),
  ("1310110", 1942996385475104656, 17725901009900056535, []),
  ("299765", 11284954773858351421, 15205813284572549556, ["C", "D"]),
  ("1310114", 5530677631392652393, 813492743913754806, []),
  ("1310115", 4925303444537479138, 2788384211417151623, []),
  ("299776", 13582620200001374030, 13730396459769558741, []),
  ("1416077", 10178496705900137550, 14431431020047868725, []),
  ("319519", 1537793202899094819, 13014632121363095109, [])
]

/-- Look up freshly scanned `(liveHashEn, liveHashFr, liveXmlFormulaTerms)` by `limsIdEn`. -/
def lookupLiveXmlDigest (limsIdEn : String) : Option (UInt64 × UInt64 × List String) :=
  match liveXmlDigestTable.find? (fun r => r.1 == limsIdEn) with
  | some (_, he, hf, fts) => some (he, hf, fts)
  | none => none

end CanTax.Generated

end
