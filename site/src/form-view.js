import { lessonForms, activeForm } from './forms.js'
import { formExchange } from './tutor.js'

function sheet(form, page, preview = false) {
  const marks = form.focus.page === page ? form.focus.regions : []
  return `<span class="formSheet">
    <img src="forms/${form.id}-${page}.webp" width="1836" height="2376"
      ${preview ? 'loading="lazy" alt=""' : 'alt="' + form.name + ', page ' + page + '. ' + form.pages[page - 1] + '"'} />
    ${marks.map(([x, y, w, h]) => `<span class="fieldMark" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span>`).join('')}
  </span>`
}

export function formPreview(id) {
  const forms = lessonForms(id)
  if (!forms.length) return ''
  const [first] = forms
  return `<button class="formPreview" data-act="form" aria-haspopup="dialog">
    ${sheet(first, first.focus.page, true)}
    <span><span class="label">On the IRS Form</span>
      <strong>${forms.map((f) => f.name).join(' and ')}</strong>
      <span>${first.focus.prompt}</span>
      <span class="textLink"><i data-lucide="Maximize2"></i>Enlarge ${forms.length > 1 ? 'and compare' : 'form'}</span>
    </span></button>`
}

// Scope viewer events to its content so opening a new dialog removes the old handlers.
export function openForms(id, modal, saveHint) {
  const forms = lessonForms(id)
  let form = forms[0],
    page = form.focus.page,
    zoom = 100
  modal(
    'Study the Form',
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
    <div class="formScroll" tabindex="0" role="region" aria-label="Form page"></div>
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
      ? `<b>${focus.location}</b> · ${focus.prompt} <button class="textLink" data-hint>Show hint</button>`
      : selected.pageSummary + ' <button class="textLink" data-return>Back to highlight</button>'
    zoom = 100
    resize()
    const top = focus
      ? (focus.regions[0][1] / 100) * area.scrollHeight - area.clientHeight * 0.3
      : 0
    area.scrollTo(0, Math.max(0, top))
  }
  root.addEventListener('click', (e) => {
    const control = e.target.closest('button')
    if (!control) return
    const data = control.dataset
    if ('zoom' in data) {
      const factor = (Number(data.zoom) ? zoom + Number(data.zoom) : 100) / zoom
      const mark = area.querySelector('.fieldMark')
      const visible =
        mark &&
        mark.offsetTop + mark.offsetHeight > area.scrollTop &&
        mark.offsetTop < area.scrollTop + area.clientHeight
      const focus = visible && zoom === 100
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
      const entry = formExchange(id, { id: form.id, page })
      saveHint(entry)
      get('.formCaption').innerHTML =
        `<b>${form.focus.location}</b> · ${entry.reply} <button class="textLink" data-return>Show question</button>`
      get('[data-return]').focus({ preventScroll: true })
    } else {
      if ('form' in data) form = forms[data.form]
      page = 'step' in data ? page + Number(data.step) : form.focus.page
      draw()
      if ('return' in data) get('[data-hint]').focus({ preventScroll: true })
    }
  })
  draw()
}
