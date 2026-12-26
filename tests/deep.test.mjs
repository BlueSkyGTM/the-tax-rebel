import test from 'node:test'
import assert from 'node:assert/strict'
import { findLesson, source } from '../site/src/course.js'
import { readingSections } from '../site/src/reader.js'
import deep from '../site/src/lessons/deep/index.js'

// Each deeper reading meets the Collection standard: terms, sourced 2025 rules,
// two worked cases, three new sections and varied, sourced practice.
test('deeper readings match the Collection standard', () => {
  for (const id of Object.keys(deep)) {
    const l = findLesson(id)
    assert.ok(l.collection, id)
    assert.ok(l.collection.terms.length >= 4, id)
    assert.ok(l.collection.rules.length >= 5, id)
    for (const [name, value, key] of l.collection.rules) {
      assert.ok(name.trim() && value.trim(), id)
      assert.match(source(key)[1], /^https:\/\/(www\.irs\.gov|www\.law\.cornell\.edu)\//, key)
    }
    const cases = readingSections(l).flatMap(({ idx }) => l.collection.examples[idx] || [])
    assert.equal(cases.length, 2, id)
    const added = l.questions.filter((q) => q.id.includes('-deep-'))
    assert.ok(added.length >= 10 && l.questions.length >= 12, id)
    assert.deepEqual(new Set(added.map((q) => q.type)), new Set(['recall', 'except', 'scenario', 'calculation']), id)
    for (const q of added) {
      assert.equal(new Set(q.answers).size, 4, q.id)
      assert.ok(q.answers[q.correct] && q.why && q.hint && [1, 2, 3].includes(q.difficulty), q.id)
      assert.match(source(q.cite)[1], /^https:\/\/(www\.irs\.gov|www\.law\.cornell\.edu)\//, q.id)
    }
    const words = deep[id].sections.flatMap(([, , ...copy]) => copy).join(' ').split(/\s+/).length
    assert.ok(words >= 300, id + ' adds ' + words + ' words')
  }
})

test('each rule quotes the source for its figures', () => {
  const numbers = text => text.match(/\d+(?:,\d{3})*(?:\.\d+)?/g) ?? []
  for (const [id, lesson] of Object.entries(deep)) {
    for (const [name, value, key, quote] of lesson.rules) {
      const label = id + ' ' + name + ' (' + key + ')'
      assert.ok(typeof quote === 'string' && quote.trim(), label + ' needs a quote')
      assert.ok(quote.trim().split(/\s+/).length <= 25, label + ' exceeds 25 words')
      const evidence = new Set(numbers(quote))
      for (const number of numbers(value)) {
        assert.ok(evidence.has(number), label + ' lacks ' + number)
      }
    }
  }
})
