# The Tax Rebel: An Enrolled Agent Blueprint

A free, self-paced course in development for the Enrolled Agent Special Enrollment Examination (SEE).

**Local pilot** · The roadmap covers all three parts. Nine lessons offer full readings, quick reviews and original study visuals, including the seven topics in Part 1’s opening unit. The remaining chapters are marked as planned. Practice sets draw from 27 original questions and 14 additional scenarios across five of those questions.

## Run Locally

Use Node.js 22 or newer, npm and Python 3. From the repository root, run the following commands.

```sh
npm ci --prefix site
npm test --prefix site
npm start --prefix site
```

Open [the local course](http://127.0.0.1:4317/). Keep using the same address and browser profile to retain your progress. The server only exposes the built files under `site/dist`.

Progress, notes, saved lessons, guided study hints, quiz sessions, attempt history and missed questions are stored in this browser. Clearing site data removes them. Sign-in, cross-device sync and live AI tutoring are planned. No API keys are required for this version.

## How You'll Study

Work through an example and try the three-question quiz at the end of a lesson. After submission, review the explanations and follow links to the supporting IRS guidance. A missed question enters the review queue. Correct answers on scheduled reviews advance through intervals of 1, 3, 7 and 14 days. Another miss restarts the sequence.

| Part | Focus | Example question |
| --- | --- | --- |
| 1 · Individuals | Filing status, dependents, income, deductions and credits | Which facts change a taxpayer’s filing status? |
| 2 · Businesses | Business entities, expenses, basis and distributions | How does a distribution affect a partner’s basis? |
| 3 · Representation, Practices and Procedures | Practice before the IRS, authorizations, examinations and appeals | What can a representative do under a given authorization? |

Use Quick Quiz for five questions or Timed Practice for ten questions at exam pace. Custom sets let you choose a part and length. New sets favor unseen material and rotate scenarios. Answer choices stay in the same order when you resume. Scheduled reviews bring back the exact question you missed. The timer continues when you leave the page. Results are raw practice scores. Full simulated exams are planned.

## Guided IRS Forms

Select a form after the worked example to enlarge the highlighted field, zoom, compare related forms or open the original IRS PDF. These are read-only previews of public blank forms. Study hints use the lesson, form, PDF page and highlighted area. No tax information is collected. A form hint is saved to the local Notebook when opened.

The edition manifest in `site/src/form-editions.json` pins the source URL, page count and original PDF checksum. For each cycle, confirm the exam cutoff, verify the edition and review all field references in `site/src/forms.js`. Pages are rendered with Poppler at 216 dpi and stored as lossless WebP files under `site/public/forms`. The build copies only the listed pages. The guided text covers selected fields, not every line of the form.

## Sources and Scope

The course uses original explanations, study visuals and practice questions. Lessons identify the tax year and cite the study references, IRS materials and regulations used to develop them.

Initial study references for the 2026–2027 cycle, all by Richard D. Edward (2026)

- *Enrolled Agent Exam Study Guide, Part 1 – Individuals*
- *Enrolled Agent Exam Study Guide, Part 2 – Businesses*
- *Enrolled Agent Exam Study Guide, Part 3 – Representation*

This independent study project is for exam preparation. It has no affiliation with the IRS.
