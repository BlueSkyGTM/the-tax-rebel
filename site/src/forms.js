// The viewer and study hints share one source of truth. Page numbers count PDF sheets,
// including the IRS cover notice on Form 8832. Regions are percentages [x, y, width, height].
import editions from './form-editions.json' with { type: 'json' }

import guides from './form-guides.json' with { type: 'json' }
const documents = {
  ...guides.documents,
  f4868: [
    'Form 4868',
    'Extension of Time to File',
    '2025',
    [
      'Extension request, identification and individual income tax estimate',
      'Filing deadlines, interest and penalties',
      'Line instructions and payment options',
      'Mailing addresses for a paper extension request',
    ],
  ],
  f1040: [
    'Form 1040',
    'U.S. Individual Income Tax Return',
    '2025',
    [
      'Identity, filing status, dependents, income and adjusted gross income',
      'Tax, deductions, credits, payments, refund, balance due and signatures',
    ],
  ],
  f1040nro: [
    'Schedule OI',
    'Other Information for Form 1040-NR',
    '2025',
    ['Citizenship, visa status, travel dates, days in the U.S. and treaty information'],
  ],
  f1040sd: [
    'Schedule D',
    'Capital Gains and Losses',
    '2025',
    [
      'Short-term and long-term transactions and loss carryovers',
      'Net gain or loss, tax worksheets and the annual deduction limit on line 21',
    ],
  ],
  f1040sa: [
    'Schedule A',
    'Itemized Deductions',
    '2025',
    ['Medical expenses, taxes, interest, gifts, losses and total itemized deductions'],
  ],
  f1040s1a: [
    'Schedule 1-A',
    'Additional Deductions',
    '2025',
    [
      'Modified adjusted gross income, qualified tips and overtime',
      'Vehicle loan interest, enhanced senior deduction and total additional deductions',
    ],
  ],
  f8832: [
    'Form 8832',
    'Entity Classification Election',
    'December 2013',
    [
      'IRS cover notice with updated filing information',
      'Election type, prior elections and ownership',
      'Classification options, effective date and consent',
      'Late election relief',
      'General instructions and domestic default rules',
      'Classification rules and filing instructions',
      'Line instructions and late election rules',
      'Additional guidance and definitions',
    ],
  ],
  f2553: [
    'Form 2553',
    'Election by a Small Business Corporation',
    'December 2017',
    [
      'Election effective date, selected tax year and officer signature',
      'Shareholder consents and ownership information',
      'Fiscal tax year selection',
      'Qualified subchapter S trust election and late classification relief',
    ],
  ],
  f2848: [
    'Form 2848',
    'Power of Attorney and Declaration of Representative',
    'January 2021',
    [
      'Taxpayer, representatives, matters, periods and additional authorized acts',
      'Excluded acts, prior powers of attorney, signatures and representative declarations',
    ],
  ],
  f8821: [
    'Form 8821',
    'Tax Information Authorization',
    'January 2021',
    ['Designees, tax information, periods, prior authorizations and signature'],
  ],
}

