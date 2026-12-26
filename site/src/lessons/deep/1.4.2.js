export default {
  terms: [
    ['Alternative Minimum Tax (AMT)', 'A parallel tax calculation that can create additional tax when tentative minimum tax exceeds the regular tax measure.'],
    ['Alternative Minimum Taxable Income (AMTI)', 'Regular taxable income recomputed with specified adjustments and preferences under Form 6251.'],
    ['AMT Exemption', 'An amount subtracted from AMTI before applying AMT rates, subject to a high-income phaseout.'],
    ['Incentive Stock Option (ISO) Adjustment', 'The exercise spread on qualifying incentive stock option shares that can increase AMTI when shares are held after year end.'],
    ['Minimum Tax Credit', 'A credit that may recover certain prior-year AMT paid on deferral items, subject to Form 8801 rules.'],
  ],
  sections: [
    [
      1,
      'Build Alternative Minimum Taxable Income',
      'Form 6251 starts from regular taxable income and adds back or adjusts specified items to produce AMTI. Common adjustments include the standard deduction, state and local taxes deducted on Schedule A, specified private activity bond interest, depreciation differences, and incentive stock option exercise spread. Do not add back both the standard deduction and itemized deductions. Follow each Form 6251 line and classify the adjustment before entering it.',
      'An AMT adjustment can differ from the regular tax amount because the two systems recognize income, deductions, or basis differently. For an incentive stock option, the exercise-date fair market value over exercise price generally increases AMTI when the shares remain held past year end. Track AMT basis separately. A disqualifying disposition in the same year can change or remove the adjustment, so retain grant, exercise, and sale records.',
      'AMT can also create basis and timing differences that persist after the year of the adjustment. Depreciation, certain losses, and incentive stock option items may require parallel records for regular tax and AMT. A later sale can produce different gain under each system. Preserve the AMT basis schedule, prior Forms 6251 and 8801, and supporting statements so later returns can use the correct carryover or credit.',
    ],
    [
      2,
      'Subtract the Exemption and Calculate Tentative Minimum Tax',
      'For 2025 the AMT exemption is $88,100 for single or head of household, $137,000 for joint filers or qualifying surviving spouses, and $68,500 for married filing separately. The exemption phases out by 25% of AMTI above $626,350, or $1,252,700 for joint filers and qualifying surviving spouses. At sufficiently high AMTI the exemption reaches zero. Use the filing-status worksheet rather than multiplying all AMTI by the phaseout rate.',
      'Subtract the allowable exemption from AMTI to find taxable excess. For 2025, the 26% rate applies to the first $239,100 of taxable excess, or $119,550 for married filing separately. The 28% rate applies above that amount. Preferential income can require a separate AMT capital gain worksheet, and AMT foreign tax credit rules can further affect tentative minimum tax. Keep ordinary and preferential income separate through the calculation.',
      'A large AMT adjustment does not equal the additional tax. The adjustment changes AMTI; the exemption and rates determine tentative minimum tax. Then compare that tax amount with the regular tax measure required by Form 6251. If tentative minimum tax does not exceed the regular amount, no AMT is due. If it does exceed it, the difference is additional AMT, subject to the form’s credits and special rules.',
    ],
    [
      3,
      'Compare Systems and Track Future Credit',
      'Form 6251 calculates tentative minimum tax after AMTI adjustments, exemption, rate computation, and applicable credits. Compare it with regular tax as directed on the form. A taxpayer with AMTI above the exemption can still owe no AMT if tentative minimum tax does not exceed the regular tax measure. Do not assume an AMT filing means additional tax without finishing both calculations.',
      'Some AMT is caused by timing differences that may reverse in a later year. A taxpayer who paid AMT because of eligible deferral items may have a minimum tax credit carryforward. Form 8801 determines whether any credit is allowed against regular tax in a later year. Preference items that do not reverse may not produce the same credit. Reconcile current AMT with prior-year credit records before completing the return.',
      'Document the regular and AMT values for each adjusted item. For an ISO exercise, retain the number of shares, exercise price, fair market value on exercise, sale date, and both basis amounts. For deductions, preserve the regular tax return and AMT calculation. This record lets a preparer explain why the calculations differ and supports later adjustments, disposition reporting, and any minimum tax credit claim.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Calculate an ISO Exercise Adjustment',
        kind: 'The Basic Case',
        setup: 'An employee exercises 400 vested incentive stock options at $15 per share when fair market value is $42. The employee holds all shares past December 31, 2025, and no disqualifying disposition occurs during the year.',
        steps: [
          ['Find the per-share spread', 'Subtract exercise price from fair market value.', '$42 − $15 = $27'],
          ['Multiply by the shares', 'Use the number exercised and held past year end.', '$27 × 400 = $10,800'],
          ['Record the AMT adjustment', 'Include the spread in the AMT calculation.', '$10,800 increase to AMTI'],
        ],
        answer: 'The usual ISO adjustment is $10,800. Track AMT basis separately for a later sale.',
      },
    ],
    [
      3,
      {
        title: 'Apply the 2025 AMT Exemption Phaseout',
        kind: 'Exam Twist',
        setup: 'A single filer has $666,350 AMTI before the exemption. Use the 2025 $88,100 exemption and $626,350 phaseout threshold. Ignore other adjustments and credits.',
        steps: [
          ['Measure AMTI above the threshold', 'Subtract the phaseout starting amount.', '$666,350 − $626,350 = $40,000'],
          ['Calculate exemption reduction', 'The exemption falls by 25% of excess AMTI.', '$40,000 × 25% = $10,000'],
          ['Find the allowed exemption', 'Subtract the reduction from the base exemption.', '$88,100 − $10,000 = $78,100'],
          ['Calculate taxable excess', 'Subtract the allowed exemption from AMTI.', '$666,350 − $78,100 = $588,250'],
        ],
        answer: 'The allowed exemption is $78,100 and AMT taxable excess is $588,250 before the rate and regular-tax comparison.',
      },
    ],
  ],
  rules: [
    ['2025 single AMT exemption', '$88,100', 'i6251', 'The exemption amount on Form 6251, line 5, has increased to $88,100'],
    ['2025 joint AMT exemption', '$137,000', 'i6251', '$137,000 if married filing jointly or qualifying surviving spouse'],
    ['Single exemption phaseout threshold', '$626,350', 'i6251', 'the amount used to determine the phaseout of your exemption has increased to $626,350'],
    ['2025 AMT first rate', '26% on first $239,100 of taxable excess', 'i6251', 'the 26% tax rate applies to the first $239,100 ($119,550 if married filing separately) of taxable excess'],
    ['ISO adjustment', 'Exercise-date spread can increase AMTI for shares held past year end', 'f6251', 'Exercise of incentive stock options (excess of AMT income over regular tax income)'],
    ['Exemption phaseout rate', '25% of AMTI over the filing-status threshold', 'i6251', 'Multiply line 4 by 25% (0.25)'],
  ],
  questions: [
    { prompt: 'Which form generally calculates individual AMT?', answers: ['Form 6251', 'Form 8801', 'Form 6252', 'Form 1041'], correct: 0, why: 'Form 6251 calculates alternative minimum tax for individuals.', hint: 'It is the AMT computation form.', cite: 'f6251', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 AMT exemption for a single filer before phaseout?', answers: ['$88,100', '$137,000', '$68,500', '$626,350'], correct: 0, why: 'The 2025 single exemption is $88,100 before the phaseout calculation.', hint: 'It is lower than the joint amount.', cite: 'i6251', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 AMT rate on the first taxable excess for a non-MFS filer?', answers: ['26%', '28%', '25%', '20%'], correct: 0, why: 'The 2025 AMT rate is 26% on the first $239,100 of taxable excess for non-MFS taxpayers.', hint: 'It is the lower of the two AMT rates.', cite: 'i6251', type: 'recall', difficulty: 1 },
    { prompt: 'All of these can be AMT adjustments except:', answers: ['An ordinary personal grocery expense', 'State and local taxes deducted on Schedule A', 'Specified private activity bond interest', 'An incentive stock option exercise spread'], correct: 0, why: 'Ordinary personal grocery expenses are not a Form 6251 adjustment.', hint: 'Look for an item that is not a tax deduction or preference.', cite: 'f6251', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about AMT are correct except:', answers: ['An AMT adjustment equals the additional AMT owed', 'A later sale can use different AMT basis', 'The exemption can phase out', 'Tentative minimum tax must be compared with regular tax'], correct: 0, why: 'An adjustment changes AMTI; it is not itself the additional tax due.', hint: 'Continue through exemption, rate, and comparison.', cite: 'i6251', type: 'except', difficulty: 2 },
    { prompt: 'A single filer has $666,350 AMTI. The exemption is $88,100 and the threshold is $626,350. What exemption remains after the phaseout?', answers: ['$78,100', '$88,100', '$10,000', '$68,100'], correct: 0, why: 'Excess AMTI is $40,000; 25% reduces exemption by $10,000, leaving $78,100.', hint: 'Reduce the exemption by one quarter of threshold excess.', cite: 'i6251', type: 'calculation', difficulty: 3 },
    { prompt: 'An employee exercises 400 ISOs at $15 when fair market value is $42 and holds past year end. What is the usual AMT adjustment?', answers: ['$10,800', '$16,800', '$6,000', '$0'], correct: 0, why: 'The $27 per-share spread multiplied by 400 shares is $10,800.', hint: 'Compute spread per share first.', cite: 'f6251', type: 'calculation', difficulty: 2 },
    { prompt: 'AMTI after exemptions and adjustments produces $36,500 tentative minimum tax. The regular tax measure is $32,000. What is the additional AMT before other form adjustments?', answers: ['$4,500', '$36,500', '$32,000', '$0'], correct: 0, why: '$36,500 tentative minimum tax − $32,000 regular tax = $4,500.', hint: 'Compare the two completed calculations.', cite: 'f6251', type: 'calculation', difficulty: 2 },
    { prompt: 'A taxpayer’s AMTI exceeds the exemption, but tentative minimum tax is less than regular tax. What is the result?', answers: ['No additional AMT', 'AMT equals the AMTI adjustment', 'The exemption is automatically zero', 'The taxpayer must claim Form 8801'], correct: 0, why: 'AMT is due only when tentative minimum tax exceeds the regular tax measure.', hint: 'Finish the comparison step.', cite: 'f6251', type: 'scenario', difficulty: 2 },
    { prompt: 'A taxpayer paid AMT in a prior year because of a timing difference. Which form may determine a later minimum tax credit?', answers: ['Form 8801', 'Form 6252', 'Form 8814', 'Form 8863'], correct: 0, why: 'Form 8801 determines whether a prior-year minimum tax credit is available.', hint: 'It tracks credit from prior AMT.', cite: 'i6251', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    i6251: ['Instructions for Form 6251 · Alternative Minimum Tax—Individuals (2025)', 'https://www.irs.gov/pub/irs-prior/i6251--2025.pdf'],
    f6251: ['Form 6251 · Alternative Minimum Tax—Individuals (2025)', 'https://www.irs.gov/pub/irs-prior/f6251--2025.pdf'],
    f8801: ['Form 8801 · Credit for Prior Year Minimum Tax (2025)', 'https://www.irs.gov/pub/irs-prior/f8801--2025.pdf'],
  },
}
