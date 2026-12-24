# Learning from scratch

## Scope

Reviewed the public course, lesson and practice modules across three parts. Read each self-check against the relevant example, table or lesson text while preparing answers. Sampled graded questions and traced how fresh sets, review, explanations and saved hints work. This was a review of instructional design with selected tax source checks. It did not measure outcomes with live students or independently certify every tax rule.

## Findings and changes

1. **Self-checks needed an answer.** The focus question appeared before the quiz, but a quiz could cover entirely different facts. For example, 1.2.6 asked about a replacement purchase after 31 days while the quiz examined netting, gifts and inheritance. Added 98 explanations to the existing 16 in `site/src/solutions.js`. Each lesson now has an answer under “Check my reasoning.” Students can attempt the problem before revealing the calculation or decision. The explanations identify missing facts where a definite answer would overstate the case.
2. **Repeated scores could reflect memorization.** Initially, only five of 114 lessons had alternate quiz scenarios. Added 13 cases to `site/src/practice.js` across 12 more lessons. The bank now has 358 base questions and 27 alternatives across 17 lessons. New scenarios include an unfinished machine that changes the depreciation test, an annual ethics shortfall despite adequate total hours, and a collection decision that lacks the usual court route.
3. **A single intermediate result can hide a mistake.** The original 2.3.2 quiz asked how much loss reached the passive test. Two new cases ask how much is suspended at that stage and which prior balance new passive income can release. In the first, the $42,000 loss reconciles to $11,000 limited by basis, $8,000 by risk, $15,000 by the passive test and $8,000 used. These cases preserve the original question ID and attach distinct explanations and hints.
4. **Vocabulary can interrupt the first reading.** In the initial sample, a learner looking up AMTI, CDP or CAP could miss the intended glossary entry. Expanding the term at first use and giving the return calculation in order helps a learner follow later examples. See the companion accuracy review for changes to 1.4.2 and 3.7.2.

## Source checks

- The double-time example isolates the required overtime premium using the [IRS overtime guidance](https://www.irs.gov/newsroom/questions-and-answers-about-the-new-deduction-for-qualified-overtime-compensation). The home-sale answer separates the spouses’ individual tests under [Publication 523](https://www.irs.gov/publications/p523).
- The partnership examples use the loss limits in [Publication 925](https://www.irs.gov/publications/p925). The note repayment exercise follows the [Form 7203 instructions](https://www.irs.gov/instructions/i7203). The depreciation examples use the 2025 conventions and limits in [Publication 946](https://www.irs.gov/publications/p946).
- The records and suspension answers follow [31 CFR 10.28](https://www.law.cornell.edu/cfr/text/31/10.28) and [31 CFR 10.76](https://www.law.cornell.edu/cfr/text/31/10.76). The return signature and specific-use answers follow the [Form 2848 instructions](https://www.irs.gov/instructions/i2848).

## Verification and limits

Loaded the course and checked that the 114 solution keys match all 114 lesson IDs exactly, with a nonempty answer for each. Simulated repeated selection separately for every family with alternatives. Each exhausted all distinct cases before repeating. The question ID, unique prompt, choice, answer key, hint, grading, shuffle and selection tests passed. The initial full run also flagged an unrelated form URL pattern for the August 2025 edition of Form 911. After coordination with the forms review, all 15 tests passed on rerun.

The 97 lessons without variants still repeat their base questions. Scheduled reviews deliberately repeat the missed scenario. The self-checks are ungraded and the hints are specific to the question, so they do not diagnose every wrong choice. Use unfamiliar cases to assess whether a learner can apply the rule independently.
