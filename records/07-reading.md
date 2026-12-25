# Reading and question review

December 24–25, 2026 · Tax year 2025 · [GitHub checkpoint before changes](https://github.com/BlueSkyGTM/the-tax-rebel/tree/course/pre-reading-2026-12-24)

## How much of the queue needed teaching?

We preserved the December 24 search results. Among 4,500 records, 2,027 had a stronger initial candidate. Those were outside this pass and still carry no guarantee of correctness. Three reviewers split the remaining 2,473 records by exam part. They grouped related decisions, compared them with the pre-edit course, checked other parts for supporting passages and recorded a target lesson, rationale and evidence wherever available. This was a grouped editorial assessment. We did not independently solve every question.

| Part | Supported | Partial | Possible gap | Uncertain | Total |
|---|---:|---:|---:|---:|---:|
| Individuals | 474 | 198 | 100 | 7 | 779 |
| Businesses | 557 | 155 | 112 | 5 | 829 |
| Representation | 535 | 259 | 63 | 8 | 865 |
| Total | 1,566 | 612 | 275 | 20 | 2,473 |

Reviewers identified 870 part-and-decision groups. The proposed lesson differed from the original first search result for 1,166 entries. A different result can reflect a stronger explanation elsewhere, a topic spanning parts, or a suggested place to teach a missing step. The references resolve to 508 distinct baseline passages. A citation check establishes that a passage exists. A reviewer still has to judge whether the passage proves the answer.

Two 2025 homebuyer repayment scenarios moved from possible gap to uncertain after checking the [Form 5405 instructions](https://www.irs.gov/instructions/i5405). The ordinary 15-year period ended in 2024. A loan scenario also moved to uncertain because the facts did not establish that the imputed interest rule applied. These adjustments account for the changes to the initial totals.

## What changed

- The full reader previously displayed all 549 outline labels as section headings. It now uses 46 headings at changes of subject across 137 lessons. Quick review still provides a shorter route. The 129 comparisons formerly behind a toggle appear beside the case that uses them. The original section and paragraph positions remain available to saved highlights and Pip.
- Each worked example gained a second paragraph that follows the calculation, changes a fact or explains why an alternative fails. In [family partnerships](https://the-tax-rebel.vercel.app/#study/2.3.3), the reader reconciles compensation with the return on capital before changing the service amount. The [retirement lesson](https://the-tax-rebel.vercel.app/#study/1.2.3) groups early distributions separately from required withdrawals.
- [119 teaching passages in 63 lessons](../site/src/lessons/applications.js) carry the preceding outline position, passage, source title and link. Multiple additions can follow a single rule. All 90 distinct destination URLs returned HTTP 200 after redirects on December 25. A working URL alone cannot establish that the correct edition or exception was applied.
- We corrected the education rule and figure in 3.2.4. [IRS renewal guidance](https://www.irs.gov/tax-professionals/enrolled-agents/maintain-your-enrolled-agent-status) requires 66 qualifying federal tax hours and six ethics hours in a full cycle. Excess ethics cannot fill the federal tax requirement.

## Remaining decisions

| Part | Revised, retest | Partial | Possible gap | Uncertain | Open |
|---|---:|---:|---:|---:|---:|
| Individuals | 227 | 59 | 12 | 7 | 305 |
| Businesses | 162 | 76 | 29 | 5 | 272 |
| Representation | 154 | 141 | 27 | 8 | 330 |
| Total | 543 | 276 | 68 | 20 | 907 |

The revisions touch 157 decision groups containing 336 previously partial records and 207 possible gaps. These 543 entries remain open for individual retesting. The other 364 need further analysis, including charitable trust payout order, corporate minimum tax and the distinction between legislative history and later commentary. Check scope, year and missing facts before adding material. Avoid counting a whole cluster as fixed because a matching passage now exists.

## Independent follow-up

A fresh test taker received [15 original short-answer scenarios](depth/transfer.tsv) and a snapshot of the revised lesson packet. Its instructions limited it to the packet, arithmetic and explicit inference. It had no key. We checked the [answers and 34 supporting quotes](depth/transfer-answers.json) against the rules, arithmetic and final lessons. All 15 answered the requested decision correctly. Examples include the $4,000 withdrawal remaining after a charitable transfer, the $6,000 shortfall on a guaranteed minimum, and a client record retention deadline that shifts into a later return period.

This sample targeted revised concepts. It cannot measure exam readiness or establish a pass rate for the bank. An instruction cannot disable a model’s prior knowledge. The evidence requirement makes the reasoning inspectable. The snapshot was taken during editing and all quoted excerpts still match the final packet.

## Reproduction

Run `node records/depth/review.mjs` locally with the private December 24 files in `private/review-dec24/`. It checks the frozen map, queue and packet digests, one-to-one membership, lesson and passage IDs and correction links. It generates owner-only `reviewed.json`, `open.json` and `index.html` beside those inputs. The offline report can filter by status, part or search text. The earlier `editorial-queue.json` stays untouched as a retrieval baseline. Keep private files outside the public site and Git.

Run `npm test --prefix site` to check each paragraph position, tutor selection, source drawer, and the 34 follow-up excerpts. Run both variants of [the earlier verifier](blind/verify.mjs), with and without `--depth`, to reconstruct historical checks. The [browser test](../tests/browser.cjs) checks both reading modes, all lessons at 360 and 1200 pixels, forms, cases, plan and all three timed exams.
