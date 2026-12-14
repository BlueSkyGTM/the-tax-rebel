# Full lesson format

Each lesson lives in its own file, `<part>.<unit>.<number>.js`, and default-exports one object with named fields. Add the file to `index.js` to publish it. A full lesson replaces any older positional lesson with the same ID.

`tests/full-lessons.test.mjs` fails the build if a lesson drops below the standard below.

| Field | What it holds | Standard |
| --- | --- | --- |
| `id`, `title` | `'3.7.1'` and the lesson title in title case | Required |
| `lead` | One or two sentences in the serif lead | Required |
| `exam` | Why it's on the exam: part, domain and the kind of question it appears as | Required |
| `recall` | The Quick Review summary | Required |
| `focus` | The driving question shown above the quiz button | Required |
| `terms` | `[term, plain-language definition]` pairs. They also feed the Glossary | At least 4 |
| `sections` | `{ heading, body: [paragraph, ...] }`. The visual appears after the first one | At least 4 |
| `graphic` | The Quick Review visual: `{ title, caption, flow: [[button, text], ...] }` or `{ title, caption, head, rows }` | Required |
| `rules` | `{ title, caption, rows: [[rule, 2025 amount or date, sourceKey], ...] }` | At least 5 rows, every row sourced |
| `examples` | `{ title, kind, setup, steps: [[step, what to do, result], ...], answer }` | At least 2, each with 3 or more steps |
| `traps` | `{ text, question }`, where `question` is the index of the practice question that tests the trap | At least 3 |
| `questions` | `{ prompt, answers: [4], correct, why, hint, cite, type, difficulty }` | At least 12 |
| `sources` | `{ key: [name, url] }` on irs.gov or law.cornell.edu. `cite` and rule rows use these keys | Required |

Question `type` is one of `recall`, `calculation`, `except` or `scenario`. `difficulty` is `1` (recall), `2` (apply) or `3` (exam twist).

Before a lesson goes live, check every dollar amount, threshold and date against the cited IRS source for tax year 2025, and write the text in your own words.