const lessons = {
  ...guides.lessons,
  '1.1.1': [
    [
      'f4868',
      1,
      'Part II · Lines 4–7',
      [[49, 80, 46, 9.5]],
      'If the client files an extension today, which amount still needs attention?',
      'Compare estimated tax on line 4 with payments on line 5. Line 6 shows the unpaid balance. Line 7 shows what the client pays now. An extension to file generally leaves the payment deadline unchanged.',
    ],
  ],
  '1.1.2': [
    [
      'f1040',
      1,
      'Filing Status',
      [[5, 25, 90, 10]],
      'An unmarried parent paid exactly half the cost of the home. Can you check Head of Household?',
      'The cost test requires more than half. Check marital status and the qualifying person separately before choosing a box.',
    ],
  ],
  '1.1.3': [
    [
      'f1040',
      1,
      'Dependents · Rows 4–6',
      [[5, 43.3, 90, 7.6]],
      'Which facts about a child can you see here? Which support question is missing?',
      'Rows 4–6 record relationship, residence and student or disability information. You still need to ask whether the child provided more than half of their own support.',
    ],
  ],
  '1.1.4': [
    [
      'f1040',
      2,
      'Sign Here · Identity Protection PIN',
      [[74, 80, 21, 7.8]],
      'Both spouses received an IP PIN. Where does each one go?',
      'Look to the right of each signature. Match the six-digit PIN to the spouse it was issued to. Use the PIN for the calendar year the return is filed, even for a late return.',
    ],
  ],
  '1.1.5': [
    [
      'f1040nro',
      1,
      'Item H · Days in the United States',
      [[5, 44, 90, 3.5]],
      'Are the three entries in item H already weighted?',
      'Item H records days present by year, oldest first. Identify countable days separately. For the presence test, count all eligible 2025 days, one third of 2024 days and one sixth of 2023 days. Check both the 31-day and 183-day tests.',
    ],
  ],
  '1.1.6': [
    [
      'f1040sd',
      1,
      'Lines 6 and 14',
      [
        [5, 48.5, 90, 3.3],
        [5, 87.7, 90, 3.2],
      ],
      'Where does a prior-year loss land if part was short term and part was long term?',
      'Use the capital loss carryover worksheet first. Keep the short-term amount on line 6 and the long-term amount on line 14. The current deduction limit appears separately on page 2, line 21.',
    ],
  ],
  '1.1.7': [
    [
      'f1040sa',
      1,
      'Line 17 · Total Itemized Deductions',
      [[5, 89, 90, 3.5]],
      'Which total do you compare with the available standard deduction?',
      'Line 17 totals the deductible expenses. If the taxpayer itemizes, that amount goes to Form 1040, line 12e. Check whether the taxpayer has a choice before comparing amounts.',
    ],
    [
      'f1040s1a',
      2,
      'Parts V and VI · Lines 31–38',
      [[5, 39, 90, 25]],
      'Does the enhanced senior deduction belong in that comparison?',
      'Part V calculates the separate senior deduction. Part VI combines the additional deductions on line 38 and carries them to Form 1040, line 13b. Keep that separate from line 12e.',
    ],
  ],
  '2.1.1': [
    [
      'f8832',
      3,
      'Part I · Line 6',
      [[5, 7.5, 90, 13]],
      'An eligible domestic LLC has two members. Which option would change its default to corporate taxation?',
      'Read the domestic options on printed page 2. A two-member domestic LLC generally defaults to partnership treatment. Line 6a elects classification as an association taxable as a corporation. Check the effective date on line 8.',
    ],
    [
      'f2553',
      1,
      'Part I · Item E',
      [[5, 28.5, 90, 5]],
      'What if the owners want S status from the day the LLC starts?',
      'Item E sets the intended start of the S election. Check eligibility, timing and shareholder consents on page 2. A qualifying LLC can generally make a timely S election without a separate Form 8832.',
    ],
  ],
  '3.1.1': [
    [
      'f2848',
      1,
      'Part I · Line 3',
      [[5, 57, 90, 20]],
      'The client wants you to argue an adjustment. What limits your authority?',
      'Check the eligible representative on line 2 and the matter, form and periods on line 3. Check lines 5a and 5b for additional powers and exclusions.',
    ],
    [
      'f8821',
      1,
      'Line 3 · Tax Information',
      [[5, 38, 90, 19]],
      'The same tax years are listed here. Can the designee argue the case?',
      'Line 3 identifies the information the designee may inspect or receive. This authorization alone gives no power to represent the client.',
    ],
  ],
}
export function lessonForms(id) {
  return (lessons[id] ?? []).map(([key, page, location, regions, prompt, hint]) => {
    const [name, title, revision, pages] = documents[key]
    const edition = editions.find((item) => item.id === key)
    return {
      ...edition,
      name,
      title,
      revision,
      pages,
      focus: { page, location, regions, prompt, hint },
    }
  })
}

export function activeForm(id, key, page) {
  const form = lessonForms(id).find((f) => f.id === key)
  if (!form || !Number.isInteger(page) || page < 1 || page > form.pages.length)
    throw new Error('Form or page outside this lesson')
  return {
    id: key,
    name: form.name,
    title: form.title,
    revision: form.revision,
    url: form.url + '#page=' + page,
    page,
    pageCount: form.pages.length,
    pageSummary: form.pages[page - 1],
    focus: page === form.focus.page ? form.focus : null,
  }
}
