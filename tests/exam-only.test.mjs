import test from 'node:test'
import assert from 'node:assert/strict'
import { questions, examQuestions, findLesson, source, question } from '../site/src/course.js'
import { exam, domains } from '../site/src/exams.js'

// Exam-only questions follow the deeper-reading standard and never leak into quizzes.
test('exam-only questions are sourced, varied and unbiased', () => {
  const prompts = new Set(questions.map((q) => q.prompt))
  const hints = new Set(questions.map((q) => q.hint))
  const types = new Set(['recall', 'except', 'scenario', 'calculation'])
  for (const q of examQuestions) {
    const l = findLesson(q.lesson)
    assert.ok(l?.collection, q.id + ' needs a lesson with a deeper reading')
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
  assert.ok(!questions.some((q) => q.examOnly), 'quiz bank excludes exam-only questions')
})

test('a first practice exam uses unseen exam-only questions before quiz questions', () => {
  for (const part of [1, 2, 3]) {
    const { items } = exam(part, [])
    for (const d of domains(part)) {
      const only = d.pool.filter((q) => q.examOnly).length
      const used = items.filter((q) => d.pool.includes(question(q.family || q.id)))
      const fromExam = used.filter((q) => question(q.family || q.id).examOnly).length
      assert.ok(fromExam >= Math.min(only, d.count), 'Part ' + part + ' ' + d.name)
    }
  }
})
