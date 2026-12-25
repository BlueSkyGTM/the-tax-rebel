import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { lessons, findLesson } from '../site/src/course.js'
import applications from '../site/src/lessons/applications.js'
import { readingSections, readingList } from '../site/src/reader.js'
import { prepare } from '../site/src/pip-context.js'

test('reader preserves each original paragraph and worked case while grouping changes of subject', () => {
  const unique = new Set()
  for (const l of lessons) {
    const sections = [...l.steps, ...l.detail]
    const displayed = readingSections(l)
    assert.ok(displayed.filter((s) => s.heading).length <= 2, l.id)
    const expected = sections.flatMap((s, i) => s.slice(1).map((_, p) => i + '/' + p))
    const actual = displayed.flatMap(({ idx, indices, copy }) =>
      indices.map((p, i) => {
        assert.equal(copy[i], sections[idx][p + 1])
        return idx + '/' + p
      }),
    )
    assert.deepEqual(actual.sort(), expected.sort(), l.id)
    assert.ok(l.reasoning.trim() && l.reasoning !== l.example && !unique.has(l.reasoning), l.id)
    unique.add(l.reasoning)
    const section = sections.length
    const req = prepare({
      lesson: l.id,
      section,
      paragraph: 1,
      messages: [{ role: 'user', content: 'Explain this calculation.' }],
    })
    assert.ok(req[0].content.includes('Selected paragraph\n' + l.reasoning), l.id)
  }
})
test('each teaching addition has one home, a source in the drawer and a paragraph in Pip', () => {
  for (const [id, after, text, title, url] of applications) {
    const l = findLesson(id)
    assert.ok(Number.isInteger(after) && after > 0 && after <= l.outlineSize, id)
    const matches = readingSections(l).filter((s) => s.copy.includes(text))
    assert.equal(matches.length, 1, id)
    const section = matches[0].idx
    assert.equal(l.after[section - l.outlineSize], after - 1)
    assert.ok(
      Object.values(readingList(l))
        .flat()
        .some((r) => r.url.split('#')[0] === url.split('#')[0]),
      id + ' ' + title,
    )
    const req = prepare({
      lesson: id,
      section,
      paragraph: 0,
      messages: [{ role: 'user', content: 'Which rule covers this?' }],
    })
    assert.ok(req[0].content.includes('Selected paragraph\n' + text), id)
  }
})
test('short answer follow-up evidence occurs verbatim at the cited lesson positions', () => {
  const read = (f) => readFileSync(new URL('../records/depth/' + f, import.meta.url), 'utf8')
  const prompts = read('transfer.tsv').trim().split('\n')
  const answers = JSON.parse(read('transfer-answers.json'))
  const packet = execFileSync(process.execPath, ['records/blind/packet.mjs'], {
    cwd: new URL('../', import.meta.url),
    encoding: 'utf8',
    maxBuffer: 4000000,
  })
  const lines = new Map(
    packet
      .trim()
      .split('\n')
      .map((s) => [s.split(' ')[0], s]),
  )
  assert.equal(answers.length, prompts.length)
  answers.forEach(({ number, evidence }, i) => {
    assert.equal(number, i + 1)
    assert.equal(Number(prompts[i].split('\t')[0]), number)
    assert.ok(evidence.length)
    for (const [key, quote] of evidence)
      assert.ok(quote && lines.get(key)?.includes(quote), number + ' ' + key)
  })
})
