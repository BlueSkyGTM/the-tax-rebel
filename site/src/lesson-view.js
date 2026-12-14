// Rendering for lessons written to the full template (lessons/full/README.md).
import { visual } from './visuals.js'
import { source } from './course.js'

const label = (s) => `<div class="label">${s}</div>`
const paragraphs = (sections) =>
  sections.map(([heading, ...copy]) => '<h2>' + heading + '</h2>' + copy.map((t) => '<p>' + t + '</p>').join('')).join('')
const full = (html, shortMode) => `<div class="fullText" ${shortMode ? 'hidden' : ''}>${html}</div>`

function table(id, head, rows) {
  return `<table class="compare" aria-labelledby="${id}"><thead><tr>${head.map((v) => '<th scope="col">' + v + '</th>').join('')}</tr></thead><tbody>${rows
    .map(([key, ...cells]) => '<tr><th scope="row">' + key + '</th>' + cells.map((v, n) => '<td data-caption="' + head[n + 1] + '">' + v + '</td>').join('') + '</tr>')
    .join('')}</tbody></table>`
}

export function sourceLink(key) {
  const [name, url] = source(key)
  return `<a class="textLink" href="${url}" target="_blank" rel="noopener noreferrer">${name.split(' · ')[0]}</a>`
}

function rules(r) {
  return `<figure class="visual rules"><figcaption id="rulesTitle">${r.title}</figcaption>${table(
    'rulesTitle',
    ['Rule', 'Tax Year 2025', 'Source'],
    r.rows.map(([rule, value, key]) => [rule, value, sourceLink(key)]),
  )}<p>${r.caption}</p></figure>`
}

function example(e, n) {
  const id = 'exampleTitle' + n
  return `<figure class="visual example">${label('Worked Example ' + (n + 1) + ' · ' + e.kind)}<figcaption id="${id}">${e.title}</figcaption><p>${e.setup}</p>${table(
    id,
    ['Step', 'What to Do', 'Result'],
    e.steps,
  )}<p class="answer"><strong>Answer.</strong> ${e.answer}</p></figure>`
}

export function fullLessonBody(l, shortMode) {
  const [first, ...rest] = l.sections.map((s) => [s.heading, ...s.body])
  return (
    `<p class="takeaway" ${shortMode ? '' : 'hidden'}>${l.recall}</p>` +
    full(
      `<div class="callout examNote">${label('On the Exam')}<p>${l.exam}</p></div>` +
        `<h2>Key Terms</h2><dl class="terms">${l.terms.map(([t, d]) => '<div><dt>' + t + '</dt><dd>' + d + '</dd></div>').join('')}</dl>` +
        paragraphs([first]),
      shortMode,
    ) +
    visual(l.graphic) +
    full(paragraphs(rest), shortMode) +
    rules(l.rules) +
    full(`<h2>Worked Examples</h2>` + l.examples.map(example).join(''), shortMode) +
    `<div class="callout trap">${label('Common Traps')}<ul class="traps">${l.traps.map((t) => '<li>' + t.text + '</li>').join('')}</ul></div>`
  )
}
