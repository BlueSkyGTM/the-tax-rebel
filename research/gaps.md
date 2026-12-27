# Source checks for deeper readings

## Lesson entries missing from the supplied course files

- Private study-book material is available locally under `/Users/raymo/claude/pipelines-and-patterns/tax-rebel/private/books/ea-part-1` and `ea-part-2`. The books provide source material, but not the missing course lesson entries or their section mappings. The Part 1 index ends Chapter 6 at section 6.5; the Part 2 book index covers Chapters 1–23.
- Part 1 lesson 1.6.6 is an existing coverage lesson titled “Foreign Gifts, Corporations and Partnerships” in `site/src/lessons/coverage.js`. Its deep reading now follows that broader scope. The ordinary `part1.js` source and private Part 1 book index do not contain this lesson; IRS Form 3520, 5471, and 8865 instructions supply its topic support.
- Part 2 Chapters 1 and 12–23 are existing coverage lessons, even though their entries are not in `site/src/lessons/part2.js`. Use `coverage.js` as the target text for those lessons. It contains 34 lessons across those 13 chapters. Chapter boundaries and lesson IDs are established by the existing coverage records; do not infer additional lesson IDs from the book chapter headings alone.
- The private study books are labeled 2026–2027, while the course targets 2025 law. Use them to understand topic coverage only; verify every legal claim and figure against a 2025 IRS source. If a current IRS page is the only available source, note its revision date and avoid presenting changed procedures as 2025 law.

## Existing rules

- 3.8.2 · Section 6213(d) gives the waiver rule. The form names in the quote come from [IRM 4.10.8](https://www.irs.gov/irm/part4/irm_04-010-008r), which names both consents. The existing source key was left intact.
- 3.9.2 · Section 7482 covers review of Tax Court decisions. The Court of Federal Claims route needs a separate citation to [28 USC 1295(a)(3)](https://www.law.cornell.edu/uscode/text/28/1295).
- 3.10.1–3 and 3.10.6 · The linked Publications 3112 and 1345 now serve 2026 revisions. The 2025 and 2024 prior-year PDF addresses returned 404. Excerpts verify the linked wording only. Check against archived copies before treating these as 2025 evidence. Publication 3112 distinguishes who qualifies as a Principal from how many must be listed on the application.
- 3.10.4 · The penalty example uses the [2025 instructions](https://www.irs.gov/pub/irs-prior/i8867--2025.pdf). The existing rolling link now serves a later edition.
- 3.10.5 · Publication 5708 allows written approval of equivalent or stronger controls. The existing MFA summary omits that qualification.
- 3.10.7 · Section 6060 defines a twelve-month period beginning July 1. June 30 follows by calendar arithmetic. The explicit end-date wording on that page appears in the amendment history for the initial short period only.

## Part 3 · Chapter 4

- 3.4.3 · The existing withdrawal checklist lists the taxpayer address without qualification. The [Form 2848 instructions](https://www.irs.gov/pub/irs-pdf/i2848.pdf) specify “address (if known) of the taxpayer” for a representative withdrawing without a copy. The deeper reading uses that qualification.

## Part 3 · Chapter 5

- 3.5.2 · The rolling Form 433-A link served June 2026 and the 2025 prior-year file returned 404. Omitted form-specific multipliers. The [Financial Analysis Handbook](https://www.irs.gov/irm/part5/irm_05-015-001) contains dated sections on allowances and housing in effect before 2025.

## Part 3 · Chapter 6

- 3.6.3 · [Form 15227](https://www.irs.gov/pub/irs-pdf/f15227.pdf) displays January 2026. The amounts agree with the existing reading but the prior-year 2025 address returned 404. Omitted that application threshold from the new reading pending verification of the 2025 edition.

## Part 2 · Chapter 12

- 2.12.1–3 · Publication 946, Publication 463, and Instructions for Form 4562 are the 2025 editions. P.L. 119-21 changed special depreciation during 2025. For assets acquired before January 20, 2025, and assets acquired and placed in service after January 19, verify both dates, exceptions, and any election against the relevant 2025 instructions. Passenger-vehicle limits are calendar-year specific. The lessons explain general mechanics, not a determination of eligibility for a particular asset or taxpayer.

## Part 1 · Chapter 1

## Dec 27 follow-up on the flags above

- 3.8.2 · The Form 4549 and Form 870 rule now cites IRM 4.10.8.2.4.2, where that wording appears. Section 6213 stays as the source for the waiver question.
- 3.9.2 · The Court of Federal Claims question now cites 28 U.S.C. §1295(a)(3). The section 7482 rule now covers only regional circuit review.
- 3.10.5 · The multifactor authentication rule now includes the written-approval exception from Publication 5708.
- 3.10.4 · Left as is. The rolling Form 8867 instructions link is shared with the site’s forms list, and the reader test requires them to match. Switching only this lesson to the 2025 prior-year PDF would break that link. The fix belongs with the forms list, which this pass does not change.
- 3.10.1 to 3.10.3 and 3.10.6 · Left as is. No archived 2025 copies of Publications 3112 and 1345 were found in this pass.
