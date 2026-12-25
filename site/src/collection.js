import notices from './lessons/collection-1.js'
import review from './lessons/collection-2.js'
import options from './lessons/collection-3.js'
import relief from './lessons/collection-4.js'
import hardship from './lessons/collection-5.js'
import deep from './lessons/deep/index.js'

const chapter = [notices, review, options, relief, hardship]

// Append new IDs rather than reassigning IDs used by prior attempts and highlights.
export function extendCollection(l, sources, glossary) {
  if (l.part !== 3 || l.unit !== 7) return
  extend(l, sources, glossary, chapter[l.number - 1], 'collection', 'case')
}

// Later chapters use the same shape, appended after every earlier passage so
// saved highlights and section positions keep their meaning.
export function extendDeep(l, sources, glossary) {
  if (deep[l.id]) extend(l, sources, glossary, deep[l.id], 'deep', 'deep')
}

function extend(l, sources, glossary, data, prefix, tag) {
  const ref = (key) => l.id + '/' + prefix + '/' + key
  for (const [key, source] of Object.entries(data.sources)) {
    sources[ref(key)] = source
    l.refs.push(ref(key))
  }
  for (const [term, definition] of data.terms) glossary.push({ term, definition, lesson: l.id })
  const rules = data.rules.map(([name, value, key]) => [name, value, ref(key)])
  const examples = {}
  const headings = {}
  for (const [i, [after, heading, ...copy]] of data.sections.entries()) {
    const idx = l.steps.length + l.detail.length
    l.after.push(after - 1)
    l.detail.push([heading, ...copy])
    if (i) headings[idx] = heading
    const example = data.examples.find(([position]) => position === i + 1)
    if (example) examples[idx] = example[1]
  }
  const studyText = [
    ...rules.map(([name, value]) => name + ' — ' + value),
    ...Object.values(examples).flatMap((e) => [
      e.title,
      e.setup,
      ...e.steps.map((s) => s.join(' ')),
      e.answer,
    ]),
  ]
  l.collection = { rules, examples, headings, studyText, terms: data.terms }
  data.questions.forEach((q, i) =>
    l.questions.push({ ...q, id: l.id + '-' + tag + '-' + i, lesson: l.id, cite: ref(q.cite) }),
  )
}
