import { lessonForms, activeForm } from './forms.js'
import { tasks } from './form-tasks.js'
import { shuffled } from './practice.js'

const calculations = {
  '1.1.1/f4868': '$4,500 − $3,800 = $700. The full $4,500 belongs on line 4.',
  '1.1.5/f1040nro': 'Enter all 120 days here. The 40-day figure belongs in the weighted test.',
  '1.2.3/f1040': 'Report $12,000 gross on line 5a and $9,000 taxable on line 5b.',
  '1.2.4/f1040': 'The $20,000 belongs on line 6a. Only $7,900 enters taxable income on 6b.',
  '1.3.3/f8995': 'Subtract $10,000 of net capital gain from $70,000 before applying the 20% cap.',
  '1.4.4/f8960': 'The smaller figure is $3,000, so the tax is $114.',
  '1.4.6/f2210': '$7,500 is $600 lower than $8,100.',
  '1.5.4/f1040': 'The $800 belongs on line 25. Only $200 of estimates goes on line 26.',
  '1.6.5/f1040x': 'Column B is the change, $1,500 − $1,200. Column C is the corrected total.',
  '2.14.2/f8995a': 'Subtract the $12,000 limit from $20,000 to isolate the $8,000 difference.',
  '2.15.2/f6252': '$40,000 ÷ $100,000 = 40%. The payment size does not set the percentage.',
  '3.7.3/f9465': 'Subtract $5,000 from $6,000. The plan falls short even before adding interest.',
}

function sheet(form, page) {
  const marks = form.focus.page === page ? form.focus.regions : []
  return `<span class="formSheet">
    <img src="forms/${form.id}-${page}.webp" width="1836" height="2376"
      alt="${form.name}, page ${page}. ${form.pages[page - 1]}" />
    ${marks.map(([x, y, w, h]) => `<span class="fieldMark" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>`).join('')}
  </span>`
}

export function formPreview(id) {
  const forms = lessonForms(id)
  if (!forms.length) return ''
  return `<button class="formPreview" data-act="form" aria-haspopup="dialog">
    <span><strong>Practice with ${forms.map((f) => f.name).join(' and ')}</strong><small>${forms.length === 1 ? 'One decision' : forms.length + ' decisions'} · Read the highlighted field and choose an answer</small></span>
    <i data-lucide="ChevronRight"></i></button>`
}

