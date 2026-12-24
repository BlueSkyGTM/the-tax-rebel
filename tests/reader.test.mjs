import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, findLesson } from '../site/src/course.js'
import { tasks } from '../site/src/form-tasks.js'
import { lessonForms } from '../site/src/forms.js'
import { readingList } from '../site/src/reader.js'
import { pipRequest, localHelp } from '../site/src/pip.js'
import pip from '../site/api/pip.js'
import { prepare } from '../site/src/pip-context.js'

test('one task per guided stop with a real choice and an explanation', () => {
  const ids = lessons.flatMap((l) =>
    lessonForms(l.id).map((f) => {
      const id = l.id + '/' + f.id
      const [prompt, answer, other] = tasks[id]
      assert.ok(prompt.length > 15 && answer && other && answer !== other && f.focus.hint, id)
      return id
    }),
  )
  assert.deepEqual(Object.keys(tasks).sort(), ids.sort())
  assert.equal(ids.length, 111)
  assert.equal(tasks['1.1.1/f4868'][1], '$700')
})
test('each source drawer has a single lead, scoped links and no duplicate destinations', () => {
  for (const l of lessons) {
    const g = readingList(l)
    assert.equal(g.primary.length, 1)
    assert.ok(g.lesson.length <= 2)
    const urls = Object.values(g)
      .flat()
      .map((d) => d.url.split('#')[0])
    assert.equal(urls.length, new Set(urls).size)
    assert.ok(urls.every((u) => u.startsWith('https://')))
    for (const f of lessonForms(l.id)) assert.ok(urls.includes(f.url))
  }
  assert.equal(readingList(findLesson('1.2.4')).primary[0].name, 'Publication 915')
  assert.equal(readingList(findLesson('3.10.4')).primary[0].name, 'Form 8867 Instructions')
})
test('Pip uses course context, excludes private notes and rejects malformed messages', () => {
  const l = findLesson('1.1.1')
  const req = pipRequest(l, { form: 'f4868', question: '1.1.2-0', note: 'private text' }, [
    { text: 'private text', role: 'user' },
    { role: 'user', text: 'Where is line 6?', remote: true },
  ])
  assert.equal(req.question, undefined)
  const prepared = prepare({ ...req, note: 'private text', lesson_text: 'private text' })
  assert.doesNotMatch(JSON.stringify(prepared), /private text/)
  assert.match(prepared[0].content, /4,500/)
  assert.match(localHelp(l, 'where is line 6?', 'f4868'), /line 4/i)
  for (const messages of [
    [],
    [{ role: 'system', content: 'wrong' }],
    [{ role: 'user', content: 'a'.repeat(1001) }],
    Array(10).fill({ role: 'user', content: 'hi' }),
  ])
    assert.equal(prepare({ ...req, messages }), null)
})
test('Pip fails closed if the AI model has a nonzero price', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => ({
    json: async () => ({
      data: [{ id: 'recursive/flint-v1.1', pricing: { input: '0', output: '0.005' } }],
    }),
  }))
  const res = { setHeader() {}, end() {} }
  await pip(
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-vercel-oidc-token': 'test' },
      body: { lesson: '1.1.1', messages: [{ role: 'user', content: 'Which form?' }] },
    },
    res,
  )
  assert.equal(res.statusCode, 503)
  assert.equal(mock.mock.calls.length, 1)
})
