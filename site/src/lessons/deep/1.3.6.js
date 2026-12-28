export default {
  terms: [
    ['Earned Income Credit (EIC/EITC)', 'A refundable credit for eligible workers based on earned income, AGI, filing status, and qualifying children.'],
    ['Qualifying Child for EITC', 'A child meeting the EITC relationship, age, residency, and joint-return tests, subject to tie-breaker rules.'],
    ['Investment Income Limit', 'The maximum combined investment income allowed for EITC eligibility in a tax year.'],
    ['Tie-Breaker Rule', 'A rule that determines which person may treat a child as a qualifying child when more than one person qualifies.'],
    ['Preparer Due Diligence', 'Required paid preparer steps to determine eligibility, ask follow-up questions, complete forms, and retain supporting records.'],
  ],
  sections: [
    [
      1,
      'Screen the Worker and Investment Income',
      'EITC eligibility requires earned income and compliance with both earned income and AGI limits. A worker must have a valid work-authorized Social Security number by the return due date, and a joint filer must satisfy the applicable spouse identification rule. A taxpayer generally cannot claim EITC if Form 2555 is filed. Compare the taxpayer’s filing status and number of qualifying children with the 2025 IRS tables before estimating the credit.',
      'For 2025, investment income over $11,950 disqualifies the taxpayer. The test includes more than taxable interest and dividends; tax-exempt interest and other items listed in the investment income worksheet may count. A worker without a qualifying child generally must be at least 25 and under 65, have a U.S. home for more than half the year, and not be another taxpayer’s dependent or qualifying child. Check each gate separately because passing one income test does not cure failure of another.',
      'The EITC is refundable and the maximum amount varies with the number of qualifying children. For 2025, maximum credits range from $649 with no qualifying child to $8,046 with three or more. The actual credit depends on earned income and AGI, so use the EIC table or applicable worksheet instead of claiming the maximum automatically. Tax-exempt interest may affect the investment screen even though it is not included in taxable income.',
    ],
    [
      2,
      'Test the Child and Separate-Filer Rules',
      'An EITC qualifying child must meet relationship, age, and U.S. residence tests and generally cannot file a disqualifying joint return. The child must live with the taxpayer in the United States for more than half of the year. A child’s own support test is not part of the EITC qualifying-child test. Form 8332 does not transfer EITC because the credit follows the child’s residence and EITC tie-breaker rules.',
      'If a child could qualify for more than one person, apply the tie-breaker rules. When parents do not file jointly, the child is generally the qualifying child of the parent with whom the child lived longer; if time is equal, compare AGI. Other relative and parent priority rules can apply. Document the child’s actual nights and residence, and resolve conflicting claims before preparing the return.',
      'A married taxpayer filing separately may qualify under the special separated-spouse rules. The taxpayer needs a qualifying child who lived with them more than half the year and must either live apart from the spouse for the last six months of the year or meet the separate maintenance or written separation agreement conditions with separate households at year end. Filing separately alone neither allows nor bars EITC; establish the required household facts and then apply every other test.',
    ],
    [
      3,
      'Meet Paid Preparer Due Diligence',
      'Paid preparers must complete Form 8867 for EITC, the child and other dependent credit group, AOTC, and head of household status when applicable. Due diligence includes interviewing the taxpayer, asking adequate questions, documenting answers, using the applicable worksheets, and submitting the required checklist. If facts appear inconsistent, incomplete, or incorrect, make reasonable inquiries and record both the questions and the responses rather than relying on an unsupported client statement.',
      'Keep a copy of Form 8867, applicable worksheets, documents relied upon, records of how and from whom information was obtained, and notes of additional inquiries. Retain the required records for three years from the latest applicable date specified by the instructions. Residency evidence can include school, medical, landlord, or childcare records. The documents should support the eligibility and amount claimed, but no single listed document is universally required.',
      'The due diligence penalty is determined by the calendar year the return or claim is filed, not the tax year of the return. The 2025 Form 8867 instructions state a $650 penalty for each covered failure on a return filed in 2026. The four covered categories are EITC, CTC/ACTC/ODC, AOTC, and head of household. Count separate failures carefully and use the current instructions for the filing year before advising a preparer.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Compare EITC Earned Income and AGI Limits',
        kind: 'The Basic Case',
        setup: 'A single parent with one qualifying child has $49,000 wages and $2,000 taxable interest for 2025. The taxpayer has no other income, meets residency and identification rules, and has no disqualifying investment items.',
        steps: [
          ['Calculate earned income', 'Use wages for this comparison.', '$49,000'],
          ['Compare earned income to the limit', 'The one-child nonjoint limit is $50,434.', '$49,000 is below the limit'],
          ['Calculate AGI', 'Include taxable interest as well.', '$49,000 + $2,000 = $51,000'],
          ['Compare AGI separately', 'AGI must also be below the limit.', '$51,000 exceeds $50,434'],
        ],
        answer: 'The taxpayer is not eligible because AGI exceeds the one-child nonjoint limit, even though earned income is below it.',
      },
    ],
    [
      2,
      {
        title: 'Include Tax-Exempt Interest in the Investment Screen',
        kind: 'Exam Twist',
        setup: 'A worker has $10,000 taxable interest and $2,000 tax-exempt municipal interest in 2025. All other EITC tests are met.',
        steps: [
          ['Identify investment items', 'Both taxable and tax-exempt interest count for this test.', '$10,000 + $2,000'],
          ['Compare with the limit', 'The 2025 limit is $11,950.', '$12,000 exceeds $11,950'],
          ['Apply the eligibility result', 'Investment income above the limit disqualifies EITC.', 'No EITC'],
        ],
        answer: 'The worker is disqualified because combined investment income is $12,000, above the $11,950 limit.',
      },
    ],
  ],
  rules: [
    ['2025 investment income limit', '$11,950', 'p596', 'The maximum amount of investment income you can have and still get the credit is $11,950.'],
    ['No-child age rule', 'At least age 25 and under age 65', 'p596', 'you are at least age 25 but under age 65'],
    ['One-child nonjoint income ceiling', '$50,434', 'p596', '1 child—$50,434 ($57,554 if married filing jointly).'],
    ['Three-child joint income ceiling', '$68,675', 'p596', '3 or more children—$61,555 ($68,675 if married filing jointly).'],
    ['Due diligence retention period', 'Three years from the latest applicable date', 'i8867', 'Keep all five of the following records for 3 years from the latest of the dates specified later in Document Retention.'],
    ['2026 preparer penalty', '$650 for each covered failure on a return filed in 2026', 'i8867', 'penalty amount of $650 for each of the four credits claimed for a tax return filed in 2026.'],
  ],
  questions: [
    { prompt: 'What is the 2025 investment income ceiling for EITC eligibility?', answers: ['$11,950', '$10,000', '$12,200', '$8,046'], correct: 0, why: 'Investment income over $11,950 disqualifies a taxpayer from the 2025 EITC.', hint: 'It is just under $12,000.', cite: 'p596', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 maximum EITC for three or more qualifying children?', answers: ['$8,046', '$7,152', '$4,328', '$649'], correct: 0, why: 'The 2025 maximum with three or more qualifying children is $8,046.', hint: 'It is the highest listed maximum.', cite: 'p596', type: 'recall', difficulty: 1 },
    { prompt: 'How long must a paid preparer generally retain the Form 8867 due diligence records?', answers: ['Three years from the latest applicable date', 'One year from filing', 'Five years from the tax year end', 'Until the client requests deletion'], correct: 0, why: 'The instructions require the listed records to be retained for three years from the latest applicable date.', hint: 'It is measured from several possible dates.', cite: 'i8867', type: 'recall', difficulty: 1 },
    { prompt: 'All of these are EITC screening facts except:', answers: ['Child must meet taxpayer support test', 'Earned income must meet the applicable limit', 'AGI must meet the applicable limit', 'Investment income must not exceed the limit'], correct: 0, why: 'The qualifying child support test is not part of the EITC child test.', hint: 'This is a different dependent test.', cite: 'p596', type: 'except', difficulty: 2 },
    { prompt: 'All of these due diligence statements are correct except:', answers: ['The preparer may ignore inconsistent information if the client signed the return', 'The preparer must ask reasonable follow-up questions when facts appear inconsistent', 'The preparer must complete Form 8867 for covered benefits', 'The preparer must document relevant questions and answers'], correct: 0, why: 'A paid preparer cannot ignore information that appears incorrect, inconsistent, or incomplete.', hint: 'A signature does not replace professional inquiries.', cite: 'i8867', type: 'except', difficulty: 2 },
    { prompt: 'A single filer with one child has $49,000 wages and $2,000 taxable interest. The 2025 limit is $50,434. What is the EITC result?', answers: ['No EITC because AGI is $51,000', 'Eligible because wages are under $50,434', 'Eligible for the maximum credit', 'No EITC because investment income exceeds $11,950'], correct: 0, why: 'Earned income is below the limit but AGI, including interest, exceeds $50,434.', hint: 'Compare AGI and earned income separately.', cite: 'p596', type: 'calculation', difficulty: 2 },
    { prompt: 'A worker has $10,000 taxable interest and $2,000 tax-exempt interest. What is the result under the 2025 investment income test?', answers: ['Disqualified because $12,000 exceeds $11,950', 'Eligible because only taxable interest counts', 'Eligible for half the credit', 'Disqualified only if wages are zero'], correct: 0, why: 'The investment worksheet includes tax-exempt interest; total investment income is $12,000.', hint: 'Add both interest amounts before comparing.', cite: 'p596', type: 'calculation', difficulty: 2 },
    { prompt: 'A return filed in 2026 has due diligence failures in EITC and AOTC. What is the potential penalty based on the 2025 Form 8867 instructions?', answers: ['$1,300', '$650', '$2,600', '$2,540'], correct: 0, why: 'Two covered failures at $650 each produce a potential $1,300 penalty.', hint: 'Count covered categories and use the filing year.', cite: 'i8867', type: 'calculation', difficulty: 2 },
    { prompt: 'A married taxpayer files separately, lived with a qualifying child all year, and lived apart from the spouse for the last six months. What is the correct next step?', answers: ['Apply separated-spouse rule; test the rest', 'Reject EITC automatically because the return is MFS', 'Claim EITC without checking income limits', 'Transfer the child with Form 8332'], correct: 0, why: 'The facts may meet the separated-spouse condition, but all other EITC tests still apply.', hint: 'MFS alone does not decide eligibility.', cite: 'p596', type: 'scenario', difficulty: 2 },
    { prompt: 'A child lived with two unmarried parents for exactly the same number of nights. Both claim the child for EITC. Which fact generally resolves the parent tie-breaker?', answers: ['Which parent has higher AGI', 'Which parent paid more support', 'Who signed Form 8332', 'Which parent has higher wages only'], correct: 0, why: 'When the child lived with both parents for the same time, the parent with higher AGI generally prevails.', hint: 'Use adjusted gross income after equal residency.', cite: 'p596', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    p596: ['Publication 596 · Earned Income Credit (2025)', 'https://www.irs.gov/pub/irs-prior/p596--2025.pdf'],
    i8867: ['Instructions for Form 8867 · Paid Preparer Due Diligence (Revision November 2025)', 'https://www.irs.gov/pub/irs-prior/i8867--112025.pdf'],
  },
}
