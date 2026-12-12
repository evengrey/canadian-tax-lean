/-
Copyright (c) 2026 Canadian Tax Law Formalization Project. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Canadian Tax Law Formalization Project
-/
module
public import CanadianTaxLean.TaxCode.Batch1
public import CanadianTaxLean.TaxCode.Batch2
public import CanadianTaxLean.TaxCode.Batch3
public import CanadianTaxLean.TaxCode.Batch4

/-!
# Complete 767-Section *Income Tax Act* Registry & Global Integrity Proofs

Unifies `Batch1`–`Batch4` into the complete 767-section statutory representation of the
consolidated Federal *Income Tax Act* (`R.S.C., 1985, c. 1 (5th Supp.)`) and proves global
coverage, partition, supreme-override collision, and cross-reference closure invariants.
-/

@[expose] public section

namespace CanadianTax.TaxCode

/-- Complete ordered list of all 767 consolidated sections of the Federal *Income Tax Act*. -/
def allITASections : List ITASectionSpec :=
  itaSectionsBatch1 ++ itaSectionsBatch2 ++ itaSectionsBatch3 ++ itaSectionsBatch4

/-- Look up any section of the Federal *Income Tax Act* by section number. -/
def lookupITASection (secNum : String) : Option ITASectionSpec :=
  allITASections.find? (fun s => s.sectionNum == secNum)

/-- Active (non-repealed) sections of the Federal *Income Tax Act*. -/
def activeITASections : List ITASectionSpec :=
  allITASections.filter (fun s => decide (s.status = .active))

/-- Whole `[Repealed]` sections of the Federal *Income Tax Act*. -/
def repealedITASections : List ITASectionSpec :=
  allITASections.filter (fun s => decide (s.status = .repealed))

/-- Active sections invoking `"Notwithstanding any other provision of this Act"`. -/
def supremeNotwithstandingSections : List ITASectionSpec :=
  allITASections.filter (fun s => s.claimsSupremeNotwithstanding)

/-- Active sections whose cross-reference list still targets at least one `[Repealed]` whole
section of the *Income Tax Act*. -/
def sectionsReferencingRepealedWholeSections : List ITASectionSpec :=
  let repNums := repealedITASections.map (·.sectionNum)
  activeITASections.filter (fun s => s.crossReferences.any (fun r => repNums.contains r))

/-- Pure kernel-reducible Binary Search Tree of section identifiers (`depth = 10`). -/
inductive SectionBST where
  /-- Empty subtree. -/
  | leaf
  /-- Internal node with section key and left/right children. -/
  | node (key : String) (left right : SectionBST)
  deriving Repr, DecidableEq

/-- Pure structural codepoint comparison on character lists for kernel `decide` reduction. -/
def cmpCharList : List Char → List Char → Ordering
  | [], [] => .eq
  | [], _ :: _ => .lt
  | _ :: _, [] => .gt
  | c₁ :: cs₁, c₂ :: cs₂ =>
      if c₁.toNat < c₂.toNat then .lt
      else if c₂.toNat < c₁.toNat then .gt
      else cmpCharList cs₁ cs₂

/-- `O(log N)` pure kernel membership lookup in a `SectionBST`. -/
def SectionBST.contains (tree : SectionBST) (target : String) : Bool :=
  let tl := target.toList
  let rec go : SectionBST → Bool
    | .leaf => false
    | .node k l r =>
        match cmpCharList tl k.toList with
        | .eq => true
        | .lt => go l
        | .gt => go r
  go tree

