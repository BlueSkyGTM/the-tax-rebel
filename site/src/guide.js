// Screen ranges are recorded in the private coverage report. Public references use stable book sections.
export const guide = {
  '1.1.1': {
    section: 'Unit 1 · §1.1',
    recall:
      'Check dependency, filing status and age first. Then look for a separate filing trigger or a refund worth claiming. Calendar the payment and filing deadlines separately.',
    focus:
      'Which single fact would make a return mandatory even if wages are below the normal threshold?',
    graphic: {
      title: '2025 Filing Thresholds',
      head: ['Status', 'Under 65', 'Age 65 or Older'],
      rows: [
        ['Single', '$15,750', '$17,750'],
        ['Head of Household', '$23,625', '$25,625'],
        ['Married Filing Jointly', '$31,500', '$33,100 for one spouse · $34,700 for both'],
        ['Married Filing Separately', '$5', '$5'],
        ['Qualifying Surviving Spouse', '$31,500', '$33,100'],
      ],
      caption:
        'General gross income test for nondependents. Start filing at the amount shown. A couple filing jointly who lived apart at year-end should also check the $5 special rule in Publication 501, Table 1.',
    },
    detail: [
      [
        'Trace a First Return',
        'Follow one paycheck through the 2025 Form 1040. A single filer under 65 has $40,000 of wages and no other income or adjustments. Total income on line 9 and adjusted gross income on line 11a both equal $40,000. With only the $15,750 standard deduction, taxable income on line 15 is $24,250.',
        'Use taxable income to look up the tax. Subtract eligible nonrefundable credits and add any other taxes to reach total tax on line 24. Now compare payments on line 33, including withholding and applicable refundable credits. If payments exceed total tax by $300, line 34 shows a $300 overpayment. If payments fall short by $300, line 37 shows $300 owed.',
      ],
      [
        'Choose the Right Test',
        'For the usual gross income test, include taxable income before deductions. A person born before January 2, 1961 counts as 65 or older for 2025. The separate-return threshold is just five dollars, even though the basic standard deduction for that status is much larger.',
      ],
      [
        'Check a Dependent’s Own Income',
        'A single dependent under 65 who is not blind generally files if unearned income exceeds $1,350, earned income exceeds $15,750, or gross income exceeds the larger of $1,350 and earned income (up to $15,300) plus $450. Run all three tests. A parent claiming a child does not automatically report that child’s income.',
        'Suppose a student earns $3,000 in wages and receives $600 in interest. Neither amount alone trips its own limit. Total income is $3,600, above the combined test of $3,450. The student generally files. Use Publication 501, Table 2, for married, older or blind dependents.',
      ],
      [
        'Scan for Special Filing Triggers',
        'Read Table 3 of Publication 501 separately. Examples include certain special taxes, a distribution from an HSA or specified medical savings account, and wages of at least $108.28 from a church exempt from employer Social Security and Medicare taxes. Check for advance premium tax credit payments that require reconciliation.',
      ],
      [
        'Recover Money Already Paid',
        'Check estimated payments as well as withholding. Refundable credits, including the earned income credit and additional child tax credit, can make filing worthwhile even if the taxpayer owes nothing. Verify eligibility for each credit.',
      ],
      [
        'Check the Calendar',
        'If a regular due date falls on a weekend or legal holiday, use the next business day. A taxpayer abroad or in an area covered by disaster relief may have a different deadline. Identify any special facts before using the ordinary dates.',
      ],
    ],
    case: [
      'An unmarried 17-year-old dependent, neither blind nor self-employed, earns $4,000 and receives $550 interest in 2025. No other income or special rule applies. Which test requires a return?',
      ['Earned income alone', 'Unearned income alone', 'Combined gross income', 'None of these tests'],
      2,
      'The combined threshold is $4,450. Gross income of $4,550 exceeds it even though wages and interest each pass their individual tests.',
    ],
  },
  '1.1.2': {
    section: 'Unit 1 · §1.2',
    recall:
      'Start at year-end. Check joint eligibility, surviving-spouse rules and household costs before settling on a filing status.',
    focus: 'Which year is the year of death, and which two years follow it?',
    graphic: {
      title: 'Which Status Should You Check?',
      flow: [
        [
          'Married at Year-End',
          'Compare joint and separate filing. Check whether the living-apart exception permits head of household.',
        ],
        [
          'Widowed This Year',
          'If eligible and still unmarried, check a joint return with the deceased spouse. If you remarried by year-end, apply the married rules with your new spouse.',
        ],
        [
          'Otherwise Unmarried',
          'Check qualifying surviving spouse for the next two years after a death. Then test head of household. Single is the usual fallback.',
        ],
      ],
      caption:
        'These are starting points. A date alone cannot establish a qualifying child or prove who paid the household costs.',
    },
    detail: [
      [
        'Compare Joint and Separate Filing',
        'A joint return combines both spouses’ income and deductions. Both spouses generally share responsibility for the full liability, including tax attributable to the other spouse. Filing separately may make sense where liability is a concern, but it can restrict credits and deductions. Education credits generally disappear and if one spouse itemizes the other generally must follow.',
      ],
      [
        'Test the Living-Apart Exception',
        'A married taxpayer may count as unmarried for head of household. Under the usual living-apart rule, the taxpayer files separately, pays over half the household cost and lives apart from the spouse for the entire final six months. A temporary absence for work does not by itself meet that condition.',
        'The home must be the main home for more than half the year of the taxpayer’s child, stepchild or eligible foster child. The taxpayer must generally be able to claim that child, with an exception for certain releases to the noncustodial parent. Also check special rules for a nonresident spouse.',
      ],
      [
        'Recognize the Parent Exception',
        'A dependent parent can qualify a taxpayer for head of household while living elsewhere. Check whether the taxpayer paid more than half the cost of keeping up the parent’s main home for the year. A care facility can qualify. Simply sending money to a parent is insufficient.',
      ],
      [
        'Count the Survivor’s Two Years',
        'Suppose a spouse dies in 2024. Joint filing may still be available for 2024. For 2025 and 2026, an eligible survivor can use qualifying surviving spouse status, which provides joint rates and the joint standard deduction. Recheck eligibility each year.',
        'The survivor must have been eligible to file jointly in the death year, remain unmarried, cover over half the home’s cost and generally have a dependent child or stepchild living there all year. Special rules cover temporary absences and some dependency exceptions. A foster child alone does not satisfy this test. In 2027, check head of household or single.',
      ],
    ],
    case: [
      'A widow was eligible to file jointly when her spouse died in 2023. She has not remarried. In 2025 her dependent son lives with her all year and she pays the full cost of their home. Which status preserves joint rates?',
      ['Qualifying Surviving Spouse', 'Head of Household', 'Married Filing Jointly', 'Single'],
      0,
      '2025 is the second year after the death. Joint filing with the deceased spouse ended after 2023, but the survivor meets the two-year rule.',
    ],
  },
  '1.1.3': {
    section: 'Unit 1 · §1.3',
    recall:
      'Ask whether the child supported themselves, then whether a taxpayer supported a relative. A different person sits on each side of the support test.',
    focus:
      'If two taxpayers claim the same child, which facts decide priority before adjusted gross income matters?',
    graphic: {
      title: 'Two Paths to Dependency',
      head: ['Test', 'Qualifying Child', 'Qualifying Relative'],
      rows: [
        ['Age', 'Usually under 19 or a student under 24', 'No age ceiling'],
        ['Residence', 'Usually over half the year', 'Listed relative or full-year household member'],
        ['Income', 'No general dollar ceiling', 'Under $5,200 in 2025'],
        ['Support', 'Child supplied half or less', 'Claimant generally supplied over half'],
      ],
      caption:
        'Apply the common restrictions and exceptions as well. The same person cannot qualify as a relative if they are a qualifying child of any taxpayer.',
    },
    detail: [
      [
        'Identify the Family Link',
        'A child, stepchild, eligible foster child, sibling, half sibling or stepsibling can qualify. A descendant of one of them can qualify too. Check the relationship before calculating days or income.',
      ],
      [
        'Count Months and Nights',
        'A child generally must be younger than the taxpayer or a joint-filing spouse and under 19 at year-end, or under 24 and a full-time student during some part of at least five calendar months. A person permanently and totally disabled at any time during the year can meet the age test at any age.',
        'Count nights in the home and qualifying temporary absences. If the child files jointly with a spouse, check the narrow exception for a joint return filed solely to recover withholding or estimated payments.',
      ],
      [
        'Break a Tie in the Right Order',
        'If claimants compete, a parent generally takes priority over a nonparent. Between parents filing apart, compare time living with each parent, then adjusted gross income (AGI) if the time is the same. If no parent can claim the child, the eligible person with the highest AGI generally wins.',
        'If an eligible parent chooses not to claim the child, a nonparent generally needs a higher AGI than every eligible parent. A custodial parent’s release on Form 8332 can shift certain tax benefits. It does not by itself shift head of household or earned income credit eligibility.',
      ],
      [
        'Check the Relative and Household Rules',
        'Listed relatives such as parents and siblings need not share the taxpayer’s home. An unrelated person generally must live there all year in a relationship permitted by local law. A multiple support agreement may allow one eligible contributor to claim a relative when no one individually paid over half.',
        'Check the person’s citizenship or residency and whether the claimant can be claimed as someone else’s dependent. The dependency determination still matters for credits and filing status even though the 2025 personal exemption deduction is zero.',
      ],
    ],
    case: [
      'Two unmarried parents living apart both claim their qualifying child. The child lived longer with Alex, but Jordan has higher AGI. Neither released the claim. Who has priority?',
      [
        'Jordan because of AGI',
        'The parent who paid more',
        'Neither parent',
        'Alex because of residence',
      ],
      3,
      'When two parents compete, compare time with each parent first. Higher AGI breaks a tie only after equal residence.',
    ],
  },
  '1.1.4': {
    section: 'Unit 1 · §1.4',
    refs: ['tin', 'itin', 'eitc', 'ctc'],
    recall:
      'Match the number to its job. A taxpayer identifier, a preparer credential and an annual identity safeguard cannot substitute for each other.',
    focus:
      'Does the question ask who is filing, who prepared the return, or who qualifies for a particular credit?',
    graphic: {
      title: 'Which Number Goes Where?',
      head: ['Identifier', 'Purpose', 'Where to Start'],
      rows: [
        [
          'SSN',
          'Person eligible for a Social Security number',
          'Social Security Administration · Form SS-5',
        ],
        ['ITIN', 'Federal tax need and no eligibility for an SSN', 'IRS Form W-7'],
        ['ATIN', 'Temporary number for a qualifying pending U.S. adoption', 'IRS Form W-7A'],
        ['PTIN', 'Identifies a paid return preparer', 'IRS preparer account or Form W-12'],
        ['IP PIN', 'Annual identity safeguard', 'IRS online account or notice'],
      ],
      caption:
        'No real identifiers are needed for study. Keep taxpayer details out of your notebook and tutor conversations.',
    },
    detail: [
      [
        'Separate Filing Eligibility from Work Authorization',
        'An ITIN lets a person who needs a U.S. tax number and is ineligible for an SSN meet tax obligations. It grants no permission to work or change in immigration status. A pending domestic adoption may instead call for an ATIN if the child’s SSN cannot yet be obtained.',
      ],
      [
        'Check the Credit’s Own Rules',
        'To claim the earned income credit, the taxpayer and any jointly filing spouse need qualifying SSNs by the return due date including extensions. A child used for that credit also needs a valid SSN. An ITIN alone will not do.',
        'For the 2025 child tax credit or additional child tax credit, the qualifying child needs an employment-valid SSN issued by the deadline including extensions. The filer also needs a valid SSN. On a joint return one spouse can meet that requirement if the other has a timely SSN or ITIN. If the child has only a timely ITIN or ATIN, consider the credit for other dependents and check its remaining tests.',
      ],
      [
        'Check the Preparer and the Filing Year',
        'A paid preparer generally supplies a current PTIN. Having one gives no automatic authority to represent a taxpayer. A taxpayer’s IP PIN changes each January. For paper returns, follow the form instructions carefully because dependent IP PINs are handled differently from electronic returns.',
      ],
    ],
    case: [
      'A paid preparer already has an SSN. Which identifier generally belongs in the paid preparer identification field?',
      ['ITIN', 'PTIN', 'IP PIN', 'ATIN'],
      1,
      'The PTIN identifies the preparer in a professional capacity. An IP PIN safeguards an individual’s identity when a return is filed.',
    ],
  },
  '1.1.5': {
    section: 'Unit 1 · §1.5',
    recall:
      'Check citizenship and lawful permanent residence before counting days. Separate the day-count result from final tax residency.',
    focus: 'Would the result change if the person had a green card or some days did not count?',
    graphic: {
      title: 'Count Days for 2025',
      calculator: true,
      caption:
        'Use eligible days only. The result tests physical presence alone. It cannot decide treaty treatment or a closer connection exception.',
    },
    detail: [
      [
        'Decide Which Tax System Applies',
        'U.S. citizens generally report worldwide income even when living overseas. A noncitizen who meets the green card or substantial presence test is usually a resident for federal income tax purposes and generally reports worldwide income too. A full-year resident generally uses Form 1040.',
        'A nonresident generally reports U.S.-source income and income effectively connected with a U.S. trade or business under different rules. Form 1040-NR is the usual individual return when filing is required. A person who changes classification during a year can have dual status. Determine the starting or ending date before assuming full-year treatment.',
      ],
      [
        'Remove Days That Do Not Count',
        'Count any part of a day unless an exclusion applies. Examples include qualifying transit under 24 hours between foreign points, certain regular commuters from Canada or Mexico and some people unable to leave for a medical condition that arose here.',
        'Certain students, teachers, trainees and foreign government personnel can exclude days under specific rules. “Exempt individual” here refers to counting days. It does not automatically exempt wages. Check visa category, prior years and Form 8843 requirements.',
      ],
      [
        'Know When the Day Count Is Incomplete',
        'Even after passing the weighted test, someone with fewer than 183 actual U.S. days in the current year may qualify for a closer connection exception. Check the foreign tax home, personal connections, immigration steps and timely Form 8840. A treaty can require a separate analysis.',
      ],
    ],
    case: [
      'A visitor has 30 countable days this year and 330 in each of the two preceding years. No green card applies. Does the visitor satisfy substantial presence?',
      [
        'Yes, the total reaches 195',
        'Yes, 30 days is enough',
        'No, the current year falls short',
        'No, prior years never count',
      ],
      2,
      '30 + 110 + 55 = 195. The weighted total passes, but at least 31 current-year days are also required.',
    ],
  },

  '1.1.6': {
    section: 'Unit 1 · §1.6',
    refs: [
      'agi',
      'charity',
      'nol',
      'passive',
      'interest',
      'foreign',
      'bizcredit',
      'amt',
      'qbi',
      'senior',
    ],
    recall:
      'Compare the prior return, check e-file identity and trace carryovers to a worksheet. Identify whether the balance reduces income, offsets tax or counts as a payment.',
    focus: 'What changed on the new return, and where did the prior-year ending balance go?',
    graphic: {
      title: 'Follow the Prior-Year Balance',
      head: ['Prior Item', 'What Happens Next'],
      rows: [
        [
          'Net Capital Loss',
          'Apply against gains, then limited other income. Carry the remainder forward.',
        ],
        [
          'Charitable Gifts Above a Percentage Limit',
          'Generally carry forward up to five years, keeping category and limits.',
        ],
        [
          'Net Operating Loss',
          'Most post-2017 losses carry forward indefinitely. The 80% limit generally affects later use.',
        ],
        ['Passive Loss', 'Usually suspended pending passive income or a qualifying disposition.'],
        [
          'Investment Interest',
          'Unused deduction carries forward, generally limited by net investment income.',
        ],
        [
          'Foreign Tax Credit',
          'Usually back one year and forward ten, subject to category restrictions.',
        ],
        [
          'General Business Credit',
          'Usually back one year and forward twenty. Check exceptions by credit.',
        ],
        ['Minimum Tax Credit', 'Deferral items may generate future credit. Check Form 8801.'],
        [
          'Negative Qualified Business Income',
          'Reduces future QBI before the next deduction calculation.',
        ],
        ['Overpayment Applied Forward', 'A current estimated tax payment. Never deduct it as a loss.'],
      ],
      caption:
        'Check the year of origin. Limitations and carry periods vary by item. Prior use reduces the balance available now.',
    },
    detail: [
      [
        'Read Last Year Before Entering This Year',
        'Compare names, dependents, wage statements, interest accounts and estimated payments line by line. An item that vanished may reflect a closed account or a missing statement. Ask what happened. A child’s birthday can change credit eligibility even if the address and household stay the same.',
      ],
      [
        'Keep the Two PINs Straight',
        'When a self-prepared e-file needs identity verification, use the original prior-year adjusted gross income or the prior self-select PIN as permitted. An amended AGI can cause a mismatch. An identity protection PIN is a separate annual safeguard. Check the IRS instructions for first-time filers or returns that have yet to process.',
      ],
      [
        'Trace the Unused Amount',
        'Write an opening balance, the amount used and the closing balance for each kind of carryover. A short-term loss stays short-term. A long-term loss stays long-term. Use Schedule D and its worksheet before applying the annual deduction ceiling.',
        'For example, a single taxpayer has a $5,000 short-term loss carried into 2025 and a $2,400 short-term gain. With no other capital items, $2,600 of loss remains. With enough taxable income, that entire balance can offset other income this year.',
      ],
      [
        'Look for a Release Event',
        'A suspended passive loss can generally be freed by disposing of the entire interest in a fully taxable transaction with an unrelated party. Selling a fraction is different. For an NOL, check the loss year, whether a special carryback applies, and the modified taxable income limit before assuming a full offset.',
      ],
    ],
    case: [
      'A taxpayer applies $900 of last year’s refund to this year’s tax. How does the preparer ordinarily treat the $900?',
      ['An itemized deduction', 'An estimated tax payment', 'A capital loss', 'An adjustment to wages'],
      1,
      'An overpayment elected forward is a payment toward this year’s tax. It does not reduce gross income.',
    ],
  },
  '1.1.7': {
    section: 'Unit 1 · §1.7',
    refs: ['senior', 'scheduleA'],
    recall:
      'Compare allowable itemized expenses with the correct standard deduction, including age and blindness. Test the new senior deduction separately.',
    focus: 'Which deductions disappear if the taxpayer elects to itemize, and which can remain?',
    graphic: {
      title: 'Build the 2025 Deduction',
      head: ['Starting Status', 'Base', 'Per Age or Blindness Condition'],
      rows: [
        ['Single', '$15,750', '+$2,000'],
        ['Head of Household', '$23,625', '+$2,000'],
        ['Married Filing Jointly', '$31,500', '+$1,600 per spouse per condition'],
        ['Married Filing Separately', '$15,750', '+$1,600 if eligible'],
        ['Qualifying Surviving Spouse', '$31,500', '+$1,600'],
      ],
      caption:
        'For eligible nondependents. This comparison excludes the separate enhanced senior deduction. A $5 filing threshold for separate filers is not a $5 standard deduction.',
    },
    detail: [
      [
        'Build the Correct Standard Amount',
        'For a taxpayer who can be claimed as a dependent, start with the larger of $1,350 or earned income plus $450. Cap the result at the ordinary basic amount for the status, then check any age or blindness addition. For example, an independent single filer who is 67 and blind starts with $15,750 and adds $2,000 twice, reaching $19,750.',
      ],
      [
        'Check Restrictions Before Doing the Math',
        'Besides the separate-spouse rule, a short tax year caused by a change in annual accounting period generally blocks the standard deduction. Most nonresident and dual-status filers cannot claim it. Check treaty exceptions, including the specific rule for certain students and business apprentices from India.',
      ],
      [
        'Compare Schedule A After Limits',
        'Total qualifying unreimbursed medical expenses only above 7.5% of AGI, eligible state and local taxes after their limits, qualifying mortgage and investment interest, eligible gifts and allowable casualty losses. A receipt alone cannot establish the deductible amount.',
        'At $60,000 AGI, 7.5% is $4,500. If eligible medical expenses total $6,100, only $1,600 enters the comparison. Add other allowable itemized deductions before deciding.',
      ],
      [
        'Calculate the Senior Deduction Separately',
        'For 2025 through 2028 an eligible individual age 65 or older can generally claim up to $6,000 on Schedule 1-A, or up to $12,000 if both spouses qualify on a joint return. A valid SSN is required for each claimant. Married claimants generally must file jointly. The deduction begins to phase down above $75,000 of modified AGI or $150,000 on a joint return.',
        'An eligible 67-year-old single filer with a valid SSN and $48,000 of modified AGI can take $17,750 as a standard deduction plus $6,000 separately. If allowable itemized expenses are $19,000, compare that with $17,750. The separate $6,000 can accompany either choice.',
      ],
    ],
    case: [
      'An eligible single filer is 66, is not blind and takes the standard deduction. What is the 2025 standard deduction before any separate Schedule 1-A deduction?',
      ['$15,750', '$16,950', '$23,750', '$17,750'],
      3,
      'Start with $15,750 and add $2,000 for age. A possible $6,000 senior deduction is a separate calculation.',
    ],
  },
  '2.1.1': {
    section: 'Chapter 1 · Business Entity Selection',
    refs: ['llcGuide', 'election', 'ein', 'years', 'corporation', 'qbi'],
    recall:
      'Identify the legal form, then trace the federal classification, return, taxpayer, EIN and tax year. An LLC label alone leaves several of those questions open.',
    focus: 'Who reports the profit, and would the answer change if the business made a valid election?',
    graphic: {
      title: 'Follow the Profit to the Return',
      head: ['Tax Treatment', 'Usual Filing', 'Who Reports Income?'],
      rows: [
        [
          'Individual Sole Proprietor',
          'Schedule C with Form 1040',
          'Owner directly for a typical active business',
        ],
        ['Partnership', 'Form 1065', 'Partners receive Schedule K-1'],
        ['C Corporation', 'Form 1120', 'Corporation, then shareholders on taxable dividends'],
        ['S Corporation', 'Form 1120-S', 'Shareholders receive Schedule K-1'],
      ],
      caption:
        'Start with the domestic LLC defaults, then check elections. A farm or rental may need a different schedule. Special entity-level taxes can still apply to a pass-through.',
    },
    detail: [
      [
        'Separate Legal Form from Tax Treatment',
        'A sole proprietor owns the business directly. A corporation is a distinct legal entity. An LLC may provide its owners state-law liability protection even when disregarded for federal income tax. An S election changes federal treatment without by itself changing the legal entity.',
      ],
      [
        'Choose the Correct Election',
        'Some entities must be classified as corporations. Eligible domestic LLCs can elect corporate classification using Form 8832. An eligible LLC that wants S treatment can generally file Form 2553 directly, which also gives it corporate classification. Check shareholder eligibility, consents and timing before assuming an S election is valid.',
        'After an election to change classification, another change generally must wait 60 months. A newly formed entity’s election effective on formation generally falls outside that restriction. Distinguish a change of an existing classification from the initial selection.',
      ],
      [
        'Decide Whether the EIN Changes',
        'A sole proprietor who incorporates generally needs a new employer identification number for the corporation. A change of business name or address alone generally does not trigger a new number. A corporation electing S status typically keeps its EIN. Check the specific entity’s rule whenever ownership or legal structure changes.',
      ],
      [
        'Choose the Accounting Year',
        'Most C corporations can choose a calendar or permitted fiscal year. S corporations and personal service corporations generally use a calendar year unless an exception applies. Partnerships first look for partners sharing a year and holding more than half of both profits and capital.',
        'If no majority year exists, ask whether all principal partners share one year. A principal partner generally has at least 5% of profits or capital. Otherwise use the least aggregate deferral rules. A qualifying section 444 election generally allows no more than three months’ deferral and can require payments for partnerships and S corporations. Check Form 8716 for the election and Form 1128 for many tax year changes.',
      ],
      [
        'Compare What the Owners Keep',
        'At a 21% federal corporate rate, $100,000 of C corporation taxable income produces $21,000 of federal corporate income tax before credits. A taxable dividend can produce shareholder tax too. A partnership owner may owe tax on allocated income without a cash distribution.',
        'Eligible owners of pass-through businesses may qualify for a deduction of up to 20% of qualified business income. Check taxable income, the type of business and relevant wage or property limitations. The deduction is not automatic, and C corporation income does not qualify.',
      ],
    ],
    case: [
      'Two individuals form an eligible domestic LLC. Both consent to a timely S election effective at formation. Which form generally makes that election and supplies corporate classification?',
      ['Form 2553', 'Form 1065', 'Form 1128', 'Form 1040'],
      0,
      'A valid Form 2553 generally supplies both elections for an eligible LLC. Filing Form 8832 separately is usually unnecessary.',
    ],
  },
  '3.1.1': {
    section: 'Chapter 1 · §§1.1–1.2 and Chapter 4 · §§4.1–4.2',
    refs: ['credentials', 'c230', 'limited', 'afsp', 'poaInstructions', 'fid', 'opr'],
    recall:
      'Check the person’s right to practice, any limits on the matter or IRS office, and then the taxpayer’s authorization. All three must fit.',
    focus:
      'What if the same case moves from examination to Appeals? Would this person still be authorized and eligible?',
    graphic: {
      title: 'Who Can Act at Each Stage?',
      head: ['Role', 'Scope', 'Limit to Check'],
      rows: [
        [
          'Attorney, CPA or EA',
          'Broad practice before the IRS',
          'Good standing, authorization and covered periods',
        ],
        ['Enrolled Actuary', 'Specified statutory matters', 'Primarily actuarial and pension issues'],
        [
          'Enrolled Retirement Plan Agent',
          'Specified retirement plan work',
          'Only matters within the credential',
        ],
        [
          'Eligible AFSP Participant',
          'Limited examination representation',
          'Own prepared and signed return, qualifying years and staff',
        ],
        ['PTIN Alone', 'Paid return preparation', 'No general representation right'],
      ],
      caption:
        'A power of attorney describes a delegation. It cannot expand a person’s professional eligibility. IRS representation and practice in court are separate questions.',
    },
    detail: [
      [
        'Recognize Practice Before the IRS',
        'Practice can include communicating with the IRS for a client, presenting documents, giving covered written advice or appearing at a conference. Merely preparing a return does not establish a right to defend it. Treasury Circular 230 governs practice, and the Office of Professional Responsibility investigates professional misconduct and pursues discipline.',
      ],
      [
        'Read the Scope of a Credential',
        'Attorneys, CPAs and enrolled agents in good standing generally can handle examinations, collection and Appeals. An enrolled actuary’s practice is limited to specified provisions under Circular 230 §10.3(d). Enrolled retirement plan agents likewise have specialized authority. Test the matter against the credential even when its name includes “enrolled.”',
      ],
      [
        'Run the AFSP Test',
        'For modern exam scenarios, a noncredentialed preparer relying on the Annual Filing Season Program needs a valid PTIN and the required Record of Completion for both the return preparation year and the representation year. Check the applicable return and year rules. The preparer must have personally prepared and signed the return under examination.',
        'The preparer may work with permitted examination personnel, customer service representatives and similar staff, including the Taxpayer Advocate Service. Appeals and collection revenue officers are outside this authority. The preparer cannot sign a closing agreement or consent to extend an assessment period for the taxpayer.',
      ],
      [
        'Distinguish Eligibility from Paperwork',
        'An individual can appear for themselves. Certain immediate family members, regular full-time employees, general partners and bona fide officers may qualify to represent a related taxpayer or entity within §10.7. Special eligibility alone does not waive authorization requirements. Check the written authorization and declaration instructions before acting.',
      ],
      [
        'Recognize a Fiduciary',
        'An executor or trustee acting in that capacity takes the taxpayer’s place. Form 56 generally notifies the IRS of the fiduciary relationship. If the executor hires an enrolled agent to represent the estate, the executor may sign Form 2848 for that separate delegation.',
      ],
      [
        'Read the Authorization Precisely',
        'Check the taxpayer, tax matter, form and period in the authorization. A request for historical information alone may call for Form 8821. A request to negotiate on the taxpayer’s behalf generally requires representation authority. Chapter 4 returns to these forms in detail.',
      ],
    ],
    case: [
      'A preparer’s only representation eligibility comes from the Annual Filing Season Program. The preparer signed the return and met all applicable annual requirements. The case moves to Appeals. What changes?',
      [
        'Form 8821 extends the right',
        'The PTIN replaces authorization',
        'The limited right stops before Appeals',
        'Form 2848 removes all limits',
      ],
      2,
      'AFSP eligibility does not extend to Appeals. A power of attorney cannot expand that scope.',
    ],
  },
}
