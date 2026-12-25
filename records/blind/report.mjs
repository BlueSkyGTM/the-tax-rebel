// Run from the repository root after verify.mjs. No browser trips to a grading service.
import { readFileSync } from 'node:fs'
import { lessons } from '../../site/src/course.js'
const depth = process.argv.includes('--depth')
const read = (p, name, ext = 'tsv') =>
  readFileSync(
    new URL((depth ? '../depth/' : '') + name + '-' + p + '.' + ext, import.meta.url),
    'utf8',
  )
    .trimEnd()
    .split('\n')
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const rows = {}
const titles = depth
  ? ['', 'Individuals', 'Businesses', 'Representation', 'Retest', 'Bank follow-up', 'Bank retest']
  : ['', 'Individuals', 'Businesses', 'Representation', 'Harder cases', 'Retest']
for (let p = 1; p < titles.length; p++) {
  let facts
  const keys = read(p, 'key'),
    answers = read(p, 'answers')
  for (const line of read(p, 'exam', 'md')) {
    if (line.startsWith('### ')) facts = line.slice(4)
    const prompt = line.match(/^(\d+)\. (.+)/)
    if (!prompt) continue
    const [, n, q] = prompt
    const [, status, key, link, target, original] = keys[n - 1].split('\t')
    const [, , answer, refs] = answers[n - 1].split('\t')
    rows[p + '-' + n] = { p, n, status, q, facts, key, link, target, original, answer, refs }
  }
}
const gaps = Object.values(rows)
  .filter((x) => x.status === 'gap')
  .sort((a, b) => b.p - a.p || a.n - b.n)
const matches = depth
  ? new Map(
      Object.values(rows)
        .filter((x) => x.p === 4 || x.p === 6)
        .map((x) => [rows[x.original], x]),
    )
  : new Map(gaps.map((x, i) => [x, rows['5-' + (i + 1)]]))
function review(x) {
  const { answer, key, link, refs } = x
  return (
    '<p>' +
    escape(answer) +
    '</p><p class="ref"><b>Key</b> ' +
    escape(key) +
    ' · <a target="_blank" rel="noopener" href="' +
    escape(link) +
    '">Check authority ↗</a></p>' +
    (refs === '-'
      ? ''
      : '<aside>' +
        refs
          .split('||')
          .map(
            (c) =>
              '<div><b>' +
              escape(c.slice(0, c.indexOf('='))) +
              '</b> ' +
              escape(c.slice(c.indexOf('=') + 1)) +
              '</div>',
          )
          .join('') +
        '</aside>')
  )
}
function summary(x) {
  return '<p class="facts">' + escape(x.facts) + '</p><strong>' + escape(x.q) + '</strong>'
}
function block(x) {
  const match = matches.get(x)
  let detail = review(x)
  if (depth && x.status === 'gap' && x.refs !== '-')
    detail +=
      '<p><b>Reviewer</b> ' +
      (x.n === '27'
        ? 'The ordinary Schedule A election does not establish what the nonresident schedule permits.'
        : 'The original passage required all of one person’s pay. It left joint filers’ independent elections unstated.') +
      '</p>'
  if (match) {
    const id = match.target || match.refs.split('/')[0]
    const lesson = lessons.find((l) => l.id === id)
    detail +=
      '<section><span>Retest · ' +
      match.n +
      ' · ' +
      match.status +
      '</span><h3><a target="_blank" rel="noopener" href="https://the-tax-rebel.vercel.app/#study/' +
      id +
      '">' +
      id +
      ' · ' +
      escape(lesson.title) +
      ' ↗</a></h3>' +
      summary(match) +
      review(match) +
      '</section>'
  }
  return (
    '<details data-filter="' +
    x.status +
    '" data-part="' +
    x.p +
    '"><summary><span>' +
    titles[x.p] +
    (x.target ? ' · Lesson ' + x.target : '') +
    ' · ' +
    x.n +
    ' / ' +
    x.status +
    '</span>' +
    summary(x) +
    '</summary><div class="evidence">' +
    detail +
    '</div></details>'
  )
}
console.log(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Tax Rebel · Short answer audit</title>
<style>
*{box-sizing:border-box} body{margin:0 auto;max-width:950px;padding:36px 5% 100px;background:#f8f6ee;color:#142e29;font:16px/1.52 system-ui}
h1,h3{font:600 clamp(32px,5vw,50px)/1.1 Georgia;margin:12px 0}h3{font-size:24px}a{color:#075d50}p{margin:8px 0}span{font-weight:750;font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:#944120}
header>p{max-width:65ch}.bar{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 8px}
select,input{padding:10px 12px;border:1px solid #a4b4a6;border-radius:6px;min-width:0;background:white;color:#143930;font:inherit}input{flex:1 1 170px}
details{margin:10px 0;background:white;border:1px solid #ccd8ce;border-radius:10px;overflow-wrap:anywhere}summary,.evidence{padding:18px 22px}summary{cursor:pointer}.evidence{border-top:1px solid #ccd8ce}
.facts,.ref,aside,output{color:#495e57;font-size:14px}section{background:#edf6ee;padding:16px;margin-top:18px;border-radius:6px}section span{color:#236350}aside div{border-left:2px solid #9aaea4;padding-left:12px;margin:10px 0}strong{font-size:18px}output{display:block}
</style><header><span>The Tax Rebel · 24 December 2026</span><h1>${depth ? 'Could the lessons support the answer?' : 'What could the course answer?'}</h1>
${
  depth
    ? '<p>The 51 previously uncited lessons supported 90 of 102 answers. The reader flagged 10 missing rules and review found two more unsupported answers. A fresh candidate supported all 16 follow-ups after changes to 13 lessons. A separate check of recurring bank topics identified four more gaps and two prompts that supplied the rates. We revised three further lessons and retested all six decisions.</p><p>Open a gap to compare the evidence before and after revision. The retest also checks four earlier inferences. These are open-book results.</p>'
    : `<p>250 of 254 valid core prompts and 24 of 45 harder prompts had supported answers. The 25 gaps led to changes in 13 lessons. A fresh reader answered all 25 follow-ups with evidence.</p>
<p>Open a gap to compare the original attempt with the new question and its supporting passage. Scores measure open-book retrieval and application. One ambiguous business prompt was excluded.</p>`
}</header>
<div class="bar"><select aria-label="Result" id="filter"><option value="gap">Missing evidence</option><option value="inferred">Reasoned inference</option><option value="direct">Direct support</option><option value="void">Excluded</option><option value="">All results</option></select>
<select aria-label="Exam" id="part"><option value="">All sets</option>${titles
  .slice(1)
  .map((t, i) => '<option value="' + (i + 1) + '">' + t + '</option>')
  .join('')}</select>
<input id="query" type="search" placeholder="Search topic, answer or lesson" aria-label="Search"></div>
<output aria-live="polite"></output>
${Object.values(rows).map(block).join('\n')}
<script>
const all=[...document.querySelectorAll('details')], get=id=>document.getElementById(id).value.toLowerCase()
function update(){let n=0;for (const d of all){d.hidden=!!((get('filter')&&get('filter')!==d.dataset.filter)||(get('part')&&get('part')!==d.dataset.part)||!d.textContent.toLowerCase().includes(get('query')));if(!d.hidden)n++}document.querySelector('output').textContent=n+' of '+all.length+' prompts'}
document.addEventListener('input',update);document.getElementById('part').onchange=()=>{document.getElementById('filter').value='';update()};update()
</script></html>`)
