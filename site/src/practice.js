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
