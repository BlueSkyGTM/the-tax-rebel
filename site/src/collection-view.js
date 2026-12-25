import { source } from './course.js'

export function evidenceLink(key) {
  const [name, url] = source(key)
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="evidenceLink">${name.split(' · ')[0]} ↗</a>`
}

export function ruleTable(l) {
  return `<figure class="ruleSheet"><figcaption id="ruleCaption">Rules for 2025</figcaption>
    <table aria-labelledby="ruleCaption"><thead><tr><th scope="col">When to use it</th><th scope="col">Rule</th><th scope="col">Source</th></tr></thead>
    <tbody>${l.collection.rules.map(([name, value, key]) => `<tr><th scope="row">${name}</th><td>${value}</td><td>${evidenceLink(key)}</td></tr>`).join('')}</tbody></table></figure>`
}

export function walkthrough(example) {
  if (!example) return ''
  const { title, setup, steps, answer } = example
  return `<figure class="walkthrough"><figcaption>${title}</figcaption><p>${setup}</p><ol>${steps.map(([step, why, result]) => `<li><strong>${step}</strong><span>${why}</span><b>${result}</b></li>`).join('')}</ol><p>${answer}</p></figure>`
}
