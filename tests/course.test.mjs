import test from 'node:test'
import assert from 'node:assert/strict'
import {
  parts,
  lessons,
  questions,
  source,
  findLesson,
  question,
  glossary,
} from '../site/src/course.js'
import { createStore, grade, remaining, reviewAfter, dailyKey } from '../site/src/store.js'
import {
  tutorContext,
  withReview,
  historyForTutor,
  exchange,
  reviewExchange,
  prompts,
} from '../site/src/tutor.js'
import { daysTest, visual } from '../site/src/visuals.js'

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
    for (const ref of l.refs)
      assert.ok(
        [
          'www.irs.gov',
          'www.law.cornell.edu',
          'www.ustaxcourt.gov',
          'public-inspection.federalregister.gov',
          'uscode.house.gov',
        ].includes(new URL(source(ref)[1]).hostname),
      )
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

test('every module has lessons with readings, visuals, sources and at least three questions', () => {
  assert.equal(new Set(lessons.map((l) => l.part + '.' + l.unit)).size, 39)
  assert.ok(lessons.length >= 114 && questions.length >= 358)
  const titles = [...parts.flatMap((p) => [p.name, ...p.units]), ...glossary.map((g) => g.term)]
  for (const l of lessons) {
    assert.ok(l.recall && l.detail.length && l.section && l.focus && l.trap && l.example)
    assert.ok(l.questions.length >= 3, l.id)
    assert.ok(visual(l.graphic).includes(l.graphic.title))
    assert.ok(l.graphic.calculator || l.graphic.rows?.length || l.graphic.flow?.length)
    titles.push(
      l.title,
      l.graphic.title,
      ...(l.graphic.head ?? []),
      ...(l.graphic.rows ?? l.graphic.flow ?? []).map((row) => row[0]),
      ...[...l.steps, ...l.detail].map((s) => s[0]),
      ...l.refs.map((k) => source(k)[0]),
    )
  }
  for (const title of titles) {
    assert.doesNotMatch(title, /\w[’']S\b/)
    for (const word of title.split(/[ -]/))
      if (/^[a-z]/.test(word))
        assert.match(word, /^(a|an|the|and|or|at|to|for|from|in|on|by|of|with)$/, title)
  }
})
test('the day visual checks both gates independently and rejects invalid calendar values', () => {
  assert.deepEqual(daysTest(120, 120, 120), { total: 180, currentPass: true, weightedPass: false })
  assert.deepEqual(daysTest(123, 120, 120), { total: 183, currentPass: true, weightedPass: true })
  assert.equal(daysTest(31, 366, 180).currentPass, true)
  assert.deepEqual(daysTest(30, 366, 186), { total: 183, currentPass: false, weightedPass: true })
  assert.equal(daysTest(31, 366, 179).weightedPass, false)
  for (const args of [
    [-1, 0, 0],
    [NaN, 0, 0],
    [366, 0, 0],
    [0, 367, 0],
    [0, 0, 366],
    [1.5, 0, 0],
  ])
    assert.equal(daysTest(...args), null)
})
test('each missed item has its own hint and lesson-specific context without the answer key', () => {
  const distinct = new Set()
  for (const l of lessons) {
    const log = prompts.map((p, i) => exchange(l, i))
    assert.ok(log.every((row) => row.prompt && row.reply))
    for (const q of l.questions) {
      const ctx = tutorContext(l.id, { id: q.id, answer: 0, note: 'private note' })
      assert.equal(ctx.review.selected, q.answers[0])
      assert.equal(ctx.sources.length, l.refs.length)
      assert.ok(ctx.visual.includes(l.graphic.title))
      assert.doesNotMatch(JSON.stringify(ctx), /"correct"|"why"|private note|private\//)
      const hint = reviewExchange(l, q.id, undefined)
      assert.ok(hint.reply && hint.prompt.includes('Skipped'))
      distinct.add(hint.reply)
    }
  }
  assert.equal(distinct.size, questions.length)
  assert.throws(() => tutorContext('missing'))
  assert.throws(() => tutorContext(lessons[0].id, { id: questions.at(-1).id }))
})
test('chat history keeps only eight recent prompt and reply pairs', () => {
  const log = Array.from({ length: 11 }, (_, n) => ({
    prompt: String(n),
    reply: 'hint',
    note: 'private',
  }))
  const history = historyForTutor(log)
  assert.equal(history.length, 16)
  assert.deepEqual(history[0], { role: 'user', content: '3' })
  assert.deepEqual(history.at(-1), { role: 'assistant', content: 'hint' })
})

test('revisiting a saved question refreshes a stale hint without adding duplicates', () => {
  const entry = reviewExchange(lessons[0], questions[0].id, 0)
  const before = [
    { prompt: 'Earlier', reply: 'Keep' },
    { ...entry, reply: 'Outdated' },
  ]
  const after = withReview(before, entry)
  assert.deepEqual(after, [before[0], entry])
  assert.equal(withReview(after, entry), after)
  assert.equal(withReview(after, { ...entry, prompt: 'Another question' }).length, 3)
})
