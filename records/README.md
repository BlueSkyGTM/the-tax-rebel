# Course review · December 24, 2026

The [pre-audit checkpoint](https://github.com/BlueSkyGTM/the-tax-rebel/tree/course/pre-audit-2026-12-23) was pushed and verified before corrections. Five reviewers started with independent scopes. Their records preserve what each saw at the time.

| Review | Decision |
| --- | --- |
| [1 · Accuracy](01-accuracy.md) | Distinguish a tax year from the calendar year in which a penalty applies. Check thresholds and effective dates against the exam cutoff. |
| [2 · Coverage](02-coverage.md) and [business follow-up](02-business.md) | Keep stable lesson identifiers and fill missing decisions with worked cases. |
| [3 · Functionality](03-functionality.md) | Validate a displayed question against the saved session before recording an answer. |
| [4 · Learnability](04-learnability.md) | Provide a solution to each self-check and vary the facts on selected repeat attempts. |
| [5 · Bloat, accessibility and storage](05-bloat.md) | Keep large form assets on demand. Preserve conflicting drafts and keyboard position. |

The [subsequent reader review](06-reader.md) covers the new lesson layout, Pip, grouped sources and interactive form decisions.

## Recovery and editorial choices

After the interruption, JavaScript syntax checks passed but only 55 of 114 self-check answers were present. The planned 11 gap lessons and five written records were absent. Comparing exported IDs with the actual course exposed the incomplete work. The release tests compare every solution key with the lesson IDs.

The checkpoint contained 114 lessons. The first corrections brought that to 125. Four more individual cases and six business cases followed. Lessons 2.19.3 and 3.10.7 complete the additional pass. The final course has 48 individual, 55 business and 34 representation lessons, totaling 137. Each includes a worked example and a separate solved prompt. There are 427 base questions, 27 variants and 13 interactive steps across three client cases. Some topics have only one set of questions.

The private reference index contained 4,500 items. Editorial grouping selected 195 references across 27 decisions. The remaining 4,305 were keyword leads or unassigned. Use changes in facts to identify what a lesson should explain. The three cases teach how exempt interest, wage limits and filing authorization change a conclusion. The website uses original writing and problems. No raw book files or book answer keys are part of the release. This review does not certify all 4,500 items.

Part 1 already taught the estate filing threshold and portability. Part 2 now asks the executor to choose the valuation date for a sale and identify control over insurance proceeds. See the [Form 706 instructions](https://www.irs.gov/pub/irs-prior/i706--2025.pdf). The second manufacturing QBI check now makes the wage-only formula control, complementing the property example. See [Form 8995-A](https://www.irs.gov/pub/irs-prior/f8995a--2025.pdf). Lesson 1.1.1 traces a first return from wages to overpayment using [Form 1040](https://www.irs.gov/pub/irs-prior/f1040--2025.pdf).

The trust case follows receipts through accounts and checks whether spending served the business, using the [IRS trust guidance](https://www.irs.gov/businesses/small-businesses-self-employed/abusive-trust-tax-evasion-schemes-facts-section-i) and [section 676](https://www.law.cornell.edu/uscode/text/26/676). The roster lesson tests the July 1 boundary for preparer records under [Treasury Regulation 1.6060-1](https://www.law.cornell.edu/cfr/text/26/1.6060-1).

The initial question review flagged 40 keys that exceeded the longest distractor by at least 10 characters and 20%. We reviewed the expanded bank and rewrote choices to make the alternatives comparable without changing the keyed positions. The release test detects that pattern. Length alone cannot measure question quality.

## Practice design

The [IRS exam FAQ](https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions) and [PSI bulletin, pages 17 and 20](https://test-takers.psigov.us/api/content/bulletin/12238#page=17) inform timing, domain counts and breaks. Each run uses 85 scored questions and 15 hidden unscored items. The course maps units to domains. Some subjects cross domain boundaries. Sections close at questions 34, 67 and 100. Breaks pause the clock for at most ten minutes each.

Each run avoids repeated question families. Separate runs can overlap with one another and with quizzes. First attempts count the earliest submitted answer or skip in each family, including the extra items. This keeps retries from inflating the initial accuracy measure. Scores are raw practice results. The exam provider’s scaling and question calibration are unavailable.

## Release checks

- The production build and 23 automated tests passed. The browser script covers every lesson at 360 and 1200 pixels, all 13 client steps, the study plan, form zoom and hints, and all three timed exams. A deliberate miss and skip on scored items gave 83/85 on each part. Results persisted after reload. Filtering returned 15 unscored items and three flagged items.
- The manifest has 63 documents and 184 rendered pages. The course includes 111 guided stops across 107 lessons. Other lessons use direct reading references. All 353 distinct lesson and form source URLs returned HTTP 200 after redirects on December 24. This establishes reachability at review time. It does not certify every interpretation or guarantee a live document keeps the same edition.
- Keep the 2025 law cutoff visible. Recheck sources, limits and scenarios before rolling to another cycle. The accuracy review was targeted. A full professional sign-off and learner-outcome study are still outside the evidence collected here.

## Short-answer review

[Blind test, source checks and retest](blind/README.md) covers the three scored outlines, 45 harder questions and the follow-up on 13 revised lessons.

[Question bank review and remaining lessons](depth/README.md) adds the triage script, source decisions, blind attempts and follow-ups for the previously uncited lessons.

[Reading and question review](07-reading.md) follows all 2,473 uncertain matches, describes the revisions and records the 15-question follow-up.

[Collection lessons and repeat exams](08-collection.md) records the source checks, pilot decisions, new practice coverage and repeat forecasts.

[Remaining lesson and reference review](09-followup.md) records the dispositions for the 907 items from the December 24 snapshot, numerical checks, corrections and remaining assumptions.
