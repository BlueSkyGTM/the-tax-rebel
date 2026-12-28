export default {
  terms: [
    ['Qualifying Child', 'A child who meets relationship, age, residency, support, and other tests for a tax benefit.'],
    ['Child Tax Credit (CTC)', 'A credit for an eligible qualifying child under age 17 at year end, subject to identification and income rules.'],
    ['Credit for Other Dependents (ODC)', 'A nonrefundable credit that may apply to an eligible dependent who does not qualify for the child tax credit.'],
    ['Additional Child Tax Credit (ACTC)', 'The potentially refundable portion of unused child tax credit calculated on Schedule 8812.'],
    ['Work-Related Care Expenses', 'Eligible costs for care that allow a taxpayer and spouse, if filing jointly, to work or look for work.'],
  ],
  sections: [
    [
      1,
      'Test the Child and Dependent Credits',
      'For 2025, the child tax credit can be up to $2,200 for each qualifying child under age 17 at year end. The child must meet the dependency and relationship, age, residency, and support tests, and the required valid Social Security number rules. A dependent who does not meet the CTC age or identification rules may still support the credit for other dependents, generally up to $500, if the separate requirements are met.',
      'The claimant must also meet taxpayer identification rules. For 2025, the person claiming CTC or ACTC generally needs a valid SSN issued by the return due date. On a joint return only one spouse needs a valid SSN; the other needs a timely SSN or ITIN. The CTC and ODC phaseout begins when modified AGI exceeds $400,000 for joint filers or $200,000 for other filing statuses. Schedule 8812 rounds a partial $1,000 of excess up to a full increment.',
      'Schedule 8812 limits the nonrefundable CTC and ODC by tax liability. If allowable CTC remains unused, a taxpayer may qualify for ACTC, subject to earned income, qualifying child count, and per-child limits. The 2025 ACTC maximum is $1,700 per qualifying child. The credit for other dependents does not create ACTC. Keep dependency records, residency evidence, identification, and custody documents before calculating either the nonrefundable or refundable amount.',
    ],
    [
      2,
      'Calculate Work-Related Care Separately',
      'The child and dependent care credit is a separate nonrefundable credit. It generally covers care that lets the taxpayer, and spouse on a joint return, work or actively look for work. A qualifying person is generally a dependent child under 13 when care was provided, or a spouse or dependent who was physically or mentally incapable of self-care and lived with the taxpayer for more than half the year.',
      'The expense ceiling is $3,000 for one qualifying person and $6,000 for two or more. Reduce the limit by dependent care benefits excluded from income. Then apply the earned-income limit: expenses cannot exceed the lower of the taxpayer’s and spouse’s earned income. Special deemed-income rules can apply when a spouse is a full-time student or incapable of self-care. The same expense cannot support both an exclusion and a credit.',
      'For 2025, the credit percentage starts at 35% and falls by one percentage point for each $2,000 or fraction of $2,000 of AGI over $15,000, with a 20% floor. Apply that percentage to eligible expenses after all dollar and earned-income limits. The resulting credit is nonrefundable and cannot exceed applicable tax. Day camp can qualify when it is care; overnight camp and ordinary school tuition generally do not.',
    ],
    [
      3,
      'Keep Household Claims From Colliding',
      'A child can meet the tests for more than one tax benefit, but each benefit has its own rules. A child may support CTC and work-related care in the same year if age and other requirements match. A child who is too old for CTC may still qualify as an other dependent and as a care person if under 13 when care was provided. Do not transfer the care credit merely because a noncustodial parent claims the child as a dependent.',
      'For a divorced or separated family, identify the custodial parent and review any release of the dependency claim. A valid Form 8332 can allow the noncustodial parent to claim certain child-related benefits, but it does not transfer the custodial parent’s child and dependent care credit. Confirm who paid the care, who had the child, and who meets the work-related expense tests before preparing Form 2441.',
      'Reconcile employer dependent care benefits with Form W-2, Form 2441, and provider records. Excluded benefits reduce the expense ceiling available for the credit. Obtain the provider’s name, address, and taxpayer identification number, and retain invoices and proof of payment. If a benefit is taxable because expenses exceed the exclusion rules, report that income and separately compute any eligible credit. Preserve a clear allocation when multiple children or providers are involved.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Count the Child Tax Credit Phaseout Increments',
        kind: 'The Basic Case',
        setup: 'A single taxpayer has one qualifying child under age 17, meets the identification requirements, and has $201,001 modified AGI. Assume enough tax liability and no other Schedule 8812 adjustment.',
        steps: [
          ['Find the threshold excess', 'Single-filer phaseout starts above $200,000.', '$1,001 excess'],
          ['Round partial thousands upward', 'A partial $1,000 counts as a full increment.', '2 increments'],
          ['Calculate the reduction', 'Subtract $50 for each increment.', '2 × $50 = $100'],
          ['Reduce the maximum credit', 'Start with $2,200 for one qualifying child.', '$2,200 − $100 = $2,100'],
        ],
        answer: 'The potential CTC is $2,100 before the tax liability limit. The $1,001 excess creates two $50 reduction increments.',
      },
    ],
    [
      3,
      {
        title: 'Reduce Care Expenses by Employer Benefits',
        kind: 'Exam Twist',
        setup: 'Joint filers have two qualifying care persons, $7,000 eligible work-related expenses, and $2,000 excluded employer dependent care benefits. Their earned income and tax are sufficient, and their AGI produces a 20% rate.',
        steps: [
          ['Apply the two-person limit', 'The expense ceiling is $6,000, below expenses paid.', '$6,000 maximum'],
          ['Subtract excluded benefits', 'The same expense cannot support both benefits.', '$6,000 − $2,000 = $4,000'],
          ['Apply the credit rate', 'Multiply the remaining base by 20%.', '$4,000 × 20% = $800'],
        ],
        answer: 'The care credit is $800, subject to the nonrefundable tax liability limit. The $2,000 excluded benefit reduces the expense base.',
      },
    ],
  ],
  rules: [
    ['CTC maximum', 'Up to $2,200 per qualifying child', 's8812', 'The maximum amount of CTC for each qualifying child increased to $2,200.'],
    ['ACTC maximum', 'Up to $1,700 per qualifying child', 's8812', 'The maximum amount of ACTC for each qualifying child is $1,700.'],
    ['CTC phaseout thresholds', '$400,000 joint; $200,000 other filing statuses', 's8812', 'Married filing jointly—$400,000; All other filing statuses—$200,000'],
    ['Care expense ceilings', '$3,000 for one person; $6,000 for two or more', 'p503', 'The dollar limit is $3,000 for one qualifying person or $6,000 for two or more qualifying persons.'],
    ['Care credit rate reduction', 'Starts at 35%, reduced by 1% for each $2,000 excess AGI', 'p503', 'The percentage is 35% if your AGI is $15,000 or less. The percentage is reduced by 1% for each $2,000'],
    ['CTC phaseout reduction', '$50 for each excess income increment', 's8812', 'Multiply line 10 by $50.'],
  ],
  questions: [
    { prompt: 'How old must a qualifying child generally be at the end of 2025 for the CTC?', answers: ['Under age 17', 'Under age 13', 'Under age 19', 'Under age 24'], correct: 0, why: 'The child must be under age 17 at year end to qualify for CTC.', hint: 'The child turns 17 too early for this credit.', cite: 's8812', type: 'recall', difficulty: 1 },
    { prompt: 'What is the maximum 2025 CTC for one qualifying child before phaseout and tax limits?', answers: ['$2,200', '$1,700', '$500', '$3,000'], correct: 0, why: 'The 2025 Schedule 8812 maximum is $2,200 per qualifying child.', hint: 'This amount increased for 2025.', cite: 's8812', type: 'recall', difficulty: 1 },
    { prompt: 'What is the maximum work-related care expense base for two or more qualifying persons?', answers: ['$6,000', '$3,000', '$2,200', '$1,700'], correct: 0, why: 'The statutory expense ceiling is $6,000 for two or more qualifying persons.', hint: 'It is twice the one-person ceiling.', cite: 'p503', type: 'recall', difficulty: 1 },
    { prompt: 'All of these can qualify for the child and dependent care credit except:', answers: ['Overnight camp costs', 'Day camp costs', 'Care for a qualifying child under 13', 'Care that allows the taxpayer to work'], correct: 0, why: 'Overnight camp is generally not qualifying work-related care.', hint: 'The person must receive care during the day while the taxpayer works.', cite: 'p503', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about the CTC and care credit are correct except:', answers: ['Form 8332 transfers the custodial parent’s care credit', 'CTC has a child age test', 'Employer benefits reduce expenses available for the care credit', 'ODC does not generate ACTC'], correct: 0, why: 'Form 8332 does not transfer the custodial parent’s child and dependent care credit.', hint: 'A dependency claim and a care claim follow separate rules.', cite: 'p503', type: 'except', difficulty: 2 },
    { prompt: 'A single taxpayer has $201,001 modified AGI and one eligible CTC child. What is the potential credit before the tax limit?', answers: ['$2,100', '$2,150', '$2,200', '$1,700'], correct: 0, why: '$1,001 over the $200,000 threshold rounds up to two $1,000 increments, reducing the credit by $100.', hint: 'Count partial thousands as a full increment.', cite: 's8812', type: 'calculation', difficulty: 2 },
    { prompt: 'A taxpayer has $4,000 eligible care expenses for one person and AGI of $15,000. With enough earned income and tax, what is the maximum credit?', answers: ['$1,050', '$1,400', '$800', '$3,000'], correct: 0, why: 'The one-person base is limited to $3,000; 35% of $3,000 is $1,050.', hint: 'Apply the expense ceiling before the percentage.', cite: 'p503', type: 'calculation', difficulty: 2 },
    { prompt: 'Two qualifying persons have $7,000 expenses and $2,000 excluded employer benefits. The credit rate is 20%. What credit results before the tax limit?', answers: ['$800', '$1,000', '$1,200', '$1,400'], correct: 0, why: 'The $6,000 ceiling less $2,000 benefits leaves $4,000; 20% is $800.', hint: 'Reduce the expense cap by excluded benefits.', cite: 'p503', type: 'calculation', difficulty: 2 },
    { prompt: 'A noncustodial parent has Form 8332 and claims the child as a dependent. The custodial parent paid qualifying care costs to work. Who may claim the care credit if all its requirements are met?', answers: ['The custodial parent', 'The noncustodial parent automatically', 'Both parents for the same expenses', 'Neither parent because Form 8332 was signed'], correct: 0, why: 'The dependency release does not transfer the custodial parent’s care credit.', hint: 'Identify who had the child and paid for work-related care.', cite: 'p503', type: 'scenario', difficulty: 2 },
    { prompt: 'A 17-year-old dependent does not meet the CTC age test. Which statement may still be true?', answers: ['The dependent may qualify for ODC if its requirements are met', 'The dependent automatically qualifies for ACTC', 'The dependent qualifies for CTC because still in school', 'The dependent creates a $3,000 care base'], correct: 0, why: 'A dependent too old for CTC may still meet the requirements for the credit for other dependents.', hint: 'Check the separate dependent credit.', cite: 's8812', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    s8812: ['Instructions for Schedule 8812 · Credits for Qualifying Children and Other Dependents (2025)', 'https://www.irs.gov/pub/irs-prior/i1040s8--2025.pdf'],
    p503: ['Publication 503 · Child and Dependent Care Expenses (2025)', 'https://www.irs.gov/pub/irs-prior/p503--2025.pdf'],
  },
}
