import test from 'node:test'
import assert from 'node:assert/strict'
import { questions, examQuestions, findLesson, source, question } from '../site/src/course.js'

// Targeted quiz questions follow the deeper-reading standard.
test('targeted questions are sourced, varied and unbiased', () => {
  const extra = questions.filter((q) => q.targeted)
  const prompts = new Set([...questions.filter((q) => !q.targeted), ...examQuestions].map((q) => q.prompt))
  const hints = new Set([...questions.filter((q) => !q.targeted), ...examQuestions].map((q) => q.hint))
  const types = new Set(['recall', 'except', 'scenario', 'calculation'])
  for (const q of extra) {
    const l = findLesson(q.lesson)
    assert.ok(l?.collection && l.questions.includes(q), q.id + ' belongs to a lesson with a deeper reading')
    assert.match(source(q.cite)[1], /^https:\/\/(www\.irs\.gov|www\.law\.cornell\.edu)\//, q.id)
    assert.ok(types.has(q.type) && [1, 2, 3].includes(q.difficulty), q.id)
    assert.equal(q.answers.length, 4, q.id)
    assert.equal(new Set(q.answers).size, 4, q.id)
    assert.ok(q.prompt.trim() && q.why.trim() && q.hint.trim(), q.id)
    assert.ok(!prompts.has(q.prompt), q.id + ' repeats a prompt')
    assert.ok(!hints.has(q.hint), q.id + ' repeats a hint')
    prompts.add(q.prompt)
    hints.add(q.hint)
    const right = q.answers[0].length
    const longest = Math.max(...q.answers.slice(1).map((a) => a.length))
    assert.ok(right < 10 || right < longest * 1.2, q.id + ' correct answer is noticeably longest')
    if (q.type === 'except') assert.match(q.prompt, /EXCEPT/, q.id)
    assert.equal(question(q.id), q)
  }
})
