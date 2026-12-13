export const parts = [
  {
    name: 'Individuals',
    units: [
      'Preliminary work and taxpayer data',
      'Income and assets',
      'Deductions and credits',
      'Tax computation and payments',
      'Advising individual taxpayers',
      'Specialized individual returns',
    ],
  },
  {
    name: 'Businesses',
    units: [
      'Choosing a business entity',
      'Sole proprietors and single-member LLCs',
      'Partnership formation, basis and operations',
      'Partnership distributions and transfers',
      'C corporation formation and capital',
      'C corporation income and distributions',
      'S corporation eligibility and election',
      'S corporation basis and flow-through',
      'LLC classification',
      'Business income and accounting methods',
      'Business deductions',
      'Depreciation and expensing',
      'Amortization, depletion and research costs',
      'Interest, business income deductions and credits',
      'Asset dispositions',
      'Employment taxes and worker status',
      'Information reporting and records',
      'Reading financial statements',
      'Trust and estate income',
      'Gifts and estates',
      'Exempt organizations',
      'Business retirement plans',
      'Agricultural and specialized returns',
    ],
  },
  {
    name: 'Representation',
    units: [
      'Who can practice before the IRS',
      'Circular 230 duties',
      'Sanctions and penalties',
      'Powers of attorney',
      'Building the taxpayer’s case',
      'Legal authority and research',
      'Collection proceedings',
      'Audits and examinations',
      'Appeals',
      'Accuracy, records and e-filing',
    ],
  },
]
const sources = {
  filing: ['Publication 501 · Filing information', 'publications/p501'],
  extension: ['Extensions of time to file', 'filing/get-an-extension-to-file-your-tax-return'],
  pin: ['Identity protection PIN', 'individuals/get-an-identity-protection-pin'],
  residence: [
    'Substantial presence test',
    'individuals/international-taxpayers/substantial-presence-test',
  ],
  aliens: ['Publication 519 · U.S. tax residency', 'publications/p519'],
  loss: ['Topic 409 · Capital gains and losses', 'taxtopics/tc409'],
  llc: [
    'Limited liability companies',
    'businesses/small-businesses-self-employed/limited-liability-company-llc',
  ],
  entity: ['Business structures', 'businesses/small-businesses-self-employed/business-structures'],
  poa: ['Form 2848 · Power of attorney', 'forms-pubs/about-form-2848'],
  info: ['Form 8821 · Tax information authorization', 'forms-pubs/about-form-8821'],
  rights: ['Publication 947 · Practice before the IRS', 'publications/p947'],
}
export const source = (key) => [sources[key][0], 'https://www.irs.gov/' + sources[key][1]]
export const lessons = []
function lesson(id, title, refs, lead, steps, example, trap, questions) {
  const [part, unit, number] = id.split('.').map(Number)
  lessons.push({
    id,
    title,
    part,
    unit,
    number,
    refs,
    lead,
    steps,
    example,
    trap,
    questions: questions.map(([prompt, answers, correct, why], i) => ({
      id: id + '-' + i,
      lesson: id,
      prompt,
      answers,
      correct,
      why,
    })),
  })
}
lesson(
  '1.1.1',
  'Filing requirements, due dates and extensions',
  ['filing', 'extension'],
  'Would you tell someone with a small paycheck to skip filing? First check whether the law requires a return. Then ask whether filing could put money back in their pocket.',
  [
    [
      'Find the right threshold',
      'For 2025, start with filing status, age and whether someone else can claim the taxpayer. For a single person under 65 who cannot be claimed as a dependent, the usual gross income threshold is $15,750. At exactly that amount, filing is required. Dependents have separate rules.',
    ],
    [
      'Look for a second reason to file',
      'A special filing rule can apply below the usual threshold. For instance, net earnings from self-employment of at least $400 generally trigger filing. Someone with only modest wages might also choose to file to recover federal income tax withheld.',
    ],
    [
      'Keep two dates in mind',
      'Most calendar-year filers must file their 2025 return by April 15, 2026. A timely Form 4868 generally gives them until October 15 to file. Estimate the tax and pay by the original deadline to avoid interest on unpaid tax.',
    ],
  ],
  'Mina is 32, single and independent. She has $12,000 in wages and no other income or special filing trigger. She is below the usual threshold. If $220 was withheld and she owes no tax, filing lets her claim that $220 back.',
  '“Must file” and “would benefit from filing” are different questions. Circle the verb before working with the numbers.',
  [
    [
      'Which form requests an automatic extension to file an individual income tax return?',
      ['Form 1040-X', 'Form 4868', 'Form 2848', 'Form W-4'],
      1,
      'Form 4868 extends the time to file. The original payment deadline still applies.',
    ],
    [
      'Eli, 28, is single and cannot be claimed as a dependent. His only income is $15,750 in wages in 2025. What applies?',
      ['Filing is optional', 'He files only for a refund', 'He must file', 'He files only if over 65'],
      2,
      'The threshold includes the boundary. His wages equal the $15,750 filing threshold.',
    ],
  ],
)
lesson(
  '1.1.2',
  'Choosing a filing status',
  ['filing'],
  'Start with a date. For most taxpayers, the answer to “Were you married on December 31?” determines which filing statuses to examine first.',
  [
    [
      'Establish marital status',
      'A final divorce by year-end generally means the taxpayer is unmarried for the year. A December wedding generally means married for the year. A spouse’s death during the year can leave the joint filing option open if the survivor has not remarried and the other conditions are met.',
    ],
    [
      'Test head of household',
      'Look for someone unmarried or considered unmarried who paid more than half the cost of keeping up a home. A qualifying person generally must live there for more than half the year. There is a special rule for a qualifying parent.',
    ],
    [
      'Separate the two support questions',
      'Keeping up a home includes rent, utilities and food eaten at home. Clothing, tuition and vacations do not count toward that household cost test. A child’s own support is a separate dependency issue.',
    ],
  ],
  'June is divorced and her qualifying daughter lives with her all year. June pays $14,000 of the $24,000 cost to keep up their home. She pays more than half, so she meets that cost test.',
  'Paying exactly half fails the household cost test. Read the word “more” literally.',
  [
    [
      'Which expense counts toward the cost of keeping up a home?',
      ['School tuition', 'Vacation airfare', 'Clothing', 'Rent'],
      3,
      'Rent is a household expense. The other expenses may benefit the family but fall outside this test.',
    ],
    [
      'A parent pays $9,000 of the $18,000 household cost. Does this meet the head of household cost test?',
      [
        'No, it must exceed half',
        'Yes, exactly half works',
        'Yes, if rent was paid',
        'Only for two children',
      ],
      0,
      'The parent must pay more than $9,000 to meet this particular test.',
    ],
  ],
)
lesson(
  '1.1.3',
  'Qualifying children and relatives',
  ['filing'],
  'Before adding up support, decide whose contributions matter. The child test and the relative test ask two different questions.',
  [
    [
      'Test the child first',
      'Check relationship, age, residency, support and joint return rules. Generally the child must live with the taxpayer for more than half the year and must not provide more than half of their own support. Temporary absences for school may count as time at home.',
    ],
    [
      'Try the relative rules next',
      'A qualifying relative cannot be anyone’s qualifying child. Check relationship or household membership, the gross income limit and support. For 2025, gross income generally must be less than $5,200. The taxpayer generally must provide more than half the person’s support.',
    ],
    [
      'Check the common restrictions',
      'Consider the rules for citizenship or residence, joint returns and whether the taxpayer can be claimed by someone else. Passing one support test alone never settles the entire claim.',
    ],
  ],
  'Luis covers $5,000 of his own $10,000 support. His mother and grandmother cover the rest. He has supplied exactly half, so he passes the qualifying child support test. His mother need not supply over half herself for that test.',
  'Money a student earns and saves is different from money the student spends on support.',
  [
    [
      'Whose own contribution is central to the qualifying child support test?',
      ['The child’s', 'The oldest parent’s', 'The landlord’s', 'A sibling’s'],
      0,
      'The question is whether the child provided more than half of their own support.',
    ],
    [
      'For 2025, which gross income falls below the usual qualifying relative limit?',
      ['$5,250', '$5,200', '$5,199', '$6,000'],
      2,
      'The limit is strictly less than $5,200. Passing it leaves the other tests to check.',
    ],
  ],
)
lesson(
  '1.1.4',
  'Taxpayer identification and IP PINs',
  ['pin'],
  'An identity protection PIN is an extra check on the identity of the person filing. Keep the person’s taxpayer identification number and the annual PIN in separate boxes.',
  [
    [
      'Identify the person',
      'A taxpayer uses a Social Security number or, when applicable, an individual taxpayer identification number. An IP PIN works alongside that identifier to help prevent someone else filing in the taxpayer’s name.',
    ],
    [
      'Match the PIN to the filing year',
      'The IRS issues a new six-digit IP PIN each calendar year. Use the current PIN for federal returns filed during that year, including a return for a prior tax year.',
    ],
    [
      'Check every person listed',
      'A spouse or dependent can have a PIN too. Follow the return instructions for the individual who received it. A missing or incorrect PIN can cause an electronic rejection.',
    ],
  ],
  'Sam files a late 2024 return and a 2025 return in 2026. For both returns Sam enters the IP PIN issued for 2026.',
  'Read the date the return is actually filed. Never enter real identification numbers into study notes or a chatbot.',
  [
    [
      'How many digits are in an IRS identity protection PIN?',
      ['Four', 'Five', 'Nine', 'Six'],
      3,
      'An IP PIN is a six-digit identity safeguard.',
    ],
    [
      'A late 2023 return is filed in 2026. Which IP PIN does the taxpayer use?',
      ['2023', '2026', '2024', '2025'],
      1,
      'The current calendar year of filing determines the PIN to use.',
    ],
  ],
)
lesson(
  '1.1.5',
  'Tax residency and substantial presence',
  ['residence', 'aliens'],
  'For a noncitizen, physical presence can affect federal tax residency. When the problem asks for the substantial presence test, keep a separate line for each year.',
  [
    [
      'Check the current year',
      'Start by checking which days count. The individual needs at least 31 countable days in the current year. Some people and some types of days are excluded.',
    ],
    [
      'Weight the three years',
      'Count every eligible day this year, one-third of eligible days last year and one-sixth from two years ago. The weighted sum must reach at least 183 days.',
    ],
    [
      'Check for exceptions',
      'Consider any excluded days, a possible closer connection exception and treaty rules before drawing a final conclusion. The green card test is a separate route to residency.',
    ],
  ],
  'A visitor has 120 countable days in each of three years. The weighted calculation is 120 + 40 + 20 = 180. The visitor meets the 31-day condition but falls three days short of 183.',
  'Always check both conditions. A large weighted total cannot cure a current-year count of 30 days.',
  [
    [
      'What fraction of last year’s eligible days counts toward substantial presence?',
      ['All', 'One-third', 'One-half', 'One-sixth'],
      1,
      'Use all current days, one-third of the preceding year and one-sixth of the second preceding year.',
    ],
    [
      'For substantial presence, what is the weighted total for 120 eligible days in each of three years?',
      ['360', '120', '180', '240'],
      2,
      '120 plus 40 plus 20 gives 180 weighted days.',
    ],
  ],
)
lesson(
  '1.1.6',
  'Prior returns and capital loss carryovers',
  ['loss'],
  'An old return can change this year’s result. Find unused losses before deciding what part of a new gain is taxable.',
  [
    [
      'Find the starting balance',
      'Check the prior Schedule D and its Capital Loss Carryover Worksheet. Keep short-term and long-term balances separate. A loss already used cannot be deducted again.',
    ],
    [
      'Offset gains first',
      'Combine the carryover with current capital gains and losses using Schedule D. Only after netting do you know whether a net capital loss remains.',
    ],
    [
      'Apply the annual limit',
      'An individual can generally deduct up to $3,000 of net capital loss against other income per year, or $1,500 if married filing separately. Use the worksheet for the unused balance.',
    ],
  ],
  'Rosa is single with sufficient taxable income. After all capital gains and losses are combined, she has a $5,000 net loss. She deducts $3,000 this year and carries $2,000 forward.',
  'The $3,000 ceiling applies to the net loss against other income. A larger loss can still offset capital gains.',
  [
    [
      'What is the usual annual net capital loss limit against other income for a married person filing separately?',
      ['$3,000', '$5,000', '$2,500', '$1,500'],
      3,
      'The usual $3,000 amount is halved for married filing separately.',
    ],
    [
      'A single filer with sufficient income has a $7,000 net capital loss and deducts $3,000. How much remains?',
      ['$4,000', '$7,000', '$3,000', '$0'],
      0,
      'The remaining $4,000 generally carries forward, subject to the worksheet.',
    ],
  ],
)
lesson(
  '1.1.7',
  'Standard or itemized deductions',
  ['filing'],
  'Start by checking whether a choice is available. If both methods are available, compare the deductions after applying the relevant limits.',
  [
    [
      'Check eligibility',
      'A married person filing separately whose spouse itemizes generally cannot claim a standard deduction. Special rules also apply to dependents and certain nonresidents.',
    ],
    [
      'Find the base amount',
      'In 2025 the basic standard deduction is $15,750 for single filers, $23,625 for heads of household and $31,500 for a married couple filing jointly. Check age, blindness and dependency before using the base amount.',
    ],
    [
      'Compare allowable amounts',
      'Add the itemized deductions allowed on Schedule A after limits. A larger deduction generally reduces taxable income further. Calculate carefully if another rule depends on the choice.',
    ],
  ],
  'Dee is single, 40, independent and eligible for the basic standard deduction. Her allowable itemized expenses total $16,400. Itemizing can reduce taxable income by $650 more than the standard deduction.',
  'A $650 additional deduction does not mean $650 less tax. The tax effect depends on the tax calculation.',
  [
    [
      'What is the 2025 basic standard deduction for head of household?',
      ['$23,625', '$31,500', '$15,750', '$18,000'],
      0,
      'The basic head of household amount is $23,625 before individual adjustments.',
    ],
    [
      'One spouse itemizes on a separate return. What is generally true of the other spouse filing separately?',
      [
        'Must file jointly',
        'Can take half the base',
        'Cannot take the standard deduction',
        'Must claim a dependent',
      ],
      2,
      'The separate filer generally loses the standard deduction when the other spouse itemizes.',
    ],
  ],
)
lesson(
  '2.1.1',
  'Choosing a business entity',
  ['entity', 'llc'],
  'When an exam question names an LLC, pause before choosing a tax form. State law identifies the legal entity. Federal tax classification depends on ownership and elections.',
  [
    [
      'Count the owners',
      'A domestic limited liability company with a single owner generally defaults to a disregarded entity for federal income tax. An individual owner typically reports an active sole business on Schedule C.',
    ],
    [
      'Check for an election',
      'A domestic LLC with two or more members generally defaults to partnership treatment. An eligible LLC can elect corporate treatment. Look for an election before applying the default.',
    ],
    [
      'Read the kind of tax',
      'Disregarded status for income tax does not erase every obligation. A single-member LLC can be a separate entity for employment taxes and certain excise taxes.',
    ],
  ],
  'Two unrelated designers organize a domestic LLC and make no tax election. Start with a partnership return. If one designer had been the sole owner, the income tax default would change.',
  'The letters LLC tell you the legal form. Find the owner count and elections to determine federal income tax treatment.',
  [
    [
      'Two unrelated owners form a domestic LLC without a tax election. What is its usual federal income tax classification?',
      ['S corporation', 'Trust', 'Partnership', 'C corporation'],
      2,
      'A domestic LLC with multiple members defaults to a partnership absent a different election or special rule.',
    ],
    [
      'A domestic LLC owned by one individual makes no election. What is its usual federal income tax status?',
      ['Disregarded entity', 'Partnership', 'S corporation', 'Exempt organization'],
      0,
      'A single owner generally reports the LLC’s income directly when the default applies.',
    ],
  ],
)
lesson(
  '3.1.1',
  'Who can represent a taxpayer?',
  ['rights', 'poa', 'info'],
  'Separate what the professional is qualified to do from what this taxpayer authorized. A person may have the right credentials and still need permission to act.',
  [
    [
      'Check eligibility',
      'Enrolled agents, attorneys and CPAs in good standing generally have broad rights to represent taxpayers before the IRS. Other preparers may have limited rights. Preparing a return alone does not give unlimited authority.',
    ],
    [
      'Read the requested action',
      'A taxpayer who wants an eligible practitioner to act on their behalf generally uses Form 2848. Check the covered matters and periods before acting.',
    ],
    [
      'Distinguish access from advocacy',
      'Form 8821 allows a designee to inspect or receive the specified tax information. It does not give the designee power to advocate for the taxpayer before the IRS.',
    ],
  ],
  'An enrolled agent has a client’s authorization to receive information on Form 8821. The client now wants the agent to argue a disputed adjustment. The agent should obtain appropriate representation authority, generally on Form 2848.',
  'Ask whether the client wants someone to read information or speak on their behalf. The verb points to the form.',
  [
    [
      'Which IRS form generally authorizes an eligible practitioner to represent a taxpayer?',
      ['Form 8821', 'Form 2848', 'Form 4868', 'Form 1040-X'],
      1,
      'Form 2848 grants a power of attorney for the matters and periods specified.',
    ],
    [
      'A client wants a designee to inspect tax information without authority to represent them. Which form fits?',
      ['Form 4868', 'Form W-4', 'Form 2848', 'Form 8821'],
      3,
      'Form 8821 grants specified information access without representation authority.',
    ],
  ],
)
export const questions = lessons.flatMap((l) => l.questions)
export const findLesson = (id) => lessons.find((l) => l.id === id)
export const question = (id) => questions.find((q) => q.id === id)
export const glossary = [
  [
    'Capital loss carryover',
    'An unused capital loss that moves to a later tax year under the capital loss rules.',
    6,
  ],
  [
    'Dependent',
    'A person who satisfies the qualifying child or qualifying relative rules and the other required tests.',
    3,
  ],
  [
    'Disregarded entity',
    'An entity generally treated as part of its owner for federal income tax purposes.',
    8,
  ],
  [
    'Enrolled agent (EA)',
    'A tax professional federally authorized to represent taxpayers before the IRS.',
    9,
  ],
  [
    'Filing status',
    'The category used to determine many thresholds, deductions and rates on an individual return.',
    2,
  ],
  [
    'Form 2848',
    'Power of Attorney and Declaration of Representative. Used to authorize an eligible representative for specified tax matters.',
    9,
  ],
  [
    'Form 4868',
    'Application for an automatic extension of the deadline to file an individual income tax return.',
    1,
  ],
  [
    'Form 8821',
    'Tax Information Authorization. Allows access to specified information without representation rights.',
    9,
  ],
  [
    'Gross income',
    'Income in money, property, goods or services that is not exempt from tax. Specific rules apply for filing thresholds.',
    1,
  ],
  [
    'Head of household',
    'A filing status that generally requires an unmarried or considered unmarried filer, a qualifying person and payment of more than half the cost of keeping up a home.',
    2,
  ],
  [
    'IP PIN',
    'An annual six-digit Identity Protection PIN that helps the IRS confirm a filer’s identity.',
    4,
  ],
  [
    'Itemized deductions',
    'Allowable expenses listed on Schedule A, generally claimed in place of the standard deduction.',
    7,
  ],
  [
    'Limited liability company (LLC)',
    'An entity created under state law whose federal tax classification can depend on elections and the number of owners.',
    8,
  ],
  [
    'Qualifying child',
    'A potential dependent who meets relationship, age, residency, support and joint return tests.',
    3,
  ],
  [
    'Qualifying relative',
    'A potential dependent who meets the qualifying relative rules, including income and support requirements.',
    3,
  ],
  ['Schedule D', 'The schedule used to summarize capital gains and losses on an individual return.', 6],
  [
    'Standard deduction',
    'An amount that reduces income before tax is figured, based on filing status and other factors.',
    7,
  ],
  [
    'Substantial presence test',
    'A test for federal tax residency using current-year presence and a weighted three-year day count.',
    5,
  ],
  ['Withholding', 'Tax taken from a payment and sent to the government on the recipient’s behalf.', 1],
].map(([term, definition, n]) => ({ term, definition, lesson: lessons[n - 1].id }))
