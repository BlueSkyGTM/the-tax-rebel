import practiceSet from './lessons/practice-set.js'
import { extendCollection, extendDeep } from './collection.js'
import decisions from './lessons/decisions.js'
import applications from './lessons/applications.js'
import reasoning from './lessons/reasoning.js'
import businessCases from './lessons/business-cases.js'
import individualCases from './lessons/individual-cases.js'
import records from './lessons/records.js'
import coverage from './lessons/coverage.js'
import { alternatives } from './practice.js'
import study from './study-map.json' with { type: 'json' }
import individuals from './lessons/part1.js'
import businesses from './lessons/part2.js'
import businessFinal from './lessons/business-final.js'
import representation from './lessons/part3.js'
import workshops from './lessons/workshops.js'
import completion from './lessons/completion.js'
import gaps from './lessons/gaps.js'
import { guide } from './guide.js'
import examRows from './lessons/exam/index.js'
import targetedRows from './lessons/targeted/index.js'
export const parts = [
  {
    name: 'Individuals',
    units: [
      'Preliminary Work and Taxpayer Data',
      'Income and Assets',
      'Deductions and Credits',
      'Tax Computation and Payments',
      'Advising Individual Taxpayers',
      'Specialized Individual Returns',
    ],
  },
  {
    name: 'Businesses',
    units: [
      'Choosing a Business Entity',
      'Sole Proprietors and Single-Member LLCs',
      'Partnership Formation, Basis and Operations',
      'Partnership Distributions, Transfers and Termination',
      'C Corporation Formation and Capital',
      'C Corporation Income, Distributions and Special Taxes',
      'S Corporation Eligibility and Election',
      'S Corporation Basis, Distributions and Flow-Through',
      'LLC Classification',
      'Business Income and Accounting Methods',
      'Business Deductions',
      'Depreciation, Section 179 and Bonus Depreciation',
      'Amortization, Depletion, Research and Production Property',
      'Business Interest, QBI and Credits',
      'Asset Dispositions',
      'Employment Taxes and Worker Status',
      'Information Reporting and Records',
      'Analyzing Financial Records and Advising Businesses',
      'Trust and Estate Income',
      'Gifts and Estates',
      'Exempt Organizations',
      'Business Retirement Plans',
      'Agricultural and Specialized Returns',
    ],
  },
  {
    name: 'Representation',
    units: [
      'Who Can Practice Before the IRS',
      'Circular 230 Duties',
      'Sanctions, Penalties and Disreputable Conduct',
      'Powers of Attorney and Authorizations',
      'Building the Taxpayer’s Case',
      'Legal Authority and Research',
      'Collection Proceedings',
      'Audits and Examinations',
      'Appeals',
      'Accuracy, Records and E-Filing',
    ],
  },
]
const sources = {
  tin: ['Taxpayer Identification Numbers', 'tin/taxpayer-identification-numbers-tin'],
  itin: [
    'Individual Taxpayer Identification Number',
    'individuals/individual-taxpayer-identification-number',
  ],
  eitc: [
    'Earned Income Credit Eligibility',
    'credits-deductions/individuals/earned-income-tax-credit/who-qualifies-for-the-earned-income-tax-credit-eitc',
  ],
  ctc: ['Schedule 8812 · Child and Dependent Credits', 'instructions/i1040s8'],
  senior: ['Form 1040 · Schedule 1-A and Payments', 'instructions/i1040gi'],
  scheduleA: ['Schedule A · Itemized Deductions', 'instructions/i1040sca'],
  nol: ['Form 172 · Net Operating Losses', 'instructions/i172'],
  charity: ['Publication 526 · Charitable Contributions', 'publications/p526'],
  passive: ['Publication 925 · Passive Activities', 'publications/p925'],
  interest: ['Publication 550 · Investment Interest', 'publications/p550'],
  foreign: ['Publication 514 · Foreign Tax Credit', 'publications/p514'],
  bizcredit: ['Form 3800 · General Business Credit', 'instructions/i3800'],
  amt: ['Form 8801 · Prior-Year Minimum Tax', 'instructions/i8801'],
  qbi: ['Form 8995 · Qualified Business Income', 'instructions/i8995'],
  ein: ['When to Get a New EIN', 'businesses/small-businesses-self-employed/when-to-get-a-new-ein'],
  years: ['Publication 538 · Tax Years', 'publications/p538'],
  corporation: ['Form 1120 · Corporate Tax', 'instructions/i1120'],
  llcGuide: ['Publication 3402 · LLC Classification', 'publications/p3402'],
  election: ['Form 2553 · S Election', 'instructions/i2553'],
  afsp: ['Revenue Procedure 2014-42 · §6', 'pub/irs-drop/rp-14-42.pdf#page=10'],
  credentials: [
    'Preparer Credentials and Qualifications',
    'tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications',
  ],
  poaInstructions: ['Form 2848 Instructions', 'instructions/i2848'],
  fid: ['Form 56 · Fiduciary Relationships', 'instructions/i56'],
  opr: [
    'Office of Professional Responsibility and Circular 230',
    'tax-professionals/office-of-professional-responsibility-and-circular-230',
  ],
  agi: [
    'Validating an Electronic Return',
    'individuals/validating-your-electronically-filed-tax-return',
  ],
  c230: ['31 CFR §10.3 · Who May Practice', 'https://www.law.cornell.edu/cfr/text/31/10.3'],
  limited: ['31 CFR §10.7 · Limited Practice', 'https://www.law.cornell.edu/cfr/text/31/10.7'],

  filing: ['Publication 501 · Filing Information', 'publications/p501'],
  extension: ['Extensions of Time to File', 'filing/get-an-extension-to-file-your-tax-return'],
  pin: ['Identity Protection PIN', 'individuals/get-an-identity-protection-pin'],
  residence: [
    'Substantial Presence Test',
    'individuals/international-taxpayers/substantial-presence-test',
  ],
  aliens: ['Publication 519 · U.S. Tax Residency', 'publications/p519'],
  loss: ['Topic 409 · Capital Gains and Losses', 'taxtopics/tc409'],
  llc: [
    'Limited Liability Companies',
    'businesses/small-businesses-self-employed/limited-liability-company-llc',
  ],
  entity: ['Business Structures', 'businesses/small-businesses-self-employed/business-structures'],
  poa: ['Form 2848 · Power of Attorney', 'forms-pubs/about-form-2848'],
  info: ['Form 8821 · Tax Information Authorization', 'forms-pubs/about-form-8821'],
  rights: ['Publication 947 · Practice Before the IRS', 'publications/p947'],
}
export const source = (key) => [sources[key][0], new URL(sources[key][1], 'https://www.irs.gov/').href]
export const lessons = []
// Targeted quiz questions cite a source saved with their lesson's deeper reading.
const citeFor = (lesson, key) => lesson + (key.includes(':') ? '/' + key.replace(':', '/') : '/deep/' + key)
const moreCount = {}
const targeted = targetedRows.map(([lesson, key, type, difficulty, prompt, answers, why, hint]) => {
  const n = (moreCount[lesson] = (moreCount[lesson] ?? -1) + 1)
  return { id: lesson + '-more-' + n, lesson, prompt, answers, correct: 0, why, hint, type, difficulty, cite: citeFor(lesson, key), targeted: true }
})
function lesson(id, title, refs, lead, steps, example, trap, questions) {
  const [part, unit, number] = id.split('.').map(Number)
  const { section, recall, focus, detail, graphic, case: scenario, refs: additional = [] } = guide[id]
  lessons.push({
    section,
    recall,
    focus,
    detail,
    graphic,
    id,
    title,
    part,
    unit,
    number,
    refs: [...refs, ...additional],
    lead,
    steps,
    example,
    trap,
    questions: [...questions, scenario].map(([prompt, answers, correct, why], i) => ({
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
  'Filing Requirements, Due Dates and Extensions',
  ['filing', 'extension'],
  'Would you tell someone with a small paycheck to skip filing? First check whether the law requires a return. Then ask whether filing could put money back in their pocket.',
  [
    [
      'Find the Right Threshold',
      'For 2025, start with filing status, age and whether someone else can claim the taxpayer. For a single person under 65 who cannot be claimed as a dependent, the usual gross income threshold is $15,750. At exactly that amount, filing is required. Dependents have separate rules.',
    ],
    [
      'Look for a Second Reason to File',
      'A special filing rule can apply below the usual threshold. For instance, net earnings from self-employment of at least $400 generally trigger filing. Someone with only modest wages might also choose to file to recover federal income tax withheld.',
    ],
    [
      'Keep Two Dates in Mind',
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
  'Choosing a Filing Status',
  ['filing'],
  'Start with a date. For most taxpayers, the answer to “Were you married on December 31?” determines which filing statuses to examine first.',
  [
    [
      'Establish Marital Status',
      'A final divorce by year-end generally means the taxpayer is unmarried for the year. A December wedding generally means married for the year. A spouse’s death during the year can leave the joint filing option open if the survivor has not remarried and the other conditions are met.',
    ],
    [
      'Test Head of Household',
      'Look for someone unmarried or considered unmarried who paid more than half the cost of keeping up a home. A qualifying person generally must live there for more than half the year. There is a special rule for a qualifying parent.',
    ],
    [
      'Separate the Two Support Questions',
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
  'Qualifying Children and Relatives',
  ['filing'],
  'Before adding up support, decide whose contributions matter. The child test and the relative test ask two different questions.',
  [
    [
      'Test the Child First',
      'Check relationship, age, residency, support and joint return rules. Generally the child must live with the taxpayer for more than half the year and must not provide more than half of their own support. Temporary absences for school may count as time at home.',
    ],
    [
      'Try the Relative Rules Next',
      'A qualifying relative cannot be anyone’s qualifying child. Check relationship or household membership, the gross income limit and support. For 2025, gross income generally must be less than $5,200. The taxpayer generally must provide more than half the person’s support.',
    ],
    [
      'Check the Common Restrictions',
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
  'Taxpayer Identification and Identity Protection',
  ['pin'],
  'An identity protection PIN is an extra check on the identity of the person filing. Keep the person’s taxpayer identification number and the annual PIN in separate boxes.',
  [
    [
      'Identify the Person',
      'A taxpayer uses a Social Security number or, when applicable, an individual taxpayer identification number. An IP PIN works alongside that identifier to help prevent someone else filing in the taxpayer’s name.',
    ],
    [
      'Match the PIN to the Filing Year',
      'The IRS issues a new six-digit IP PIN each calendar year. Use the current PIN for federal returns filed during that year, including a return for a prior tax year.',
    ],
    [
      'Check Every Person Listed',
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
  'Citizenship, Tax Residency and Substantial Presence',
  ['residence', 'aliens'],
  'For a noncitizen, physical presence can affect federal tax residency. When the problem asks for the substantial presence test, keep a separate line for each year.',
  [
    [
      'Check the Current Year',
      'Start by checking which days count. The individual needs at least 31 countable days in the current year. Some people and some types of days are excluded.',
    ],
    [
      'Weight the Three Years',
      'Count every eligible day this year, one-third of eligible days last year and one-sixth from two years ago. The weighted sum must reach at least 183 days.',
    ],
    [
      'Check for Exceptions',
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
  'Prior-Year Returns and Carryovers',
  ['loss'],
  'An old return can change this year’s result. Find unused losses before deciding what part of a new gain is taxable.',
  [
    [
      'Find the Starting Balance',
      'Check the prior Schedule D and its Capital Loss Carryover Worksheet. Keep short-term and long-term balances separate. A loss already used cannot be deducted again.',
    ],
    [
      'Offset Gains First',
      'Combine the carryover with current capital gains and losses using Schedule D. Only after netting do you know whether a net capital loss remains.',
    ],
    [
      'Apply the Annual Limit',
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
  'Standard or Itemized Deductions',
  ['filing'],
  'Start by checking whether a choice is available. If both methods are available, compare the deductions after applying the relevant limits.',
  [
    [
      'Check Eligibility',
      'A married person filing separately whose spouse itemizes generally cannot claim a standard deduction. Special rules also apply to dependents and certain nonresidents.',
    ],
    [
      'Find the Base Amount',
      'In 2025 the basic standard deduction is $15,750 for single filers, $23,625 for heads of household and $31,500 for a married couple filing jointly. Check age, blindness and dependency before using the base amount.',
    ],
    [
      'Compare Allowable Amounts',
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
        'Can claim half the usual amount',
        'Loses the standard deduction',
        'Must claim a dependent',
      ],
      2,
      'The separate filer generally loses the standard deduction when the other spouse itemizes.',
    ],
  ],
)
lesson(
  '2.1.1',
  'Choosing a Business Entity',
  ['entity', 'llc'],
  'When an exam question names an LLC, pause before choosing a tax form. State law identifies the legal entity. Federal tax classification depends on ownership and elections.',
  [
    [
      'Count the Owners',
      'A domestic limited liability company with a single owner generally defaults to a disregarded entity for federal income tax. An individual owner typically reports an active sole business on Schedule C.',
    ],
    [
      'Check for an Election',
      'A domestic LLC with two or more members generally defaults to partnership treatment. An eligible LLC can elect corporate treatment. Look for an election before applying the default.',
    ],
    [
      'Read the Kind of Tax',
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
      ['Disregarded Entity', 'Partnership', 'S corporation', 'Exempt organization'],
      0,
      'A single owner generally reports the LLC’s income directly when the default applies.',
    ],
  ],
)
lesson(
  '3.1.1',
  'Who Can Represent a Taxpayer?',
  ['rights', 'poa', 'info'],
  'Separate what the professional is qualified to do from what this taxpayer authorized. A person may have the right credentials and still need permission to act.',
  [
    [
      'Check Eligibility',
      'Enrolled agents, attorneys and CPAs in good standing generally have broad rights to represent taxpayers before the IRS. Other preparers may have limited rights. Preparing a return alone does not give unlimited authority.',
    ],
    [
      'Read the Requested Action',
      'A taxpayer who wants an eligible practitioner to act on their behalf generally uses Form 2848. Check the covered matters and periods before acting.',
    ],
    [
      'Distinguish Access from Advocacy',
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
// Keep legacy IDs intact. In particular, old notebook and glossary records use
// pilot lesson order, which differs from the complete reading order.
const pilot = [...lessons]
const terms = [
  {term:'Alternative Minimum Taxable Income (AMTI)',definition:'The income base after the adjustments and preferences used to figure alternative minimum tax, before the AMT exemption.',lesson:'1.4.2'},
  {term:'Collection Appeals Program (CAP)',definition:'An expedited IRS process for challenging certain collection actions. A CAP determination has no direct route to judicial review under CAP.',lesson:'3.7.2'}
]
for (const [key, entry] of Object.entries(study.catalog)) sources['map/' + key] = entry
export const moduleFor = l => study.modules[l.part + '.' + l.unit]
for (const item of [...individuals, ...businesses, ...businessFinal, ...representation, ...workshops, ...completion, ...coverage, ...records, ...individualCases, ...businessCases, ...gaps]) {
  const [id, title, lead, recall, sections, [heading, caption, ...flow], example, trap, focus, checks, vocabulary, citations = []] = item
  const [part, unit, number] = id.split('.').map(Number)
  const section = (part === 1 ? 'Unit ' : 'Chapter ') + unit
  const refs = citations.map((entry, index) => {
    const key = id + '/' + index
    sources[key] = entry
    return key
  })
  const questions = checks.map(([prompt, answers, correct, why, hint], index) => ({
    id: id + '-' + index, lesson: id, prompt, answers, correct, why, hint,
  }))
  lessons.push({ id, part, unit, number, title, lead, recall, section, refs,
    steps: sections.slice(0, 2), detail: sections.slice(2), example, trap, focus, questions,
    graphic: {title: heading, caption, flow} })
  for (const [term, definition] of vocabulary) terms.push({term:term==='Collection Due Process'?'Collection Due Process (CDP)':term, definition, lesson: id})
}
lessons.sort((a,b) => a.part-b.part || a.unit-b.unit || a.number-b.number)
for (const lesson of lessons) {
  lesson.reasoning = reasoning[lesson.id]
  // Append for stable section IDs. The reader places each passage beside its rule.
  lesson.outlineSize = lesson.steps.length + lesson.detail.length
  lesson.after = []
  lesson.passageSources = {}
  function appendPassages(rows, prefix) {
    for (const [id, after, passage, title, url] of rows) {
      if (id !== lesson.id) continue
      const key = prefix + '/' + id + '/' + lesson.after.length
      sources[key] = [title, url]
      lesson.refs.push(key)
      lesson.passageSources[lesson.steps.length + lesson.detail.length] = { title, url }
      lesson.after.push(after - 1)
      lesson.detail.push([title, passage])
    }
  }
  // Preserve saved positions from both earlier releases.
  appendPassages(applications, 'application')
  extendCollection(lesson, sources, terms)
  appendPassages(decisions, 'decision')
  extendDeep(lesson, sources, terms)
  lesson.questions.push(...practiceSet.filter(q => q.lesson === lesson.id))
  lesson.questions.push(...targeted.filter(q => q.lesson === lesson.id))
  const unit = moduleFor(lesson)
  const seen = new Set()
  lesson.refs = [...lesson.refs, ...[unit.primary, ...unit.supporting].map(k => 'map/' + k)].filter(key => {
    const url = source(key)[1].split('#')[0]
    if (seen.has(url)) return false
    seen.add(url)
    return true
  })
}
export function relatedLessons(lesson) {
  const peers = lessons.filter(l => l.part === lesson.part && l.unit === lesson.unit)
  const i = peers.indexOf(lesson)
  const refs = new Set(lesson.refs.map(k => source(k)[1]))
  const related = moduleFor(lesson).relatedModules.map(id => {
    const candidates = lessons.filter(l => l.part + '.' + l.unit === id)
    const rank = l => l.refs.filter(k => refs.has(source(k)[1])).length
    return candidates.sort((a,b) => rank(b)-rank(a))[0]
  })
  return [peers[i+1] || peers[i-1], ...related].filter(Boolean)
}
export const questions = lessons.flatMap((l) => l.questions)
export const findLesson = (id) => lessons.find((l) => l.id === id)
// Exam-only questions cite a source saved with their lesson's deeper reading.
const examCount = {}
export const examQuestions = examRows.map(([lesson, key, type, difficulty, prompt, answers, why, hint]) => {
  const n = (examCount[lesson] = (examCount[lesson] ?? -1) + 1)
  return { id: lesson + '-exam-' + n, lesson, prompt, answers, correct: 0, why, hint, type, difficulty, cite: citeFor(lesson, key), examOnly: true }
})
const byId = new Map([...questions, ...examQuestions, ...alternatives].map(q => [q.id, q]))
export const question = (id) => byId.get(id)
export const glossary = [
  [
    'Capital Loss Carryover',
    'An unused capital loss that moves to a later tax year under the capital loss rules.',
    6,
  ],
  [
    'Dependent',
    'A person who satisfies the qualifying child or qualifying relative rules and the other required tests.',
    3,
  ],
  [
    'Disregarded Entity',
    'An entity generally treated as part of its owner for federal income tax purposes.',
    8,
  ],
  [
    'Enrolled Agent (EA)',
    'A tax professional federally authorized to represent taxpayers before the IRS.',
    9,
  ],
  [
    'Filing Status',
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
    'Gross Income',
    'Income in money, property, goods or services that is not exempt from tax. Specific rules apply for filing thresholds.',
    1,
  ],
  [
    'Head of Household',
    'A filing status that generally requires an unmarried or considered unmarried filer, a qualifying person and payment of more than half the cost of keeping up a home.',
    2,
  ],
  [
    'IP PIN',
    'An annual six-digit Identity Protection PIN that helps the IRS confirm a filer’s identity.',
    4,
  ],
  [
    'Itemized Deductions',
    'Allowable expenses listed on Schedule A, generally claimed in place of the standard deduction.',
    7,
  ],
  [
    'Limited Liability Company (LLC)',
    'An entity created under state law whose federal tax classification can depend on elections and the number of owners.',
    8,
  ],
  [
    'Qualifying Child',
    'A potential dependent who meets relationship, age, residency, support and joint return tests.',
    3,
  ],
  [
    'Qualifying Relative',
    'A potential dependent who meets the qualifying relative rules, including income and support requirements.',
    3,
  ],
  ['Schedule D', 'The schedule used to summarize capital gains and losses on an individual return.', 6],
  [
    'Standard Deduction',
    'An amount that reduces income before tax is figured, based on filing status and other factors.',
    7,
  ],
  [
    'Substantial Presence Test',
    'A test for federal tax residency using current-year presence and a weighted three-year day count.',
    5,
  ],
  [
    'Adjusted Gross Income (AGI)',
    'Gross income after adjustments to income and before the standard or itemized deduction.',
    6,
  ],
  [
    'Annual Filing Season Program (AFSP)',
    'A voluntary IRS program. Eligible participants have limited representation rights for specific returns.',
    9,
  ],
  [
    'Adoption Taxpayer Identification Number (ATIN)',
    'A temporary number for a qualifying pending U.S. adoption when an SSN cannot yet be obtained.',
    4,
  ],
  ['Circular 230', 'Treasury regulations governing practice before the IRS.', 9],
  ['Employer Identification Number (EIN)', 'A federal identifier for a business or other entity.', 8],
  ['Form 56', 'Notice to the IRS that a fiduciary relationship begins or ends.', 9],
  ['Form 2553', 'The election used by eligible entities to choose S corporation status.', 8],
  ['Form 8832', 'The election used by an eligible entity to select a federal tax classification.', 8],
  [
    'Individual Taxpayer Identification Number (ITIN)',
    'A federal tax number for an individual who needs one but is ineligible for an SSN.',
    4,
  ],
  [
    'Preparer Tax Identification Number (PTIN)',
    'The identification number generally required of a paid tax return preparer.',
    4,
  ],
  [
    'Qualified Business Income (QBI)',
    'The net amount of eligible income, gains, deductions and losses from a qualified trade or business.',
    8,
  ],
  [
    'Qualifying Surviving Spouse',
    'A filing status available for up to two years after a spouse dies if family and home requirements are met.',
    2,
  ],
  [
    'Schedule 1-A',
    'The 2025 schedule for certain additional deductions, including the enhanced senior deduction.',
    7,
  ],
  ['Withholding', 'Tax taken from a payment and sent to the government on the recipient’s behalf.', 1],
]
  .map(([term, definition, n]) => ({ term, definition, lesson: pilot[n - 1].id }))
  .concat(terms)
  .filter((v,i,all) => all.findIndex(x => x.term.toLowerCase() === v.term.toLowerCase()) === i)
  .sort((a, b) => a.term.localeCompare(b.term, 'en', { numeric: true }))
