// Run from the repository root. The frozen source stays in Git, outside the test packet.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const depth = process.argv.includes('--depth')
const read = (name) =>
  readFileSync(
    new URL(depth && name !== 'packet.mjs' ? '../depth/' + name : name, import.meta.url),
    'utf8',
  ).trimEnd()
function snapshot(baseline, digest) {
  const dir = mkdtempSync(join(tmpdir(), 'ea-verify-'))
  let packet
  try {
    const files = execFileSync('git', ['archive', baseline, 'site/src', 'site/package.json'], {
      maxBuffer: 16000000,
    })
    execFileSync('tar', ['-xf', '-', '-C', dir], { input: files })
    mkdirSync(join(dir, 'records/blind'), { recursive: true })
    writeFileSync(join(dir, 'records/blind/packet.mjs'), read('packet.mjs'))
    packet = execFileSync(process.execPath, ['records/blind/packet.mjs'], {
      cwd: dir,
      encoding: 'utf8',
    })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
  assert.equal(createHash('sha256').update(packet).digest('hex'), digest)
  return new Map(
    packet
      .trim()
      .split('\n')
      .map((x) => [x.split(' ')[0], x]),
  )
}
const baseline = depth
  ? snapshot(
      'e9826ac6f56a13a8e6e69c015ebab92e855ebd41',
      '32b5d3e914d62a751368938bc2ed93e2b42ab4fd247ecf54a3c1f920f8b5a8fb',
    )
  : snapshot(
      '1453db3b40e3055f616bcfcc88788b6e0a6d325e',
      'e1995cba174faebebd55dcc058172055805a6259c31dd9d6a9adf8a3cee0c4ce',
    )
const revised = depth
  ? snapshot(
      '2b5d992b8139298b5d709d4fb4413e73223a0c76',
      'fe53529e1068888d3ded260f9d8644359cf0569ec1294683723dfde5ac3c3b39',
    )
  : snapshot(
      'a47c8a51d22738d8761bbdeeabe2afdbaf3bf259',
      '32b5d3e914d62a751368938bc2ed93e2b42ab4fd247ecf54a3c1f920f8b5a8fb',
    )
const finalPacket = depth
  ? snapshot(
      'f281daa378830aade9d348daf2866b65b0c8f90d',
      '8c9582cc57896935f54461b99490d8ff1db5dfbf625d61fd65bb8630d705ac13',
    )
  : null
let count = 0
const lessons = new Set()
const sizes = depth ? [44, 42, 16, 16, 6, 6] : [85, 85, 85, 45, 25]
const targets = new Map(),
  gaps = new Set(),
  retested = new Set(),
  demonstrated = new Set()
for (let p = 1; p <= sizes.length; p++) {
  const lines = depth && p === 6 ? finalPacket : p >= (depth ? 4 : 5) ? revised : baseline
  const rows = read('answers-' + p + '.tsv').split('\n')
  const qs = [...read('exam-' + p + '.md').matchAll(/^(\d+)\. /gm)]
  const keys = read('key-' + p + '.tsv').split('\n')
  assert.equal(rows.length, sizes[p - 1])
  assert.equal(qs.length, rows.length)
  assert.equal(keys.length, rows.length)
  const stats = {}
  for (const [index, row] of rows.entries()) {
    const [n, code, answer, refs, ...extra] = row.split('\t')
    const [num, decision, key, authority] = keys[index].split('\t')
    assert.ok(
      n === String(index + 1) &&
        n === qs[index][1] &&
        n === num &&
        answer &&
        refs &&
        !extra.length &&
        key &&
        authority?.startsWith('https://'),
      row,
    )
    assert.match(code, /^[DIU]$/)
    assert.match(decision, /^(direct|inferred|gap|void|unsupported|error|retrieval)$/)
    const credited = ['direct', 'inferred'].includes(decision)
    if (credited) assert.ok(code !== 'U')
    const [, , , , target, original] = keys[index].split('\t')
    if (depth) {
      assert.ok(lines.has(target + '/intro'), target)
      if (p < 4 || p === 5) {
        if (p < 4) assert.ok(target.startsWith(p + '.'))
        targets.set(p + '-' + n, target)
        if (!credited) gaps.add(p + '-' + n)
      } else {
        assert.equal(targets.get(original), target)
        assert.ok(!retested.has(original))
        if (credited) retested.add(original)
      }
    }
    stats[decision] = (stats[decision] || 0) + 1
    if (refs === '-') {
      assert.equal(code, 'U')
      continue
    }
    for (const cite of refs.split('||')) {
      const i = cite.indexOf('='),
        id = cite.slice(0, i),
        text = cite.slice(i + 1)
      assert.ok(i > 0 && text.trim() && lines.get(id)?.includes(text), p + ' #' + n + ' ' + cite)
      if (['direct', 'inferred'].includes(decision)) lessons.add(id.split('/')[0])
      if (p <= 4 && credited && id.split('/')[0] === target) demonstrated.add(target)
      count++
    }
  }
  console.log(
    p,
    stats,
    count,
    'cumulative passage matches,',
    lessons.size,
    'distinct lessons used so far',
  )
}
console.log(
  count,
  'matching excerpts,',
  lessons.size,
  'distinct lessons cited in credited responses',
)

if (depth) {
  const originalTargets = [...targets].filter(([key]) => !key.startsWith('5-')).map(([, id]) => id)
  const distinct = new Set(originalTargets)
  assert.equal(distinct.size, 51)
  for (const id of distinct) assert.equal(originalTargets.filter((x) => x === id).length, 2)
  assert.ok([...gaps].every((id) => retested.has(id)))
  console.log('Target lessons cited for their own prompts:', demonstrated.size, 'of', distinct.size)
  assert.deepEqual(demonstrated, distinct)
  const prior = new Set()
  for (let n = 1; n <= 4; n++) {
    const readPrior = (type) =>
      readFileSync(new URL(type + '-' + n + '.tsv', import.meta.url), 'utf8')
        .trim()
        .split('\n')
    const keys = readPrior('key')
    readPrior('answers').forEach((row, i) => {
      if (!['direct', 'inferred'].includes(keys[i].split('\t')[1])) return
      for (const ref of row.split('\t')[3].split('||')) prior.add(ref.split('/')[0])
    })
  }
  assert.equal(prior.size, 86)
  const all = new Set(
    [...baseline.keys()].filter((k) => k.endsWith('/intro')).map((k) => k.split('/')[0]),
  )
  assert.deepEqual(new Set([...all].filter((id) => !prior.has(id))), distinct)
  console.log('Combined distinct lessons with supporting evidence:', all.size)
}
