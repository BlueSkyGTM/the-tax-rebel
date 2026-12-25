export default {
  terms: [
    [
      'Equivalent Hearing',
      'A hearing requested after the CDP deadline but within 1 year. Appeals considers the same issues, but levy is not stopped and court review is not available.',
    ],
    [
      'Collection Appeals Program (CAP)',
      'A fast Appeals review of a lien, levy, seizure or installment agreement action, requested on Form 9423. Its decision binds both sides.',
    ],
    [
      'Notice of Determination',
      'Appeals’ written decision after a timely CDP hearing. It starts a 30-day window to petition the Tax Court.',
    ],
    [
      'Underlying Liability',
      'The existence or amount of the tax itself, as opposed to how the IRS is collecting it.',
    ],
    [
      'Collection Alternative',
      'A proposal such as an installment agreement, offer in compromise or currently not collectible status raised in place of enforced collection.',
    ],
  ],
  sections: [
    [
      1,
      'Which Envelope Starts the Deadline?',
      'Two letters can refer to the same debt and carry different rights. A CP504 is a warning of intent to levy. Look for express notice of the right to a Collection Due Process hearing on a Letter 1058, LT11 or CP90. A Letter 3172 concerns the filing of a Notice of Federal Tax Lien. Match the tax periods and the action on each letter. An earlier lien hearing for one year does not dispose of a later levy hearing for that year.',
      'For a lien, start at the actual public filing date. Mark the next five business days, skipping weekends and legal holidays. The following 30 days are calendar days. Sending the letter early does not shorten the statutory period. For a levy hearing, count from the date of the qualifying notice, even when the client left it unopened. Use the printed request date as a check and investigate any discrepancy immediately.',
      'Ordinarily the taxpayer can seek review before a levy. A state tax refund levy or a jeopardy levy can come first, with a hearing opportunity afterward. Record what was already taken. A request to release an existing levy and a request to review the proposed collection action can require different steps.',
    ],
    [
      2,
      'What Can Appeals Change?',
      'Start the letter with the result the client wants. A worker who admits the tax but cannot keep up with a levy can offer a realistic monthly payment and document income, housing, transportation and medical costs. A worker disputing the assessment needs the earlier examination record. If the client received a statutory notice of deficiency but let the petition window close, declining to act did not erase that opportunity. For example, keep the deficiency notice and the delivery record with the appeal file.',
      'Appeals checks whether the IRS met the legal and procedural requirements, considers properly raised issues and weighs efficient collection against unnecessary intrusion. A general objection gives the officer little to evaluate. Compare the expected recovery from the proposed levy with the supported alternative. If the client needs the vehicle for work, show what selling it would do to future earnings and payments.',
      'Keep the request and the evidence of mailing together. Sending a financial statement alone can support a proposed payment plan while leaving the hearing deadline unprotected. When authority is limited to one year, check the authorization before including a second period in a representative’s request.',
    ],
    [
      3,
      'Which Route Is Still Open?',
      'For a late request, expressly ask for an equivalent hearing. For a levy, use the one-year period from the notice date. For a lien, measure the year from the end of the five-business-day period following filing. Ask Collection whether it will hold action voluntarily. An equivalent hearing alone neither stops the collection clock nor creates the ordinary statutory levy bar. Its decision letter generally carries no right to petition the Tax Court. If the dispute is whether the original request was actually timely, preserve the envelope and proof of filing.',
      'CAP can reach proposed or actual levies, liens, certain denials of lien remedies, seizures before sale and installment agreement decisions. It addresses the collection action. It cannot redetermine the underlying tax. A CAP decision generally binds both sides without its own judicial appeal. Do not let a separate CDP deadline expire while waiting for a quicker CAP conference.',
      'The procedure changes for a rejected installment agreement. Contact the office in the rejection letter and appeal within 30 days. A rejection from a revenue officer requires a written request, preferably Form 9423. The ordinary manager-conference sequence for a proposed levy is a poor calendar for this dispute. If the client faces immediate economic harm, also consider assistance from the Taxpayer Advocate Service on Form 911. That request alone preserves no hearing deadline.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Count the CDP Deadline',
        kind: 'The Basic Case',
        setup:
          'Priya receives Letter 1058, a final notice of intent to levy, dated Monday, August 3, 2026. She calls you on August 20.',
        steps: [
          [
            'Identify the notice',
            'Letter 1058 is a levy CDP notice under §6330.',
            'CDP rights apply',
          ],
          [
            'Count 30 days from the notice date',
            'August 3 + 30 days.',
            'Wednesday, September 2, 2026',
          ],
          [
            'Note the fallback',
            'If she misses it, an equivalent hearing is open for 1 year.',
            'Until August 3, 2027',
          ],
          [
            'File the request',
            'Form 12153, sent to the address on the letter.',
            'Levy and the clock pause',
          ],
        ],
        answer:
          'Send a signed request to the address on the notice. A timely postmark by September 2 preserves the ordinary pre-levy hearing and potential judicial review. Keep the dated mailing record.',
      },
    ],
    [
      3,
      {
        title: 'Appeal a Rejected Payment Plan',
        kind: 'Choosing CAP',
        setup:
          'A revenue officer rejects Omar’s proposed installment agreement in a letter dated Wednesday, September 9, 2026. No CDP notice has been issued.',
        steps: [
          [
            'Pick the route',
            'No CDP notice, and the dispute is about an installment agreement.',
            'Collection Appeals Program',
          ],
          ['Count the deadline', 'September 9 + 30 days.', 'Friday, October 9, 2026'],
          [
            'Set expectations',
            'Appeals decides quickly. The result binds both sides.',
            'No judicial appeal of CAP',
          ],
        ],
        answer:
          'File Form 9423 by October 9, 2026. Omar should keep making payments he can afford and stay current on new filings while the appeal is pending.',
      },
    ],
  ],
  rules: [
    ['Lien notice', 'Within 5 business days after filing', 's6320'],
    ['Lien hearing', '30 days after that five-business-day period', 's6320'],
    ['Levy hearing', 'Usually 30 days from the qualifying notice', 's6330'],
    ['Equivalent hearing', 'One year from levy notice or from end of lien notice period', 'p1660'],
    ['Tax Court petition', 'Generally 30 days from the CDP determination', 's6330'],
    [
      'Manager conference',
      'Notify within 2 business days and postmark Form 9423 within 3',
      'p1660',
    ],
    [
      'No manager response',
      'Follow up after 2 business days and aim for filing within 4 of request',
      'p1660',
    ],
    ['After seizure', 'Request manager review within 10 business days of seizure notice', 'p1660'],
    ['Rejected installments', 'Appeal within 30 days of rejection', 'p1660'],
  ],
  questions: [
    {
      prompt:
        'Which of these notices does NOT give the taxpayer a Collection Due Process hearing right?',
      answers: ['Letter 1058', 'LT11', 'CP504', 'Letter 3172'],
      correct: 2,
      why: 'A CP504 is a notice of intent to levy under §6331(d) but not a CDP notice. Letter 1058 and LT11 are levy CDP notices, and Letter 3172 is the lien CDP notice.',
      hint: 'One of these is a warning, not a hearing notice.',
      cite: 'p1660',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'After the IRS files a Notice of Federal Tax Lien, when must the CDP hearing request be made?',
      answers: [
        'Within 30 days after the actual lien filing',
        'Within 30 days after the five-business-day window',
        'Within 10 business days of the filing',
        'Within 1 year of the filing',
      ],
      correct: 1,
      why: 'The IRS has 5 business days to send the lien notice, and the taxpayer has 30 days after that period. The notice shows the exact date.',
      hint: 'Two periods add together.',
      cite: 'p1660',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt:
        'A levy CDP notice is dated Monday, March 2, 2026. What is the last day to request a timely CDP hearing?',
      answers: ['March 16, 2026', 'April 1, 2026', 'April 6, 2026', 'March 2, 2027'],
      correct: 1,
      why: 'The request is due within 30 days of the notice date: March 2 + 30 days is April 1, 2026. March 2, 2027 is the end of the equivalent hearing window.',
      hint: 'Count 30 calendar days from the date on the letter.',
      cite: 's6330',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'After a timely CDP hearing, how long does the taxpayer have to petition the Tax Court?',
      answers: ['10 days', '30 days', '90 days', '1 year'],
      correct: 1,
      why: 'Section 6330(d) gives 30 days from the Notice of Determination. The 90-day period belongs to notices of deficiency.',
      hint: 'Shorter than a deficiency petition.',
      cite: 's6330',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt: 'All of the following can be appealed through the Collection Appeals Program EXCEPT:',
      answers: [
        'Rejection of an installment agreement',
        'A proposed levy',
        'The amount of tax assessed after an audit',
        'A denied lien subordination',
      ],
      correct: 2,
      why: 'CAP reviews collection actions only. The existence or amount of the tax cannot be challenged in CAP.',
      hint: 'CAP is about how the IRS collects, not what is owed.',
      cite: 'p1660',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'Appeals rules against the taxpayer in a CAP case. What can the taxpayer do next in court?',
      answers: [
        'Petition the Tax Court within 30 days',
        'Sue in district court',
        'No judicial appeal of the CAP decision',
        'Request a CDP hearing on the same issue in court',
      ],
      correct: 2,
      why: 'CAP decisions bind both sides and cannot be taken to court.',
      hint: 'Speed has a price.',
      cite: 'p1660',
      type: 'scenario',
      difficulty: 1,
    },
    {
      prompt:
        'A revenue officer proposes a levy and the collection manager conference ends without agreement on Tuesday. To keep collection on hold, by when must Form 9423 be postmarked? Assume no holidays.',
      answers: [
        'Within 2 business days after the conference',
        'Within 3 business days after the conference',
        'Within 10 business days after the conference',
        'Within 30 days after the conference',
      ],
      correct: 1,
      why: 'The taxpayer must tell Collection within 2 business days and postmark Form 9423 within 3 business days after the manager conference.',
      hint: 'Two deadlines apply. The form gets the longer one.',
      cite: 'p1660',
      type: 'recall',
      difficulty: 3,
    },
    {
      prompt: 'A timely levy CDP request has which effect on the 10-year collection period?',
      answers: [
        'None',
        'It pauses through final review',
        'It restarts from the hearing date',
        'It is extended by exactly 30 days',
      ],
      correct: 1,
      why: 'A timely CDP request suspends the collection period while the hearing and any court appeal are pending. An equivalent hearing does not.',
      hint: 'Timely requests pause two things.',
      cite: 'p1660',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt:
        'The IRS seizes a client’s truck and sends a notice of seizure. Under CAP, how long does the client have to request an appeal?',
      answers: ['3 business days', '10 business days', '30 days', '1 year'],
      correct: 1,
      why: 'For a seizure, the CAP request is due within 10 business days after the notice of seizure, before the property is sold.',
      hint: 'Longer than the conference deadline, shorter than a month.',
      cite: 'p1660',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'A lien notice is filed on Monday, March 2, 2026, and the IRS mails the hearing notice that day. Assuming no holidays, what is the last day to request a lien hearing?',
      answers: ['April 1, 2026', 'April 6, 2026', 'April 8, 2026', 'March 30, 2026'],
      correct: 2,
      why: 'Five business days after March 2 ends on March 9. The 30-day window runs from the end of that period, to April 8, 2026, whenever the notice was mailed.',
      hint: 'Two counts happen in sequence. Start with business days.',
      cite: 'p1660',
      type: 'calculation',
      difficulty: 3,
    },
  ],
  sources: {
    cp504: ['Notice CP504', 'https://www.irs.gov/individuals/understanding-your-cp504-notice'],
    cdpLetters: [
      'Letters and Notices Offering an Appeal Opportunity',
      'https://www.irs.gov/appeals/letters-and-notices-offering-an-appeal-opportunity',
    ],
    hearing: ['Form 12153', 'https://www.irs.gov/pub/irs-pdf/f12153.pdf'],
    rap: ['Form 9423', 'https://www.irs.gov/pub/irs-pdf/f9423.pdf'],
    s6320: [
      '26 U.S.C. §6320 · Notice and Hearing Upon Filing of Lien',
      'https://www.law.cornell.edu/uscode/text/26/6320',
    ],
    s6330: [
      '26 U.S.C. §6330 · Notice and Hearing Before Levy',
      'https://www.law.cornell.edu/uscode/text/26/6330',
    ],
    p1660: [
      'Publication 1660 · Collection Appeal Rights',
      'https://www.irs.gov/pub/irs-pdf/p1660.pdf',
    ],
  },
}
