export default {
  terms: [
    ['Estimated Tax', 'A periodic payment toward income tax, self-employment tax, and other return liabilities not covered by withholding.'],
    ['Required Annual Payment', 'The amount used to determine timely estimated installments under current-year or prior-year safe-harbor rules.'],
    ['Safe Harbor', 'A payment target that generally avoids an underpayment penalty when paid in the required amounts and on time.'],
    ['Annualized Income Installment Method', 'A method that matches required estimated payments to income earned unevenly during the year.'],
    ['Underpayment Penalty', 'A charge for not paying enough tax by an estimated payment due date, calculated by installment period.'],
  ],
  sections: [
    [
      1,
      'Check Whether Estimated Payments Are Required',
      'Estimated tax generally covers income tax, self-employment tax, and other amounts not adequately covered by withholding. First test the small-balance exception: a taxpayer generally does not owe an underpayment penalty when tax after withholding and credits is less than $1,000. A separate exception may apply when the taxpayer had no prior-year tax liability, filed a full 12-month prior-year return, and met the applicable status conditions.',
      'If an exception does not apply, the required annual payment is generally the smaller of 90% of current-year tax or 100% of prior-year tax, with the prior return covering 12 months. When prior-year AGI exceeded $150,000, use 110% of prior-year tax; the threshold is $75,000 for married filing separately. This safe harbor can prevent a penalty even when a balance remains due with the return.',
      'Estimate tax, deductions, credits, withholding, and other payments for the year. Household employment taxes and certain additional taxes can affect the required payment. Do not compare only the amount owed at filing with $1,000 if withholding and credits affect the calculation. Use the Form 2210 definitions and worksheets to calculate current tax, prior tax, and withholding consistently.',
    ],
    [
      2,
      'Pay Installments on the Correct Dates',
      'For calendar-year 2025 the regular estimated payment dates are April 15, June 16, September 15, 2025, and January 15, 2026. June 15 fell on a Sunday, so the payment was due the next business day. Equal installments generally apply when income is earned evenly. Each installment has its own date and required amount; paying the full annual target later does not erase earlier underpayments.',
      'Withholding is generally treated as paid evenly across the installment dates unless the taxpayer establishes actual withholding dates. Estimated payments are credited when paid. The penalty calculation measures how long each underpayment remains unpaid and changes as later payments arrive. A large payment near year end cannot retroactively make a spring installment timely. Keep payment confirmations and withholding records by date.',
      'A taxpayer who earns income unevenly may benefit from Schedule AI of Form 2210. The annualized income installment method calculates required installments from income in each period. It can reduce a penalty when a business sale, seasonal work, or other income occurs late in the year. Use the method only with accurate period-by-period income, deductions, and credits, and retain the annualization workpapers.',
    ],
    [
      3,
      'Apply Special Rules for Farmers and Fishers',
      'A qualifying farmer or fisher generally has at least two-thirds of gross income from farming or fishing in the current or preceding year. The required annual payment test generally substitutes 66⅔% of current-year tax for the ordinary 90% current-year target and compares it with 100% of prior-year tax. The taxpayer may have a single January payment date rather than four installments. Check the specific return and payment deadline.',
      'For calendar-year 2025, a qualifying farmer or fisher may avoid the January estimated payment by filing the 2025 return and paying all tax by March 2, 2026. This is an alternative deadline under the special rule. Do not use the general 2026 filing date or the ordinary January installment deadline without checking the farmer and fisher exception.',
      'If the taxpayer does not qualify for the special rule, return to the ordinary safe-harbor and installment analysis. Reconcile estimated payments, withholding, credits, current tax, and prior tax. A safe-harbor amount is a penalty-protection target, not necessarily the final tax liability. The taxpayer may still owe a balance when filing. Form 2210 determines whether an underpayment penalty applies to any installment period.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Compare the Current and Prior Tax Safe Harbors',
        kind: 'The Basic Case',
        setup: 'A taxpayer has $12,000 prior-year tax on a full-year return and expects $20,000 current-year tax. Prior-year AGI is $180,000. Assume no special farmer or fisher rule.',
        steps: [
          ['Calculate current-year target', 'Ninety percent of $20,000 is $18,000.', '$20,000 × 90% = $18,000'],
          ['Adjust prior-year target', 'AGI exceeds $150,000, so use 110%.', '$12,000 × 110% = $13,200'],
          ['Choose the smaller amount', 'Compare the two safe-harbor targets.', '$13,200 required annual payment'],
          ['Subtract withholding', 'With $9,200 withholding, determine the estimated payment balance.', '$13,200 − $9,200 = $4,000'],
        ],
        answer: 'The taxpayer’s required annual payment is $13,200. With $9,200 withholding, $4,000 of estimated payments is needed, paid timely by installment dates.',
      },
    ],
    [
      3,
      {
        title: 'Annualize Income From a Late-Year Sale',
        kind: 'Exam Twist',
        setup: 'A consultant has little income through June and receives a large business sale payment in November. Equal installments would create an apparent early underpayment, but the income arose late in the year.',
        steps: [
          ['Map income by period', 'Record when the sale and other income were earned.', 'Most income occurs in the fourth period'],
          ['Use Schedule AI', 'Apply Form 2210 annualized income installment method.', 'Compute each period separately'],
          ['Reconcile payments', 'Credit withholding and estimates to the correct dates.', 'Later income supports later installments'],
        ],
        answer: 'The taxpayer may use Schedule AI to match required installments to when income arose. The method does not excuse an underpayment for a period if the calculation still shows one.',
      },
    ],
  ],
  rules: [
    ['Small balance exception', 'Tax after withholding and credits under $1,000', 'i2210', 'The total tax shown on your 2025 return minus the amount of tax you paid through withholding is less than $1,000.'],
    ['Current-year safe harbor', '90% of current-year tax', 'i2210', '90% of your 2025 tax'],
    ['High-income prior-year safe harbor', '110% of prior-year tax when the high-income rule applies', 'i2210', 'substitute 110% for 100%'],
    ['2025 payment dates', 'April 15, June 16, September 15, and January 15, 2026', 'es2025', 'April 15, 2025; June 16, 2025; Sept. 15, 2025; Jan. 15, 2026'],
    ['Farmer and fisher current-year target', '66⅔% of current tax', 'i2210', 'If at least two-thirds of your gross income for 2024 or 2025 is from farming and fishing, substitute 66⅔% for 90%'],
    ['Uneven income method', 'Schedule AI annualizes period income', 'i2210', 'If you use the annualized income installment method, complete Schedule AI'],
  ],
  questions: [
    { prompt: 'What is the general small-balance exception threshold for estimated tax penalties?', answers: ['$1,000 or less after credits', 'Less than $500 of total tax', 'Less than $2,000 estimated payments', 'No balance due at filing'], correct: 0, why: 'A taxpayer generally avoids the penalty when tax after withholding and credits is less than $1,000.', hint: 'Test the remaining tax after payments and credits.', cite: 'i2210', type: 'recall', difficulty: 1 },
    { prompt: 'What percentage of current-year tax is the ordinary current-year safe harbor?', answers: ['90%', '100%', '110%', '66⅔%'], correct: 0, why: 'The ordinary required annual payment compares 90% of current-year tax with the prior-year amount.', hint: 'It is below the prior-year 100% amount.', cite: 'i2210', type: 'recall', difficulty: 1 },
    { prompt: 'Which form contains Schedule AI for uneven income?', answers: ['Form 2210', 'Form 1040-ES', 'Form 6251', 'Form 8962'], correct: 0, why: 'Schedule AI is part of Form 2210 and annualizes income by period.', hint: 'It computes the underpayment penalty.', cite: 'i2210', type: 'recall', difficulty: 1 },
    { prompt: 'All of these statements about estimated tax are correct except:', answers: ['A late payment cures an earlier underpayment', 'Each installment has its own due date', 'Withholding is generally treated as paid evenly through the year', 'A safe harbor can leave a balance due at filing'], correct: 0, why: 'A later payment does not erase the period during which an earlier installment was underpaid.', hint: 'Timing matters for each installment.', cite: 'i2210', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about the high-income prior-year safe harbor are correct except:', answers: ['The 110% rule applies whenever prior AGI equals $150,000', 'The threshold is more than $150,000 for most filers', 'The threshold is $75,000 for MFS', 'A qualifying safe harbor may avoid an underpayment penalty'], correct: 0, why: 'The rule applies when prior-year AGI is more than $150,000, not exactly $150,000.', hint: 'Read the threshold as strictly greater than.', cite: 'i2210', type: 'except', difficulty: 2 },
    { prompt: 'Prior tax is $12,000, prior AGI is $180,000, and current tax is $20,000. What is the smaller safe-harbor annual target?', answers: ['$13,200', '$18,000', '$12,000', '$20,000'], correct: 0, why: 'The prior-year target is $12,000 × 110% = $13,200, smaller than $18,000.', hint: 'Apply 110% to prior tax, then compare with 90% current tax.', cite: 'i2210', type: 'calculation', difficulty: 2 },
    { prompt: 'A taxpayer has a $13,200 required annual payment and $9,200 withholding. How much must be covered by estimated payments?', answers: ['$4,000', '$13,200', '$9,200', '$22,400'], correct: 0, why: '$13,200 required payment − $9,200 withholding = $4,000.', hint: 'Subtract withholding from the annual target.', cite: 'i2210', type: 'calculation', difficulty: 1 },
    { prompt: 'A 2025 second estimated payment was due on June 16. What is the reason for that date?', answers: ['June 15 fell on Sunday', 'The taxpayer gets a 1-day extension', 'The payment is for the third quarter', 'Federal law always sets June payments on the 16th'], correct: 0, why: 'The normal June 15 date fell on Sunday, so the deadline moved to the next business day.', hint: 'Check the calendar.', cite: 'es2025', type: 'calculation', difficulty: 1 },
    { prompt: 'A consultant earns most of the year’s income from a November business sale. What method may align installments with that timing?', answers: ['Schedule AI of Form 2210', 'Form 4868 extension', 'Schedule D only', 'Form 8379'], correct: 0, why: 'Schedule AI annualizes income by period and may reduce a penalty when income is uneven.', hint: 'Use the annualized installment method.', cite: 'i2210', type: 'scenario', difficulty: 2 },
    { prompt: 'A qualifying farmer has two-thirds of gross income from farming. What percentage may replace the 90% current-year safe harbor?', answers: ['66⅔%', '100%', '110%', '50%'], correct: 0, why: 'Qualifying farmers and fishers use 66⅔% instead of the ordinary 90% current-year target.', hint: 'It is the special agricultural percentage.', cite: 'i2210', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    i2210: ['Instructions for Form 2210 · Underpayment of Estimated Tax (2025)', 'https://www.irs.gov/pub/irs-prior/i2210--2025.pdf'],
    es2025: ['Form 1040-ES · Estimated Tax for Individuals (2025)', 'https://www.irs.gov/pub/irs-prior/f1040es--2025.pdf'],
  },
}
