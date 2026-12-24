// Stable variant IDs preserve old attempts and saved tutor hints. Each family has
// a base question in the lesson and alternatives testing the same decision.
import { daysTest } from './visuals.js'

const dollars = (n) => '$' + n.toLocaleString('en-US')
const variants = []
function add(family, key, prompt, answers, correct, why, hint) {
  variants.push({
    id: family + '~' + key,
    lesson: family.split('-')[0],
    family,
    prompt,
    answers,
    correct,
    why,
    hint,
  })
}

for (const amount of [11999, 12000, 12001]) {
  const pass = amount > 12000
  add(
    '1.1.2-1',
    'home' + amount,
    `In 2025, Rae pays ${dollars(amount)} of the $24,000 cost of keeping up a home. A relative pays the rest. What does this establish for head of household?`,
    [
      'The cost test is met. Other requirements still need checking.',
      'The cost test fails. Rae paid no more than half.',
      'Rae qualifies automatically because a relative helped.',
      'The test depends on the relative’s income.',
    ],
    pass ? 0 : 1,
    `Half is $12,000. Rae paid ${pass ? 'more than' : amount === 12000 ? 'exactly' : 'less than'} half. Only a payment above half meets this test. Marital status and a qualifying person are separate checks.`,
    'Find half of the total cost first. Is equality enough?',
  )
}
for (const [now, last, earlier] of [
  [31, 300, 312],
  [30, 306, 312],
  [122, 120, 120],
  [123, 120, 120],
]) {
  const { total, currentPass, weightedPass } = daysTest(now, last, earlier)
  add(
    '1.1.5-2',
    [now, last, earlier].join('-'),
    `A visitor has ${now} countable U.S. days in 2025, ${last} in 2024 and ${earlier} in 2023. No exception applies. Which substantial presence thresholds are met?`,
    [
      'Both thresholds',
      'Only the current-year minimum',
      'Only the weighted total',
      'Neither threshold',
    ],
    (currentPass ? 0 : 2) + (weightedPass ? 0 : 1),
    `${now} + ${last}/3 + ${earlier}/6 = ${total} weighted days. The visitor ${weightedPass ? 'meets' : 'misses'} the 183-day threshold and ${currentPass ? 'meets' : 'misses'} the separate 31-day minimum for 2025.`,
    'Check 2025 by itself. Then combine all three years with the appropriate weights.',
  )
}
for (const [key, status, limit] of [
  ['separate', 'married filing separately', 1500],
  ['joint', 'married filing jointly', 3000],
]) {
  add(
    '1.1.6-1',
    key,
    `A 2025 return filed as ${status} shows an $8,400 net capital loss. Income is sufficient to use the maximum deduction. How much carries forward?`,
    ['$1,500', '$3,000', '$5,400', '$6,900'],
    limit === 1500 ? 3 : 2,
    `Schedule D, line 21 limits this deduction to ${dollars(limit)}. Subtracting it from $8,400 leaves ${dollars(8400 - limit)} for a later year.`,
    'Check the filing status on Schedule D, line 21. The question asks what is left.',
  )
}
for (const [key, change, index] of [
  ['add', 'A second, unrelated individual becomes a member.', 1],
  ['hire', 'The sole member hires an unrelated manager who receives no ownership interest.', 0],
]) {
  add(
    '2.1.1-0',
    key,
    `An ordinary domestic LLC starts with one individual owner. ${change} No tax election is made. How is the LLC generally treated for federal income tax immediately afterward?`,
    ['Disregarded entity', 'Partnership', 'C corporation', 'S corporation'],
    index,
    index
      ? 'Two unrelated members generally mean partnership treatment by default.'
      : 'A manager without an ownership interest adds no member. The LLC still has one owner and generally remains disregarded.',
    'Count owners after the change. Separate ownership from management.',
  )
}
for (const [key, request, index] of [
  ['records', 'obtain only the account transcript', 1],
  ['appeal', 'argue a disputed adjustment at IRS Appeals', 0],
  ['inspect', 'inspect records without speaking on the client’s behalf', 1],
]) {
  add(
    '3.1.1-0',
    key,
    `A client needs help with a 2025 income tax matter. The client asks an enrolled agent to ${request}. Which authorization grants just the requested authority?`,
    ['Form 2848', 'Form 8821', 'Form 56', 'Form 8879'],
    index,
    index
      ? 'Form 8821 permits access to the specified tax information without granting representation authority.'
      : 'Form 2848 lets the eligible representative act for the client within the listed matters and periods. Access to information alone would fall short.',
    'Focus on the requested action. Does it require the agent to speak for the client?',
  )
}
// Transfer exercises vary a controlling fact or ask for the next calculation.
add(
  '1.2.6-1', 'below-value',
  'A donor paid $24,000 for stock worth $17,000 at the gift date. The recipient sells for $13,000. No other adjustments apply. What is the result?',
  ['$11,000 loss', '$4,000 loss', '$7,000 loss', 'No gain or loss'], 1,
  'The sale falls below both amounts. Use the $17,000 gift-date value for loss. The $7,000 drop before the gift does not enlarge the recipient’s loss.',
  'Compare the sale price with both possible bases before subtracting.',
)
add(
  '1.3.3-0', 'capital-limit',
  'A single consultant below the phaseout has $70,000 of QBI after adjustments. Taxable income before the deduction is $64,000, including $9,000 of net capital gain. No other components apply. What is the QBI deduction?',
  ['$14,000', '$12,800', '$1,800', '$11,000'], 3,
  'The business calculation gives $14,000. Remove $9,000 from $64,000 before applying the overall 20% limit. The lower $11,000 controls.',
  'Compute both ceilings. Which one uses income reduced by net capital gain?',
)
add(
  '1.4.2-2', 'exemption-first',
  'A single 2025 filer has $188,100 of entirely ordinary AMTI, no credits and regular comparison tax of $28,000. What additional AMT is due?',
  ['$0', '$2,000', '$26,000', '$28,000'], 0,
  'Subtract the $88,100 exemption. Applying 26% to $100,000 gives $26,000 tentative tax. It falls below $28,000, so the difference produces no extra tax.',
  'Subtract the exemption before applying the tax rate. Check the direction of the final comparison.',
)
add(
  '1.4.3-1', 'partial-base',
  'In 2025 an employee has $173,100 covered wages and $10,000 of net self-employment earnings after the 92.35% calculation. What regular self-employment tax applies?',
  ['$290', '$372', '$662', '$1,530'], 2,
  'The $176,100 Social Security base has $3,000 left. Its 12.4% charge is $372. Medicare still applies to all $10,000, adding $290.',
  'Find remaining room under the wage base. Which component has no such cap?',
)
add(
  '2.3.2-0', 'three-limits',
  'A passive partnership loss is $42,000. Outside basis is $31,000 and the partner has $23,000 at risk. Another ordinary passive activity earns $8,000. No special allowance or other items apply. How much loss is suspended specifically by the passive limit?',
  ['$8,000', '$11,000', '$15,000', '$34,000'], 2,
  'Basis stops $11,000. The at-risk test stops another $8,000. Of $23,000 reaching the passive test, $8,000 offsets income and $15,000 waits. Check that $11,000 + $8,000 + $15,000 + $8,000 equals $42,000.',
  'Only amounts passing the first two tests reach the passive limit. Keep each suspended amount separate.',
)
add(
  '2.3.2-0', 'release',
  'A partner carries $6,000 blocked by basis, $4,000 by the at-risk limit and $9,000 by the passive limit. This year only a different passive trade earns $12,000. Basis and risk in the loss activity stay unchanged. No special rules apply. How much old loss can offset that income?',
  ['$9,000', '$12,000', '$13,000', '$19,000'], 0,
  'Only the $9,000 already through both earlier tests is available. The other trade’s income leaves $3,000 unoffset. The $6,000 and $4,000 remain suspended for separate reasons.',
  'Which loss already passed the basis and at-risk tests?',
)
add(
  '2.5.1-2', 'loan-basis',
  'A founder exchanges property with $47,000 basis and $100,000 value for all the stock of a new corporation. The corporation assumes a qualifying $18,000 business loan. Section 351 applies with no recognized gain. What is stock basis?',
  ['$47,000', '$65,000', '$82,000', '$29,000'], 3,
  'Start with transferred tax basis. The debt relief reduces it by $18,000. The $82,000 of net property value measures equity at market value.',
  'Write down the adjusted basis and the liability the founder no longer bears.',
)
add(
  '2.8.1-2', 'restored',
  'A $10,000 shareholder note has $4,000 basis after S corporation losses. The next year restores $3,000 of basis through net income. The following year the corporation repays the entire note with no other changes. How much gain arises?',
  ['$0', '$3,000', '$6,000', '$7,000'], 1,
  'The restored basis is $4,000 + $3,000 = $7,000. Compare the full $10,000 repayment to that updated amount to find $3,000 gain.',
  'Update the note basis before comparing it with the payoff.',
)
add(
  '2.12.1-1', 'exactly-forty',
  'A calendar-year firm places $48,000 of qualifying equipment in service in June and $32,000 in November. A second $20,000 machine delivered in December needs essential assembly in January. No other purchases or special deductions apply. Which convention applies to the June equipment?',
  ['Mid-quarter, quarter two', 'Mid-quarter, quarter four', 'Mid-month', 'Half-year'], 3,
  'Exclude the unfinished machine. The final quarter supplies $32,000 of $80,000, exactly 40%. The mid-quarter test requires more than 40%.',
  'Include assets ready for use this year. Does equality trigger the convention?',
)
add(
  '3.2.4-0', 'ethics',
  'An EA in a full renewal cycle reports 22, 24 and 26 continuing education hours. The corresponding ethics hours are 1, 2 and 3. Which test fails?',
  ['Cycle total', 'Annual hours in year one', 'Annual ethics in year one', 'All requirements met'], 2,
  'The cycle totals 72 hours and each year clears 16. Year one lacks an ethics hour. The extra ethics hour in year three cannot repair that year.',
  'Check the cycle total, then read each year independently.',
)
add(
  '3.3.2-1', 'combined-sanctions',
  'A Circular 230 proceeding seeks a four-month suspension and a monetary penalty. What proof standard applies to the facts supporting the monetary penalty?',
  ['Preponderance of the evidence', 'Clear and convincing evidence', 'Beyond a reasonable doubt', 'Probable cause'], 1,
  'The monetary sanction independently requires clear and convincing evidence. The four-month suspension considered alone would use a preponderance.',
  'Identify the particular sanction asked about before considering duration.',
)
add(
  '3.7.2-2', 'late-hearing',
  'A client receives a decision letter after an ordinary equivalent hearing on an untimely levy hearing request. Timeliness is undisputed. What does this letter ordinarily establish?',
  ['Administrative review without the usual CDP petition route', 'A new 30-day period to request the original CDP hearing', 'A 30-day CDP determination petition period', 'A 90-day deficiency petition period'], 0,
  'An equivalent hearing can provide administrative review. Its decision letter ordinarily lacks the court route associated with a timely collection due process determination.',
  'Compare the type of hearing with the type of letter it produces.',
)
add(
  '3.9.2-3', 'appeals-call',
  'A domestic notice of deficiency lists March 12 as the verified petition deadline. Appeals offers a conference on March 18. The taxpayer wants to preserve Tax Court review. Which step protects it?',
  ['Confirm the conference by March 12', 'Deliver a protest to Appeals by March 12', 'File the petition by March 12', 'File the petition after the conference'], 2,
  'Only a timely court filing among these choices protects the petition route. An administrative protest or scheduled conference leaves the stated deadline in place.',
  'Which body must receive the filing that preserves judicial review?',
)
export const alternatives = variants
export function shuffled(items, random = Math.random) {
  const out = [...items]
  for (let n = out.length - 1; n > 0; n--) {
    const k = Math.floor(random() * (n + 1))
    ;[out[k], out[n]] = [out[n], out[k]]
  }
  return out
}

// Newest attempts come first. Give unseen rules priority, then revisit the
// least recent. Choose the least recent scenario within each rule separately.
export function selectQuestions(pool, count, history, random = Math.random) {
  const last = new Map()
  history.forEach(({ ids }, i) => {
    for (const id of ids)
      for (const key of ['item:' + id, id.split('~')[0]]) if (!last.has(key)) last.set(key, i)
  })
  const byAge = (items, key) =>
    shuffled(items, random).sort(
      (a, b) => (last.get(key(b)) ?? history.length) - (last.get(key(a)) ?? history.length),
    )
  return byAge(pool, (q) => q.id)
    .slice(0, count)
    .map((base) => {
      const family = [base, ...variants.filter((q) => q.family === base.id)]
      return byAge(family, (q) => 'item:' + q.id)[0]
    })
}

export function answerOrder(session, q) {
  return session.order?.[q.id] ?? q.answers.map((_, i) => i)
}
export function answerLetter(session, q) {
  const position = answerOrder(session, q).indexOf(session.answers[q.id])
  return position === -1 ? 'Skipped' : 'ABCD'[position]
}
