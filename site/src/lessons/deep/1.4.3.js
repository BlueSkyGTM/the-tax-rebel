export default {
  terms: [
    ['Net Earnings From Self-Employment', 'The amount derived from business earnings under Schedule SE rules, commonly 92.35% of net profit under the regular method.'],
    ['Social Security Wage Base', 'The annual per-worker ceiling for the Social Security portion of payroll and self-employment taxes.'],
    ['Self-Employment Tax', 'Social Security and Medicare tax generally imposed on net earnings from a trade or business.'],
    ['Deductible Half of SE Tax', 'The adjustment to income for one-half of regular self-employment tax, subject to the applicable calculation.'],
    ['Church Employee Income', 'Compensation from a church or qualified church-controlled organization that may trigger special self-employment tax treatment.'],
  ],
  sections: [
    [
      1,
      'Identify Earnings Subject to SE Tax',
      'Sole proprietor profit and qualifying general partner business income can be subject to self-employment tax. A general partner’s distributive share and service-related payments require their own classification. An S corporation’s distributions generally are not self-employment earnings, but a shareholder employee must receive reasonable wages for services. Ordinary investment income and most rental real estate income generally remain outside Schedule SE unless another rule applies.',
      'Combine covered self-employment activities before applying the regular method. Schedule SE generally converts net profit to net earnings by multiplying by 92.35%. Net earnings of $400 or more ordinarily trigger self-employment tax, though church employee income and optional methods have distinct rules. Do not test Schedule C profit directly against $400: $420 profit becomes $387.87 under the regular conversion, below the ordinary trigger.',
      'Compute each spouse’s Schedule SE separately. Wages and self-employment earnings may share one Social Security wage base for the same worker, but one spouse’s wages do not use the other spouse’s base. Retain W-2 wage and tip records, business income and expense records, and prior optional-method calculations. Determine whether any income is a wage, partnership item, self-employment amount, or excluded investment or rental income before calculating tax.',
    ],
    [
      2,
      'Calculate Social Security and Medicare Components',
      'For 2025, the Social Security wage base is $176,100. Apply the 12.4% Social Security component to the smaller of net earnings and remaining wage base after the taxpayer’s covered wages. If covered wages already reach the base, no regular Social Security self-employment tax remains. Medicare has no comparable wage ceiling, so apply the 2.9% Medicare component to all covered net earnings under the regular method.',
      'When a taxpayer has both employee wages and self-employment income, subtract covered Social Security wages from the $176,100 base before calculating the self-employment Social Security portion. For example, if wages are $171,100, only $5,000 of additional earnings can use the Social Security base. Medicare still applies to the full net self-employment earnings. Additional Medicare Tax is a separate calculation and may apply after regular Medicare tax.',
      'The combined regular self-employment rate is generally 15.3% before the wage-base interaction: 12.4% Social Security plus 2.9% Medicare. This rate applies to net earnings rather than gross business receipts or Schedule C profit. The net earnings conversion and wage base explain why multiplying business profit by 15.3% can produce the wrong result. Optional methods and church employee rules can change reporting and credit treatment.',
    ],
    [
      3,
      'Claim the Deduction and Preserve the Calculation',
      'A self-employed taxpayer generally deducts one-half of regular self-employment tax as an adjustment to income on Schedule 1. This is not an expense on Schedule C and does not reduce the income used to compute regular self-employment tax. The deduction can also reduce QBI when allocable under the QBI rules. Calculate Schedule SE first, then carry the deductible amount to the adjustment section of the return.',
      'Use Schedule SE to calculate net earnings, Social Security tax, Medicare tax, and the deductible portion. If net earnings fall below $400, the regular method usually produces no self-employment tax, but another filing requirement may still require a return. Church employee income can have a separate $108.28 trigger. Review the schedule instructions for ministers, members of religious orders, farm optional methods, nonfarm optional methods, and approved exemptions.',
      'Reconcile the Schedule SE result with Schedule C or K-1, W-2 wages, Form 4137 or Form 8919 when applicable, and the return’s Schedule 1 deduction. The wage base applies per individual. If the taxpayer had prior Social Security wages, verify total covered wages before computing the self-employment component. Keep a workpaper showing the conversion to net earnings, remaining wage base, Medicare amount, total tax, and one-half deduction.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Apply the Wage Base to Side Business Earnings',
        kind: 'The Basic Case',
        setup: 'Niko has $20,000 net profit and $170,000 covered W-2 wages in 2025. Assume no optional method, church income, or other adjustments.',
        steps: [
          ['Convert profit to net earnings', 'Multiply by 92.35%.', '$20,000 × 92.35% = $18,470'],
          ['Find remaining Social Security base', 'Subtract covered wages from $176,100.', '$176,100 − $170,000 = $6,100'],
          ['Calculate Social Security tax', 'Use the smaller of net earnings and remaining base.', '$6,100 × 12.4% = $756.40'],
          ['Calculate Medicare tax', 'Apply 2.9% to all net earnings.', '$18,470 × 2.9% = $535.63'],
          ['Add the components', 'Combine regular self-employment taxes.', '$756.40 + $535.63 = $1,292.03'],
        ],
        answer: 'Niko’s regular self-employment tax is $1,292.03 before rounding. Medicare applies to all $18,470 even though Social Security is limited by the remaining wage base.',
      },
    ],
    [
      3,
      {
        title: 'Test the $400 Trigger After Conversion',
        kind: 'Exam Twist',
        setup: 'A sole proprietor has $420 Schedule C profit and no other covered earnings in 2025. Assume the regular method and no church employee income.',
        steps: [
          ['Convert profit to net earnings', 'Apply the regular Schedule SE percentage.', '$420 × 92.35% = $387.87'],
          ['Compare with the trigger', 'The ordinary trigger is $400 of net earnings.', '$387.87 is below $400'],
          ['Determine regular SE tax', 'No regular SE tax is due under these facts.', '$0 regular SE tax'],
        ],
        answer: 'The $420 profit alone does not trigger regular self-employment tax because net earnings are $387.87. Other return filing rules may still apply.',
      },
    ],
  ],
  rules: [
    ['Net earnings conversion', '92.35% of net profit under the regular method', 'p334', 'To figure net earnings using the regular method, multiply your self-employment earnings by 92.35% (0.9235).'],
    ['Regular filing trigger', '$400 net earnings', 'p334', 'Generally, you must pay SE tax and file Schedule SE if your net earnings from self-employment were $400 or more.'],
    ['2025 Social Security wage base', '$176,100', 'schSE', 'Maximum amount of combined wages and self-employment earnings subject to social security tax for 2025: $176,100.'],
    ['Social Security SE rate', '12.4%', 'schSE', 'Multiply the smaller of line 6 or line 9 by 12.4% (0.124).'],
    ['Medicare SE rate', '2.9%', 'schSE', 'Multiply line 4c by 2.9% (0.029).'],
    ['Deductible portion', 'Generally one-half of regular SE tax', 'p334', 'When figuring your adjusted gross income, you can deduct one-half of your self-employment tax.'],
  ],
  questions: [
    { prompt: 'What percentage generally converts net profit to net earnings under the regular Schedule SE method?', answers: ['92.35%', '100%', '15.3%', '12.4%'], correct: 0, why: 'The regular method multiplies net profit by 92.35% to determine net earnings.', hint: 'It is slightly less than all of profit.', cite: 'p334', type: 'recall', difficulty: 1 },
    { prompt: 'What is the 2025 Social Security wage base?', answers: ['$176,100', '$168,600', '$200,000', '$400'], correct: 0, why: 'The maximum combined wages and self-employment earnings subject to Social Security tax is $176,100.', hint: 'It is a per-worker annual ceiling.', cite: 'schSE', type: 'recall', difficulty: 1 },
    { prompt: 'What is the regular Medicare component rate of self-employment tax?', answers: ['2.9%', '12.4%', '15.3%', '0.9%'], correct: 0, why: 'The Medicare component of regular SE tax is 2.9%.', hint: 'It is the smaller of the two regular components.', cite: 'schSE', type: 'recall', difficulty: 1 },
    { prompt: 'All of these generally count as self-employment earnings except:', answers: ['S corporation distributions to a shareholder', 'Sole proprietor net profit', 'A general partner’s qualifying business share', 'Qualifying service payments to a general partner'], correct: 0, why: 'S corporation distributions generally are not self-employment earnings, though reasonable wages are required for services.', hint: 'Separate owner distributions from employee wages.', cite: 'p334', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about Schedule SE are correct except:', answers: ['The Social Security base limits the Medicare component', 'W-2 covered wages reduce remaining Social Security base', 'Medicare applies to covered net earnings', 'Spouses calculate Schedule SE separately'], correct: 0, why: 'The Social Security wage base does not limit regular Medicare tax.', hint: 'A filled Social Security base leaves Medicare unchanged.', cite: 'schSE', type: 'except', difficulty: 2 },
    { prompt: 'A sole proprietor has $420 profit and no other covered earnings. What are regular-method net earnings?', answers: ['$387.87', '$420', '$400', '$64.26'], correct: 0, why: '$420 × 92.35% = $387.87.', hint: 'Convert profit before testing the trigger.', cite: 'p334', type: 'calculation', difficulty: 1 },
    { prompt: 'An employee has $171,100 covered wages and $10,000 net self-employment earnings. How much of the self-employment earnings remains subject to Social Security tax?', answers: ['$5,000', '$10,000', '$0', '$176,100'], correct: 0, why: '$176,100 wage base − $171,100 wages = $5,000 remaining.', hint: 'Subtract wages from the wage base.', cite: 'schSE', type: 'calculation', difficulty: 2 },
    { prompt: 'A taxpayer has $12,000 net self-employment earnings and no covered wages. What is the regular Medicare component?', answers: ['$348', '$1,488', '$1,836', '$290'], correct: 0, why: '$12,000 × 2.9% = $348.', hint: 'Medicare uses all net earnings at 2.9%.', cite: 'schSE', type: 'calculation', difficulty: 2 },
    { prompt: 'A taxpayer has already reached the 2025 Social Security wage base through employee wages and then earns $12,000 net self-employment earnings. What regular SE tax remains?', answers: ['Medicare tax of $348', 'No tax at all', 'Social Security tax of $1,488', 'Both components totaling $1,836'], correct: 0, why: 'The Social Security base is exhausted, but regular Medicare applies to all $12,000 at 2.9%.', hint: 'Exhausting one base does not eliminate the other component.', cite: 'schSE', type: 'scenario', difficulty: 2 },
    { prompt: 'A taxpayer calculates $4,800 regular self-employment tax. Where does the generally deductible $2,400 portion go?', answers: ['Schedule 1 as an adjustment to income', 'Schedule C as payroll expense', 'Schedule A as a tax deduction', 'Schedule 2 as a payment credit'], correct: 0, why: 'One-half of regular SE tax is generally deducted as a Schedule 1 adjustment.', hint: 'It reduces AGI after Schedule SE.', cite: 'p334', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    schSE: ['Schedule SE · Self-Employment Tax (2025)', 'https://www.irs.gov/pub/irs-prior/f1040sse--2025.pdf'],
    p334: ['Publication 334 · Tax Guide for Small Business (2025)', 'https://www.irs.gov/pub/irs-prior/p334--2025.pdf'],
  },
}
