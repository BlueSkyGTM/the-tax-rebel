import { lessons, glossary, source, moduleFor } from './course.js'
import { lessonForms } from './forms.js'

// Positions remain the same in saved highlights, Pip and the evidence packet.
const order = {
  '1.1.1': [0, 4, 5, 1, 6, 7, 3, 2, 8],
  '1.1.2': [0, 3, 1, 2, 4, 5, 6],
  '1.1.3': [0, 3, 4, 5, 1, 6, 2],
  '1.1.4': [0, 3, 4, 1, 2, 5],
  '1.1.5': [3, 0, 4, 1, 2, 5],
  '1.1.6': [3, 4, 0, 1, 2, 5, 6],
  '1.1.7': [0, 4, 1, 3, 2, 5, 6],
  '2.1.1': [3, 0, 1, 4, 2, 5, 6, 7],
  '3.1.1': [3, 0, 4, 5, 1, 2, 6, 7, 8],
}
const transitions = {
  '1.2.2': { 1: 'What the dividend statement tells you' },
  '1.2.3': { 3: 'Taking money out early', '3/1': 'How much must come out this year?' },
  '1.2.9': { 2: 'When a divorce agreement controls' },
  '1.4.7': { 1: 'Military pay and moving costs' },
  '1.5.2': { 2: 'When employment or retirement changes' },
  '1.6.1': { 2: 'What belongs in the gross estate?', 8: 'Deductions, tax and payment deadlines' },
  '1.6.2': { 4: 'When a gift skips a generation' },
  '2.2.1': { 3: 'Is this a business or a hobby?' },
  '2.3.2': { 1: 'How much loss can the partner use?' },
  '2.5.2': { 2: 'What happens when the shares are sold?' },
  '2.6.2': { 2: 'How much stock does the owner still control?' },
  '2.7.1': { 2: 'Timing the election and the return' },
  '2.22.2': { 2: 'Comparing a 401(k) with a SIMPLE IRA' },
  '3.2.4': { 2: 'Renewal and changes in practice' },
  '3.3.3': { 2: 'Which records must the preparer keep?' },
  '3.5.1': { 2: 'What can the client safely disclose?' },
  '3.6.2': { 2: 'When a refund is still available' },
  '3.8.1': { 1: 'What evidence can the examiner obtain?' },
  '1.1.1': { 1: 'When income falls below the threshold', 3: 'From the paycheck to the return' },
  '1.1.2': { 1: 'Who kept up the home?' },
  '1.1.3': { 1: 'When the child test fails' },
  '1.1.4': { 1: 'Which year controls the PIN?' },
  '1.1.5': { 1: 'Weighing three years of travel' },
  '1.1.6': { 0: 'Following a loss into the new year' },
  '1.1.7': { 2: 'What itemizing would save' },
  '2.1.1': { 2: 'What changes for the business?' },
  '2.12.2': { 3: 'What remains for bonus depreciation?' },
  '2.12.3': { 3: 'When the vehicle is a heavy SUV' },
  '2.13.2': { 3: 'Which buildings qualify?' },
  '2.14.1': { 3: 'Calculating the interest limit' },
  '2.14.2': { 3: 'How the type of business affects the deduction' },
  '2.14.3': { 3: 'Combining credits on the return' },
  '2.16.1': { 2: 'When a statute settles the question' },
  '2.16.2': { 3: 'Reconciling deposits and returns' },
  '2.17.1': { 3: 'When a processor handles the payment' },
  '2.17.2': { 2: 'How long the records matter' },
  '2.18.1': { 3: 'Where the differences appear on the return' },
  '2.19.1': { 2: 'The estate as a separate taxpayer' },
  '2.19.2': { 3: 'From the trust to the beneficiary' },
  '2.20.2': { 2: 'Why an estate might file anyway' },
  '2.21.1': { 3: 'What an exempt organization still files' },
  '3.1.1': { 1: 'What can this representative do?', 7: 'When someone acts for the taxpayer' },
}
export function readingSections(l) {
  const sections = [...l.steps, ...l.detail]
  const outline = order[l.id] || Array.from({ length: l.outlineSize }, (_, i) => i)
  const sequence = outline.flatMap((idx) => [
    idx,
    ...l.after.flatMap((parent, i) => (parent === idx ? [l.outlineSize + i] : [])),
  ])
  // Keep related cases together in the longer readings. The IRA outline combines
  // early withdrawals and required withdrawals in one saved section.
  const layouts = {
    '1.2.3': [0, 4, 1, 5, 2, [3, 0, 3, 4], 9, 10, [3, 1, 2], 6, 7, 8],
    '1.6.1': [0, 1, 4, 2, 5, 6, 9, 10, 11, 8, 7, 3, 12],
    '1.6.2': [0, 1, 2, 3, 7, 4, 5, 6],
  }
  const headings = l.collection?.headings || transitions[l.id]
  // For short readings choose one genuine outline break near the midpoint.
  // Supplemental source labels never make useful subheads.
  const weights = sequence.map((idx) => sections[idx].slice(1).join(' ').length)
  const middle = weights.reduce((a, b) => a + b, 0) / 2
  let fallback,
    distance = Infinity,
    offset = 0
  for (const [i, idx] of sequence.entries()) {
    if (i && idx < l.outlineSize && Math.abs(middle - offset) < distance) {
      fallback = idx
      distance = Math.abs(middle - offset)
    }
    offset += weights[i]
  }
  // Custom layouts split a few old sections. Place later additions only
  // after the last piece of their parent, leaving existing order intact.
  const layout = layouts[l.id]
  const position = (entry) => (Array.isArray(entry) ? entry[0] : entry)
  const arranged = layout
    ? layout.flatMap((entry, i) => {
        const parent = position(entry)
        if (layout.slice(i + 1).some((other) => position(other) === parent)) return [entry]
        return [
          entry,
          ...sequence.filter(
            (idx) =>
              idx >= l.outlineSize &&
              l.after[idx - l.outlineSize] === parent &&
              !layout.includes(idx),
          ),
        ]
      })
    : sequence
  return arranged.map((entry) => {
    const [idx, ...positions] = Array.isArray(entry) ? entry : [entry]
    const indices = positions.length ? positions : sections[idx].slice(1).map((_, i) => i)
    const heading = headings
      ? headings[positions[0] ? idx + '/' + positions[0] : idx]
      : idx === fallback
        ? sections[idx][0]
        : undefined
    return { idx, indices, heading, copy: indices.map((i) => sections[idx][i + 1]) }
  })
}

