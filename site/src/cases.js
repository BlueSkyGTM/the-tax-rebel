const cases = [
  {
    tab: '1 · Individuals',
    unit: '1.2.4 · Social Security',
    title: 'How much of June’s benefit goes on the return?',
    facts:
      'June is single. Her SSA-1099 shows $20,000 in box 5. She also has $24,000 of taxable pension income and $4,000 of tax-exempt municipal bond interest. Assume no other income, repayments, exclusions or adjustments.',
    source: 'Publication 915 · Worksheet 1, page 16',
    url: 'https://www.irs.gov/pub/irs-prior/p915--2025.pdf#page=16',
    steps: [
      [
        'Find the starting amount',
        'What goes on line 8 of Worksheet 1?',
        'Use half of box 5. Check where line 4 gets its number.',
        38000,
        'Half of $20,000 is $10,000. Add the $24,000 pension and $4,000 of exempt interest. June still reports $20,000 on Form 1040 line 6a. The half-benefit rule belongs to the worksheet.',
        {
          34000:
            'You left out the municipal interest. Line 4 brings it in from Form 1040 line 2a even though the interest stays tax-exempt.',
          48000: 'You included all the benefits. Line 2 uses half of box 5.',
        },
      ],
      [
        'Separate the two bands',
        'How much of the benefits is taxable on Form 1040 line 6b?',
        'For June, the first $25,000 of line 8 produces no taxable benefits. Use half of the next $9,000, then 85% of the excess above $34,000. Compare the sum with 85% of her benefits.',
        7900,
        'The first band contributes $4,500. Only $4,000 reaches the upper band, adding $3,400. The $7,900 total is below the $17,000 ceiling. This is income included on the return, not the amount of tax owed.',
        {
          17000:
            'You found the ceiling. Now calculate the two bands to see whether June reaches it.',
          3400: 'That is the upper band alone. Include the amount from the first band.',
          4500: 'That covers the first band. June is $4,000 above the next threshold.',
          11050: 'Only the portion above $34,000 enters the 85% band.',
        },
      ],
      [
        'Change one fact',
        'Suppose June had no municipal interest. What would go on line 6b now?',
        'Recalculate line 8 first. At exactly $34,000 nothing enters the upper band.',
        4500,
        'Line 8 falls to $34,000. Half of the $9,000 above the first threshold gives $4,500. Removing $4,000 of exempt interest reduced taxable benefits by $3,400.',
        {
          3900: 'The interest affects a worksheet input. Subtract it before computing the bands.',
          7900: 'The interest was exempt, but it still changed line 8.',
        },
      ],
      [
        'Choose the correct path',
        'A different client files separately from a spouse. Box 5 is $20,000 and taxable pension income is $6,000. There are no other amounts. They lived apart all year. What goes on line 6b?',
        'Worksheet 1 assigns the ordinary $25,000 base to this separate filer. Check the instruction above line 1, too.',
        0,
        'Line 8 is $16,000, below $25,000. Check Form 1040 line 6d because they lived apart all year.',
        {
          13600:
            'Check whether the spouses shared a home at any time. This client qualifies for the ordinary base.',
        },
      ],
      [
        'Test the exception',
        'Same income, same filing status. The spouses lived together for January. What goes on line 6b?',
        'Read the note after line 9. Skip the usual bands and compare 85% of line 8 with 85% of the benefits.',
        13600,
        'Line 17 is 85% of $16,000, or $13,600. Line 18 is $17,000. Use the smaller amount and leave line 6d unchecked. One month together changed the worksheet path.',
        {
          0: 'The year apart condition no longer holds. Follow the separate-filer note after line 9.',
          17000: 'That is line 18. Compare it with line 17.',
          18100: 'Do not add the $4,500 first band here. The worksheet skips it.',
        },
      ],
    ],
  },
  {
    tab: '2 · Businesses',
    unit: '2.14.2 · Qualified business income',
    title: 'How much of the wage limit applies?',
    facts:
      'A single owner runs one qualifying manufacturing business. Taxable income before the QBI deduction is $222,300. QBI is $100,000. Eligible W-2 wages are $24,000 and qualified property basis is zero. Assume no net capital gain, qualified dividends, losses, other components or cooperative adjustments.',
    source: 'Form 8995-A · Parts II–IV',
    url: 'https://www.irs.gov/pub/irs-prior/f8995a--2025.pdf',
    steps: [
      [
        'Find the full limit',
        'What wage and property limit goes on line 10?',
        'Compare half the wages with one quarter of the wages plus 2.5% of qualified property basis.',
        12000,
        'Half of $24,000 is $12,000. The other calculation gives $6,000 plus zero. Line 10 uses the larger result. The tentative deduction on line 3 is $20,000.',
        {
          6000: 'That is one of the two alternatives. Line 10 takes the larger.',
          20000: 'You computed 20% of QBI. Keep this on line 3 for the next step.',
        },
      ],
      [
        'Find the amount exposed to reduction',
        'How many dollars would the full wage limit remove from the tentative deduction?',
        'Subtract the wage limit from 20% of QBI. Use lines 17 through 19.',
        8000,
        'The difference between $20,000 and $12,000 is $8,000. Only this difference phases in.',
        {
          12000: 'That is the amount left under the full limit. What is the difference?',
          4000: 'Save the phase-in for the next step. Find the full difference first.',
        },
      ],
      [
        'Apply the phase-in',
        'At $222,300 taxable income before the deduction, how much may the owner deduct?',
        'For a single filer in 2025 the range starts at $197,300 and spans $50,000. Multiply the share of the range used by the $8,000 difference. Subtract that reduction from $20,000.',
        16000,
        'The owner is $25,000 into a $50,000 range. Half of the $8,000 difference is $4,000. Line 26 leaves $16,000. The $44,460 return-level ceiling does not reduce it.',
        {
          4000: 'That is the reduction. Subtract it from the tentative deduction.',
          12000: 'You applied the entire wage limit. Check how far the owner is into the range.',
          10000: 'You halved the whole tentative deduction. Only the difference phases in.',
          20000: 'The wage limit already applies in part.',
        },
      ],
      [
        'Change only taxable income',
        'The owner’s taxable income before the deduction rises to $260,000. All business figures stay fixed. What is the deduction now?',
        'The range ends at $247,300. This is a manufacturing business, not a specified service trade.',
        12000,
        'The entire $8,000 reduction now applies. The wage limit leaves $12,000 and the $52,000 income ceiling is higher. The same business figures produced a different result because the owner moved beyond the range.',
        {
          0: 'The business is still eligible. Apply the wage limit.',
          16000: 'The phase-in is complete. Revisit the full wage limit.',
        },
      ],
    ],
  },
  {
    tab: '3 · Representation',
    unit: '3.10.2 · Electronic filing',
    title: 'Can the office transmit this return?',
    facts:
      'The office will use Form 8879 for a client’s 2025 individual return. The electronic return originator (ERO) has a signed engagement letter. The client approved the completed figures by phone. The office is waiting for the signed Form 8879.',
    source: 'Form 8879 · Taxpayer Responsibilities and Important Notes for EROs, page 2',
    url: 'https://www.irs.gov/pub/irs-prior/f8879--2021.pdf#page=2',
    steps: [
      [
        'Make the release decision',
        'What should the ERO do next?',
        'Which document authorizes the signature for this filing method?',
        'Wait for the signed 8879',
        'The engagement letter covers the service. This filing method requires the signed authorization in hand before transmission.',
        {
          'Transmit on oral approval':
            'Verbal agreement about the figures does not supply the signed authorization.',
          'Use the engagement letter':
            'The contract for services and the filing authorization serve different purposes.',
        },
        ['Transmit on oral approval', 'Wait for the signed 8879', 'Use the engagement letter'],
      ],
      [
        'Handle the document',
        'The signed form arrives and matches the final return. Where should the office put it in the ordinary course?',
        'Read Important Notes for EROs. Separate what the IRS receives from what the office keeps.',
        'Retain it in the file',
        'The ERO keeps the completed form. Send it to the IRS only if requested. Electronic retention is permitted under the applicable recordkeeping rules.',
        {
          'Mail it after acceptance': 'A completed authorization does not routinely go to the IRS.',
          'Destroy it on acceptance': 'Acceptance does not end the retention duty.',
        },
        ['Mail it after acceptance', 'Destroy it on acceptance', 'Retain it in the file'],
      ],
      [
        'Find the first retention date',
        'The client signs on March 7, 2026. The IRS receives the return on March 9. Its due date is April 15, 2026. What is the three-year retention anniversary?',
        'Start with the later of the due date and IRS receipt. Then add three years.',
        'April 15, 2029',
        'The due date comes later than receipt. Three years from April 15, 2026 brings you to April 15, 2029.',
        {
          'March 7, 2029': 'The signature date is not one of the two dates to compare.',
          'March 9, 2029': 'IRS receipt was earlier than the stated due date.',
        },
        ['April 15, 2029', 'March 7, 2029', 'March 9, 2029'],
      ],
      [
        'Change the IRS receipt date',
        'Suppose instead that the IRS receives the return on May 8, 2026. Keep the April 15 due date. Which anniversary applies?',
        'Compare the dates again. The later event has changed.',
        'May 8, 2029',
        'The IRS now receives the return after the due date. The later date controls, so the three years run from May 8, 2026.',
        {
          'April 15, 2029':
            'The due date was later in the previous case. In this case receipt is later.',
          'March 7, 2029': 'The signature does not start this clock.',
        },
        ['April 15, 2029', 'May 8, 2029', 'March 7, 2029'],
      ],
    ],
  },
]
export const caseList = cases.map((c) => ({
  lesson: c.unit.split(' ')[0],
  title: c.title,
  steps: c.steps.length,
}))
export function mountCase(container, index, { get, set, modal, temporary }) {
  container.innerHTML =
    '<div class="caseTabs" aria-label="Choose a case"></div><article id="work"></article><div class="between"><small id="storage">Practice only · Progress saved in this browser</small><button class="textLink" id="reset">Restart this case</button></div>'
  const $ = (s) => container.querySelector(s),
    key = 'cases',
    blank = () => ({ at: 0, results: [], help: false, miss: false })
  let state = { id: 0, progress: cases.map(blank) }
  const s = get(key)
  if (
    s &&
    cases[s.id] &&
    s.progress.length === 3 &&
    s.progress.every(
      (p, i) =>
        Number.isInteger(p.at) &&
        p.at >= 0 &&
        p.at <= cases[i].steps.length &&
        Array.isArray(p.results) &&
        p.results.length === p.at &&
        p.results.every((x) => ['independent', 'review', 'shown'].includes(x)),
    )
  )
    state = s
  state.id = index
  function status(ok) {
    $('#storage').textContent = ok
      ? 'Practice only · Progress saved in this browser'
      : 'Practice only · This tab only'
  }
  status(!temporary)
  function save() {
    status(set(key, state))
  }
  const dollars = (a) => (typeof a === 'number' ? '$' + a.toLocaleString('en-US') : a)
  function move(i) {
    if (i !== state.id) location.hash = 'case/' + (i + 1)
    else {
      save()
      render()
      $('h1').focus()
    }
  }
  function render() {
    const i = state.id,
      c = cases[i],
      p = state.progress[i],
      n = p.at,
      t = c.steps[n]
    $('.caseTabs').innerHTML = cases
      .map(
        (v, k) =>
          '<button aria-pressed="' +
          (k === i) +
          '" class="' +
          (k === i ? 'on' : '') +
          '">' +
          v.tab +
          (state.progress[k].at === v.steps.length ? ' ✓' : '') +
          '</button>',
      )
      .join('')
    container.querySelectorAll('.caseTabs button').forEach((b, j) => (b.onclick = () => move(j)))
    let trail = c.steps
      .slice(0, n)
      .map(
        (s, k) =>
          '<details><summary>' +
          s[0] +
          ' · ' +
          dollars(s[3]) +
          '</summary><p>' +
          s[1] +
          '</p><p>' +
          s[4] +
          '</p></details>',
      )
      .join('')
    let head =
      '<a class="textLink" href="#study/' +
      caseList[i].lesson +
      '">' +
      c.unit +
      ' ↗</a><h1 tabindex="-1">' +
      c.title +
      '</h1><div class="facts">' +
      c.facts +
      '</div>' +
      trail
    let source =
      '<div class="source">Check the rule in <a target="_blank" rel="noopener" href="' +
      c.url +
      '">' +
      c.source +
      ' ↗</a></div>'
    if (!t) {
      const later = p.results
        .map((x, j) => (x === 'independent' ? null : c.steps[j][0]))
        .filter(Boolean)
      $('#work').innerHTML =
        head +
        '<section class="panel"><div class="label">Case complete</div><h2 tabindex="-1">' +
        (n - later.length) +
        ' of ' +
        n +
        ' steps solved without help on the first try</h2><p>' +
        (later.length
          ? 'Revisit these steps before the next case. ' + later.join(' · ')
          : 'Explain which fact changed the outcome. Use the steps above to check your explanation.') +
        '</p><button class="primary" id="next">Open ' +
        cases[(i + 1) % 3].tab +
        '</button></section>' +
        source
      $('#next').onclick = () => move((i + 1) % 3)
      return
    }
    const control = t[6]
      ? '<select id="input" required><option value="">Select an answer</option>' +
        t[6].map((a) => '<option>' + a + '</option>').join('') +
        '</select>'
      : '<input id="input" autocomplete="off" inputmode="decimal" placeholder="Whole dollars" required>'
    $('#work').innerHTML =
      head +
      '<section class="panel"><div class="label">Step ' +
      (n + 1) +
      ' of ' +
      c.steps.length +
      ' · ' +
      t[0] +
      '</div><h2 tabindex="-1"><label for="input">' +
      t[1] +
      '</label></h2><form><div class="actions">' +
      control +
      '<button class="primary">Check step</button></div><div class="actions"><button type="button" class="textLink" id="hint">Get a hint</button><button type="button" class="textLink" id="show">Show solution</button></div></form><div id="feedback" aria-live="polite"></div></section>' +
      source
    const f = $('#feedback'),
      input = $('#input')
    function finish(reveal) {
      p.results.push(reveal ? 'shown' : p.help || p.miss ? 'review' : 'independent')
      p.at++
      p.help = false
      p.miss = false
      save()
      $('form').hidden = true
      f.innerHTML =
        '<div class="ok"><strong>' +
        (reveal ? 'Solution' : 'Correct') +
        ' · ' +
        dollars(t[3]) +
        '</strong><p>' +
        t[4] +
        '</p><button class="primary" id="next">' +
        (p.at < c.steps.length ? 'Continue' : 'Review my work') +
        '</button></div>'
      $('#next').onclick = () => {
        render()
        $('h2').focus()
      }
      $('#next').focus()
    }
    $('#hint').onclick = () => {
      p.help = true
      save()
      f.className = ''
      f.innerHTML = '<p class="hint">' + t[2] + '</p>'
      input.focus()
    }
    $('#show').onclick = () => finish(true)
    $('form').onsubmit = (e) => {
      e.preventDefault()
      let v = input.value.trim()
      if (!t[6]) {
        if (!/^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.00?)?$/.test(v)) {
          f.textContent = 'Enter a whole dollar amount. You can include a dollar sign and commas.'
          return
        }
        v = Number(v.replace(/[$,\s]/g, ''))
      }
      if (v === t[3]) return finish(false)
      p.miss = true
      save()
      f.innerHTML =
        '<div class="try"><strong>Try again</strong><p>' + (t[5][v] || t[2]) + '</p></div>'
      input.focus()
      if (!t[6]) input.select()
    }
  }
  $('#reset').onclick = () => {
    modal(
      'Restart this case?',
      '<p>This will clear your work for this case only.</p><div class="actions"><button class="ghost" data-act="close">Keep my work</button><button class="primary" id="restartCase">Restart case</button></div>',
    )
    document.querySelector('#restartCase').onclick = () => {
      document.querySelector('dialog').close()
      state.progress[state.id] = blank()
      move(state.id)
    }
  }
  render()
}
