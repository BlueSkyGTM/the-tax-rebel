// Run from the repository root. The frozen source stays in Git, outside the test packet.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8').trimEnd()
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
const baseline = snapshot(
  '1453db3b40e3055f616bcfcc88788b6e0a6d325e',
  'e1995cba174faebebd55dcc058172055805a6259c31dd9d6a9adf8a3cee0c4ce',
)
const revised = snapshot(
  'a47c8a51d22738d8761bbdeeabe2afdbaf3bf259',
  '32b5d3e914d62a751368938bc2ed93e2b42ab4fd247ecf54a3c1f920f8b5a8fb',
)
let count = 0
const lessons = new Set()
for (const p of [1, 2, 3, 4, 5]) {
  const lines = p === 5 ? revised : baseline
  const rows = read('answers-' + p + '.tsv').split('\n')
  const qs = [...read('exam-' + p + '.md').matchAll(/^(\d+)\. /gm)]
  const keys = read('key-' + p + '.tsv').split('\n')
  assert.equal(rows.length, p === 4 ? 45 : p === 5 ? 25 : 85)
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
