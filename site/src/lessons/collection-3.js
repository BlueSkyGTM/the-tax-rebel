export default {
  terms: [
    [
      'Installment Agreement',
      'An arrangement to pay a balance in scheduled installments while interest and applicable penalties continue.',
    ],
    [
      'Guaranteed Installment Agreement',
      'An agreement the IRS must accept under §6159(c) when the tax owed is $10,000 or less and the other conditions are met.',
    ],
    [
      'Streamlined Installment Agreement',
      'The 2025 Form 9465 route for certain balances up to $50,000 that fit both the payment method and payoff deadlines.',
    ],
    [
      'Offer in Compromise (OIC)',
      'An agreement under §7122 to settle a tax debt for less than the full amount, filed on Form 656.',
    ],
    [
      'Reasonable Collection Potential (RCP)',
      'The amount the IRS believes it could collect: the taxpayer’s net equity in assets plus a set number of months of future disposable income.',
    ],
  ],
  sections: [
    [
      1,
      'How Long Will Full Payment Take?',
      'Start with cash the taxpayer can actually use. A household can have $1,000 left after rent and food but only $350 after transportation, medical costs and current tax payments. A plan based on the first number can create a second tax debt next April. Check the next estimated payment and withholding before committing the entire surplus.',
      'For an individual who can pay in full within 180 days, a short-term plan avoids an installment setup fee. Interest and applicable penalties continue. Check which source the question names. The July 2024 Form 9465 instructions used for this course allow online applications at $100,000 or less. The current IRS online application page says less than $100,000 in combined tax, penalties and interest. For a live case at exactly $100,000, verify eligibility with the IRS before promising online access.',
      'The guaranteed agreement under §6159(c) uses a different balance. Take the individual income tax alone, excluding penalties and interest. It must be $10,000 or less. Establish that the taxpayer cannot pay in full when due and will pay in full within three years and comply during the agreement. For the five preceding tax years check income tax filings, required payments and prior income tax installment agreements. Check both spouses on a joint liability.',
      'For example, a $9,800 income tax balance with $1,400 in additions still passes the dollar test. The additions still have to be paid. Dividing just $9,800 by 36 would understate the proposed monthly amount even before future interest. A prior agreement within the five-year window can remove the guarantee while leaving another payment plan possible.',
    ],
    [
      1,
      'When Does the Payment Method Matter?',
      'Use the Form 9465 instructions in effect for the 2025 exam year. The streamlined route generally covers an individual with an assessed balance through $25,000. From $25,001 through $50,000, an individual or out-of-business sole proprietor needs direct debit or payroll deduction for that route. The proposed payments must satisfy the balance within 72 months or by the collection expiration date, whichever comes first. Do not apply these individual terms automatically to a business with payroll tax liabilities.',
      'At $25,000, a check can fit. Add a dollar and ask about the payment method again. If a balance over $50,000 remains on the Form 9465 request, attach Form 433-F. A smaller balance can also require financial disclosure if the proposed payment is too low. For a partial-payment agreement, provide a financial statement and support the expenses. The IRS can review the arrangement and adjust payments as circumstances change.',
      'Price the application separately. For direct debit, online setup costs $22 compared with $107 by phone, mail or in person. For other ordinary methods the comparison is $69 online against $178 otherwise. A payroll deduction agreement on Form 2159 normally costs $178, even though it meets the upper tier’s payment-method requirement. A qualifying low-income individual pays no setup fee for direct debit. Otherwise check the $43 reduced fee and possible reimbursement on completion when electronic debit is unavailable.',
    ],
    [
      3,
      'Can the Taxpayer Fund a Settlement?',
      'For a genuine liability dispute, use Form 656-L and explain why the assessed tax is wrong. A liability-only offer has no application fee or initial payment. For an ordinary collectibility offer check required returns, estimated payments and current deposits where applicable. Resolve an open bankruptcy before applying. A qualifying individual who certifies low income can avoid the usual $205 application fee and initial and ongoing payments during review.',
      'On the ordinary individual worksheet, first find net realizable equity after the permitted adjustments. Then subtract allowable monthly expenses from income. With enough time left to collect, add 12 months of the remaining income for a lump-sum offer or 24 months for a periodic offer. Check the remaining collection period if it is shorter. The calculated figure is a starting point for review. The IRS can question values, expenses and how the taxpayer will fund the offer.',
      'Compare the cost of being wrong. A rejected offer generally allows a 30-day appeal. A returned offer, such as one returned for missing required filings, ordinarily has no rejection appeal. Correct the defect. An offer that remains undecided for 24 months from receipt is generally deemed accepted under §7122(f). Exclude time the underlying liability is disputed in court. A returned or withdrawn offer is no longer waiting for a decision.',
      'After acceptance, calendar the promised payments and five years of filing and payment compliance. Default can restore the original liability less applicable payments. A client who can afford the initial 20% only by using money reserved for current taxes may be proposing a settlement that fails before it starts.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Choose the Agreement and the Fee',
        kind: 'The Basic Case',
        setup:
          'Dana, an individual, owes $38,000 in total and can pay $700 a month. She has filed every return and wants to apply online. The collection period has eight years left. Including projected accruals, the proposed schedule would pay off $46,200.',
        steps: [
          [
            'Rule out a short-term plan',
            '$38,000 in 180 days would need about $6,300 a month.',
            'Long-term plan needed',
          ],
          [
            'Check the streamlined limit',
            '$38,000 is between $25,001 and $50,000.',
            'Direct debit or payroll deduction required',
          ],
          [
            'Check both deadlines',
            '$46,200 ÷ $700 = 66 payments. The earlier limit is 72 months.',
            'Six months to spare',
          ],
          ['Price it', 'Online with direct debit.', '$22 setup fee, no Form 433-F'],
        ],
        answer:
          'The projection fits the 2025 streamlined rules with direct debit. The setup fee is separate from the debt. If only 54 months remained before expiration, the same monthly payment would fall short.',
      },
    ],
    [
      3,
      {
        title: 'Compute the Minimum Offer',
        kind: 'Exam Twist',
        setup:
          'Marco owes $62,000. His Form 433-A (OIC) shows $5,500 of net equity in assets after the form’s allowances, and $300 a month of income left after allowable living expenses. He has filed all returns and is current on estimated payments. Assume no low-income certification, at least 24 months left to collect and no other adjustments.',
        steps: [
          [
            'Choose the ground',
            'He can never pay $62,000 before the collection deadline at $300 a month.',
            'Doubt as to collectibility',
          ],
          ['Lump-sum minimum', '$5,500 + ($300 × 12).', '$9,100'],
          ['Periodic minimum', '$5,500 + ($300 × 24).', '$12,700'],
          ['Money with a lump-sum application', '20% of $9,100, plus the fee.', '$1,820 + $205'],
        ],
        answer:
          'Marco sends $2,025 with the lump-sum application. Only $1,820 goes toward the proposed settlement. If accepted, pay the remaining $7,280 in at most five payments within five months of acceptance. Check funding before choosing the smaller offer.',
      },
    ],
  ],
  rules: [
    [
      'Short-term plan',
      'Up to 180 days, no setup fee. The exam-year instructions say $100,000 or less online.',
      'i9465',
    ],
    [
      'Live online application',
      'The online service currently specifies less than $100,000 for short-term plans.',
      'plans',
    ],
    [
      'Guaranteed agreement',
      'Individual income tax up to $10,000, five-year history, full payment within three years',
      's6159',
    ],
    [
      'Streamlined for an individual',
      'Through $25,000, or $25,001–$50,000 by direct debit or payroll deduction',
      'i9465',
    ],
    ['Payoff period', 'Earlier of 72 months and collection expiration', 'i9465'],
    ['Financial disclosure', 'Attach Form 433-F above $50,000 on the request', 'i9465'],
    ['Direct debit', '$22 online or $107 otherwise', 'i9465'],
    ['Other methods', '$69 online or $178 otherwise. Payroll deduction normally $178', 'i9465'],
    ['Qualifying low income', 'Direct debit waived, otherwise $43 reduced fee', 'i9465'],
    [
      'Timely filed individual return',
      'Generally 0.25% per month while the approved agreement is in effect',
      'pay',
    ],
    [
      'lump-sum offer',
      '$205 fee plus 20% down. Balance in up to five payments within five months',
      'oic',
    ],
    ['Future income', 'Ordinarily 12 months for lump sum or 24 for periodic', 'f656b'],
    ['Deemed acceptance', '24 months from receipt, excluding qualifying court disputes', 's7122'],
    ['After acceptance', 'Five years of filing and payment compliance', 'oicFaq'],
  ],
  questions: [
    {
      prompt:
        'Which form does an individual file to request an installment agreement when not applying online?',
      answers: ['Form 9465', 'Form 656', 'Form 433-D', 'Form 9423'],
      correct: 0,
      why: 'Form 9465 is the installment agreement request. Form 656 is an offer, Form 9423 a collection appeal, and Form 433-D the agreement document the IRS uses once terms are set.',
      hint: 'This form’s instructions also list the setup fees.',
      cite: 'i9465',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt: 'Sam can pay his $41,000 balance in full within 5 months. Which option fits best?',
      answers: [
        'A guaranteed agreement',
        'A short-term plan with no setup fee',
        'A streamlined agreement by payroll deduction',
        'An offer in compromise',
      ],
      correct: 1,
      why: 'Sam can pay within 180 days, so the short-term plan avoids an installment setup fee.',
      hint: 'Check the 180-day window first.',
      cite: 'i9465',
      type: 'scenario',
      difficulty: 1,
    },
    {
      prompt:
        'Lia cannot pay her $9,200 individual income tax and $1,300 of additions in full when due. She meets the five-year compliance and agreement-history tests and agrees to pay everything in three years and stay current. Is the agreement guaranteed?',
      answers: [
        'No, the total of $10,500 is over the limit',
        'Yes, the tax owed is $10,000 or less',
        'Only if she pays by direct debit',
        'Only if she files Form 433-F',
      ],
      correct: 1,
      why: 'The $10,000 test counts only income tax. The other conditions, including inability to pay now, are also satisfied.',
      hint: 'Which parts of the balance does the guaranteed limit count?',
      cite: 's6159',
      type: 'scenario',
      difficulty: 3,
    },
    {
      prompt:
        'An individual owes $36,000 and wants a streamlined agreement without a financial statement. What else is required?',
      answers: [
        'Payment of a $205 fee by mail',
        'Direct debit or payroll deduction',
        'Payment within 36 months',
        'An Appeals conference',
      ],
      correct: 1,
      why: 'For balances of $25,001 to $50,000, an individual must agree to direct debit or payroll deduction to use the streamlined agreement.',
      hint: '$36,000 sits in the upper streamlined band.',
      cite: 'i9465',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'What is the setup fee for an installment agreement requested online with direct debit by a taxpayer who is not low income?',
      answers: ['$0', '$22', '$69', '$107'],
      correct: 1,
      why: 'Online with direct debit is $22. Online without direct debit is $69, and direct debit by phone, mail or in person is $107.',
      hint: 'Online and direct debit is the cheapest paid option.',
      cite: 'i9465',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'A low-income taxpayer requests an agreement by mail and will pay by check. What setup fee applies?',
      answers: ['$0', '$43', '$69', '$178'],
      correct: 1,
      why: 'Low-income taxpayers pay $43 when they do not use direct debit. The fee is waived only with direct debit.',
      hint: 'The waiver needs direct debit.',
      cite: 'i9465',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'While an individual’s installment agreement is in effect and the return was filed on time, what monthly failure-to-pay penalty rate applies?',
      answers: ['0.25%', '0.5%', '1%', 'No penalty applies'],
      correct: 0,
      why: 'The failure-to-pay penalty drops from 0.5% to 0.25% a month while the agreement is in effect, if the return was filed on time.',
      hint: 'The agreement halves the usual rate.',
      cite: 'pay',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt:
        'With $8,000 net realizable equity and $250 monthly disposable income, what does the ordinary lump-sum offer worksheet produce? Assume at least 24 months remain to collect.',
      answers: ['$8,000', '$11,000', '$14,000', '$8,250'],
      correct: 1,
      why: 'Lump-sum offers use 12 months of future income. Here $8,000 + ($250 × 12) = $11,000. Using 24 months gives $14,000, the periodic minimum.',
      hint: 'Match the number of months to the payment option.',
      cite: 'f656b',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'Which form is used for an offer in compromise based solely on doubt as to liability?',
      answers: ['Form 656', 'Form 656-L', 'Form 433-A (OIC)', 'Form 12153'],
      correct: 1,
      why: 'Doubt as to liability offers use Form 656-L. Collectibility and effective tax administration offers use Form 656 with financial statements.',
      hint: 'The form number ends in a letter for liability.',
      cite: 'f656b',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'The IRS returns Ben’s offer because he had not filed a required return. What can he do?',
      answers: [
        'Appeal to the Independent Office of Appeals within 30 days',
        'Request a Collection Due Process hearing',
        'Nothing by appeal. He must file the return and submit a new offer',
        'Wait 2 years for deemed acceptance',
      ],
      correct: 2,
      why: 'A returned offer, unlike a rejected one, carries no appeal right. Ben must fix the problem and resubmit.',
      hint: 'Returned and rejected offers have different rights.',
      cite: 'f656b',
      type: 'scenario',
      difficulty: 3,
    },
    {
      prompt:
        'After an offer is accepted, how long must the taxpayer stay compliant with filing and payment requirements?',
      answers: ['1 year', '3 years', '5 years', 'Until the original collection deadline'],
      correct: 2,
      why: 'The offer terms require 5 years of compliance from the acceptance date.',
      hint: 'It is longer than the assessment period.',
      cite: 'oicFaq',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt: 'Each of the following is a ground for an offer in compromise EXCEPT:',
      answers: [
        'Doubt as to collectibility',
        'Doubt as to liability',
        'Effective tax administration',
        'Reasonable cause',
      ],
      correct: 3,
      why: 'Reasonable cause is a ground for penalty relief, not an offer. The other three are the offer grounds.',
      hint: 'One answer belongs to penalty abatement.',
      cite: 'f656b',
      type: 'except',
      difficulty: 2,
    },
  ],
  sources: {
    csed: ['IRS Collection Periods', 'https://www.irs.gov/filing/time-irs-can-collect-tax'],
    plans: [
      'Online Payment Plans',
      'https://www.irs.gov/payments/online-payment-agreement-application',
    ],
    s6159: [
      '26 U.S.C. §6159 · Installment Agreements',
      'https://www.law.cornell.edu/uscode/text/26/6159',
    ],
    i9465: [
      'Form 9465 Instructions (Rev. July 2024)',
      'https://www.irs.gov/pub/irs-prior/i9465--2024.pdf',
    ],
    pay: ['Failure to Pay', 'https://www.irs.gov/payments/failure-to-pay-penalty'],
    oic: ['Offer in Compromise', 'https://www.irs.gov/payments/offer-in-compromise'],
    f656b: ['Form 656-B · Offer Worksheet', 'https://www.irs.gov/pub/irs-pdf/f656b.pdf'],
    s7122: ['26 U.S.C. §7122 · Compromises', 'https://www.law.cornell.edu/uscode/text/26/7122'],
    oicFaq: [
      'Offer in Compromise FAQs',
      'https://www.irs.gov/businesses/small-businesses-self-employed/offer-in-compromise-faqs',
    ],
    p594: [
      'Publication 594 · The IRS Collection Process',
      'https://www.irs.gov/pub/irs-pdf/p594.pdf',
    ],
  },
}
