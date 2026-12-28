export default {
  terms: [
    ['Cash Method', 'An accounting method that generally reports income when received and expenses when paid.'],
    ['Constructive Receipt', 'Income treated as received when it is credited or available without substantial restriction.'],
    ['Accrual Method', 'An accounting method that generally reports income when the right to it is fixed and expenses when liabilities are incurred.'],
    ['All Events Test', 'A timing test that asks whether the right to income or fact of liability is fixed and its amount can be determined.'],
    ['Economic Performance', 'A requirement that generally ties an accrued deduction to actual performance, use, or payment.'],
  ],
  sections: [
    [
      1,
      'Locate Receipt Under the Cash Method',
      'A cash-method taxpayer generally reports income in the year it actually or constructively receives it. Receipt can be cash, property, or services. A valid check received before year end generally belongs to that year even if deposited later. A check still in transit and unavailable to the taxpayer generally has not been received just because the payer mailed it before year end.',
      'Constructive receipt applies when income is credited to the taxpayer’s account or made available without substantial restriction. A taxpayer cannot choose a later year merely by leaving an available payment uncollected. By contrast, funds subject to a substantial limitation are not constructively received. Identify who controls the money, whether the taxpayer can demand it, and whether a meaningful restriction prevents access.',
      'A genuine loan is not income merely because the business receives cash; the repayment obligation matters. A refundable deposit that remains under the customer’s control can also differ from a prepayment the business may keep. Barter is measured by the fair value of property or services received, even though no cash changes hands. Analyze any related deduction separately from the income inclusion.',
    ],
    [
      2,
      'Fix Income and Expense Under Accrual Rules',
      'For accrual income, all events must have occurred that fix the right to receive income, and the amount must be determinable with reasonable accuracy. If an applicable financial statement includes the income earlier, the tax all-events test generally cannot be treated as met later, subject to statutory exceptions. An invoice date alone does not control when the taxpayer completed performance and earned an unconditional fee.',
      'Accrual deductions have a separate timing test. The fact of liability must be fixed, the amount reasonably determinable, and economic performance must have occurred. For a service expense, economic performance generally occurs as the vendor performs. A signed contract and fixed price do not ordinarily allow a deduction for work the vendor will perform later.',
      'Certain eligible advance payments may use a limited deferral method under section 451(c), subject to the statutory and regulatory requirements. This is not a general permission to postpone completed income. Also check section 267 when an accrual taxpayer owes an expense to a related cash-method payee; the deduction may wait until the payee includes the item. Test ownership and attribution before matching the years.',
    ],
    [
      3,
      'Check the Recurring Item Exception',
      'A recurring item can sometimes be treated as incurred before economic performance occurs, but only after the all-events test is met and the liability meets the other conditions. The item must recur, the taxpayer must consistently apply the treatment, and it must either be immaterial or produce a better match against income in the year accrued. The exception does not apply to specified workers’ compensation and tort liabilities or to tax shelters.',
      'Economic performance must occur by the earlier of the timely return filing date, including extensions, or eight and one-half months after year end. If the vendor performs after that point, the exception does not place the expense in the earlier year. The exception also does not override a separate related-party matching rule or a statutory requirement that payment occur before a deduction is allowed.',
      'For a year-end review, separate the questions. First determine whether the taxpayer uses cash or accrual accounting. Then identify actual receipt or the fixed right to income. For deductions, establish the liability and amount, locate economic performance, and only then test an available exception. This sequence prevents an invoice, check date, or contract signature from being mistaken for the complete timing analysis.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Place a Check in the Correct Year',
        kind: 'The Basic Case',
        setup: 'A cash-method writer receives an unrestricted $4,000 check on December 28 and deposits it on January 4. The check is valid and not subject to a restriction.',
        steps: [
          ['Identify the method', 'The writer uses the cash method.', 'Receipt controls'],
          ['Find actual receipt', 'The writer received the check on December 28.', 'December receipt'],
          ['Ignore the deposit date', 'A later deposit does not change the date received.', 'Include $4,000 in December year'],
        ],
        answer: 'The $4,000 is generally included in the year the writer received the check, not the year it was deposited.',
      },
    ],
    [
      2,
      {
        title: 'Separate an Earned Fee From Future Work',
        kind: 'Exam Twist',
        setup: 'An accrual consultant completes a $14,000 engagement in December and invoices in January. The consultant also signs a $3,000 contract for vendor work that will occur in February.',
        steps: [
          ['Test the fee right', 'The consultant completed the work and has an unconditional right to the stated fee.', '$14,000 income fixed in December'],
          ['Test the vendor liability', 'The fixed contract price alone does not establish economic performance.', '$3,000 not yet deductible'],
          ['Place each item', 'Use the income all-events test and the expense performance test separately.', 'Income in December; expense after performance'],
        ],
        answer: 'The fee is generally accrued in December. The vendor cost generally waits until the vendor performs, absent an applicable exception.',
      },
    ],
  ],
  rules: [
    ['Cash-method receipt', 'Report income actually or constructively received', 'p538', 'include in your gross income all items of income you actually or constructively received'],
    ['Constructive receipt', 'Income available without substantial restriction is received', 's451', 'actually or constructively received'],
    ['Accrual income test', 'Right fixed and amount reasonably accurate', 's451', 'all the events have occurred which fix the right to receive such income and the amount ... can be determined with reasonable accuracy'],
    ['Expense liability test', 'Fact of liability and amount fixed; economic performance required', 's461', 'all events have occurred which determine the fact of liability and the amount ... can be determined with reasonable accuracy'],
    ['Recurring item deadline', 'Economic performance by earlier of timely filing or 8½ months after year end', 's461', 'within the shorter of ... a reasonable period ... or ... 8½ months after the close'],
    ['Related payee matching', 'Deduction can wait until related payee includes the amount', 's267', 'a deduction shall be allowed ... only when such amount is includible in the gross income of the person to whom the payment is made'],
  ],
  questions: [
    { prompt: 'When does a cash-method taxpayer generally report a valid check received before year end?', answers: ['The year received', 'The year deposited', 'The year the check clears', 'The year the invoice is mailed'], correct: 0, why: 'Actual receipt controls for the cash method; a later deposit does not move the income.', hint: 'Separate receiving the check from depositing it.', cite: 'p538', type: 'recall', difficulty: 1 },
    { prompt: 'What fixes the right to income for an accrual taxpayer under the all-events test?', answers: ['Right fixed; amount reasonably determinable', 'The invoice is printed and entered in the accounting system', 'The customer has paid cash', 'The books are closed'], correct: 0, why: 'Section 451 uses the fixed-right and reasonable-accuracy tests.', hint: 'Check both the right and the amount.', cite: 's451', type: 'recall', difficulty: 2 },
    { prompt: 'What is generally needed before an accrual taxpayer deducts a service liability?', answers: ['Economic performance', 'A signed contract only', 'A customer deposit', 'A shareholder vote'], correct: 0, why: 'The deduction generally waits for economic performance, such as the service provider’s performance.', hint: 'The vendor must generally do the work.', cite: 's461', type: 'recall', difficulty: 2 },
    { prompt: 'All of these items generally belong in cash-method income when received EXCEPT:', answers: ['A bona fide loan with a repayment obligation', 'Cash payment for completed work', 'Property received in barter', 'A valid check available to the taxpayer'], correct: 0, why: 'Loan principal is not income when it creates a genuine obligation to repay.', hint: 'Check whether the funds must be returned.', cite: 'p538', type: 'except', difficulty: 2 },
    { prompt: 'All of these are required for the recurring item exception EXCEPT:', answers: ['The item is recurring and consistently treated', 'The all-events test is met', 'Economic performance occurs by the statutory deadline', 'The taxpayer can ignore economic performance for any liability'], correct: 3, why: 'The exception has limited conditions and does not apply to every liability.', hint: 'This exception is narrow and conditional.', cite: 's461', type: 'except', difficulty: 3 },
    { prompt: 'A cash-method writer receives an unrestricted $4,000 check on December 28 and deposits it January 4. What is the usual inclusion year?', answers: ['December receipt year', 'January deposit year', 'The next tax year after clearance', 'The contract signing year'], correct: 0, why: 'The writer actually received the check in December, so the later deposit does not change the year.', hint: 'Use the actual receipt date.', cite: 'p538', type: 'calculation', difficulty: 1 },
    { prompt: 'An accrual consultant completes $14,000 of work in December and invoices in January. When is the income generally fixed?', answers: ['December', 'January', 'When paid', 'At the next year end'], correct: 0, why: 'The work is complete and the unconditional fee is fixed in December.', hint: 'The invoice date does not undo completed performance.', cite: 's451', type: 'calculation', difficulty: 2 },
    { prompt: 'A customer gives a refundable deposit that remains under the customer’s control. What should the cash-method business determine?', answers: ['Whether it is income or a refundable liability', 'Whether the deposit is automatically a loan', 'Whether it creates a capital loss', 'Whether it is a wage payment'], correct: 0, why: 'A refundable deposit under customer control can remain a liability rather than income.', hint: 'Check whether the business may keep the deposit.', cite: 'p538', type: 'scenario', difficulty: 2 },
    { prompt: 'An accrual business agrees in December to pay a vendor for work that will occur in February. No exception applies. When is the deduction generally allowed?', answers: ['After the vendor performs', 'When the contract is signed', 'When the invoice is issued', 'When the customer pays'], correct: 0, why: 'Economic performance for a service liability generally occurs as the vendor performs.', hint: 'The work has not happened yet.', cite: 's461', type: 'scenario', difficulty: 2 },
    { prompt: 'An accrual taxpayer owes an expense to a related cash-method person. What additional timing rule should be checked?', answers: ['The deduction may wait until the payee includes the income', 'The expense is always deductible when invoiced', 'The cash-method payee must use accrual accounting', 'The payment becomes an S corporation distribution'], correct: 0, why: 'Section 267 can match the deduction with the related payee’s income inclusion.', hint: 'Compare the payor and payee methods.', cite: 's267', type: 'scenario', difficulty: 3 },
  ],
  sources: {
    p538: ['Publication 538 · Accounting Periods and Methods', 'https://www.irs.gov/pub/irs-pdf/p538.pdf'],
    s451: ['26 U.S.C. §451 · General Rule for Taxable Year of Inclusion', 'https://www.law.cornell.edu/uscode/text/26/451'],
    s461: ['26 U.S.C. §461 · General Rule for Taxable Year of Deduction', 'https://www.law.cornell.edu/uscode/text/26/461'],
    s267: ['26 U.S.C. §267 · Related Taxpayer Timing Rules', 'https://www.law.cornell.edu/uscode/text/26/267'],
  },
}
