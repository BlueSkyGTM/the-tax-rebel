import test from 'node:test'
import assert from 'node:assert/strict'
import { parts, lessons, questions, source, findLesson, question, glossary } from '../site/src/course.js'
import { createStore, grade, remaining, reviewAfter, dailyKey } from '../site/src/store.js'
test('three volumes and a stable reference for every item', () => {
  assert.deepEqual(
    parts.map((p) => p.units.length),
    [6, 23, 10],
  )
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length)
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length)
  for (const l of lessons) {
    assert.ok(parts[l.part - 1].units[l.unit - 1])
    assert.ok(l.refs.length && l.questions.length)
    for (const ref of l.refs) assert.equal(new URL(source(ref)[1]).hostname, 'www.irs.gov')
  }
  for (const q of questions) {
    assert.ok(findLesson(q.lesson))
    assert.equal(new Set(q.answers).size, 4)
    assert.ok(q.answers[q.correct] && q.why)
  }
  for (const g of glossary) assert.ok(findLesson(g.lesson))
})
test('independent records survive a new session and stay in their course and user', () => {
  const map = new Map()
  const storage = { getItem: (key) => map.get(key) ?? null, setItem: (k, v) => map.set(k, v) }
  const a = createStore(storage, 'tax', 'a'),
    b = createStore(storage, 'tax', 'a')
  a.set('note:1', 'Draft')
  b.set('done:1', true)
  a.set('guide:1', [{ prompt: 'Test', reply: 'Hint', at: 20 }])
  b.set('test', { index: 1, answers: { a: 2 }, flags: { a: true } })
  const resumed = createStore(storage, 'tax', 'a')
  assert.equal(resumed.get('note:1'), 'Draft')
  assert.equal(resumed.get('done:1'), true)
  assert.equal(resumed.get('guide:1')[0].reply, 'Hint')
  assert.equal(resumed.get('test').flags.a, true)
  assert.equal(createStore(storage, 'other', 'a').get('note:1'), null)
  assert.equal(createStore(storage, 'tax', 'b').get('note:1'), null)
})
test('failed storage retains an unsaved note in memory and warns', () => {
  let warned = false
  const store = createStore(null, 'tax', 'user', () => {
    warned = true
  })
  assert.equal(store.set('note', 'words'), false)
  assert.equal(warned, true)
  assert.equal(store.get('note'), 'words')
})
test('missed items move through four calendar intervals only on due reviews', () => {
  let date = new Date(2026, 11, 12, 9)
  let r = reviewAfter(null, false, date)
  assert.equal(reviewAfter(r, true, date, true), r)
  for (const gap of [1, 3, 7, 14]) {
    date.setDate(date.getDate() + gap)
    assert.equal(r.due, +date)
    assert.equal(reviewAfter(r, true, date, false), r)
    assert.equal(reviewAfter(r, false, date, true).stage, 0)
    r = reviewAfter(r, true, date, true)
  }
  assert.equal(r, null)
  assert.equal(dailyKey(date), '2027-1-6')
})
test('exam clock uses an absolute deadline and unanswered items count as misses', () => {
  const ids = questions.slice(0, 2).map((q) => q.id)
  const quiz = { ids, end: 252000, answers: { [ids[0]]: question(ids[0]).correct } }
  assert.equal(remaining(quiz, 0), 252)
  assert.equal(remaining(quiz, 251999), 1)
  assert.equal(remaining(quiz, 252001), 0)
  assert.equal(remaining({ ...quiz, end: null }), null)
  assert.deepEqual(grade(quiz, question), { right: 1, total: 2, percent: 50 })
})
