# Contribution to Lexifina, in their format

This folder rebuilds what we offered Lexifina in
[lexifina/global-law#47](https://github.com/lexifina/global-law/issues/47) so it meets their rules:

- `global-law` CONTRIBUTING.md:
  - one change per issue;
  - AI help disclosed, with every item checked against the official page by you;
  - CC0 terms;
  - credit as `Contributed-by:`.
- The record shape of `tax-code-search` `findings/issues.jsonl`.
- The `lean-tax-models` rule that a difference from another calculator is a lead, not an error.

Nothing here has been posted. The rest of the repository, including the Lean models and proofs,
stays as it is. This folder is the part that goes to Lexifina.

## Contents

| Path | What it is |
|---|---|
| `build_lexifina_export.py` | Rebuilds every drafting fault from the official Justice Canada XML, checks each quote word for word against Lexifina's `canada-law`, and matches each against the Canada findings Lexifina already holds |
| `tax-code-search/issues.jsonl` | The records, one per line, with every field of Lexifina's record and status `raw` (found, not yet checked by hand) |
| `tax-code-search/cantax_extra.jsonl` | Our extra evidence, under the same ids: LIMS element ids, the parenthesis balance over the whole element, the v1 item it came from, the repeal note of the target, any wording that keeps it alive for earlier years, and the matching Lexifina ids |
| `tax-code-search/summary.json` | Counts |
| `write_drafts.py` | Writes the texts to send, with their tables generated from the records |
| `drafts/` | The texts sent: the follow-up comment on #47, and the typographical-faults issue |
| `LICENSE` | CC0 1.0. The contents of this folder are dedicated to the public domain, as Lexifina's repositories are |

## The records (built 17 Dec 2026, ITA and ITR current to 2026-11-12, ETA to 2026-10-29)

There are 63 records:
- the 34 parenthesis and label defects of the full English ITA XML scan;
- the one Income Tax Regulations item the v1 audit kept;
- the v1 references to repealed provisions, with duplicates removed.

Each is located again in the XML, and one duplicate found there was dropped.

| Disposition | Count | Sent? |
|---|---|---|
| Typographical: 30 unbalanced parentheses, 5 malformed labels | 35 | Yes: draft 02, checked against the official pages on 17 Dec 2026 |
| References to repealed provisions, no wording that keeps them for earlier years | 14 | No (decided 17 Dec 2026) |
| References to repealed provisions with such wording ("before", "as it applies", "ends after October 17, 2000") | 7 | No |
| Already in `tax-code-search`: DR-CA-1, DR-CA-4, DR-CA-8, DR-CA-11, DR-CA-31 | 6 | No |
| Withdrawn by Lexifina on the same point: DR-CA-25, s. 131(6) → s. 123.2 | 1 | No |

All 63 quotes are found word for word in Justice Canada's published XML,
[`justicecanada/laws-lois-xml`](https://github.com/justicecanada/laws-lois-xml) at commit `37bd482b`
(11 Dec 2026). The build refuses to run unless the files it reads are byte-identical to that commit.
Every quote is also in `lexifina/canada-law`.

The web pages are rendered from that XML by Justice Canada's published `xslt/LIMS2HTML.xsl`, whose
`Text` and `Label` templates copy the text unchanged. So a `60(l;` in the XML will read `60(l;` on
the page too. The parenthesis faults were counted
over each element's whole text, child elements included, and every one survives. None of them is an
artefact of a text node being cut by a cross-reference.

## Sent

- **Checks:** the official pages were checked by hand on 17 Dec 2026.
- **Sent:** the 35 typographical faults (draft 02), and the follow-up comment on #47 (draft 01).
- **Not sent:** the references to repealed provisions. Several are already in `tax-code-search`, and
  the rest would each need a reading of whether they still reach earlier years. They stay in
  `issues.jsonl` with status `raw`.
- **Where:** `lexifina/global-law`. `tax-code-search` and `lean-tax-models` take no issues of their
  own; Lexifina commits corrections sent to `global-law`.

## The CaTax comparison

The fuzzer's CaTax side is our Python transcription of `CaTax`, and `README.md`, `FINDINGS.md` and
the fuzz report now say so. The transcription is then checked against Lexifina's own executable.
`oracles/catax_binary_check.py` runs `caglobal`, built from lean-tax-models@4771f36b, and the
transcription on the same 20,000 households for 2025:
- `20,000 / 20,000` agree to the cent;
- 8,467 of them get a non-zero benefit, 1,929 are in the phase-out, and 2,231 include an adult who
  filed no return.

The result is in `oracles/out/catax_binary_check.json`.

The 419 benefit differences are not an error in CaTax: s. 122.7(2) lets the filing spouse claim, as
`CaTax/CwbStatus.lean` does. So no model error report is drafted.

A real report needs:
- one input line;
- the figure the statute gives, with its arithmetic;
- the figure `caglobal` prints, built at a named commit of `lean-tax-models`.

## Kept here, not sent (yet)

The deeper work stays in this repository. When it can be put as one narrow, checkable item, it can
be sent the same way:
- the Lean 4 + Mathlib4 models and proofs (`CanTax/`, `CanadianTaxLean/`);
- the s. 122.7(1.3)(b) and (5)(a) equal-wage claimant asymmetry, which CaTax shares;
- the 2025 s. 117.1 indexation double-clawback window;
- the s. 122.71 provincial reconfiguration spread;
- the form-to-statute refinement proofs;
- the PolicyEngine divergences.

For example, the claimant asymmetry would go as a `global-law` issue with:
- the provision;
- one household;
- the amount each spouse would get as claimant.

The s. 122.7(3) disability supplement, which `CaTax/CwbStatus.lean` says it does not compute, could
go as a model reading in the shape of `global-law` PR #35.
