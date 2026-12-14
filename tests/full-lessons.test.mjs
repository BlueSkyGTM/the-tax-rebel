import test from 'node:test'
import assert from 'node:assert/strict'
import full from '../site/src/lessons/full/index.js'
import { findLesson, question, source, glossary } from '../site/src/course.js'
import { fullLessonBody } from '../site/src/lesson-view.js'

// The standards in site/src/lessons/full/README.md, checked for every full lesson.
const hosts = ['www.irs.gov', 'www.law.cornell.edu']
const words = (s) => s.split(/\s+/).filter(Boolean).length
const reading = (l) =>
  [
    l.lead, l.exam, l.recall,
    ...l.terms.flat(),
    ...l.sections.flatMap((s) => [s.heading, ...s.body]),
    ...l.rules.rows.flatMap((r) => r.slice(0, 2)),
    ...l.examples.flatMap((e) => [e.setup, ...e.steps.flat(), e.answer]),
    ...l.traps.map((t) => t.text),
  ].join(' ')

for (const l of full) {
  test(`${l.id} meets the full lesson template`, () => {
    assert.match(l.id, /^\d\.\d+\.\d+$/)
    assert.ok(l.title && l.lead && l.exam && l.recall && l.focus)
    assert.ok(l.terms.length >= 4, 'at least 4 key terms')
    assert.ok(l.sections.length >= 4, 'at least 4 sections')
    for (const s of l.sections) assert.ok(s.heading && s.body.length)
    assert.ok(l.graphic.title && l.graphic.caption && (l.graphic.flow || l.graphic.rows))
    assert.ok(l.rules.rows.length >= 5, 'at least 5 rules')
    for (const [rule, value, key] of l.rules.rows) assert.ok(rule && value && l.sources[key], rule)
    assert.ok(l.examples.length >= 2, 'at least 2 worked examples')
    for (const e of l.examples) {
      assert.ok(e.title && e.kind && e.setup && e.answer)
      assert.ok(e.steps.length >= 3, e.title)
      for (const step of e.steps) assert.equal(step.length, 3, e.title)
    }
    assert.ok(l.traps.length >= 3, 'at least 3 traps')
    for (const t of l.traps) assert.ok(t.text && l.questions[t.question], t.text)
    assert.ok(l.questions.length >= 12, 'at least 12 questions')
    for (const q of l.questions) {
      assert.equal(q.answers.length, 4, q.prompt)
      assert.equal(new Set(q.answers).size, 4, q.prompt)
      assert.ok(q.answers[q.correct] && q.why && q.hint, q.prompt)
      assert.ok(l.sources[q.cite], q.prompt)
      assert.ok(['recall', 'calculation', 'except', 'scenario'].includes(q.type), q.prompt)
      assert.ok([1, 2, 3].includes(q.difficulty), q.prompt)
    }
    for (const [name, url] of Object.values(l.sources)) assert.ok(name && hosts.includes(new URL(url).hostname), url)
    assert.ok(words(reading(l)) >= 1200, `about 1,500 words of reading (has ${words(reading(l))})`)
    assert.doesNotMatch(reading(l), /—/, 'no em-dashes')
  })
}

test('full lessons replace older lessons and reach the quiz, glossary and sources', () => {
  for (const l of full) {
    const lesson = findLesson(l.id)
    assert.ok(lesson.full)
    assert.equal(lesson.questions.length, l.questions.length)
    for (const q of lesson.questions) {
      assert.equal(question(q.id), q)
      assert.ok(source(q.cite)[1].startsWith('https://'))
    }
    for (const [term] of l.terms) assert.ok(glossary.some((g) => g.term === term), term)
  }
})

test('quick review keeps the rules and traps and hides the rest', () => {
  const l = findLesson(full[0].id)
  const quick = fullLessonBody(l, true)
  assert.match(quick, /rulesTitle/)
  assert.match(quick, /Common Traps/)
  assert.match(quick, /<p class="takeaway" >/)
  for (const block of quick.match(/<div class="fullText"[^>]*>/g)) assert.match(block, /hidden/)
  assert.equal(new Set(fullLessonBody(l, false).match(/id="[^"]+"/g)).size, fullLessonBody(l, false).match(/id="[^"]+"/g).length)
})
