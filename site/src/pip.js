import { glossary, question } from './course.js'
import { lessonForms } from './forms.js'
import { tasks } from './form-tasks.js'
import { prompts, exchange } from './tutor.js'
import { readingList } from './reader.js'

const threads = new Map()
const words = (s) =>
  s
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter(
      (w) =>
        w.length > 2 &&
        !/^(the|how|what|can|this|that|and|when|does|for|with|should|are|you|which|explain)$/.test(
          w,
        ),
    ) || []
export function localHelp(l, text, formId) {
  const form = lessonForms(l.id).find((f) => f.id === formId)
  if (form && /form|box|line|help|field|check|start|amount/i.test(text))
    return form.name + ' · ' + form.focus.location + '\n' + form.focus.hint
  const term = glossary.find(
    (g) =>
      text.toLowerCase().includes(g.term.toLowerCase()) ||
      (/\([A-Z]{2,}\)/.test(g.term) &&
        words(text).includes(g.term.match(/\(([A-Z]{2,})\)/)[1].toLowerCase())),
  )
  if (term) return term.term + '\n' + term.definition
  const keys = new Set(words(text))
  const sections = [
    ...l.steps,
    ...l.detail,
    ['Worked example', l.example],
    ['Key idea', l.recall],
    ['Watch for', l.trap],
  ]
  const score = ([h, ...parts]) =>
    words(h + ' ' + parts.join(' ')).reduce((n, v) => n + (keys.has(v) ? 1 : 0), 0)
  const best = sections.sort((a, b) => score(b) - score(a))[0]
  return score(best)
    ? best[0] + '\n' + best.slice(1).join(' ')
    : l.recall + '\n\nTry this next. ' + l.focus
}
export function pipRequest(l, context, messages) {
  const form = lessonForms(l.id).find((f) => f.id === context.form)
  const q = question(context.question)
  return {
    lesson: l.id,
    form: form?.id,
    question: q?.lesson === l.id ? q.id : undefined,
    section: context.section,
    messages: messages
      .filter((m) => m.remote)
      .slice(-9)
      .map((m) => ({ role: m.role, content: m.text.slice(0, 1000) })),
  }
}
export function openPip(l, context, { modal, save, read, returnForm }) {
  const threadKey = [l.id, context.form, context.question, context.section].join(':')
  const log = threads.get(threadKey) || []
  threads.set(threadKey, log)
  const start = readingList(l).primary[0]
  const f = lessonForms(l.id).find((f) => f.id === context.form)
  modal(
    'Ask Pip',
    `<div class="pip">
  <small>${l.id} · ${l.title}</small>
  <div class="pipLog" role="log" aria-label="Coaching conversation"></div>
  <div class="pipShortcuts"><button data-tip="0">Give me a hint</button><button data-tip="1">Show an example</button><button data-tip="3">Quiz me</button>
  <a target="_blank" rel="noopener noreferrer" href="${start.url}">Open source ↗</a></div>
  <form class="pipComposer"><label for="pipInput">Ask about this lesson</label>
  <textarea rows="2" maxlength="1000" id="pipInput" placeholder="What changes if…?" required></textarea>
  <div class="between"><button type="button" class="textLink" data-clear>Clear chat</button><button class="primary">Send to Pip</button></div>
  <small>Sending uses an external AI service via Vercel. Questions may be retained. Use fictional details only. Check tax rules in the source.</small>
  </form>
  ${f ? '<button class="textLink" data-back>← Return to form</button>' : ''}</div>`,
    'drawer pipDrawer',
  )
  const root = document.querySelector('.pip'),
    logEl = root.querySelector('.pipLog'),
    input = root.querySelector('textarea'),
    composer = root.querySelector('form')
  const last = read().at(-1)
  const ask = context.question ? question(context.question) : null
  const intro = f
    ? f.name + ' · ' + f.focus.location + '\n' + tasks[l.id + '/' + f.id][0]
    : ask
      ? ask.prompt + '\n' + last.reply
      : context.section != null
        ? 'Let’s work through “' +
          [...l.steps, ...l.detail][context.section][0] +
          '”. Which part is unclear?'
        : 'What are you trying to figure out? I can help you find the rule, work through an example or test your reasoning.'
  function draw() {
    logEl.replaceChildren()
    for (const m of [{ role: 'assistant', text: intro }, ...log]) {
      const el = document.createElement('div')
      el.className = m.role === 'user' ? 'bubble' : 'pipReply'
      el.textContent = m.text
      if (m.origin) {
        const b = document.createElement('button')
        b.className = 'saveReply'
        b.textContent = m.saved ? 'Saved in Notebook' : m.origin + ' · Save to Notebook'
        b.disabled = !!m.saved
        b.onclick = () => {
          save({ prompt: m.prompt, reply: m.text, at: Date.now() })
          m.saved = true
          b.textContent = 'Saved in Notebook'
          b.disabled = true
        }
        el.appendChild(b)
      }
      logEl.appendChild(el)
    }
    logEl.scrollTop = logEl.scrollHeight
  }
  function add(prompt, text, origin, remote = false) {
    log.push({ role: 'assistant', text, prompt, origin, remote })
    if (log.length > 20) log.splice(0, log.length - 20)
    draw()
  }
  root.querySelectorAll('[data-tip]').forEach(
    (b) =>
      (b.onclick = () => {
        const index = Number(b.dataset.tip)
        const reply =
          index === 0 && f
            ? f.focus.hint
            : index === 0 && ask
              ? last.reply
              : index === 0 && context.section != null
                ? [...l.steps, ...l.detail][context.section].slice(1).join(' ')
                : exchange(l, index).reply
        log.push({ role: 'user', text: b.textContent })
        add(b.textContent, reply, 'Lesson')
      }),
  )
  root.querySelector('[data-clear]').onclick = () => {
    log.length = 0
    draw()
    input.focus()
  }
  if (f) root.querySelector('[data-back]').onclick = returnForm
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault()
      if (!input.disabled) composer.requestSubmit()
    }
  }
  composer.onsubmit = async (e) => {
    e.preventDefault()
    const text = input.value.trim()
    if (!text || input.disabled) return
    if (/\b\d{3}[- ]?\d{2}[- ]?\d{4}\b|\b\d{2}-\d{7}\b|\S+@\S+\.\S+/.test(text)) {
      input.setCustomValidity('Remove identifying details and try again.')
      input.reportValidity()
      input.oninput = () => input.setCustomValidity('')
      return
    }
    input.value = ''
    log.push({ role: 'user', text, remote: true })
    draw()
    const pending = document.createElement('p')
    pending.textContent = 'Pip is reading the lesson…'
    logEl.appendChild(pending)
    logEl.scrollTop = logEl.scrollHeight
    const controls = root.querySelectorAll('button,textarea')
    controls.forEach((b) => (b.disabled = true))
    try {
      const response = await fetch('/api/pip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pipRequest(l, context, log)),
        signal: AbortSignal.timeout(23000),
      })
      if (!response.ok) throw Error()
      const { reply } = await response.json()
      if (!reply) throw Error()
      add(text, reply, 'AI', true)
    } catch {
      log.at(-1).remote = false
      add(
        text,
        'Live chat is unavailable. From this course — ' + localHelp(l, text, context.form),
        'Lesson',
      )
    } finally {
      controls.forEach((b) => (b.disabled = false))
      if (root.isConnected) input.focus()
    }
  }
  draw()
  input.focus()
}
