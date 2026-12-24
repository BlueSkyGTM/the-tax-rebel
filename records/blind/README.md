# Can a reader defend the answer from the lesson?

December 24, 2026 · Federal tax year 2025 · [Frozen course](https://github.com/BlueSkyGTM/the-tax-rebel/tree/course/pre-depth-2026-12-24) · [13 lesson edits](https://github.com/BlueSkyGTM/the-tax-rebel/commit/a47c8a51d22738d8761bbdeeabe2afdbaf3bf259)

The clearest gap was between recognizing a rule and finishing its calculation. The original child care lesson supplied the top and bottom rates. A reader could price care at $60,000 AGI but could not select a rate on either side of $25,000. The revision explains the steps between rates and shows how a one-dollar change affects the answer. A new candidate applied it at $29,000 and $29,001.

## Results

| Original prompts | Direct or calculated | Inferred | Missing support | Excluded | Supported |
|---|---:|---:|---:|---:|---:|
| [Individuals](exam-1.md) | 80 | 5 | 0 | 0 | 85/85 |
| [Businesses](exam-2.md) | 79 | 5 | 0 | 1 | 84/84 |
| [Representation](exam-3.md) | 77 | 4 | 4 | 0 | 81/85 |
| [Harder cases](exam-4.md) | 23 | 1 | 21 | 0 | 24/45 |
| [After edits, changed facts](exam-5.md) | 25 | 0 | 0 | 0 | 25/25 |

The first three sets gave **250/254** supported answers, including **14 inferences**. A direct-only measure gives **236/254**. Business 21 lacked an explicit value for the stock received when control changed. The candidate withheld judgment. Exclude the item and supply the stock value before any future administration. Individual 24 was downgraded from direct to inferred because the passage describes IRA replacement generally and the prompt specifies a Roth IRA.

The [IRS exam FAQ](https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions) and [PSI bulletin, p. 17](https://test-takers.psigov.us/api/content/bulletin/12238#page=17) informed the cutoff and domain weights. These original free responses follow the scored domain counts in order, with 14/17/17/15/11/11 in Part 1, 30/37/18 in Part 2 and 26/25/20/14 in Part 3. The broad test uses 57 shared scenarios. The separately reported 15 additional items per part deliberately target exceptions and worksheet mechanics. They were designed after seeing the first candidate's strong performance. Neither group is a random sample. The 45 harder prompts were never mixed into the score.

## What changed

| Before | Where the lesson stopped | Revised lesson | Follow-up |
|---|---|---|---|
| Harder 4–6 | Intermediate care rates and deemed student earnings | [1.3.4](https://the-tax-rebel.vercel.app/#study/1.3.4) · [Form 2441](https://www.irs.gov/pub/irs-prior/f2441--2025.pdf) and [instructions](https://www.irs.gov/pub/irs-prior/i2441--2025.pdf#page=4) | 1–3 |
| Harder 7 | AOTC reduction inside the range | [1.3.5](https://the-tax-rebel.vercel.app/#study/1.3.5) · [Form 8863](https://www.irs.gov/pub/irs-prior/f8863--2025.pdf) | 4 |
| Harder 9–11 | First home IRA deadline, lifetime balance and taxable income | [1.2.3](https://the-tax-rebel.vercel.app/#study/1.2.3) · [Pub. 590-B, pp. 27–28](https://www.irs.gov/pub/irs-prior/p590b--2025.pdf#page=27) | 5–7 |
| Harder 12–13 | Workplace distance measured from the home sold | [1.2.7](https://the-tax-rebel.vercel.app/#study/1.2.7) · [Pub. 523, p. 6](https://www.irs.gov/pub/irs-prior/p523--2025.pdf#page=6) | 8–9 |
| Harder 14–15 | Retroactive Social Security benefit election | [1.2.4](https://the-tax-rebel.vercel.app/#study/1.2.4) · [Pub. 915, p. 11](https://www.irs.gov/pub/irs-prior/p915--2025.pdf#page=11) | 10–11 |
| Harder 18 | Turning a quarter into a depreciation rate | [2.12.1](https://the-tax-rebel.vercel.app/#study/2.12.1) · [Pub. 946, Table A-5](https://www.irs.gov/pub/irs-prior/p946--2025.pdf#page=73) | 12 |
| Harder 30 | SEP adoption deadline | [2.22.1](https://the-tax-rebel.vercel.app/#study/2.22.1) · [Pub. 560, p. 10](https://www.irs.gov/pub/irs-prior/p560--2025.pdf#page=10) | 13 |
| Harder 32–33 | Describing an estate or employee plan on a power | [3.4.1](https://the-tax-rebel.vercel.app/#study/3.4.1) · [Form 2848 instructions, p. 4](https://www.irs.gov/pub/irs-pdf/i2848.pdf#page=4) | 14–15 |
| Harder 35–40 | Separate CAP clocks for a conference, no contact and seizure | [3.7.2](https://the-tax-rebel.vercel.app/#study/3.7.2) · [Pub. 1660, p. 3](https://www.irs.gov/pub/irs-pdf/p1660.pdf#page=3) | 16–21 |
| Part 3, 41 | Requesting a copy instead of a transcript | [3.5.1](https://the-tax-rebel.vercel.app/#study/3.5.1) · [Form 4506](https://www.irs.gov/pub/irs-pdf/f4506.pdf) | 22 |
| Part 3, 62 | Offer application versus financial statement | [3.7.3](https://the-tax-rebel.vercel.app/#study/3.7.3) · [Form 656-B](https://www.irs.gov/pub/irs-pdf/f656b.pdf) | 23 |
| Part 3, 71 | Consequences of small case election | [3.9.2](https://the-tax-rebel.vercel.app/#study/3.9.2) · [26 USC §7463](https://www.law.cornell.edu/uscode/text/26/7463) | 24 |
| Part 3, 79 | Electronic correction versus paper fallback | [3.10.3](https://the-tax-rebel.vercel.app/#study/3.10.3) · [IRM 3.42.5, transmission perfection period](https://www.irs.gov/irm/part3/irm_03-042-005r) and [Pub. 1345, p. 29](https://www.irs.gov/pub/irs-pdf/p1345.pdf#page=29) | 25 |

## Evidence and limits

A fresh model context took each set. Each received a separate directory containing its own questions and a plain-text course export. The answer key stayed outside those directories. Candidates could search all parts and use ordinary arithmetic. They were instructed to use only those files, identify the exact missing premise when uncertain and give no guess. These were role and input controls. Model weights and prior knowledge cannot be switched off. Each credited response needed supporting course text, even if the answer was obvious.

The packet includes leads, recall, sections, graphic data, examples, pitfalls, self-checks and solutions, guided form prompts, answers and hints, and case explanations. It omits quizzes, tutor chat, private book captures, external publications, actual form images and separate glossary entries. A gap means the packet did not teach the step. A linked reference or image may still contain it. The key links are editorial source pointers, outside the candidate packet. Live references can change. Tax interpretations and the practice key have not received independent professional certification.

Of 549 main reading sections across 137 lessons, 453 had one paragraph and the median was 55 words before revision. All 13 fixes use existing headings. The 597 original excerpt matches across 300 prompts verify provenance. Credited responses cited 86 distinct lessons, leaving 51 without direct evidence of use. A passage match alone cannot establish reasoning quality. The editor compared responses with expected results, reviewed inferences and checked omissions. The 25 follow-ups changed numerical facts or wording where possible. Form identifiers and certain procedural rules necessarily repeat. The follow-up is targeted and cannot estimate a novice’s retention, calibrated exam score or pass probability.

## Reproduce the receipts

Run with modern Node and a full Git history from the repository root.

```sh
node records/blind/verify.mjs
node records/blind/report.mjs > blind-review.html
node records/blind/packet.mjs > course.txt
```

The verifier rebuilds and hashes the two frozen packets, checks prompt and row correspondence, then matches each quoted fragment to the stated passage. It never assigns semantic credit. The packet command exports the current working tree for a new run. Give the next candidate only that output and an unseen exam. The searchable HTML contains the keys and must stay out of candidate materials.

Each numbered set has an exam, answers and key. Answers use tab-separated number, candidate classification (D, I, U), short response and passage excerpts. Keys give number, editorial decision, expected result and source URL. Retain both when a reviewer changes a classification. For later tests, hold out new cases from course authors and add tasks where the learner must identify missing facts or select a method without the heading giving it away.
