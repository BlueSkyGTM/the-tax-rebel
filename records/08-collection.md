# Collection lessons and repeat exams

December 25, 2026 · Starting point [d966f10](https://github.com/BlueSkyGTM/the-tax-rebel/commit/d966f10). Used [the pilot](https://github.com/BlueSkyGTM/the-tax-rebel/pull/1) as a reference and adapted selected scenarios and questions. Kept the current five topics, original question IDs, paragraph anchors and guided forms. An older chapter split would have displaced penalty relief and passport coverage.

## What a student can check

| Lesson | Decision to practice | Linked rules | Questions |
| --- | --- | ---: | ---: |
| [3.7.1](../site/src/lessons/collection-1.js) | Distinguish a claim from a seizure and calculate protected property | 13 | 28 |
| [3.7.2](../site/src/lessons/collection-2.js) | Choose a hearing or appeal and find its deadline | 9 | 14 |
| [3.7.3](../site/src/lessons/collection-3.js) | Test an agreement, compare fees and fund an offer | 14 | 16 |
| [3.7.4](../site/src/lessons/collection-4.js) | Calculate overlapping penalties and identify which relief fits | 9 | 15 |
| [3.7.5](../site/src/lessons/collection-5.js) | Separate hardship relief from passport certification and reversal | 8 | 15 |

Each full lesson adds two worked cases to the existing example. Quick review retains the rules and their links. Full readings range from 1,329 to 1,658 words including tables and cases. This is a measurement, not a length target. Other chapters still need individual content review. Each of the 137 lessons has one or two breaks at a change of subject. Saved section keys remain independent of display order.

## Source decisions

- Checked 46 distinct Collection destinations on IRS and Cornell sites. Each returned HTTP 200. The reader deduplicates by destination, so the same document may appear under an earlier source key. Each rule links directly to its authority. Link availability alone does not establish accuracy.
- Use the [July 2024 Form 9465 instructions](https://www.irs.gov/pub/irs-prior/i9465--2024.pdf) for the course's 2025 streamlined terms, payment methods and fees. The [later manual](https://www.irs.gov/irm/part5/irm_05-014-005) describes a changed procedure. For short-term online applications, the instructions include exactly $100,000 while the [online application page](https://www.irs.gov/payments/online-payment-agreement-application) excludes it. Lesson 3.7.3 names both sources. Avoid an unqualified question at that boundary.
- Use [§6159(c)](https://www.law.cornell.edu/uscode/text/26/6159) for the guaranteed plan. Separate the tax-only test from the amount to be repaid. For offers distinguish the [worksheet](https://www.irs.gov/pub/irs-pdf/f656b.pdf) from the [statutory decision period](https://www.law.cornell.edu/uscode/text/26/7122).
- Check [2025 inflation adjustments](https://www.irs.gov/pub/irs-drop/rp-24-40.pdf) alongside [§6323](https://www.law.cornell.edu/uscode/text/26/6323) and [§7345](https://www.law.cornell.edu/uscode/text/26/7345). Casual sales and residential repairs use different boundary tests. Passport reversal depends on the reason the debt no longer qualifies. See the [certification manual](https://www.irs.gov/irm/part5/irm_05-019-025).
- Compare [appeal deadlines](https://www.irs.gov/pub/irs-pdf/p1660.pdf) with [collection periods](https://www.irs.gov/filing/time-irs-can-collect-tax). The original material already introduced the collection period in 3.6.2 and several appeal deadlines in 3.7.2. The new cases apply them. For the [late filing minimum](https://www.irs.gov/payments/failure-to-file-penalty), check the calendar year the return was due.
- Checked the eight flagged revisions. [Publication 3402](https://www.irs.gov/pub/irs-pdf/p3402.pdf), [598](https://www.irs.gov/pub/irs-pdf/p598.pdf), [971](https://www.irs.gov/pub/irs-pdf/p971.pdf) and [538](https://www.irs.gov/pub/irs-pdf/p538.pdf) retained the respective 2020, 2021, 2021 and 2022 revisions. Live forms [9465](https://www.irs.gov/pub/irs-pdf/f9465.pdf), [8879](https://www.irs.gov/pub/irs-pdf/f8879.pdf), [8938](https://www.irs.gov/pub/irs-pdf/f8938.pdf) and [56](https://www.irs.gov/pub/irs-pdf/f56.pdf) had post-2025 revisions. Retained the archived editions for the exam cutoff and existing field positions. Recheck dates, instructions and coordinates together in a new exam cycle.

## Practice and verification

The bank grew from 427 to 635 base questions. The 70 new Collection questions link to specific sources. The [other 138](../site/src/lessons/practice-set.js) use the relevant lesson sources. All 208 additions have a question type and an editorial difficulty estimate. Distinct families can still test related concepts. The [previous editorial review](07-reading.md) remains at 907 open records pending individual follow-up.

| Part | Base questions | First exam repeats | Second | Third |
| --- | ---: | ---: | ---: | ---: |
| Individuals | 200 | 0 | 0 | 100 |
| Businesses | 200 | 0 | 0 | 100 |
| Representation | 235 | 0 | 0 | 65 |

These runs start with empty history and no intervening practice. Each exam draws 85 scored items to the blueprint. The 15 unscored items favor domains with surplus questions so the next paper can still meet its quotas. Completed lesson quizzes and practice sets use the same bank. The start screen counts familiar families using saved attempts, including skips, variants and unscored items.

Run `npm test --prefix site` and `npm run build --prefix site`. [Regression tests](../tests/collection.test.mjs) run 20 sequences of three exams for each part plus depleted-domain checks. [Browser tests](../tests/browser.cjs) cover both reading modes, all lessons at 360 and 1200 pixels, cases, forms, timed exams and the tutor with simulated service responses. Run `node records/blind/verify.mjs` with and without `--depth` to recheck historical evidence. These checks do not measure exam readiness.

Pip labels unavailable AI and links directly to a lesson source. It only shows an excerpt for a matched local request. This release makes no credential or billing changes. A successful remote AI reply still requires a working provider.
