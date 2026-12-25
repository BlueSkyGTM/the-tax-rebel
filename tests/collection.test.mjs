import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons, questions, findLesson, source } from '../site/src/course.js'
import { exam, domains, examAvailability } from '../site/src/exams.js'
import { readingSections, readingList } from '../site/src/reader.js'
import { localHelp } from '../site/src/pip.js'

test('each reading has one or two useful breaks, with every worked case reachable', () => {
  for (const l of lessons) {
    const sections = readingSections(l)
    const headings = sections.filter((s) => s.heading?.trim())
    assert.ok(headings.length >= 1 && headings.length <= 2, l.id)
    if (!l.collection) continue
    const cases = sections.flatMap(({ idx }) => l.collection.examples[idx] || [])
    assert.equal(cases.length, 2, l.id)
    for (const c of cases) {
      assert.ok(c.title && c.setup && c.answer && c.steps.length >= 3, l.id)
      for (const step of c.steps) assert.ok(step.length === 3 && step.every((s) => s.trim()))
    }
  }
})

test('Collection covers all five existing topics with sources and varied practice', () => {
  const checkSource = (key) =>
    assert.match(source(key)[1], /^https:\/\/(www\.irs\.gov|www\.law\.cornell\.edu)\//)
  for (let i = 1; i <= 5; i++) {
    const l = findLesson('3.7.' + i)
    assert.ok(l.collection.terms.length >= 4 && l.collection.rules.length >= 6)
    const urls = Object.values(readingList(l))
      .flat()
      .map((row) => row.url.split('#')[0])
    for (const [name, value, key] of l.collection.rules) {
      assert.ok(name.trim() && value.trim() && urls.includes(source(key)[1].split('#')[0]))
      checkSource(key)
    }
    assert.ok(l.questions.length >= 12)
    const cases = l.questions.filter((q) => q.id.includes('-case-'))
    assert.deepEqual(
      new Set(cases.map((q) => q.type)),
      new Set(['recall', 'except', 'scenario', 'calculation']),
    )
    for (const q of cases) checkSource(q.cite)
  }
  for (const q of questions.filter((q) => /-(case|practice)-/.test(q.id))) {
    assert.ok(q.type && [1, 2, 3].includes(q.difficulty), q.id)
    assert.equal(new Set(q.answers).size, 4, q.id)
  }
})

test('offline Pip distinguishes a matching rule from an unrelated question', () => {
  const l = findLesson('3.7.3')
  assert.equal(localHelp(l, 'Why is the sky blue?'), null)
  assert.match(localHelp(l, 'What is the guaranteed installment limit?'), /\$10,000/)
  assert.match(localHelp(l, 'Give me an example'), /\S/)
})

function runExam(part, history) {
  const available = examAvailability(part, history)
  assert.equal(available.blocked, null)
  const { items, unscored } = exam(part, history)
  const seen = new Set(history.flatMap((h) => h.ids.map((id) => id.split('~')[0])))
  const family = (q) => q.family || q.id
  assert.equal(new Set(items.map(family)).size, 100)
  assert.equal(unscored.length, 15)
  const scored = items.filter((q) => !unscored.includes(q.id))
  for (const { pool, count } of domains(part)) {
    const eligible = new Set(pool.map((q) => q.id))
    assert.equal(scored.filter((q) => eligible.has(family(q))).length, count)
  }
  const repeats = items.filter((q) => seen.has(family(q))).length
  assert.equal(repeats, available.repeats)
  history.unshift({ ids: items.map((q) => q.id) })
  return repeats
}

test('each part supports two fresh exams and forecasts third-attempt repeats', () => {
  for (const part of [1, 2, 3]) {
    const size = domains(part).reduce((n, g) => n + g.pool.length, 0)
    assert.ok(size >= 200)
    for (let i = 0; i < 20; i++) {
      const history = []
      assert.equal(runExam(part, history), 0)
      assert.equal(runExam(part, history), 0)
      assert.ok(runExam(part, history) >= Math.max(0, 300 - size))
    }
  }
})

test('the repeat notice accounts for a depleted domain and previously seen variants', () => {
  for (const part of [1, 2, 3]) {
    const [first] = domains(part)
    const history = [
      { ids: first.pool.map((q) => (q.id === '1.1.2-1' ? '1.1.2-1~home12000' : q.id)) },
    ]
    assert.equal(runExam(part, history), first.count)
    runExam(part, history)
  }
})
