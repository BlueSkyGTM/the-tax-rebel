// Offline consistency check. The only output is aggregate counts.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { lessons } from '../../site/src/course.js'
import decisions from '../../site/src/lessons/decisions.js'
import { readingSections } from '../../site/src/reader.js'
const hash = (s) => createHash('sha256').update(s).digest('hex')
const local = (name) => {
  const file = 'private/' + name
  execFileSync('git', ['check-ignore', file])
  return readFileSync(file, 'utf8')
}
const prior = JSON.parse(local('review-dec24/open.json'))
const ledger = local('followup/ledger.json')
assert.equal(
  hash(ledger),
  '94316fec9743f4f285aac57d017bbf6f88cad0d6748f644c9da481f19e41ec54',
  'Unexpected review edition',
)
const rows = JSON.parse(ledger)
const packet = execFileSync(process.execPath, ['records/blind/packet.mjs'], {
  encoding: 'utf8',
  maxBuffer: 4000000,
})
const text = new Map(
  packet
    .trim()
    .split('\n')
    .map((l) => [l.split(' ')[0], l.slice(l.indexOf(' ') + 1)]),
)
const get = (key) => {
  assert.ok(text.has(key), key)
  return text.get(key)
}
const bank = [
  null,
  ...[1, 2, 3].map((p) => JSON.parse(local('books/wang-part-' + p + '/questions.json')).questions),
]
const clean = (s) =>
  s
    .replace(/-\s*\n/g, '')
    .replace(/\s+/g, ' ')
    .trim()
const old = new Map(prior.map((r) => [r.part + '-' + r.number, r]))
assert.equal(old.size, 907)
assert.equal(rows.length, 907)
for (const r of rows) {
  const x = old.get(r.key)
  assert.ok(x && old.delete(r.key))
  assert.equal(x.decision, r.decision)
  assert.equal(x.status, r.was)
  const q = bank[x.part][x.number - 1]
  assert.equal(q.number, x.number)
  const s = clean(q.text)
  const stem = s.split(/•/)[0]
  const answer = s
    .split(/Correct answer[:.]\s*[A-D]\s*[.)]\s*/i)[1]
    .split(/Explanation[:.]|Why|Concept[:.]|•/i)[0]
  const concept = s
    .split(/\bConcept[.:]/i)
    .at(-1)
    .split(/\bSource[.:]/i)[0]
    .trim()
  assert.ok(stem.trim() && answer.trim() && concept)
  assert.equal(hash([stem, answer, concept].join('\n')), r.sourceHash)
  assert.ok(['mapped', 'qualified', 'exclude'].includes(r.result))
  if (r.result !== 'mapped') assert.ok(r.note.trim())
  assert.equal(Boolean(r.check), /^(?:\$|[\d.]+%|0\.)/.test(answer))
  if (r.check) {
    const lead = Number(
      answer
        .replace(/^\$O/, '$0')
        .replace(/^\$/, '')
        .replace(/,/g, '')
        .match(/^\d+(?:\.\d+)?/)[0],
    )
    assert.equal(lead, r.check.answer)
    assert.equal(Math.abs(r.check.value - lead) < 0.001, r.check.match)
    if (!r.check.match) assert.equal(r.result, 'exclude')
  }
  assert.ok(r.proof.length)
  for (const [key, digest] of r.proof) assert.equal(hash(get(key)), digest, key)
}
assert.equal(old.size, 0)
const tally = (arr, key) =>
  Object.fromEntries(
    [...new Set(arr.map((x) => x[key]))].map((k) => [k, arr.filter((x) => x[key] === k).length]),
  )
for (const p of [1, 2, 3]) {
  const group = rows.filter((r) => r.key.startsWith(p + '-'))
  console.log('Part', p, tally(group, 'result'))
}
console.log(
  rows.length,
  'records',
  new Set(rows.map((r) => r.decision)).size,
  'decisions',
  tally(rows, 'result'),
)
console.log(
  'First numeric value',
  tally(
    rows.filter((r) => r.check).map((r) => r.check),
    'match',
  ),
)
const urls = new Set(decisions.map((row) => row[4]))
const ok = new Set(
  local('followup/used.log')
    .trim()
    .split('\n')
    .filter((s) => s.startsWith('200 '))
    .map((s) => s.slice(4)),
)
assert.deepEqual(urls, ok)
for (const p of [1, 2, 3]) {
  const chapter = lessons.filter((l) => l.part === p && !l.collection)
  const sizes = chapter.map((l) => {
    const sections = readingSections(l)
    const current = sections.flatMap((s) => s.copy)
    const additions = decisions.filter(([id]) => id === l.id).map((row) => row[2])
    assert.ok(additions.length && additions.every((s) => current.includes(s)), l.id)
    const n = (s) => s.join(' ').trim().split(/\s+/).length
    const full = [l.lead, ...current, l.example, l.reasoning]
    return [n(full.filter((t) => !additions.includes(t))), n(full)]
  })
  const median = (i) => {
    const values = sizes.map((row) => row[i]).sort((a, b) => a - b)
    return (values[Math.floor((values.length - 1) / 2)] + values[Math.floor(values.length / 2)]) / 2
  }
  console.log('Part', p, chapter.length, 'readings. Median words', median(0), median(1))
}
console.log(decisions.length, 'passages', urls.size, 'source destinations')
