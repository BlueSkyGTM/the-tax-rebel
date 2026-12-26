export default {
  terms: [
    ['Adjusted Gross Income (AGI)', 'Income after applicable adjustments and before the standard or itemized deductions.'],
    ['Medical Expense Floor', 'The portion of AGI that eligible unreimbursed medical expenses must exceed before any amount is deductible.'],
    ['State and Local Tax (SALT) Deduction', 'An itemized deduction for eligible state and local income or sales taxes, real property taxes, and personal property taxes, subject to a limit.'],
    ['Acquisition Indebtedness', 'Debt used to buy, build, or substantially improve a qualified home and secured by that home.'],
    ['Investment Interest Expense', 'Interest paid on debt used to acquire property held for investment, deductible subject to net investment income.'],
  ],
  sections: [
    [
      1,
      'Compute Medical Expenses After Reimbursements',
      'Schedule A includes eligible medical and dental costs paid during the year for the taxpayer, spouse, and qualifying individuals. Begin with amounts actually paid, then remove insurance proceeds, employer reimbursements, and other tax-free reimbursements. Do not count expenses paid with pretax funds or costs already used for another tax benefit. A person may qualify under the medical dependent rules even when that person is not the taxpayer’s dependent for every other purpose.',
      'After establishing eligible net costs, compare them with 7.5% of AGI. Only the excess is deductible as an itemized medical expense. This floor is calculated using AGI before itemized deductions. Therefore, a large bill does not automatically create a deduction, and the same expense can yield a different result for taxpayers with different AGI. Keep the receipts and reimbursement records that support both the gross payments and the net amount.',
      'Classify each cost before adding it. Prescribed medicines, medical services, qualifying insurance premiums, and certain transportation or equipment costs may be eligible. Ordinary toiletries, general health club fees, and most elective cosmetic procedures generally are personal expenses. Some costs need special treatment, such as long-term care premiums or capital improvements. Use the applicable IRS guidance for borderline expenses instead of relying only on the vendor’s description.',
    ],
    [
      2,
      'Apply the SALT Limit in Worksheet Order',
      'For 2025, an itemizer may choose eligible state and local income taxes or general sales taxes. The taxpayer can also include eligible real property taxes and annual personal property taxes based on value. The income-tax and sales-tax choices are alternatives; they cannot both be deducted for the same year. Confirm that each payment is a tax imposed by a government and is not a fee, transfer tax, or tax on an excluded category.',
      'The general 2025 SALT limit is $40,000, with a $10,000 minimum after the income-based reduction. The limit is reduced by 30% of modified AGI above $500,000. Compute the reduction before applying the minimum, then compare the resulting limit with eligible taxes paid. The deduction is the smaller amount. A taxpayer with eligible taxes below the cap deducts only those paid taxes, not the full statutory limit.',
      'Married filing separately taxpayers use a distinct worksheet sequence. Start with $40,000, use the $250,000 modified AGI threshold, reduce by 30% of excess income, apply the $10,000 floor, and then divide the result by two. This produces a maximum limit of $20,000 and a floor of $5,000. Applying the individual cap directly without halving it overstates the deduction. Preserve the worksheet figures to show how the final ceiling was reached.',
    ],
    [
      3,
      'Trace Home Debt and Investment Interest',
      'Home mortgage interest is generally deductible only when the debt is secured by a qualified home and proceeds buy, build, or substantially improve that same home. For qualifying debt incurred after December 15, 2017, the combined limit generally is $750,000, or $375,000 for married filing separately. Qualifying older debt can be subject to the $1 million or $500,000 limits. Mixed debt and refinancing require the detailed Publication 936 calculation.',
      'Collateral alone does not establish deductible use. If a home equity loan pays tuition, a vehicle, or credit card bills, those proceeds do not meet the acquisition use test. A room addition to the secured home can qualify as a substantial improvement. Keep closing statements, loan balances, refinancing records, and evidence of how borrowed funds were spent so the preparer can distinguish qualifying from personal-use debt.',
      'Investment interest is generally limited to net investment income, with disallowed expense carried forward. Net investment income is not simply all investment receipts; certain qualified dividends and net capital gain usually retain preferential tax treatment and are excluded unless the taxpayer makes the election to include them. That election also removes the preferential rate treatment for the elected amounts. Compare the current deduction benefit with the added tax before making the election.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Remove Reimbursements Before the AGI Floor',
        kind: 'The Basic Case',
        setup: 'Mara has AGI of $100,000. During 2025 she paid $14,000 of otherwise eligible medical costs and received $2,000 of insurance reimbursement. Assume no other medical adjustments.',
        steps: [
          ['Find net eligible costs', 'Subtract insurance reimbursement from payments.', '$14,000 − $2,000 = $12,000'],
          ['Calculate the floor', 'Multiply AGI by 7.5%.', '$100,000 × 7.5% = $7,500'],
          ['Deduct the excess', 'Only net expenses above the floor qualify.', '$12,000 − $7,500 = $4,500'],
        ],
        answer: 'Mara may include $4,500 as an itemized medical deduction, assuming the costs meet the eligibility rules and she itemizes.',
      },
    ],
    [
      3,
      {
        title: 'Halve the MFS SALT Ceiling After the Worksheet',
        kind: 'Exam Twist',
        setup: 'A married filing separately taxpayer has $270,000 modified AGI and paid $24,000 in eligible state and local taxes during 2025.',
        steps: [
          ['Measure excess MAGI', 'Subtract the MFS threshold of $250,000.', '$20,000 excess'],
          ['Reduce the starting limit', 'Thirty percent of excess MAGI is $6,000.', '$40,000 − $6,000 = $34,000'],
          ['Apply floor and MFS division', 'The result is above the $10,000 floor; then halve it.', '$34,000 ÷ 2 = $17,000'],
          ['Compare with taxes paid', 'Deduction cannot exceed eligible taxes paid.', '$17,000 deductible'],
        ],
        answer: 'The SALT deduction is $17,000. The taxpayer has $24,000 of eligible taxes, but the MFS worksheet limit is lower.',
      },
    ],
  ],
  rules: [
    ['Medical expense AGI floor', 'Only eligible unreimbursed medical costs above 7.5% of AGI are deductible', 'schA', 'You can deduct only the part of your medical and dental expenses that is more than 7.5% of your AGI.'],
    ['2025 SALT maximum', '$40,000 general limit; $20,000 if married filing separately', 'schA', 'The deduction for state and local taxes is generally limited to $40,000 ($20,000 if married filing separately).'],
    ['SALT income threshold', '$500,000 MAGI; $250,000 if married filing separately', 'schA', 'reduce your deduction by 30% of the excess of your modified adjusted gross income over $500,000 ($250,000 if married filing separately).'],
    ['Post-2017 home debt limit', '$750,000; $375,000 if married filing separately', 'schA', 'you can only deduct home mortgage interest on up to $750,000 ($375,000 if you are married filing separately) of that debt.'],
    ['Older home debt limit', '$1,000,000; $500,000 if married filing separately', 'schA', 'you can only deduct home mortgage interest on up to $1,000,000 ($500,000 if you are married filing separately) of that debt.'],
    ['Investment interest ceiling', 'Generally limited to net investment income; excess carries forward', 'p550', 'Generally, your deduction for investment interest expense is limited to your net investment income.'],
  ],
  questions: [
    { prompt: 'What percentage of AGI is the 2025 medical expense floor?', answers: ['7.5%', '10%', '2%', '30%'], correct: 0, why: 'Only the eligible medical costs above 7.5% of AGI are deductible on Schedule A.', hint: 'It is less than one tenth of AGI.', cite: 'schA', type: 'recall', difficulty: 1 },
    { prompt: 'Which taxes may a taxpayer choose between for the SALT deduction?', answers: ['Income taxes or general sales taxes', 'Federal income taxes or payroll taxes', 'Foreign taxes or federal excise taxes', 'Property taxes or federal income taxes'], correct: 0, why: 'A taxpayer may elect state and local general sales taxes instead of state and local income taxes.', hint: 'The choice is between two state or local tax measures.', cite: 'schA', type: 'recall', difficulty: 1 },
    { prompt: 'What is the general 2025 SALT cap before the modified AGI reduction?', answers: ['$40,000', '$10,000', '$20,000', '$750,000'], correct: 0, why: 'The 2025 general limit begins at $40,000 before the income-based reduction.', hint: 'The separate MFS maximum is half this amount.', cite: 'schA', type: 'recall', difficulty: 1 },
    { prompt: 'All of these can be included as a medical expense except:', answers: ['Prescribed medicine', 'A qualifying medical examination', 'An eligible medical insurance premium', 'An ordinary personal toiletry'], correct: 3, why: 'Ordinary personal items are not medical care merely because a taxpayer purchases them.', hint: 'Look for a routine personal item.', cite: 'schA', type: 'except', difficulty: 2 },
    { prompt: 'All of these uses can satisfy the home acquisition debt use test except:', answers: ['Buying the secured home', 'Building the secured home', 'Substantially improving the secured home', 'Paying a personal credit card balance'], correct: 3, why: 'Personal credit card payoff does not buy, build, or substantially improve the home securing the debt.', hint: 'The funds must be used on the collateral home.', cite: 'schA', type: 'except', difficulty: 2 },
    { prompt: 'A taxpayer has $100,000 AGI, $14,000 eligible medical costs, and $2,000 reimbursement. What is the itemized medical amount?', answers: ['$4,500', '$12,000', '$7,500', '$6,500'], correct: 0, why: 'Net costs are $12,000 and the 7.5% AGI floor is $7,500, leaving $4,500.', hint: 'Subtract the reimbursement, then subtract the AGI floor.', cite: 'schA', type: 'calculation', difficulty: 2 },
    { prompt: 'A joint filer has $550,000 MAGI and $32,000 eligible SALT. What is the SALT deduction under the stated facts?', answers: ['$25,000', '$32,000', '$40,000', '$10,000'], correct: 0, why: 'Thirty percent of $50,000 excess MAGI is $15,000; the limit is $25,000, below taxes paid.', hint: 'Reduce the $40,000 cap by 30% of MAGI above $500,000.', cite: 'schA', type: 'calculation', difficulty: 2 },
    { prompt: 'A married filing separately taxpayer has $270,000 MAGI and $24,000 eligible SALT. What deduction follows the worksheet?', answers: ['$17,000', '$24,000', '$20,000', '$14,000'], correct: 0, why: 'The limit is $40,000 less 30% of $20,000, then divided by two: $17,000.', hint: 'Apply the $250,000 threshold and halve the resulting limit.', cite: 'schA', type: 'calculation', difficulty: 3 },
    { prompt: 'A homeowner borrows against the home and uses all proceeds to add a room to that same home. Which statement is correct?', answers: ['The use can meet the substantial improvement test, subject to other limits', 'The interest is always nondeductible because the loan is home equity debt', 'The loan automatically qualifies regardless of use', 'Only the lender’s Form 1098 determines deductibility'], correct: 0, why: 'A substantial improvement to the secured home can qualify, but debt limits and other rules still apply.', hint: 'The use is on the home securing the loan.', cite: 'schA', type: 'scenario', difficulty: 2 },
    { prompt: 'A taxpayer’s investment interest exceeds net investment income for 2025. What generally happens to the excess?', answers: ['It carries forward to the next tax year', 'It becomes a medical expense', 'It is always lost', 'It reduces wage income without limit'], correct: 0, why: 'Publication 550 allows disallowed investment interest to carry over to the next tax year.', hint: 'It retains its character for a later year.', cite: 'p550', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    schA: ['Schedule A Instructions · 2025', 'https://www.irs.gov/pub/irs-prior/i1040sca--2025.pdf'],
    p936: ['Publication 936 · Home Mortgage Interest Deduction (2025)', 'https://www.irs.gov/pub/irs-prior/p936--2025.pdf'],
    p550: ['Publication 550 · Investment Income and Expenses (2025)', 'https://www.irs.gov/pub/irs-prior/p550--2025.pdf'],
  },
}
