import { alternatives, answerOrder, answerLetter, shuffled, selectQuestions } from './practice.js'
import { visual, visualText, calcResult } from './visuals.js'
import { formPreview, openForms } from './form-view.js'
import { fullLessonBody, sourceLink } from './lesson-view.js'
import { lessonForms } from './forms.js'
import { prompts, exchange, reviewExchange, withReview } from './tutor.js'
import {
  createIcons,
  BookOpen,
  NotebookPen,
  LibraryBig,
  ClipboardCheck,
  Search,
  UserRound,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  CircleCheck,
  Circle,
  Sun,
  X,
  Flag,
  ExternalLink,
  Landmark,
  Scale,
  Users,
  Bookmark,
  PencilLine,
  MessagesSquare,
  Map,
  Maximize2,
} from 'lucide'
import { parts, lessons, questions, source, findLesson, question, glossary } from './course.js'
import { createStore, dailyKey, reviewAfter, remaining, grade } from './store.js'
const icons = {
  BookOpen,
  NotebookPen,
  LibraryBig,
  ClipboardCheck,
  Search,
  UserRound,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  CircleCheck,
  Circle,
  Sun,
  X,
  Flag,
  ExternalLink,
  Landmark,
  Scale,
  Users,
  Bookmark,
  PencilLine,
  MessagesSquare,
  Map,
  Maximize2,
}
const paint = () => createIcons({ icons })
const i = (name) => '<i data-lucide="' + name + '"></i>'
const $ = (s) => document.querySelector(s)
const main = $('main'),
  dialog = $('dialog')
const escape = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const pad = (n) => String(n).padStart(2, '0')
const link = (url, body, cls = '') => `<a class="${cls}" href="#${url}">${body}</a>`
const button = (act, body, cls = '', attrs = '') =>
  `<button class="${cls}" data-act="${act}" ${attrs}>${body}</button>`
const label = (s) => `<div class="label">${s}</div>`
const title = (tag, h, sub = '') =>
  `<div class="pageTitle">${label(tag)}<h1>${h}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`
const plural = (n, s) => n + ' ' + s + (n === 1 ? '' : 's')
const dateText = (n) =>
  new Date(n).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
function message(text, bad = false) {
  const el = $('#notice')
  if (el.classList.contains('error') && !bad) return
  clearTimeout(message.timeout)
  el.textContent = text
  el.className = bad ? 'error' : 'shown'
  if (!bad) message.timeout = setTimeout(() => (el.className = ''), 2700)
}
function warn() {
  message('Device storage unavailable. Changes may be lost when this tab closes.', true)
}
let storage
try {
  storage = window.localStorage
} catch {
  warn()
}
const { get, set } = createStore(storage, 'the-tax-rebel', 'guest', warn)
const finished = (l) => get('done:' + l.id, false)
const marked = (l) => get('mark:' + l.id, false)
const note = (l) => get('note:' + l.id, '')
const items = () => [...questions, ...alternatives].filter((q) => get('review:' + q.id))
const due = () => items().filter((q) => get('review:' + q.id).due <= Date.now())
const attempts = () => get('attempts', [])
function daily() {
  const today = new Date()
  const day = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000)
  return questions[day % questions.length]
}
let part = 1,
  opened = 0,
  route = '',
  param = '',
  timer,
  lessonTab = 'notes'
