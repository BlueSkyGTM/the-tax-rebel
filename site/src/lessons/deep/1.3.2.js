export default {
  terms: [
    ['Qualified Organization', 'An eligible recipient of a charitable contribution deduction under federal tax law.'],
    ['Fair Market Value (FMV)', 'The price property would sell for between a willing buyer and seller, neither being required to act.'],
    ['Contemporaneous Written Acknowledgment', 'A charity’s written record of a contribution and any benefits provided, obtained by the required deadline.'],
    ['Federally Declared Disaster', 'A disaster formally declared by the President that may permit a personal casualty loss deduction.'],
    ['Casualty Loss', 'A loss of property caused by a sudden, unexpected, or unusual event, subject to statutory limits.'],
  ],
  sections: [
    [
      1,
      'Measure What the Charity Received',
      'A charitable deduction generally requires a contribution to an eligible organization and an itemized return. Determine what the donor transferred and what the donor received in return. If a payment buys a meal, ticket, or other benefit, only the excess over the benefit’s value may be a contribution. Volunteer time has no deductible value, though unreimbursed expenses directly connected with volunteer services can qualify when properly supported.',
      'Cash gifts are measured by the amount paid. Donated property generally begins with fair market value on the contribution date, but appreciated property and ordinary-income property can have different adjustments. Long-term capital gain property given to a public charity often supports fair market value, subject to applicable percentage limits. Property that would generate ordinary income if sold generally produces a deduction based on adjusted basis rather than its full market value.',
      'Verify the recipient before claiming the gift. Keep bank or charity records for cash gifts, and obtain a contemporaneous written acknowledgment when a contribution reaches $250. For noncash gifts, keep a description, acquisition and valuation details, and required forms. A noncash deduction over $500 generally calls for Form 8283; property over $5,000 often requires a qualified appraisal, with exceptions such as publicly traded securities. Apply limits and carryovers after valuation.',
    ],
    [
      2,
      'Apply Contribution Limits and Records',
      'Cash gifts to qualifying public charities generally fall under a 60% of AGI limit. Long-term appreciated capital gain property commonly falls under a 30% limit when deducted at fair market value. The actual ceiling depends on the recipient, property type, and elections, and contributions subject to multiple limits follow an ordering system. Amounts that exceed a limit may generally carry forward for five years, subject to the rules in the carryover year.',
      'A contribution of $250 or more needs a contemporaneous written acknowledgment unless qualifying payroll records satisfy the requirement. The acknowledgment must state the cash amount or describe contributed property, and say whether the charity supplied goods or services. If it did, the acknowledgment must include a good-faith estimate of their value. The donor must receive it by the earlier of filing the return or its due date, including extensions.',
      'Noncash substantiation changes at the $500 and $5,000 thresholds. Combine similar donated property when determining the reporting threshold. Form 8283 Section A generally applies to noncash deductions over $500 through $5,000. Above $5,000, Section B and a qualified appraisal are generally needed, though publicly traded securities are an important exception. Clothing and household items generally must be in good used condition or better. Records should show the item, condition, value, and valuation method.',
    ],
    [
      3,
      'Calculate a Personal Casualty Loss',
      'For an individual, a personal-use casualty or theft loss is generally deductible only when attributable to a federally declared disaster, unless personal casualty gains create a limited exception. Measure each item separately using the smaller of adjusted basis or decline in fair market value, then subtract insurance and other expected reimbursements. Do not use replacement cost as the loss measure. If reimbursement exceeds basis, analyze a possible gain instead of assuming there is a loss.',
      'Under the ordinary disaster-loss rule, subtract $100 for each casualty event from the net loss. Then combine the remaining federal disaster losses and subtract 10% of AGI. A qualified disaster loss has different treatment: the reduction is generally $500, and the 10% AGI reduction does not apply. Check the statutory definition and event dates before using that special treatment. Multiple damaged items from one event generally share a single $100 reduction.',
      'Use Form 4684 to report the casualty computation and Schedule A for a personal-use deduction when the ordinary itemized rules apply. Keep evidence of the event, damage, basis, pre-event and post-event value, insurance claim, and reimbursement. A qualifying federally declared disaster loss may be elected onto the preceding year’s return. Being located in a declared area is not enough by itself; the loss must be attributable to the disaster and occur in an eligible area.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Subtract the Benefit From a Charity Payment',
        kind: 'The Basic Case',
        setup: 'A donor pays a qualified charity $600 for a fundraising dinner. The dinner ticket’s fair market value is $140. Assume the donor itemizes and no percentage limit applies.',
        steps: [
          ['Start with the payment', 'The donor transferred $600.', '$600'],
          ['Value the benefit received', 'Subtract the dinner ticket’s $140 fair market value.', '$600 − $140 = $460'],
          ['Claim the potential gift', 'The contribution is subject to substantiation and other requirements.', '$460'],
        ],
        answer: 'The potential charitable contribution is $460, not $600, because the donor received a $140 dinner benefit.',
      },
    ],
    [
      3,
      {
        title: 'Apply the Ordinary Disaster Loss Floors',
        kind: 'Exam Twist',
        setup: 'One federally declared disaster causes $14,000 of measured personal property loss. Insurance reimburses $3,000. AGI is $75,000, and the loss is not treated as a qualified disaster loss.',
        steps: [
          ['Subtract reimbursement', 'Find the uninsured loss.', '$14,000 − $3,000 = $11,000'],
          ['Apply the event reduction', 'Subtract $100 once for this casualty.', '$11,000 − $100 = $10,900'],
          ['Apply the AGI floor', 'Ten percent of $75,000 is $7,500.', '$10,900 − $7,500 = $3,400'],
        ],
        answer: 'The allowable loss before any other return-level limits is $3,400. A qualified disaster classification would change the reductions.',
      },
    ],
  ],
  rules: [
    ['Benefit received reduces gift', 'Deduct only the contribution amount exceeding the value of benefits received', 'p526', 'you can only deduct the amount that is more than the value of the goods or services you received.'],
    ['Long-term property value', 'Property contribution generally begins at FMV on contribution date', 'p526', 'the amount of your charitable contribution is generally the FMV of the property at the time of the contribution.'],
    ['Cash charity AGI limit', 'Generally 60% of AGI for qualifying cash contributions', 'p526', 'Your deduction for charitable contributions generally can’t be more than 60% of your AGI'],
    ['Acknowledgment threshold', 'A contribution of $250 or more requires contemporaneous acknowledgment or qualifying payroll records', 'p526', 'You can claim a deduction for a contribution of $250 or more only if you have a contemporaneous written acknowledgment'],
    ['Noncash appraisal threshold', 'Over $5,000 generally requires a qualified written appraisal', 'p526', 'If you claim a deduction of over $5,000 for a noncash charitable contribution, you must have the contemporaneous written acknowledgement'],
    ['Ordinary personal casualty reductions', 'Generally $100 per casualty and 10% of AGI', 'p547', 'reduce each loss by $100. Then you must reduce your total federal casualty losses by 10% of your AGI.'],
  ],
  questions: [
    { prompt: 'What amount is generally deductible when a donor receives goods or services in return for a payment?', answers: ['Payment less benefit value', 'The full payment', 'Only the value of the benefits', 'The payment plus the benefits'], correct: 0, why: 'The contribution amount is reduced by the fair market value of goods or services received.', hint: 'Subtract what the donor received.', cite: 'p526', type: 'recall', difficulty: 1 },
    { prompt: 'When is a contemporaneous written acknowledgment generally required for a contribution?', answers: ['$250 or more', 'More than $75 only', '$500 or more', 'Only for noncash gifts over $5,000'], correct: 0, why: 'A contribution of at least $250 generally requires the acknowledgment or qualifying payroll records.', hint: 'The threshold is below $500.', cite: 'p526', type: 'recall', difficulty: 1 },
    { prompt: 'What form generally reports noncash charitable deductions over $500?', answers: ['Form 8283', 'Form 4684', 'Schedule D', 'Form 1098-C'], correct: 0, why: 'Form 8283 is generally required when total noncash deductions exceed $500.', hint: 'It reports noncash gifts.', cite: 'p526', type: 'recall', difficulty: 1 },
    { prompt: 'All of these statements about charitable gifts are correct except:', answers: ['Volunteer time itself is deductible', 'A meal benefit reduces a fundraising contribution', 'A cash gift needs a bank or charity record', 'An eligible charity must receive the gift'], correct: 0, why: 'The value of a person’s time or services is not deductible as a charitable contribution.', hint: 'Look for a contribution with no transferred property or out-of-pocket cost.', cite: 'p526', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about personal casualty losses are correct except:', answers: ['A loss in a declared area automatically qualifies', 'The loss must generally be attributable to a federally declared disaster', 'Insurance reimbursement reduces the loss', 'The ordinary rule applies an AGI reduction'], correct: 0, why: 'Location alone is insufficient; the loss must be attributable to the disaster and occur in an eligible area.', hint: 'The cause of the damage matters.', cite: 'p547', type: 'except', difficulty: 2 },
    { prompt: 'A donor pays $600 for a dinner ticket worth $140. What is the potential charitable amount?', answers: ['$460', '$600', '$140', '$740'], correct: 0, why: '$600 payment − $140 benefit = $460 potential contribution.', hint: 'Subtract the benefit received.', cite: 'p526', type: 'calculation', difficulty: 1 },
    { prompt: 'A disaster loss after reimbursement is $11,000. One ordinary casualty event occurred and AGI is $75,000. What is the deduction after the ordinary reductions?', answers: ['$3,400', '$10,900', '$11,000', '$4,000'], correct: 0, why: '$11,000 − $100 − ($75,000 × 10%) = $3,400.', hint: 'Subtract $100, then 10% of AGI.', cite: 'p547', type: 'calculation', difficulty: 2 },
    { prompt: 'A donor contributes $9,000 of publicly traded long-term stock to a public charity. Limits do not bind. Which statement is generally correct?', answers: ['FMV may be used and an appraisal exception may apply', 'Deduction is always limited to $2,000 basis', 'No deduction is allowed without an appraisal', 'Form 4684 reports the gift'], correct: 0, why: 'Long-term appreciated property may generally be valued at FMV; publicly traded securities are an appraisal exception, though Form 8283 may still apply.', hint: 'Separate valuation from appraisal reporting.', cite: 'p526', type: 'scenario', difficulty: 2 },
    { prompt: 'A family car and boat are damaged by the same federally declared storm. How many ordinary $100 reductions generally apply to this single casualty event?', answers: ['One', 'Two, one per item', 'None', 'One for each owner, even on a joint return'], correct: 0, why: 'Closely related damage from the same event is generally one casualty, so the $100 reduction applies once.', hint: 'Count events rather than damaged items.', cite: 'p547', type: 'scenario', difficulty: 2 },
    { prompt: 'A personal loss qualifies as a qualified disaster loss. How does its ordinary reduction generally differ?', answers: ['A $500 reduction applies and the 10% AGI rule does not', 'A $100 reduction applies and the 10% AGI rule still applies', 'No reduction of any kind applies', 'Only a 30% AGI reduction applies'], correct: 0, why: 'Qualified disaster losses generally use a $500 reduction and are not subject to the 10% of AGI reduction.', hint: 'The special disaster rule replaces both ordinary reductions.', cite: 'p547', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    p526: ['Publication 526 · Charitable Contributions (2025)', 'https://www.irs.gov/pub/irs-prior/p526--2025.pdf'],
    p547: ['Publication 547 · Casualties, Disasters, and Thefts (2025)', 'https://www.irs.gov/pub/irs-prior/p547--2025.pdf'],
  },
}
