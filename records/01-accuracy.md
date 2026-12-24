# Tax accuracy review for the 2026–27 SEE

## Scope

Reviewed all 16 lessons and 64 answer keys in `site/src/lessons/completion.js`. Sampled the penalty, filing calendar and minimum tax material in `part1.js`, `part3.js` and `business-final.js`. The source checks below cover selected rules. Other lessons and links have not been individually certified.

## Findings and revisions

- **1.3.6 and 3.3.3** — The [IRS exam FAQ](https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions) excludes penalty amounts effective after December 31, 2025. Questions now specify returns filed in calendar 2025. Section 6695(g) imposes $635 per due diligence failure, giving $1,270 for two covered categories and $1,905 for three. See [Revenue Procedure 2023-34, page 22](https://www.irs.gov/pub/irs-drop/rp-23-34.pdf#page=22).
- **2.17.2** — The [2025 information return instructions](https://www.irs.gov/pub/irs-prior/i1099gi--2025.pdf#page=6) place the filing deadlines for 2025 Forms 1099-NEC and 1099-MISC in 2026. The separate penalty exercise uses returns due in 2025. The ordinary tiers are $60, $130 and $330 under [Revenue Procedure 2023-34, page 23](https://www.irs.gov/pub/irs-drop/rp-23-34.pdf#page=23). Four returns filed 20 days late yield $240.
- **2.22.1** — Made the seasonal worker’s three years of service fall explicitly within 2020–24 and explained when a plan permits a Roth SEP IRA. See [2025 Publication 560](https://www.irs.gov/pub/irs-prior/p560--2025.pdf#page=4).
- **2.23.2** — Added the normal-practice test and a question distinguishing 50% from 55%. More than half of the affected crop’s income must ordinarily fall in a later tax year. The election moves eligible proceeds to the year immediately after damage. The example separates $15,000 of hail damage from $4,000 of price loss. See [2025 Publication 225, page 13](https://www.irs.gov/pub/irs-prior/p225--2025.pdf#page=13) and [Schedule F, lines 6a–6d](https://www.irs.gov/pub/irs-prior/f1040sf--2025.pdf).
- **1.4.2 and 3.7.2** — Expanded AMTI, CDP and CAP in the lesson text using [Form 6251 instructions](https://www.irs.gov/pub/irs-prior/i6251--2025.pdf) and [Publication 1660](https://www.irs.gov/pub/irs-pdf/p1660.pdf).
- **3.10.5** — Reworked all four questions to distinguish independent verification, the first IRS contact, individual account activity and evidence preservation. The [IRS breach response guide](https://www.irs.gov/tax-professionals/data-breach-and-tax-professionals) distinguishes the local Stakeholder Liaison’s role from later account recovery.

## Verification

Loaded the edited modules through the course export in Node. Checked the 64 completion question IDs against their lesson and position, four distinct choices per item, answer mapping, hints and explanations. Checked the revised penalty and crop timing answers separately and inspected the sources attached to the eight revised lessons. Lesson order and question positions were preserved.