/-- Balanced 767-node BST containing all consolidated ITA section identifiers. -/
def itaSectionBST : SectionBST :=
  (.node "204.86" (.node "143.2" (.node "122.7" (.node "118.05" (.node "110.6" (.node "107.1" (.node "102" (.node "10.1" (.node "10" (.node "1" .leaf .leaf) .leaf) (.node "101" (.node "100" .leaf .leaf) .leaf)) (.node "105" (.node "104" (.node "103" .leaf .leaf) .leaf) (.node "107" (.node "106" .leaf .leaf) .leaf))) (.node "11" (.node "107.4" (.node "107.3" (.node "107.2" .leaf .leaf) .leaf) (.node "109" (.node "108" .leaf .leaf) .leaf)) (.node "110.2" (.node "110.1" (.node "110" .leaf .leaf) .leaf) (.node "110.5" (.node "110.4" .leaf .leaf) .leaf)))) (.node "115.1" (.node "112" (.node "110.7" (.node "110.62" (.node "110.61" .leaf .leaf) .leaf) (.node "111.1" (.node "111" .leaf .leaf) .leaf)) (.node "114.1" (.node "114" (.node "113" .leaf .leaf) .leaf) (.node "115" (.node "114.2" .leaf .leaf) .leaf))) (.node "118.01" (.node "117" (.node "116" (.node "115.2" .leaf .leaf) .leaf) (.node "118" (.node "117.1" .leaf .leaf) .leaf)) (.node "118.031" (.node "118.03" (.node "118.02" .leaf .leaf) .leaf) (.node "118.041" (.node "118.04" .leaf .leaf) .leaf))))) (.node "12.2" (.node "118.8" (.node "118.4" (.node "118.1" (.node "118.07" (.node "118.06" .leaf .leaf) .leaf) (.node "118.3" (.node "118.2" .leaf .leaf) .leaf)) (.node "118.61" (.node "118.6" (.node "118.5" .leaf .leaf) .leaf) (.node "118.7" (.node "118.62" .leaf .leaf) .leaf))) (.node "118.94" (.node "118.91" (.node "118.9" (.node "118.81" .leaf .leaf) .leaf) (.node "118.93" (.node "118.92" .leaf .leaf) .leaf)) (.node "119.1" (.node "119" (.node "118.95" .leaf .leaf) .leaf) (.node "12.1" (.node "12" .leaf .leaf) .leaf)))) (.node "121" (.node "120" (.node "12.5" (.node "12.4" (.node "12.3" .leaf .leaf) .leaf) (.node "12.7" (.node "12.6" .leaf .leaf) .leaf)) (.node "120.3" (.node "120.2" (.node "120.1" .leaf .leaf) .leaf) (.node "120.4" (.node "120.31" .leaf .leaf) .leaf))) (.node "122.51" (.node "122.2" (.node "122.1" (.node "122" .leaf .leaf) .leaf) (.node "122.5" (.node "122.3" .leaf .leaf) .leaf)) (.node "122.62" (.node "122.61" (.node "122.6" .leaf .leaf) .leaf) (.node "122.64" (.node "122.63" .leaf .leaf) .leaf)))))) (.node "127.531" (.node "125.6" (.node "123.4" (.node "122.92" (.node "122.8" (.node "122.72" (.node "122.71" .leaf .leaf) .leaf) (.node "122.91" (.node "122.9" .leaf .leaf) .leaf)) (.node "123.1" (.node "123" (.node "122.93" .leaf .leaf) .leaf) (.node "123.3" (.node "123.2" .leaf .leaf) .leaf))) (.node "125.11" (.node "124" (.node "123.6" (.node "123.5" .leaf .leaf) .leaf) (.node "125.1" (.node "125" .leaf .leaf) .leaf)) (.node "125.3" (.node "125.21" (.node "125.2" .leaf .leaf) .leaf) (.node "125.5" (.node "125.4" .leaf .leaf) .leaf)))) (.node "127.43" (.node "127.2" (.node "126.1" (.node "126" (.node "125.7" .leaf .leaf) .leaf) (.node "127.1" (.node "127" .leaf .leaf) .leaf)) (.node "127.41" (.node "127.4" (.node "127.3" .leaf .leaf) .leaf) (.node "127.421" (.node "127.42" .leaf .leaf) .leaf))) (.node "127.49" (.node "127.46" (.node "127.45" (.node "127.44" .leaf .leaf) .leaf) (.node "127.48" (.node "127.47" .leaf .leaf) .leaf)) (.node "127.51" (.node "127.5" (.node "127.491" .leaf .leaf) .leaf) (.node "127.53" (.node "127.52" .leaf .leaf) .leaf))))) (.node "137" (.node "132" (.node "128.3" (.node "128" (.node "127.55" (.node "127.54" .leaf .leaf) .leaf) (.node "128.2" (.node "128.1" .leaf .leaf) .leaf)) (.node "130" (.node "13" (.node "129" .leaf .leaf) .leaf) (.node "131" (.node "130.1" .leaf .leaf) .leaf))) (.node "134.1" (.node "132.2" (.node "132.11" (.node "132.1" .leaf .leaf) .leaf) (.node "134" (.node "133" .leaf .leaf) .leaf)) (.node "135.1" (.node "135" (.node "134.2" .leaf .leaf) .leaf) (.node "136" (.node "135.2" .leaf .leaf) .leaf)))) (.node "141.1" (.node "139" (.node "138" (.node "137.2" (.node "137.1" .leaf .leaf) .leaf) (.node "138.2" (.node "138.1" .leaf .leaf) .leaf)) (.node "14" (.node "139.2" (.node "139.1" .leaf .leaf) .leaf) (.node "141" (.node "140" .leaf .leaf) .leaf))) (.node "142.5" (.node "142.2" (.node "142.1" (.node "142" .leaf .leaf) .leaf) (.node "142.4" (.node "142.3" .leaf .leaf) .leaf)) (.node "142.7" (.node "142.6" (.node "142.51" .leaf .leaf) .leaf) (.node "143.1" (.node "143" .leaf .leaf) .leaf))))))) (.node "181" (.node "160.2" (.node "149.01" (.node "146.4" (.node "146" (.node "144" (.node "143.4" (.node "143.3" .leaf .leaf) .leaf) (.node "145" (.node "144.1" .leaf .leaf) .leaf)) (.node "146.1" (.node "146.02" (.node "146.01" .leaf .leaf) .leaf) (.node "146.3" (.node "146.2" .leaf .leaf) .leaf))) (.node "147.3" (.node "147" (.node "146.6" (.node "146.5" .leaf .leaf) .leaf) (.node "147.2" (.node "147.1" .leaf .leaf) .leaf)) (.node "148" (.node "147.5" (.node "147.4" .leaf .leaf) .leaf) (.node "149" (.node "148.1" .leaf .leaf) .leaf)))) (.node "155" (.node "150" (.node "15" (.node "149.2" (.node "149.1" .leaf .leaf) .leaf) (.node "15.2" (.node "15.1" .leaf .leaf) .leaf)) (.node "152" (.node "151" (.node "150.1" .leaf .leaf) .leaf) (.node "154" (.node "153" .leaf .leaf) .leaf))) (.node "159" (.node "157" (.node "156.1" (.node "156" .leaf .leaf) .leaf) (.node "158" (.node "157.1" .leaf .leaf) .leaf)) (.node "160" (.node "16.1" (.node "16" .leaf .leaf) .leaf) (.node "160.1" (.node "160.01" .leaf .leaf) .leaf))))) (.node "169" (.node "163.1" (.node "161.1" (.node "160.4" (.node "160.3" (.node "160.21" .leaf .leaf) .leaf) (.node "161" (.node "160.5" .leaf .leaf) .leaf)) (.node "161.4" (.node "161.3" (.node "161.2" .leaf .leaf) .leaf) (.node "163" (.node "162" .leaf .leaf) .leaf))) (.node "166" (.node "164" (.node "163.3" (.node "163.2" .leaf .leaf) .leaf) (.node "165" (.node "164.1" .leaf .leaf) .leaf)) (.node "167" (.node "166.2" (.node "166.1" .leaf .leaf) .leaf) (.node "168.1" (.node "168" .leaf .leaf) .leaf)))) (.node "179" (.node "173" (.node "170" (.node "17.1" (.node "17" .leaf .leaf) .leaf) (.node "172" (.node "171" .leaf .leaf) .leaf)) (.node "176" (.node "175" (.node "174" .leaf .leaf) .leaf) (.node "178" (.node "177" .leaf .leaf) .leaf))) (.node "18.3" (.node "18.1" (.node "18" (.node "179.1" .leaf .leaf) .leaf) (.node "18.21" (.node "18.2" .leaf .leaf) .leaf)) (.node "180.01" (.node "180" (.node "18.4" .leaf .leaf) .leaf) (.node "180.2" (.node "180.1" .leaf .leaf) .leaf)))))) (.node "190.17" (.node "187" (.node "183" (.node "181.6" (.node "181.3" (.node "181.2" (.node "181.1" .leaf .leaf) .leaf) (.node "181.5" (.node "181.4" .leaf .leaf) .leaf)) (.node "181.8" (.node "181.71" (.node "181.7" .leaf .leaf) .leaf) (.node "182" (.node "181.9" .leaf .leaf) .leaf))) (.node "185" (.node "183.3" (.node "183.2" (.node "183.1" .leaf .leaf) .leaf) (.node "184" (.node "183.4" .leaf .leaf) .leaf)) (.node "186" (.node "185.2" (.node "185.1" .leaf .leaf) .leaf) (.node "186.2" (.node "186.1" .leaf .leaf) .leaf)))) (.node "189" (.node "187.6" (.node "187.3" (.node "187.2" (.node "187.1" .leaf .leaf) .leaf) (.node "187.5" (.node "187.4" .leaf .leaf) .leaf)) (.node "188" (.node "187.7" (.node "187.61" .leaf .leaf) .leaf) (.node "188.2" (.node "188.1" .leaf .leaf) .leaf))) (.node "190.11" (.node "19.1" (.node "19.01" (.node "19" .leaf .leaf) .leaf) (.node "190.1" (.node "190" .leaf .leaf) .leaf)) (.node "190.14" (.node "190.13" (.node "190.12" .leaf .leaf) .leaf) (.node "190.16" (.node "190.15" .leaf .leaf) .leaf))))) (.node "20.01" (.node "191.5" (.node "190.24" (.node "190.211" (.node "190.21" (.node "190.2" .leaf .leaf) .leaf) (.node "190.23" (.node "190.22" .leaf .leaf) .leaf)) (.node "191.2" (.node "191.1" (.node "191" .leaf .leaf) .leaf) (.node "191.4" (.node "191.3" .leaf .leaf) .leaf))) (.node "196" (.node "193" (.node "192" (.node "191.6" .leaf .leaf) .leaf) (.node "195" (.node "194" .leaf .leaf) .leaf)) (.node "199" (.node "198" (.node "197" .leaf .leaf) .leaf) (.node "20" (.node "2" .leaf .leaf) .leaf)))) (.node "204.3" (.node "201" (.node "20.3" (.node "20.2" (.node "20.1" .leaf .leaf) .leaf) (.node "200" (.node "20.4" .leaf .leaf) .leaf)) (.node "204" (.node "203" (.node "202" .leaf .leaf) .leaf) (.node "204.2" (.node "204.1" .leaf .leaf) .leaf))) (.node "204.81" (.node "204.6" (.node "204.5" (.node "204.4" .leaf .leaf) .leaf) (.node "204.8" (.node "204.7" .leaf .leaf) .leaf)) (.node "204.84" (.node "204.83" (.node "204.82" .leaf .leaf) .leaf) (.node "204.85" (.node "204.841" .leaf .leaf) .leaf)))))))) (.node "271" (.node "224.3" (.node "211" (.node "207.07" (.node "206.4" (.node "204.94" (.node "204.91" (.node "204.9" (.node "204.87" .leaf .leaf) .leaf) (.node "204.93" (.node "204.92" .leaf .leaf) .leaf)) (.node "206.1" (.node "206" (.node "205" .leaf .leaf) .leaf) (.node "206.3" (.node "206.2" .leaf .leaf) .leaf))) (.node "207.03" (.node "207.02" (.node "207.01" (.node "207" .leaf .leaf) .leaf) (.node "207.022" (.node "207.021" .leaf .leaf) .leaf)) (.node "207.06" (.node "207.05" (.node "207.04" .leaf .leaf) .leaf) (.node "207.062" (.node "207.061" .leaf .leaf) .leaf)))) (.node "207.65" (.node "207.5" (.node "207.3" (.node "207.2" (.node "207.1" .leaf .leaf) .leaf) (.node "207.4" (.node "207.31" .leaf .leaf) .leaf)) (.node "207.62" (.node "207.61" (.node "207.6" .leaf .leaf) .leaf) (.node "207.64" (.node "207.63" .leaf .leaf) .leaf))) (.node "209" (.node "207.8" (.node "207.71" (.node "207.7" .leaf .leaf) .leaf) (.node "208" (.node "207.9" .leaf .leaf) .leaf)) (.node "210.1" (.node "210" (.node "21" .leaf .leaf) .leaf) (.node "210.3" (.node "210.2" .leaf .leaf) .leaf))))) (.node "216" (.node "211.91" (.node "211.6" (.node "211.3" (.node "211.2" (.node "211.1" .leaf .leaf) .leaf) (.node "211.5" (.node "211.4" .leaf .leaf) .leaf)) (.node "211.81" (.node "211.8" (.node "211.7" .leaf .leaf) .leaf) (.node "211.9" (.node "211.82" .leaf .leaf) .leaf))) (.node "212.1" (.node "211.94" (.node "211.93" (.node "211.92" .leaf .leaf) .leaf) (.node "212" (.node "211.95" .leaf .leaf) .leaf)) (.node "213" (.node "212.3" (.node "212.2" .leaf .leaf) .leaf) (.node "215" (.node "214" .leaf .leaf) .leaf)))) (.node "220" (.node "218.3" (.node "218" (.node "217" (.node "216.1" .leaf .leaf) .leaf) (.node "218.2" (.node "218.1" .leaf .leaf) .leaf)) (.node "219.2" (.node "219.1" (.node "219" .leaf .leaf) .leaf) (.node "22" (.node "219.3" .leaf .leaf) .leaf))) (.node "222.1" (.node "221.1" (.node "221.01" (.node "221" .leaf .leaf) .leaf) (.node "222" (.node "221.2" .leaf .leaf) .leaf)) (.node "224" (.node "223.1" (.node "223" .leaf .leaf) .leaf) (.node "224.2" (.node "224.1" .leaf .leaf) .leaf)))))) (.node "241" (.node "233" (.node "231" (.node "227.1" (.node "225.2" (.node "225.1" (.node "225" .leaf .leaf) .leaf) (.node "227" (.node "226" .leaf .leaf) .leaf)) (.node "23" (.node "229.1" (.node "228" .leaf .leaf) .leaf) (.node "230.1" (.node "230" .leaf .leaf) .leaf))) (.node "231.4" (.node "231.3" (.node "231.2" (.node "231.1" .leaf .leaf) .leaf) (.node "231.32" (.node "231.31" .leaf .leaf) .leaf)) (.node "231.7" (.node "231.6" (.node "231.5" .leaf .leaf) .leaf) (.node "232" (.node "231.8" .leaf .leaf) .leaf)))) (.node "237" (.node "233.6" (.node "233.3" (.node "233.2" (.node "233.1" .leaf .leaf) .leaf) (.node "233.5" (.node "233.4" .leaf .leaf) .leaf)) (.node "234" (.node "233.8" (.node "233.7" .leaf .leaf) .leaf) (.node "236" (.node "235" .leaf .leaf) .leaf))) (.node "238" (.node "237.3" (.node "237.2" (.node "237.1" .leaf .leaf) .leaf) (.node "237.5" (.node "237.4" .leaf .leaf) .leaf)) (.node "24" (.node "239.1" (.node "239" .leaf .leaf) .leaf) (.node "240" (.node "24.1" .leaf .leaf) .leaf))))) (.node "252.1" (.node "246" (.node "244.3" (.node "244" (.node "243" (.node "242" .leaf .leaf) .leaf) (.node "244.2" (.node "244.1" .leaf .leaf) .leaf)) (.node "244.6" (.node "244.5" (.node "244.4" .leaf .leaf) .leaf) (.node "245" (.node "244.7" .leaf .leaf) .leaf))) (.node "250" (.node "249" (.node "248" (.node "247" .leaf .leaf) .leaf) (.node "25" (.node "249.1" .leaf .leaf) .leaf)) (.node "251.1" (.node "251" (.node "250.1" .leaf .leaf) .leaf) (.node "252" (.node "251.2" .leaf .leaf) .leaf)))) (.node "261" (.node "256.1" (.node "254" (.node "253.1" (.node "253" .leaf .leaf) .leaf) (.node "256" (.node "255" .leaf .leaf) .leaf)) (.node "259" (.node "258" (.node "257" .leaf .leaf) .leaf) (.node "260" (.node "26" .leaf .leaf) .leaf))) (.node "267" (.node "264" (.node "263" (.node "262" .leaf .leaf) .leaf) (.node "266" (.node "265" .leaf .leaf) .leaf)) (.node "27" (.node "269" (.node "268" .leaf .leaf) .leaf) (.node "270" (.node "27.1" .leaf .leaf) .leaf))))))) (.node "61.1" (.node "4" (.node "293" (.node "282" (.node "277" (.node "274" (.node "273" (.node "272" .leaf .leaf) .leaf) (.node "276" (.node "275" .leaf .leaf) .leaf)) (.node "28" (.node "279" (.node "278" .leaf .leaf) .leaf) (.node "281" (.node "280" .leaf .leaf) .leaf))) (.node "288" (.node "285" (.node "284" (.node "283" .leaf .leaf) .leaf) (.node "287" (.node "286" .leaf .leaf) .leaf)) (.node "290" (.node "29" (.node "289" .leaf .leaf) .leaf) (.node "292" (.node "291" .leaf .leaf) .leaf)))) (.node "34.3" (.node "32" (.node "3" (.node "295" (.node "294" .leaf .leaf) .leaf) (.node "31" (.node "30" .leaf .leaf) .leaf)) (.node "34" (.node "33.1" (.node "32.1" .leaf .leaf) .leaf) (.node "34.2" (.node "34.1" .leaf .leaf) .leaf))) (.node "37.3" (.node "37" (.node "36" (.node "35" .leaf .leaf) .leaf) (.node "37.2" (.node "37.1" .leaf .leaf) .leaf)) (.node "38.2" (.node "38.1" (.node "38" .leaf .leaf) .leaf) (.node "39.1" (.node "39" .leaf .leaf) .leaf))))) (.node "54.2" (.node "48" (.node "44" (.node "42" (.node "41" (.node "40" .leaf .leaf) .leaf) (.node "43.1" (.node "43" .leaf .leaf) .leaf)) (.node "46" (.node "45" (.node "44.1" .leaf .leaf) .leaf) (.node "47.1" (.node "47" .leaf .leaf) .leaf))) (.node "51" (.node "49.1" (.node "49" (.node "48.1" .leaf .leaf) .leaf) (.node "50" (.node "5" .leaf .leaf) .leaf)) (.node "53" (.node "52" (.node "51.1" .leaf .leaf) .leaf) (.node "54.1" (.node "54" .leaf .leaf) .leaf)))) (.node "60" (.node "56.4" (.node "56.1" (.node "56" (.node "55" .leaf .leaf) .leaf) (.node "56.3" (.node "56.2" .leaf .leaf) .leaf)) (.node "59" (.node "58" (.node "57" .leaf .leaf) .leaf) (.node "6" (.node "59.1" .leaf .leaf) .leaf))) (.node "60.022" (.node "60.011" (.node "60.01" (.node "60.001" .leaf .leaf) .leaf) (.node "60.021" (.node "60.02" .leaf .leaf) .leaf)) (.node "60.11" (.node "60.1" (.node "60.03" .leaf .leaf) .leaf) (.node "61" (.node "60.2" .leaf .leaf) .leaf)))))) (.node "79" (.node "67.4" (.node "66.2" (.node "64" (.node "61.4" (.node "61.3" (.node "61.2" .leaf .leaf) .leaf) (.node "63" (.node "62" .leaf .leaf) .leaf)) (.node "65" (.node "64.1" (.node "64.01" .leaf .leaf) .leaf) (.node "66.1" (.node "66" .leaf .leaf) .leaf))) (.node "66.7" (.node "66.4" (.node "66.3" (.node "66.21" .leaf .leaf) .leaf) (.node "66.6" (.node "66.5" .leaf .leaf) .leaf)) (.node "67.1" (.node "67" (.node "66.8" .leaf .leaf) .leaf) (.node "67.3" (.node "67.2" .leaf .leaf) .leaf)))) (.node "74.1" (.node "69" (.node "67.6" (.node "67.5" (.node "67.41" .leaf .leaf) .leaf) (.node "68" (.node "67.7" .leaf .leaf) .leaf)) (.node "71" (.node "70" (.node "7" .leaf .leaf) .leaf) (.node "73" (.node "72" .leaf .leaf) .leaf))) (.node "75.1" (.node "74.4" (.node "74.3" (.node "74.2" .leaf .leaf) .leaf) (.node "75" (.node "74.5" .leaf .leaf) .leaf)) (.node "76.1" (.node "76" (.node "75.2" .leaf .leaf) .leaf) (.node "78" (.node "77" .leaf .leaf) .leaf))))) (.node "87" (.node "80.5" (.node "80.03" (.node "80" (.node "8" (.node "79.1" .leaf .leaf) .leaf) (.node "80.02" (.node "80.01" .leaf .leaf) .leaf)) (.node "80.2" (.node "80.1" (.node "80.04" .leaf .leaf) .leaf) (.node "80.4" (.node "80.3" .leaf .leaf) .leaf))) (.node "84.1" (.node "82" (.node "81" (.node "80.6" .leaf .leaf) .leaf) (.node "84" (.node "83" .leaf .leaf) .leaf)) (.node "85.1" (.node "85" (.node "84.2" .leaf .leaf) .leaf) (.node "86.1" (.node "86" .leaf .leaf) .leaf)))) (.node "93.4" (.node "91" (.node "89" (.node "88.1" (.node "88" .leaf .leaf) .leaf) (.node "90" (.node "9" .leaf .leaf) .leaf)) (.node "93.1" (.node "93" (.node "92" .leaf .leaf) .leaf) (.node "93.3" (.node "93.2" .leaf .leaf) .leaf))) (.node "97" (.node "94.2" (.node "94.1" (.node "94" .leaf .leaf) .leaf) (.node "96" (.node "95" .leaf .leaf) .leaf)) (.node "98.2" (.node "98.1" (.node "98" .leaf .leaf) .leaf) (.node "Schedule" (.node "99" .leaf .leaf) .leaf)))))))))

