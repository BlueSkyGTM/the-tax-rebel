# Lesson evidence and question bank review

December 24, 2026 · [Before](https://github.com/BlueSkyGTM/the-tax-rebel/tree/course/pre-bank-review-2026-12-24) · [First revisions](https://github.com/BlueSkyGTM/the-tax-rebel/commit/2b5d992b8139298b5d709d4fb4413e73223a0c76) · [Further revisions](https://github.com/BlueSkyGTM/the-tax-rebel/commit/f281daa378830aade9d348daf2866b65b0c8f90d)

## What the tests found

The [first audit](../blind/README.md) used 86 distinct lessons in credited answers before its retest. The next three sets give each remaining lesson two prompts. A reader could search across the whole course. We also checked that each of the 51 target lessons contributed evidence for one of its own questions, including the follow-ups. Combined coverage is now 137 of 137 lessons. This only proves that each lesson helped answer at least one question.

| Set | Direct or calculated | Defensible inference | Missing evidence |
|---|---:|---:|---:|
| [1 · Individuals](exam-1.md) | 36 | 2 | 6 |
| [2 · Businesses](exam-2.md) | 32 | 7 | 3 |
| [3 · Representation](exam-3.md) | 11 | 2 | 3 |
| [4 · Changed facts after edits](exam-4.md) | 14 | 2 | 0 |
| [5 · Additional bank topics](exam-5.md) | 0 | 2 | 4 |
| [6 · Additional bank retest](exam-6.md) | 6 | 0 | 0 |

The first 102 prompts produced **90 supported answers**. Ten were explicit abstentions. Two correct results in Individuals lacked sufficient support. Item 27 borrowed the general Schedule A choice without establishing the nonresident rule. Item 36 inferred independent elections on a joint return solely from a reference to one person's combat pay. Both were denied credit. Keep the original candidate classifications in the answer files. The key files contain the reviewed decisions.

Set 4 repeats the 12 missing decisions with different wording or facts and checks four earlier inferences. Set 5 explores three recurring question families. Its SIMPLE IRA prompts supplied percentages, so the candidate could infer the results without learning the rates. Set 6 removes the percentages and changes pay and deferrals. The 22 follow-ups all had support. They are targeted checks after intervention. They cannot predict exam success, recall or transfer to unrelated scenarios.

## Editorial decisions

The first edits expanded existing paragraphs and examples in 13 lessons. The second pass addressed three more. No headings were added. Each corresponding key row includes an authority link. The following decisions were especially useful.

| Lesson | What the reader had to decide | Authority |
|---|---|---|
| 1.2.2 | Remove hedged days and choose the preferred dividend window | [Publication 550, pp. 28–29](https://www.irs.gov/pub/irs-prior/p550--2025.pdf#page=28) |
| 1.2.3 | Determine which account can satisfy a minimum distribution | [IRS RMD FAQ, Q5](https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs) |
| 1.3.8 | Read the nonresident deduction line before comparing state taxes | [1040-NR instructions, p. 39](https://www.irs.gov/pub/irs-prior/i1040nr--2025.pdf#page=39) |
| 1.4.5 | Check student status and age before testing household wages | [Publication 926, p. 6](https://www.irs.gov/pub/irs-prior/p926--2025.pdf#page=6) |
| 1.4.7 | Calculate the options for two service members on a joint return | [Publication 596, p. 20](https://www.irs.gov/pub/irs-prior/p596--2025.pdf#page=20) |
| 1.6.1 | Match the recipient and year of the estate tax deduction to the income | [Publication 559, p. 17](https://www.irs.gov/pub/irs-prior/p559--2025.pdf#page=17) |
| 2.1.2 | Distinguish a new proprietor from a second business | [Schedule C instructions, p. 4](https://www.irs.gov/pub/irs-prior/i1040sc--2025.pdf#page=4) and [EIN guidance](https://www.irs.gov/businesses/small-businesses-self-employed/when-to-get-a-new-ein) |
| 2.19.3 | Trace ownership to the power to revoke | [26 USC §676](https://www.law.cornell.edu/uscode/text/26/676) |
| 2.23.1 | Separate crop delivery from sale or use as livestock feed | [Publication 225, p. 11](https://www.irs.gov/pub/irs-prior/p225--2025.pdf#page=11) |
| 2.23.5 | Apply a year-two table percentage to original business basis | [Publication 946, Table A-1](https://www.irs.gov/pub/irs-prior/p946--2025.pdf#page=71) |
| 3.5.3 | Distinguish credible evidence, cooperation and strict travel records | [26 USC §7491](https://www.law.cornell.edu/uscode/text/26/7491) and [§274(d)](https://www.law.cornell.edu/uscode/text/26/274) |
| 3.6.3 | Respond to a duplicate filing with or without an IRS verification letter | [IRS identity theft guidance](https://www.irs.gov/newsroom/when-to-file-an-identity-theft-affidavit) |
| 3.8.1 | Turn the examiner’s Form 4564 into an evidence request | [IRM 4.10.2](https://www.irs.gov/irm/part4/irm_04-010-002r) |
| 1.5.2 | Track notice and the first effective year of a revocation | [Form 8332](https://www.irs.gov/pub/irs-pdf/f8332.pdf) |
| 2.22.2 | Distinguish an employer match from nonelective funding for a nonparticipant | [Publication 560, pp. 16–17](https://www.irs.gov/pub/irs-prior/p560--2025.pdf#page=16) |
| 3.5.1 | Identify eligible proceedings and the tax shelter promotion exception | [26 USC §7525](https://www.law.cornell.edu/uscode/text/26/7525) |

## Repeating the review

1. Run `node records/depth/triage.mjs` locally when the three private captures are available. It checks all 1,500 records per part and compares the concept and authority fields against the learner packet with weighted words and consecutive word pairs. Titles receive extra weight. Each row has up to three suggestions. The search uses all three parts, so an entity question can point to an individual lesson. The script writes only ignored local files and sends nothing to providers.
2. Use the local editorial map and queue to find recurring decisions. A leading cosine score below 0.10 marks a weak match. A lead under 0.035 over the runner-up marks an ambiguous match among the remainder. These thresholds prioritize reading. They have no interpretation as probabilities. The queue groups uncertain rows by part and first recognizable authority pointer. OCR errors, outdated citations and broad publications require manual review.
3. Select a distinct decision, verify it against the applicable year and design original questions. Ask for the result and the reason, vary a boundary and omit any rate or deadline being tested. Bank topics supplied leads here. Some cases extend a related concept from primary guidance, including the distinct domestic and foreign research treatment in 2.13.2. The private material is neither an answer key nor part of the packet.
4. Freeze the course in Git. Export with `node records/blind/packet.mjs > course.txt`. Give each new candidate only its questions and the packet in a fresh directory. Exclude keys, original books, the repository, tutor, quizzes, external sites and other attempts. As in the first run, this is text-only open-book testing. Model memory cannot be disabled. Require a passage and short exact excerpt per rule, a reasoned bridge for inferences, and the missing premise for abstentions.
5. Check the calculation and whether the evidence actually establishes the rule. Separate course gaps from retrieval misses, question defects and facts revealed in the prompt. Fix the teaching under the existing heading. Write fresh variants and preserve both attempts. Avoid publishing any captured question, answer text or extraction locator.
6. Run `node records/blind/verify.mjs --depth` with full Git history to reconstruct all three frozen packets, check excerpt provenance and confirm the coverage and retest links. It cannot grade meaning. Run `node records/blind/report.mjs --depth > lesson-depth-review.html` for the searchable review with original attempts paired to follow-ups. The commands without the flag still reproduce the first audit.

At the pre-edit checkpoint, 2,018 of 4,500 records had a leading candidate, 649 were ambiguous and 1,833 were weak. The final scan returned 2,027 candidates, 658 ambiguous and 1,815 weak. The 2,473 uncertain entries went to [a separate review](../07-reading.md) with a frozen baseline and an open follow-up list. These are search results, not counts of verified questions or missing lessons. No full manual adjudication of 4,500 items is claimed.

The six sets contain 130 responses and 246 matching excerpts, including citations in responses denied credit. Keys use six tab-separated fields for number, editorial decision, expected result, source, target lesson and earlier question ID where applicable. Answer rows use the original four fields. All 65 distinct key URLs were reachable at review time. Reachability alone does not establish the correct tax year or interpretation.