const tabs = [
  ['course', 'Course', 'BookOpen'],
  ['roadmap', 'Roadmap', 'Map'],
  ['practice', 'Practice', 'ClipboardCheck'],
  ['notebook', 'Notebook', 'NotebookPen'],
  ['glossary', 'Glossary', 'LibraryBig'],
]
function header() {
  const current = { study: 'course', test: 'practice', score: 'practice' }[route] || route
  $('header').innerHTML = `<div class="wrap top">
   <a class="brand" href="#course">${i('BookOpen')}The Tax Rebel</a>
   <nav>${tabs.map(([id, name, icon]) => link(id, i(icon) + name, id === current ? 'active' : '')).join('')}</nav>
   <div class="tools">${button('search', i('Search'), 'icon', 'aria-label="Search course" title="Search course (⌘ K)"')}<span></span>${button('device', i('UserRound'), 'avatar', 'title="Study Profile and Storage" aria-label="Study Profile and Storage"')}</div></div>`
}
function modal(name, content, cls = '') {
  dialog.className = cls
  dialog.innerHTML = `<div class="between"><h2 id="dialogTitle">${name}</h2>${button('close', i('X'), 'icon', 'aria-label="Close"')}</div>${content}`
  if (!dialog.open) dialog.showModal()
  paint()
}
function dailyPanel() {
  const q = daily(),
    stored = get('daily:' + dailyKey()),
    answer = stored?.id === q.id ? stored.answer : null,
    done = answer !== null
  return `<section class="daily"><div class="between">${label(i('Sun') + ' Question of the Day')}<small>Part ${findLesson(q.lesson).part}</small></div>
  <p class="questionText">${q.prompt}</p>
  ${
    done
      ? `<p class="feedback ${q.correct === answer ? 'good' : ''}">${q.correct === answer ? 'Correct!' : 'Answer: ' + q.answers[q.correct] + '.'} ${q.why}</p>${q.cite ? '<p class="cite">Source: ' + sourceLink(q.cite) + '</p>' : ''}${link('study/' + q.lesson, 'Review lesson ' + i('ArrowRight'), 'textLink')}`
      : `<div class="answers">${q.answers.map((a, n) => button('daily:' + n, `<b>${'ABCD'[n]}</b>${a}`, 'choice')).join('')}</div>`
  }</section>`
}
function sectionName(p) {
  return p === 1 ? 'Unit' : 'Chapter'
}
function groups(p) {
  return parts[p - 1].units.map((name, idx) => ({
    name,
    idx,
    all: lessons.filter((l) => l.part === p && l.unit === idx + 1),
  }))
}
function row(l) {
  return link(
    'study/' + l.id,
    `${i(finished(l) ? 'CircleCheck' : 'Circle')}<span>${l.unit}.${l.number}</span><strong>${l.title}</strong>${marked(l) ? i('Bookmark') : ''}${i('ChevronRight')}`,
    'lessonRow ' + (finished(l) ? 'done' : ''),
  )
}
function partTabs() {
  return `<div class="partTabs" aria-label="Choose an exam part">${parts
    .map(({ name, units }, n) =>
      button(
        'part:' + (n + 1),
        `<span class="panelIcon">${i(['Users', 'Landmark', 'Scale'][n])}</span><span>${label('Part 0' + (n + 1))}<strong>${name}</strong></span>${i(part === n + 1 ? 'ChevronDown' : 'ChevronRight')}`,
        'part p' + (n + 1) + (part === n + 1 ? ' selected' : ''),
        'aria-pressed="' + (part === n + 1) + '"',
      ),
    )
    .join('')}</div>`
}
function units(p, road = false) {
  return groups(p)
    .map(({ name, idx, all }) => {
      const count = all.filter(finished).length,
        expanded = road || opened === idx
      const head = `<span class="seq">${road ? sectionName(p) + ' ' : ''}${pad(idx + 1)}</span><strong>${name}</strong><small>${all.length ? (count ? count + ' / ' + all.length + ' complete' : plural(all.length, 'lesson')) : 'Planned'}</small>`
      return `<div class="unit ${expanded && all.length ? 'open' : ''}">${all.length && !road ? button('unit:' + idx, head + i('ChevronDown'), 'unitHead', 'aria-expanded="' + expanded + '"') : '<div class="unitHead">' + head + '</div>'}${expanded && all.length ? '<div class="lessons">' + all.map(row).join('') + '</div>' : ''}</div>`
    })
    .join('')
}
function home() {
  const count = lessons.filter(finished).length,
    last = findLesson(get('last')),
    next = last && !finished(last) ? last : lessons.find((l) => !finished(l)) || lessons[0]
  const test = get('test')
  main.innerHTML = `<section class="hero"><div class="wrap heroInner"><div class="intro">
  ${label('<span class="rule"></span>EA EXAM PREP &nbsp; · &nbsp; 2026–27')}
  <h1>The Tax <span>Rebel</span></h1><p>An Enrolled Agent Blueprint</p>
  <div class="actions">${link(test ? 'test' : 'study/' + next.id, (test ? 'Resume practice' : last || count ? 'Continue studying' : 'Start studying') + i('ArrowRight'), 'primary')}
  ${link('roadmap', i('Map') + 'View roadmap', 'ghost')}</div></div>
  ${dailyPanel()}</div></section>
  <section class="wrap curriculum"><div class="between"><h2>Course Curriculum</h2><div class="meter"><span>${count} of ${lessons.length} lessons complete</span><progress aria-label="Lessons completed" max="${lessons.length}" value="${count}"></progress></div></div>
  ${due().length ? link('practice', plural(due().length, 'question') + ' due for review ' + i('ArrowRight'), 'textLink') : ''}
  <div id="partArea">${partTabs()}<div class="units">${units(part)}</div></div></section>`
}
function roadmap() {
  return (
    title(
      'Study Plan',
      'Your Roadmap',
      'Follow the three books in order or choose the part you’re preparing for. The unit and chapter numbers match the three study guides. Planned sections have no lessons yet.',
    ) +
    parts
      .map(
        ({ name }, idx) =>
          `<section class="road p${idx + 1}">${label('Part 0' + (idx + 1))}<h2>${idx === 2 ? 'Representation, Practices and Procedures' : name}</h2><div class="units">${units(idx + 1, true)}</div></section>`,
      )
      .join('')
  )
}
function citations(l) {
  return `<details class="refs"><summary>Sources and Further Reading</summary><p>Richard D. Edward, <em>Enrolled Agent Exam Study Guide</em>, Part ${l.part}, ${l.section} (2026–27).</p>${l.refs
    .map((key) => {
      const [name, url] = source(key)
      return (
        '<a rel="noopener noreferrer" target="_blank" href="' +
        url +
        '">' +
        (url.startsWith('https://www.irs.gov/') ? 'IRS · ' : 'Legal Information Institute · ') +
        name +
        i('ExternalLink') +
        '</a>'
      )
    })
    .join('')}</details>`
}
function transcript(l) {
  return get('guide:' + l.id, [])
    .map((entry) => {
      const { prompt, reply } = typeof entry === 'number' ? exchange(l, entry) : entry
      return `<div class="bubble">${escape(prompt)}</div><p>${escape(reply)}</p>`
    })
    .join('')
}
function tutor(l) {
  const log = get('guide:' + l.id, [])
  return `<div class="chat"><p>Choose a prompt for a guided review. These hints come from this lesson and are saved in your Notebook.</p>
 ${transcript(l)}
 ${prompts.map((s, n) => button('guide:' + n, s, 'chip')).join('')}
 ${log.length ? button('clearGuide', 'Clear review', 'textLink') : ''}</div>`
}
function tools(l) {
  return `<div class="switch">${button('tab:notes', i('PencilLine') + 'Notes', lessonTab === 'notes' ? 'chosen' : '')}${button('tab:guide', i('MessagesSquare') + 'Study Hints', lessonTab === 'guide' ? 'chosen' : '')}</div>
 ${lessonTab === 'notes' ? `<div class="pad"><textarea aria-label="Notes for this lesson" placeholder="What do you want to remember?" id="note">${escape(note(l))}</textarea><div class="between"><small id="saved">Saved on this device</small>${link('notebook', 'Notebook ' + i('ArrowRight'), 'textLink')}</div></div>` : tutor(l)}`
}
function lessonBody(l) {
  if (l.full) return fullLessonBody(l, shortMode)
  const paragraphs = (sections) =>
    sections
      .map(
        ([heading, ...copy]) =>
          '<h2>' + heading + '</h2>' + copy.map((text) => '<p>' + text + '</p>').join(''),
      )
      .join('')
  return (
    `<p class="takeaway" ${shortMode ? '' : 'hidden'}>${l.recall}</p>` +
    `<div class="fullText" ${shortMode ? 'hidden' : ''}>${paragraphs(l.steps.slice(0, 1))}</div>` +
    visual(l.graphic) +
    `<div class="fullText" ${shortMode ? 'hidden' : ''}>${paragraphs([...l.steps.slice(1), ...l.detail])}</div>`
  )
}
let shortMode = false
function study(l, syncing) {
  if (!syncing && get('last') !== l.id) set('last', l.id)
  part = l.part
  opened = l.unit - 1
  const next = lessons[lessons.indexOf(l) + 1]
  return `<div class="crumb">${link('course', i('ArrowLeft') + 'Course')} / Part ${part} / ${sectionName(part)} ${l.unit} ${button('toNotes', i('PencilLine') + 'Notes', 'toNotes')}</div>
 <div class="reading"><article>
 <div class="between">${label('Lesson ' + l.unit + '.' + l.number + ' &nbsp; · &nbsp; Tax Year 2025')}${button('mark', i('Bookmark') + (marked(l) ? 'Saved' : 'Save lesson'), 'textLink')}</div>
 <h1>${l.title}</h1><p class="lead">${l.lead}</p>
 <div class="readMode" aria-label="Reading mode">${button('mode:full', 'Full Lesson', '', 'aria-pressed="' + !shortMode + '"')}${button('mode:quick', 'Quick Review', '', 'aria-pressed="' + shortMode + '"')}</div>
 <div id="lessonBody">${lessonBody(l)}</div>
 ${l.full ? '' : `<div class="callout">${label('Worked Example')}<p>${l.example}</p></div>`}
 ${formPreview(l.id)}
 ${l.full ? '' : `<div class="callout trap">${label('Exam Tip')}<p>${l.trap}</p></div>`}
 ${citations(l)}
 <section class="quick"><h2>Check Your Understanding</h2><p class="prompt">${l.focus}</p><p>Try ${l.questions.length} questions, then check your reasoning against the explanations.</p>${button('start:' + l.id, 'Start quiz ' + i('ArrowRight'), 'primary')}</section>
 <div class="between endLesson">${button('finish', i(finished(l) ? 'CircleCheck' : 'Circle') + (finished(l) ? 'Completed' : 'Mark complete'), 'ghost')}${next && next.part === part ? link('study/' + next.id, 'Next lesson ' + i('ArrowRight'), 'textLink') : link('roadmap', 'View roadmap ' + i('ArrowRight'), 'textLink')}</div>
 </article><aside>${tools(l)}</aside></div>`
}
function notebook() {
  const saved = lessons.filter((l) => marked(l) || note(l).trim() || get('guide:' + l.id, []).length)
  return (
    title('Personal Study', 'Notebook', 'Your saved lessons, notes and guided reviews on this device.') +
    (saved.length
      ? saved
          .map(
            (l) =>
              `<section class="panel">${label('Part ' + l.part + ' · Lesson ' + l.unit + '.' + l.number)}<h2>${link('study/' + l.id, l.title)}</h2>${note(l) ? '<p class="memo">' + escape(note(l)) + '</p>' : ''}${get('guide:' + l.id, []).length ? '<details class="refs"><summary>' + plural(get('guide:' + l.id).length, 'Saved Study Hint') + '</summary>' + transcript(l) + '</details>' : ''}${link('study/' + l.id, 'Open lesson ' + i('ArrowRight'), 'textLink')}</section>`,
          )
          .join('')
      : `<div class="panel"><h2>Your First Note Starts in a Lesson</h2><p>Type in the Notes panel or choose Save lesson. Both will bring the lesson here.</p>${link('study/' + (get('last') || lessons[0].id), 'Open lesson ' + i('ArrowRight'), 'primary')}</div>`) +
    missed()
  )
}
function matches(term, q) {
  return term.toLowerCase().includes(q.trim().toLowerCase())
}
function definitions(q = '') {
  return (
    glossary
      .filter((g) => matches(g.term + ' ' + g.definition, q))
      .map(
        (g) =>
          `<div class="definition"><h3>${g.term}</h3><p>${g.definition}</p>${link('study/' + g.lesson, findLesson(g.lesson).title + i('ArrowRight'), 'textLink')}</div>`,
      )
      .join('') || '<p>No matching terms. Try a shorter search.</p>'
  )
}
function searchBox(hint, id = 'filter') {
  return `<label class="search">${i('Search')}<input type="search" id="${id}" placeholder="${hint}" aria-label="${hint}" autocomplete="off"></label>`
}
function results(q) {
  const rows = lessons
    .filter((l) =>
      matches(
        [
          l.title,
          l.lead,
          l.steps.flat().join(' '),
          l.recall,
          l.detail.flat().join(' '),
          visualText(l.graphic),
          ...lessonForms(l.id).map(f => [f.name, f.title, f.focus.location].join(' ')),
          l.example,
          l.trap,
          l.focus,
          note(l),
        ].join(' '),
        q,
      ),
    )
    .map(row)
    .join('')
  return (
    rows +
    (q && (!rows || glossary.some((g) => matches(g.term + ' ' + g.definition, q))) ? definitions(q) : '')
  )
}
function missed() {
  const list = items().sort((a, b) => get('review:' + a.id).due - get('review:' + b.id).due)
  return list.length
    ? `<div class="panel"><div class="between"><h2>Missed Questions</h2>${due().length ? button('start:review', 'Review due (' + due().length + ')', 'primary') : ''}</div><p>Review after 1, 3, 7 and 14 days. A miss restarts the sequence.</p>${list.map((q) => '<div class="miss">' + link('study/' + q.lesson, q.prompt) + '<small>' + (get('review:' + q.id).due <= Date.now() ? 'Due now' : dateText(get('review:' + q.id).due)) + '</small></div>').join('')}</div>`
    : ''
}
function attemptTitle(attempt) {
  if (attempt.review) return 'Missed Questions'
  if (attempt.quick) return attempt.end ? 'Timed Practice' : 'Quick Quiz'
  if (attempt.name.toLowerCase() === 'practice set') return 'Practice Set'
  return findLesson(question(attempt.ids[0])?.lesson)?.title ?? escape(attempt.name)
}
function practice() {
  const session = get('test'),
    history = attempts()
  return (
    title(
      'Exam Prep',
      'Practice',
      'Try five questions at your own pace or ten at exam pace. Both sets draw from the live lessons.',
    ) +
    (session
      ? `<section class="panel"><h2>Practice in Progress</h2><div class="actions">${link('test', 'Resume set ' + i('ArrowRight'), 'primary')}${button('discard', 'Discard set', 'ghost')}</div></section>`
      : `<section class="panel"><h2>Mixed Practice</h2>
 <div class="actions">${button('start:quick', 'Quick Quiz · 5 Questions ' + i('ArrowRight'), 'primary')}${button('start:timed', 'Timed Practice · 21 Minutes', 'ghost')}</div>
 <details class="refs"><summary>Customize a Practice Set</summary><div class="practiceOptions">
 <label>Question Pool<select id="pool"><option value="all">All Parts</option>${parts.map((p, n) => '<option value="' + (n + 1) + '">' + p.name + '</option>').join('')}</select></label>
 <label>Questions<select id="qty"></select></label><label>Timing<select id="timing"><option value="0">Untimed</option><option value="1">Exam Pace · 2m 6s each</option></select></label></div>
 ${button('start:practice', 'Start practice ' + i('ArrowRight'), 'primary')}</details></section>`) +
    missed() +
    (history.length
      ? '<h2 class="spaced">Attempt History</h2>' +
        history
          .map((a) =>
            link(
              'score/' + a.key,
              `<strong>${attemptTitle(a)}</strong><small>${dateText(a.date)}</small><b>${a.right} / ${a.total}</b>${i('ChevronRight')}`,
              'history',
            ),
          )
          .join('')
      : '')
  )
}
function pool() {
  return questions.filter(
    (q) => $('#pool').value === 'all' || String(findLesson(q.lesson).part) === $('#pool').value,
  )
}
function quantities() {
  const n = pool().length
  $('#qty').innerHTML = [5, 10, n]
    .filter((x, j, a) => x <= n && a.indexOf(x) === j)
    .map((x) => '<option>' + x + '</option>')
    .join('')
}
function start(kind) {
  if (get('test'))
    return modal(
      'Practice in Progress',
      '<p>Finish the current set or discard it before beginning another.</p>' +
        link('test', 'Resume practice', 'primary'),
    )
  const isReview = kind === 'review'
  const quick = kind === 'quick' || kind === 'timed'
  const isSet = quick || kind === 'practice'
  const timed = quick ? kind === 'timed' : isSet && $('#timing').value === '1'
  const candidates = quick ? questions : isSet ? pool() : isReview ? due() : findLesson(kind).questions
  const count = quick ? (timed ? 10 : 5) : isSet ? Number($('#qty').value) : candidates.length
  // Scheduled reviews retain the exact missed scenario. New sets vary the facts.
  const qs = isReview ? candidates : selectQuestions(candidates, count, attempts())
  if (!qs.length) return
  const now = Date.now()
  set('test', {
    ids: qs.map((q) => q.id),
    key: crypto.randomUUID(),
    start: now,
    quick,
    order: Object.fromEntries(qs.map(q => [q.id, shuffled(q.answers.map((_,i) => i))])),
    end: timed ? now + qs.length * 126000 : null,
    index: 0,
    answers: {},
    flags: {},
    review: isReview,
    name: isReview ? 'Missed Questions' : isSet ? 'Practice Set' : findLesson(kind).title,
  })
  location.hash = 'test'
}
function options(q, session) {
  const chosen = session.answers[q.id]
  return answerOrder(session, q)
    .map((n, position) =>
      button(
        'answer:' + n,
        `<b>${'ABCD'[position]}</b>${q.answers[n]}`,
        'choice ' + (chosen === n ? 'picked' : ''),
        'aria-pressed="' + (chosen === n) + '"',
      ),
    )
    .join('')
}
function testPage(s) {
  const n = s.index,
    q = question(s.ids[n]),
    review = n === s.ids.length
  return `<div class="between">${link('practice', i('ArrowLeft') + 'Practice', 'textLink')}<strong id="time"></strong></div>
 <div class="panel quiz">${
   review
     ? `<h2>Review Your Answers</h2><p>${Object.keys(s.answers).length} of ${s.ids.length} answered. Unanswered questions count as incorrect.</p>
 ${s.ids.map((id, j) => button('goto:' + j, `<span>${j + 1}. ${question(id).prompt}</span><b>${s.flags[id] ? i('Flag') : ''}${answerLetter(s, question(id))}</b>`, 'miss')).join('')}`
     : `<div class="between">${label('Question ' + (n + 1) + ' of ' + s.ids.length)}${button('flag', i('Flag') + (s.flags[q.id] ? 'Flagged' : 'Flag'), s.flags[q.id] ? 'flagged textLink' : 'textLink')}</div><p class="questionText">${q.prompt}</p><div class="options">${options(q, s)}</div>`
 }
 <div class="between bottom">${button('goto:' + (n - 1), i('ChevronLeft') + 'Previous', 'ghost', n ? '' : 'disabled')}
 ${review ? button('submit', 'Submit answers', 'primary') : button('goto:' + (n + 1), (n + 1 === s.ids.length ? 'Review answers' : 'Next') + i('ArrowRight'), 'primary')}</div></div>`
}
function record(q, answer, review = false) {
  const k = 'review:' + q.id
  set(k, reviewAfter(get(k), q.correct === answer, new Date(), review))
}
function submit(s) {
  if (!s) return
  clearInterval(timer)
  if (!attempts().some((a) => a.key === s.key)) {
    const date = Date.now()
    const elapsed = Math.round((Math.min(date, s.end || date) - s.start) / 1000)
    set('attempts', [{ ...s, date, elapsed, ...grade(s, question) }, ...attempts()])
    for (const id of s.ids) record(question(id), s.answers[id], s.review)
  }
  set('test', null)
  location.hash = 'score/' + s.key
}
function tick() {
  const s = get('test')
  if (!s) {
    clearInterval(timer)
    return
  }
  const seconds = remaining(s)
  if (seconds === 0) {
    submit(s)
    return
  }
  if (route !== 'test') return
  $('#time').textContent =
    seconds == null ? 'Untimed' : Math.floor(seconds / 60) + ':' + pad(seconds % 60) + ' remaining'
}
function score(s) {
  return (
    title(
      'Results · ' + attemptTitle(s),
      s.right + ' of ' + s.total + ' Correct',
      s.percent +
        '% accuracy · ' +
        Math.floor(s.elapsed / 60) +
        'm ' +
        (s.elapsed % 60) +
        's · Practice score only',
    ) +
    link('practice', 'Back to practice ' + i('ArrowRight'), 'primary') +
    s.ids
      .map((id, j) => {
        const q = question(id),
          a = s.answers[id],
          ok = q.correct === a,
          l = findLesson(q.lesson)
        return `<div class="panel score ${ok ? 'correct' : ''}">${label(j + 1 + ' · ' + (ok ? 'Correct' : 'Review'))}<p class="questionText">${q.prompt}</p><p>Your answer: ${q.answers[a] || 'Skipped'}</p>
  ${ok ? '' : '<strong>Correct answer: ' + q.answers[q.correct] + '</strong>'}<p>${q.why}</p>${q.cite ? '<p class="cite">Source: ' + sourceLink(q.cite) + '</p>' : ''}<div class="actions">${link('study/' + q.lesson, l.title + i('ArrowRight'), 'textLink')}${ok ? '' : button('coach:' + id, i('MessagesSquare') + 'Review With Hints', 'ghost')}</div>${citations(l)}</div>`
      })
      .join('')
  )
}
function render(scroll = true, syncing = false) {
  clearInterval(timer)
  if (dialog.open) dialog.close()
  ;[route, param] = location.hash.slice(1).split('/')
  if (scroll) lessonTab = location.hash.endsWith('/hints') ? 'guide' : 'notes'
  const l = findLesson(param)
  const s = get('test')
  let body
  if (route === 'test' && s) body = testPage(s)
  else if (route === 'score' && attempts().some((a) => a.key === param))
    body = score(attempts().find((a) => a.key === param))
  else if (route === 'study' && l) body = study(l, syncing)
  else if (route === 'roadmap') body = roadmap()
  else if (route === 'notebook') body = notebook()
  else if (route === 'glossary')
    body =
      title('Reference', 'Glossary') +
      searchBox('Find a tax term or form') +
      '<div id="definitions">' +
      definitions() +
      '</div>'
  else if (route === 'practice') body = practice()
  else {
    route = 'course'
    home()
  }
  if (body) main.innerHTML = '<div class="wrap page ' + route + '">' + body + '</div>'
  header()
  $('nav a.active')?.setAttribute('aria-current', 'page')
  document.title =
    route === 'course'
      ? 'The Tax Rebel · An Enrolled Agent Blueprint'
      : (route === 'study' ? l.title : route[0].toUpperCase() + route.slice(1)) + ' · The Tax Rebel'
  if ($('#qty')) quantities()
  if (s && (s.end || route === 'test')) {
    timer = setInterval(tick, 500)
    tick()
  }
  paint()
  if (scroll) {
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
    if (route === 'study' && lessonTab === 'guide') {
      $('aside').scrollIntoView({ block: 'nearest' })
      $('.chat').scrollTop = $('.chat').scrollHeight
    }
  }
}
function updatePanel() {
  const pane = $('#partArea')
  pane.innerHTML = partTabs() + '<div class="units">' + units(part) + '</div>'
  paint()
}
function search() {
  if (dialog.open) dialog.close()
  modal(
    'Search the Course',
    searchBox('Search lessons, notes and terms', 'searchFilter') +
      '<div id="results">' +
      results('') +
      '</div>',
    'searchDialog',
  )
  $('#searchFilter').focus()
}
function updateDays() {
  const fields = [...document.querySelectorAll('.days input')]
  if (fields.length) $('#countResult').innerHTML = calcResult(fields.map((x) => x.valueAsNumber))
}
document.addEventListener('input', (e) => {
  if (e.target.closest('.days')) updateDays()
  if (e.target.id === 'filter' || e.target.id === 'searchFilter') {
    if (e.target.closest('dialog')) $('#results').innerHTML = results(e.target.value)
    else $('#definitions').innerHTML = definitions(e.target.value)
    paint()
  }
  if (e.target.id === 'note') {
    const ok = set('note:' + param, e.target.value)
    $('#saved').textContent = ok ? 'Saved on this device' : 'Not saved'
  }
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'pool') quantities()
})
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    search()
  }
})
document.addEventListener('click', (e) => {
  if (e.target.closest('.skip')) {
    e.preventDefault()
    main.focus()
    return
  }
  if (e.target.closest('a') && dialog.open && !e.target.closest('.formView')) dialog.close()
  if (
    e.target.closest('a')?.hash === location.hash &&
    location.hash &&
    e.target.closest('a').getAttribute('href').startsWith('#')
  ) {
    e.preventDefault()
    main.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    return
  }
  const target = e.target.closest('[data-act]')
  if (!target) return
  const [act, val] = target.dataset.act.split(':'),
    n = Number(val),
    l = findLesson(param),
    s = get('test')
  switch (act) {
    case 'form':
      openForms(l.id, modal, (entry) => {
        const key = 'guide:' + l.id
        set(key, withReview(get(key, []), entry))
        if (lessonTab === 'guide') {
          $('aside').innerHTML = tools(l)
          paint()
          $('.chat').scrollTop = $('.chat').scrollHeight
        }
      })
      break
    case 'device':
      modal(
        'Your Study Profile',
        `<p>Progress, notes, study hints and quiz results are saved in this browser on this device. Clearing browser data will remove them.</p><div class="stats"><strong>${lessons.filter(finished).length} lessons complete</strong><strong>${attempts().length} sets submitted</strong></div>${link('notebook', 'Open notebook ' + i('ArrowRight'), 'primary')}`,
      )
      break
    case 'sources':
      modal(
        'Sources & Credits',
        '<p>Based on the 2026–27 study sequence in Richard D. Edward’s <em>Enrolled Agent Exam Study Guide</em>, Parts 1–3 (2026). Lessons link to the relevant IRS guidance and use original practice questions.</p><p>Exam format and timing follow the <a class="textLink" href="https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions" target="_blank" rel="noopener noreferrer">IRS exam FAQ</a>. This is independent study material for tax year 2025. Keep personal taxpayer details out of your notes.</p><p>Design inspired by Pipelines &amp; Patterns. Type by <a href="source-serif-4-LICENSE.txt">Source Serif 4</a> and <a href="dm-sans-LICENSE.txt">DM Sans</a>. Icons by <a href="lucide-LICENSE.txt">Lucide</a>.</p>',
      )
      break
    case 'close':
      dialog.close()
      break
    case 'search':
      search()
      break
    case 'daily':
      set('daily:' + dailyKey(), { id: daily().id, answer: n })
      record(daily(), n)
      home()
      paint()
      break
    case 'part':
      part = n
      opened = 0
      updatePanel()
      break
    case 'unit':
      opened = opened === n ? -1 : n
      updatePanel()
      break
    case 'resetDays':
      document.querySelectorAll('.days input').forEach((field) => (field.value = 120))
      updateDays()
      break
    case 'branch':
      document
        .querySelectorAll('.flow button')
        .forEach((b) => b.setAttribute('aria-pressed', b === target))
      $('#branchResult').textContent = l.graphic.flow[n][1]
      break
    case 'mode':
      shortMode = val === 'quick'
      document
        .querySelectorAll('.readMode button')
        .forEach((b) => b.setAttribute('aria-pressed', b === target))
      $('#lessonBody .takeaway').hidden = !shortMode
      document.querySelectorAll('#lessonBody .fullText').forEach((block) => {
        block.hidden = shortMode
      })
      break
    case 'coach': {
      const q = question(val)
      const attempt = attempts().find((a) => a.key === param)
      const key = 'guide:' + q.lesson,
        log = get(key, [])
      const entry = reviewExchange(findLesson(q.lesson), val, attempt.answers[val])
      const updated = withReview(log, entry)
      if (updated !== log) set(key, updated)
      location.hash = 'study/' + q.lesson + '/hints'
      break
    }
    case 'finish':
      set('done:' + param, !finished(l))
      render(false)
      message(finished(l) ? 'Lesson complete' : 'Marked incomplete')
      break
    case 'mark':
      set('mark:' + param, !marked(l))
      render(false)
      break
    case 'toNotes':
      lessonTab = 'notes'
      $('aside').innerHTML = tools(l)
      paint()
      $('#note').focus()
      $('aside').scrollIntoView({ block: 'center' })
      break
    case 'tab':
      lessonTab = val
      $('aside').innerHTML = tools(l)
      paint()
      break
    case 'guide':
      set('guide:' + param, [...get('guide:' + param, []), exchange(l, n)])
      $('aside').innerHTML = tools(l)
      paint()
      $('.chat').scrollTop = $('.chat').scrollHeight
      break
    case 'clearGuide':
      modal(
        'Clear Saved Study Hints?',
        '<p>This only clears the hints for this lesson. Your notes will stay here.</p><div class="actions">' +
          button('close', 'Keep hints', 'ghost') +
          button('confirmClear', 'Clear hints', 'primary') +
          '</div>',
      )
      break
    case 'confirmClear':
      dialog.close()
      set('guide:' + param, [])
      $('aside').innerHTML = tools(l)
      paint()
      break
    case 'start':
      start(val)
      break
    case 'discard':
      modal(
        'Discard This Practice Set?',
        '<p>Your answers in this unfinished set will be lost.</p><div class="actions">' +
          button('close', 'Keep set', 'ghost') +
          button('confirmDiscard', 'Discard', 'primary') +
          '</div>',
      )
      break
    case 'confirmDiscard':
      set('test', null)
      render()
      break
    case 'answer':
    case 'flag':
    case 'goto':
    case 'submit': {
      if (!s) {
        render()
        return
      }
      if (remaining(s) === 0 || act === 'submit') {
        submit(s)
        return
      }
      const id = s.ids[s.index]
      if (act === 'goto') s.index = n
      if (act === 'answer') s.answers[id] = n
      if (act === 'flag') s.flags[id] = !s.flags[id]
      set('test', s)
      render(act === 'goto')
      if (act === 'answer') $('.picked')?.focus({ preventScroll: true })
      break
    }
  }
})
window.addEventListener('hashchange', () => {
  shortMode = false
  render()
})
window.addEventListener('storage', (e) => {
  if (!e.key?.startsWith('study:v1:the-tax-rebel:guest:')) return
  if (e.key.endsWith(':last') && route !== 'course') return
  if (route === 'study' && !e.key.endsWith(':' + param)) return
  if (route === 'glossary' || (route === 'roadmap' && e.key.includes(':test'))) return
  if (document.activeElement === $('#note')) {
    message('This lesson may have changed in another tab.')
    return
  }
  if (!dialog.open) render(false, true)
})
render()
