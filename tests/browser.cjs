/* Run against a fresh local build. The test creates its own temporary Chromium profile. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
const assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({ headless: true })
  try {
    const p = await b.newPage({ viewport: { width: 1230, height: 845 } })
    p.setDefaultTimeout(3500)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    const go = async (path) => {
      await p.goto('http://127.0.0.1:4317/#' + path)
      await p.waitForTimeout(100)
    }

    const { lessons } = await import('../site/src/course.js')
    for (const width of [360, 1200]) {
      await p.setViewportSize({ width, height: 840 })
      await go('course')
      await p.evaluate(() => localStorage.clear())
      await p.reload()
      for (const [i, values] of [
        [38000, 7900, 4500, 0, 13600],
        [12000, 8000, 16000, 12000],
        ['Wait for the signed 8879', 'Retain it in the file', 'April 15, 2029', 'May 8, 2029'],
      ].entries()) {
        await go('case/' + (i + 1))
        for (let [j, v] of values.entries()) {
          if (typeof v === 'string') await p.selectOption('#input', v)
          else await p.fill('#input', String(v))
          await p.click('#work form .primary')
          await p.locator('#feedback .ok').waitFor()
          await p.click('#next')
          if (j === 1) await p.reload()
        }
        assert.match(
          await p.innerText('#work h2'),
          new RegExp(values.length + ' of ' + values.length),
        )
      }
      await go('study/1.1.1')
      await p.click('.formPreview')
      await p.locator('dialog .fieldMark').first().waitFor()
      await p.click('[data-zoom="50"]')
      assert.equal(await p.innerText('[data-zoom="0"]'), '150%')
      await p.click('[data-hint]')
      await p.keyboard.press('Escape')
      await go('roadmap')
      await p.selectOption('#planPart', '3')
      await p.fill('#planDate', '2027-01-31')
      await p.click('#planForm button')
      await p.reload()
      await p.locator('.planSummary').waitFor()
      assert.match(await p.innerText('.planSummary'), /Part 3/i)
      const failures = await p.evaluate(
        async (ids) => {
          let problems = []
          for (const id of ids) {
            await new Promise((done) => {
              addEventListener('hashchange', done, { once: true })
              location.hash = 'study/' + id
            })
            const solution = document.querySelector('.quick details p')
            if (
              !solution?.textContent ||
              document.documentElement.scrollWidth > innerWidth + 1 ||
              document.querySelector('.reading').innerText.includes('undefined') ||
              !document.querySelector('[data-act="start:' + id + '"]')
            )
              problems.push(id)
          }
          return problems
        },
        lessons.map((l) => l.id),
      )
      assert.deepEqual(failures, [])
      console.log('Passed cases, all ' + lessons.length + ' lessons, forms, plan at ' + width)
    }

    await p.evaluate(() => localStorage.clear())
    const { question } = await import('../site/src/course.js')
    for (const part of [1, 2, 3]) {
      await go('practice')
      await p.click('[data-act="start:exam' + part + '"]')
      await p.locator('#time').waitFor()
      let s = await p.evaluate(() =>
        JSON.parse(localStorage.getItem('study:v1:the-tax-rebel:guest:test')),
      )
      assert.equal(s.ids.length, 100)
      assert.equal(s.unscored.length, 15)
      const correct = s.ids.map((id) => question(id).correct)
      const mistakes = s.ids
        .map((id, i) => (s.unscored.includes(id) ? -1 : i))
        .filter((i) => i >= 0)
        .slice(0, 2)
      const take = async (from, to) => {
        await p.evaluate(
          ({ from, to, correct, mistakes }) => {
            const click = (act) => {
              const el = document.querySelector('[data-act="' + act + '"]')
              if (!el || el.disabled) throw Error(act)
              el.click()
            }
            for (let i = from; i < to; i++) {
              if (i === from) click('flag')
              if (i !== mistakes[0])
                click('answer:' + (i === mistakes[1] ? (correct[i] + 1) % 4 : correct[i]))
              click('goto:' + (i + 1))
            }
          },
          { from, to, correct, mistakes },
        )
      }
      for (let [from, to] of [
        [0, 34],
        [34, 67],
        [67, 100],
      ]) {
        await take(from, to)
        assert.equal(await p.locator('.quiz .miss').count(), to - from)
        if (to === 100) break
        await p.click('[data-act=lock]')
        await p.reload()
        await p.click('[data-act=resumeExam]')
        assert.ok(await p.locator('.bottom button').first().isDisabled())
      }
      await p.click('[data-act=submit]')
      await p.locator('#resultFilter').waitFor()
      assert.match(await p.innerText('h1'), /83 of 85/)
      for (let [filter, count] of [
        ['miss', 2],
        ['flag', 3],
        ['extra', 15],
        ['all', 100],
      ]) {
        await p.selectOption('#resultFilter', filter)
        assert.equal(await p.locator('[data-result]:visible').count(), count)
      }
      await p.reload()
      assert.match(await p.innerText('h1'), /83 of 85/)
      assert.equal(await p.locator('.domain').count(), [6, 3, 4][part - 1])
      console.log('Passed full exam, section locks, reload, grading and filters for Part ' + part)
    }
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
