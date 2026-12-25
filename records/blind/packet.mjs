import { lessons } from '../../site/src/course.js'
import solutions from '../../site/src/solutions.js'
import { lessonForms } from '../../site/src/forms.js'
import { tasks } from '../../site/src/form-tasks.js'
import { readFileSync } from 'node:fs'
const src = readFileSync(new URL('../../site/src/cases.js', import.meta.url), 'utf8')
const { cases } = await import(
  'data:text/javascript;base64,' + Buffer.from(src + '\nexport { cases }').toString('base64')
)
// Include the lesson text that a learner can reveal, without the quiz or external reading.
for (const l of lessons) {
  const put = (id, ...data) =>
    console.log(
      l.id + '/' + id,
      ...data.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))),
    )
  put('intro', l.title, l.lead, l.recall)
  ;[...l.steps, ...l.detail].forEach((s, i) => put(i + 1, ...s))
  if (l.collection) l.collection.studyText.forEach((s, i) => put('applied' + (i + 1), s))
  else put('graphic', l.graphic)
  put('example', l.example)
  if (l.reasoning) put('reasoning', l.reasoning)
  put('trap', l.trap)
  put('check', l.focus, solutions[l.id])
  for (const f of lessonForms(l.id)) {
    const [prompt, answer] = tasks[l.id + '/' + f.id]
    put('form-' + f.id, f.name, f.focus.location, f.focus.prompt, f.focus.hint, prompt, answer)
  }
  const c = cases.find((c) => c.unit.startsWith(l.id + ' '))
  if (c)
    c.steps.forEach(([title, prompt, hint, answer, why, feedback], i) =>
      put('case' + (i + 1), c.facts, title, prompt, hint, answer, why, feedback),
    )
}
