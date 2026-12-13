// Use sixths to avoid rounding a fractional day up to 183.
export function daysTest(current, previous, earlier) {
  const values = [current, previous, earlier]
  if (values.some((v, n) => !Number.isInteger(v) || v < 0 || v > [365, 366, 365][n])) return null
  const sixths = 6 * current + 2 * previous + earlier
  return { total: sixths / 6, currentPass: current >= 31, weightedPass: sixths >= 1098 }
}
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const dayRows = [
  ['2025', 'All days', 365],
  ['2024', 'One-third', 366],
  ['2023', 'One-sixth', 365],
]
export function calcResult(values) {
  const result = daysTest(...values)
  if (!result) return '<p>Enter whole days from zero through the number of days in each year.</p>'
  const { total, currentPass, weightedPass } = result
  const score = currentPass && weightedPass ? 'Both day tests met' : 'Day tests incomplete'
  const condition = (ok, text) =>
    '<span class="' + (ok ? 'pass' : 'fail') + '">' + (ok ? 'Met' : 'Below') + ' · ' + text + '</span>'
  return `<div class="dayTotal"><strong>${number.format(total)} weighted days</strong><b>${score}</b></div>
 <div class="dayBar" aria-hidden="true"><span style="width:${Math.min((total / 183) * 100, 100)}%"></span></div>
 <div class="dayTotal">${condition(currentPass, '31 current-year days')}${condition(weightedPass, '183 weighted days')}</div>`
}
function calculator() {
  return `<div class="days">${dayRows.map(([year, label, max], i) => `<label><b>${year}</b> · ${label}<input type="number" min="0" max="${max}" value="120" inputmode="numeric" aria-label="${year} eligible days"></label>`).join('')}</div><output id="countResult" aria-live="polite">${calcResult([120, 120, 120])}</output><button data-act="resetDays" class="textLink">Reset Example</button>`
}
export function visualText(g) {
  return [g.title, ...(g.head || []), ...(g.rows || g.flow || []).flat(), g.caption].join(' ')
}
export function visual(g) {
  let body
  if (g.calculator) body = calculator()
  else if (g.flow)
    body = `<div class="flow">
<div role="group" aria-label="Choose a scenario">${g.flow.map(([label], idx) => `<button type="button" data-act="branch:${idx}" aria-controls="branchResult" aria-pressed="${idx === 0}">${label}</button>`).join('')}</div>
<div id="branchResult" aria-live="polite">${g.flow[0][1]}</div></div>`
  else
    body = `<table class="${g.head.length === 3 ? 'compare' : 'pairs'}" aria-labelledby="graphicTitle"><thead><tr>${g.head.map((v) => '<th scope="col">' + v + '</th>').join('')}</tr></thead><tbody>${g.rows.map(([key, ...cells]) => '<tr><th scope="row">' + key + '</th>' + cells.map((v, idx) => '<td data-caption="' + g.head[idx + 1] + '">' + v + '</td>').join('') + '</tr>').join('')}</tbody></table>`
  return `<figure class="visual"><figcaption id="graphicTitle">${g.title}</figcaption>${body}<p>${g.caption}</p></figure>`
}