/-- `O(log N)` membership test over `itaSectionBST`. -/
def isKnownITASection (target : String) : Bool :=
  itaSectionBST.contains target

set_option maxRecDepth 100000 in
set_option maxHeartbeats 800000 in
/-- **Theorem (100% Statutory Section Coverage of the Federal *Income Tax Act*)**:
All 767 sections (`717` active + `50` whole-repealed) are present and accounted for. -/
theorem ita_full_767_section_coverage :
    itaSectionsBatch1.length + itaSectionsBatch2.length +
        itaSectionsBatch3.length + itaSectionsBatch4.length = 767 ∧
      activeITASections.length = 717 ∧
      repealedITASections.length = 50 ∧
      activeITASections.length + repealedITASections.length = 767 := by
  decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 800000 in
/-- **Theorem (Referential Closure of All 4,284 Normalized Internal Cross-References)**:
Every normalized internal cross-reference target across all 767 ITA sections resolves via binary
search to a known section entry in `sortedITASectionNums`. -/
theorem ita_all_normalized_crossrefs_resolve :
    itaSectionsBatch1.all (fun s => s.crossReferences.all isKnownITASection) = true ∧
      itaSectionsBatch2.all (fun s => s.crossReferences.all isKnownITASection) = true ∧
      itaSectionsBatch3.all (fun s => s.crossReferences.all isKnownITASection) = true ∧
      itaSectionsBatch4.all (fun s => s.crossReferences.all isKnownITASection) = true := by
  decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 800000 in
/-- **Theorem (61-Way Supreme `"Notwithstanding Any Other Provision"` Collision)**:
Exactly `61` distinct active sections of the Federal *Income Tax Act* simultaneously claim
supreme `"Notwithstanding any other provision of this Act"` priority. -/
theorem ita_61_supreme_notwithstanding_sections :
    supremeNotwithstandingSections.length = 61 := by
  decide

set_option maxRecDepth 100000 in
set_option maxHeartbeats 800000 in
/-- **Theorem (Existence of Active Sections Citing Whole `[Repealed]` Sections)**:
Lean's kernel verifies directly over the 767-section statutory graph that active ITA sections
still point to whole `[Repealed]` sections. -/
theorem ita_has_active_refs_to_repealed_sections :
    0 < sectionsReferencingRepealedWholeSections.length := by
  decide

end CanadianTax.TaxCode

end
