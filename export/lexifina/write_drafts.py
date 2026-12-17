#!/usr/bin/env python3
"""
Write the texts to send to Lexifina from the records in tax-code-search/issues.jsonl, so the
tables in the drafts always match the data. Run after build_lexifina_export.py.

Writes drafts/01_comment_on_global-law_47.md and drafts/02_issue_typographical_faults.md.
"""

from __future__ import annotations

import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "tax-code-search"
DRAFTS = HERE / "drafts"
REPO = "https://github.com/evengrey/canadian-tax-lean/blob/lexifina-submission/export/lexifina"
CONTRIBUTOR = "Evengrey (@evengrey)"
CHECKED_ON = "2026-12-17"
CANADA_LAW = "https://github.com/lexifina/canada-law/blob/main"

CHECKLIST = ""  # checks done 2026-12-17: official pages read, repealed references not sent


def load() -> tuple[list[dict], dict[str, dict]]:
    issues = [json.loads(l) for l in (DATA / "issues.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    extra = {}
    for l in (DATA / "cantax_extra.jsonl").read_text(encoding="utf-8").splitlines():
        if l.strip():
            r = json.loads(l)
            if r.get("id"):
                extra[r["id"]] = r
    return issues, extra


def cell(s: str) -> str:
    return s.replace("|", "\\|").replace("\n", " ")


def act_short(law: str) -> str:
    return "ITA" if law.startswith("Income Tax Act") else "ITR" if law.startswith("Income Tax Reg") else "ETA"


def main() -> None:
    issues, extra = load()
    DRAFTS.mkdir(exist_ok=True)
    disp = {i["id"]: extra[i["id"]]["disposition"] for i in issues}
    typo = [i for i in issues if i["issue_type"] in ("unbalanced-parenthesis", "malformed-label")
            and disp[i["id"]] == "new_candidate"]
    rep_new = [i for i in issues if i["issue_type"] == "repealed-reference" and disp[i["id"]] == "new_candidate"]
    rep_read = [i for i in issues if disp[i["id"]] == "needs_reading_historical_wording"]
    held = [i for i in issues if disp[i["id"]] in ("already_held_by_lexifina", "lexifina_withdrew_same_point")]
    dates = sorted({e["date"] for i in issues for e in i["evidence"]})

    # 01: comment on #47
    (DRAFTS / "01_comment_on_global-law_47.md").write_text(CHECKLIST + f"""
Following up to make this easier to act on, and to correct two things in the post above.

**The CaTax comparison.** The CaTax side of both comparisons was our Python transcription of
`CaTax/Household.lean` (`cwb`), `CaTax/CwbStatus.lean` and `CaTax/Model.lean` (`net`), with 2024–2025
parameters, not your executable, so "cross-checked directly" was wrong. I have since built `caglobal`
at lean-tax-models@4771f36b and run it and the transcription on the same 20,000 households for 2025:
they agree to the cent on the CWB for all of them, including 2,231 where an adult filed no return
(`oracles/catax_binary_check.py` and its output in the repository). The 419 benefit differences
are a limit of our model, not an error in yours: when the designated claimant does not file and the
eligible spouse does, s. 122.7(2) lets the spouse claim the family amount, which is what CaTax does.
We found no error in CaTax.

**How it was made.** Most of the code and text in that repository was written with AI models
(Claude, GPT and Gemini). The items I send from here on I have checked against the official text
myself.

**Licence.** Everything I offer here is offered under CC0 1.0, as your repositories are.

**What follows, as a separate issue:**

- {len(typo)} typographical faults in the consolidated Income Tax Act and Income Tax Regulations
  (unbalanced parentheses and malformed paragraph labels), each quoted from Justice Canada's
  published XML (`justicecanada/laws-lois-xml` at 37bd482b) and found word for word in
  `lexifina/canada-law`.

The records are in the shape of `tax-code-search`'s `findings/issues.jsonl`, with every field, in
{REPO}/tax-code-search/issues.jsonl (ids {typo[0]['id']} to {typo[-1]['id']}), and the script that builds
them from the XML is next to it. I have left out the references to repealed provisions we had
listed: several are already in `tax-code-search`, and the rest would need a reading of each for
whether it still reaches earlier years.

Contributed-by: {CONTRIBUTOR}
""", encoding="utf-8")

    # 02: typographical faults
    rows = []
    for i in typo:
        x = extra[i["id"]]
        q = i["evidence"][0]["quote"]
        q = ("…" + q) if not q.startswith(("(", "a)", "b)", "g)")) else q
        rows.append(f"| {act_short(i['law'])} {i['provision']} | {cell(i['title'].split(': ', 1)[-1])} | "
                    f"`{cell(q)}` | [official]({i['evidence'][0]['url']}) · "
                    f"[canada-law]({CANADA_LAW}/{x['lexifina_canada_law_copy']['file']}) |")
    (DRAFTS / "02_issue_typographical_faults.md").write_text(CHECKLIST + f"""
**Title:** Canada: {len(typo)} unbalanced parentheses and malformed labels in the consolidated Income Tax Act and Income Tax Regulations

The consolidated English text of the Income Tax Act (current to {dates[-1]}) and the Income Tax
Regulations has {len(typo)} places where a parenthesis is opened and never closed, closed without being
opened, or a paragraph label is printed with one parenthesis (`(b`, `a)`). Each one is, word for
word, in Justice Canada's published XML ([laws-lois-xml at 37bd482b](https://github.com/justicecanada/laws-lois-xml/tree/37bd482b1bbcff2da542853f6b14c7cf5b6f836f/eng),
which `xslt/LIMS2HTML.xsl` renders to the web page with the text unchanged) and in `lexifina/canada-law`. None changes what the
provision means read in context; they make the text harder to cite and to parse.

Each was counted over the element's whole text, child elements included, so a parenthetical that
closes inside a cross-reference is not reported. Checked against the official pages on {CHECKED_ON}.

| Provision | Fault | Quote (the stray parenthesis in context) | Text |
|---|---|---|---|
""" + "\n".join(rows) + f"""

As `tax-code-search` records (every field, status `raw`): {REPO}/tax-code-search/issues.jsonl (ids
{typo[0]['id']} to {typo[-1]['id']}). The labels in ss. 263(2), 265(4)(b) and 265(6) sit in text
reproduced from the CRS and FATCA agreements and may follow the agreements' own lettering; they are
included because the consolidation prints them that way.

A model helped find these; I checked each against the official page.

Contributed-by: {CONTRIBUTOR}
""", encoding="utf-8")

    (DRAFTS / "03_issue_repealed_references.md").unlink(missing_ok=True)  # not sent: see README

    print(f"typographical {len(typo)}, repealed new {len(rep_new)}, read first {len(rep_read)}, "
          f"held/withdrawn by Lexifina {len(held)}")


if __name__ == "__main__":
    main()
