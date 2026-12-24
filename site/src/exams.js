import { questions, question, lessons } from './course.js'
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
  for (const q of questions) {
    const [p, u] = q.lesson.split('.').map(Number)
    if (p === part) groups[blueprint[p - 1].findIndex(([end]) => u <= end)].pool.push(q)
  }
  return groups
}
export function exam(part, history) {
  const groups = domains(part)
  const core = groups.flatMap(({ count, pool }) => {
    if (pool.length < count) throw new Error('Insufficient domain coverage')
    return selectQuestions(pool, count, history)
  })
  const used = new Set(core.map((q) => q.family || q.id))
  const extra = selectQuestions(
    groups.flatMap((g) => g.pool).filter((q) => !used.has(q.id)),
    15,
    history,
  )
  if (extra.length !== 15) throw new Error('Insufficient supplemental pool')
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
