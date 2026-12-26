export default {
  terms: [
    ['American Opportunity Credit (AOTC)', 'A partially refundable education credit for eligible students in the first four years of postsecondary education.'],
    ['Lifetime Learning Credit (LLC)', 'A nonrefundable education credit based on qualified expenses for eligible postsecondary courses, with a per-return limit.'],
    ['Qualified Education Expenses', 'Tuition, fees, and other costs that meet the specific credit’s rules after coordination with aid and other benefits.'],
    ['Eligible Student', 'A student who satisfies the enrollment, program, prior-year credit, and other requirements for a particular education benefit.'],
    ['Modified Adjusted Gross Income (MAGI)', 'AGI with specified additions used to apply education credit income phaseouts.'],
  ],
  sections: [
    [
      1,
      'Assign Expenses and the Claimant',
      'Start a separate education expense record for each student. Reconcile Form 1098-T with tuition statements, payments, required course materials, scholarships, grants, refunds, and student account records. A Form 1098-T is a starting document rather than a complete list of qualified expenses. Determine which costs were paid during the year and whether tax-free aid or another tax benefit already used those same costs.',
      'If a parent claims the student as a dependent, the parent generally claims the education credit, including eligible expenses treated as paid by the student. If no one claims the student, the student may claim the credit if otherwise eligible. Student loan proceeds can fund qualified expenses because repayment is not tax-free aid. Allocate restricted scholarships according to their terms and avoid using one expense for multiple credits or tax-free education distributions.',
      'The American opportunity credit and lifetime learning credit cannot both be claimed for the same student in the same year. A household may use different credits for different students, provided the requirements are met for each. Required books and course materials can qualify for AOTC even when purchased from an off-campus seller. LLC materials generally must be paid to the institution as a condition of enrollment or attendance. Apply each credit’s rules separately.',
    ],
    [
      2,
      'Calculate the American Opportunity Credit',
      'AOTC generally requires an eligible student enrolled at least half-time for an academic period in a program leading to a degree or other recognized credential. The student must not have completed the first four years of postsecondary education before the tax year, and the credit cannot have been claimed for that student in four prior tax years. A qualifying drug felony conviction also prevents eligibility. Check the student’s record, not just current school status.',
      'The credit is 100% of the first $2,000 of adjusted qualified expenses plus 25% of the next $2,000. This creates a maximum $2,500 per eligible student before the income phaseout. Up to 40% of the allowable credit may be refundable, subject to restrictions, including special rules for certain claimants under age 24. The remaining part is nonrefundable and limited by tax liability. Calculate the tentative amount before applying MAGI.',
      'For 2025, AOTC phases out for eligible nonjoint returns from $80,000 to $90,000 MAGI and for joint filers from $160,000 to $180,000. Inside the range, multiply the tentative credit by the fraction of phaseout room remaining. For example, a single filer at $86,000 has 40% of the range left, so a $2,500 tentative credit becomes $1,000. Apply refundability rules to the reduced amount, not the original tentative credit.',
    ],
    [
      3,
      'Compare the Lifetime Learning Credit',
      'The LLC is 20% of up to $10,000 of qualified expenses per return, so its maximum is $2,000 for all students combined. It can cover undergraduate, graduate, professional degree, and job-skills courses at an eligible institution. There is no four-year limit or half-time enrollment requirement. The credit is nonrefundable, so it cannot create a refund beyond tax payments and other refundable credits.',
      'Both credits use the same 2025 MAGI phaseout ranges: $80,000 to $90,000 for eligible nonjoint returns and $160,000 to $180,000 for joint returns. Married filing separately taxpayers cannot claim either credit. A taxpayer must generally have a timely taxpayer identification number and meet the filing requirements. Use Form 8863 to calculate the credit and separate refundable AOTC from nonrefundable education credit amounts.',
      'The per-student AOTC maximum and per-return LLC maximum create different household calculations. Two graduate students with $8,000 each do not produce a $3,200 LLC because the $10,000 expense cap applies once per return. A first-year student and a graduate student may support different credits, but expenses and aid must be allocated student by student. Keep records for the academic period, payment date, student eligibility, and credit history.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Calculate AOTC After a Scholarship',
        kind: 'The Basic Case',
        setup: 'A first-year student meets all AOTC requirements and has $3,200 of otherwise qualified expenses. A scholarship restricted to tuition pays $1,000 of those expenses. Assume no income phaseout.',
        steps: [
          ['Subtract restricted aid', 'Use only expenses not covered by the scholarship.', '$3,200 − $1,000 = $2,200'],
          ['Apply the first tier', 'The first $2,000 qualifies at 100%.', '$2,000'],
          ['Apply the second tier', 'Twenty-five percent of the remaining $200 qualifies.', '$200 × 25% = $50'],
          ['Add both tiers', 'Combine the two amounts.', '$2,000 + $50 = $2,050'],
        ],
        answer: 'The tentative AOTC is $2,050 before any MAGI phaseout or refundable-credit limitation.',
      },
    ],
    [
      3,
      {
        title: 'Apply the Education Credit Phaseout',
        kind: 'Exam Twist',
        setup: 'A single parent has $86,000 MAGI and one eligible student with a $2,500 tentative AOTC. Assume the expenses and student meet all requirements.',
        steps: [
          ['Find the phaseout interval', 'The nonjoint range is $80,000 to $90,000.', '$10,000 total range'],
          ['Calculate remaining room', 'Subtract MAGI from the upper limit.', '$90,000 − $86,000 = $4,000'],
          ['Determine the percentage', 'Divide remaining room by the range width.', '$4,000 ÷ $10,000 = 40%'],
          ['Reduce tentative credit', 'Apply the remaining percentage.', '$2,500 × 40% = $1,000'],
        ],
        answer: 'The allowable AOTC is $1,000 before separating refundable and nonrefundable portions and applying other limits.',
      },
    ],
  ],
  rules: [
    ['AOTC expense tiers', '100% of first $2,000 and 25% of next $2,000', 'p970', '100% of the first $2,000 of qualified education expenses, plus 25% of the next $2,000'],
    ['AOTC maximum', 'Up to $2,500 per eligible student', 'p970', 'The maximum amount you can claim is $2,500 for each student who qualifies you for the AOTC.'],
    ['Refundable AOTC share', 'Up to 40% of allowable AOTC, subject to restrictions', 'f8863', 'Multiply line 7 by 40% (0.40).'],
    ['LLC expense cap and rate', '20% of up to $10,000 per return', 'f8863', 'Enter the smaller of line 10 or $10,000. Multiply line 11 by 20% (0.20).'],
    ['Nonjoint MAGI upper limit', '$90,000 for eligible nonjoint filers', 'f8863', 'Enter $90,000 if single, head of household, or qualifying surviving spouse.'],
    ['Joint MAGI upper limit', '$180,000 for joint filers', 'f8863', 'Enter $180,000 if married filing jointly.'],
  ],
  questions: [
    { prompt: 'What is the maximum tentative AOTC per eligible student before income phaseout?', answers: ['$2,500', '$2,000', '$4,000', '$1,000'], correct: 0, why: 'The AOTC formula reaches $2,500 when adjusted qualified expenses are at least $4,000.', hint: 'It combines a full first tier and a quarter of the second tier.', cite: 'p970', type: 'recall', difficulty: 1 },
    { prompt: 'What is the maximum lifetime learning credit for all students on one return before phaseout?', answers: ['$2,000', '$2,500 per student', '$4,000', '$10,000'], correct: 0, why: 'The LLC is 20% of up to $10,000 of expenses per return.', hint: 'Apply the per-return expense cap.', cite: 'f8863', type: 'recall', difficulty: 1 },
    { prompt: 'What portion of AOTC may be refundable before special claimant restrictions?', answers: ['Up to 40%', 'All of it', 'Up to 20%', 'None'], correct: 0, why: 'Form 8863 calculates the refundable portion as 40% of the allowable AOTC.', hint: 'It is less than half of the credit.', cite: 'f8863', type: 'recall', difficulty: 1 },
    { prompt: 'All of these can qualify for the AOTC except:', answers: ['A student who completed the first four years before the year', 'An eligible half-time student in a credential program', 'Required books purchased off campus', 'A qualifying first-year student with eligible tuition'], correct: 0, why: 'The AOTC is unavailable if the student completed the first four years of postsecondary education before the tax year.', hint: 'Review the prior education history.', cite: 'p970', type: 'except', difficulty: 2 },
    { prompt: 'All of these education credit statements are correct except:', answers: ['Both credits for the same student', 'LLC can cover job-skills courses', 'LLC is nonrefundable', 'MFS cannot claim either credit'], correct: 0, why: 'The taxpayer cannot claim both AOTC and LLC for the same student in the same year.', hint: 'Choose one credit for each student.', cite: 'p970', type: 'except', difficulty: 2 },
    { prompt: 'An eligible student has $1,900 tuition and $500 required books. What is the tentative AOTC?', answers: ['$2,100', '$1,900', '$2,400', '$480'], correct: 0, why: 'The first $2,000 yields $2,000, and 25% of the remaining $400 yields $100.', hint: 'Required books count; apply both tiers.', cite: 'p970', type: 'calculation', difficulty: 2 },
    { prompt: 'Two eligible graduate students each have $8,000 expenses. What is the maximum LLC before phaseout?', answers: ['$2,000', '$3,200', '$4,000', '$1,600'], correct: 0, why: 'The $10,000 expense cap is once per return; 20% of $10,000 is $2,000.', hint: 'The limit applies to the return, not each student.', cite: 'f8863', type: 'calculation', difficulty: 2 },
    { prompt: 'A single filer has $86,000 MAGI and a $2,500 tentative AOTC. What remains after phaseout?', answers: ['$1,000', '$2,500', '$1,500', '$500'], correct: 0, why: '$4,000 of the $10,000 phaseout range remains, or 40%; 40% of $2,500 is $1,000.', hint: 'Calculate remaining range first.', cite: 'f8863', type: 'calculation', difficulty: 3 },
    { prompt: 'A parent claims a dependent student and pays eligible tuition. Who generally claims the education credit?', answers: ['Parent who claims the dependent', 'The student automatically', 'The school', 'Both parent and student'], correct: 0, why: 'When the parent claims the student as a dependent, the parent generally claims the education credit.', hint: 'Follow the dependency claim.', cite: 'p970', type: 'scenario', difficulty: 2 },
    { prompt: 'A student has $4,000 eligible expenses but was claimed for AOTC in four prior tax years. What is the likely result?', answers: ['AOTC barred after four prior claims; LLC may remain', 'The student automatically gets $2,500 AOTC', 'The student can claim both credits', 'The student must use the LLC as refundable'], correct: 0, why: 'The AOTC is limited to four tax years per eligible student; LLC has no four-year limit.', hint: 'Check prior claims, not only school years attended.', cite: 'p970', type: 'scenario', difficulty: 2 },
  ],
  sources: {
    p970: ['Publication 970 · Tax Benefits for Education (2025)', 'https://www.irs.gov/pub/irs-prior/p970--2025.pdf'],
    f8863: ['Form 8863 · Education Credits (2025)', 'https://www.irs.gov/pub/irs-prior/f8863--2025.pdf'],
  },
}
