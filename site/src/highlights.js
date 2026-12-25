// Keep exact quoted text alongside the paragraph for reattachment after a reload.
const paragraphs = '.lessonSection p,.example p,.lead'
// Existing clips use the original outline order, even when the page groups related ideas.
function savedOrder(root) {
  const key = (p) =>
    Number(
      p.closest('[data-saved-position]')?.dataset.savedPosition ??
        p.closest('[data-section]')?.dataset.section ??
        -1,
    )
  return [...root.querySelectorAll(paragraphs)].sort(
    (a, b) =>
      key(a) - key(b) || Number(a.dataset.paragraph ?? 0) - Number(b.dataset.paragraph ?? 0),
  )
}
function attach(root, clip) {
  const p = savedOrder(root)[clip.paragraph]
  if (!p || p.textContent.slice(clip.start, clip.start + clip.text.length) !== clip.text)
    return null
  const nodes = document.createTreeWalker(p, NodeFilter.SHOW_TEXT)
  const range = new Range()
  let offset = 0,
    started = false
  const end = clip.start + clip.text.length
  while (nodes.nextNode()) {
    const node = nodes.currentNode,
      limit = offset + node.length
    if (!started && limit > clip.start) {
      range.setStart(node, clip.start - offset)
      started = true
    }
    if (started && limit >= end) {
      range.setEnd(node, end - offset)
      return range
    }
    offset = limit
  }
}
export function highlights(root, l, { read, save, ask, notify }) {
  const widget = document.createElement('div')
  widget.className = 'quoteTools'
  widget.hidden = true
  widget.innerHTML =
    '<button type="button">Highlight</button><button type="button">Ask Pip</button><a target="_blank" rel="noopener noreferrer" hidden>Source ↗</a>'
  root.appendChild(widget)
  function repaint() {
    const ranges = read()
      .map((c) => attach(root, c))
      .filter(Boolean)
    if (globalThis.Highlight && CSS.highlights)
      CSS.highlights.set('study-clips', new Highlight(...ranges))
  }
  repaint()
  const [mark, pip, source] = widget.children
  let clip
  function update() {
    const s = getSelection()
    if (widget.contains(document.activeElement)) return
    widget.hidden = true
    if (!s?.rangeCount || s.isCollapsed || document.querySelector('dialog[open]')) return
    const r = s.getRangeAt(0)
    const all = savedOrder(root)
    const index = all.findIndex((p) => p.contains(r.startContainer) && p.contains(r.endContainer))
    if (index < 0 || !s.toString().trim()) return
    const p = all[index]
    const before = new Range()
    before.selectNodeContents(p)
    before.setEnd(r.startContainer, r.startOffset)
    clip = { paragraph: index, start: before.toString().length, text: r.toString() }
    const section = p.closest('[data-section]')
    const ref = l.passageSources[section?.dataset.section]
    source.hidden = !ref
    if (ref) {
      source.href = ref.url
      source.title = ref.title
      source.setAttribute('aria-label', 'Open ' + ref.title + ' in a new tab')
    }
    pip.hidden = !section
    pip.onclick = () => {
      hide()
      ask({
        section: Number(section.dataset.section),
        paragraph: Number(p.dataset.paragraph ?? [...section.querySelectorAll('p')].indexOf(p)),
      })
    }
    const rect = r.getBoundingClientRect()
    widget.hidden = false
    widget.style.left = Math.max(8, Math.min(innerWidth - widget.offsetWidth - 8, rect.left)) + 'px'
    widget.style.top =
      Math.max(4, Math.min(innerHeight - 54, rect.top > 115 ? rect.top - 50 : rect.bottom + 4)) +
      'px'
    const same = (c) =>
      c.paragraph === clip.paragraph && c.start === clip.start && c.text === clip.text
    mark.textContent = read().some(same) ? 'Remove highlight' : 'Highlight'
    mark.onclick = () => {
      const clips = read(),
        remove = clips.some(same)
      save(remove ? clips.filter((c) => !same) : [...clips, clip])
      repaint()
      hide()
      notify(remove ? 'Highlight removed' : 'Highlight saved to Notes')
    }
  }
  function hide() {
    widget.hidden = true
    getSelection()?.removeAllRanges()
  }
  widget.onpointerdown = (e) => e.preventDefault()
  document.addEventListener('selectionchange', update)
  window.addEventListener('scroll', update)
  return () => {
    widget.remove()
    document.removeEventListener('selectionchange', update)
    window.removeEventListener('scroll', update)
    CSS.highlights?.delete('study-clips')
  }
}
