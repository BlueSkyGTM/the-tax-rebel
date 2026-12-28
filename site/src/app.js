import { ruleTable, walkthrough, evidenceLink } from './collection-view.js'
import { highlights } from './highlights.js'
import { readingSections, readingList, references, chapterLinks, annotate } from './reader.js'
import { openPip } from './pip.js'
import { studyPlan, practiceTools, connections } from './study-tools.js'
import { domains, exam, lockSection, continueSection, localDay } from './exams.js'
import { mountCase, caseList } from './cases.js'
import solutions from './solutions.js'
import { alternatives, answerOrder, answerLetter, shuffled, selectQuestions } from './practice.js'
import { visual, visualText, calcResult } from './visuals.js'
import { formPreview, openForms } from './form-view.js'
import { lessonForms } from './forms.js'
import { exchange, reviewExchange, withReview } from './tutor.js'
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
import { parts, lessons, questions, examQuestions, findLesson, question, glossary } from './course.js'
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
let temporary = false
function warn() {
  if (temporary) return
  temporary = true
  $('header').before($('#notice'))
  message(
    'Device storage unavailable. Changes may be lost when you reload or close this tab.',
    true,
  )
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
const items = () => [...questions, ...examQuestions, ...alternatives].filter((q) => get('review:' + q.id))
const due = () => items().filter((q) => get('review:' + q.id).due <= Date.now())
const attempts = () => get('attempts', [])
function daily(today) {
  const day = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000,
  )
  return questions[day % questions.length]
}
let part = 1,
  opened = 0,
  route = '',
  param = '',
  timer
