export default {
  terms: [
    ['Marginal Tax Rate', 'The rate applied to the next increment of taxable income within a tax bracket.'],
    ['Qualified Dividend', 'A dividend that meets statutory and holding-period requirements for preferential capital gain rates.'],
    ['Net Capital Gain', 'Net long-term capital gain exceeding net short-term capital loss for the year.'],
    ['Kiddie Tax', 'A rule that can tax a child’s net unearned income using a parent’s tax rate.'],
    ['Parent Election (Form 8814)', 'An election allowing a parent to report limited eligible interest, dividends, and capital gain distributions of a child.'],
  ],
  sections: [
    [
      1,
      'Apply Ordinary Rates by Bracket',
      'Federal income tax brackets are marginal. When taxable income crosses a boundary, only the dollars above that boundary enter the next rate band. For 2025 the ordinary rates are 10%, 12%, 22%, 24%, 32%, 35%, and 37%. The bracket endpoints depend on filing status. A taxpayer should calculate the amount in each band rather than multiply all taxable income by the marginal rate.',
      'For 2025, the single filer’s first ordinary band ends at $11,925 and the second at $48,475. The joint filer’s first two bands end at $23,850 and $96,950. Ordinary tax uses the Tax Table below $100,000 taxable income and the Tax Computation Worksheet at or above $100,000. Check the filing-status tax schedule and the right computation method before calculating the ordinary portion of the return.',
      'Short-term capital gain is generally taxed at ordinary rates. Long-term gain and qualified dividends may qualify for 0%, 15%, or 20% rates, depending on taxable income and filing status. Collectibles and unrecaptured section 1250 gain have special maximum rates and worksheets. Net capital gain is determined after capital gain and loss netting, so do not apply a preferential rate to every gross gain reported on a brokerage statement.',
    ],
    [
      2,
      'Stack Preferential Income Above Ordinary Income',
      'To calculate tax on qualified dividends and net capital gain, stack the preferential income above ordinary taxable income. The ordinary income fills the lower bands first. For a 2025 single filer, the 0% long-term gain band reaches $48,350 of taxable income and the 15% band reaches $533,400. Joint filers have 0% and 15% endpoints of $96,700 and $600,050. Apply the appropriate worksheet after netting capital gains and losses.',
      'Example: a single filer with $43,000 ordinary taxable income and $15,000 eligible long-term gain has $5,350 of space left in the 0% band. The remaining $9,650 falls in the 15% band, creating $1,447.50 of tax on the gain before rounding and other interactions. The gain itself does not move ordinary income into the next ordinary bracket, but it can affect the applicable worksheet and other income-based provisions.',
      'The holding period is more than one year for long-term treatment. Exactly one year is short-term. Qualified dividends also require the applicable holding period and other statutory conditions. Certain gains can be taxed at special maximum rates instead of the standard 0%, 15%, and 20% schedule. Use Schedule D and its worksheets to identify the type of gain rather than assuming all broker-reported distributions receive the same rate.',
    ],
    [
      3,
      'Choose the Child Income Reporting Method',
      'Form 8615 generally applies when a child required to file has more than $2,700 of unearned income, at least one living parent, and no joint return. Age and support conditions include a child under 18, age 18 whose earned income did not exceed half of support, or a full-time student age 19 through 23 whose earned income did not exceed half of support. Apply the form’s definition of unearned income and calculate the child’s net unearned income.',
      'Form 8814 may let a parent report a child’s limited interest, ordinary dividends, and capital gain distributions when the child’s gross income is below $13,500 and all other eligibility conditions are met. The child cannot have wages or other disqualifying income for this election. Compare the tax from the parent election with a separate child return because Form 8814 may cause an extra tax on the parent’s return and can affect other tax calculations.',
      'The child’s wages can affect filing and support tests without becoming parental-rate investment income. A child may need to file even if the parent does not elect Form 8814. Preserve the child’s Forms 1099, wage statements, support records, age and student status, and the parents’ filing information. If multiple siblings have unearned income, include the relevant children in the parental calculation required by Form 8615 rather than computing each worksheet in isolation.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Tax Only the Dollars Crossing a Bracket',
        kind: 'The Basic Case',
        setup: 'A single filer’s ordinary taxable income increases from $48,000 to $49,000 in 2025. Ignore deductions and credits because the amounts are already taxable income.',
        steps: [
          ['Find the 12% bracket endpoint', 'The single filer’s second ordinary band ends at $48,475.', '$48,475'],
          ['Measure income above the endpoint', 'Subtract the endpoint from $49,000.', '$49,000 − $48,475 = $525'],
          ['Identify the amount in the 22% band', 'Only the excess crosses into the next bracket.', '$525'],
        ],
        answer: 'Only $525 of the $49,000 is in the 22% bracket. The remainder is taxed in lower bands.',
      },
    ],
    [
      3,
      {
        title: 'Stack Capital Gain After Ordinary Income',
        kind: 'Exam Twist',
        setup: 'A single filer has $43,000 ordinary taxable income and $15,000 eligible long-term gain. Assume all gain qualifies for the ordinary preferential rate schedule and no other limits apply.',
        steps: [
          ['Find remaining 0% band space', 'The single filer’s 0% endpoint is $48,350.', '$48,350 − $43,000 = $5,350'],
          ['Determine gain in the 15% band', 'Subtract the zero-rate amount from total gain.', '$15,000 − $5,350 = $9,650'],
          ['Calculate gain tax', 'Apply 15% to the remaining gain.', '$9,650 × 15% = $1,447.50'],
        ],
        answer: 'The long-term gain produces $1,447.50 tax before rounding and other interactions. The first $5,350 fits in the 0% band.',
      },
    ],
  ],
  rules: [
    ['2025 single 12% bracket endpoint', '$48,475', 'rp2440', 'the taxable income bracket for single individuals is $48,475'],
    ['2025 single 0% capital gain endpoint', '$48,350', 'rp2440', 'the 0-percent rate applies to amounts not exceeding $48,350 for single individuals'],
    ['2025 single 15% capital gain endpoint', '$533,400', 'rp2440', 'the 15-percent rate applies to amounts not exceeding $533,400 for single individuals'],
    ['Form 8615 unearned income threshold', 'More than $2,700', 'i8615', 'If the child’s unearned income is more than $2,700, use Form 8615 to figure the child’s tax.'],
    ['Form 8814 gross income condition', 'Child gross income less than $13,500', 'i8814', 'The child’s gross income for 2025 was less than $13,500.'],
    ['Form 8814 base amount', '$1,350 is not taxed under the election', 'i8814', 'The amounts at $1,350 and below are not taxed when using this election.'],
  ],
  questions: [
    { prompt: 'What happens to income when taxable income crosses an ordinary bracket boundary?', answers: ['Only the excess enters the next bracket', 'All taxable income is taxed at the new rate', 'The taxpayer pays the next rate on AGI', 'The prior bracket rate no longer applies'], correct: 0, why: 'Tax brackets are marginal, so only income above the boundary is taxed at the next rate.', hint: 'Follow the boundary dollar by dollar.', cite: 'rp2440', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 0% long-term gain endpoint for a single filer?', answers: ['$48,350', '$48,475', '$533,400', '$96,700'], correct: 0, why: 'The 2025 single filer 0% long-term gain band reaches $48,350 of taxable income.', hint: 'It is slightly below the ordinary 12% bracket endpoint.', cite: 'rp2440', type: 'recall', difficulty: 1 },
    { prompt: 'When is a capital asset generally treated as long-term?', answers: ['Held more than one year', 'Held exactly one year', 'Held at least six months', 'Held through December 31 only'], correct: 0, why: 'A holding period must exceed one year for general long-term capital gain treatment.', hint: 'Exactly one year is not enough.', cite: 'p550', type: 'recall', difficulty: 1 },
    { prompt: 'All of these can be included in a child’s unearned income except:', answers: ['Wages for work performed', 'Taxable interest', 'Capital gain distributions', 'Dividends'], correct: 0, why: 'Wages for work performed are earned income rather than unearned income.', hint: 'Look for payment tied to work.', cite: 'i8615', type: 'except', difficulty: 2 },
    { prompt: 'All of these are generally true about the Form 8814 election except:', answers: ['A child’s wages are eligible income for the election', 'The child gross income must be below $13,500', 'The election has additional eligibility rules', 'The parent should compare it with a child return'], correct: 0, why: 'Form 8814 is limited to specified interest, dividends, and capital gain distributions, not wages.', hint: 'The election does not transfer earned income.', cite: 'i8814', type: 'except', difficulty: 2 },
    { prompt: 'A single filer increases ordinary taxable income from $48,000 to $49,000. How much enters the 22% bracket?', answers: ['$525', '$1,000', '$475', '$49,000'], correct: 0, why: '$49,000 − $48,475 = $525 in the 22% bracket.', hint: 'Subtract the bracket endpoint.', cite: 'rp2440', type: 'calculation', difficulty: 2 },
    { prompt: 'A 16-year-old has $4,900 taxable interest. All Form 8615 conditions apply and no directly connected expenses exist. What is net unearned income for the parental-rate calculation?', answers: ['$2,200', '$4,900', '$3,550', '$0'], correct: 0, why: 'The $2,700 threshold is subtracted from $4,900, leaving $2,200.', hint: 'Subtract the Form 8615 threshold.', cite: 'i8615', type: 'calculation', difficulty: 2 },
    { prompt: 'A single filer has $43,000 ordinary taxable income and $15,000 eligible long-term gain. How much gain is taxed at 15%?', answers: ['$9,650', '$5,350', '$15,000', '$1,447.50'], correct: 0, why: '$48,350 − $43,000 leaves $5,350 in the 0% band; the rest is $9,650.', hint: 'Fill the 0% band first.', cite: 'rp2440', type: 'calculation', difficulty: 3 },
    { prompt: 'A child has wages plus eligible interest and dividends. Can a parent generally use Form 8814 to report all of the child’s income?', answers: ['No, wages prevent the election', 'Yes, all child income transfers', 'Yes, but only wages transfer', 'No, Form 8814 is mandatory'], correct: 0, why: 'The election is limited to specified investment income and does not include wages.', hint: 'Separate earned and unearned income.', cite: 'i8814', type: 'scenario', difficulty: 2 },
    { prompt: 'A child’s stock was held for exactly one year before sale. How is the gain generally classified?', answers: ['Short-term', 'Long-term', 'Tax-exempt', 'Qualified dividend income'], correct: 0, why: 'Long-term generally requires a holding period of more than one year.', hint: 'Exactly one year falls short of the test.', cite: 'p550', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    rp2440: ['Revenue Procedure 2024-40 · 2025 Inflation Adjustments', 'https://www.irs.gov/irb/2024-45_IRB'],
    i8615: ['Instructions for Form 8615 · Tax for Certain Children With Unearned Income (2025)', 'https://www.irs.gov/pub/irs-prior/i8615--2025.pdf'],
    i8814: ['Instructions for Form 8814 · Parents’ Election To Report Child’s Interest and Dividends (2025)', 'https://www.irs.gov/pub/irs-prior/i8814--2025.pdf'],
    p550: ['Publication 550 · Investment Income and Expenses (2025)', 'https://www.irs.gov/pub/irs-prior/p550--2025.pdf'],
  },
}
