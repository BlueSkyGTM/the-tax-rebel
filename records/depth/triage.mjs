// Offline editorial search. Its output contains private book locators, never lesson text.
import { lessons } from '../../site/src/course.js'
import { readFileSync, writeFileSync, renameSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
const out = 'private/editorial-map.json'
const queue = 'private/editorial-queue.json'
execFileSync('git', ['check-ignore', queue])
execFileSync('git', ['check-ignore', out])
const packet = execFileSync(process.execPath, ['records/blind/packet.mjs'], { encoding: 'utf8' })
const bodies = new Map(lessons.map((l) => [l.id, [l.title, l.title, l.title]]))
for (const line of packet.trim().split('\n'))
  bodies.get(line.split('/')[0]).push(line.slice(line.indexOf(' ') + 1))
const stop = new Set(
  'the and tax irs taxpayer when not that only see from include includes for with year generally than income may must can are form publication pub sec irc use any other applies apply each into after subject before this more over under their all allowed paid these your does through out per amount how return Part rule'
    .toLowerCase()
    .split(' '),
)
function terms(s) {
  const w = (
    s
      .toLowerCase()
      .replace(/\$[\d,.]+/g, ' ')
      .match(/[a-z0-9]+/g) || []
  )
    .filter((x) => x.length >= 3 && !stop.has(x) && !/^20\d\d$/.test(x))
    .map((x) => (x.length > 5 ? x.replace(/(?<!s)s$/, '') : x))
  return w.concat(w.slice(1).map((x, i) => w[i] + ' ' + x))
}
const docs = Array.from(bodies, ([id, body]) => ({ id, words: terms(body.join(' ')) }))
const bank = []
for (let p = 1; p <= 3; p++) {
  const { questions } = JSON.parse(readFileSync('private/books/wang-part-' + p + '/questions.json'))
  assert.equal(questions.length, 1500)
  for (const [j, q] of questions.entries()) {
    assert.equal(q.number, j + 1)
    const m = q.text.match(/\bConcept[.:]([\s\S]+?)\bSource[.:]([\s\S]+)/i)
    assert.ok(m, p + ' ' + q.number)
    const source = m[2].split(/SEE Part/i)[0]
    const words = terms(m[1] + ' ' + source)
    const pointer =
      source
        .split(';')[0]
        .match(/(?:Sec\. |Form |Pub\. |§ ?|Section |CFR )\d+[a-z0-9-]*(?:\.\d+)?/i)?.[0] || 'Other'
    bank.push({ part: p, number: q.number, domain: q.domain, words, pointer })
  }
}
const df = new Map()
for (const d of docs.concat(bank)) for (const t of new Set(d.words)) df.set(t, (df.get(t) || 0) + 1)
function vector(words) {
  const v = new Map()
  for (const t of words) if (df.get(t) > 1) v.set(t, (v.get(t) || 0) + 1)
  let norm = 0
  for (const [t, n] of v) {
    const weight = (1 + Math.log(n)) * Math.log(1 + (bank.length + docs.length) / df.get(t))
    norm += weight ** 2
    v.set(t, weight)
  }
  for (const [t, n] of v) v.set(t, n / Math.sqrt(norm))
  return v
}
for (const d of docs) d.v = vector(d.words)
const rows = bank.map(({ part, number, domain, words, pointer }) => {
  const v = vector(words)
  const ranks = docs
    .map(({ id, v: lesson }) => {
      let score = 0
      for (const [t, weight] of v) score += weight * (lesson.get(t) || 0)
      return { id, score: +score.toFixed(4) }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
  const lead = ranks[0]
  const status =
    lead.score < 0.1 ? 'weak' : lead.score - ranks[1].score < 0.035 ? 'ambiguous' : 'candidate'
  return { part, number, domain, pointer, status, ranks }
})
writeFileSync(out + '.tmp', JSON.stringify(rows), { mode: 0o600 })
renameSync(out + '.tmp', out)
const groups = new Map()
for (const { part, number, pointer, status } of rows) {
  if (status === 'candidate') continue
  const id = part + '|' + pointer
  if (!groups.has(id)) groups.set(id, { part, pointer, items: [] })
  groups.get(id).items.push(number)
}
const ordered = Array.from(groups.values()).sort((a, b) => b.items.length - a.items.length)
assert.equal(
  ordered.reduce((n, g) => n + g.items.length, 0),
  rows.filter((r) => r.status !== 'candidate').length,
)
writeFileSync(queue + '.tmp', JSON.stringify(ordered, null, 2), { mode: 0o600 })
renameSync(queue + '.tmp', queue)
for (const status of ['candidate', 'ambiguous', 'weak'])
  console.log(status, rows.filter((r) => r.status === status).length)
console.log('All suggestions require review. No matches change the course.')
