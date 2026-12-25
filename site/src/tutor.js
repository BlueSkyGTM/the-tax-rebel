import { source, findLesson, question } from './course.js'
import { visualText } from './visuals.js'
import { activeForm, lessonForms } from './forms.js'

// A future authenticated endpoint can rebuild this context from an ID.
// Never forward a whole learner record, private transcriptions, or notes.
export function tutorContext(id, review, selection) {
  const l = findLesson(id)
  if (!l) throw new Error('Unknown lesson')
  const context = {
    course: 'the-tax-rebel',
    taxYear: 2025,
    lessonId: id,
    title: l.title,
    section: l.section,
    summary: l.recall,
    lead: l.lead,
    steps: [...l.steps, ...l.detail],
    visual: [visualText(l.graphic), ...(l.collection?.studyText || [])].join('\n'),
    example: l.example + '\n\n' + l.reasoning,
    trap: l.trap,
    focus: l.focus,
    sources: l.refs.map(source),
    forms: lessonForms(id).map(({ id, name, title, revision, url, focus }) => ({
      id,
      name,
      title,
      revision,
      url,
      page: focus.page,
      location: focus.location,
    })),
  }
  if (selection) context.activeForm = activeForm(id, selection.id, selection.page)
  if (review) {
    const q = question(review.id)
    if (!q || q.lesson !== id) throw new Error('Question outside this lesson')
    context.review = { prompt: q.prompt, selected: q.answers[review.answer] ?? 'Skipped' }
  }
  return context
}
export function formExchange(id, selection) {
  const form = tutorContext(id, null, selection).activeForm
  if (!form.focus) throw new Error('Outside the guided section')
  return {
    prompt: form.name + ' · ' + form.focus.location + ' — ' + form.focus.prompt,
    reply: form.focus.hint,
    form: { id: form.id, page: form.page },
    at: Date.now(),
  }
}
export const prompts = [
  'What should I look for?',
  'Walk me through an example',
  'What’s the trap?',
  'Ask me a follow-up',
]
export function exchange(l, n) {
  const ctx = tutorContext(l.id)
  return {
    prompt: prompts[n],
    reply: [ctx.summary, ctx.example, ctx.trap, ctx.focus][n],
    at: Date.now(),
  }
}
export function reviewExchange(l, id, answer) {
  const ctx = tutorContext(l.id, { id, answer })
  return {
    prompt: ctx.review.prompt + ' My answer: ' + ctx.review.selected + '.',
    reply: question(id).hint ?? hints[l.id][l.questions.findIndex((q) => q.id === id)],
    at: Date.now(),
    question: id,
  }
}
export function withReview(log, entry) {
  const last = log.at(-1)
  if (last?.prompt !== entry.prompt) return [...log, entry]
  return last.reply === entry.reply ? log : [...log.slice(0, -1), entry]
}
export function historyForTutor(log) {
  return log.slice(-8).flatMap(({ prompt, reply }) => [
    { role: 'user', content: prompt },
    { role: 'assistant', content: reply },
  ])
}

// Prompts use immutable lesson and question identifiers so an old attempt still opens the right hint.
export const hints = {
  '1.1.1': [
    'Which form changes the filing deadline without moving the payment deadline?',
    'Find the single, under-65 row. Does the filing test say “at least” or “more than”?',
    'Add earned and unearned income. Now compare the sum with earned income plus $450 and the minimum threshold.',
  ],
  '1.1.2': [
    'Which expense pays for the home itself, even if nobody goes to school or takes a trip?',
    'Divide the amount paid by total household expenses. Does the test allow equality?',
    'Write down the year of death and the two following years. Which status preserves joint rates during the latter two?',
  ],
  '1.1.3': [
    'Who is the subject in the sentence “provided more than half of their own support”?',
    'Put each amount on a number line. Can an amount exactly at the ceiling meet a strict less-than test?',
    'When two parents compete, compare nights first. What fact would need to be equal for AGI to decide?',
  ],
  '1.1.4': [
    'Separate the yearly identity check from a nine-digit taxpayer identification number. Which one is the IP PIN?',
    'Which calendar year is the return sent to the IRS? Check the annual PIN for that year.',
    'Whose identity belongs in the paid preparer field? Look for the identifier tied to that professional role.',
  ],
  '1.1.5': [
    'Find the middle year in the calculator. If that year has 120 eligible days, how many contribute to the weighted total?',
    'Count all days in the first box, then divide the other two entries by three and six respectively. What sum do you get?',
    'Test the current year separately. Can earlier years make up for failing the minimum current-year count?',
  ],
  '1.1.6': [
    'Begin with the usual $3,000 ceiling. Which filing status generally halves it?',
    'Subtract the loss already deducted from the original loss. How much remains unused?',
    'Was the amount an unused loss or money already paid in? Follow the overpayment row in the guide.',
  ],
  '1.1.7': [
    'Find the base amount in the head of household row before adding anything for age or blindness.',
    'When spouses file separately, can one choose the standard deduction if the other itemizes?',
    'Add the single age adjustment to the base. Keep the enhanced Schedule 1-A amount out of that total.',
  ],
  '2.1.1': [
    'Count the members and check for a corporate election. What is the domestic default with more than one owner?',
    'If there is one owner and no corporate election, who normally reports the activity?',
    'Which election can give an eligible LLC both corporate classification and S status in a single filing?',
  ],
  '3.1.1': [
    'Is the practitioner receiving information or taking action for the client? Look for the power of attorney.',
    'Which authorization permits inspection without advocacy?',
    'Compare the IRS office handling the case before and after the transfer. Can a taxpayer expand a preparer’s permitted scope by signing a form?',
  ],
}
