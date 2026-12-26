export default {
  terms: [
    ['Household Employee', 'A domestic worker whose work and methods the household has the right to control.'],
    ['Household Employment Taxes', 'Social Security, Medicare, and federal unemployment taxes that may apply to household employee wages.'],
    ['Section 1245 Recapture', 'Ordinary income recapture of gain on depreciable personal property, limited by gain and depreciation allowed or allowable.'],
    ['Unrecaptured Section 1250 Gain', 'A category of gain from depreciated real property that may be taxed at a maximum 25% rate.'],
    ['Recapture', 'A rule that restores some prior tax benefit when a later event or disposition changes the tax treatment.'],
  ],
  sections: [
    [
      1,
      'Classify the Household Worker',
      'A household worker is generally an employee when the household controls what work is done and how it is performed. A worker who operates an independent business and controls the methods may instead be self-employed. Determine who employs a worker supplied through an agency by reviewing the actual relationship. Classification affects wage reporting, withholding, and employment taxes, so the worker’s job title or payment method alone is not decisive.',
      'For 2025, paying one covered employee $2,800 or more of cash wages generally makes all that employee’s cash wages subject to Social Security and Medicare, up to the applicable wage base. Wages to a spouse, child under 21, parent, or a worker under 18 may be excluded under special rules. For a worker under 18, household work must not be the worker’s principal occupation for the general exception to apply.',
      'Federal income tax withholding from household wages generally requires an agreement with the employee. If Social Security and Medicare apply, employee and employer shares are each 7.65% under the usual rate. Prepare Form W-2 when required and generally report household employment taxes on Schedule H. Keep the worker’s identifying information, wage totals, dates, and any withholding agreement. Household wages can also affect additional Medicare tax withholding.',
    ],
    [
      2,
      'Keep Annual and Quarterly Wage Tests Separate',
      'The Social Security and Medicare test is measured by cash wages paid to each covered worker during the year. Federal unemployment tax uses a separate household total by calendar quarter. For 2025, paying $1,000 or more in any quarter of 2024 or 2025 generally triggers FUTA for 2025. The quarterly test can be met even when no individual worker reaches the $2,800 annual Social Security and Medicare threshold.',
      'FUTA generally applies to the first $7,000 of cash wages paid to each covered employee. State unemployment tax credits can affect the effective federal rate. Excluded workers and wages do not necessarily count in the same way for both Social Security and FUTA. Maintain a quarterly total across covered household employees and an annual total for each worker. Do not use the same threshold or counting unit for both taxes.',
      'A household that pays one covered housekeeper $800 each quarter pays $3,200 annually to that person, reaching the Social Security and Medicare threshold. If no quarter reaches $1,000, the federal unemployment test is not met. By contrast, two workers paid $600 each in one quarter can produce $1,200 of quarterly wages and trigger FUTA even though neither worker reaches $2,800 for the year.',
    ],
    [
      3,
      'Revisit Credits and Recapture on Later Events',
      'A tuition refund or tax-free assistance received after claiming an education credit can require the taxpayer to refigure the earlier credit and report additional tax in the refund year. Use the adjusted qualified expenses and the education credit recapture rules; the refund itself is not automatically the amount of additional tax. Marketplace advance payments are reconciled on Form 8962 using annual eligibility and repayment limitation rules.',
      'When depreciable property is sold at a gain, Section 1245 recapture generally treats as ordinary income the lesser of gain or depreciation allowed or allowable. First calculate adjusted basis and total gain, then compare gain with depreciation. For depreciated real property, unrecaptured Section 1250 gain can be subject to a maximum 25% rate. Keep land and building basis separate and retain depreciation schedules for all prior years.',
      'Identify the earlier tax benefit and the later event before calculating recapture. A refund after an education credit, a later Marketplace reconciliation, and a sale of depreciated equipment use different forms and bases. Preserve original credit and depreciation workpapers, receipts, refund notices, Marketplace statements, and sale documents. Apply the correct recapture rules instead of treating every later payment or sale proceeds amount as a direct tax repayment.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Test Household Taxes by Worker and Quarter',
        kind: 'The Basic Case',
        setup: 'A family pays two unrelated covered household workers $600 each during the same 2025 quarter. Neither worker receives other wages during the year. Both amounts are cash wages.',
        steps: [
          ['Test Social Security and Medicare', 'Compare each worker separately with $2,800.', '$600 each: neither reaches the threshold'],
          ['Test FUTA', 'Combine covered household wages in the quarter.', '$600 + $600 = $1,200'],
          ['Apply the quarterly threshold', 'The $1,000 quarter test is met.', 'FUTA applies'],
        ],
        answer: 'The quarter triggers FUTA, but neither worker reaches the annual Social Security and Medicare threshold under the stated facts.',
      },
    ],
    [
      3,
      {
        title: 'Limit Section 1245 Recapture to Gain',
        kind: 'Exam Twist',
        setup: 'Business equipment cost $25,000, has $14,000 depreciation allowed or allowable, and sells for $19,000. Assume no selling costs.',
        steps: [
          ['Calculate adjusted basis', 'Subtract depreciation from original cost.', '$25,000 − $14,000 = $11,000'],
          ['Calculate gain', 'Subtract adjusted basis from sale price.', '$19,000 − $11,000 = $8,000'],
          ['Compare gain and depreciation', 'Ordinary recapture is the smaller amount.', 'Lesser of $8,000 or $14,000 = $8,000'],
        ],
        answer: 'The entire $8,000 gain is ordinary Section 1245 recapture because gain is less than depreciation.',
      },
    ],
  ],
  rules: [
    ['2025 household FICA threshold', '$2,800 cash wages to one covered employee', 'p926', 'Pay cash wages of $2,800 or more in 2025 to any one household employee.'],
    ['2025 household FUTA trigger', '$1,000 total wages in any quarter of 2024 or 2025', 'p926', 'Pay total cash wages of $1,000 or more in any calendar quarter of 2024 or 2025 to household employees.'],
    ['Household employee tax shares', '7.65% employee share and 7.65% employer share', 'p926', 'Your employee’s share is 7.65%. Your share is 7.65%.'],
    ['Under-18 household worker exception', 'Generally excludes wages when household work is not the worker’s principal occupation', 'p926', 'unless performing household work was the employee’s principal occupation.'],
    ['Section 1245 recapture', 'Lesser of gain or depreciation allowed or allowable', 'p544', 'The gain treated as ordinary income is the lesser of the following amounts.'],
    ['Unrecaptured section 1250 maximum rate', '25%', 'p544', 'Unrecaptured section 1250 gain is taxed at a maximum rate of 25%.'],
  ],
  questions: [
    { prompt: 'What is the 2025 cash wage threshold for Social Security and Medicare taxes on one household employee?', answers: ['$2,800', '$1,000', '$7,000', '$3,200'], correct: 0, why: 'Paying one covered employee at least $2,800 of cash wages in 2025 generally triggers household Social Security and Medicare taxes.', hint: 'This annual threshold is per worker.', cite: 'p926', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 quarterly FUTA trigger for household wages?', answers: ['$1,000', '$2,800', '$7,000', '$600'], correct: 0, why: 'Total household cash wages of at least $1,000 in any quarter of 2024 or 2025 generally trigger the 2025 FUTA test.', hint: 'This is a quarterly household total.', cite: 'p926', type: 'recall', difficulty: 1 },
    { prompt: 'What is each usual employee and employer share of household Social Security and Medicare taxes?', answers: ['7.65%', '15.3%', '12.4%', '2.9%'], correct: 0, why: 'The usual combined tax is 15.3%, split into 7.65% employee and employer shares.', hint: 'The rate is split equally.', cite: 'p926', type: 'recall', difficulty: 1 },
    { prompt: 'All of these household worker facts generally avoid household Social Security and Medicare taxes except:', answers: ['An adult unrelated household worker paid $2,800 cash', 'A household worker under 18 whose principal occupation is school', 'A worker who is the household employer’s child under 21', 'A household worker paid less than $2,800 cash for 2025'], correct: 0, why: 'An adult unrelated worker paid $2,800 reaches the annual threshold; the other facts describe general exclusions or below-threshold wages.', hint: 'Check the age, relationship, and wage amount.', cite: 'p926', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about household payroll are correct except:', answers: ['The FUTA test is based on each worker’s annual wages only', 'FUTA uses total wages in any calendar quarter', 'The Social Security and Medicare test is annual per worker', 'Different wage tests can both apply'], correct: 0, why: 'FUTA is based on covered household total wages in a calendar quarter, not only each worker’s annual wages.', hint: 'Use the correct time period for unemployment tax.', cite: 'p926', type: 'except', difficulty: 2 },
    { prompt: 'Two covered household workers each earn $600 in one quarter. What tax threshold is met?', answers: ['FUTA only', 'Social Security and Medicare only', 'Neither tax', 'Both tests'], correct: 0, why: 'Quarterly wages total $1,200 and trigger FUTA, while neither worker reaches the $2,800 annual threshold.', hint: 'Combine wages for FUTA, but test each worker annually for FICA.', cite: 'p926', type: 'calculation', difficulty: 2 },
    { prompt: 'Equipment cost $25,000, has $14,000 depreciation, and sells for $19,000. What is Section 1245 ordinary recapture?', answers: ['$8,000', '$14,000', '$6,000', '$19,000'], correct: 0, why: 'Adjusted basis is $11,000, producing $8,000 gain; the lesser of gain or depreciation is $8,000.', hint: 'Calculate gain before comparing it with depreciation.', cite: 'p544', type: 'calculation', difficulty: 2 },
    { prompt: 'A landlord has unrecaptured Section 1250 gain from a depreciated rental building. What is its maximum tax rate?', answers: ['25%', '20%', '15%', '37%'], correct: 0, why: 'Unrecaptured Section 1250 gain is subject to a maximum 25% rate.', hint: 'It is a special gain category.', cite: 'p544', type: 'calculation', difficulty: 1 },
    { prompt: 'A 16-year-old student babysits in a household for $3,200 cash during 2025. Household work is not the student’s principal occupation. What is the general FICA result?', answers: ['No FICA tax', 'Tax applies to all $3,200', 'Tax applies only above $2,800', 'FUTA automatically applies'], correct: 0, why: 'Wages to an employee under 18 are generally excluded when household work is not the principal occupation.', hint: 'The worker age exception applies.', cite: 'p926', type: 'scenario', difficulty: 2 },
    { prompt: 'A family paid $800 per quarter to one covered housekeeper and no other household wages in 2024 or 2025. Which result is correct?', answers: ['FICA applies, but FUTA does not', 'FUTA applies, but FICA does not', 'Both taxes apply', 'Neither test is met'], correct: 0, why: 'Annual wages are $3,200, exceeding $2,800, but no quarter reaches $1,000.', hint: 'Compare the annual worker test with the quarterly total.', cite: 'p926', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    p926: ['Publication 926 · Household Employer’s Tax Guide (2025)', 'https://www.irs.gov/pub/irs-prior/p926--2025.pdf'],
    p544: ['Publication 544 · Sales and Other Dispositions of Assets (2025)', 'https://www.irs.gov/pub/irs-prior/p544--2025.pdf'],
    p970: ['Publication 970 · Tax Benefits for Education (2025)', 'https://www.irs.gov/pub/irs-prior/p970--2025.pdf'],
    i8962: ['Instructions for Form 8962 · Premium Tax Credit (2025)', 'https://www.irs.gov/pub/irs-prior/i8962--2025.pdf'],
  },
}
