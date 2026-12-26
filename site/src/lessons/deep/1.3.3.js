export default {
  terms: [
    ['Qualified Business Income (QBI)', 'Qualified domestic business income, gain, deduction, and loss attributable to a qualified trade or business.'],
    ['Specified Service Trade or Business (SSTB)', 'A service business in listed fields whose QBI deduction is restricted when taxable income exceeds the applicable range.'],
    ['Qualified Property', 'Depreciable tangible property used to produce QBI and still within its statutory depreciable period.'],
    ['Unadjusted Basis Immediately After Acquisition (UBIA)', 'The original basis of qualified property immediately after acquisition, before depreciation adjustments.'],
    ['Qualified Publicly Traded Partnership (PTP) Income', 'Eligible income and gain from a publicly traded partnership that may enter a separate QBI deduction component.'],
  ],
  sections: [
    [
      1,
      'Identify and Adjust Qualified Business Income',
      'The QBI deduction can apply to qualifying domestic trade or business income from sole proprietorships, partnerships, S corporations, and some trusts and estates. It is separate from the standard or itemized deduction. Employee wages do not become QBI, and an S corporation shareholder’s reasonable compensation is excluded. Partner guaranteed payments for services also generally stay outside QBI. Investment income such as interest, dividends, and capital gains usually does not qualify as business income.',
      'Start with qualified business items allowed in taxable income, then subtract deductions allocable to the business. These can include the deductible part of self-employment tax, self-employed health insurance, and qualified retirement plan contributions. A reported Schedule C profit therefore may be higher than QBI. Keep separately reported business and personal deductions distinct, and allocate shared deductions using the rules that apply to the taxpayer’s facts.',
      'Business losses and suspended deductions can affect current and later QBI computations. Losses carried forward retain their qualified or nonqualified character and may offset future QBI. A taxpayer with more than one business must generally test each trade or business before combining components. Also identify qualified REIT dividends and PTP income, which enter a separate component rather than being added to ordinary business QBI without distinction.',
    ],
    [
      2,
      'Select the Form and Apply Business Limits',
      'For 2025, Form 8995 generally applies when taxable income before the QBI deduction is at or below $197,300, or $394,600 for a joint return, and cooperative rules do not require another form. Above the threshold, use Form 8995-A. For nonjoint returns the next $50,000 is the phase-in range; for joint returns it is $100,000. During that range, restrictions are phased in rather than applied all at once.',
      'A specified service trade or business may have its QBI component reduced as taxable income rises through the phase-in range, then excluded above the range. Listed fields include health, law, accounting, consulting, financial services, and other services where the business depends on the reputation or skill of one or more employees or owners. The classification can depend on what the business actually does, not just its label. Separate nonservice activities when the rules support that treatment.',
      'For a nonservice business above the full threshold, compare 20% of QBI with the greater of 50% of W-2 wages or 25% of W-2 wages plus 2.5% of UBIA of qualified property. The larger wage-and-property amount limits the tentative 20% QBI amount. Property must meet the qualified-property rules, and wage amounts must be properly attributable to the business. Aggregation can change which wages and property are counted together.',
    ],
    [
      3,
      'Apply the Overall Taxable Income Ceiling',
      'After computing the QBI component, add the separate REIT and PTP component when eligible. The combined deduction is generally capped at 20% of taxable income before the QBI deduction, reduced by net capital gain. Net capital gain includes qualified dividends for this limitation. Thus a taxpayer can satisfy the business wage test and still have the final deduction reduced by the overall ceiling.',
      'Compute the ceiling using taxable income before the QBI deduction, not gross income or AGI. Subtract net capital gain, then multiply the remaining amount by 20%. Compare this ceiling with the tentative combined deduction and claim the smaller amount. A taxpayer with little taxable income or substantial qualified dividends may have a ceiling below the sum of the business and REIT/PTP components.',
      'Keep the computation traceable from source documents through the final form. Reconcile Schedule C or K-1 amounts, allocable deductions, W-2 wages, qualified property basis, REIT dividends, PTP items, carryforwards, and taxable income. Do not assume 20% of business profit is the deduction. Check threshold, SSTB status, wage and property limits, and the overall ceiling in order so each restriction is applied to the correct base.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Reduce Schedule C Profit to QBI',
        kind: 'The Basic Case',
        setup: 'A sole proprietor has $65,000 Schedule C profit and $5,000 of allocable deductions for the deductible part of self-employment tax and a qualified retirement contribution. Taxable income is below the 2025 threshold, with no other QBI items.',
        steps: [
          ['Start with business profit', 'Use the qualified business amount before allocable deductions.', '$65,000'],
          ['Subtract allocable deductions', 'Both items reduce QBI.', '$65,000 − $5,000 = $60,000 QBI'],
          ['Apply 20%', 'Assume the taxable income ceiling does not bind.', '$60,000 × 20% = $12,000'],
        ],
        answer: 'The tentative QBI deduction is $12,000. Using 20% of the $65,000 Schedule C profit would overstate QBI by ignoring allocable deductions.',
      },
    ],
    [
      3,
      {
        title: 'Use the Greater Wage and Property Limit',
        kind: 'Exam Twist',
        setup: 'A nonservice business is above the full 2025 threshold. It has $200,000 QBI, $40,000 W-2 wages, and $600,000 UBIA of qualified property. Assume the overall taxable income limit is high enough.',
        steps: [
          ['Calculate tentative QBI amount', 'Multiply QBI by 20%.', '$200,000 × 20% = $40,000'],
          ['Calculate wage-only limit', 'Use 50% of W-2 wages.', '$40,000 × 50% = $20,000'],
          ['Calculate wage-and-property limit', 'Use 25% wages plus 2.5% UBIA.', '$10,000 + $15,000 = $25,000'],
          ['Select the larger limit', 'Compare $20,000 and $25,000, then apply the result.', '$25,000 deduction limit'],
        ],
        answer: 'The wage and property limit is $25,000, which is less than the $40,000 tentative QBI component. The allowable business component is $25,000.',
      },
    ],
  ],
  rules: [
    ['Simplified form threshold', 'Form 8995 generally applies at or below $197,300; $394,600 joint', 'f8995', 'Form 8995: Use this form if your taxable income before your qualified business income deduction is at or below $197,300 ($394,600 if married filing jointly)'],
    ['Tentative QBI component', 'Generally 20% of QBI before other limits', 'i8995a', 'Multiply the QBI amount on line 15 by 20% (0.20)'],
    ['Wage-only limitation', '50% of W-2 wages', 'i8995a', '50% of the W-2 wages for the qualified trade or business'],
    ['Wage and property limitation', '25% of W-2 wages plus 2.5% of UBIA', 'i8995a', '25% of the W-2 wages for the qualified trade or business, plus 2.5% of the UBIA of qualified property'],
    ['Overall taxable income cap', '20% of taxable income less net capital gain, including qualified dividends', 'i8995a', '20% of your taxable income before the QBI deduction, minus your net capital gain'],
    ['Specified service treatment', 'SSTB QBI may be partially or fully reduced above the threshold', 'i8995a', 'your QBI for each of your trades or businesses may be partially or fully reduced'],
  ],
  questions: [
    { prompt: 'Which form generally applies when 2025 taxable income before the QBI deduction is at or below the threshold?', answers: ['Form 8995', 'Form 4684', 'Form 8995-A only', 'Schedule A'], correct: 0, why: 'Form 8995 is the simplified computation for taxpayers at or below the applicable threshold, subject to cooperative rules.', hint: 'It is the simplified QBI form.', cite: 'f8995', type: 'recall', difficulty: 1 },
    { prompt: 'Which item generally reduces QBI when allocable to the business?', answers: ['Deductible part of self-employment tax', 'Personal wages from an unrelated employer', 'Qualified dividends', 'Personal capital gain'], correct: 0, why: 'The deductible part of self-employment tax is among the deductions allocable to business income.', hint: 'It is a deduction tied to business profit.', cite: 'i8995a', type: 'recall', difficulty: 2 },
    { prompt: 'What is the general rate used to calculate the tentative QBI component?', answers: ['20%', '10%', '50%', '2.5%'], correct: 0, why: 'The tentative QBI component generally starts with 20% of QBI.', hint: 'It is the same percentage used in the overall ceiling.', cite: 'i8995a', type: 'recall', difficulty: 1 },
    { prompt: 'All of these generally qualify as QBI except:', answers: ['S corporation reasonable compensation', 'Domestic sole proprietor business income', 'Eligible partnership business income', 'Eligible S corporation pass-through income'], correct: 0, why: 'Reasonable compensation paid to an S corporation shareholder is excluded from QBI.', hint: 'This item is treated as employee compensation.', cite: 'i8995a', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about the final QBI deduction are correct except:', answers: ['It is always 20% of Schedule C profit', 'A wage limit may apply above the threshold', 'The overall taxable income ceiling may reduce it', 'REIT and PTP items have a separate component'], correct: 0, why: 'Allocable deductions, threshold restrictions, business classification, and the overall ceiling can all change the result.', hint: 'The starting business profit is not necessarily the QBI base.', cite: 'i8995a', type: 'except', difficulty: 2 },
    { prompt: 'A proprietor has $65,000 profit and $5,000 allocable deductions. If no other limit applies, what is the tentative deduction?', answers: ['$12,000', '$13,000', '$5,000', '$60,000'], correct: 0, why: 'QBI is $60,000; 20% of $60,000 equals $12,000.', hint: 'Subtract allocable deductions before multiplying.', cite: 'i8995a', type: 'calculation', difficulty: 2 },
    { prompt: 'A nonservice business has $40,000 W-2 wages and $600,000 UBIA. What is the wage and property limit?', answers: ['$25,000', '$20,000', '$40,000', '$15,000'], correct: 0, why: '25% of wages is $10,000 and 2.5% of UBIA is $15,000, totaling $25,000.', hint: 'Add 25% wages and 2.5% UBIA.', cite: 'i8995a', type: 'calculation', difficulty: 2 },
    { prompt: 'A consultant has $80,000 profit and $8,000 allocable deductions. The overall ceiling is based on $68,000 taxable income before QBI, including $8,000 net capital gain. What is the ceiling?', answers: ['$12,000', '$14,400', '$13,600', '$16,000'], correct: 0, why: 'Subtract $8,000 net capital gain from $68,000, then multiply $60,000 by 20%.', hint: 'Remove net capital gain before applying 20%.', cite: 'i8995a', type: 'calculation', difficulty: 3 },
    { prompt: 'A single-owner accounting practice is above the full SSTB phase-in range. What generally happens to its QBI component?', answers: ['It is excluded', 'It is automatically doubled', 'It is treated as REIT income', 'It is limited only by the $500 cap'], correct: 0, why: 'Accounting is a specified service field, and above the full range its QBI component is excluded.', hint: 'The business is in a listed service field.', cite: 'i8995a', type: 'scenario', difficulty: 2 },
    { prompt: 'A business has a $40,000 tentative QBI component and a $25,000 wage and property limit. The overall ceiling is sufficient. What is the business component allowed?', answers: ['$25,000', '$40,000', '$15,000', '$0'], correct: 0, why: 'Above the full threshold, the wage and property limitation caps the tentative amount at $25,000.', hint: 'Use the smaller of tentative QBI and the applicable limit.', cite: 'i8995a', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    f8995: ['Form 8995 · Qualified Business Income Deduction (2025)', 'https://www.irs.gov/pub/irs-prior/f8995--2025.pdf'],
    i8995a: ['Instructions for Form 8995-A (2025)', 'https://www.irs.gov/pub/irs-prior/i8995a--2025.pdf'],
    i8995: ['Instructions for Form 8995 (2025)', 'https://www.irs.gov/pub/irs-prior/i8995--2025.pdf'],
  },
}
