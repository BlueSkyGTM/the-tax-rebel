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
      await go('study/3.7.3')
      assert.equal(await p.locator('.walkthrough:visible').count(), 2)
      const rows = await p.locator('.ruleSheet tbody tr').count()
      assert.ok(rows > 0)
      assert.equal(await p.locator('.ruleSheet .evidenceLink').count(), rows)
      await p.click('[data-act="mode:quick"]')
      assert.equal(await p.locator('.walkthrough:visible').count(), 0)
      assert.equal(await p.locator('.ruleSheet:visible').count(), 1)
      await p.click('[data-act="mode:full"]')
      await go('study/1.1.1')
      await p.click('[data-act="mode:quick"]')
      assert.equal(await p.locator('.reasoning:visible,.fullText:visible').count(), 0)
      assert.equal(await p.locator('.takeaway:visible').count(), 1)
      await p.click('[data-act="mode:full"]')
      assert.equal(await p.locator('.reasoning:visible,.fullText:visible').count(), 2)
      assert.equal(await p.locator('#note:visible').count(), 0)
      await p.click('[data-act=toNotes]')
      await p.fill('#note', 'Keep my <private> note here')
      await p.keyboard.press('Escape')
      await p.reload()
      await p.click('[data-act=toNotes]')
      assert.equal(await p.inputValue('#note'), 'Keep my <private> note here')
      await p.keyboard.press('Escape')
      await p.click('[data-act=resources]')
      assert.match(await p.innerText('.readingList'), /Publication 501/)
      assert.equal(await p.locator('.readingList details[open]').count(), 0)
      await p.keyboard.press('Escape')
      await p.evaluate(() => {
        const para = Array.from(document.querySelectorAll('.lessonSection p')).find((el) =>
          el.innerText.includes('receipts from design work'),
        )
        const range = new Range()
        range.selectNodeContents(para)
        getSelection().removeAllRanges()
        getSelection().addRange(range)
      })
      const source = p.locator('.quoteTools a:visible')
      await source.waitFor()
      assert.match(await source.getAttribute('href'), /p501--2025.pdf$/)
      const bounds = await source.boundingBox()
      assert.ok(bounds.x + bounds.width <= width)
      await p.evaluate(() => {
        const node = document.querySelector('.lessonSection p').firstChild
        const range = new Range()
        range.setStart(node, 0)
        range.setEnd(node, node.length)
        getSelection().removeAllRanges()
        getSelection().addRange(range)
      })
      await p.click('.quoteTools button:first-child')
      await p.reload()
      await p.click('[data-act=toNotes]')
      await p.locator('.savedClips blockquote').waitFor()
      await p.click('[data-act="unclip:0"]')
      assert.equal(await p.locator('.savedClips').count(), 0)
      await p.keyboard.press('Escape')
      await p.locator('.defined').first().click()
      await p.locator('dialog[open]').waitFor()
      await p.keyboard.press('Escape')
      await p.click('[data-act=pip]')
      await p.click('[data-tip="3"]')
      await p.locator('.pipQuiz button').first().click()
      assert.equal(await p.locator('.pipQuiz .answerKey').count(), 1)
      await p.locator('.saveReply').last().click()
      await p.keyboard.press('Escape')
      await p.click('.formPreview')
      await p.locator('dialog .fieldMark').first().waitFor()
      await p.click('[data-zoom="0"]')
      await p.click('[data-zoom="50"]')
      assert.equal(await p.innerText('[data-zoom="0"]'), '150%')
      await p.click('[data-hint]')
      await p.click('[data-pip]')
      assert.match(await p.innerText('.pipLog'), /4,500/)
      await p.click('[data-back]')
      await p.click('[data-answer="2"]')
      assert.match(await p.innerText('.formResponse'), /Try again/)
      await p.click('[data-answer="1"]')
      assert.match(await p.innerText('.formCaption'), /Correct · \$700/)
      await p.click('[data-retry]')
      await p.click('[data-step="1"]')
      await p.click('[data-return]')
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
              !document.querySelector('.example .reasoning')?.innerText ||
              !document.querySelector('#lessonBody figure')?.offsetHeight ||
              !document.querySelector('.fullText h2')?.textContent ||
              document.querySelectorAll('.fullText h2').length > 2 ||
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

    await go('study/1.1.1')
    // Exercise the two service states without sending learner data to an actual model.
    await p.route('**/api/pip', (route) => {
      const req = route.request().postDataJSON()
      assert.equal(req.lesson, '1.1.1')
      assert.equal(JSON.stringify(req).includes('private> note'), false)
      const ok = req.messages.at(-1).content === 'Which form?'
      return route.fulfill({
        status: 200,
        json: ok ? { reply: 'Try <strong>line 4</strong>' } : { error: 'Not connected' },
      })
    })
    await p.evaluate(() =>
      Object.defineProperty(window, 'LanguageModel', { configurable: true, value: undefined }),
    )
    await p.click('[data-act=pip]')
    await p.fill('#pipInput', 'Which form?')
    await p.press('#pipInput', 'Enter')
    await p.getByText('Try <strong>line 4</strong>').waitFor()
    await p.fill('#pipInput', 'Can I get an example?')
    await p.press('#pipInput', 'Enter')
    await p.getByText('Lesson · AI offline', { exact: false }).waitFor()
    await p.keyboard.press('Escape')
    await p.click('[data-act=pip]')
    await p.fill('#pipInput', 'Why is the sky blue?')
    await p.press('#pipInput', 'Enter')
    const fallback = p.locator('.pipLog .pipReply').last()
    await fallback.filter({ hasText: 'AI is unavailable right now.' }).waitFor()
    assert.match(await fallback.innerText(), /Check the lesson source/)
    assert.match(await fallback.locator('.evidenceLink').getAttribute('href'), /^https:\/\//)
    await p.keyboard.press('Escape')
    await p.unroute('**/api/pip')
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
