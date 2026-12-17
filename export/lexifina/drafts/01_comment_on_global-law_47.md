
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

- 35 typographical faults in the consolidated Income Tax Act and Income Tax Regulations
  (unbalanced parentheses and malformed paragraph labels), each quoted from Justice Canada's
  published XML (`justicecanada/laws-lois-xml` at 37bd482b) and found word for word in
  `lexifina/canada-law`.

The records are in the shape of `tax-code-search`'s `findings/issues.jsonl`, with every field, in
https://github.com/evengrey/canadian-tax-lean/blob/lexifina-submission/export/lexifina/tax-code-search/issues.jsonl (ids CT-CA-1 to CT-CA-35), and the script that builds
them from the XML is next to it. I have left out the references to repealed provisions we had
listed: several are already in `tax-code-search`, and the rest would need a reading of each for
whether it still reaches earlier years.

Contributed-by: Evengrey (@evengrey)