const topics = {
  575: 'Pensions and annuity income',
  4681: 'Canceled debts, foreclosures and repossessions',
  504: 'Divorce and separation',
  969: 'Health savings accounts',
  596: 'Earned income credit',
  547: 'Casualties, disasters and thefts',
  926: 'Household employment taxes',
  971: 'Relief from joint liability',
  54: 'U.S. taxpayers living abroad',
  514: 'Foreign tax credit',
  3402: 'Limited liability companies',
  542: 'Corporations',
  538: 'Accounting periods and methods',
  537: 'Installment sales',
  583: 'Starting a business and keeping records',
  598: 'Unrelated business income',
  557: 'Tax-exempt status',
  1: 'Your rights as a taxpayer',
  3598: 'What to expect in an audit',
  3498: 'Examination rights and next steps',
  5: 'Appeals and how to prepare a protest',
  501: 'Filing requirements, dependents and deduction tables',
  519: 'Tax residency and nonresident rules',
  525: 'Taxable and excluded income',
  915: 'Social Security benefits and the taxable amount worksheet',
  550: 'Investment income, basis and sales',
  523: 'Selling a home',
  925: 'Passive activity and at-risk limits',
  541: 'Partnerships, contributions and partner basis',
  936: 'Home mortgage interest',
  526: 'Charitable contributions',
  946: 'Depreciation methods and recovery periods',
  560: 'Retirement plans for small businesses',
  225: 'Farm income, expenses and property',
  334: 'Reporting business income and expenses',
  15: 'Employment taxes and deposits',
  970: 'Education benefits and credits',
  463: 'Travel, meals and business vehicle expenses',
  505: 'Withholding and estimated tax',
  559: 'Returns after a death',
  17: 'Individual income tax',
  535: 'Business expenses',
  551: 'Basis of assets',
  544: 'Sales and exchanges of assets',
  947: 'Practice rights and powers of attorney',
  1660: 'Collection appeal procedures',
  3112: 'Participation in IRS e-file',
  4557: 'Protecting taxpayer data',
  1345: 'Individual e-file requirements',
  594: 'Collection process',
  556: 'Examinations and appeal rights',
  530: 'Tax information for homeowners',
  503: 'Child and dependent care expenses',
  502: 'Medical and dental expenses',
  527: 'Residential rental property',
  587: 'Business use of a home',
  590: 'Individual retirement arrangements',
}
export function readingList(l) {
  const forms = lessonForms(l.id)
  const grouped = { primary: [], lesson: [], forms: [], more: [] }
  const known = new Set()
  function add(group, name, url, detail = '') {
    const base = url.split('#')[0]
    if (known.has(base)) return
    known.add(base)
    const pub = name.match(/Publication (\d+)/)
    const publisher = new URL(url).hostname.replace(/^www\./, '').replace('irs.gov', 'IRS')
    grouped[group].push({
      name,
      url,
      detail: detail || topics[pub?.[1]] || '',
      publisher,
      kind: /\.pdf$/i.test(base) ? 'PDF' : 'Web',
    })
  }
  const explicit = l.refs.filter((k) => !k.startsWith('map/'))
  const recommended = {
    '2.12.1': 'Publication 946',
    '2.12.2': 'Form 4562 Instructions',
    '2.15.1': 'Form 4797 Instructions',
    '2.23.2': 'Schedule J',
    '3.7.3': 'Form 9465',
    '3.10.4': 'Form 8867 Instructions',
  }[l.id]
  const first = l.refs.find((k) => source(k)[0] === recommended) || explicit[0] || l.refs[0]
  const [title, url] = source(first)
  const pinned = l.refs.find(
    (k) =>
      source(k)[0].match(/^Publication \d+$/) &&
      title.startsWith(source(k)[0] + ' ·') &&
      source(k)[1].includes('--2025'),
  )
  const lead = pinned ? source(pinned)[1] : url
  const doc = forms.find((f) => f.url === lead)
  const detail = doc
    ? doc.title + ' · ' + doc.focus.location
    : lead === source('map/' + moduleFor(l).primary)[1]
      ? moduleFor(l).locator
      : ''
  add('primary', title, doc ? lead + '#page=' + doc.focus.page : lead, detail)
  for (const f of forms)
    add('forms', f.name, f.url + '#page=' + f.focus.page, f.title + ' · ' + f.focus.location)
  if (pinned && lead !== url) add('more', title + ' · Web edition', url)
  for (const key of l.refs) {
    if (key === first) continue
    add(key.startsWith('map/') || grouped.lesson.length >= 2 ? 'more' : 'lesson', ...source(key))
  }
  return grouped
}
export function references(l) {
  const groups = readingList(l)
  const list = (rows) =>
    rows
      .map(
        ({ name, url, detail, publisher, kind }) =>
          `<a href="${url}" target="_blank" rel="noopener noreferrer"><strong>${name} ↗</strong><small>${publisher} · ${kind}</small>${detail ? '<span>' + detail + '</span>' : ''}</a>`,
      )
      .join('')
  return `<div class="readingList"><div class="label">Start here · ${l.title}</div>${list(groups.primary)}
 ${groups.forms.length ? '<h3>Find the field</h3>' + list(groups.forms) : ''}
 ${groups.lesson.length ? '<h3>Check related rules</h3>' + list(groups.lesson) : ''}
 ${groups.more.length ? '<details><summary>Other sources for this chapter (' + groups.more.length + ')</summary>' + list(groups.more) + '</details>' : ''}</div>`
}
export function chapterLinks(l, finished) {
  const peers = lessons.filter((p) => p.part === l.part && p.unit === l.unit)
  return `<details class="chapter"><summary>In this chapter · ${peers.indexOf(l) + 1} of ${peers.length}</summary><div>${peers.map((o) => `<a href="#study/${o.id}" ${o === l ? 'aria-current="page"' : ''}><span>${finished(o) ? '✓' : o.number}</span>${o.title}</a>`).join('')}</div></details>`
}
export function annotate(root) {
  const used = new Set()
  const terms = glossary
    .flatMap(({ term }, n) => {
      const parts = term.match(/^(.+) \(([A-Z]{2,})\)$/)
      return (parts ? parts.slice(1) : [term]).filter((t) => t.length >= 3).map((t) => ({ n, t }))
    })
    .sort((a, b) => b.t.length - a.t.length)
  for (const p of root.querySelectorAll('.fullText p')) {
    if (used.size >= 4) break
    const plain = p.textContent
    for (const { n, t } of terms) {
      if (used.has(n)) continue
      const at = (t === t.toUpperCase() ? plain : plain.toLowerCase()).indexOf(
        t === t.toUpperCase() ? t : t.toLowerCase(),
      )
      if (at < 0 || /\w/.test(plain[at - 1] || '') || /\w/.test(plain[at + t.length] || ''))
        continue
      const b = document.createElement('button')
      b.className = 'defined'
      b.dataset.act = 'define:' + n
      b.textContent = plain.slice(at, at + t.length)
      b.setAttribute('aria-haspopup', 'dialog')
      p.replaceChildren(plain.slice(0, at), b, plain.slice(at + t.length))
      used.add(n)
      break
    }
  }
}
