export default {
  terms: [
    [
      'Assessment',
      'The IRS’s formal entry of a liability on the account. This date generally starts the collection period.',
    ],
    [
      'Notice and Demand',
      'The first bill after an assessment. It states the amount owed and asks for payment. The IRS must send it within 60 days of the assessment.',
    ],
    [
      'Collection Statute Expiration Date (CSED)',
      'The date the IRS’s legal right to collect a particular assessment ends, generally 10 years after that assessment.',
    ],
    [
      'Federal Tax Lien',
      'The government’s legal claim against all of a taxpayer’s property and rights to property, including property acquired later. It arises automatically. No filing is needed for it to exist.',
    ],
    [
      'Notice of Federal Tax Lien (NFTL)',
      'The public document the IRS files, usually with a county recorder or secretary of state, to put other creditors on notice and protect the government’s priority.',
    ],
    ['Levy', 'The legal taking of property or rights to property to collect an unpaid tax.'],
  ],
  sections: [
    [
      1,
      'When Can the IRS Still Collect?',
      'Imagine two bills for the same return. The first shows the amount the taxpayer reported but left unpaid. Two years later an audit adds tax. Put each assessment on its own line. An assessment is the IRS’s formal recording of a liability. The collection statute expiration date (CSED) normally falls ten years after that entry. The later assessment has a later deadline even though both bills name the same tax year.',
      'Notice and demand ordinarily goes out within 60 days of assessment. A reminder showing the updated balance does not start a fresh ten years. A CP504 warns of levy and can precede a state refund levy. Look for separate hearing language before treating an envelope as the final pre-levy notice. For most levies that notice must give at least 30 days. Check what the IRS has already sent before telling the client there is still time.',
      'Now add the periods when the collection clock stopped. A pending installment request generally suspends it. An accepted agreement running normally does not by itself keep it suspended. A pending offer in compromise also suspends it. For a rejection, account for the 30-day protection period and any timely appeal. Mark dates on a single calendar so overlapping periods count only once.',
      'A bankruptcy stay ordinarily suspends the clock while collection is barred and adds six months afterward. A continuous absence from the United States of at least six months can also suspend it. With a timely collection hearing request, follow the matter through a final determination and any judicial review. If less than 90 days would then remain, the collection period generally runs to at least 90 days after finality. Verify the resulting dates with the account records before relying on them.',
    ],
    [
      2,
      'Which Property Is at Stake?',
      'A title company wants to close on one of two rental houses. Draw a line from the expected selling price to the senior mortgage, accepted sale expenses and remaining equity. The government can consider discharging that parcel for the value of its interest. If the owner keeps both houses and a new loan will improve collection, the lender may instead need subordination. The lender wants its priority changed even though the IRS claim stays attached.',
      'After full satisfaction the IRS generally must issue a release certificate within 30 days. A taxpayer asking to remove the record of filing can separately request withdrawal on Form 12277. Check the reason for the request, the payment history and the public record before selecting a remedy.',
      'Even a filed notice has priority exceptions. For 2025, a buyer at a casual sale may be protected on eligible household property purchased for personal use for less than $1,960. Check actual notice or knowledge of the lien or a series of sales. In contrast, a qualifying local mechanic’s lien for repairs to the owner’s occupied principal residence can have protection on a contract up to and including $9,790. Check the entire contract price, even if only a small final bill remains.',
    ],
    [
      3,
      'What Can the IRS Actually Take?',
      'Suppose a bank receives the levy at noon. Separate funds then subject to the levy from tomorrow’s deposit. The ordinary 21-day hold gives time to prove ownership or obtain a release. It does not make the bank levy continuous. For wages, identify the exempt pay amount and check each later paycheck. An installment agreement covering the liability generally requires release unless its terms provide otherwise. A levy that the IRS determines prevents an individual from meeting reasonable basic living costs must also be released.',
      'Check the asset before applying a percentage. The continuous federal payment levy can generally reach 15% of specified payments such as qualifying Social Security benefits. Ordinary brokerage assets have no comparable blanket exemption. Unemployment benefits, workers’ compensation and undelivered mail are among the statutory exemptions. For tangible property, apply the separate 2025 caps below.',
      'The small-levy protection applies at $5,000 or less to a taxpayer’s residence and to certain homes in which minor children reside. Above that amount, seizing the taxpayer’s principal residence still requires written federal judicial approval. After seizure, obtain the inventory and public sale notice. The ordinary sale window is 10 to 40 days after public notice. Proceeds first cover levy and sale expenses, then applicable tax claims. Anyone legally entitled to excess proceeds can apply for them. Real property may be redeemed within 180 days after sale by paying the required purchase amount and interest.',
    ],
  ],
  examples: [
    [
      1,
      {
        title: 'Find the Collection Deadline',
        kind: 'The Basic Case',
        setup:
          'Ana filed her 2022 return late. The IRS processed it and assessed the $9,800 balance due on May 23, 2023. Nothing has paused collection since then.',
        steps: [
          [
            'Find the assessment date',
            'Use the assessment entry on the account transcript.',
            'May 23, 2023',
          ],
          ['Add 10 years', 'The collection period runs from the assessment date.', 'May 23, 2033'],
          [
            'Check for pauses',
            'No offer, installment request, hearing, bankruptcy or time abroad.',
            'No adjustment',
          ],
        ],
        answer:
          'The IRS can collect the $9,800 until May 23, 2033. The original April 2023 due date plays no part in the calculation.',
      },
    ],
    [
      3,
      {
        title: 'Apply the Value Caps',
        kind: 'Exam Twist',
        setup:
          'Theo is an electrician. In 2025 his tools are worth $7,200 and his household furniture and personal effects are worth $9,000. A revenue officer is considering a seizure.',
        steps: [
          ['Find the tools exemption', '2025 cap for books and tools of the trade.', '$5,860'],
          ['Find the value above the cap', '$7,200 − $5,860.', '$1,340 reachable in value'],
          [
            'Find the household exemption',
            '2025 cap for fuel, provisions, furniture and personal effects.',
            '$11,710',
          ],
          ['Compare the household goods', '$9,000 is below $11,710.', 'Fully exempt'],
        ],
        answer:
          'The $2,710 unused household exemption cannot shelter the $1,340 excess in the tools category. The officer must still consider whether a sale would produce proceeds after costs.',
      },
    ],
  ],
  rules: [
    ['Notice and demand', 'Generally within 60 days of assessment', 's6303'],
    ['Collection period', '10 years from each assessment, adjusted for suspensions', 'csed'],
    ['Bankruptcy', 'Period collection is barred plus 6 months', 's6503'],
    ['Release of lien', 'Generally within 30 days of satisfaction', 's6325'],
    ['Casual sale', 'Under $1,960 for an eligible purchase', 'rp2440'],
    ['Residential repairs', 'Eligible contract of $9,790 or less', 'rp2440'],
    ['Bank levy', '21 days before surrender of covered deposits', 's6332'],
    ['Federal payments', 'Generally up to 15% of covered benefits', 's6331'],
    ['Household items', '$11,710 for the covered group', 'rp2440'],
    ['Books and tools', '$5,860 used in a trade or profession', 'rp2440'],
    [
      'Residence',
      '$5,000 small-levy protection and separate principal-home approval rule',
      's6334',
    ],
    ['Sale', 'Usually 10–40 days after public notice', 's6335'],
    ['Real estate redemption', '180 days after sale', 's6337'],
  ],
  questions: [
    {
      prompt:
        'Within how many days after making an assessment must the IRS send notice and demand for payment?',
      answers: ['10 days', '30 days', '60 days', '90 days'],
      correct: 2,
      why: 'Section 6303 requires notice and demand within 60 days after the assessment.',
      hint: 'This deadline is the IRS’s, not the taxpayer’s.',
      cite: 's6303',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'Kara’s 2023 return was due April 15, 2024. She filed it on June 3, 2024, and the IRS assessed the balance due on July 12, 2024. Absent any pause, when does the IRS’s time to collect that balance end?',
      answers: ['April 15, 2034', 'June 3, 2034', 'July 12, 2034', 'July 12, 2027'],
      correct: 2,
      why: 'Start the ten years on July 12, 2024, the date the IRS recorded the liability. The filing and due dates matter for a separate assessment calculation.',
      hint: 'Which of the three dates is an IRS act?',
      cite: 's6502',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt: 'Each of the following generally suspends the 10-year collection period EXCEPT:',
      answers: [
        'A pending offer in compromise',
        'A timely requested Collection Due Process hearing',
        'A bankruptcy automatic stay',
        'An equivalent hearing after an untimely request',
      ],
      correct: 3,
      why: 'An equivalent hearing does not suspend the collection period or bar levy. The other three do.',
      hint: 'What does a taxpayer give up by missing the 30-day window?',
      cite: 'p1660',
      type: 'except',
      difficulty: 2,
    },
    {
      prompt:
        'Dev has paid $400 a month under an approved installment agreement for 3 years. Has the agreement extended his collection deadline?',
      answers: [
        'Yes, by the full 3 years',
        'Yes, but only by 30 days',
        'No, an agreement in effect does not pause the clock',
        'No, because the agreement suspends penalties instead',
      ],
      correct: 2,
      why: 'Only the period while the request was pending (and certain rejection or appeal periods) pauses the clock. An agreement in effect does not.',
      hint: 'Separate a pending request from an approved agreement.',
      cite: 'csed',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'A bankruptcy automatic stay lasts 200 days. By how much does it extend the IRS’s collection period?',
      answers: [
        '200 days',
        '200 days plus 30 days',
        '200 days plus 6 months',
        'It does not extend the period',
      ],
      correct: 2,
      why: 'The collection period is suspended for the length of the stay plus 6 months.',
      hint: 'Bankruptcy has its own add-on period, and it is not 30 days.',
      cite: 'csed',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'A taxpayer received CP504 and has no earlier CDP notice for this period. Which property can the IRS generally levy after the warning period, with the hearing opportunity afterward?',
      answers: ['Wages', 'A state tax refund', 'A bank account', 'A principal residence'],
      correct: 1,
      why: 'The CP504 is a §6331(d) notice of intent to levy. It allows a levy on a state tax refund. Most other levies wait for the final notice with hearing rights.',
      hint: 'This notice opens one narrow kind of levy.',
      cite: 'cp504',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'An audit of Rhea’s 2021 return results in additional tax assessed on October 1, 2025. Her original 2021 balance was assessed on May 2, 2022. Absent pauses, when does the IRS’s right to collect the audit tax end?',
      answers: ['May 2, 2032', 'October 1, 2028', 'October 1, 2035', 'April 15, 2032'],
      correct: 2,
      why: 'The additional assessment starts its own 10-year period on October 1, 2025. The original balance keeps its May 2, 2032 deadline.',
      hint: 'Does a later assessment borrow the earlier date?',
      cite: 's6502',
      type: 'calculation',
      difficulty: 3,
    },
    {
      prompt:
        'Mina lived abroad continuously for 9 months while she owed a federal balance. What happens to the collection period?',
      answers: [
        'Nothing, because the IRS can still levy foreign accounts',
        'It is suspended for the 9 months she was away',
        'It is suspended only for the first 6 months',
        'It ends early because she left the country',
      ],
      correct: 1,
      why: 'A continuous absence from the United States of 6 months or more suspends the collection period for the time away.',
      hint: '6 months is the trigger, not the length of the pause.',
      cite: 'csed',
      type: 'scenario',
      difficulty: 3,
    },
    {
      prompt:
        'Which form does a taxpayer use to request withdrawal of a filed Notice of Federal Tax Lien?',
      answers: ['Form 12277', 'Form 14135', 'Form 14134', 'Form 12153'],
      correct: 0,
      why: 'Form 12277 requests withdrawal. Form 14135 applies for discharge, Form 14134 for subordination, and Form 12153 requests a hearing.',
      hint: 'Each lien remedy has its own form.',
      cite: 'lien',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'The IRS assessed Tom’s balance on March 1, sent notice and demand on March 8 and filed a lien notice on August 20. He never paid. When did the federal tax lien take effect?',
      answers: [
        'August 20, when the notice was filed',
        'March 8, when notice and demand was sent',
        'March 1, the assessment date',
        'Only when a levy is served',
      ],
      correct: 2,
      why: 'Once the tax goes unpaid after notice and demand, the lien arises and dates back to the assessment date. Filing the notice affects priority against other creditors, not existence.',
      hint: 'The lien looks back to an earlier date once its conditions are met.',
      cite: 's6321',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt: 'Once a debt is paid in full, within how many days must the IRS release the lien?',
      answers: ['10 days', '21 days', '30 days', '45 days'],
      correct: 2,
      why: 'Section 6325(a) requires release within 30 days after the debt is satisfied or becomes unenforceable.',
      hint: 'The same number appears in many collection deadlines.',
      cite: 's6325',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'A client with a filed lien notice wants to refinance her mortgage at a lower rate. The new lender insists on first position. What does subordination do?',
      answers: [
        'Removes the lien from the house',
        'Moves the new lender ahead of the IRS lien',
        'Ends the lien on all property',
        'Removes the public notice as if never filed',
      ],
      correct: 1,
      why: 'Subordination changes priority. The lien remains on the house and on everything else.',
      hint: 'Subordination is about who gets paid first, not about removing anything.',
      cite: 'p784',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'Max owes $40,000. He sells a property worth $180,000 with a $150,000 senior mortgage and $10,000 of selling costs under a certificate of discharge. About how much should the IRS receive from closing?',
      answers: ['$40,000', '$30,000', '$20,000', '$0, because discharge needs no payment'],
      correct: 2,
      why: '$180,000 − $150,000 − $10,000 leaves $20,000 for the IRS’s interest. The remaining $20,000 of debt stays subject to the lien on his other property.',
      hint: 'Subtract what comes ahead of the IRS before applying anything to the debt.',
      cite: 'p783',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'A buyer with no knowledge of a lien or a series of sales buys eligible household goods for personal use at a casual sale. In 2025, the price must be strictly below which amount for this protection?',
      answers: ['$1,960', '$5,860', '$9,790', '$11,710'],
      correct: 0,
      why: 'The 2025 casual sale amount is $1,960. $9,790 is the residential repair contract amount, and $5,860 and $11,710 are levy exemptions.',
      hint: 'It is the smallest of the 2025 collection figures.',
      cite: 'rp2440',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt:
        'Before most levies, how far in advance must the IRS send a final notice of intent to levy with hearing rights?',
      answers: ['At least 10 days', 'At least 21 days', 'At least 30 days', 'At least 60 days'],
      correct: 2,
      why: 'Section 6330 requires the final notice at least 30 days before the levy.',
      hint: 'It matches the time the taxpayer has to request the hearing.',
      cite: 's6330',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'A bank levy is received when the account holds $3,000. A $2,500 deposit arrives two days later. What does the levy reach?',
      answers: ['$5,500', '$3,000', '$2,500', 'Nothing until the 21 days pass'],
      correct: 1,
      why: 'A bank levy reaches the balance when the bank receives it. Later deposits need a new levy.',
      hint: 'Is a bank levy a snapshot or a stream?',
      cite: 'p594',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt:
        'An owner contracts for $9,800 of repairs to her occupied principal residence in 2025. She pays $7,000. Does the contractor’s otherwise qualifying mechanic’s lien pass the federal tax lien exception’s dollar test?',
      answers: [
        'Yes, the unpaid balance is $2,800.',
        'Yes, she has paid only $7,000.',
        'No, the full contract exceeds $9,790.',
        'No, repairs must cost less than $1,960.',
      ],
      correct: 2,
      why: 'The full contract price controls. The contract exceeds the 2025 ceiling by $10 even though the balance still owed is much lower.',
      hint: 'Identify the amount tested before you compare it with the limit.',
      cite: 'rp2440',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'Through the Federal Payment Levy Program, the IRS can levy up to what share of certain federal payments such as Social Security benefits?',
      answers: ['10%', '15%', '25%', '50%'],
      correct: 1,
      why: 'The Federal Payment Levy Program can take up to 15% of certain federal payments.',
      hint: 'It is a modest fixed percentage.',
      cite: 'p594',
      type: 'recall',
      difficulty: 1,
    },
    {
      prompt:
        'In 2025 a taxpayer’s furniture and personal effects are worth $14,000 in total. How much of that value is exempt from levy?',
      answers: ['$14,000', '$11,710', '$5,860', '$2,290'],
      correct: 1,
      why: 'The 2025 cap for fuel, provisions, furniture and personal effects is $11,710 in total value. The remaining $2,290 of value is not exempt.',
      hint: 'The exemption is a total for the category.',
      cite: 'rp2440',
      type: 'calculation',
      difficulty: 2,
    },
    {
      prompt: 'All of the following are exempt from levy EXCEPT:',
      answers: [
        'Unemployment benefits',
        'Undelivered mail',
        'A brokerage account',
        'Workers’ compensation',
      ],
      correct: 2,
      why: 'Investment accounts are not on the §6334 list. The other three are exempt.',
      hint: 'Which item is an ordinary financial asset?',
      cite: 's6334',
      type: 'except',
      difficulty: 1,
    },
    {
      prompt:
        'A revenue officer wants to seize a taxpayer’s principal residence for a $48,000 debt. What is required?',
      answers: [
        'Only the revenue officer’s decision',
        'Approval of the collection group manager',
        'Written federal judicial approval',
        'The taxpayer’s written consent',
      ],
      correct: 2,
      why: 'Section 6334(e) requires judicial approval to levy on a principal residence.',
      hint: 'The home gets the highest level of protection.',
      cite: 's6334',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'Real estate is sold at an IRS sale on May 1. How long does the owner have to redeem it?',
      answers: ['30 days', '60 days', '120 days', '180 days'],
      correct: 3,
      why: 'Real property can be redeemed within 180 days after the sale by paying the purchase price plus interest.',
      hint: 'The window is about half a year.',
      cite: 's6337',
      type: 'recall',
      difficulty: 2,
    },
    {
      prompt:
        'An employee under a continuous wage levy enters an installment agreement. The agreement does not say the levy continues. What must the IRS do?',
      answers: [
        'Keep the levy until the balance falls below $10,000',
        'Release the levy',
        'Reduce the levy to 15% of wages',
        'Convert it to a bank levy',
      ],
      correct: 1,
      why: 'Under §6343 the IRS must release a levy when an installment agreement is entered, unless the agreement provides otherwise.',
      hint: 'Payment arrangements and levies generally do not run at the same time.',
      cite: 's6343',
      type: 'scenario',
      difficulty: 2,
    },
    {
      prompt:
        'A wage levy is creating an economic hardship for an individual taxpayer. Which statement is correct?',
      answers: [
        'The IRS must release a levy causing economic hardship',
        'Hardship only reduces the levy by 15%',
        'Hardship releases are available only to corporations',
        'The levy must stay until the debt drops below $5,000',
      ],
      correct: 0,
      why: 'Economic hardship, meaning the inability to meet reasonable basic living expenses, is a mandatory release ground for individuals under §6343.',
      hint: 'Hardship is one of the listed release grounds.',
      cite: 's6343',
      type: 'scenario',
      difficulty: 2,
    },
  ],
  sources: {
    s6322: ['IRC §6322', 'https://www.law.cornell.edu/uscode/text/26/6322'],
    s6323: ['IRC §6323', 'https://www.law.cornell.edu/uscode/text/26/6323'],
    s6342: ['IRC §6342', 'https://www.law.cornell.edu/uscode/text/26/6342'],
    s6321: ['26 U.S.C. §6321 · Lien for Taxes', 'https://www.law.cornell.edu/uscode/text/26/6321'],
    p1660: [
      'Publication 1660 · Collection Appeal Rights',
      'https://www.irs.gov/pub/irs-pdf/p1660.pdf',
    ],
    s6330: [
      '26 U.S.C. §6330 · Notice and Hearing Before Levy',
      'https://www.law.cornell.edu/uscode/text/26/6330',
    ],
    s6303: [
      '26 U.S.C. §6303 · Notice and Demand for Tax',
      'https://www.law.cornell.edu/uscode/text/26/6303',
    ],
    csed: ['IRS Collection Periods', 'https://www.irs.gov/filing/time-irs-can-collect-tax'],
    s6503: ['IRC §6503', 'https://www.law.cornell.edu/uscode/text/26/6503'],
    s6325: [
      '26 U.S.C. §6325 · Release of Lien or Discharge of Property',
      'https://www.law.cornell.edu/uscode/text/26/6325',
    ],
    rp2440: [
      'Revenue Procedure 2024-40 · 2025 Inflation Adjustments',
      'https://www.irs.gov/pub/irs-drop/rp-24-40.pdf',
    ],
    s6332: ['IRC §6332', 'https://www.law.cornell.edu/uscode/text/26/6332'],
    s6331: [
      '26 U.S.C. §6331 · Levy and Distraint',
      'https://www.law.cornell.edu/uscode/text/26/6331',
    ],
    s6334: [
      '26 U.S.C. §6334 · Property Exempt From Levy',
      'https://www.law.cornell.edu/uscode/text/26/6334',
    ],
    s6335: ['IRC §6335', 'https://www.law.cornell.edu/uscode/text/26/6335'],
    s6337: [
      '26 U.S.C. §6337 · Redemption of Property',
      'https://www.law.cornell.edu/uscode/text/26/6337',
    ],
    s6502: [
      '26 U.S.C. §6502 · Collection After Assessment',
      'https://www.law.cornell.edu/uscode/text/26/6502',
    ],
    cp504: ['Notice CP504', 'https://www.irs.gov/individuals/understanding-your-cp504-notice'],
    lien: [
      'Understanding a Federal Tax Lien',
      'https://www.irs.gov/businesses/small-businesses-self-employed/understanding-a-federal-tax-lien',
    ],
    p784: [
      'Publication 784 · Certificate of Subordination',
      'https://www.irs.gov/pub/irs-pdf/p784.pdf',
    ],
    p783: [
      'Publication 783 · Certificate of Discharge',
      'https://www.irs.gov/pub/irs-pdf/p783.pdf',
    ],
    p594: [
      'Publication 594 · The IRS Collection Process',
      'https://www.irs.gov/pub/irs-pdf/p594.pdf',
    ],
    s6343: ['26 U.S.C. §6343 · Release of Levy', 'https://www.law.cornell.edu/uscode/text/26/6343'],
  },
}