const tabs = [
  ['course', 'Course', 'BookOpen'],
  ['roadmap', 'Roadmap', 'Map'],
  ['practice', 'Practice', 'ClipboardCheck'],
  ['notebook', 'Notebook', 'NotebookPen'],
  ['glossary', 'Glossary', 'LibraryBig'],
]
function header() {
  const current =
    { study: 'course', test: 'practice', score: 'practice', case: 'practice' }[route] || route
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
  const today = new Date(),
    q = daily(today),
    stored = get('daily:' + dailyKey(today)),
    answer = stored?.id === q.id ? stored.answer : null,
    done = answer !== null
  return `<section class="daily" data-day="${dailyKey(today)}" data-question="${q.id}"><div class="between">${label(i('Sun') + ' Question of the Day')}<small>Part ${findLesson(q.lesson).part}</small></div>
  <p class="questionText">${q.prompt}</p>
  ${
    done
      ? `<p tabindex="-1" class="feedback ${q.correct === answer ? 'good' : ''}">${q.correct === answer ? 'Correct!' : 'Answer: ' + q.answers[q.correct] + '.'} ${q.why}</p>${q.cite ? evidenceLink(q.cite) : ''}${link('study/' + q.lesson, 'Review lesson ' + i('ArrowRight'), 'textLink')}`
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
function row(l, fullId = false) {
  const done = finished(l),
    saved = marked(l)
  const status = (done ? ' · Completed' : '') + (saved ? ' · Saved' : '')
  return link(
    'study/' + l.id,
    `${i(done ? 'CircleCheck' : 'Circle')}<span>${fullId === true ? l.id : l.unit + '.' + l.number}</span><strong>${l.title}<span class="srOnly">${status}</span></strong>${saved ? i('Bookmark') : ''}${i('ChevronRight')}`,
    'lessonRow ' + (done ? 'done' : ''),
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
    plan = get('plan'),
    activePart = plan?.date >= localDay() ? plan.part : null,
    resume = last && !finished(last) && (!activePart || activePart === last.part),
    next = resume
      ? last
      : lessons.find((l) => (!activePart || activePart === l.part) && !finished(l))
  const ready = !next
  const test = get('test')
  main.innerHTML = `<section class="hero"><div class="wrap heroInner"><div class="intro">
  ${label('<span class="rule"></span>EA EXAM PREP &nbsp; · &nbsp; 2026–27')}
  <h1>The Tax <span>Rebel</span></h1><p>An Enrolled Agent Blueprint</p>
  <div class="actions">${link(test || ready ? (test ? 'test' : 'practice') : 'study/' + (next || lessons[0]).id, (test ? 'Resume Practice' : ready ? 'Open Practice' : last || count ? 'Continue Studying' : 'Start Studying') + i('ArrowRight'), 'primary')}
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
      'Choose an exam part and a target date, or browse all three parts below.',
    ) +
    studyPlan(get('plan'), part, finished, row, due().length) +
    parts
      .map(
        ({ name }, idx) =>
          `<section class="road p${idx + 1}">${label('Part 0' + (idx + 1))}<h2>${idx === 2 ? 'Representation, Practices and Procedures' : name}</h2><div class="units">${units(idx + 1, true)}</div></section>`,
      )
      .join('')
  )
}
function citations(l) {
  const top = readingList(l).primary[0]
  return `<details class="refs"><summary>Sources · ${top.name}</summary>${references(l)}</details>`
}
function transcript(l) {
  return get('guide:' + l.id, [])
    .map((entry) => {
      const { prompt, reply } = typeof entry === 'number' ? exchange(l, entry) : entry
      return `<div class="bubble">${escape(prompt)}</div><p>${escape(reply)}</p>`
    })
    .join('')
}
let stopHighlights
const clips = (l) => get('highlights:' + l.id, [])
function clipList(l, editable = false) {
  const rows = clips(l)
  return rows.length
    ? '<div class="savedClips"><h3>Highlights</h3>' +
        rows
          .map(
            (c, i) =>
              '<blockquote>' +
              escape(c.text) +
              (editable ? button('unclip:' + i, 'Remove', 'textLink') : '') +
              '</blockquote>',
          )
          .join('') +
        '</div>'
    : ''
}
function bindHighlights(l) {
  stopHighlights?.()
  stopHighlights = highlights($('.reading article'), l, {
    read: () => clips(l),
    save: (rows) => set('highlights:' + l.id, rows),
    ask: (ctx) => showPip(l, ctx),
    notify: message,
  })
}
function showNotes(l) {
  const log = get('guide:' + l.id, [])
  modal(
    'Lesson notes',
    `<small>${l.id} · ${l.title}</small>${notePanel(l)}${clipList(l, true)}
 ${log.length ? '<details class="refs"><summary>Saved hints and replies (' + log.length + ')</summary>' + transcript(l) + button('clearGuide', 'Clear Hints', 'textLink') + '</details>' : ''}`,
    'drawer notesDrawer',
  )
  $('#note').focus()
}
function showPip(l, context = {}) {
  openPip(l, context, {
    modal,
    read: () => get('guide:' + l.id, []),
    save: (entry) => set('guide:' + l.id, withReview(get('guide:' + l.id, []), entry)),
    returnForm: () => showForm(l, context.form, context.solved),
  })
}
function showForm(l, initial, previous) {
  openForms(l.id, modal, (f, solved) => showPip(l, { form: f.id, solved }), initial, previous)
}
// Keep stale edits separate from a newer note in another tab.
const draft = (l) => get('draft:' + l.id)
let noteBase
function notePanel(l) {
  noteBase = note(l)
  const copy = draft(l)
  const recovery =
    copy == null
      ? ''
      : `<div class="recovery">
    <strong tabindex="-1">Draft from a conflicting edit</strong><p class="memo">${escape(copy) || '(empty)'}</p>
    ${button('appendDraft', 'Append to Note', 'textLink')}
    ${button('discardDraft', 'Discard Draft', 'textLink')}</div>`
  return `<div class="pad"><textarea aria-label="Notes for this lesson" aria-describedby="saved" placeholder="What do you want to remember?" id="note">
${escape(noteBase)}</textarea><div class="between"><small id="saved" role="status">${temporary ? 'This tab only' : 'Saved on this device'}</small>${link('notebook', 'Notebook ' + i('ArrowRight'), 'textLink')}</div>${recovery}</div>`
}
function refreshNotes(l) {
  $('.pad').outerHTML = notePanel(l)
  paint()
  $('#note').focus()
}
function lessonBody(l) {
  const text = readingSections(l)
    .map(
      ({ heading, copy, idx, indices }) =>
        `<div class="lessonSection" data-section="${idx}">${heading ? '<h2>' + heading + '</h2>' : ''}${copy.map((s, i) => '<p data-paragraph="' + indices[i] + '">' + s + '</p>').join('')}</div>${walkthrough(l.collection?.examples[idx])}`,
    )
    .join('')
  return (
    `<div class="fullText" ${shortMode ? 'hidden' : ''}>${text}</div>
 <div class="takeaway" ${shortMode ? '' : 'hidden'}><p>${l.recall}</p><p>${l.trap}</p></div>` +
    (l.collection
      ? ruleTable(l)
      : l.graphic.flow
        ? `<figure class="comparison"><figcaption>${l.graphic.title}</figcaption>${visual(l.graphic)}</figure>`
        : visual(l.graphic))
  )
}
let shortMode = false
function study(l, syncing) {
  if (!syncing && get('last') !== l.id) set('last', l.id)
  part = l.part
  opened = l.unit - 1
  const idx = lessons.indexOf(l),
    prev = lessons[idx - 1],
    next = lessons[idx + 1]
  const minutes = Math.max(
    1,
    Math.ceil(
      [
        l.lead,
        ...readingSections(l).flatMap((s) => s.copy),
        ...(l.collection?.studyText || [visualText(l.graphic)]),
        l.example,
        l.reasoning,
      ]
        .join(' ')
        .split(/\s+/).length / 210,
    ),
  )
  return `<div class="readerTools">
   ${link('course', i('ArrowLeft') + '<span>Course</span>', 'readerBack')}
   ${button('mark', i('Bookmark') + `<span>${marked(l) ? 'Saved' : 'Save'}</span>`, 'markLesson', 'aria-label="Save lesson" aria-pressed="' + marked(l) + '"')}
   ${button('resources', i('LibraryBig') + 'Sources')}
   ${button('toNotes', i('PencilLine') + 'Notes' + (draft(l) != null ? ' •' : ''))}
   ${button('pip', i('MessagesSquare') + 'Ask Pip', 'pipToggle')}
 </div>
 <div class="reading"><article>
 <div class="chapterLine">${label('Part ' + l.part + ' · ' + sectionName(l.part) + ' ' + l.unit)}${chapterLinks(l, finished)}</div>
 <h1>${l.title}</h1>
 <div class="readerMeta"><small>Tax year 2025 · ${minutes} min read</small><div class="readMode" aria-label="Reading mode">${button('mode:full', 'Full Lesson', '', 'aria-pressed="' + !shortMode + '"')}${button('mode:quick', 'Quick Review', '', 'aria-pressed="' + shortMode + '"')}</div></div>
 <p class="lead">${l.lead}</p>
 <div id="lessonBody">${lessonBody(l)}</div>
 <section class="example" aria-label="Worked example" data-saved-position="${l.outlineSize - 0.5}" data-section="${l.steps.length + l.detail.length}"><strong>Worked example</strong><p>${l.example}</p><p class="reasoning" ${shortMode ? 'hidden' : ''}>${l.reasoning}</p></section>
 ${formPreview(l.id)}
 <section class="quick" aria-label="Check yourself"><p class="prompt">${l.focus}</p><details class="solution"><summary>Check my reasoning</summary><p>${solutions[l.id]}</p></details>
 <div class="between">${button('start:' + l.id, 'Start Quiz · ' + l.questions.length + ' Questions ' + i('ArrowRight'), 'primary')}${button('finish', i(finished(l) ? 'CircleCheck' : 'Circle') + (finished(l) ? 'Completed' : 'Mark Complete'), 'textLink')}</div></section>
 ${connections(l)}
 <div class="between endLesson">${prev && prev.part === part ? link('study/' + prev.id, i('ChevronLeft') + 'Previous lesson', 'textLink') : link('roadmap', 'Roadmap', 'textLink')}${next && next.part === part ? link('study/' + next.id, 'Next lesson ' + i('ChevronRight'), 'textLink') : link('practice', 'Practice ' + i('ArrowRight'), 'textLink')}</div>
 </article></div>`
}
function notebook() {
  const saved = lessons.filter(
    (l) =>
      marked(l) ||
      clips(l).length ||
      note(l).trim() ||
      draft(l) != null ||
      get('guide:' + l.id, []).length,
  )
  return (
    title(
      'Personal Study',
      'Notebook',
      'Your saved lessons, notes, highlights and Pip replies on this device.',
    ) +
    (saved.length
      ? saved
          .map(
            (l) =>
              `<section class="panel">${label('Part ' + l.part + ' · Lesson ' + l.unit + '.' + l.number)}<h2>${link('study/' + l.id, l.title)}</h2>${clipList(l)}${draft(l) != null ? '<p>Open this lesson to review a conflicting draft.</p>' : ''}${note(l) ? '<p class="memo">' + escape(note(l)) + '</p>' : ''}${get('guide:' + l.id, []).length ? '<details class="refs"><summary>' + plural(get('guide:' + l.id).length, 'Saved Study Hint') + '</summary>' + transcript(l) + '</details>' : ''}${link('study/' + l.id, 'Open lesson ' + i('ArrowRight'), 'textLink')}</section>`,
          )
          .join('')
      : `<div class="panel"><h2>Your First Note Starts in a Lesson</h2><p>Open Notes in a lesson, highlight a passage or save the lesson. Both will bring the lesson here.</p>${link('study/' + (get('last') || lessons[0].id), 'Open lesson ' + i('ArrowRight'), 'primary')}</div>`) +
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
          l.id,
          l.title,
          l.lead,
          l.steps.flat().join(' '),
          l.recall,
          l.detail.flat().join(' '),
          visualText(l.graphic),
          ...(l.collection?.studyText || []),
          ...lessonForms(l.id).map((f) => [f.name, f.title, f.focus.location].join(' ')),
          l.example,
          l.reasoning,
          l.trap,
          l.focus,
          note(l),
          draft(l),
          ...clips(l).map((c) => c.text),
        ].join(' '),
        q,
      ),
    )
    .map((l) => row(l, true))
    .join('')
  return (
    rows +
    (q && (!rows || glossary.some((g) => matches(g.term + ' ' + g.definition, q)))
      ? definitions(q)
      : '')
  )
}
function missed() {
  const list = items().sort((a, b) => get('review:' + a.id).due - get('review:' + b.id).due)
  return list.length
    ? `<div class="panel"><div class="between"><h2>Missed Questions</h2>${due().length ? button('start:review', 'Review Due (' + due().length + ')', 'primary') : ''}</div><p>Review after 1, 3, 7 and 14 days. A miss restarts the sequence.</p>${list.map((q) => '<div class="miss">' + link('study/' + q.lesson, q.prompt) + '<small>' + (get('review:' + q.id).due <= Date.now() ? 'Due now' : dateText(get('review:' + q.id).due)) + '</small></div>').join('')}</div>`
    : ''
}
function attemptTitle(attempt) {
  if (attempt.mock) return 'Part ' + attempt.mock + ' Practice Exam'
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
      'Start with a short set, work through a client case or sit a full timed exam.',
    ) +
    (session
      ? `<section class="panel"><h2>Practice in Progress</h2><div class="actions">${link('test', 'Resume Set ' + i('ArrowRight'), 'primary')}${button('discard', 'Discard Set', 'ghost')}</div></section>`
      : `<section class="panel"><h2>Mixed Practice</h2>
 <div class="actions">${button('start:quick', 'Quick Quiz · 5 Questions ' + i('ArrowRight'), 'primary')}${button('start:timed', 'Timed Practice · 21 Minutes', 'ghost')}</div>
 <details class="refs"><summary>Customize a Practice Set</summary><div class="practiceOptions">
 <label>Question Pool<select id="pool"><option value="all">All Parts</option>${parts.map((p, n) => '<option value="' + (n + 1) + '">' + p.name + '</option>').join('')}</select></label>
 <label>Questions<select id="qty"></select></label><label>Timing<select id="timing"><option value="0">Untimed</option><option value="1">Exam Pace · 2m 6s each</option></select></label></div>
 ${button('start:practice', 'Start Practice ' + i('ArrowRight'), 'primary')}</details></section>`) +
    practiceTools(session, history, get('plan')?.part || part) +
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
        link('test', 'Resume Practice', 'primary'),
    )
  const mock = /^exam[123]$/.test(kind) ? Number(kind.at(-1)) : null
  const paper = mock ? exam(mock, attempts()) : null
  if (paper?.blocked)
    return modal(
      'Full exam unavailable',
      '<p>There are too few questions in ' + paper.blocked + '. Choose a shorter practice set.</p>',
    )
  const isReview = kind === 'review'
  const quick = kind === 'quick' || kind === 'timed'
  const isSet = quick || kind === 'practice'
  const timed = mock ? true : quick ? kind === 'timed' : isSet && $('#timing').value === '1'
  const candidates = mock
    ? paper.items
    : quick
      ? questions
      : isSet
        ? pool()
        : isReview
          ? due()
          : findLesson(kind).questions
  const count = quick ? (timed ? 10 : 5) : isSet ? Number($('#qty').value) : candidates.length
  // Scheduled reviews retain the exact missed scenario. New sets vary the facts.
  const qs = mock || isReview ? candidates : selectQuestions(candidates, count, attempts())
  if (!qs.length) return
  const now = Date.now()
  set('test', {
    mock,
    unscored: paper?.unscored,
    ids: qs.map((q) => q.id),
    key: crypto.randomUUID(),
    start: now,
    quick,
    order: Object.fromEntries(qs.map((q) => [q.id, shuffled(q.answers.map((_, i) => i))])),
    end: timed ? now + qs.length * 126000 : null,
    index: 0,
    answers: {},
    flags: {},
    review: isReview,
    name: mock
      ? 'Practice Exam'
      : isReview
        ? 'Missed Questions'
        : isSet
          ? 'Practice Set'
          : findLesson(kind).title,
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
    floor = s.floor || 0,
    limit = s.mock ? (floor === 0 ? 34 : floor === 34 ? 67 : 100) : s.ids.length,
    review = s.reviewing || n === s.ids.length,
    group = s.ids.slice(floor, limit)
  if (s.breakUntil)
    return `<section class="panel"><h2>Section complete</h2><p>The exam clock restarts automatically after your break. You can also continue now.</p><strong id="time"></strong><div class="actions">${button('resumeExam', 'Begin Next Section', 'primary')}</div></section>`
  return `<div class="between">${link('practice', i('ArrowLeft') + 'Practice', 'textLink')}<strong id="time"></strong></div>
 <div class="panel quiz">${
   review
     ? `<h2>Review Your Answers</h2><p>${group.filter((id) => s.answers[id] != null).length} of ${group.length} answered. Skipped scored questions count as incorrect. ${s.mock ? 'You cannot return to this section after submitting it.' : ''}</p>
 ${group.map((id, j) => button('goto:' + (floor + j), `<span>${floor + j + 1}. ${question(id).prompt}</span><b>${s.flags[id] ? i('Flag') : ''}${answerLetter(s, question(id))}</b>`, 'miss')).join('')}`
     : `<div class="between">${label('Question ' + (n + 1) + ' of ' + s.ids.length)}${button('flag', i('Flag') + (s.flags[q.id] ? 'Flagged' : 'Flag'), s.flags[q.id] ? 'flagged textLink' : 'textLink')}</div><p class="questionText">${q.prompt}</p><div class="options">${options(q, s)}</div>`
 }
 <div class="between bottom">${button('goto:' + (n - 1), i('ChevronLeft') + 'Previous', 'ghost', n > floor ? '' : 'disabled')}
 ${review ? (limit < s.ids.length ? button('lock', 'Submit Section and Start Break', 'primary') : button('submit', 'Submit Answers', 'primary')) : button('goto:' + (n + 1), (n + 1 === limit ? 'Review Answers' : 'Next') + i('ArrowRight'), 'primary')}</div></div>`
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
    const elapsed = Math.round((Math.min(date, s.end || date) - s.start - (s.paused || 0)) / 1000)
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
  if (s.breakUntil) {
    const left = Math.ceil((s.breakUntil - Date.now()) / 1000)
    if (left <= 0) {
      const resumed = continueSection(s)
      set('test', resumed)
      if (remaining(resumed) === 0) submit(resumed)
      else if (route === 'test') render(false)
      return
    }
    if (route === 'test')
      $('#time').textContent = Math.floor(left / 60) + ':' + pad(left % 60) + ' break remaining'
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
function resultTools(s) {
  const misses = s.ids.filter((id) => question(id).correct !== s.answers[id]).length
  const flags = s.ids.filter((id) => s.flags?.[id]).length
  const choices = [
    ['all', 'All answers', s.ids.length],
    ['miss', 'Missed or skipped', misses],
    ['flag', 'Flagged', flags],
    ['extra', 'Unscored', s.unscored?.length],
  ]
  const breakdown = s.mock
    ? `<section class="panel"><h2>Scored questions by topic</h2>
    ${domains(s.mock)
      .map((d) => {
        const ids = s.ids.filter(
          (id) => !s.unscored.includes(id) && d.pool.includes(question(id.split('~')[0])),
        )
        const missed = ids.filter((id) => question(id).correct !== s.answers[id])
        const lesson = missed.length ? findLesson(question(missed[0]).lesson) : null
        return `<div class="domain"><strong>${d.name}</strong><span>${ids.length - missed.length} of ${ids.length}</span>${lesson ? link('study/' + lesson.id, 'Review ' + lesson.title) : ''}</div>`
      })
      .join('')}
    <p>The 15 unscored questions appear below. This is a raw practice result and does not predict an official scaled score.</p></section>`
    : ''
  return (
    breakdown +
    `<div class="practiceOptions"><label>Review answers<select id="resultFilter">${choices
      .filter(([, , count]) => count)
      .map(
        ([value, name, count]) =>
          '<option value="' + value + '">' + name + ' (' + count + ')</option>',
      )
      .join('')}</select></label></div>`
  )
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
    resultTools(s) +
    s.ids
      .map((id, j) => {
        const q = question(id),
          a = s.answers[id],
          ok = q.correct === a,
          l = findLesson(q.lesson)
        return `<div data-result="${ok ? 'right' : 'miss'} ${s.flags?.[id] ? 'flag' : ''} ${s.unscored?.includes(id) ? 'extra' : ''}" class="panel score ${ok ? 'correct' : ''}">${label(j + 1 + (s.flags?.[id] ? ' · Flagged' : '') + (s.unscored?.includes(id) ? ' · Unscored' : '') + ' · ' + (ok ? 'Correct' : 'Review'))}<p class="questionText">${q.prompt}</p><p>Your answer: ${q.answers[a] || 'Skipped'}</p>
  ${ok ? '' : '<strong>Correct answer: ' + q.answers[q.correct] + '</strong>'}<p>${q.why}</p><div class="actions">${q.cite ? evidenceLink(q.cite) : ''}${link('study/' + q.lesson, l.title + i('ArrowRight'), 'textLink')}${ok ? '' : button('coach:' + id, i('MessagesSquare') + 'Review with Pip', 'ghost')}</div>${citations(l)}</div>`
      })
      .join('')
  )
}
// Disallow actions from stale controls when a second tab changed the set.
let displayedTest,
  refreshAfterDialog = false
dialog.addEventListener('close', () => {
  if (refreshAfterDialog && !dialog.open) render(false, true)
})
function render(scroll = true, syncing = false) {
  refreshAfterDialog = false
  clearInterval(timer)
  if (dialog.open) dialog.close()
  ;[route, param] = location.hash.slice(1).split('/')
  const l = findLesson(param)
  const s = get('test')
  displayedTest = JSON.stringify(s)
  let body
  if (route === 'test' && s) body = testPage(s)
  else if (route === 'score' && attempts().some((a) => a.key === param))
    body = score(attempts().find((a) => a.key === param))
  else if (route === 'study' && l) body = study(l, syncing)
  else if (route === 'case' && /^\d+$/.test(param) && param >= 1 && param <= caseList.length)
    body = link('practice', i('ArrowLeft') + 'Practice', 'textLink') + '<div id="caseWork"></div>'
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
  if ($('#caseWork')) mountCase($('#caseWork'), Number(param) - 1, { get, set, modal, temporary })
  stopHighlights?.()
  stopHighlights = null
  if (route === 'study') {
    annotate($('#lessonBody'))
    bindHighlights(l)
  }
  if ($('#qty')) quantities()
  if (s && (s.end || route === 'test')) {
    timer = setInterval(tick, 500)
    tick()
  }
  paint()
  if (scroll) {
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
    if (route === 'study' && location.hash.endsWith('/hints')) {
      const last = get('guide:' + l.id, []).at(-1)
      showPip(l, { question: last?.question })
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
    const l = findLesson(param)
    if (note(l) !== noteBase) {
      const copy = draft(l)
      set('draft:' + param, copy ? copy + '\n\n' + e.target.value : e.target.value)
      refreshNotes(l)
      $('#saved').textContent = 'Another tab changed this note. Your draft is below.'
      $('.recovery strong').focus()
      return
    }
    noteBase = e.target.value
    const ok = set('note:' + param, noteBase)
    $('#saved').textContent = ok ? 'Saved on this device' : 'This tab only'
  }
})
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'planForm') return
  e.preventDefault()
  part = Number($('#planPart').value)
  opened = 0
  set('plan', { part, date: $('#planDate').value, weekly: Number($('#weekly').value) })
  render()
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'pool') quantities()
  if (e.target.id === 'resultFilter') {
    const filter = e.target.value
    for (const card of document.querySelectorAll('[data-result]'))
      card.hidden = filter !== 'all' && !card.dataset.result.split(' ').includes(filter)
  }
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
  if ((route === 'test' || act === 'confirmDiscard') && displayedTest !== JSON.stringify(s)) {
    render(false, true)
    message('Practice changed in another tab. Check the current question before continuing.')
    return
  }
  const refocus = () => document.querySelector('[data-act="' + target.dataset.act + '"]')?.focus()
  switch (act) {
    case 'unclip':
      set(
        'highlights:' + param,
        clips(l).filter((_, i) => i !== n),
      )
      $('.savedClips').outerHTML = clipList(l, true)
      $('.savedClips button, #note')?.focus()
      bindHighlights(l)
      break
    case 'form':
      showForm(l)
      break
    case 'resources':
      modal('Lesson sources', references(l), 'drawer sourcesDrawer')
      break
    case 'define': {
      const g = glossary[n]
      modal(
        g.term,
        '<p>' +
          g.definition +
          '</p>' +
          (l.id === g.lesson
            ? ''
            : link('study/' + g.lesson, 'Read ' + findLesson(g.lesson).title, 'textLink')),
      )
      break
    }
    case 'pip': {
      const section = [...document.querySelectorAll('.lessonSection')]
        .filter(
          (el) =>
            el.getBoundingClientRect().top <= innerHeight * 0.45 &&
            el.getBoundingClientRect().bottom > 80,
        )
        .at(-1)
      showPip(l, section ? { section: Number(section.dataset.section) } : {})
      break
    }
    case 'device':
      modal(
        'Your Study Profile',
        `<p>${temporary ? 'Device storage unavailable. Changes may be lost when you reload or close this tab.' : 'Progress, notes, study hints and quiz results are saved in this browser on this device. Clearing browser data will remove them.'}</p><div class="stats"><strong>${lessons.filter(finished).length} lessons complete</strong><strong>${attempts().length} sets submitted</strong></div>${link('notebook', 'Open notebook ' + i('ArrowRight'), 'primary')}`,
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
    case 'daily': {
      const today = new Date(),
        day = dailyKey(today),
        q = daily(today)
      const shown = target.closest('.daily').dataset
      if (shown.day !== day || shown.question !== q.id) {
        message('The daily question changed. Please answer the new question.')
      } else if (get('daily:' + day)?.id !== q.id) {
        set('daily:' + day, { id: q.id, answer: n })
        record(q, n)
      }
      home()
      paint()
      $('.daily .feedback, .daily .choice')?.focus()
      break
    }
    case 'part':
      part = n
      opened = 0
      updatePanel()
      refocus()
      break
    case 'unit':
      opened = opened === n ? -1 : n
      updatePanel()
      refocus()
      break
    case 'resetDays':
      document.querySelectorAll('.days input').forEach((field) => (field.value = 120))
      updateDays()
      break
    case 'mode':
      shortMode = val === 'quick'
      document
        .querySelectorAll('.readMode button')
        .forEach((b) => b.setAttribute('aria-pressed', b === target))
      $('#lessonBody .takeaway').hidden = !shortMode
      $('.reasoning').hidden = shortMode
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
      refocus()
      message(finished(l) ? 'Lesson complete' : 'Marked incomplete')
      break
    case 'mark':
      set('mark:' + param, !marked(l))
      render(false)
      refocus()
      break
    case 'discardDraft':
      modal(
        'Discard this draft?',
        '<p>The saved note will stay unchanged.</p><div class="actions">' +
          button('toNotes', 'Keep Draft', 'ghost') +
          button('confirmDiscardDraft', 'Discard Draft', 'primary') +
          '</div>',
      )
      break
    case 'confirmDiscardDraft':
    case 'appendDraft': {
      if (dialog.open) dialog.close()
      const copy = draft(l)
      if (act === 'appendDraft' && copy) {
        if (!set('note:' + param, [note(l), copy].filter(Boolean).join('\n\n')) && storage) {
          showNotes(l)
          $('#saved').textContent = 'This tab only. Draft retained.'
          break
        }
      }
      set('draft:' + param, null)
      showNotes(l)
      break
    }
    case 'toNotes':
      showNotes(l)
      break
    case 'clearGuide':
      modal(
        'Clear Saved Study Hints?',
        '<p>This only clears the hints for this lesson. Your notes will stay here.</p><div class="actions">' +
          button('toNotes', 'Keep Hints', 'ghost') +
          button('confirmClear', 'Clear Hints', 'primary') +
          '</div>',
      )
      break
    case 'confirmClear':
      set('guide:' + param, [])
      showNotes(l)
      break
    case 'start':
      start(val)
      break
    case 'discard':
      modal(
        'Discard This Practice Set?',
        '<p>Your answers in this unfinished set will be lost.</p><div class="actions">' +
          button('close', 'Keep Set', 'ghost') +
          button('confirmDiscard', 'Discard', 'primary') +
          '</div>',
      )
      break
    case 'confirmDiscard':
      set('test', null)
      render()
      break
    case 'lock':
    case 'resumeExam':
    case 'answer':
    case 'flag':
    case 'goto':
    case 'submit': {
      if (!s) {
        render()
        return
      }
      if (s.breakUntil) {
        if (act === 'resumeExam') {
          set('test', continueSection(s))
          render()
        }
        return
      }
      if (act === 'lock' && remaining(s) > 0) {
        set('test', lockSection(s))
        render()
        return
      }
      if (remaining(s) === 0 || act === 'submit') {
        submit(s)
        return
      }
      const id = s.ids[s.index]
      if (act === 'goto') {
        const limit = s.mock ? (!s.floor ? 34 : s.floor === 34 ? 67 : 100) : s.ids.length
        if (n < (s.floor || 0) || n > limit) return
        s.index = n
        s.reviewing = n === limit
      }
      if (act === 'answer') s.answers[id] = n
      if (act === 'flag') s.flags[id] = !s.flags[id]
      set('test', s)
      render(act === 'goto')
      if (act === 'answer' || act === 'flag') refocus()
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
  if (dialog.open && document.activeElement === $('#note')) {
    if (e.key.endsWith(':note:' + param) && note(findLesson(param)) !== noteBase)
      $('#saved').textContent =
        'Another tab changed this note. New edits will be kept as a separate draft.'
    return
  }
  if (dialog.open) refreshAfterDialog = true
  else render(false, true)
})
render()