// Scope viewer events to its content so opening a new dialog removes the old handlers.
export function openForms(id, modal, askPip, initial, solved = new Set()) {
  const forms = lessonForms(id)
  let form = forms.find((f) => f.id === initial) || forms[0],
    page = form.focus.page,
    zoom = 100
  modal(
    'Form practice',
    `<div class="formView">
    <div class="formTools">
      <div class="formNames">${forms
        .map((f, j) =>
          forms.length === 1
            ? '<strong>' + f.name + '</strong>'
            : `<button data-form="${j}">${f.name}</button>`,
        )
        .join('')}</div>
      <div class="formPager"><button data-step="-1" aria-label="Previous page">‹</button>
        <span aria-live="polite"></span><button data-step="1" aria-label="Next page">›</button></div>
      <div class="formZoom"><button data-zoom="-50" aria-label="Zoom out">−</button>
        <button data-zoom="0" aria-label="Fit width"></button>
        <button data-zoom="50" aria-label="Zoom in">+</button></div>
    </div>
    <div class="formTarget"></div><div class="formScroll" tabindex="0" role="region" aria-label="Form page"></div>
    <div class="formCaption" aria-live="polite"></div>
    <div class="formSource"><span></span><a class="textLink" target="_blank" rel="noopener noreferrer">IRS PDF ↗</a></div>
  </div>`,
    'formDialog',
  )
  const root = document.querySelector('.formView')
  const get = (q) => root.querySelector(q)
  const area = get('.formScroll')
  function resize() {
    get('.formSheet').style.width = zoom + '%'
    get('[data-zoom="0"]').textContent = zoom + '%'
    get('[data-zoom="-50"]').disabled = zoom === 100
    get('[data-zoom="50"]').disabled = zoom === 350
  }
  const orders = new Map(forms.map((f) => [f.id, shuffled([1, 2])]))
  function activity(focus) {
    const task = tasks[id + '/' + form.id]
    get('.formTarget').textContent = focus
      ? form.name + ' · ' + focus.location
      : form.name + ' · Page ' + page
    const caption = get('.formCaption')
    if (!focus) return
    const next = forms.find((f) => !solved.has(f.id))
    if (solved.has(form.id)) {
      caption.innerHTML = `<div tabindex="-1" role="status"><b>Correct · ${task[1]}</b><p>${calculations[id + '/' + form.id] || focus.hint}</p></div><div class="formActions">${next ? '<button data-next>Next · ' + next.name + ' →</button>' : '<button data-act="close">Back to lesson →</button>'}<button data-retry>Try again</button><button data-pip>Ask Pip</button></div>`
    } else {
      caption.innerHTML = `<strong>${task[0]}</strong>
       <div class="formChoices">${orders
         .get(form.id)
         .map((n) => '<button data-answer="' + n + '">' + task[n] + '</button>')
         .join('')}</div>
       <div class="formResponse" role="status"></div>
       <div class="formActions"><button data-hint>Show hint</button><button data-pip>Ask Pip</button></div>`
    }
  }
  function draw() {
    const selected = activeForm(id, form.id, page)
    const focus = selected.focus
    for (const button of root.querySelectorAll('[data-form]'))
      button.setAttribute('aria-pressed', forms[button.dataset.form] === form)
    get('.formPager span').textContent = page + ' / ' + selected.pageCount
    get('[data-step="-1"]').disabled = page === 1
    get('[data-step="1"]').disabled = page === selected.pageCount
    get('.formPager').hidden = selected.pageCount === 1
    area.innerHTML = sheet(form, page)
    get('img').onerror = () => {
      area.textContent = 'Preview unavailable. Open the IRS PDF below.'
    }
    get('.formSource span').textContent = form.title + ' · ' + form.revision
    get('.formSource a').href = selected.url
    get('.formCaption').innerHTML = focus
      ? ''
      : selected.pageSummary + ' <button data-return>Back to question</button>'
    activity(focus)
    // On narrow screens frame the active field, instead of shrinking a whole sheet to phone width.
    zoom =
      focus && area.clientWidth < 600
        ? Math.min(250, Math.max(150, Math.floor(200 / focus.regions[0][2]) * 50))
        : 100
    resize()
    const top = focus
      ? (focus.regions[0][1] / 100) * area.scrollHeight - area.clientHeight * 0.3
      : 0
    const region = focus?.regions[0]
    const left = region
      ? ((region[0] + region[2] / 2) / 100) * area.scrollWidth - area.clientWidth / 2
      : 0
    area.scrollTo(Math.max(0, left), Math.max(0, top))
  }
  root.addEventListener('click', (e) => {
    const control = e.target.closest('button')
    if (!control) return
    const data = control.dataset
    if ('act' in data) return
    if ('pip' in data) {
      askPip(form, solved)
      return
    }
    if ('answer' in data) {
      if (data.answer === '1') {
        solved.add(form.id)
        activity(form.focus)
        get('.formCaption [role="status"]').focus({ preventScroll: true })
      } else {
        control.setAttribute('aria-pressed', 'true')
        get('.formResponse').textContent = 'Try again. ' + form.focus.hint
      }
      return
    }
    if ('next' in data) {
      form = forms.find((f) => !solved.has(f.id))
      page = form.focus.page
      draw()
      get('[data-answer]').focus({ preventScroll: true })
      return
    }
    if ('retry' in data) {
      solved.delete(form.id)
      activity(form.focus)
      get('[data-answer]').focus({ preventScroll: true })
      return
    }
    if ('zoom' in data) {
      const factor = (Number(data.zoom) ? zoom + Number(data.zoom) : 100) / zoom
      const mark = area.querySelector('.fieldMark')
      const visible =
        mark &&
        mark.offsetTop + mark.offsetHeight > area.scrollTop &&
        mark.offsetTop < area.scrollTop + area.clientHeight
      const focus = visible && (zoom === 100 || get('.formSheet').offsetWidth > area.clientWidth)
      const x = focus
        ? mark.offsetLeft + mark.offsetWidth / 2
        : area.scrollLeft + area.clientWidth / 2
      const y = focus
        ? mark.offsetTop + mark.offsetHeight / 2
        : area.scrollTop + area.clientHeight / 2
      zoom = Number(data.zoom) ? zoom + Number(data.zoom) : 100
      resize()
      area.scrollTo(x * factor - area.clientWidth / 2, y * factor - area.clientHeight / 2)
    } else if ('hint' in data) {
      get('.formResponse').textContent = form.focus.hint
    } else {
      if ('form' in data) form = forms[data.form]
      page = 'step' in data ? page + Number(data.step) : form.focus.page
      draw()
      if ('return' in data) get('[data-hint], [data-retry]').focus({ preventScroll: true })
    }
  })
  draw()
}
