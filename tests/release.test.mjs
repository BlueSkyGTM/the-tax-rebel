import test from 'node:test'
import assert from 'node:assert/strict'
import {
  lessons,
  parts,
  questions,
  question,
  relatedLessons,
  source,
  moduleFor,
} from '../site/src/course.js'
import { alternatives } from '../site/src/practice.js'
import solutions from '../site/src/solutions.js'
import { caseList } from '../site/src/cases.js'
import {
  domains,
  exam,
  lockSection,
  continueSection,
  schedule,
  firstLook,
} from '../site/src/exams.js'
import { grade, remaining } from '../site/src/store.js'

test('each lesson has complete text, a solved focus question, and working module links', () => {
  assert.deepEqual(Object.keys(solutions).sort(), lessons.map((l) => l.id).sort())
  for (const l of lessons) {
    assert.ok(solutions[l.id].length > 30 && solutions[l.id] !== l.focus, l.id)
    for (const field of [
      l.title,
      l.focus,
      l.lead,
      l.trap,
      l.example,
      l.recall,
      ...l.steps.flat(),
      ...l.detail.flat(),
      ...l.questions.flatMap((q) => [q.prompt, q.why, ...q.answers]),
    ]) {
      assert.ok(
        typeof field === 'string' && field.trim() && !/\b(?:undefined|TODO|FIXME)\b|…$/.test(field),
        l.id + ' ' + field,
      )
    }
    assert.ok(source('map/' + moduleFor(l).primary)[0])
    for (const other of relatedLessons(l)) assert.ok(other !== l && lessons.includes(other))
  }
  assert.equal(
    caseList.reduce((n, c) => n + c.steps, 0),
    13,
  )
  for (const c of caseList) assert.ok(lessons.some((l) => l.id === c.lesson))
})
for (const part of [1, 2, 3])
  test('Part ' + part + ' uses the prescribed scored mix without repeated families', () => {
    const expected = [
      [14, 17, 17, 15, 11, 11],
      [30, 37, 18],
      [26, 25, 20, 14],
    ][part - 1]
    const history = []
    for (let run = 0; run < 3; run++) {
      const { items, unscored } = exam(part, history)
      const ids = items.map((q) => q.id)
      assert.equal(items.length, 100)
      assert.equal(new Set(items.map((q) => q.family || q.id)).size, 100)
      assert.equal(new Set(unscored).size, 15)
      const scored = items.filter((q) => !unscored.includes(q.id))
      assert.deepEqual(
        domains(part).map(
          (d) => scored.filter((q) => d.pool.includes(question(q.family || q.id))).length,
        ),
        expected,
      )
      const answers = Object.fromEntries(scored.map((q) => [q.id, q.correct]))
      const attempt = { answers, ids, unscored }
      assert.deepEqual(grade(attempt, question), { right: 85, total: 85, percent: 100 })
      delete answers[scored[0].id]
      assert.equal(grade(attempt, question).right, 84)
      history.unshift(attempt)
    }
  })
test('first attempts stay independent of later variants or retakes', () => {
  const q = question('1.1.2-1'),
    v = question('1.1.2-1~home12001')
  const history = [
    { ids: [v.id], answers: { [v.id]: v.correct } },
    { ids: [q.id], answers: {} },
  ]
  const [first] = firstLook(1, history)
  assert.equal(first.tried, 1)
  assert.equal(first.right, 0)
  assert.equal(first.revisit, q.lesson)
})
test('breaks extend the absolute deadline by the time taken, capped at ten minutes', () => {
  const s = { end: 500000, mock: 1, index: 34, reviewing: true }
  const paused = lockSection(s, 100000)
  assert.equal(paused.floor, 34)
  assert.deepEqual(lockSection(paused, 120000), paused)
  assert.equal(remaining(continueSection(paused, 160000), 160000), 400)
  assert.equal(remaining(continueSection(paused, 760000), 760000), 340)
  assert.equal(continueSection(paused, 760000).paused, 600000)
  assert.equal(lockSection({ ...s, index: 67 }, 100000).floor, 67)
  assert.equal(lockSection(s, 500001), s)
})
test('plan uses local dates, selected part and actual completion', () => {
  for (let part = 1; part <= parts.length; part++) {
    const p = { part, date: '2027-03-15', weekly: 3 }
    const goal = schedule(p, (l) => l.number === 1, '2027-03-08')
    assert.equal(goal.sessions, 3)
    assert.equal(goal.days, 7)
    assert.ok(goal.next.every((l) => l.part === part && l.number !== 1))
    assert.equal(goal.next.length, Math.ceil(goal.remaining / 3))
    assert.equal(schedule(p, () => true, p.date).next.length, 0)
  }
})

test('answer length does not single out a key across the released bank', () => {
  const flagged = [...questions, ...alternatives].filter((q) => {
    const key = q.answers[q.correct].length
    const next = Math.max(...q.answers.map((a, i) => (i === q.correct ? 0 : a.length)))
    return key - next >= 10 && key >= next * 1.2
  })
  assert.deepEqual(
    flagged.map((q) => q.id),
    [],
  )
})
