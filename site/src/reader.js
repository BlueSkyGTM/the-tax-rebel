import { lessons, glossary, source, moduleFor } from './course.js'
import { lessonForms } from './forms.js'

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
