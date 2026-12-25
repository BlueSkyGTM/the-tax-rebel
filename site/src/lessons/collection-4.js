export default {
  terms: [
    [
      'Abatement',
      'A reduction or removal of an assessed charge. Identify the charge and the period before asking for relief.',
    ],
    [
      'First Time Abate (FTA)',
      'Administrative relief for certain penalties based on compliance history.',
    ],
    [
      'Reasonable Cause',
      'A showing that the taxpayer exercised ordinary business care and prudence but still could not comply.',
    ],
    [
      'Ministerial Act',
      'A procedural or mechanical step that remains after the necessary decisions have been made.',
    ],
    ['Managerial Act', 'An administrative decision about handling a case, personnel or records.'],
  ],
  sections: [
    [
      1,
      'How Much of the Bill Is Actually a Penalty?',
      'Draw four columns for tax, penalties, interest and credits. Match every payment to its posting date and period. If the taxpayer mailed a check on time but it landed on the wrong year, start by tracing the payment. Asking the IRS to excuse a late payment concedes a premise that the bank record may disprove.',
      'Count months from the applicable due date. A return due April 15 and filed May 16 has entered its second month of delinquency. A full extra month need not pass. A valid filing extension can keep the filing charge at zero while the payment charge continues from the original payment deadline. Determine the unpaid balance after timely payments and credits before applying the rates.',
      'When the two ordinary penalties overlap, only the filing component is reduced. Once its five months are used, the payment penalty can continue until its own limit is reached. The payment rate can rise to 1% after the statutory period following a notice of intent to levy. Check the notice date and any approved installment agreement before assuming every month carries the same charge.',
      'For a return more than 60 days late, look at the calendar year in which it was required to be filed. A return required in 2025 uses the $510 figure. The ordinary 2025 calendar-year individual return is due in 2026, so it uses $525. Compare with the applicable tax amount. The minimum is a floor on the filing penalty, not another bill to add to the percentage result.',
    ],
    [
      2,
      'What Would Establish Relief?',
      'Compare two taxpayers with the same late return. One has a clean history but forgot the date. The other already used first-time relief last year and was hospitalized through this year’s deadline. A clean history may help the first taxpayer even without an emergency. The second needs a separate analysis of reasonable cause. Prior relief alone says little about whether a new emergency prevented compliance.',
      'For the three preceding years, separate a year with no filing requirement from a required return that is missing. A prior estimated-tax penalty alone generally does not block first-time relief. Pull both spouses’ histories for a joint return. When a prior charge has disappeared, find out why. Reversal of an erroneous assessment and use of first-time relief can both leave a zero balance with different consequences.',
      'For reasonable cause, ask what the taxpayer could still do. If a flood destroyed paper records, were bank downloads available? Who had authority to act? When could the business reconstruct its books? Explain the interval between access being restored and the actual filing. For payment issues document efforts to obtain funds, necessary expenses and any partial payments. A low account balance by itself rarely explains why the return could not be filed.',
      'Employer deposits have their own schedule. A payroll processor’s mistake requires looking at when the employer sent the money, how deposits were monitored and what happened when the problem appeared. Use the single applicable deposit rate on the unpaid deposit. A six-day delay reaches the 5% tier. Adding the preceding 2% would overstate the charge.',
    ],
    [
      3,
      'Whose Delay Generated the Interest?',
      'Separate each interval. An approved file transfer that sits unprocessed is a possible ministerial delay. A supervisor’s unreasonable failure to reassign a case during prolonged training is managerial. Time spent deciding whether a deduction is legally available involves judgment about the tax law. Even a long wait does not turn that decision into a mechanical act.',
      'For relief under §6404(e), show the first written IRS contact about the deficiency or payment and identify the later act or omission. Attach dated evidence of the taxpayer’s responses. Leave out substantial delays caused by the taxpayer. This route generally applies to income, estate, gift and certain excise taxes. An employment tax balance needs a different analysis.',
      'Ask for the interest attributable to the identified interval. Keep the underlying tax, interest before the delay and interest attributable to a removed penalty on separate lines. If the IRS denies the request, retain the final determination and check the specific review route promptly. A request for interest relief cannot extend an unrelated deadline to contest the tax.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'One day into the second month',
        setup:
          'An individual owed $6,000 on April 15, filed and paid May 16, and had no extension. Use ordinary rates and ignore interest.',
        steps: [
          [
            'Count the periods',
            'April 16 through May 15 is month one. May 16 starts another.',
            '2 months',
          ],
          ['Late payment', '$6,000 × 0.5% × 2', '$60'],
          ['Late filing', '$6,000 × (5% − 0.5%) × 2', '$540'],
        ],
        answer:
          'The penalties total $600. A valid extension covering May 16 would remove the filing charge, leaving the $60 payment charge under these assumptions.',
      },
    ],
    [
      3,
      {
        title: 'Three delays on one transcript',
        setup:
          'After written IRS contact, an examination pauses for 95 days. The client wants every day removed from the interest calculation.',
        steps: [
          [
            'Client response',
            'The taxpayer takes 20 days to supply missing records.',
            'Set aside 20 days',
          ],
          [
            'Legal analysis',
            'Counsel spends 30 days resolving the treatment of a payment.',
            'Set aside 30 days',
          ],
          [
            'Approved transfer',
            'A completed transfer instruction sits unprocessed for 45 days through an IRS oversight.',
            'Investigate 45 days',
          ],
        ],
        answer:
          'Support the 45-day interval with the dated approval and transfer record. The difference between 95 and 50 identifies the period to investigate. The IRS still must find the delay unreasonable and determine the related interest.',
      },
    ],
  ],
  rules: [
    ['Ordinary filing charge', '5% per month or part, up to 25%', 'file'],
    ['Ordinary payment charge', '0.5% per month or part, up to 25%', 'pay'],
    ['Both in one month', 'Normally 4.5% filing plus 0.5% payment', 'file'],
    [
      'Over 60 days late',
      'Compare the tax limit with $510 for returns due in 2025 or $525 for returns due in 2026',
      'file',
    ],
    [
      'Payment rate changes',
      'Generally 0.25% during a qualifying plan or 1% after the 10-day levy notice period',
      'pay',
    ],
    [
      'Employment tax deposits',
      '1–5 days late 2%, 6–15 days 5%, over 15 days 10% before escalation',
      'deposit',
    ],
    [
      'Escalated deposit rate',
      '15% after 10 days from the first notice or on notice for immediate payment',
      'deposit',
    ],
    ['Compliance review', 'Look back three years for the same return type', 'fta'],
    ['Interest relief', 'Identify the affected period after written contact', 'interest'],
  ],
  questions: [
    {
      prompt:
        'A taxpayer files and pays $4,000 of tax one month late. Both ordinary charges apply. What is the filing component alone?',
      answers: ['$20', '$180', '$200', '$220'],
      correct: 1,
      why: 'The 5% filing charge is reduced by the overlapping 0.5% payment charge. Multiply $4,000 by 4.5%.',
      hint: 'Separate the filing charge from the combined amount.',
      cite: 'file',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'An April 15 individual return with $3,000 unpaid is filed and paid May 16. No extension applies. What are both ordinary penalties together before interest?',
      answers: ['$300', '$150', '$165', '$330'],
      correct: 0,
      why: 'A partial second month counts. Two months at a combined 5% of $3,000 cost $300.',
      hint: 'Mark the day the second month begins.',
      cite: 'file',
      type: 'calculation',
      difficulty: 3,
    },
    {
      prompt:
        'A calendar 2025 individual return due in April 2026 is over 60 days late. With sufficient tax due, which dollar figure sets the filing penalty floor?',
      answers: ['$510', '$500', '$485', '$525'],
      correct: 3,
      why: 'Use the year the return must be filed. The dollar limit for returns due in 2026 is $525.',
      hint: 'Distinguish the income year from the due year.',
      cite: 'file',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'An individual has a valid filing extension and no payment extension. An ordinary unpaid balance remains one month after the original deadline. Which charge ordinarily applies?',
      answers: [
        '5% late filing',
        '4.5% late filing',
        '0.5% late payment',
        'No penalty until October',
      ],
      correct: 2,
      why: 'The extension protects filing. Payment remains due on the original date and interest also runs.',
      hint: 'Which deadline moved?',
      cite: 'pay',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'A business makes a required $8,000 payroll deposit eight days late, before any notice. What is the deposit penalty?',
      answers: ['$160', '$400', '$560', '$800'],
      correct: 1,
      why: 'Eight days falls in the 6–15 day tier. Apply 5% once to $8,000.',
      hint: 'Select one tier using the delay.',
      cite: 'deposit',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'Before notice escalation, what rate normally applies to an employment tax deposit made 16 calendar days late?',
      answers: ['10%', '2%', '5%', '15%'],
      correct: 0,
      why: 'The more-than-15-day rate is 10%. The 15% tier requires an additional notice trigger.',
      hint: 'Ordinary lateness and escalation have separate triggers.',
      cite: 'deposit',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'The following are ordinary candidates for first-time administrative relief EXCEPT which penalty?',
      answers: [
        'Failure to pay on time',
        'Failure to file on time',
        'Failure to deposit on time',
        'Accuracy-related penalty',
      ],
      correct: 3,
      why: 'The waiver covers qualifying filing, payment and deposit penalties. Accuracy requires separate analysis.',
      hint: 'Start with the kind of penalty assessed.',
      cite: 'fta',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'A taxpayer has filed all required returns and shows only a prior estimated tax penalty in the three-year lookback. What does that prior penalty establish?',
      answers: [
        'A mandatory three-year wait',
        'An automatic waiver this year',
        'No automatic bar by itself',
        'A permanent filing disqualification',
      ],
      correct: 2,
      why: 'Estimated tax penalties generally do not disqualify the taxpayer from this history test. Check all other conditions.',
      hint: 'Which prior penalty is excepted from the history check?',
      cite: 'fta',
      type: 'scenario',
      difficulty: 3,
    },
    {
      prompt:
        'A warehouse fire prevented filing. Which evidence most directly explains a delay after the site reopened?',
      answers: [
        'Original purchase price of the site',
        'Dates records became usable again',
        'Prior-year taxable income and credits',
        'Insurance limits on the damaged site',
      ],
      correct: 1,
      why: 'Show when the taxpayer could reconstruct the missing records and how promptly filing followed.',
      hint: 'Explain the entire delay, including the recovery period.',
      cite: 'cause',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt: 'Which delay is most clearly ministerial after written IRS contact?',
      answers: [
        'Failure to transmit an approved transfer',
        'Debate over whether a loss is allowable',
        'A taxpayer postponing an interview',
        'Counsel researching an unsettled question',
      ],
      correct: 0,
      why: 'Once the required judgments are complete, carrying out the approved transfer is procedural.',
      hint: 'Find the remaining mechanical task.',
      cite: 'interest',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'Assume an otherwise eligible period and unreasonable IRS delay. Section 6404(e) relief under the deficiency rules may apply to all EXCEPT which tax?',
      answers: [
        'Individual income tax',
        'Federal estate tax',
        'Federal gift tax',
        'Employment tax',
      ],
      correct: 3,
      why: 'This route excludes employment taxes. Identify the type of balance before calculating lost time.',
      hint: 'Which tax falls outside this deficiency procedure?',
      cite: 'interest',
      type: 'except',
      difficulty: 3,
    },
    {
      prompt:
        'A taxpayer attributes 100 days to an examination delay. Forty were for legal analysis and 25 for the taxpayer’s missing records. The remaining days involve a misplaced IRS file. Which period warrants investigation?',
      answers: ['25 days', '60 days', '35 days', '75 days'],
      correct: 2,
      why: 'Subtract 40 and 25. Investigate the 35 days involving file handling for possible managerial delay.',
      hint: 'Exclude the substantive decision and the taxpayer’s own delay.',
      cite: 'interest',
      type: 'calculation',
      difficulty: 3,
    },
  ],
  sources: {
    s6404: ['IRC §6404', 'https://www.law.cornell.edu/uscode/text/26/6404'],
    cause: ['Reasonable Cause', 'https://www.irs.gov/payments/penalty-relief-for-reasonable-cause'],
    file: ['Failure to File', 'https://www.irs.gov/payments/failure-to-file-penalty'],
    pay: ['Failure to Pay', 'https://www.irs.gov/payments/failure-to-pay-penalty'],
    deposit: ['Failure to Deposit', 'https://www.irs.gov/payments/failure-to-deposit-penalty'],
    fta: ['IRM 20.1.1 · First Time Abate', 'https://www.irs.gov/irm/part20/irm_20-001-001r'],
    interest: ['Interest Abatement', 'https://www.irs.gov/payments/interest-abatement'],
  },
}
