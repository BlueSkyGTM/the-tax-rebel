# Handoff: open fixes for The Tax Rebel

Written Dec 28, 2026, after the full-lessons rebuild went live (PR #2, merge commit 8d4fc00) and the button label fix (PR #3). Live site: learn.fentonbookkeeping.com. Vercel builds from `main` with `site/` as the root directory.

## Where things stand

- 143 lessons. Each has a deeper reading in `site/src/lessons/deep/<id>.js`, except 3.7.1–3.7.5, which live in `site/src/lessons/collection-1.js` to `collection-5.js`.
- 3,534 questions in all: 2,694 lesson questions (including 660 targeted questions in `site/src/lessons/targeted/`) and 840 exam-only questions in `site/src/lessons/exam/` (280 per part). Exam-only questions never appear in lesson quizzes.
- 15 client cases in `site/src/cases.js`, 4 or 5 per part.
- Tests: `npm test` in `site/` runs `tests/*.test.mjs`. There are 42 tests, and all pass. Run them before every commit.
- The rebuild's content rules still apply: sources from irs.gov or law.cornell.edu only, tax year 2025 law, no copied book text or book practice questions. Each deeper reading has 5 terms, 3 sections, 2 worked examples, 6 sourced rules and 10 questions. `research/progress.md` logs what was built and when, and `research/gaps.md` lists known gaps.

## 1. Missing chatbot (Ask Pip)

**What happens now:** Ask Pip answers with "AI is unavailable right now" and shows a lesson excerpt in place of an answer. Typed questions get no AI reply.

**What we know:** `site/api/pip.js` calls the Vercel AI Gateway (`https://ai-gateway.vercel.sh/v1`) with model `recursive/flint-v1.1`. If `OPENROUTER_API_KEY` is set, it calls OpenRouter instead. It authenticates with the request's Vercel OIDC token, or `VERCEL_OIDC_TOKEN`. On Dec 25 the runtime log gave the failure as a gateway 403 about the payment method. That points to billing or account setup on the gateway, not to the code.

**Owner:** Raymond is handling the key and account setup himself. Don't change keys, environment variables or billing.

**After it's back:** check `site/src/pip.js` (chat panel), `site/src/pip-context.js` (what lesson text is sent) and `site/src/tutor.js`. Then try a typed question on a lesson page, the "Review with Pip" button on a missed question, and the Pip button inside form practice.

## 2. Question of the day rotation

**What happens now:** `daily()` in `site/src/app.js` (about line 123) returns `questions[dayNumber % questions.length]`. `dayNumber` is days since 1970 by the local date. So:

- Every visitor sees the same question on the same day, whatever their part, progress or study plan.
- A new student can get a question from a lesson they haven't opened yet. On Dec 28, 2026 the pick is from 3.1.1.
- `questions` is sorted by lesson, so the daily question stays on one lesson for days in a row. Dec 28 and Dec 29 both come from 3.1.1, and Jan 15, 2027 comes from 3.1.2.

**Wanted:** pick only from lessons the student has started (opened or finished), and rotate across those lessons day to day rather than walking one lesson's questions in order. With no lessons started, fall back to the first lesson of the chosen part or the study plan.

**Notes:**
- Finished lessons are tracked with `finished(l)` in `app.js`. Check whether there's also an "opened" record, or add one in the store (`site/src/store.js`).
- Keep the pick stable for the whole day, so a refresh doesn't change the question. Answers are saved under `daily:<dailyKey>` with the question id, and the `daily` action in `app.js` (about line 931) rejects a stale answer when the question changes.
- A per-day hash over the student's started lessons (pick a lesson, then a question in it) avoids streaks.
- Add a test covering at least: only started lessons are used, the pick is stable within a day, and consecutive days differ in lesson when two or more lessons are started.

## 3. Practicals are unclear

**What Raymond sees:** near the end of every lesson page there's a highlighted section with a form under it, and it isn't clear what the student is supposed to do there. He confirmed on Dec 28 that **both** end-of-lesson blocks below are unclear and both need fixing.

Both are rendered in `study()` in `site/src/app.js` (about lines 380–388), after the **Worked example** box (`section.example`). Keep the button title case from PR #3 in any new labels: major words capitalized, small words lowercase.

### 3a. Form practice card

**What happens now:** `formPreview()` in `site/src/form-view.js` renders a large highlighted button reading "Practice with Form X", with the small line "One decision · Read the highlighted field and choose an answer". Clicking it opens a dialog (`openForms()` in the same file) with the IRS form image, a highlighted field and answer choices. It appears on 107 of 143 lessons. Styles: `.formPreview` in `site/public/theme.css` (about line 1629). Nothing on the card explains that this is an exercise on a real IRS form, what the student will be asked, or that they need to click to start. It reads as a decorative banner.

**Fix:**
- Give the card a short heading such as "Try It on the Real Form", with one plain instruction: "Open the form, find the highlighted line and choose what goes there."
- Show a small thumbnail of the form page with the highlighted field, so it looks like an activity.
- Replace the whole-card click with a clear "Start Form Practice" button, and show "Done" on the card once the student has answered.
- In the dialog, add one line above the form that states the task ("Which amount belongs on the highlighted line?") before the student has to find it.

### 3b. Check yourself question

**What happens now:** `section.quick` in `study()` shows the lesson's focus question (`l.focus`) as plain text, for example "Which cost pool would you use for a broker’s fee to sell the corporation’s own shares?". Under it are a collapsed "Check my reasoning" answer (`solutions[l.id]` from `site/src/solutions.js`) and the Start Quiz button. It's on every lesson. There's no heading, no instruction, no place to answer, and nothing saying it's a self-check before the quiz. Styles: `.quick` in `site/public/theme.css` (about line 822).

**Fix:**
- Add a heading such as "Check Yourself" and an instruction line: "Answer this in your own words, then open the reasoning to compare."
- Add an optional short answer box, or two to four choices, so the student commits to an answer before the reasoning opens. Store it like other lesson notes, so it's still there on return.
- Rename "Check my reasoning" to "Show the Reasoning", and open it only after the student answers or chooses to skip.
- Separate it visually from the Start Quiz row, so the quiz button doesn't look like the answer to the question.

## 4. Language density

**Measured Dec 28** over the 1,918 deeper-reading paragraphs (about 120,000 words): sentences average 15.3 words, and the reading level is about grade 11 (Flesch–Kincaid). The sentences aren't long. The heaviness comes from packing several rules, code sections and terms into each paragraph, with the worked example kept apart. A typical paragraph, from 2.5.2:

> Corporate organizational costs under section 248 concern legally forming the corporation. Start-up expenditures under section 195 concern investigating or preparing to begin an active trade or business and must otherwise be deductible operating-type costs. Keep these pools separate.

**Wanted:** a consistent, checkable way to keep the language clear and even across all lessons.

**Suggested approach:**
1. **Style rules.** Write them in `research/style.md`. For example: one rule per paragraph; open each paragraph with the plain-English point before the code section; define a term the first time it appears in a lesson; at most one code section per sentence; put a small number example right after any rule with a threshold or rate; prefer "you" and active verbs.
2. **Automated check.** Add a test such as `tests/readability.test.mjs` that scores every reading paragraph and fails or warns past set limits. For example: grade level ≤ 10, average sentence ≤ 18 words, no sentence over 30 words, at most 2 code citations per paragraph. Start it as a warning-only report, list the worst paragraphs, then tighten it as lessons are rewritten. The scoring script used for the numbers above is easy to rebuild: count words, sentences and syllables, then apply the Flesch–Kincaid grade formula.
3. **Rewrite pass.** Start with the worst-scoring lessons. A light pass adds a one-line plain summary and a small number example to each section, about 430 additions across 143 lessons. A full pass rewrites paragraphs to the style rules.

## 4b. Title case for every label and heading

**Wanted (Raymond, Dec 28):** every label, section heading and toggle should use the same title case as the buttons after PR #3: major words capitalized, small words (a, an, and, of, or, the, to, in, on, for, with, by, at) lowercase unless first. Examples: "Practice Lesson", "Check My Reasoning".

**Where the sentence-case text is now** (all in `site/src/`):
- `<summary>` toggles: "Check my reasoning" (`app.js`, lesson page), "Saved hints and replies", "Related lessons", "Other sources for this chapter", "In this chapter", "Build a study plan" and "Edit study plan" (`study-tools.js`).
- Panel headings and labels: "Worked example", "Section complete", "Scored questions by topic", "Case complete", "Start here", "Try again" (`app.js`, `cases.js`).
- The small `label()` captions above headings in `app.js`, and the step labels in the client cases (`cases.js`, the first item of each step, such as "Convert the profit").
- Lesson-page links styled as text, such as "Previous lesson" and "Next lesson" (`app.js`, end of `study()`).

**How:**
- Add one shared `titleCase()` helper (for example in `app.js` or a small `text.js`) and apply it where labels are built, or fix the strings directly. Leave lesson body text, question prompts, answer choices and IRS form names alone.
- Add a test that scans button, summary, heading and label strings in the rendered templates and fails on a lowercase major word, so new labels keep the style.
- Watch the existing title-case test on source names and headings in the deeper readings (it already rejects lowercase words like "e-file"), so the two rules agree.

## 5. Exam law year changes in spring 2027 (noted)

The IRS EA exam (SEE) runs from May 1 to the end of February, with a March–April break when the exam is updated. The current window, July 1, 2026 to Feb 28, 2027, tests 2025 law, which is what the course teaches. The window opening around May 2027 will test 2026 law, so figures, thresholds, forms and links need a 2026 update before then (`irs-prior/...--2025.pdf` links become 2026 editions). Source: the IRS enrolled agent FAQ, https://www.irs.gov/tax-professionals/enrolled-agents/enrolled-agents-frequently-asked-questions

## Other loose ends

- PR #1 (the Dec 14 Collection pilot) is still open and conflicts with `main`. Its content was folded into the rebuild, so it can probably be closed. That's Raymond's call.
- No enrolled agent has reviewed the new questions. Raymond's mom will review the course later. A Dec 28 self-check of 150 random new questions found no wrong answers, and the 17 questions that depended on an earlier question were rewritten to stand alone.
