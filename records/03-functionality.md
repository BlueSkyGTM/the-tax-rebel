# Functionality, persistence and scoring

Reviewed December 24, 2026 in clean Playwright Chromium contexts at http://127.0.0.1:4318/. Used the browser clock to test midnight, scheduled breaks and exam expiry.

## Findings and fixes

- **Two-tab answer mismatch.** With Study Profile open over question 1 in one tab, advancing in the other tab left question 1 visible when the dialog closed. The first tab then applied a choice to question 2. Dialogs now defer the refresh until close. Practice actions also check that the displayed set still matches the saved one.
- **Question of the Day.** An alimony question left open overnight silently graded the selected answer against a car-interest question. When the date or prompt changes, the page now refreshes the question and asks for a fresh answer. It records no answer or missed question for the stale click.
- **Study plan.** A new Part 3 plan opened Part 1 from Start studying. The home page now resumes an unfinished lesson in the active plan or starts its first unfinished lesson. A completed plan leads to practice. An in-progress set still takes priority.
- **Exam break.** An automatic return from break rebuilt a case open on another screen and lost the amount being typed. The clock now resumes in the background without replacing the case. A return after both break and exam deadline submits the set immediately.

## Verification

Rechecked the four scenarios against the built site. The second tab showed the current question after closing Study Profile. A stale daily click left storage empty, then a fresh answer persisted after reload. A Part 3 plan reopened at lesson 3.1.1 and advanced to 3.1.2 after completion. Notes containing angle brackets survived a reload in Notebook. A case retained the typed amount across automatic break expiry and advanced to step 2 after submission and reload.

Question selection and flag state persisted across reload. An exam retained five minutes of break after a reload, supported early and automatic resumption, and disabled Previous at both locked boundaries. Two timeout scenarios each produced one 0/85 result at 12,600 active seconds. Selecting the keyed answer for all 100 Part 1 items gave 85/85, 100% accuracy and 100 correct explanations after reload. This verifies scoring against the supplied keys. The audit did not independently validate tax rules or test other browser engines.
