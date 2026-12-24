# The Tax Rebel: An Enrolled Agent Blueprint

A free, self-paced course for the 2026–27 Enrolled Agent Special Enrollment Examination (SEE) using tax year 2025.

All 39 modules have lessons. The release includes 137 lessons with worked self-checks, 427 original practice questions, 27 alternate scenarios and three guided client cases. The [review records](records/README.md) describe the five audits, sources, decisions and limitations.

## Run Locally

Use Node.js 22 or newer, npm and Python 3. From the repository root, run the following commands.

```sh
npm ci --prefix site
npm test --prefix site
npm start --prefix site
```

Open [the local course](http://127.0.0.1:4317/). Keep using the same address and browser profile to retain your progress. The server only exposes the built files under `site/dist`.

Study plans, case progress, notes, highlights, saved lessons, saved Pip replies, quiz sessions, attempt history and missed questions are stored in this browser. Clearing site data removes them. Open Notes from the lesson toolbar, or select text within a paragraph to highlight it. Click an underlined term for its definition. Sources offers a starting reference and direct form links. Additional chapter sources stay collapsed.

## How You'll Study

Choose a part, target date and weekly pace in Roadmap. Work through each example and answer the self-check before opening its solution. Then take the lesson quiz. After submission, review the explanations and follow links to the supporting IRS guidance. A missed question enters the review queue. Correct answers on scheduled reviews advance through intervals of 1, 3, 7 and 14 days. Another miss restarts the sequence.

| Part | Focus | Example question |
| --- | --- | --- |
| 1 · Individuals | Filing status, dependents, income, deductions and credits | Which facts change a taxpayer’s filing status? |
| 2 · Businesses | Business entities, expenses, basis and distributions | How does a distribution affect a partner’s basis? |
| 3 · Representation, Practices and Procedures | Practice before the IRS, authorizations, examinations and appeals | What can a representative do under a given authorization? |

Use Quick Quiz for five questions or Timed Practice for ten questions at exam pace. Custom sets let you choose a part and length. New sets favor unseen material and rotate scenarios. Answer choices stay in the same order when you resume. Scheduled reviews bring back the exact question you missed. The timer continues when you leave the page. Results are raw practice scores. Each part has a repeatable 100-question practice exam with 85 scored items, a 210-minute clock and optional breaks after questions 34 and 67. The simulations draw from the same bank as quizzes. Review the scored breakdown and filter by missed, flagged or unscored items. First-attempt statistics use the earliest submitted answer or skip in each family.

## Guided IRS Forms

Open form practice after a worked example. Read the highlighted area and choose an answer below it. You can retry, ask Pip about that field, zoom the read-only blank form or open the original PDF. The 111 form decisions do not affect exam scores.

The edition manifest in `site/src/form-editions.json` pins the source URL, page count and original PDF checksum. For each cycle, confirm the exam cutoff, verify the edition and review the field references in `site/src/forms.js` and `site/src/form-guides.json`. Pages are rendered with Poppler at 216 dpi and stored as lossless WebP files under `site/public/forms`. The build copies only the listed pages. The guided text covers selected fields, not every line of the form.

## Ask Pip

Hints, worked examples, quizzes and lesson lookup run locally. Save a reply explicitly to keep it in the Notebook. The conversation itself is held in page memory. Do not submit personal data or real client details. Use the cited source to check any AI response.

For typed questions Pip checks for an already available browser language model. When unavailable, the hosted site uses `site/api/pip.js` to rebuild context from public lesson IDs and recent chat. The plain local static server does not run Vercel Functions. When AI is unavailable, Pip returns a labeled passage or hint from the course.

For hosted AI, configure `OPENROUTER_API_KEY` as a production secret in The Tax Rebel’s Vercel project and redeploy. Pip uses the free router. Without that setting the handler checks for an eligible zero-priced model through Vercel AI Gateway. See [the reader review](records/06-reader.md) for the verification boundary.

## Sources and Scope

The course uses original explanations, study visuals and practice questions. Lessons identify the tax year and cite the study references, IRS materials and regulations used to develop them.

Initial study references for the 2026–2027 cycle, all by Richard D. Edward (2026)

- *Enrolled Agent Exam Study Guide, Part 1 – Individuals*
- *Enrolled Agent Exam Study Guide, Part 2 – Businesses*
- *Enrolled Agent Exam Study Guide, Part 3 – Representation*

This independent study project is for exam preparation. It has no affiliation with the IRS.

## Browser Verification

With the local course running on port 4317 and Playwright with Chromium available, run `node tests/browser.cjs`. If Playwright is installed elsewhere, set `PLAYWRIGHT_PATH` to the package directory. The script uses a clean browser context and checks both display widths, lesson routes, study plans, cases, form zoom and hints, exam breaks, saved answers and score filters. The regular `npm test --prefix site` suite does not require a browser.
