export default {
  terms: [
    ['Additional Medicare Tax', 'A 0.9% tax on covered Medicare wages, railroad compensation, and self-employment income above a filing-status threshold.'],
    ['Net Investment Income Tax (NIIT)', 'A 3.8% tax on the lesser of net investment income or MAGI above the applicable threshold.'],
    ['Net Investment Income', 'Specified investment income and passive business income, reduced by properly allocable deductions.'],
    ['Medicare Wages', 'Wages and tips subject to Medicare tax, generally reported in Form W-2 box 5.'],
    ['Modified Adjusted Gross Income (MAGI)', 'AGI with specified additions, including certain foreign income adjustments, used for NIIT threshold comparisons.'],
  ],
  sections: [
    [
      1,
      'Calculate Additional Medicare Tax',
      'Additional Medicare Tax is 0.9% on covered Medicare wages, railroad compensation, and self-employment income above a filing-status threshold. For 2025 the thresholds are $250,000 for joint filers, $125,000 for married filing separately, and $200,000 for single, head of household, and qualifying surviving spouse. The thresholds are not indexed for inflation. Combine the relevant household amounts on Form 8959 rather than testing each employer separately.',
      'Employers begin withholding Additional Medicare Tax when wages paid by that employer exceed $200,000, regardless of filing status or wages from another job. Withholding is not the final liability calculation. A married couple may owe the tax even if neither employer withheld it, and an individual may have excess withholding if the combined filing-status threshold is higher. Reconcile employer withholding with the tax calculated on Form 8959.',
      'When wages and self-employment income are both present, wages reduce the threshold available for Additional Medicare Tax on self-employment income, but not below zero. Regular Medicare tax and Additional Medicare Tax are separate components. Railroad compensation has its own reporting path. Use Form 8959 to combine covered categories and carry the tax or withholding to the proper Form 1040 line.',
    ],
    [
      2,
      'Determine Net Investment Income',
      'Net investment income generally includes taxable interest, dividends, rents, royalties, nonqualified annuities, net gains from property, and income from passive activities or trading businesses. Properly allocable deductions reduce the amount. Wages, active business earnings, tax-exempt interest, and qualified retirement plan distributions generally are not net investment income. A taxable IRA distribution can still increase MAGI even though it does not enter net investment income.',
      'Some gain is excluded from net investment income when it is excluded from gross income for regular tax, including eligible home-sale gain. A business item may be excluded if it is earned in an active nonpassive trade or business, but passive business income may be included. Classify the income under the NIIT rules rather than using a brokerage summary or the regular capital gain label alone.',
      'Form 8960 starts with investment income categories and then subtracts allocable deductions and adjustments. Keep records for investment basis, passive activity classification, annuities, rents, and deductions connected with producing income. A deduction allowed for regular tax is not automatically deductible against net investment income. Use the Form 8960 allocation rules and preserve calculations when a deduction is shared across income categories.',
    ],
    [
      3,
      'Apply the NIIT Lesser-of Rule',
      'The NIIT is 3.8% of the smaller of net investment income or positive MAGI above the threshold. For individuals in 2025, thresholds are $250,000 for joint filers and qualifying surviving spouses, $125,000 for married filing separately, and $200,000 for single or head of household. The NIIT threshold is separate from the Additional Medicare Tax threshold even when amounts happen to match for a particular status.',
      'For a single filer with $180,000 wages, $45,000 dividends, and $225,000 MAGI, the threshold excess is $25,000. The smaller amount is $25,000 rather than $45,000, so NIIT is $950. A taxpayer with $225,000 wages and $10,000 dividends has a $25,000 MAGI excess but only $10,000 investment income, producing $380 of NIIT. Compute both candidate bases.',
      'A couple can owe Additional Medicare Tax, NIIT, both, or neither. Additional Medicare Tax applies to covered earnings; NIIT applies to net investment income constrained by MAGI excess. An employer’s $200,000 withholding trigger does not replace the joint $250,000 liability threshold. Reconcile the forms separately, then report each amount on the correct return line. Do not combine the taxes into one surtax calculation.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Calculate Additional Medicare Tax for Joint Filers',
        kind: 'The Basic Case',
        setup: 'Joint filers have Medicare wages of $155,000 and $125,000 from two employers, plus $18,000 net self-employment earnings. Assume no railroad compensation or other adjustments.',
        steps: [
          ['Combine covered income', 'Add wages and self-employment income.', '$155,000 + $125,000 + $18,000 = $298,000'],
          ['Subtract the joint threshold', 'The threshold is $250,000.', '$298,000 − $250,000 = $48,000'],
          ['Apply 0.9%', 'Multiply excess covered income by the rate.', '$48,000 × 0.9% = $432'],
        ],
        answer: 'The Additional Medicare Tax is $432 before withholding reconciliation. Employer withholding may not match the joint liability.',
      },
    ],
    [
      3,
      {
        title: 'Use the Smaller NIIT Base',
        kind: 'Exam Twist',
        setup: 'A single filer has $190,000 wages, $32,000 net investment income, and $222,000 MAGI in 2025. Assume no special foreign income adjustment.',
        steps: [
          ['Find MAGI excess', 'Subtract the $200,000 threshold.', '$222,000 − $200,000 = $22,000'],
          ['Compare candidate bases', 'Use the smaller of $32,000 NII and $22,000 excess.', '$22,000'],
          ['Apply the NIIT rate', 'Multiply the smaller amount by 3.8%.', '$22,000 × 3.8% = $836'],
        ],
        answer: 'NIIT is $836. Applying 3.8% to all $32,000 of investment income would overstate the tax.',
      },
    ],
  ],
  rules: [
    ['Additional Medicare rate', '0.9% on covered income over the threshold', 'i8959', 'A 0.9% Additional Medicare Tax applies to your Medicare wages, Railroad Retirement Tax Act (RRTA) compensation, and self-employment income above a threshold amount.'],
    ['Additional Medicare thresholds', '$250,000 joint; $125,000 MFS; $200,000 other listed statuses', 'i8959', 'Married filing jointly $250,000; Married filing separately $125,000; Single, Head of household, or Qualifying surviving spouse $200,000.'],
    ['Employer withholding trigger', '$200,000 wages paid by one employer', 'i8959', 'Your employer must withhold Additional Medicare Tax on wages it pays to you in excess of $200,000 for the calendar year.'],
    ['NIIT rate and base', '3.8% of the smaller of NII or MAGI excess', 'i8960', 'pay 3.8% of the smaller of (a) or (b)'],
    ['NIIT joint threshold', '$250,000 for joint filers and qualifying surviving spouses', 'i8960', 'Married filing jointly or Qualifying surviving spouse is $250,000.'],
    ['NIIT nonjoint threshold', '$200,000 single/HOH; $125,000 MFS', 'i8960', 'Married filing separately is $125,000. Single or Head of household is $200,000.'],
  ],
  questions: [
    { prompt: 'What is the Additional Medicare Tax rate?', answers: ['0.9%', '3.8%', '2.9%', '12.4%'], correct: 0, why: 'Additional Medicare Tax is 0.9% on covered earnings above the threshold.', hint: 'It is below one percent.', cite: 'i8959', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 joint threshold for Additional Medicare Tax?', answers: ['$250,000', '$200,000', '$125,000', '$300,000'], correct: 0, why: 'The joint threshold for Additional Medicare Tax is $250,000.', hint: 'It is higher than the single threshold.', cite: 'i8959', type: 'recall', difficulty: 1 },
    { prompt: 'What rate applies to the Net Investment Income Tax?', answers: ['3.8%', '0.9%', '2.9%', '15%'], correct: 0, why: 'NIIT is calculated at 3.8% of the applicable lesser amount.', hint: 'It is the larger of the two surtax rates in this lesson.', cite: 'i8960', type: 'recall', difficulty: 1 },
    { prompt: 'All of these generally are net investment income except:', answers: ['Wages', 'Taxable interest', 'Dividends', 'Passive rental income'], correct: 0, why: 'Wages are not net investment income, though they may increase MAGI.', hint: 'Separate labor earnings from investment income.', cite: 'i8960', type: 'except', difficulty: 2 },
    { prompt: 'All of these Additional Medicare statements are correct except:', answers: ['Withholding begins after the employer’s wage trigger', 'An employer uses its own $200,000 wage trigger', 'The joint liability threshold is $250,000', 'Self-employment income can be subject to the tax'], correct: 0, why: 'An employer withholds after wages it pays exceed $200,000, regardless of filing status or other employers.', hint: 'Employer withholding and return liability use different tests.', cite: 'i8959', type: 'except', difficulty: 2 },
    { prompt: 'A joint couple has $280,000 combined covered wages and self-employment income. What is Additional Medicare Tax before withholding?', answers: ['$270', '$432', '$0', '$2,520'], correct: 0, why: 'Excess income is $30,000; $30,000 × 0.9% = $270.', hint: 'Subtract $250,000 before multiplying.', cite: 'i8959', type: 'calculation', difficulty: 2 },
    { prompt: 'A single filer has $190,000 wages, $32,000 NII, and $222,000 MAGI. What is NIIT?', answers: ['$836', '$1,216', '$198', '$0'], correct: 0, why: 'The $22,000 MAGI excess is smaller than $32,000 NII; 3.8% of $22,000 is $836.', hint: 'Compare NII with MAGI excess.', cite: 'i8960', type: 'calculation', difficulty: 2 },
    { prompt: 'A single filer has $225,000 wages and $10,000 NII, with MAGI of $235,000. What is NIIT?', answers: ['$380', '$950', '$225', '$0'], correct: 0, why: 'The smaller amount is $10,000 NII; 3.8% is $380.', hint: 'The MAGI excess is $35,000, so NII controls.', cite: 'i8960', type: 'calculation', difficulty: 2 },
    { prompt: 'A joint couple earns $150,000 each from different employers. What Additional Medicare Tax liability applies before withholding?', answers: ['$450', '$0', '$900', '$2,700'], correct: 0, why: 'Combined wages exceed $250,000 by $50,000; 0.9% of $50,000 is $450.', hint: 'Add wages across both spouses before testing the joint limit.', cite: 'i8959', type: 'scenario', difficulty: 2 },
    { prompt: 'A taxpayer receives a taxable traditional IRA distribution but has no change in investment holdings. What may happen?', answers: ['MAGI may rise even though the distribution is not NII', 'NII must rise by the distribution', 'Both NIIT and Additional Medicare automatically apply', 'The distribution is tax-exempt for NIIT'], correct: 0, why: 'A taxable retirement distribution may increase MAGI without being net investment income.', hint: 'The two NIIT bases are separate.', cite: 'i8960', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    i8959: ['Instructions for Form 8959 · Additional Medicare Tax (2025)', 'https://www.irs.gov/pub/irs-prior/i8959--2025.pdf'],
    i8960: ['Instructions for Form 8960 · Net Investment Income Tax (2025)', 'https://www.irs.gov/pub/irs-prior/i8960--2025.pdf'],
  },
}
