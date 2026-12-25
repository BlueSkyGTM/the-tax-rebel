# December 25, 2026 · Remaining lesson and reference review

This follows [the initial triage](07-reading.md) and [the Collection release](08-collection.md). The baseline is commit 84a54ab. The earlier 907 count is a historical snapshot. The new review assigns an editorial disposition to each row without overwriting that snapshot.

## Lesson changes

The [182 new passages](../site/src/lessons/decisions.js) cover the 132 lessons outside Collection plus seven passages in three Collection lessons where another distinction mattered. Each passage has a source, an outline location and a stable saved position. Full lesson shows them beside the applicable rule. Quick review stays short. Select a sourced paragraph to open its reference next to Highlight and Ask Pip. This also works on the previous 119 teaching additions.

| Part | Previously unreviewed in this round | New passages including Collection | Median full words before | After |
| --- | ---: | ---: | ---: | ---: |
| Individuals | 48 | 56 | 405 | 482.5 |
| Businesses | 55 | 73 | 440 | 534 |
| Representation | 29 | 53 | 466 | 581 |

Word counts use the lead, displayed paragraphs, original worked example and reasoning. Both medians exclude Collection. The additions address specific decisions. The five Collection lessons still have a more extensive case and rules format. The 635-question learner bank is unchanged.

## Dispositions

| Part | Lesson evidence | Needs an assumption | Exclude from scoring | Total |
| --- | ---: | ---: | ---: | ---: |
| Individuals | 287 | 9 | 9 | 305 |
| Businesses | 263 | 2 | 7 | 272 |
| Representation | 316 | 5 | 9 | 330 |
| Total | 866 | 16 | 25 | 907 |

The 907 references span 399 decisions. I reviewed related items together, compared them to the updated teaching passages, and recorded exceptions by individual item. Evidence mapping means a student has a route to the relevant reasoning. It does not mean that a blind candidate has solved the question or that every distractor is valid. Assumption-dependent items need their conditions stated before reuse. Exclusions include contradictory facts, ambiguous choices, wrong editions and unreliable keys. No commercial questions were imported into student practice.

Of the previous 543 retests, 531 have a lesson match, eight need qualification and four should be excluded. Of the 20 previously uncertain references, four have conditional readings and 16 should be excluded. The remaining 344 partial or possible gaps produced 335 matches, four conditional readings and five exclusions.

The numeric check targeted every keyed response starting with a dollar figure, a percentage or a decimal fraction. Of 161 first values, 156 agreed and five differed. These checks include threshold lookups and arithmetic. The first value alone cannot establish that a whole answer is sound. For example, a question can give the right dollar figure and the wrong boundary operator. Exception questions can deliberately key a false claim.

## Corrections worth preserving

- When the IRA balance is already measured after a withdrawal, reconstruct the denominator from [Form 8606, lines 6–9](https://www.irs.gov/pub/irs-prior/f8606--2025.pdf). If a question explicitly includes the withdrawal in the aggregate, adding it again counts it twice. See 1.2.3.
- For two eligible spouses, [Schedule 1-A, lines 33–37](https://www.irs.gov/pub/irs-prior/f1040s1a--2025.pdf) applies the reduced senior amount to each spouse. For separate filers the 2025 AMT exemption in [Revenue Procedure 2024-40](https://www.irs.gov/pub/irs-drop/rp-24-40.pdf) is $68,500. See 1.1.7 and 1.4.2.
- [Form 4952, line 5 instructions](https://www.irs.gov/pub/irs-prior/f4952--2025.pdf) exclude suspended miscellaneous itemized deductions from investment expenses. A cost connected to an investment is not automatically deductible. See 1.3.1.
- [Publication 463, chapter 3](https://www.irs.gov/pub/irs-prior/p463--2025.pdf) distinguishes gift cost from incidental engraving, shipping and ordinary wrapping. Ask whether a question requests the limited gift amount or all deductible costs. See 2.11.2.
- For 2008 home purchases the ordinary repayment period ended in 2024 under the [final Form 5405 instructions](https://www.irs.gov/instructions/i5405). A missing prior payment needs a historical review. See 1.4.5.
- Apply the [weekend and holiday rule](https://www.law.cornell.edu/uscode/text/26/7503) to the mapped partnership filing date and the late-return assessment anniversary. Check the form, period and authorized action separately. See 2.3.2 and 3.6.2.
- The [Taxpayer Advocate manual](https://www.irs.gov/irm/part13/irm_13-001-024) distinguishes the relief an advocate can request from the order the IRS normally applies. See 3.7.4.
- Distinguish the earlier per-account deposit limit from the 2026 change described in [IRS refund procedures](https://www.irs.gov/irm/part21/irm_21-004-001r) and [Publication 1345](https://www.irs.gov/pub/irs-pdf/p1345.pdf). Splitting one refund under [Form 8888](https://www.irs.gov/pub/irs-pdf/f8888.pdf) is a separate question. See 3.10.3.

## Reproducibility and limits

The owner-only report is in `private/followup/index.html`. Filter by result, item or lesson, then expand a row to compare the question and teaching text. Keep the local packet, question locators, numerical worksheets, exceptions and ledger private. The report is a static snapshot. Run `node records/depth/followup.mjs` from the repository root with the original private inputs to check the frozen ledger, one-to-one membership, question and passage fingerprints, numeric comparisons and URL log. An edited passage requires review before updating its fingerprint. The original `review.mjs` reconstructs the earlier baseline only.

All 135 distinct new reference destinations returned HTTP 200 after redirects. This establishes reachability at review time. The documents may move or change later. Run `npm test --prefix site`, `npm run build --prefix site` and [the browser checks](../tests/browser.cjs) for reading order, source access, saved selections, both screen widths and exam operation. The historical evidence checks are `node records/blind/verify.mjs` and `node records/blind/verify.mjs --depth`. No new independent examination or professional certification is implied by this editorial pass.
