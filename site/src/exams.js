import { questions, examQuestions, question, lessons } from './course.js'
import { selectQuestions, shuffled } from './practice.js'

// PSI candidate bulletin, pp. 17 and 20. Unit boundaries are our teaching map.
export const blueprint = [
  [
    [1, 14, 'Taxpayer data'],
    [2, 17, 'Income and assets'],
    [3, 17, 'Deductions and credits'],
    [4, 15, 'Taxation'],
    [5, 11, 'Advising individuals'],
    [6, 11, 'Specialized returns'],
  ],
  [
    [9, 30, 'Business entities'],
    [18, 37, 'Return preparation'],
    [23, 18, 'Specialized returns'],
  ],
  [
    [3, 26, 'Practice and procedures'],
    [6, 25, 'Representation'],
    [9, 20, 'Specific representation matters'],
    [10, 14, 'Filing process'],
  ],
]
export function domains(part) {
  const groups = blueprint[part - 1].map(([, count, name]) => ({ count, name, pool: [] }))
  for (const q of [...questions, ...examQuestions]) {
    const [p, u] = q.lesson.split('.').map(Number)
    if (p === part) groups[blueprint[p - 1].findIndex(([end]) => u <= end)].pool.push(q)
  }
  return groups
}
// Count families, including local quizzes and alternate scenarios. The extra
// fifteen should come from deeper domains before spending a future scored slot.
export function examAvailability(part, history) {
  const seen = new Set(history.flatMap((a) => a.ids.map((id) => id.split('~')[0])))
  const groups = domains(part)
  const missing = groups.find((g) => g.pool.length < g.count)
  const total = groups.reduce((n, g) => n + g.pool.length, 0)
  const fresh = groups.map((g) => g.pool.filter((q) => !seen.has(q.id)).length)
  const reused = groups.reduce((n, g, i) => n + Math.max(0, g.count - fresh[i]), 0)
  return {
    blocked: missing?.name || (total < 100 ? 'Supplemental questions' : null),
    repeats: Math.max(reused, 100 - fresh.reduce((n, x) => n + x, 0)),
  }
}
export function exam(part, history) {
  const { blocked } = examAvailability(part, history)
  if (blocked) return { blocked, items: [], unscored: [] }
  const seen = new Set(history.flatMap((a) => a.ids.map((id) => id.split('~')[0])))
  const groups = domains(part)
  // Unseen exam-only questions come first, then unseen quiz questions, then the
  // least recently seen.
  const rank = (q) => (seen.has(q.family || q.id) ? 2 : q.examOnly ? 0 : 1)
  const prefer = (pool) => {
    const order = selectQuestions(pool, pool.length, history)
    return order.map((q, i) => [rank(question(q.family || q.id)), i, q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2])
  }
  const core = groups.flatMap(({ pool, count }) => prefer(pool).slice(0, count))
  const used = new Set(core.map((q) => q.family || q.id))
  const remaining = groups.map((g) => g.pool.filter((q) => !used.has(q.id)))
  const surplus = remaining.flatMap((pool, i) => {
    const fresh = shuffled(pool.filter((q) => !seen.has(q.id)))
    return fresh.slice(groups[i].count)
  })
  const extra = prefer(surplus).slice(0, 15)
  for (const q of extra) used.add(q.family || q.id)
  if (extra.length < 15)
    extra.push(
      ...selectQuestions(
        remaining.flat().filter((q) => !used.has(q.id)),
        15 - extra.length,
        history,
      ),
    )
  return { items: shuffled([...core, ...extra]), unscored: extra.map((q) => q.id) }
}
export function firstLook(part, history) {
  const seen = new Map()
  for (const attempt of [...history].reverse()) {
    for (const id of attempt.ids) {
      const q = question(id)
      if (!q) continue
      const key = q.family || id
      if (!seen.has(key)) seen.set(key, attempt.answers[id] === q.correct)
    }
  }
  return domains(part).map(({ name, pool }) => {
    const tried = pool.filter((q) => seen.has(q.id))
    return {
      name,
      size: pool.length,
      tried: tried.length,
      right: tried.filter((q) => seen.get(q.id)).length,
      revisit: tried.find((q) => !seen.get(q.id))?.lesson,
    }
  })
}
export function localDay(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
export function schedule({ part, date, weekly }, finished, today = localDay()) {
  const days = (Date.parse(date) - Date.parse(today)) / 86400000
  const sessions = Math.max(1, Math.ceil((days * weekly) / 7))
  const open = lessons.filter((l) => l.part === part && !finished(l))
  return {
    days,
    sessions,
    remaining: open.length,
    next: open.slice(0, Math.ceil(open.length / sessions)),
  }
}
export function lockSection(s, now = Date.now()) {
  if (!s.mock || ![34, 67].includes(s.index) || !s.reviewing || s.end <= now) return s
  return { ...s, floor: s.index, reviewing: false, breakUntil: now + 600000, end: s.end + 600000 }
}
export function continueSection(s, now = Date.now()) {
  if (!s.breakUntil) return s
  const skipped = Math.max(0, s.breakUntil - now)
  return {
    ...s,
    breakUntil: null,
    end: s.end - skipped,
    paused: (s.paused || 0) + 600000 - skipped,
  }
}
