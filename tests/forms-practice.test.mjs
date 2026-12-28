import test from 'node:test'
import assert from 'node:assert/strict'
import { stat } from 'node:fs/promises'
import { lessons, questions, question, findLesson } from '../site/src/course.js'
import { activeForm, lessonForms } from '../site/src/forms.js'
import editions from '../site/src/form-editions.json' with { type: 'json' }
import { tutorContext, formExchange, reviewExchange } from '../site/src/tutor.js'
import { grade } from '../site/src/store.js'
import {
  alternatives,
  selectQuestions,
  shuffled,
  answerLetter,
  answerOrder,
} from '../site/src/practice.js'

test('every guided stop has an IRS source, matching page and bounded highlight', async () => {
  const used = new Set()
  for (const lesson of lessons) {
    const forms = lessonForms(lesson.id)
    // Some procedures have no corresponding fillable form.
    for (const f of forms) {
      used.add(f.id)
      const edition = editions.find((doc) => doc.id === f.id)
      assert.equal(edition.pages, f.pages.length)
      assert.match(edition.sha256, /^[0-9a-f]{64}$/)
      assert.match(
        f.url,
        /^https:\/\/www\.irs\.gov\/pub\/irs-(prior|pdf)\/\w+(--(?:0[1-9]|1[012])?20\d\d)?\.pdf$/,
      )
      for (const [x, y, w, h] of f.focus.regions)
        assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 100 && y + h <= 100)
      const sel = { id: f.id, page: f.focus.page, note: 'never include', hint: 'wrong' }
      const ctx = tutorContext(lesson.id, null, sel)
      assert.equal(ctx.activeForm.focus.location, f.focus.location)
      assert.equal(ctx.activeForm.focus.hint, f.focus.hint)
      assert.equal(formExchange(lesson.id, sel).reply, f.focus.hint)
      assert.ok(!JSON.stringify(ctx).includes('never include'))
      for (let i = 1; i <= edition.pages; i++) {
        const active = activeForm(lesson.id, f.id, i)
        assert.ok(active.pageSummary && active.url.endsWith('#page=' + i))
        if (i !== f.focus.page) assert.equal(active.focus, null)
      }
    }
  }
  assert.ok(lessons.filter((l) => lessonForms(l.id).length).length >= 107)
  assert.equal(used.size, editions.length)
  await Promise.all(
    editions.flatMap((f) =>
      Array.from({ length: f.pages }, async (_, i) => {
        const path = new URL(
          '../site/public/forms/' + f.id + '-' + (i + 1) + '.webp',
          import.meta.url,
        )
        assert.ok((await stat(path)).size > 1000)
      }),
    ),
  )
})
test('form context rejects out-of-scope sources, pages and stale hints', () => {
  assert.throws(() => activeForm('3.1.1', 'f1040', 1))
  for (const page of [0, -1, 1.5, 3, '1', NaN])
    assert.throws(() => activeForm('3.1.1', 'f2848', page))
  assert.throws(() => formExchange('3.1.1', { id: 'f2848', page: 2 }))
  assert.notEqual(
    activeForm('1.1.2', 'f1040', 1).focus.location,
    activeForm('1.1.3', 'f1040', 1).focus.location,
  )
})
test('variants have stable answer keys, lesson-specific hints and distinct IDs', () => {
  const all = [...questions, ...alternatives]
  assert.equal(new Set(all.map((q) => q.id)).size, all.length)
  assert.equal(new Set(all.map((q) => q.prompt)).size, all.length)
  for (const q of alternatives) {
    assert.equal(question(q.family).lesson, q.lesson)
    assert.equal(new Set(q.answers).size, 4)
    assert.ok(q.answers[q.correct] && q.why && q.hint)
    assert.equal(reviewExchange(findLesson(q.lesson), q.id, 0).reply, q.hint)
    assert.equal(grade({ ids: [q.id], answers: { [q.id]: q.correct } }, question).right, 1)
  }
  assert.deepEqual(
    alternatives.filter((q) => q.family === '1.1.2-1').map((q) => q.correct),
    [1, 1, 0],
  )
  assert.deepEqual(
    alternatives.filter((q) => q.family === '1.1.5-2').map((q) => q.correct),
    [0, 2, 1, 0],
  )
  assert.deepEqual(
    alternatives.filter((q) => q.family === '1.1.6-1').map((q) => q.correct),
    [3, 2],
  )
})
test('sets exhaust new families and variants before recycling them', () => {
  const history = []
  for (let i = 0; i < 5; i++) {
    const qs = selectQuestions(questions, 5, history, () => 0.25)
    history.unshift({ ids: qs.map((q) => q.id) })
  }
  assert.equal(new Set(history.flatMap((h) => h.ids.map((id) => id.split('~')[0]))).size, 25)
  const pool = findLesson('1.1.2').questions
  const rounds = []
  for (let i = 0; i < 4; i++) {
    const qs = selectQuestions(pool, 3, rounds, () => 0.1)
    assert.equal(new Set(qs.map((q) => q.family || q.id)).size, 3)
    rounds.unshift({ ids: qs.map((q) => q.id) })
  }
  const familyCount = new Set(pool.map((q) => q.family || q.id)).size
  const selectedFamilies = rounds.flatMap((h) => h.ids).map((id) => {
    const item = pool.find((q) => q.id === id) ?? alternatives.find((q) => q.id === id)
    return item.family || item.id
  })
  assert.equal(new Set(selectedFamilies).size, Math.min(12, familyCount))
})
test('displayed letters follow the saved permutation, scoring uses canonical choices', () => {
  const q = questions[0],
    sequence = [0, 1, 2, 3]
  const order = shuffled(sequence, () => 0)
  assert.deepEqual(sequence, [0, 1, 2, 3])
  const old = { ids: [q.id], answers: { [q.id]: q.correct } }
  assert.deepEqual(answerOrder(old, q), sequence)
  const session = JSON.parse(JSON.stringify({ ...old, order: { [q.id]: order } }))
  assert.equal(answerLetter(session, q), 'ABCD'[order.indexOf(q.correct)])
  assert.equal(grade(session, question).right, 1)
  assert.equal(answerLetter({ ...session, answers: {} }, q), 'Skipped')
})
