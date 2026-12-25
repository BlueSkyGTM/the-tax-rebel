// Run from the repo root with the frozen private review folder. No bank text is read.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, chmodSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { lessons } from '../../site/src/course.js'
import applications from '../../site/src/lessons/applications.js'

const dir = 'private/review-dec24/'
const digest = (s) => createHash('sha256').update(s).digest('hex')
function read(name, sha) {
  const s = readFileSync(dir + name, 'utf8')
  if (sha) assert.equal(digest(s), sha, name)
  return name.endsWith('.json') ? JSON.parse(s) : s
}
function save(file, content) {
  writeFileSync(dir + file, content, { mode: 0o600 })
  chmodSync(dir + file, 0o600)
}
const original = read(
  'original.json',
  'd78d8b01c15cd7dfec844b84d1ba2eda524b3dc1e706eb11e16f263bb3a52eca',
)
const groups = read(
  'queue.json',
  '5f01c74ab71b6c33e5eb1616647f479bdb7827cf33a3a3720f296fe0b2084149',
)
const baseline = read(
  'baseline.txt',
  '8c9582cc57896935f54461b99490d8ff1db5dfbf625d61fd65bb8630d705ac13',
)
const passages = Object.fromEntries(
  baseline
    .trim()
    .split('\n')
    .map((s) => [s.split(' ')[0], s.slice(s.indexOf(' ') + 1)]),
)
const queue = new Map(
  original.filter((x) => x.status !== 'candidate').map((x) => [x.part + '-' + x.number, x]),
)
assert.equal(queue.size, 2473)
assert.deepEqual(
  groups.flatMap((g) => g.items.map((n) => g.part + '-' + n)).sort(),
  [...queue.keys()].sort(),
)
const links = read('links.json')
const byTopic = new Map()
const added = {}
for (const [id, after, copy, title, url] of applications) {
  const l = lessons.find((l) => l.id === id)
  const i = [...l.steps, ...l.detail].findIndex((s) => s[1] === copy)
  assert.ok(i >= l.outlineSize && after === l.after[i - l.outlineSize] + 1, id)
  const key = id + '/' + (i + 1)
  added[key] = { title, url, copy }
  for (const topic of links[digest(copy)]) {
    if (!byTopic.has(topic)) byTopic.set(topic, [])
    byTopic.get(topic).push(key)
  }
}
const seen = new Set()
const rows = []
for (const part of [1, 2, 3]) {
  for (const x of read('p' + part + '.json')) {
    const key = part + '-' + x.number
    const match = queue.get(key)
    assert.ok(Number.isInteger(x.number) && match && !seen.has(key), key)
    seen.add(key)
    assert.ok(['covered', 'partial', 'gap', 'uncertain'].includes(x.verdict), key)
    assert.ok(x.decision.trim() && x.reason.trim() && passages[x.lesson + '/intro'], key)
    assert.ok(
      x.evidence.every((e) => Object.hasOwn(passages, e)),
      key,
    )
    if (['covered', 'partial'].includes(x.verdict)) assert.ok(x.evidence.length, key)
    const updates = byTopic.get(x.decision) || []
    // A topical revision warrants a fresh test. It never upgrades an item to covered.
    const status =
      x.verdict === 'covered'
        ? 'supported'
        : x.verdict === 'uncertain'
          ? 'uncertain'
          : updates.length
            ? 'retest'
            : x.verdict
    rows.push({ part, ...x, first: match.ranks[0].id, match: match.status, status, updates })
  }
}
assert.equal(seen.size, queue.size)
for (const t of byTopic.keys())
  assert.ok(
    rows.some((r) => r.decision === t),
    t,
  )
const count = (a, f) =>
  a.reduce((c, x) => {
    c[x[f]] = (c[x[f]] || 0) + 1
    return c
  }, {})
for (const part of [1, 2, 3, 0]) {
  const a = rows.filter((x) => !part || x.part === part)
  console.log(
    part || 'Total',
    a.length,
    count(a, 'verdict'),
    count(a, 'status'),
    'topics',
    new Set(a.map((r) => r.part + '-' + r.decision)).size,
    'different lead',
    a.filter((x) => x.first !== x.lesson).length,
    'retest topics',
    new Set(a.filter((x) => x.status === 'retest').map((r) => r.decision)).size,
  )
}
const open = rows.filter((r) => r.status !== 'supported')
save('reviewed.json', JSON.stringify(rows, null, 2))
save('open.json', JSON.stringify(open, null, 2))
const used = new Set(rows.flatMap((r) => r.evidence))
const data = { rows, passages: Object.fromEntries([...used].map((k) => [k, passages[k]])), added }
const template = readFileSync(new URL('./review.html', import.meta.url), 'utf8')
save(
  'index.html',
  template.replace(/\/\*REVIEW\*\/\s*null/, () => JSON.stringify(data).replaceAll('<', '\\u003c')),
)
console.log(
  used.size,
  'baseline passages',
  applications.length,
  'additions',
  open.length,
  'items remain open.',
)
