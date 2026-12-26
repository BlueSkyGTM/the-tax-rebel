export default {
  terms: [
    ['Stock Basis', 'A shareholder’s adjusted tax investment in S corporation shares.'],
    ['Debt Basis', 'A shareholder’s adjusted basis in bona fide corporate debt owed directly to that shareholder.'],
    ['Suspended Loss', 'A loss disallowed by a limitation and carried forward under that limitation’s rules.'],
    ['Direct Shareholder Debt', 'A bona fide obligation running from the S corporation to the shareholder who advanced the funds.'],
    ['Net Increase', 'For debt restoration, the amount by which basis-increasing income items exceed specified basis reductions for the year.'],
  ],
  sections: [
    [
      1,
      'Maintain a Separate Basis Schedule for Each Owner',
      'An S corporation’s K-1 reports pass-through items, but it does not decide how much loss a shareholder may deduct. Each shareholder tracks stock basis and debt basis separately. Stock basis generally begins with the cost of purchased stock or the shareholder’s capital contribution, then changes as income, distributions, losses, and other items pass through. The corporation’s balance sheet is not a substitute for the shareholder’s basis records.',
      'Income items, including tax-exempt income, generally increase stock basis. Losses, deductions, distributions, and nondeductible expenses can reduce it. The annual sequence matters: add income items, subtract nondividend distributions, subtract nondeductible noncapital expenses, then subtract losses and deductions. A shareholder may elect a different ordering for the last two categories, subject to the applicable election rules. Basis cannot be reduced below zero.',
      'A shareholder’s direct loan to the S corporation can create debt basis if it is bona fide indebtedness. A bank loan to the corporation does not become the shareholder’s debt basis merely because the owner guarantees it. The shareholder generally needs to make a payment under the guarantee before basis can arise from that payment. Trace who lent the money, who owes it, and whether funds moved through another entity.',
    ],
    [
      2,
      'Apply Losses Against Stock and Then Debt',
      'The shareholder’s aggregate pass-through loss and deduction is limited by the shareholder’s basis in stock and qualifying corporate debt. Use stock basis first. Any remaining amount can use debt basis, but only to the extent the shareholder has basis in bona fide debt running directly to them. Debt basis does not support a nondividend distribution; that distribution is measured against stock basis alone.',
      'Losses that exceed stock and debt basis are suspended under the basis limitation and carried forward with their character. Basis is only the first gate. After calculating the allowable amount at this stage, check the at-risk rules, passive activity rules, and excess business loss limitation where applicable. A loss allowed by the basis test may still be partly or wholly disallowed by a later limitation.',
      'If losses use debt basis, the note’s tax basis can fall below its face amount. A later repayment of reduced-basis debt can produce gain because the shareholder receives more principal than the adjusted debt basis. Keep a separate schedule for each loan and record the debt basis reductions, restorations, and repayments. A shareholder cannot treat the unpaid portion of a corporate bank loan as though it were a direct personal advance.',
    ],
    [
      3,
      'Restore Debt Basis Before Increasing Stock Basis',
      'After losses have reduced debt basis, a later net increase generally restores that debt basis before increasing stock basis. A net increase compares basis-increasing income items with specified decreases for the year. The rule can matter when an S corporation has a profitable year after a shareholder claimed losses against a note. Do not add the full K-1 income to stock basis until any required restoration has been computed.',
      'For example, a shareholder may have a note with a face amount that remains unchanged while its adjusted tax basis has been reduced by claimed losses. If later income restores part of the note basis, that restoration does not change the note’s face amount. A full repayment before basis has been restored can trigger gain. Match each repayment to the debt basis schedule and determine the character under the applicable debt rules.',
      'Form 7203 is used to figure potential limitations on a shareholder’s share of S corporation deductions, credits, and other items. A shareholder generally files it when claiming a loss, receiving a nondividend distribution, disposing of stock, or receiving loan repayment. Even when filing is not required for a year, consistent annual records help preserve the character and amount of losses suspended under the basis limitation.',
    ],
  ],
  examples: [
    [
      2,
      {
        title: 'Use Stock and Direct Debt Basis',
        kind: 'The Basic Case',
        setup: 'A shareholder has $8,000 stock basis, a $10,000 direct shareholder loan with full debt basis, a $25,000 loss, and a separate $100,000 bank loan that the shareholder guaranteed but has not paid.',
        steps: [
          ['Apply stock basis first', 'The loss uses stock basis before debt basis.', '$8,000 allowed against stock basis'],
          ['Use direct debt basis', '$25,000 loss less $8,000 stock basis leaves $17,000.', '$10,000 debt basis available'],
          ['Ignore the unpaid guarantee', 'An unpaid guarantee does not itself create shareholder debt basis.', '$0 basis from the guarantee'],
          ['Suspend the excess', '$25,000 loss less $18,000 total available basis.', '$7,000 suspended'],
        ],
        answer: 'The shareholder passes the basis test for $18,000 and suspends $7,000. The unpaid guarantee does not add basis.',
      },
    ],
    [
      3,
      {
        title: 'Recognize Gain on a Reduced-Basis Note',
        kind: 'Exam Twist',
        setup: 'A shareholder’s note has a $6,000 face amount and $2,000 adjusted debt basis after losses reduced basis. The corporation repays the full principal, and no later income restored basis.',
        steps: [
          ['Identify principal received', 'The corporation repays the full face amount.', '$6,000'],
          ['Find adjusted debt basis', 'Use the note’s reduced basis, not its face amount.', '$2,000'],
          ['Compute excess repayment', '$6,000 repayment less $2,000 debt basis.', '$4,000 potential gain'],
        ],
        answer: 'The repayment exceeds adjusted debt basis by $4,000. Determine the gain’s character under the applicable debt rules.',
      },
    ],
  ],
  rules: [
    ['Income increases stock basis', 'Taxable and tax-exempt income items generally increase stock basis', 's1367', 'basis ... shall be increased ... by the items of income'],
    ['Basis ordering', 'Income first; then distributions; nondeductible expenses; then losses', 'i7203', 'increased for income items ... decreased for distributions ... nondeductible ... expenses ... decreased by ... losses and deductions'],
    ['Loss basis ceiling', 'Loss and deduction items cannot exceed stock plus debt basis', 's1366', 'shall not exceed the sum of the shareholder’s adjusted basis of the stock ... and the shareholder’s adjusted basis of any indebtedness'],
    ['Guarantee basis', 'A guarantee alone does not create debt basis; payment may', 'i7203', 'Loans that a shareholder guarantees or co-signs aren’t part of a shareholder’s loan basis'],
    ['Suspended basis loss', 'Excess loss is treated as incurred in the succeeding tax year', 's1366', 'any loss or deduction which is disallowed ... shall be treated as incurred by the corporation in the succeeding taxable year'],
    ['Debt basis restoration', 'Net increase restores reduced debt basis before stock basis', 's1367', 'shall be applied to restore such reduction in basis before any of it may be used to increase ... basis in the stock'],
  ],
  questions: [
    { prompt: 'What two types of shareholder basis can support an S corporation loss?', answers: ['Stock basis and qualifying debt basis', 'AAA and accumulated E&P', 'Stock basis and guaranteed bank debt', 'Corporate retained earnings and cash'], correct: 0, why: 'The loss limitation generally considers the shareholder’s stock basis and basis in qualifying debt owed directly to them.', hint: 'Track shares and direct loans separately.', cite: 's1366', type: 'recall', difficulty: 1 },
    { prompt: 'Does an unpaid guarantee of a bank loan to the S corporation generally create shareholder debt basis?', answers: ['No', 'Yes, for the full guarantee amount', 'Yes, if the bank reports interest', 'Only when the corporation has profit'], correct: 0, why: 'A guarantee alone does not create debt basis; a payment under the guarantee can change the analysis.', hint: 'Ask whether the shareholder actually paid.', cite: 'i7203', type: 'recall', difficulty: 2 },
    { prompt: 'What generally happens to a later net increase after losses reduced debt basis?', answers: ['Restore debt basis first', 'Increase stock basis first', 'Create a new loan automatically', 'Erase suspended losses immediately'], correct: 0, why: 'Section 1367 applies a later net increase to restore reduced debt basis before stock basis.', hint: 'Restore the amount previously reduced.', cite: 's1367', type: 'recall', difficulty: 2 },
    { prompt: 'All of these are stock basis decreases in the normal order EXCEPT:', answers: ['Nondividend distributions', 'Nondeductible noncapital expenses', 'Loss and deduction items', 'Tax-exempt income'], correct: 3, why: 'Tax-exempt income generally increases stock basis rather than decreasing it.', hint: 'Look at the direction of the adjustment.', cite: 's1367', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about basis-suspended losses are correct EXCEPT:', answers: ['They can carry forward under the basis rule', 'They retain their character', 'They become deductible automatically when stock is sold', 'They can be used when basis later becomes available'], correct: 2, why: 'Selling stock does not automatically release basis-suspended losses.', hint: 'A carryover remains governed by its limitation.', cite: 's1366', type: 'except', difficulty: 2 },
    { prompt: 'A shareholder has $9,000 stock basis, $4,000 direct debt basis, and an unpaid $40,000 guarantee. What loss can pass the basis test?', answers: ['$13,000', '$49,000', '$53,000', '$40,000'], correct: 0, why: 'The $9,000 stock basis and $4,000 direct debt basis total $13,000; the unpaid guarantee adds no basis.', hint: 'Leave the bank loan out until the guarantee is paid.', cite: 's1366', type: 'calculation', difficulty: 2 },
    { prompt: 'Stock basis is $15,000. The shareholder has $5,000 ordinary income, $800 tax-exempt interest, and a $12,000 nondividend distribution. What is basis before losses?', answers: ['$8,800', '$8,000', '$20,800', '$3,000'], correct: 0, why: '$15,000 + $5,000 + $800 − $12,000 = $8,800.', hint: 'Both income items increase basis before the distribution reduction.', cite: 's1367', type: 'calculation', difficulty: 2 },
    { prompt: 'An S corporation repays a note whose face amount is $6,000 but adjusted debt basis is $2,000. What should the shareholder report?', answers: ['Potential gain of $4,000', 'No gain because face amount equals repayment', 'A $2,000 distribution', 'A $6,000 stock basis increase'], correct: 0, why: 'The repayment exceeds adjusted debt basis by $4,000, which can produce gain.', hint: 'Compare cash received with adjusted tax basis.', cite: 's1367', type: 'scenario', difficulty: 2 },
    { prompt: 'A shareholder has $8,000 stock basis and $10,000 direct debt basis for a $25,000 loss. What remains suspended at the basis stage?', answers: ['$7,000', '$17,000', '$10,000', '$0'], correct: 0, why: '$25,000 loss less $18,000 total basis leaves $7,000 suspended.', hint: 'Use stock basis first, then direct debt basis.', cite: 's1366', type: 'scenario', difficulty: 2 },
    { prompt: 'A shareholder has enough stock and debt basis for a loss. Is that alone enough to claim the entire loss?', answers: ['No; later limitations may still apply', 'Yes, basis is the only limit', 'No; a guarantee must also exist', 'Yes, if the corporation has cash'], correct: 0, why: 'At-risk, passive activity, and excess business loss rules may still restrict a loss after the basis test.', hint: 'Basis is the first limitation.', cite: 'i7203', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    s1366: ['26 U.S.C. §1366 · Pass-Through of Items to Shareholders', 'https://www.law.cornell.edu/uscode/text/26/1366'],
    s1367: ['26 U.S.C. §1367 · Adjustments to Shareholder Basis', 'https://www.law.cornell.edu/uscode/text/26/1367'],
    i7203: ['Instructions for Form 7203 · S Corporation Shareholder Stock and Debt Basis', 'https://www.irs.gov/instructions/i7203'],
  },
}
