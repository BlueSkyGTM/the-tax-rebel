# Lesson reader and Pip · December 24, 2026

[Before this change](https://github.com/BlueSkyGTM/the-tax-rebel/tree/course/pre-pip-2026-12-24) the full lesson permanently displayed a note editor, a prompt panel, multiple callouts, scenario buttons and a miniature IRS form. Raymond wanted the reading rhythm and tools of Pipelines & Patterns while retaining the stronger visual treatment of The Tax Rebel.

## Reader decisions

- Keep one reading column. Put Notes, Sources and Ask Pip on a sticky toolbar. Keep the chapter list a click away. Preserve the serif headings, mint accents, comparison tables and residency calculator.
- Move the exam warning to Quick review. Pair each comparison label with its outcome in an expandable list so readers can compare all outcomes together. Leave the worked example and self-check in order.
- Allow a learner to look up the first occurrence of selected glossary terms and highlight a passage within a paragraph. Store exact text and offsets. If the original passage changes, keep the saved quote in Notes and skip painting it over unrelated text.
- Rank sources by lesson-specific citations, promote a pinned edition where available, and separate the form step from supporting rules. Collapse chapter material. The Social Security lesson now starts with Publication 915. Its module also covers capital gains, which made a chapter-wide starting point misleading.

## Guided forms

The original image and hint asked for no response. Each of the 111 guided stops now has a concrete prompt, two answer options in randomized order and feedback. Zoom and page controls preserve the connection to the blank form. Learners can inspect the original PDF, retry, or ask Pip about the exercise. These checks sit outside the scored bank.

Examples include subtracting payments on [Form 4868](https://www.irs.gov/pub/irs-pdf/f4868.pdf), distinguishing the deductible rental loss on [Schedule E](https://www.irs.gov/pub/irs-prior/f1040se--2025.pdf), and separating guaranteed payments on [Schedule K-1](https://www.irs.gov/pub/irs-prior/f1065sk1--2025.pdf). Opening a hint no longer writes it into the Notebook.

## Pip and privacy

The existing Pip service returned HTTP 502 in the initial check. Its protected OpenRouter key belongs to the original project and was not copied. The tax course has its own endpoint. Questions can use a browser model already installed, then a hosted service, then course-authored help. The server accepts lesson, section, form and question identifiers. It reconstructs lesson text rather than trusting a supplied page or notebook. Only recent typed conversation is included. The application does not log prompts, responses or credentials. External services may retain chat. The client warns against entering taxpayer details.

The deployed [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) request returned HTTP 403 with a payment-method requirement even for the zero-priced model. No billing changes were made. The project can use [OpenRouter’s free router](https://openrouter.ai/openrouter/free) when a project-specific server key is supplied. Built-in coaching, quizzes, saved replies and passage lookup remain available without hosted inference.

## Checks

The production build and 27 automated tests passed. Chromium checks at 360 and 1200 pixels covered all 137 lesson routes, the three case studies, notes after reload, highlight removal, glossary, source grouping, practice and score review. A separate pass opened all 111 form tasks at both widths and checked image decoding, highlighted regions, answers, retries and overflow. The browser suite uses controlled responses for provider success and failure to test text safety and local recovery. Hosted generation and an installed on-device language model have not been verified with live answers. These checks establish interface behavior, not professional review of each tax example.
