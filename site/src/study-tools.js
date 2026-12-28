import { parts, findLesson, relatedLessons } from './course.js'
import { caseList } from './cases.js'
import { localDay, schedule, firstLook, examAvailability } from './exams.js'

export function studyPlan(plan, part, finished, row, reviewCount) {
  const chosen = plan?.part || part
  const goal = plan && schedule(plan, finished)
  const current = goal && goal.days >= 0
  return `<section class="panel">
  ${
    current
      ? `<div class="planSummary"><div class="label">Part ${chosen} · ${goal.days} days to go</div>
    <h2>${goal.remaining ? 'Next up · ' + goal.next.length + (goal.next.length === 1 ? ' lesson' : ' lessons') : 'Time for a practice exam'}</h2>
    <p>${goal.remaining ? goal.remaining + ' remaining across about ' + goal.sessions + ' study sessions. Mark each lesson complete as you go.' : 'You’ve finished the lessons for this part.'}</p>
    ${goal.next.map(row).join('')}
    <a href="#practice" class="textLink">${reviewCount ? reviewCount + ' due for review' : 'Open practice'} →</a></div>`
      : plan
        ? '<p>Your target date has passed. Update it to refresh your plan.</p>'
        : ''
  }
  <details ${current ? '' : 'open'}><summary>${plan ? 'Edit study plan' : 'Build a study plan'}</summary>
    <form id="planForm"><div class="practiceOptions">
    <label>Exam part<select id="planPart">${parts.map((p, k) => '<option value="' + (k + 1) + '" ' + (chosen === k + 1 ? 'selected' : '') + '>' + p.name + '</option>').join('')}</select></label>
    <label>Target date<input type="date" min="${localDay()}" required value="${current ? plan.date : ''}" id="planDate"></label>
    <label>Sessions per week<select id="weekly">${[1, 2, 3, 4, 5, 6, 7].map((k) => '<option ' + (k === (plan?.weekly || 3) ? 'selected' : '') + '>' + k + '</option>').join('')}</select></label>
    </div><button type="submit" class="primary">Save plan</button></form></details></section>`
}
export function practiceTools(session, history, part) {
  return `<section class="panel"><h2>Case Practice</h2><p>Work through a client’s facts. Get a hint or compare each step with a worked solution.</p>
    ${[1, 2, 3].map((p) => '<h3>Part ' + p + '</h3>' + caseList.map((c, n) => (c.part !== p ? '' : '<a href="#case/' + (n + 1) + '" class="history"><strong>' + c.title + '</strong><small>' + c.steps + ' steps →</small></a>')).join('')).join('')}</section>
    <section class="panel"><h2>Full Practice Exam</h2>
    <p>100 questions · 3½ hours · two optional 10-minute breaks. Each section locks after review. The timer keeps running if you leave.</p>
    <p>85 questions count toward your practice score. We reveal the 15 unscored items afterward. Sets use the lesson bank, so you may see familiar questions.</p>
    ${
      session
        ? '<a href="#test" class="textLink">Resume your current set →</a>'
        : '<div class="examChoices">' +
          parts
            .map((p, k) => {
              const { blocked, repeats } = examAvailability(k + 1, history)
              const note = blocked
                ? 'Too few questions in ' + blocked + '. Choose a shorter set.'
                : repeats
                  ? repeats + ' of 100 revisit question families you’ve seen.'
                  : '100 unseen question families available.'
              return `<div><button class="ghost" data-act="start:exam${k + 1}" ${blocked ? 'disabled' : ''}>Part ${k + 1} · ${p.name}</button><small>${note}</small></div>`
            })
            .join('') +
          '</div>'
    }</section>
    ${
      history.length
        ? `<section class="panel"><h2>First Attempts</h2><p>First result per question family, including skips and unscored items. Retakes don’t change these counts. Choose a topic to revisit below.</p>
    ${parts
      .map(
        (p, k) =>
          `<details class="refs" ${part === k + 1 ? 'open' : ''}><summary>${p.name}</summary>${firstLook(
            k + 1,
            history,
          )
            .map(
              (d) =>
                `<div class="domain"><strong>${d.name}</strong><span>${d.tried ? d.right + ' of ' + d.tried + ' correct' : 'Untried'} · ${d.size - d.tried} unseen</span>${d.revisit ? '<a href="#study/' + d.revisit + '">Revisit ' + findLesson(d.revisit).title + '</a>' : ''}</div>`,
            )
            .join('')}</details>`,
      )
      .join('')}</section>`
        : ''
    }`
}
export function connections(l) {
  const index = caseList.findIndex((c) => c.lesson === l.id)
  return (
    (index >= 0
      ? '<a class="textLink" href="#case/' + (index + 1) + '">Solve the client case →</a>'
      : '') +
    '<details class="refs"><summary>Related lessons</summary>' +
    relatedLessons(l)
      .map(
        (other) => '<a href="#study/' + other.id + '">' + other.id + ' · ' + other.title + '</a>',
      )
      .join('') +
    '</details>'
  )
}
