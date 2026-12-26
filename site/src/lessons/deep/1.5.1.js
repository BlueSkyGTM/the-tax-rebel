export default {
  terms: [
    ['Information Return', 'A form a payer sends to report payments or other tax information to the IRS and recipient.'],
    ['Form 1099-K', 'A report of payment-card or third-party network transactions, generally showing gross payment amounts before adjustments.'],
    ['Backup Withholding', 'Federal income tax a payer must withhold from specified payments when an identification or reporting condition applies.'],
    ['Assessment Period', 'The period during which the IRS may generally assess additional tax for a filed return.'],
    ['Tax Basis', 'A taxpayer’s investment in property used to determine gain, loss, depreciation, or other tax consequences.'],
  ],
  sections: [
    [
      1,
      'Map Each Information Return to the Transaction',
      'For 2025, business payments of at least $600 for nonemployee services generally require Form 1099-NEC, subject to exceptions. Many rents and prizes are reported on Form 1099-MISC at $600; royalties commonly use a $10 threshold. Interest and ordinary dividends often have a $10 reporting threshold. These thresholds control payer reporting, not whether the recipient must report income. Taxable income can exist even when no form arrives.',
      'Form W-9 gives a payer the payee’s name and taxpayer identification number. If a payee fails to provide correct information, backup withholding may apply to covered payments. A Form 1099 reports information but does not determine the recipient’s final taxable amount. Reconcile the form to invoices, deposits, returns, basis, and expense records before placing an amount on the return.',
      'A Form 1099-K can include gross amounts before processor fees, refunds, chargebacks, or personal transfers. Reconcile each reporting channel to the underlying sale or service and remove duplicate reporting without omitting taxable income. A payment card transaction has no comparable minimum reporting threshold. Third-party settlement organizations generally use the $20,000 and 200-transaction test for 2025. Personal reimbursements and gifts are not business income merely because a platform reports them.',
    ],
    [
      2,
      'Respond to a Mismatch With Evidence',
      'A CP2000 notice is a proposed adjustment based on information returns that do not match the filed return. It is not a tax bill or assessment by itself. Compare each proposed item with the return, payer forms, books, bank records, basis, and expenses. Request a corrected information return when the payer made an error, and respond by the deadline shown on the notice with a clear explanation and supporting evidence.',
      'For a Form 1099-K, report the taxable result of the transactions rather than automatically treating the gross form total as income. A personal item sold at a loss generally does not create a deductible loss, while a personal item sold at a gain can create taxable capital gain. Business receipts remain reportable even below the payer threshold. Explain amounts included in error or duplicate amounts using the return’s designated reporting treatment.',
      'Keep a reconciliation that ties gross reported amounts to deposits, fees, refunds, returns, and taxable receipts. For example, a processor may report $28,400, retain $900 in fees, and process $500 in refunds. The deposit is $27,000, but the return still needs to reflect gross sales and separately account for eligible fees and refunds. Deduct each expense or adjustment once and preserve the transaction detail.',
    ],
    [
      3,
      'Retain Records Through the Applicable Period',
      'The IRS generally has three years to assess additional tax after a timely filed return, with different start dates for late returns. If more than 25% of gross income is omitted, the assessment period can extend to six years. Fraud or failure to file can leave the period open. Keep income, deduction, and credit support through the applicable period, and retain records longer when another tax rule still depends on them.',
      'Basis records can remain relevant well beyond the year an asset was purchased. Keep the purchase invoice, improvement costs, depreciation records, and exchange or gift records until the limitations period expires for the year of taxable disposition. For employment taxes, keep required records at least four years after the tax becomes due or is paid, whichever is later. A return copy alone may not establish basis, payment, or the character of a transaction.',
      'Separate permanent or long-lived basis records from ordinary annual receipts. Maintain an index by tax year, asset, payer, and return line so a notice response can locate the evidence quickly. Retain Forms W-2 and 1099, bank statements, invoices, basis schedules, and proof of tax payments. Apply any special retention period for a refund claim, employment tax, property, or open assessment issue before discarding records.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Reconcile a Payment Processor Statement',
        kind: 'The Basic Case',
        setup: 'A seller’s Form 1099-K reports $28,400 in gross payments. The processor retained $900 in fees and processed $500 in customer refunds. The seller received $27,000 in deposits.',
        steps: [
          ['Start with reported gross', 'Use the 1099-K amount as the reconciliation starting point.', '$28,400'],
          ['Identify adjustments', 'Separate processor fees and customer refunds.', '$900 fees and $500 refunds'],
          ['Tie to deposits', 'Subtract fees and refunds from gross.', '$28,400 − $900 − $500 = $27,000'],
          ['Report transaction results', 'Include taxable sales and claim eligible adjustments once.', 'Do not report the form total as net profit'],
        ],
        answer: 'The deposits reconcile to $27,000. The return should reflect taxable transactions and separately account for eligible fees and refunds without duplicating items.',
      },
    ],
    [
      3,
      {
        title: 'Keep Basis Documents Through the Sale Year',
        kind: 'Exam Twist',
        setup: 'A building bought in 2008 is sold in 2025. The taxpayer has an old purchase invoice, improvement receipts, and depreciation schedules that support adjusted basis.',
        steps: [
          ['Identify the relevant return', 'The records affect gain on the 2025 disposition.', '2025 sale return'],
          ['Calculate adjusted basis', 'Use purchase cost, improvements, and depreciation.', 'Retain all basis components'],
          ['Determine retention endpoint', 'Keep records until the sale-year limitations period expires.', 'Do not discard in 2008'],
        ],
        answer: 'The purchase and improvement records remain relevant to the 2025 gain calculation and should be kept through the limitations period for the disposition return.',
      },
    ],
  ],
  rules: [
    ['2025 NEC reporting threshold', '$600 for reportable nonemployee services', 'i1099', 'at least $600 during the year in nonemployee compensation'],
    ['2025 MISC reporting thresholds', '$600 generally; $10 for royalties', 'i1099', '$600 or more, except $10 or more for royalties'],
    ['2025 third-party 1099-K threshold', 'More than $20,000 and more than 200 transactions', 'i1040', 'more than $20,000 and the total number of your transactions is more than 200'],
    ['General assessment period', 'Three years', 'p17', 'File a return and (2), (3), and (4) don’t apply to you, 3 years.'],
    ['Substantial omission period', 'Six years when omitted income exceeds 25% of reported gross income', 'p17', 'Don’t report income that you should and it is more than 25% of the gross income shown on your return, 6 years.'],
    ['Employment tax records', 'At least four years after due or paid, whichever is later', 'p15', 'Keep all records of employment taxes for at least 4 years.'],
  ],
  questions: [
    { prompt: 'What form generally reports business nonemployee compensation for 2025?', answers: ['Form 1099-NEC', 'Form 1099-K', 'Form 1099-INT', 'Form 1098-T'], correct: 0, why: 'Form 1099-NEC generally reports qualifying nonemployee service payments.', hint: 'It is the nonemployee compensation form.', cite: 'i1099', type: 'recall', difficulty: 1 },
    { prompt: 'What are the 2025 third-party settlement organization Form 1099-K thresholds?', answers: ['More than $20,000 and more than 200 transactions', '$600 and more than 200 transactions', '$20,000 or more and 200 transactions', 'More than $5,000 with no transaction test'], correct: 0, why: 'For 2025 the third-party network test requires both more than $20,000 and more than 200 transactions.', hint: 'Both tests must be exceeded.', cite: 'i1040', type: 'recall', difficulty: 1 },
    { prompt: 'What is the general IRS assessment period for a timely filed return?', answers: ['Three years', 'One year', 'Six years', 'Ten years'], correct: 0, why: 'The general assessment period is three years, subject to exceptions.', hint: 'It is the ordinary limitation period.', cite: 'p17', type: 'recall', difficulty: 1 },
    { prompt: 'All of these statements about Form 1099-K are correct except:', answers: ['Every amount on Form 1099-K is taxable business income', 'The form may show gross payments before fees', 'Personal gifts should not be reported as business income', 'A personal sale at a gain may create taxable capital gain'], correct: 0, why: 'The form reports gross payment information and can include personal or erroneous amounts that require reconciliation.', hint: 'Classify each transaction before reporting.', cite: 'i1040', type: 'except', difficulty: 2 },
    { prompt: 'All of these records generally can be discarded after the purchase year closes except:', answers: ['Property basis records for an asset not yet sold', 'A routine receipt after its applicable limitation period', 'A duplicate copy with no remaining tax relevance', 'An annual form after its record period ends'], correct: 0, why: 'Basis records remain relevant until the property is disposed of and the later limitations period expires.', hint: 'The record affects a future disposition.', cite: 'p17', type: 'except', difficulty: 2 },
    { prompt: 'A processor reports $28,400, keeps $900 in fees, and refunds $500. What deposits remain?', answers: ['$27,000', '$28,400', '$27,500', '$26,100'], correct: 0, why: '$28,400 − $900 − $500 = $27,000.', hint: 'Subtract both fees and refunds.', cite: 'i1040', type: 'calculation', difficulty: 1 },
    { prompt: 'A taxpayer omitted $30,000, which is more than 25% of gross income shown on the return. What assessment period generally applies?', answers: ['Six years', 'Three years', 'Four years', 'No assessment period'], correct: 0, why: 'An omission exceeding 25% of reported gross income generally extends the period to six years.', hint: 'Use the substantial omission exception.', cite: 'p17', type: 'calculation', difficulty: 2 },
    { prompt: 'A building bought in 2008 is sold in 2025. When may the taxpayer generally discard basis records?', answers: ['After the sale return’s limitations period ends', 'After the 2008 return’s limitations period ends', 'When depreciation starts', 'At closing'], correct: 0, why: 'Purchase and improvement records support basis for the sale and must be kept through the disposition year’s period.', hint: 'Tie the documents to the year of sale.', cite: 'p17', type: 'calculation', difficulty: 2 },
    { prompt: 'A contractor earns $490 in cash and receives no information return. How much business income is generally reported?', answers: ['$490', '$0', '$600', 'Only the amount over $600'], correct: 0, why: 'The payer’s information return threshold does not exclude income from the recipient’s return.', hint: 'Separate reporting paperwork from income inclusion.', cite: 'i1099', type: 'scenario', difficulty: 2 },
    { prompt: 'A Form 1099-K includes a personal reimbursement that was not income. What should the taxpayer do?', answers: ['Reconcile and properly explain the incorrect amount', 'Report it as business income automatically', 'Ignore the entire form', 'Subtract it from wages'], correct: 0, why: 'Reconcile the reported amount to the transaction and use the correct return treatment for the erroneous or personal item.', hint: 'Do not ignore the form or classify it blindly.', cite: 'i1040', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    i1099: ['General Instructions for Certain Information Returns (2025)', 'https://www.irs.gov/pub/irs-prior/i1099gi--2025.pdf'],
    i1040: ['Form 1040 Instructions · 1099-K (2025)', 'https://www.irs.gov/pub/irs-prior/i1040gi--2025.pdf'],
    p17: ['Publication 17 · Your Federal Income Tax (2025)', 'https://www.irs.gov/pub/irs-prior/p17--2025.pdf'],
    p15: ['Publication 15 · Employer’s Tax Guide (2025)', 'https://www.irs.gov/pub/irs-prior/p15--2025.pdf'],
  },
}
