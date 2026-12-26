export default {
  terms: [
    ['Accumulated Adjustments Account (AAA)', 'A corporate account that generally tracks specified S-period tax items for distribution ordering.'],
    ['Accumulated C Earnings and Profits', 'Earnings and profits remaining from a corporation’s C corporation years.'],
    ['Reasonable Compensation', 'Pay that reasonably reflects the services a shareholder-employee provides to the corporation.'],
    ['Constructive Distribution', 'A shareholder benefit treated as a distribution even when it is not formally declared.'],
    ['More-Than-2% Shareholder', 'An S corporation owner whose stock or voting interest exceeds the statutory percentage for fringe-benefit rules.'],
  ],
  sections: [
    [
      1,
      'Separate Wages, Benefits, and Distributions',
      'An S corporation shareholder who performs substantial services is not free to label all payments as distributions. The corporation must pay reasonable compensation for services. Relevant facts include duties, time devoted, experience, and comparable market pay. If distributions replace wages for work the shareholder performs, the IRS may adjust the treatment. Wages flow through payroll and are distinct from the shareholder’s pass-through share of business income.',
      'A shareholder owning more than 2% is subject to special fringe-benefit rules. The corporation reports qualifying health insurance premiums as an information item on the shareholder’s Form W-2, and the shareholder may be eligible for an individual deduction. Other fringe benefits can be treated as wages. Check the specific benefit and reporting rule rather than assuming an owner receives the same exclusion as a rank-and-file employee.',
      'A shareholder loan repayment is also distinct from compensation and a distribution. Compare principal received with the adjusted basis in the debt. If the note’s basis was reduced by claimed losses, repayment can create gain. Use the debt basis schedule rather than stock basis for that repayment calculation. The corporate ledger label helps locate the transaction, but does not decide its federal tax character.',
    ],
    [
      2,
      'Order Distributions Through the AAA and Stock Basis',
      'If an S corporation has no accumulated C corporation earnings and profits, a nondividend distribution generally reduces the shareholder’s stock basis and any excess is gain. Debt basis does not protect a distribution. If accumulated C earnings remain, the distribution generally uses the accumulated adjustments account first, then is a dividend to the extent of C earnings and profits, and then follows the stock-basis and gain rules for any remainder.',
      'The AAA is a corporate account, not a shareholder’s stock basis. It generally follows specified S-period tax adjustments, excludes tax-exempt income, and does not allow an ordinary distribution by itself to push the account below zero. Tax-exempt income may still increase shareholder stock basis. Therefore, the AAA and the shareholder’s basis can move differently even when they arise from the same year’s activity.',
      'Before classifying a cash payment, establish whether the corporation has accumulated C earnings and profits, determine the AAA balance, and compute the shareholder’s stock basis after current-year income items. Then apply the distribution ordering rules. An election or special historical account can alter the general sequence, so use the facts supplied and the return instructions. Do not subtract the entire check from stock basis before identifying any dividend layer.',
    ],
    [
      3,
      'Check Property Distributions and Debt Cancellation',
      'A distribution of appreciated property can create gain at the corporation level as if the corporation sold the property for fair market value. The gain generally passes through to shareholders and can increase stock basis before the distribution is measured. The shareholder’s distribution amount and the corporation’s recognized gain are separate computations. Do not use the shareholder’s stock basis to calculate the corporation’s gain on the distributed asset.',
      'When a corporation’s debt is discharged, exclusions such as bankruptcy or insolvency are generally applied at the S corporation level. An amount excluded under the discharge-of-indebtedness rules is not simply passed through to shareholders as tax-exempt income. The corporation may also have to reduce tax attributes under the discharge rules. Determine the debtor, the discharge amount, and the applicable exclusion before adjusting shareholder basis.',
      'A complete workpaper separates corporate accounts from shareholder records. The corporate file tracks AAA, accumulated C E&P, payroll, property basis, and any discharge-of-debt attributes. Each shareholder separately tracks stock basis, debt basis, distributions, and pass-through items. This separation makes it possible to identify a wage payment, loan repayment, dividend, basis reduction, or gain without relying on the wording used in a bookkeeping entry.',
    ],
  ],
  examples: [
    [
      2,
      {
        title: 'Layer a Distribution With C E&P',
        kind: 'The Basic Case',
        setup: 'A sole shareholder has $17,000 stock basis. The corporation has $8,000 positive AAA and $5,000 accumulated C earnings and profits. It distributes $20,000 cash, with no other adjustments or elections.',
        steps: [
          ['Apply the AAA layer', 'The first $8,000 receives the nondividend treatment under the basis rules.', '$8,000 reduces stock basis to $9,000'],
          ['Apply the C earnings layer', 'The next amount is a dividend to the extent of accumulated C earnings and profits.', '$5,000 dividend'],
          ['Apply the remainder', '$20,000 distribution less the first $8,000 and $5,000.', '$7,000 reduces stock basis'],
          ['Find ending stock basis', '$17,000 beginning basis less $8,000 and $7,000.', '$2,000'],
        ],
        answer: 'The shareholder has a $5,000 dividend and a $15,000 basis reduction. Ending stock basis is $2,000.',
      },
    ],
    [
      1,
      {
        title: 'Reclassify Pay for Services',
        kind: 'Exam Twist',
        setup: 'A sole shareholder works full time in the corporation, receives $160,000 as distributions, and is paid no wages. Assume no other facts establish reasonable compensation.',
        steps: [
          ['Identify services', 'The shareholder performs substantial services for the corporation.', 'Compensation is required'],
          ['Compare actual pay', 'The corporation paid no wages for those services.', '$0 wages reported'],
          ['Review distribution label', 'Payments may be reclassified when they substitute for reasonable pay.', 'Analyze wages before distributions'],
        ],
        answer: 'The corporation must examine reasonable compensation and may need to treat part of the payments as wages. The distribution label does not settle the issue.',
      },
    ],
  ],
  rules: [
    ['Reasonable compensation', 'Pay shareholder-employees reasonably for services', 'i1120s', 'If a shareholder ... renders services ... for which reasonable compensation isn’t paid, the IRS may make adjustments'],
    ['More-than-2% health coverage', 'Report premiums as a Form W-2 information item', 'i1120s', 'Report amounts paid for health insurance coverage for a more-than-2% shareholder ... as an information item in box 14'],
    ['Distribution with no C E&P', 'Reduce stock basis; excess is gain', 's1368', 'exceeds the adjusted basis of the stock, such excess shall be treated as gain from the sale or exchange of property.'],
    ['Distribution with C E&P', 'AAA first, then dividend to E&P, then basis and gain treatment', 's1368', 'does not exceed the accumulated adjustments account ... dividend ... does not exceed the accumulated earnings and profits ... treatment provided by subsection (b)'],
    ['AAA and tax-exempt income', 'Tax-exempt income is excluded from AAA adjustments', 's1368', 'no adjustment shall be made for income ... which is exempt from tax under this title'],
    ['Debt discharge exclusion', 'Apply exclusion rules at the S corporation level', 's108', 'subsections (a), (b), (c), and (g) shall be applied at the corporate level'],
  ],
  questions: [
    { prompt: 'What account generally comes first in distribution ordering when an S corporation has accumulated C earnings and profits?', answers: ['AAA', 'The shareholder’s debt basis', 'Book retained earnings', 'The shareholder’s wages'], correct: 0, why: 'The distribution generally applies against AAA first, then the C E&P dividend layer, then the remaining basis rules.', hint: 'Start with the S-period corporate account.', cite: 's1368', type: 'recall', difficulty: 2 },
    { prompt: 'What does the AAA generally exclude from its adjustments?', answers: ['Tax-exempt income', 'Taxable operating income', 'Specified S-period deductions', 'Specified losses'], correct: 0, why: 'Section 1368 says no AAA adjustment is made for income exempt from federal tax.', hint: 'The shareholder’s stock basis can still increase.', cite: 's1368', type: 'recall', difficulty: 2 },
    { prompt: 'At what level are discharge-of-indebtedness exclusion rules generally applied for an S corporation?', answers: ['Corporate level', 'Shareholder level only', 'Payroll level', 'Partnership level'], correct: 0, why: 'Section 108 provides that the specified discharge rules apply at the S corporation level.', hint: 'Identify the debtor before applying an exclusion.', cite: 's108', type: 'recall', difficulty: 2 },
    { prompt: 'All of these are generally true about an S corporation distribution EXCEPT:', answers: ['Debt basis shelters a nondividend distribution', 'Stock basis can reduce a nondividend distribution', 'Excess beyond basis can be gain', 'The AAA and shareholder basis are distinct'], correct: 0, why: 'Debt basis is not considered when determining the taxability of a nondividend distribution.', hint: 'A distribution uses a different basis account from a loss.', cite: 's1368', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about shareholder compensation are correct EXCEPT:', answers: ['A service provider may need reasonable pay', 'Distributions can be reclassified as wages', 'The payment label alone determines treatment', 'Duties and comparable pay can be relevant'], correct: 2, why: 'The corporation must consider the services and reasonable compensation; a ledger label is not controlling.', hint: 'Look past the account name.', cite: 'i1120s', type: 'except', difficulty: 2 },
    { prompt: 'A shareholder has $17,000 basis and receives $20,000 from an S corporation with no accumulated C E&P. How much is excess over basis?', answers: ['$3,000', '$17,000', '$20,000', '$0'], correct: 0, why: '$20,000 distribution less $17,000 stock basis leaves $3,000 gain.', hint: 'With no C E&P, compare the distribution with stock basis.', cite: 's1368', type: 'calculation', difficulty: 1 },
    { prompt: 'A distribution is $20,000, with $8,000 AAA and $5,000 C E&P. What amount remains after those two layers?', answers: ['$7,000', '$8,000', '$5,000', '$20,000'], correct: 0, why: '$20,000 − $8,000 − $5,000 = $7,000.', hint: 'Subtract the AAA and dividend layers.', cite: 's1368', type: 'calculation', difficulty: 2 },
    { prompt: 'A shareholder performs substantial services but receives only distributions. What should the corporation examine first?', answers: ['Reasonable compensation', 'The shareholder’s debt basis', 'The accumulated adjustments account', 'The passive income percentage'], correct: 0, why: 'The corporation should determine reasonable compensation for the shareholder’s services before treating payments as distributions.', hint: 'Start with what the shareholder did for the company.', cite: 'i1120s', type: 'scenario', difficulty: 2 },
    { prompt: 'A more-than-2% shareholder receives health insurance premiums paid by the S corporation. Where are they generally reported?', answers: ['As an information item on Form W-2', 'Only as an AAA adjustment', 'As a tax-free distribution in all cases', 'Only on Form 7203'], correct: 0, why: 'The Form 1120-S instructions call for the premiums to be reported as a Form W-2 information item.', hint: 'Check the shareholder’s wage statement.', cite: 'i1120s', type: 'scenario', difficulty: 2 },
    { prompt: 'A corporation distributes appreciated property. What separate corporate-level item should be considered?', answers: ['Gain as if the property were sold at fair market value', 'The shareholder’s debt basis', 'An automatic AAA increase equal to fair value', 'A payroll withholding adjustment'], correct: 0, why: 'A distribution of appreciated property generally causes corporate gain as if sold at fair market value.', hint: 'Calculate the corporation’s result separately.', cite: 's311', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    i1120s: ['2025 Instructions for Form 1120-S', 'https://www.irs.gov/pub/irs-prior/i1120s--2025.pdf'],
    s1368: ['26 U.S.C. §1368 · S Corporation Distributions', 'https://www.law.cornell.edu/uscode/text/26/1368'],
    s108: ['26 U.S.C. §108 · Income from Discharge of Indebtedness', 'https://www.law.cornell.edu/uscode/text/26/108'],
    s311: ['26 U.S.C. §311 · Corporate Tax on Distributions', 'https://www.law.cornell.edu/uscode/text/26/311'],
  },
}
