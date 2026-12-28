const cases = [
  {
    tab: '1 · Individuals',
    unit: '1.2.4 · Social Security',
    title: 'How much of June’s benefit goes on the return?',
    facts:
      'June is single. Her SSA-1099 shows $20,000 in box 5. She also has $24,000 of taxable pension income and $4,000 of tax-exempt municipal bond interest. Assume no other income, repayments, exclusions or adjustments.',
    source: 'Publication 915 · Worksheet 1, page 16',
    url: 'https://www.irs.gov/pub/irs-prior/p915--2025.pdf#page=16',
    steps: [
      [
        'Find the starting amount',
        'What goes on line 8 of Worksheet 1?',
        'Use half of box 5. Check where line 4 gets its number.',
        38000,
        'Half of $20,000 is $10,000. Add the $24,000 pension and $4,000 of exempt interest. June still reports $20,000 on Form 1040 line 6a. The half-benefit rule belongs to the worksheet.',
        {
          34000:
            'You left out the municipal interest. Line 4 brings it in from Form 1040 line 2a even though the interest stays tax-exempt.',
          48000: 'You included all the benefits. Line 2 uses half of box 5.',
        },
      ],
      [
        'Separate the two bands',
        'How much of the benefits is taxable on Form 1040 line 6b?',
        'For June, the first $25,000 of line 8 produces no taxable benefits. Use half of the next $9,000, then 85% of the excess above $34,000. Compare the sum with 85% of her benefits.',
        7900,
        'The first band contributes $4,500. Only $4,000 reaches the upper band, adding $3,400. The $7,900 total is below the $17,000 ceiling. This is income included on the return, not the amount of tax owed.',
        {
          17000:
            'You found the ceiling. Now calculate the two bands to see whether June reaches it.',
          3400: 'That is the upper band alone. Include the amount from the first band.',
          4500: 'That covers the first band. June is $4,000 above the next threshold.',
          11050: 'Only the portion above $34,000 enters the 85% band.',
        },
      ],
      [
        'Change one fact',
        'Suppose June had no municipal interest. What would go on line 6b now?',
        'Recalculate line 8 first. At exactly $34,000 nothing enters the upper band.',
        4500,
        'Line 8 falls to $34,000. Half of the $9,000 above the first threshold gives $4,500. Removing $4,000 of exempt interest reduced taxable benefits by $3,400.',
        {
          3900: 'The interest affects a worksheet input. Subtract it before computing the bands.',
          7900: 'The interest was exempt, but it still changed line 8.',
        },
      ],
      [
        'Choose the correct path',
        'A different client files separately from a spouse. Box 5 is $20,000 and taxable pension income is $6,000. There are no other amounts. They lived apart all year. What goes on line 6b?',
        'Worksheet 1 assigns the ordinary $25,000 base to this separate filer. Check the instruction above line 1, too.',
        0,
        'Line 8 is $16,000, below $25,000. Check Form 1040 line 6d because they lived apart all year.',
        {
          13600:
            'Check whether the spouses shared a home at any time. This client qualifies for the ordinary base.',
        },
      ],
      [
        'Test the exception',
        'Same income, same filing status. The spouses lived together for January. What goes on line 6b?',
        'Read the note after line 9. Skip the usual bands and compare 85% of line 8 with 85% of the benefits.',
        13600,
        'Line 17 is 85% of $16,000, or $13,600. Line 18 is $17,000. Use the smaller amount and leave line 6d unchecked. One month together changed the worksheet path.',
        {
          0: 'The year apart condition no longer holds. Follow the separate-filer note after line 9.',
          17000: 'That is line 18. Compare it with line 17.',
          18100: 'Do not add the $4,500 first band here. The worksheet skips it.',
        },
      ],
    ],
  },
  {
    tab: '2 · Businesses',
    unit: '2.14.2 · Qualified business income',
    title: 'How much of the wage limit applies?',
    facts:
      'A single owner runs one qualifying manufacturing business. Taxable income before the QBI deduction is $222,300. QBI is $100,000. Eligible W-2 wages are $24,000 and qualified property basis is zero. Assume no net capital gain, qualified dividends, losses, other components or cooperative adjustments.',
    source: 'Form 8995-A · Parts II–IV',
    url: 'https://www.irs.gov/pub/irs-prior/f8995a--2025.pdf',
    steps: [
      [
        'Find the full limit',
        'What wage and property limit goes on line 10?',
        'Compare half the wages with one quarter of the wages plus 2.5% of qualified property basis.',
        12000,
        'Half of $24,000 is $12,000. The other calculation gives $6,000 plus zero. Line 10 uses the larger result. The tentative deduction on line 3 is $20,000.',
        {
          6000: 'That is one of the two alternatives. Line 10 takes the larger.',
          20000: 'You computed 20% of QBI. Keep this on line 3 for the next step.',
        },
      ],
      [
        'Find the amount exposed to reduction',
        'How many dollars would the full wage limit remove from the tentative deduction?',
        'Subtract the wage limit from 20% of QBI. Use lines 17 through 19.',
        8000,
        'The difference between $20,000 and $12,000 is $8,000. Only this difference phases in.',
        {
          12000: 'That is the amount left under the full limit. What is the difference?',
          4000: 'Save the phase-in for the next step. Find the full difference first.',
        },
      ],
      [
        'Apply the phase-in',
        'At $222,300 taxable income before the deduction, how much may the owner deduct?',
        'For a single filer in 2025 the range starts at $197,300 and spans $50,000. Multiply the share of the range used by the $8,000 difference. Subtract that reduction from $20,000.',
        16000,
        'The owner is $25,000 into a $50,000 range. Half of the $8,000 difference is $4,000. Line 26 leaves $16,000. The $44,460 return-level ceiling does not reduce it.',
        {
          4000: 'That is the reduction. Subtract it from the tentative deduction.',
          12000: 'You applied the entire wage limit. Check how far the owner is into the range.',
          10000: 'You halved the whole tentative deduction. Only the difference phases in.',
          20000: 'The wage limit already applies in part.',
        },
      ],
      [
        'Change only taxable income',
        'The owner’s taxable income before the deduction rises to $260,000. All business figures stay fixed. What is the deduction now?',
        'The range ends at $247,300. This is a manufacturing business, not a specified service trade.',
        12000,
        'The entire $8,000 reduction now applies. The wage limit leaves $12,000 and the $52,000 income ceiling is higher. The same business figures produced a different result because the owner moved beyond the range.',
        {
          0: 'The business is still eligible. Apply the wage limit.',
          16000: 'The phase-in is complete. Revisit the full wage limit.',
        },
      ],
    ],
  },
  {
    tab: '3 · Representation',
    unit: '3.10.2 · Electronic filing',
    title: 'Can the office transmit this return?',
    facts:
      'The office will use Form 8879 for a client’s 2025 individual return. The electronic return originator (ERO) has a signed engagement letter. The client approved the completed figures by phone. The office is waiting for the signed Form 8879.',
    source: 'Form 8879 · Taxpayer Responsibilities and Important Notes for EROs, page 2',
    url: 'https://www.irs.gov/pub/irs-prior/f8879--2021.pdf#page=2',
    steps: [
      [
        'Make the release decision',
        'What should the ERO do next?',
        'Which document authorizes the signature for this filing method?',
        'Wait for the signed 8879',
        'The engagement letter covers the service. This filing method requires the signed authorization in hand before transmission.',
        {
          'Transmit on oral approval':
            'Verbal agreement about the figures does not supply the signed authorization.',
          'Use the engagement letter':
            'The contract for services and the filing authorization serve different purposes.',
        },
        ['Transmit on oral approval', 'Wait for the signed 8879', 'Use the engagement letter'],
      ],
      [
        'Handle the document',
        'The signed form arrives and matches the final return. Where should the office put it in the ordinary course?',
        'Read Important Notes for EROs. Separate what the IRS receives from what the office keeps.',
        'Retain it in the file',
        'The ERO keeps the completed form. Send it to the IRS only if requested. Electronic retention is permitted under the applicable recordkeeping rules.',
        {
          'Mail it after acceptance': 'A completed authorization does not routinely go to the IRS.',
          'Destroy it on acceptance': 'Acceptance does not end the retention duty.',
        },
        ['Mail it after acceptance', 'Destroy it on acceptance', 'Retain it in the file'],
      ],
      [
        'Find the first retention date',
        'The client signs on March 7, 2026. The IRS receives the return on March 9. Its due date is April 15, 2026. What is the three-year retention anniversary?',
        'Start with the later of the due date and IRS receipt. Then add three years.',
        'April 15, 2029',
        'The due date comes later than receipt. Three years from April 15, 2026 brings you to April 15, 2029.',
        {
          'March 7, 2029': 'The signature date is not one of the two dates to compare.',
          'March 9, 2029': 'IRS receipt was earlier than the stated due date.',
        },
        ['April 15, 2029', 'March 7, 2029', 'March 9, 2029'],
      ],
      [
        'Change the IRS receipt date',
        'Suppose instead that the IRS receives the return on May 8, 2026. Keep the April 15 due date. Which anniversary applies?',
        'Compare the dates again. The later event has changed.',
        'May 8, 2029',
        'The IRS now receives the return after the due date. The later date controls, so the three years run from May 8, 2026.',
        {
          'April 15, 2029':
            'The due date was later in the previous case. In this case receipt is later.',
          'March 7, 2029': 'The signature does not start this clock.',
        },
        ['April 15, 2029', 'May 8, 2029', 'March 7, 2029'],
      ],
    ],
  },
  // Twelve more cases, four per part. Figures follow 2025 IRS forms, publications and the Code.
  {
    tab: '1 · Self-Employment',
    unit: '1.4.3 · Self-Employment Tax',
    title: 'How much self-employment tax does Rosa owe?',
    facts:
      'Rosa is single. In 2025 she earned $150,000 of W-2 wages subject to Social Security tax. Her Schedule C shows a net profit of $60,000 from weekend consulting. She has no farm income, church employee income or other self-employment. Round each Schedule SE line to whole dollars.',
    source: 'Schedule SE (Form 1040) · 2025',
    url: 'https://www.irs.gov/pub/irs-prior/f1040sse--2025.pdf',
    steps: [
      [
        'Convert the profit',
        'What are Rosa’s net earnings from self-employment?',
        'Schedule SE does not tax the full profit. Multiply it by 92.35%.',
        55410,
        'Under the regular method, $60,000 times 92.35% is $55,410. That figure carries to both the Social Security and Medicare lines.',
        {
          60000: 'That is the Schedule C profit. Schedule SE first multiplies it by 92.35%.',
          30000: 'Half the profit is the deduction idea, not the earnings figure.',
        },
      ],
      [
        'Find the room under the wage base',
        'How much is the Social Security part of Rosa’s self-employment tax?',
        'Her wages already used part of the $176,100 wage base. Apply 12.4% only to what is left, or to her net earnings if that is smaller.',
        3236,
        'The wage base is $176,100, and $150,000 is already used, leaving $26,100. That is smaller than $55,410, so 12.4% of $26,100 is $3,236.',
        {
          6871: 'You taxed all her net earnings. Her wages already used most of the wage base.',
          1607: 'That is the Medicare part.',
        },
      ],
      [
        'Add the Medicare part',
        'What is Rosa’s total self-employment tax?',
        'Medicare has no wage base. Apply 2.9% to all of her net earnings, then add the Social Security part.',
        4843,
        'Medicare is 2.9% of $55,410, or $1,607. Adding the $3,236 Social Security part gives $4,843. Any Additional Medicare Tax is figured separately on Form 8959.',
        {
          1607: 'That is the Medicare part alone. Add the Social Security part.',
          8478: 'That total ignores the wages that already used the Social Security wage base.',
        },
      ],
      [
        'Change one fact',
        'Suppose Rosa had no W-2 wages at all. What would her self-employment tax be?',
        'Now the whole $55,410 fits under the wage base. Figure both parts again.',
        8478,
        'Social Security is 12.4% of $55,410, or $6,871. Medicare stays $1,607. The total is $8,478, so the wages saved Rosa $3,635 of Social Security tax.',
        {
          4843: 'Without wages, nothing has used the wage base yet.',
          9180: 'Start from net earnings, not the $60,000 profit.',
        },
      ],
    ],
  },
  {
    tab: '1 · Home Sale',
    unit: '1.2.7 · Selling a Principal Residence',
    title: 'How much of the Parks’ home sale gain is taxable?',
    facts:
      'Ana and Lee Park file jointly. They bought their home in 2015 for $300,000 and added $50,000 of improvements. Both lived in it as their main home until they sold it in 2025 for $950,000, paying $40,000 in selling costs. Neither excluded gain on another home in the last two years. Assume no depreciation unless a step says otherwise.',
    source: 'Publication 523 · Selling Your Home (2025)',
    url: 'https://www.irs.gov/pub/irs-prior/p523--2025.pdf',
    steps: [
      [
        'Find the amount realized',
        'What is the amount realized on the sale?',
        'Start with the sale price and subtract the selling costs.',
        910000,
        'The $950,000 sale price less $40,000 of selling costs gives an amount realized of $910,000.',
        {
          950000: 'Subtract the selling costs first.',
          990000: 'Selling costs reduce the amount realized. They are not added.',
        },
      ],
      [
        'Measure the gain',
        'What is the gain on the sale?',
        'Adjusted basis is the purchase price plus improvements.',
        560000,
        'Adjusted basis is $300,000 plus $50,000, or $350,000. The $910,000 amount realized less $350,000 is a $560,000 gain.',
        {
          610000: 'Improvements increase basis. Add them to the purchase price.',
          600000: 'Use the amount realized, which is already net of selling costs.',
        },
      ],
      [
        'Apply the exclusion',
        'How much of the gain is taxable?',
        'Both spouses meet the ownership, use and look-back tests, so the joint maximum applies.',
        60000,
        'Joint filers who both meet the residence and look-back tests can exclude up to $500,000. The other $60,000 is taxable capital gain.',
        {
          310000: 'That uses the $250,000 single amount. Both spouses qualify here.',
          0: 'The exclusion stops at $500,000.',
        },
      ],
      [
        'Add depreciation',
        'Suppose $12,000 of depreciation was allowed after May 6, 1997 on a home office inside the house. How much gain is taxable now?',
        'Depreciation lowers basis, which raises the gain. The depreciation part can’t be excluded.',
        72000,
        'Basis falls to $338,000, so the gain is $572,000. The $12,000 tied to depreciation is taxable. The other $560,000 gets the $500,000 exclusion, leaving $60,000. In total $72,000 is taxable.',
        {
          60000: 'The depreciation part of the gain cannot be excluded.',
          12000: 'The $60,000 above the exclusion is still taxable too.',
        },
      ],
    ],
  },
  {
    tab: '1 · Estimated Tax',
    unit: '1.4.6 · Estimated Payments and Underpayment Penalties',
    title: 'How much did Omar need to pay in estimates?',
    facts:
      'Omar is single. His 2024 return showed total tax of $30,000 and AGI of $180,000, and it covered a full 12 months. His 2025 tax is $48,000. His employer withheld $20,000 during 2025, and withholding counts as paid evenly through the year.',
    source: 'Instructions for Form 2210 (2025)',
    url: 'https://www.irs.gov/pub/irs-prior/i2210--2025.pdf',
    steps: [
      [
        'Pick the safe harbor',
        'What is Omar’s required annual payment for 2025?',
        'Compare 90% of the 2025 tax with the prior-year amount. His 2024 AGI was over $150,000.',
        33000,
        'Ninety percent of $48,000 is $43,200. Because 2024 AGI topped $150,000, the prior-year test uses 110% of $30,000, or $33,000. The smaller amount is the required annual payment.',
        {
          30000: 'At his income the prior-year test uses 110%, not 100%.',
          43200: 'That is 90% of this year’s tax. The prior-year amount is smaller.',
          48000: 'The safe harbor does not require paying the full current tax.',
        },
      ],
      [
        'Subtract the withholding',
        'How much in total estimated payments did Omar need to avoid the penalty?',
        'Withholding counts toward the required annual payment.',
        13000,
        'The $33,000 required payment less $20,000 of withholding leaves $13,000 to pay in estimates, or $3,250 each quarter.',
        {
          33000: 'Withholding already covers part of the required payment.',
          23200: 'Start from the smaller safe harbor amount.',
        },
      ],
      [
        'Change the income',
        'Suppose Omar’s 2024 AGI had been $140,000, with the same 2024 tax. How much in estimates would he have needed?',
        'Below $150,000 of prior-year AGI, the prior-year test uses 100%.',
        10000,
        'The prior-year amount becomes $30,000. After $20,000 of withholding, $10,000 of estimates was needed.',
        {
          13000: 'The 110% rule no longer applies at this income.',
          23200: 'The prior-year amount is still smaller than 90% of this year’s tax.',
        },
      ],
      [
        'Find the second due date',
        'When was Omar’s second 2025 estimated payment due?',
        'The second installment date in 2025 moved because June 15 fell on a Sunday.',
        'June 16, 2025',
        'The 2025 estimated tax dates were April 15, June 16 and September 15, 2025, then January 15, 2026.',
        {
          'June 15, 2025': 'June 15, 2025 was a Sunday, so the date moved to Monday.',
          'September 15, 2025': 'That is the third installment.',
        },
        ['June 15, 2025', 'June 16, 2025', 'September 15, 2025', 'January 15, 2026'],
      ],
    ],
  },
  {
    tab: '1 · Capital Losses',
    unit: '1.2.6 · Basis, Capital Gains and Losses',
    title: 'How much of Nia’s stock loss can she use?',
    facts:
      'Nia is single. In 2025 she has $9,000 of net short-term capital losses from stock sales and a $2,000 long-term gain from a mutual fund. She has no capital loss carryover from 2024, and her taxable income is well above zero.',
    source: 'Publication 550 · Investment Income and Expenses (2025)',
    url: 'https://www.irs.gov/pub/irs-prior/p550--2025.pdf',
    steps: [
      [
        'Net the gains and losses',
        'What is Nia’s net capital loss for 2025?',
        'Offset the long-term gain against the short-term losses.',
        7000,
        'The $2,000 long-term gain offsets part of the $9,000 short-term loss, leaving a $7,000 net capital loss.',
        {
          9000: 'Net the long-term gain against the losses first.',
          11000: 'A gain reduces a net loss. It does not add to it.',
        },
      ],
      [
        'Apply the annual limit',
        'How much of the loss can Nia deduct against other income in 2025?',
        'A single filer’s deduction is the smaller of the net loss or a fixed limit.',
        3000,
        'The deduction is the lesser of $3,000 or the net loss. The limit is $1,500 for a married person filing separately.',
        {
          7000: 'The deduction against ordinary income is capped.',
          1500: 'That limit is for a married person filing separately.',
        },
      ],
      [
        'Carry the rest forward',
        'How much capital loss does Nia carry to 2026?',
        'Subtract what she deducted from the net loss.',
        4000,
        'The $7,000 net loss less the $3,000 deduction leaves a $4,000 carryover. It keeps its short-term character.',
        {
          7000: 'Part of the loss was used in 2025.',
          6000: 'Start from the net loss after the long-term gain.',
        },
      ],
      [
        'Add a wash sale',
        'Suppose $2,000 of the short-term loss came from a sale where Nia bought the same stock back 10 days later. What is her carryover to 2026 now?',
        'A loss is disallowed when substantially identical stock is bought within 30 days before or after the sale.',
        2000,
        'The $2,000 wash sale loss is disallowed and added to the basis of the new shares. The net loss falls to $5,000. After the $3,000 deduction, $2,000 carries over.',
        {
          4000: 'The wash sale loss is not allowed this year.',
          0: 'The net loss still exceeds $3,000.',
        },
      ],
    ],
  },
  {
    tab: '2 · Section 179',
    unit: '2.12.2 · Section 179 and Bonus Depreciation',
    title: 'How fast can the plant write off its new equipment?',
    facts:
      'A calendar-year manufacturer buys equipment costing $4,150,000 and places it in service in June 2025. It acquired the equipment after January 19, 2025, uses it entirely in the business and has business income far above the deduction. It elects the most Section 179 expense it can and takes any special allowance it can.',
    source: 'Instructions for Form 4562 (2025)',
    url: 'https://www.irs.gov/pub/irs-prior/i4562--2025.pdf',
    steps: [
      [
        'Apply the phaseout',
        'What is the most Section 179 expense the business can elect for 2025?',
        'The $2,500,000 maximum falls dollar for dollar once total qualifying purchases pass $4,000,000.',
        2350000,
        'Purchases exceed $4,000,000 by $150,000, so the $2,500,000 maximum drops to $2,350,000.',
        {
          2500000: 'Purchases passed the $4,000,000 phaseout start.',
          4150000: 'Section 179 has a dollar limit.',
          150000: 'That is the reduction, not the deduction.',
        },
      ],
      [
        'Take the special allowance',
        'What special depreciation allowance applies to the rest of the cost?',
        'Section 179 comes first. Property acquired and placed in service after January 19, 2025 can generally get 100%.',
        1800000,
        'After the $2,350,000 Section 179 expense, $1,800,000 of basis remains. A 100% allowance writes it all off in 2025.',
        {
          720000: 'The 40% rate is for earlier-acquired property.',
          4150000: 'Subtract the Section 179 expense first.',
        },
      ],
      [
        'Change the acquisition date',
        'Suppose the equipment was acquired under a binding contract signed in December 2024. What special allowance applies to the $1,800,000?',
        'Property acquired before January 20, 2025 and placed in service in 2025 falls under the transition rate.',
        720000,
        'Under the transition rule, the allowance is 40% of $1,800,000, or $720,000.',
        {
          1800000: 'The 100% rate needs acquisition after January 19, 2025.',
          1080000: 'That is what remains after the allowance.',
        },
      ],
      [
        'Find what is left',
        'In that same case, how much basis is left for regular MACRS depreciation?',
        'Regular MACRS uses the basis left after Section 179 and the special allowance.',
        1080000,
        'The $1,800,000 left after Section 179 less the $720,000 allowance leaves $1,080,000 for regular MACRS.',
        {
          720000: 'That is the special allowance itself.',
          1800000: 'Subtract the special allowance as well.',
        },
      ],
    ],
  },
  {
    tab: '2 · S Corporation Basis',
    unit: '2.8.1 · Stock Basis, Debt Basis and Losses',
    title: 'How much of Kai’s S corporation loss is allowed?',
    facts:
      'Kai owns all the stock of an S corporation. At the start of 2025, stock basis is $10,000 and Kai has lent the company $8,000, which is debt basis. For 2025 the company reports a $25,000 ordinary loss, $2,000 of tax-exempt income, $1,000 of nondeductible expenses, and it distributes $3,000 to Kai.',
    source: 'Instructions for Form 7203',
    url: 'https://www.irs.gov/instructions/i7203',
    steps: [
      [
        'Follow the ordering rules',
        'What is Kai’s stock basis just before the loss is applied?',
        'Add income first, then subtract distributions and nondeductible expenses.',
        8000,
        'Stock basis of $10,000 rises by $2,000 of exempt income to $12,000, falls by the $3,000 distribution to $9,000 and by $1,000 of nondeductible expenses to $8,000.',
        {
          10000: 'Adjust for income, distributions and nondeductible expenses first.',
          12000: 'Distributions and nondeductible expenses come before the loss.',
          9000: 'Nondeductible expenses also reduce basis before the loss.',
        },
      ],
      [
        'Use stock and debt basis',
        'How much of the $25,000 loss can Kai deduct in 2025?',
        'Losses use stock basis first, then debt basis.',
        16000,
        'The loss takes stock basis from $8,000 to zero, then debt basis from $8,000 to zero, for $16,000 allowed.',
        {
          8000: 'Debt basis also absorbs losses after stock basis is used up.',
          18000: 'Use stock basis after the earlier adjustments.',
          25000: 'Losses cannot exceed stock plus debt basis.',
        },
      ],
      [
        'Find the suspended loss',
        'How much loss is suspended and carried to 2026?',
        'The rest of the loss is treated as incurred in the next year.',
        9000,
        'The $25,000 loss less the $16,000 allowed leaves $9,000 suspended. It is treated as incurred by the corporation in 2026.',
        {
          17000: 'Debt basis absorbed part of the loss.',
          0: 'The loss exceeded Kai’s total basis.',
        },
      ],
      [
        'Move to the next year',
        'In 2026 the company reports $5,000 of ordinary income and nothing else. How much of the suspended loss can Kai deduct?',
        'The income creates basis that the carried loss can use.',
        5000,
        'The $5,000 of income gives Kai $5,000 of basis, so $5,000 of the suspended loss is allowed. The other $4,000 stays suspended.',
        {
          9000: 'Only $5,000 of new basis is available.',
          0: 'The 2026 income creates basis for the carried loss.',
        },
      ],
    ],
  },
  {
    tab: '2 · Partner Basis',
    unit: '2.3.1 · Contributions, Liabilities and Outside Basis',
    title: 'What is Jordan’s basis in the new partnership?',
    facts:
      'Jordan joins a partnership for a 25% interest. Jordan contributes $20,000 of cash and land with an adjusted basis of $30,000 and a fair market value of $50,000. The partnership takes the land subject to a $16,000 mortgage, its only liability. Each partner’s share of the mortgage after the contribution is 25%.',
    source: 'Publication 541 · Partnerships (2025)',
    url: 'https://www.irs.gov/pub/irs-prior/p541--2025.pdf',
    steps: [
      [
        'Start the outside basis',
        'What is Jordan’s outside basis before any liability adjustment?',
        'Basis starts with the cash plus the adjusted basis, not the value, of the property.',
        50000,
        'Cash of $20,000 plus the land’s $30,000 adjusted basis gives $50,000.',
        {
          70000: 'Use the land’s adjusted basis, not its fair market value.',
          20000: 'Add the land’s basis to the cash.',
        },
      ],
      [
        'Net the liability change',
        'By how much does Jordan’s share of liabilities decrease on net?',
        'Jordan is relieved of the whole mortgage but picks up a 25% share as a partner.',
        12000,
        'Jordan is relieved of $16,000 and takes on a $4,000 share, a net decrease of $12,000. That decrease is treated as a distribution of money.',
        {
          16000: 'Jordan keeps a 25% share of the mortgage as a partner.',
          4000: 'That is the share kept, not the net decrease.',
        },
      ],
      [
        'Finish the outside basis',
        'What is Jordan’s outside basis after the contribution?',
        'Subtract the deemed distribution from the starting basis.',
        38000,
        'The $50,000 starting basis less the $12,000 deemed distribution leaves $38,000. No gain arises because the distribution is less than basis.',
        {
          50000: 'The net liability decrease reduces basis.',
          34000: 'Use the net decrease, not the full mortgage.',
        },
      ],
      [
        'Check the inside basis',
        'What is the partnership’s basis in the land?',
        'The partnership generally takes the contributing partner’s adjusted basis.',
        30000,
        'Inside basis carries over at $30,000. The $20,000 difference from value is built-in gain that the allocation rules track for Jordan.',
        {
          50000: 'The partnership does not step up to fair market value.',
          38000: 'That is Jordan’s outside basis.',
        },
      ],
    ],
  },
  {
    tab: '2 · Recapture',
    unit: '2.15.1 · From Adjusted Basis to Ordinary Recapture',
    title: 'How much of the machine sale is ordinary income?',
    facts:
      'A sole proprietor bought a machine for $100,000 and has claimed $70,000 of depreciation and Section 179 expense on it. After holding it for three years, the owner sells it for $85,000.',
    source: '26 U.S.C. §1245',
    url: 'https://www.law.cornell.edu/uscode/text/26/1245',
    steps: [
      [
        'Find the adjusted basis',
        'What is the machine’s adjusted basis at sale?',
        'Subtract all depreciation, including Section 179, from the cost.',
        30000,
        'Cost of $100,000 less $70,000 of deductions leaves $30,000.',
        {
          100000: 'Depreciation and Section 179 reduce basis.',
          70000: 'That is the depreciation, not the basis left.',
        },
      ],
      [
        'Measure the gain',
        'What is the gain on the sale?',
        'Compare the sale price with the adjusted basis.',
        55000,
        'The $85,000 sale price less the $30,000 adjusted basis is a $55,000 gain.',
        {
          15000: 'Compare the price with adjusted basis, not original cost.',
          85000: 'Subtract the adjusted basis.',
        },
      ],
      [
        'Apply recapture',
        'How much of the gain is ordinary income under Section 1245?',
        'Recapture is the smaller of the gain or the depreciation taken.',
        55000,
        'The gain of $55,000 is less than the $70,000 of depreciation, so all of it is ordinary income.',
        {
          70000: 'Recapture cannot exceed the gain.',
          0: 'Section 179 expense counts as recapturable depreciation.',
        },
      ],
      [
        'Raise the price',
        'Suppose the machine sold for $120,000 instead. How much of the gain is Section 1231 gain?',
        'Recapture stops at the depreciation taken. The rest of the gain is Section 1231 gain for property held over a year.',
        20000,
        'The gain becomes $90,000. Recapture takes $70,000 as ordinary income, leaving $20,000 of Section 1231 gain.',
        {
          90000: 'Part of the gain is ordinary recapture.',
          70000: 'That is the ordinary part.',
        },
      ],
    ],
  },
  {
    tab: '3 · Late Return',
    unit: '3.7.4 · Penalty Relief and Interest Abatement',
    title: 'What do Sam’s late filing and payment cost?',
    facts:
      'Sam’s 2025 individual return was due April 15, 2026. Sam had no extension and filed and paid the $10,000 balance on June 20, 2026. No relief applies.',
    source: 'IRS · Failure to File Penalty',
    url: 'https://www.irs.gov/payments/failure-to-file-penalty',
    steps: [
      [
        'Figure the payment penalty',
        'What is the failure-to-pay penalty?',
        'The rate is 0.5% for each month or part of a month. Count the months from April 15 to June 20.',
        150,
        'April 16 to June 20 covers three months or parts of months. Three times 0.5% of $10,000 is $150.',
        {
          100: 'A part of a month counts as a full month.',
          50: 'Count every month or part of a month.',
        },
      ],
      [
        'Figure the filing penalty',
        'What is the failure-to-file penalty?',
        'When both penalties apply in a month, the filing rate is 5% reduced by the 0.5% payment rate.',
        1350,
        'Each of the three months carries 4.5% for late filing: 13.5% of $10,000 is $1,350.',
        {
          1500: 'Reduce the 5% filing rate by the 0.5% payment rate in the same month.',
          900: 'Count three months.',
        },
      ],
      [
        'Total the penalties',
        'What are the two penalties together?',
        'Together the two penalties come to 5% per month here.',
        1500,
        'The $1,350 filing penalty plus the $150 payment penalty is $1,500, or 5% a month for three months.',
        {
          1350: 'Add the payment penalty.',
          1650: 'The filing rate was already reduced by the payment rate.',
        },
      ],
      [
        'Shrink the balance',
        'Suppose the unpaid balance was only $400, and Sam filed and paid on June 25, 2026, 71 days late. What is the failure-to-file penalty?',
        'Over 60 days late, compare the minimum for returns due in 2026 with the tax due.',
        400,
        'The figured penalty is 13.5% of $400, or $54. Because the return is over 60 days late, the minimum is the smaller of $525 or the tax due, so it is $400.',
        {
          54: 'More than 60 days late triggers a minimum penalty.',
          525: 'The minimum cannot exceed the tax due.',
        },
      ],
    ],
  },
  {
    tab: '3 · Refund Claim',
    unit: '3.6.2 · Statutes, Notices and Deadlines',
    title: 'How much can Mia’s refund claim recover?',
    facts:
      'Mia’s 2022 return was due April 18, 2023. She got a six-month filing extension and filed on October 10, 2023. Her $6,000 of withholding counts as paid on April 15, 2023. She paid $1,500 with the return and $2,000 more after an audit on May 1, 2026. She files a refund claim for $5,000 on October 1, 2026.',
    source: '26 U.S.C. §6511',
    url: 'https://www.law.cornell.edu/uscode/text/26/6511',
    steps: [
      [
        'Find the claim deadline',
        'What is the last day for a refund claim under the three-year rule?',
        'Count three years from the date the return was actually filed.',
        'October 10, 2026',
        'The claim is timely if filed within 3 years from the time the return was filed, which runs to October 10, 2026.',
        {
          'April 18, 2026': 'The three years run from filing, not the original due date.',
          'October 16, 2026': 'Use the filing date, not the extended due date.',
        },
        ['April 18, 2026', 'October 10, 2026', 'October 16, 2026', 'April 15, 2026'],
      ],
      [
        'Set the refund ceiling',
        'What is the most that the October 1, 2026 claim can recover?',
        'A timely three-year claim reaches back 3 years plus the extension period. Check which payments fall inside.',
        9500,
        'The lookback runs back about three and a half years, to early April 2023. All three payments fall inside: $6,000 plus $1,500 plus $2,000 is $9,500, so the $5,000 claim is fully allowable.',
        {
          3500: 'The extension adds to the lookback, which brings the withholding inside.',
          2000: 'This claim is within three years of filing, so the longer lookback applies.',
        },
      ],
      [
        'Explain the withholding',
        'Why does the April 2023 withholding fall inside the lookback?',
        'Three years before the claim would be October 2023. Something stretches the period.',
        'The lookback adds the extension period',
        'Without the six-month extension, the lookback would start in October 2023 and miss the April withholding.',
        {
          'Withholding is always refundable': 'Withholding is subject to the same lookback as any payment.',
          'The audit reopened the year': 'An audit does not change the lookback.',
        },
        [
          'The lookback adds the extension period',
          'Withholding is always refundable',
          'The audit reopened the year',
          'The claim was filed within 2 years of it',
        ],
      ],
      [
        'File the claim late',
        'Suppose Mia files the claim on November 2, 2026 instead. What is the most it can recover?',
        'Past the three-year date, only tax paid in the 2 years before the claim counts.',
        2000,
        'The claim is no longer within 3 years of filing, so only the $2,000 paid on May 1, 2026 falls in the two-year lookback.',
        {
          9500: 'The longer lookback needs a claim within 3 years of filing.',
          5000: 'The claim amount is limited by what was paid in the lookback.',
        },
      ],
    ],
  },
  {
    tab: '3 · Payment Plan',
    unit: '3.7.3 · Pay in Full, Pay Over Time or Offer Less',
    title: 'Which payment plan fits Lena’s balance?',
    facts:
      'Lena owes $45,000 of assessed individual income tax, penalties and interest. All returns are filed, and the collection statute is more than six years away. Lena wants a streamlined installment agreement set up online. Ignore future interest and penalties when figuring payments.',
    source: 'Instructions for Form 9465 (Rev. July 2024)',
    url: 'https://www.irs.gov/pub/irs-prior/i9465--2024.pdf',
    steps: [
      [
        'Find the monthly payment',
        'What is the smallest monthly payment that pays the balance within the streamlined period?',
        'The payoff period is the earlier of 72 months or the collection statute date.',
        625,
        'The statute is far off, so the 72-month limit applies: $45,000 divided by 72 is $625.',
        {
          750: 'That spreads the balance over 60 months. The limit is 72.',
          375: 'That uses 120 months. Streamlined plans stop at 72.',
        },
      ],
      [
        'Pick the payment method',
        'Which payment method does Lena’s balance require?',
        'Balances from $25,001 through $50,000 need an automatic method.',
        'Direct debit or payroll deduction',
        'A streamlined individual agreement above $25,000 and up to $50,000 needs direct debit or payroll deduction. No Form 433-F is needed at this amount.',
        {
          'Any method, including checks': 'Checks are fine only up to $25,000.',
          'A Form 433-F first': 'The financial statement is needed above $50,000.',
        },
        ['Any method, including checks', 'Direct debit or payroll deduction', 'A Form 433-F first'],
      ],
      [
        'Find the setup fee',
        'Lena applies online with direct debit and does not qualify as low income. What is the setup fee?',
        'Online direct debit carries the lowest fee for most taxpayers.',
        22,
        'An online direct debit agreement costs $22. Other online methods cost $69.',
        {
          107: 'That is direct debit set up by phone, mail or in person.',
          69: 'That is the online fee for other payment methods.',
        },
      ],
      [
        'Shorten the statute',
        'Suppose the collection statute expires in 40 months instead. What monthly payment pays the balance in time?',
        'The payoff period is now limited by the statute date.',
        1125,
        'The earlier of 72 months or the statute date is now 40 months: $45,000 divided by 40 is $1,125.',
        {
          625: 'The statute date now ends the plan before 72 months.',
          900: 'Use 40 months.',
        },
      ],
    ],
  },
  {
    tab: '3 · Ability to Pay',
    unit: '3.5.2 · Testing Ability to Pay',
    title: 'What can the Moreno family pay each month?',
    facts:
      'A family of three, all under 65, earns $6,000 a month. Assume these monthly figures: National Standards $1,600, actual spending $1,400. Health care standard $84 per person. Housing and utilities standard $1,900, actual rent, utilities, phone and internet $2,100. Car ownership standard $600, actual loan payment $400. Operating standard $300, actual $350. Current taxes of $900 are allowed. There are no other expenses.',
    source: 'IRM 5.15.1 · Financial Analysis Handbook',
    url: 'https://www.irs.gov/irm/part5/irm_05-015-001',
    steps: [
      [
        'Apply the National Standards',
        'How much is allowed for National Standards items?',
        'The national amount for family size is allowed without questioning actual spending.',
        1600,
        'The family gets the full $1,600 National Standards amount even though it spends $1,400.',
        {
          1400: 'National Standards are allowed in full for family size.',
          1500: 'Use the standard, not an average.',
        },
      ],
      [
        'Compare housing',
        'How much is allowed for housing and utilities?',
        'Local standards normally allow the smaller of the standard or the actual amount. Phone and internet belong in this line.',
        1900,
        'Actual costs of $2,100 exceed the $1,900 standard, so $1,900 is normally allowed.',
        {
          2100: 'Local standards normally cap the allowance.',
          1750: 'Phone and internet are part of housing and utilities.',
        },
      ],
      [
        'Build the transportation line',
        'How much is allowed for the car?',
        'Take the smaller figure for ownership and for operating, then add them.',
        700,
        'Ownership allows the $400 loan payment, below the $600 standard. Operating allows the $300 standard, below the $350 actual. Together that is $700.',
        {
          900: 'Use the actual loan payment because it is below the standard.',
          750: 'Operating costs are capped at the standard.',
          950: 'Take the smaller amount on each line.',
        },
      ],
      [
        'Find the monthly amount',
        'What monthly amount is left for the IRS after allowed expenses?',
        'Add health care at $84 per person, then subtract every allowed expense from income.',
        648,
        'Allowed expenses are $1,600, $252 for health care, $1,900, $700 and $900 of taxes, or $5,352. Income of $6,000 leaves $648 a month.',
        {
          900: 'Include the health care allowance for all three people.',
          598: 'Use the allowed amounts, not what the family actually spends.',
        },
      ],
    ],
  },
]
export const caseList = cases.map((c) => ({
  part: Number(c.tab[0]),
  lesson: c.unit.split(' ')[0],
  title: c.title,
  steps: c.steps.length,
}))
export function mountCase(container, index, { get, set, modal, temporary }) {
  container.innerHTML =
    '<div class="caseTabs" aria-label="Choose a case"></div><article id="work"></article><div class="between"><small id="storage">Practice only · Progress saved in this browser</small><button class="textLink" id="reset">Restart This Case</button></div>'
  const $ = (s) => container.querySelector(s),
    key = 'cases',
    blank = () => ({ at: 0, results: [], help: false, miss: false })
  let state = { id: 0, progress: cases.map(blank) }
  const s = get(key)
  // Older saves hold progress for the first three cases only
  if (s && Array.isArray(s.progress) && s.progress.length < cases.length)
    s.progress.push(...cases.slice(s.progress.length).map(() => blank()))
  if (
    s &&
    cases[s.id] &&
    s.progress.length === cases.length &&
    s.progress.every(
      (p, i) =>
        Number.isInteger(p.at) &&
        p.at >= 0 &&
        p.at <= cases[i].steps.length &&
        Array.isArray(p.results) &&
        p.results.length === p.at &&
        p.results.every((x) => ['independent', 'review', 'shown'].includes(x)),
    )
  )
    state = s
  state.id = index
  function status(ok) {
    $('#storage').textContent = ok
      ? 'Practice only · Progress saved in this browser'
      : 'Practice only · This tab only'
  }
  status(!temporary)
  function save() {
    status(set(key, state))
  }
  const dollars = (a) => (typeof a === 'number' ? '$' + a.toLocaleString('en-US') : a)
  function move(i) {
    if (i !== state.id) location.hash = 'case/' + (i + 1)
    else {
      save()
      render()
      $('h1').focus()
    }
  }
  function render() {
    const i = state.id,
      c = cases[i],
      p = state.progress[i],
      n = p.at,
      t = c.steps[n]
    $('.caseTabs').innerHTML = cases
      .map((v, k) =>
        v.tab[0] !== c.tab[0]
          ? ''
          : '<button data-case="' +
          k +
          '" aria-pressed="' +
          (k === i) +
          '" class="' +
          (k === i ? 'on' : '') +
          '">' +
          v.tab +
          (state.progress[k].at === v.steps.length ? ' ✓' : '') +
          '</button>',
      )
      .join('')
    container
      .querySelectorAll('.caseTabs button')
      .forEach((b) => (b.onclick = () => move(Number(b.dataset.case))))
    let trail = c.steps
      .slice(0, n)
      .map(
        (s, k) =>
          '<details><summary>' +
          s[0] +
          ' · ' +
          dollars(s[3]) +
          '</summary><p>' +
          s[1] +
          '</p><p>' +
          s[4] +
          '</p></details>',
      )
      .join('')
    let head =
      '<a class="textLink" href="#study/' +
      caseList[i].lesson +
      '">' +
      c.unit +
      ' ↗</a><h1 tabindex="-1">' +
      c.title +
      '</h1><div class="facts">' +
      c.facts +
      '</div>' +
      trail
    let source =
      '<div class="source">Check the rule in <a target="_blank" rel="noopener" href="' +
      c.url +
      '">' +
      c.source +
      ' ↗</a></div>'
    if (!t) {
      const later = p.results
        .map((x, j) => (x === 'independent' ? null : c.steps[j][0]))
        .filter(Boolean)
      $('#work').innerHTML =
        head +
        '<section class="panel"><div class="label">Case complete</div><h2 tabindex="-1">' +
        (n - later.length) +
        ' of ' +
        n +
        ' steps solved without help on the first try</h2><p>' +
        (later.length
          ? 'Revisit these steps before the next case. ' + later.join(' · ')
          : 'Explain which fact changed the outcome. Use the steps above to check your explanation.') +
        '</p><button class="primary" id="next">Open ' +
        cases[(i + 1) % cases.length].tab +
        '</button></section>' +
        source
      $('#next').onclick = () => move((i + 1) % cases.length)
      return
    }
    const control = t[6]
      ? '<select id="input" required><option value="">Select an answer</option>' +
        t[6].map((a) => '<option>' + a + '</option>').join('') +
        '</select>'
      : '<input id="input" autocomplete="off" inputmode="decimal" placeholder="Whole dollars" required>'
    $('#work').innerHTML =
      head +
      '<section class="panel"><div class="label">Step ' +
      (n + 1) +
      ' of ' +
      c.steps.length +
      ' · ' +
      t[0] +
      '</div><h2 tabindex="-1"><label for="input">' +
      t[1] +
      '</label></h2><form><div class="actions">' +
      control +
      '<button class="primary">Check Step</button></div><div class="actions"><button type="button" class="textLink" id="hint">Get a Hint</button><button type="button" class="textLink" id="show">Show Solution</button></div></form><div id="feedback" aria-live="polite"></div></section>' +
      source
    const f = $('#feedback'),
      input = $('#input')
    function finish(reveal) {
      p.results.push(reveal ? 'shown' : p.help || p.miss ? 'review' : 'independent')
      p.at++
      p.help = false
      p.miss = false
      save()
      $('form').hidden = true
      f.innerHTML =
        '<div class="ok"><strong>' +
        (reveal ? 'Solution' : 'Correct') +
        ' · ' +
        dollars(t[3]) +
        '</strong><p>' +
        t[4] +
        '</p><button class="primary" id="next">' +
        (p.at < c.steps.length ? 'Continue' : 'Review My Work') +
        '</button></div>'
      $('#next').onclick = () => {
        render()
        $('h2').focus()
      }
      $('#next').focus()
    }
    $('#hint').onclick = () => {
      p.help = true
      save()
      f.className = ''
      f.innerHTML = '<p class="hint">' + t[2] + '</p>'
      input.focus()
    }
    $('#show').onclick = () => finish(true)
    $('form').onsubmit = (e) => {
      e.preventDefault()
      let v = input.value.trim()
      if (!t[6]) {
        if (!/^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.00?)?$/.test(v)) {
          f.textContent = 'Enter a whole dollar amount. You can include a dollar sign and commas.'
          return
        }
        v = Number(v.replace(/[$,\s]/g, ''))
      }
      if (v === t[3]) return finish(false)
      p.miss = true
      save()
      f.innerHTML =
        '<div class="try"><strong>Try again</strong><p>' + (t[5][v] || t[2]) + '</p></div>'
      input.focus()
      if (!t[6]) input.select()
    }
  }
  $('#reset').onclick = () => {
    modal(
      'Restart this case?',
      '<p>This will clear your work for this case only.</p><div class="actions"><button class="ghost" data-act="close">Keep My Work</button><button class="primary" id="restartCase">Restart Case</button></div>',
    )
    document.querySelector('#restartCase').onclick = () => {
      document.querySelector('dialog').close()
      state.progress[state.id] = blank()
      move(state.id)
    }
  }
  render()
}
