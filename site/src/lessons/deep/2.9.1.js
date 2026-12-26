export default {
  terms: [
    ['Eligible Entity', 'A business entity allowed to elect its federal tax classification under the entity-classification regulations.'],
    ['Disregarded Entity', 'A single-owner eligible entity treated as part of its owner for federal income tax purposes.'],
    ['Association', 'The entity classification treated as a corporation for federal tax purposes.'],
    ['Deemed Transaction', 'A transaction the tax regulations treat as occurring when an entity changes classification.'],
    ['Classification Election', 'A filing that changes an eligible entity’s federal tax classification from its default or prior election.'],
  ],
  sections: [
    [
      1,
      'Determine the Default Before Filing',
      'An eligible domestic LLC generally defaults to disregarded status when it has one owner and partnership status when it has two or more owners. A member-count change can therefore change the default classification without a Form 8832 election. A prior corporate election may continue despite a change in member count. Identify the federal tax owners, check prior elections, and apply any special rules that affect how spouses or other holders are counted.',
      'A single-member LLC disregarded for income tax generally reports its income as part of the owner’s return. It remains a separate entity for employment taxes and certain excise taxes. The tax return being prepared therefore matters when identifying the taxpayer. Do not assume a state-law LLC label decides the federal return, and do not assume that adding a member always creates a new entity for every tax purpose.',
      'A timely S corporation election generally also causes an eligible LLC to be treated as a corporation for federal tax classification, if it meets the other S corporation requirements. It ordinarily does not need a separate Form 8832 first. Check shareholder eligibility, stock rights, and consents before relying on that deemed corporate classification. A corporate classification and S treatment are connected but remain distinct requirements.',
    ],
    [
      2,
      'Set the Effective Date and Change Window',
      'An eligible entity uses Form 8832 to elect a classification other than its default or to change a prior classification. The election can generally reach back no more than 75 days before filing and forward no more than 12 months after filing. If the requested date falls outside that window, the effective date is limited to the allowed boundary unless late election relief applies.',
      'After an elective classification change, the entity generally cannot make another elective classification change during the 60 months after the effective date. A newly formed entity that elects a classification effective on its formation date is not treated as making a change for this restriction. A change in the number of members does not create a new entity for the 60-month rule.',
      'Late election relief has separate requirements. The entity generally must have intended the requested classification, filed consistent returns, and acted within the applicable relief period. Do not treat the ordinary 75-day retroactive window as interchangeable with relief for a late filing. First establish what classification applied by default, then determine whether the requested effective date is timely or requires a relief procedure.',
    ],
    [
      3,
      'Model the Deemed Tax Transactions',
      'Changing an entity’s classification can be treated as a series of tax transactions even when the owners continue the same business at the same location. If a partnership elects corporate classification, the regulations treat the partnership as contributing its assets and liabilities for corporate stock and then liquidating by distributing that stock to its partners. The transaction can affect basis and gain, so test the actual assets and liabilities.',
      'If an association elects partnership classification, the regulations generally treat it as distributing its assets and liabilities to shareholders in liquidation, followed by the shareholders contributing them to a new partnership. A corporation changing to partnership status can therefore trigger gain when appreciated assets are treated as liquidated. Compare basis and value before making the election instead of assuming the business continues tax-free.',
      'The deemed transaction occurs immediately before the effective date under the classification-change rules. A switch that looks like one administrative filing can close one tax period and begin another. Keep the election date, return periods, owner basis, asset basis, and liability allocations aligned. If the entity already elected corporate status and later wants partnership treatment, also check the 60-month restriction before modeling the deemed liquidation.',
    ],
  ],
  examples: [
    [
      2,
      {
        title: 'Test the Election Date Window',
        kind: 'The Basic Case',
        setup: 'An eligible LLC files Form 8832 and requests an effective date 90 days before filing. No late election relief applies.',
        steps: [
          ['Find the backward limit', 'The ordinary election may reach back no more than 75 days.', '75 days'],
          ['Compare the request', 'The requested date is 90 days before filing.', '15 days too early'],
          ['Apply the boundary', 'Without relief, the election takes effect at the earliest permitted date.', '75 days before filing'],
        ],
        answer: 'The requested date is outside the ordinary window. The election generally defaults to 75 days before filing unless relief applies.',
      },
    ],
    [
      3,
      {
        title: 'Model a Corporate-to-Partnership Change',
        kind: 'Exam Twist',
        setup: 'An LLC currently classified as an association wants partnership classification. Its assets have adjusted basis below fair market value, and no special nonrecognition rule is supplied.',
        steps: [
          ['Identify the deemed liquidation', 'The association is treated as distributing assets and liabilities to its shareholders.', 'Corporate liquidation step'],
          ['Identify the contribution', 'The shareholders are treated as contributing the distributed items to a new partnership.', 'New partnership step'],
          ['Check the tax effect', 'Compare asset value and basis under the liquidation rules.', 'Potential gain must be modeled'],
        ],
        answer: 'The classification change can create a deemed liquidation and a contribution to a new partnership. The owners should test the appreciated assets before filing.',
      },
    ],
  ],
  rules: [
    ['Domestic LLC default', 'One owner is disregarded; two or more members default to partnership', 'reg', 'a partnership if it has two or more members ... disregarded ... if it has a single owner'],
    ['Effective date window', 'No more than 75 days retroactive or 12 months prospective', 'reg', 'can not be more than 75 days prior ... and can not be more than 12 months after'],
    ['Repeat election restriction', 'Generally no new elective change during the sixty months after a change', 'reg', 'cannot change its classification by election again during the sixty months succeeding the effective date'],
    ['S election classification', 'A timely S election also elects association classification', 'reg', 'An eligible entity that timely elects to be an S corporation ... is treated as having made an election ... classified as an association'],
    ['Partnership to association', 'Deemed asset contribution for stock, then partnership liquidation', 'reg', 'partnership contributes all of its assets and liabilities to the association in exchange for stock ... partnership liquidates'],
    ['Association to partnership', 'Deemed liquidation to owners, then contribution to a new partnership', 'reg', 'association distributes all of its assets and liabilities to its shareholders in liquidation ... contribute ... to a newly formed partnership'],
  ],
  questions: [
    { prompt: 'What is the general federal income tax default for a domestic LLC with one owner?', answers: ['Disregarded entity', 'Partnership', 'Association', 'S corporation'], correct: 0, why: 'A domestic eligible entity with a single owner is generally disregarded unless it elects otherwise.', hint: 'Count the federal tax owners.', cite: 'reg', type: 'recall', difficulty: 1 },
    { prompt: 'What filing generally changes an eligible entity’s federal tax classification?', answers: ['Form 8832', 'Form 7203', 'Form 1120-S', 'Form 2555'], correct: 0, why: 'Form 8832 is used for an eligible entity classification election.', hint: 'Look for the entity-classification election form.', cite: 'reg', type: 'recall', difficulty: 1 },
    { prompt: 'What is generally deemed when an association elects partnership classification?', answers: ['Liquidation, then a new partnership', 'A tax-free stock issuance only', 'A shareholder wage payment', 'An S election revocation'], correct: 0, why: 'The regulations treat the association as distributing assets and liabilities in liquidation and the owners as contributing them to a new partnership.', hint: 'Follow the assets through both steps.', cite: 'reg', type: 'recall', difficulty: 2 },
    { prompt: 'All of these statements about a Form 8832 effective date are correct EXCEPT:', answers: ['It can generally reach back 75 days', 'It can generally be prospective by up to 12 months', 'It may require late relief outside the window', 'It can always be retroactive without limit'], correct: 3, why: 'The ordinary retroactive period is limited to 75 days.', hint: 'The look-back window has a boundary.', cite: 'reg', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about the 60-month restriction are correct EXCEPT:', answers: ['It generally follows an elective classification change', 'Formation-date initial classification is not a change', 'A member-count change creates a new entity for this rule', 'The effective date starts the period'], correct: 2, why: 'A member-count change does not create a new entity for purposes of the 60-month limitation.', hint: 'Check how the regulation treats membership changes.', cite: 'reg', type: 'except', difficulty: 3 },
    { prompt: 'An entity files 90 days after its requested effective date. How many days beyond the ordinary retroactive limit is that?', answers: ['15 days', '25 days', '75 days', '90 days'], correct: 0, why: '90 days minus the 75-day limit equals 15 days.', hint: 'Subtract the allowed look-back.', cite: 'reg', type: 'calculation', difficulty: 1 },
    { prompt: 'An entity files Form 8832 and requests an effective date 15 months later. How many months beyond the ordinary prospective limit is that?', answers: ['3 months', '12 months', '1 month', '15 months'], correct: 0, why: 'The ordinary prospective limit is 12 months; 15 − 12 = 3 months beyond it.', hint: 'Compare the request with the maximum forward period.', cite: 'reg', type: 'calculation', difficulty: 2 },
    { prompt: 'A single-member LLC admits a second tax owner and has made no prior election. What is the usual federal income tax classification after the change?', answers: ['Partnership', 'Disregarded entity', 'Association automatically', 'S corporation automatically'], correct: 0, why: 'A domestic eligible entity with two or more members generally defaults to partnership classification.', hint: 'Recount members and check for a prior election.', cite: 'reg', type: 'scenario', difficulty: 2 },
    { prompt: 'An LLC has appreciated assets and wants to elect from corporate to partnership classification. What should the owners model?', answers: ['A deemed liquidation and possible gain', 'Only a new payroll deposit', 'A stock basis increase with no other effects', 'An automatic charitable deduction'], correct: 0, why: 'The deemed transactions include a corporate liquidation followed by contribution to a new partnership.', hint: 'Trace the assets through the deemed steps.', cite: 'reg', type: 'scenario', difficulty: 2 },
    { prompt: 'An LLC elects S status and meets the other S corporation requirements. Is a separate corporate classification election generally required first?', answers: ['No, the S election elects corporate status', 'Yes, Form 8832 must always be filed first', 'Yes, only if the LLC has one owner', 'No, because it remains a partnership'], correct: 0, why: 'A timely S election is treated as an election for association classification if the entity meets the S corporation requirements.', hint: 'The classification regulation coordinates the two elections.', cite: 'reg', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    reg: ['26 C.F.R. §301.7701-3 · Classification of Certain Business Entities', 'https://www.law.cornell.edu/cfr/text/26/301.7701-3'],
  },
}
