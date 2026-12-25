export default {
  terms: [
    [
      'Currently Not Collectible (CNC)',
      'An account status that stops active collection because paying would leave the taxpayer unable to meet basic living expenses.',
    ],
    [
      'Undue Hardship',
      'For a payment extension, substantial financial loss from paying by the deadline, beyond mere inconvenience.',
    ],
    [
      'Seriously Delinquent Tax Debt',
      'Qualifying assessed, enforceable federal tax debt above the annual threshold after the required collection action and exclusions.',
    ],
    [
      'Passport Certification',
      'The IRS report of seriously delinquent tax debt to the State Department.',
    ],
    ['Decertification', 'Reversal of a certification when the applicable conditions are met.'],
  ],
  sections: [
    [
      1,
      'Where Will the Money Come From?',
      'An owner has enough value in a machine to cover the tax but cannot sell it at a fair price before the due date. The nearest dealer will take it today at a deep discount. A signed order will bring in cash next month. This is a timing problem with a measurable loss. Ask for a valuation, the dealer’s written bid, available credit terms and proof of the expected payment. Explain why using another asset or borrowing on reasonable terms would not solve the problem.',
      'Contrast a seller who can get fair market value immediately but prefers to wait for prices to rise. The missed chance at a future gain is weaker evidence than an actual forced-sale discount. An asset list should explain liquidity. A deposit on a bank statement may be available now, while a receivable shown at face value may be disputed and uncollectible for months.',
      'For an assessed deficiency, distinguish the payment deadline in the notice from the original return deadline. A qualifying extension can generally reach 18 months from the date payment is due, with up to 12 additional months in exceptional circumstances. A deficiency due to negligence, intentional disregard of rules or fraud with intent to evade tax does not qualify. When filing a joint request, account for both spouses and follow the signature instructions.',
    ],
    [
      2,
      'When Extra Time Will Not Solve It',
      'An individual living on fixed income may have no way to pay even after an extension. Reconstruct monthly take-home income and necessary living expenses using recent statements. Check whether an apparent surplus disappears once prescription costs, transportation to work and recurring insurance bills are included. A hardship review also considers available assets. A negative monthly budget alone may not settle the question.',
      'When collection would prevent meeting basic living expenses, request currently not collectible status. Be ready to provide Form 433-F or the appropriate detailed financial statement and supporting records. If a wage levy is already preventing payment of essential costs, ask for release immediately and document the harm. Waiting for a general account review can leave the next paycheck exposed.',
      'The IRS can delay active collection, apply future refunds, file a public lien notice and review the account again when income improves. Interest and applicable penalties can keep growing. Hardship status alone generally leaves the collection period running. Record which periods the IRS covered and when the household expects circumstances to change. A job offer may make an installment agreement practical later.',
    ],
    [
      3,
      'What Changes After Certification?',
      'Build a separate line for each assessed period. Add eligible tax, assessed penalties and interest, then check each period for the required collection action. A public lien filing with hearing rights still open is different from one with those rights exhausted. Check for a timely levy hearing request or qualifying innocent spouse relief that suspends collection. Exclude liabilities being paid under a timely performed installment agreement or accepted offer. The IRS also administratively excludes certain cases, including hardship CNC accounts.',
      'The threshold is strict. Exactly $64,000 in 2025 falls short. If a taxpayer paid before certification, verify when the payment posted. After valid certification, a voluntary payment that merely brings the amount below the threshold ordinarily does not reverse it. An adjustment showing the original qualifying amount was too low can lead to a different result. Obtain the adjustment record instead of relying only on today’s balance.',
      'With a passport application pending, the State Department generally holds the application open for 90 days so the taxpayer can resolve the issue. That interval does not extend a collection hearing deadline. For an existing passport, revocation is a separate State Department decision. Contact the IRS about the debt and the State Department about the application.',
      'Trace every certified period until the debt is satisfied, becomes legally unenforceable or qualifies for reversal. For covered debt, the IRS generally has 30 days after entering an installment agreement or accepting an offer to notify State. An erroneous certification calls for correction as soon as practicable. The taxpayer can ask the Tax Court or a federal district court to determine whether certification was erroneous or the IRS failed to reverse it. That narrow proceeding does not provide a fresh trial of the underlying assessment.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'The cost of liquidating today',
        setup:
          'June owes $18,000. Her equipment is worth $26,000. A dealer offers $18,500 today. A customer owes her $20,000 under a signed contract payable in eight weeks.',
        steps: [
          ['Measure the sacrifice', '$26,000 less the immediate bid.', '$7,500 loss'],
          [
            'Check alternatives',
            'Attach credit refusals and bank balances. Identify any cash that can be paid now.',
            'Document the cash gap',
          ],
          [
            'Test the payoff',
            'Compare the contract payment with tax plus expected interest and necessary outlays.',
            '$2,000 cushion before costs',
          ],
        ],
        answer:
          'Request only the time the evidence supports. If the customer disputes the bill, the promised payment date becomes less reliable and the request needs another funding explanation.',
      },
    ],
    [
      3,
      {
        title: 'The same balance, two outcomes',
        setup:
          'Ira has $67,000 of qualifying debt with completed levy action and no exclusions. Compare two ways of reaching a $62,000 balance after certification.',
        steps: [
          [
            'Check the initial amount',
            '$67,000 exceeds the 2025 threshold by $3,000.',
            'Above threshold',
          ],
          [
            'Apply a new payment',
            'Ira sends $5,000 after valid certification.',
            'Generally still certified',
          ],
          [
            'Correct an assessment instead',
            'An adjustment removes $5,000 that never should have been assessed.',
            'Request reversal review',
          ],
        ],
        answer:
          'The post-payment balance tells you what Ira owes today. The assessment correction changes the amount that should have counted on the original certification date. Ask for the record that distinguishes them.',
      },
    ],
  ],
  rules: [
    [
      'Financial history',
      'Itemized income and expenses for each of the preceding three months plus assets and liabilities',
      'f1127',
    ],
    ['Tax on the return', 'Generally up to 6 months, with special treatment abroad', 'f1127'],
    ['Deficiency', 'Usually up to 18 months, potentially 12 more in exceptional cases', 'f1127'],
    ['Collection delay', 'Temporary hardship review. The debt remains outstanding.', 'cnc'],
    ['2025 certification', 'More than $64,000 of qualifying debt', 'rp2440'],
    [
      'Collection action',
      'A levy or a filed lien notice with hearing rights exhausted or lapsed',
      's7345',
    ],
    ['Pending application', 'Generally held open for 90 days', 'passport'],
    [
      'Qualifying agreement or offer',
      'Notify State within 30 days after agreement or acceptance',
      's7345',
    ],
  ],
  questions: [
    {
      prompt:
        'Oren has an assessed balance of $70,000 for 2025 purposes. Which fact would prevent passport certification?',
      answers: [
        'He received a CP504',
        'He is current on an approved installment agreement',
        'He filed his latest return on time',
        'The balance is mostly penalties and interest',
      ],
      correct: 1,
      why: 'A timely paid approved installment agreement excludes the covered debt. Penalties and interest otherwise count toward the threshold.',
      hint: 'Look for an arrangement that shows the debt is being resolved.',
      cite: 's7345',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'All of the following continue while an account is in currently not collectible status EXCEPT:',
      answers: [
        'Interest accrual',
        'The 10-year collection period',
        'Levies on wages',
        'Offset of tax refunds',
      ],
      correct: 2,
      why: 'Currently not collectible status stops active collection such as levies. Interest, the collection period and refund offsets continue.',
      hint: 'What is CNC status designed to stop?',
      cite: 'p594',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'Which financial history accompanies the asset and liability statement for a Form 1127 payment extension?',
      answers: [
        'Six months of projected customer orders',
        'Three months of income and expenses',
        'Twelve months of payroll tax deposits',
        'Two years of individual tax returns',
      ],
      correct: 1,
      why: 'Itemize income and expenses for each of the three months before the tax due date.',
      hint: 'Look for cash flows immediately preceding the deadline.',
      cite: 'f1127',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'A domestic taxpayer wants time to pay an eligible amount shown on the return. Which period ordinarily limits the hardship extension?',
      answers: ['Six months', 'Twelve months', 'Eighteen months', 'Thirty months'],
      correct: 0,
      why: 'The ordinary limit is six months for tax shown on a return. A deficiency has a different rule.',
      hint: 'Determine whether the amount came from the return or a deficiency.',
      cite: 'f1127',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'An eligible deficiency qualifies for the ordinary maximum extension and the full additional period in exceptional circumstances. What is their combined length?',
      answers: ['12 months', '18 months', '24 months', '30 months'],
      correct: 3,
      why: 'The ordinary 18 months plus 12 exceptional months total 30 months.',
      hint: 'Add the two deficiency periods.',
      cite: 'f1127',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt: 'The following can defeat a deficiency payment extension EXCEPT which fact?',
      answers: [
        'Fraud with intent to evade tax',
        'Intentional disregard of tax rules',
        'A forced sale well below fair value',
        'Negligence causing the deficiency',
      ],
      correct: 2,
      why: 'A forced-sale loss can support hardship. The three listed causes of the deficiency preclude this extension.',
      hint: 'Separate evidence of hardship from misconduct.',
      cite: 'f1127',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'Verified necessary living costs consume all income. There are no available assets or foreseeable lump sums. Which request most directly addresses the immediate collection problem?',
      answers: [
        'An extension of time to file',
        'Hardship collection delay',
        'A lien priority change alone',
        'A discharge of one parcel',
      ],
      correct: 1,
      why: 'Document the inability to meet basic expenses and request currently not collectible treatment. A later review may change it.',
      hint: 'Ask whether a later due date would create cash.',
      cite: 'cnc',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'A completed levy covers $60,800 tax, $2,300 assessed penalties and $900 assessed interest. There are no other debts. Does the 2025 amount test pass?',
      answers: [
        'No, the total equals $64,000',
        'Yes, the total equals $64,000',
        'No, interest must be excluded',
        'Yes, levy replaces the amount test',
      ],
      correct: 0,
      why: 'The sum reaches exactly $64,000. The statute requires an amount above that figure.',
      hint: 'Check whether equality is sufficient.',
      cite: 'rp2440',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'A taxpayer pays a validly certified $69,000 balance down to $59,000. No other facts change. What is the ordinary result?',
      answers: [
        'Automatic reversal at $64,000',
        'Immediate passport reinstatement',
        'The original assessment is void',
        'Certification remains in place',
      ],
      correct: 3,
      why: 'A partial payment below the threshold alone does not undo a valid certification.',
      hint: 'Compare a new payment with correction of an original error.',
      cite: 'passport',
      type: 'scenario',
      difficulty: 3,
    },
    {
      prompt:
        'How long does State generally hold an application open for a certified taxpayer to resolve the debt?',
      answers: ['21 days', '30 days', '90 days', '180 days'],
      correct: 2,
      why: 'The ordinary 90-day application hold is separate from tax hearing and payment deadlines.',
      hint: 'Identify which agency controls the application.',
      cite: 'passport',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'An approved installment agreement now covers every certified period. Within what time must the IRS generally notify State of reversal after entering the agreement?',
      answers: ['10 days', '30 days', '60 days', '90 days'],
      correct: 1,
      why: 'The agreement triggers a 30-day notification period. The application hold is a different deadline.',
      hint: 'Distinguish notice to State from State’s own processing.',
      cite: 's7345',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt: 'Which courts can determine whether a federal tax debt certification was erroneous?',
      answers: [
        'Tax Court or federal district court',
        'Tax Court or Court of Federal Claims',
        'District court or bankruptcy court',
        'State tax court or court of appeals',
      ],
      correct: 0,
      why: 'Section 7345 allows review in Tax Court or a U.S. district court of certification or failure to reverse it.',
      hint: 'Focus on review of certification itself.',
      cite: 's7345',
      type: 'scenario',
      difficulty: 3,
    },
  ],
  sources: {
    csed: ['IRS Collection Periods', 'https://www.irs.gov/filing/time-irs-can-collect-tax'],
    s6343: ['26 U.S.C. §6343 · Release of Levy', 'https://www.law.cornell.edu/uscode/text/26/6343'],
    s6161: ['IRC §6161', 'https://www.law.cornell.edu/uscode/text/26/6161'],
    f1127: ['Form 1127 Instructions', 'https://www.irs.gov/pub/irs-pdf/f1127.pdf'],
    cnc: [
      'Temporary Collection Delay',
      'https://www.irs.gov/businesses/small-businesses-self-employed/temporarily-delay-the-collection-process',
    ],
    rp2440: [
      'Revenue Procedure 2024-40 · 2025 Inflation Adjustments',
      'https://www.irs.gov/pub/irs-drop/rp-24-40.pdf',
    ],
    s7345: ['IRC §7345', 'https://www.law.cornell.edu/uscode/text/26/7345'],
    passport: [
      'IRM 5.19.25 · Passport Certification',
      'https://www.irs.gov/irm/part5/irm_05-019-025',
    ],
    p594: [
      'Publication 594 · The IRS Collection Process',
      'https://www.irs.gov/pub/irs-pdf/p594.pdf',
    ],
  },
}
