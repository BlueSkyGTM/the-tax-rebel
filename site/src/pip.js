import { glossary, question } from './course.js'
import { lessonForms } from './forms.js'
import { tasks } from './form-tasks.js'
import { prepare } from './pip-context.js'
import { shuffled } from './practice.js'
import { exchange, reviewExchange } from './tutor.js'
import { readingList } from './reader.js'

const threads = new Map()
let retryAfter = 0
async function onDevice(body) {
  // Use a browser model only if it is already installed. Never initiate a download.
  if (!globalThis.LanguageModel || (await LanguageModel.availability()) !== 'available') return
  const messages = prepare(body)
  if (!messages) return
  const signal = AbortSignal.timeout(15000)
  const session = await LanguageModel.create({ initialPrompts: [messages[0]], signal })
  try {
    const answer = await session.prompt(
      messages
        .slice(1)
        .map((m) => m.role + ': ' + m.content)
        .join('\n'),
      { signal },
    )
    return answer?.trim()
  } finally {
    session.destroy()
  }
}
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
function tutorSections(l) {
  return [...l.steps, ...l.detail, ['Worked example', l.example, l.reasoning]]
}
export function localHelp(l, text, formId) {
  const form = lessonForms(l.id).find(
    (f) => f.id === formId || text.toLowerCase().includes(f.name.toLowerCase()),
  )
  if (form && /form|box|line|help|field|check|start|amount/i.test(text))
    return form.name + ' · ' + form.focus.location + '\n' + form.focus.hint
  if (/\b(example|illustrate|walkthrough)\b/i.test(text)) return l.example + '\n\n' + l.reasoning
  if (/\b(trap|mistake|pitfall)\b/i.test(text)) return l.trap
  if (/\b(summary|summarize|recap|key idea)\b/i.test(text)) return l.recall
  if (l.collection) {
    const input = ' ' + text.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '
    const matches = l.collection.rules.filter(([label]) => {
      const phrase = label.toLowerCase().replace(/[^a-z0-9]+/g, ' ')
      return (
        input.includes(' ' + phrase + ' ') ||
        (phrase.startsWith('streamlined ') && input.includes(' streamlined ')) ||
        (phrase.startsWith('guaranteed ') && input.includes(' guaranteed installment '))
      )
    })
    if (matches.length) return matches.map(([name, rule]) => name + ' · ' + rule).join('\n')
  }
  const term = glossary
    .filter((g) => g.lesson === l.id)
    .find(
      (g) =>
        (' ' + text.toLowerCase().replace(/[?.,!]/g, ' ') + ' ').includes(
          ' ' + g.term.toLowerCase() + ' ',
        ) ||
        (/\([A-Z]{2,}\)/.test(g.term) &&
          words(text).includes(g.term.match(/\(([A-Z]{2,})\)/)[1].toLowerCase())),
    )
  if (term) return term.term + '\n' + term.definition
  return null
}
export function pipRequest(l, context, messages) {
  const form = lessonForms(l.id).find((f) => f.id === context.form)
  const q = question(context.question)
  return {
    lesson: l.id,
    form: form?.id,
    question: q?.lesson === l.id ? q.id : undefined,
    section: context.section,
    paragraph: context.paragraph,
    quiz: context.quiz,
    messages: messages
      .filter((m) => m.remote)
      .slice(-9)
      .map((m) => ({ role: m.role, content: m.text.slice(0, 1000) })),
  }
}
export function openPip(l, context, { modal, save, read, returnForm }) {
  const threadKey = [l.id, context.form, context.question, context.section, context.paragraph].join(
    ':',
  )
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
  <small>Typed questions may go to an AI provider via Vercel and be retained. Use fictional details only. Verify replies in the source.</small>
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
  const focus =
    context.paragraph != null ? tutorSections(l)[context.section]?.[context.paragraph + 1] : null
  const intro = focus
    ? '“' + focus + '”\n\nWhich part should we work through?'
    : f
      ? f.name + ' · ' + f.focus.location + '\n' + tasks[l.id + '/' + f.id][0]
      : ask
        ? ask.prompt + '\n' + last.reply
        : context.section != null
          ? 'Let’s work through “' +
            tutorSections(l)[context.section][0] +
            '”. Which part is unclear?'
          : 'What are you trying to figure out? I can help you find the rule, work through an example or test your reasoning.'
  function draw() {
    logEl.replaceChildren()
    for (const m of [{ role: 'assistant', text: intro }, ...log]) {
      const el = document.createElement('div')
      el.className = m.role === 'user' ? 'bubble' : 'pipReply'
      el.textContent = m.text
      if (m.quiz) {
        const q = question(m.quiz)
        const box = document.createElement('div')
        box.className = 'pipQuiz'
        for (const idx of m.order) {
          const option = document.createElement('button')
          option.textContent = q.answers[idx]
          option.disabled = m.selected != null
          if (option.disabled) {
            option.setAttribute('aria-pressed', String(idx === m.selected))
            if (idx === q.correct) option.className = 'answerKey'
          }
          option.onclick = () => {
            m.selected = idx
            add(
              q.prompt + ' My choice was ' + q.answers[idx],
              (idx === q.correct ? 'Correct. ' : 'Check the highlighted answer. ') + q.why,
              'Lesson',
            )
          }
          box.appendChild(option)
        }
        el.appendChild(box)
      }
      if (m.offline) {
        const link = document.createElement('a')
        link.className = 'evidenceLink'
        link.href = start.url
        link.textContent = 'Open ' + start.name + ' ↗'
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        el.append(document.createElement('br'), link)
      }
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
        const lastQuiz = log.findLast((m) => m.quiz)
        if (index === 3) {
          const previous = lastQuiz ? l.questions.findIndex((q) => q.id === lastQuiz.quiz) : -1
          const q = l.questions[(previous + 1) % l.questions.length]
          log.push(
            { role: 'user', text: 'Quiz me' },
            { role: 'assistant', text: q.prompt, quiz: q.id, order: shuffled([0, 1, 2, 3]) },
          )
          if (log.length > 20) log.splice(0, log.length - 20)
          draw()
          return
        }
        const reply =
          index === 0 && lastQuiz && lastQuiz.selected == null
            ? reviewExchange(l, lastQuiz.quiz, undefined).reply
            : index === 0 && f
              ? f.focus.hint
              : index === 0 && ask
                ? last.reply
                : index === 0 && context.section != null
                  ? tutorSections(l)[context.section].slice(1).join(' ')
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
    const controls = root.querySelectorAll('button:enabled,textarea')
    controls.forEach((b) => (b.disabled = true))
    try {
      const quiz = log.findLast((m) => m.quiz)?.quiz
      const body = pipRequest(l, { ...context, quiz }, log)
      const device = await onDevice(body).catch(() => null)
      if (device) {
        add(text, device, 'On-device AI', true)
        return
      }
      if (retryAfter > Date.now()) throw Error()
      const response = await fetch('/api/pip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(23000),
      })
      if (!response.ok) {
        if (response.status === 503) retryAfter = Date.now() + 60000
        throw Error()
      }
      const { reply } = await response.json()
      if (!reply) throw Error()
      add(text, reply, 'AI', true)
    } catch {
      log.at(-1).remote = false
      const match = localHelp(l, text, context.form)
      log.push({
        role: 'assistant',
        offline: true,
        text:
          'AI is unavailable right now. ' +
          (match
            ? 'Here’s a related lesson excerpt.'
            : 'Check the lesson source below, or use the example and quiz buttons.'),
      })
      if (log.length > 20) log.splice(0, log.length - 20)
      if (match) add(text, match, 'Lesson · AI offline')
      else draw()
    } finally {
      controls.forEach((b) => (b.disabled = false))
      if (root.isConnected) input.focus()
    }
  }
  draw()
  input.focus()
}
