import { code } from './sources.js'

export default {
  terms: [
    ['Small Business Corporation', 'A domestic corporation that meets the statutory shareholder, stock, and entity requirements for S status.'],
    ['S Election', 'A corporation’s election to have the S corporation rules apply for a tax year.'],
    ['Shareholder Consent', 'The signed agreement required from each person whose consent is needed for the election.'],
    ['One Class of Stock', 'Shares with identical distribution and liquidation rights, even if voting rights differ.'],
    ['Late Election Relief', 'A procedure that may allow an otherwise eligible corporation to obtain relief for a late S election.'],
  ],
  sections: [
    [
      1,
      'Screen the Corporation and Its Owners',
      'An S election starts with an eligible domestic corporation. The corporation generally cannot have more than 100 shareholders or more than one class of stock. Permitted owners include qualifying individuals, estates, certain trusts, and specified exempt organizations. A partnership, ordinary corporation, or direct nonresident alien owner generally prevents eligibility. Count family members under the special family rule where it applies, and identify the actual tax owner when a trust or disregarded entity holds shares.',
      'Voting and nonvoting common shares can still represent one class when all shares have identical rights to distributions and liquidation proceeds. Review the charter, bylaws, state law, and binding agreements that govern those rights. A preferred right to distributions or liquidation can create a second class. A late or uneven payment alone does not necessarily change the class count if the governing provisions establish identical economic rights.',
      'Trust ownership requires a separate eligibility review. A qualifying grantor-type trust can be treated as owned by an eligible individual. A qualified Subchapter S trust generally has one current income beneficiary who makes the required election. An electing small business trust has different beneficiary and trustee-election rules. Do not count every trust beneficiary as a shareholder automatically; use the statutory and regulatory shareholder rules that match the trust type.',
    ],
    [
      2,
      'Date the Election and Collect Every Consent',
      'A corporation may file Form 2553 during the tax year before the year it wants S status to begin, or generally no later than two months and fifteen days after the intended tax year starts. For a calendar year, the ordinary date is March 15. If that date falls on a weekend or legal holiday, the deadline moves to the next business day. Short first years require a separate count from the actual beginning date.',
      'The election generally needs consent from every shareholder during the consent period. When the form is filed on or after its requested effective date, include current and former shareholders who owned stock at any time from that effective date through the filing date. A person who sold before the corporation mails the form may still need to consent. A timely envelope does not replace a missing signature.',
      'Late relief is not automatic. The corporation must meet the procedure’s requirements, including intended S treatment, reasonable cause for the late filing, prompt corrective action, consistent returns, and required shareholder statements. The usual simplified relief period is limited, and the filing must follow the current procedure. Keep the effective date, filing date, ownership history, consents, and return treatment together so the basis for relief is documented.',
    ],
    [
      3,
      'Track Revocation and Involuntary Termination',
      'A corporation can revoke its S election only when shareholders holding more than half of all outstanding shares consent. Count shares, including nonvoting shares, rather than counting people. The effective date depends on when the revocation is made and whether it specifies a permitted prospective date. A majority of shareholders by headcount can still fail if they hold half or less of the stock.',
      'S status can also terminate when the corporation stops meeting the small-business-corporation requirements, such as by admitting an ineligible shareholder or creating a second class of stock. An ownership change can end eligibility on the day the disqualifying event occurs. Track the resulting short tax periods and file the returns that correspond to the corporation’s status for each period.',
      'After a termination, a new election generally cannot take effect before the fifth taxable year beginning after the first year in which the termination became effective unless the IRS consents or an exception applies. Do not count five years from the date someone first notices the problem. Identify the first effective termination year, then apply the statutory waiting period and any relief provisions.',
    ],
  ],
  examples: [
    [
      2,
      {
        title: 'Find the Last Filing Day',
        kind: 'The Basic Case',
        setup: 'An existing calendar-year corporation wants S status beginning January 1, 2025. It has no late-election relief issue and all eligibility requirements are met.',
        steps: [
          ['Start with the normal date', 'The ordinary filing period ends two months and fifteen days after January 1.', 'March 15'],
          ['Check the calendar', 'March 15, 2025, falls on a Saturday.', 'Weekend deadline'],
          ['Move to the next business day', 'The next business day is Monday.', 'March 17, 2025'],
        ],
        answer: 'The corporation’s timely filing deadline is March 17, 2025. It still needs every required shareholder consent.',
      },
    ],
    [
      3,
      {
        title: 'Count Shares for a Revocation',
        kind: 'Exam Twist',
        setup: 'A corporation has 100 outstanding shares. Owners holding 50 shares sign a revocation, while the holders of the other 50 shares do not consent.',
        steps: [
          ['Find the required threshold', 'The statute requires holders of more than half of the shares.', 'More than 50 shares'],
          ['Count consented shares', 'Exactly 50 of 100 shares consent.', '50%'],
          ['Compare the amounts', 'Exactly half is not more than half.', 'Revocation lacks required consent'],
        ],
        answer: 'The revocation fails because exactly 50% is not more than half of the outstanding shares.',
      },
    ],
  ],
  rules: [
    ['Shareholder ceiling', 'No more than 100 shareholders', 's1361', 'does not have more than 100 shareholders'],
    ['Stock class rule', 'One class of stock; voting differences alone are disregarded', 's1361', 'shall not be treated as having more than 1 class of stock solely because there are differences in voting rights'],
    ['Election deadline', 'Preceding tax year or no later than 2 months and 15 days after start', 'i2553', 'No more than 2 months and 15 days after the beginning of the tax year'],
    ['Consent period', 'Current and former shareholders during the effective-date-to-filing period must consent', 'i2553', 'all shareholders or former shareholders who owned stock at any time during the period beginning on the effective date'],
    ['Revocation consent', 'More than one-half of outstanding shares', 's1362', 'shareholders holding more than one-half of the shares of stock of the corporation'],
    ['Re-election wait', 'Generally five taxable years after the first effective termination year', 's1362', 'may not make a new election ... for 5 taxable years'],
  ],
  questions: [
    { prompt: 'What is the general maximum number of S corporation shareholders?', answers: ['100', '75', '50', '150'], correct: 0, why: 'A small business corporation cannot have more than 100 shareholders.', hint: 'Use the statutory ceiling.', cite: 's1361', type: 'recall', difficulty: 1 },
    { prompt: 'What stock rights must be identical for shares to count as one class?', answers: ['Distribution and liquidation rights', 'Voting rights only', 'Board nomination rights only', 'Employment terms'], correct: 0, why: 'The one-class test focuses on identical rights to distributions and liquidation proceeds.', hint: 'Compare economic rights.', cite: 's1361', type: 'recall', difficulty: 2 },
    { prompt: 'How many shares must consent to revoke an S election?', answers: ['More than half of outstanding shares', 'Exactly half', 'A majority of shareholders by headcount', 'Every shareholder in all cases'], correct: 0, why: 'Section 1362 requires holders of more than one-half of the shares to consent.', hint: 'The statute uses shares, not people.', cite: 's1362', type: 'recall', difficulty: 2 },
    { prompt: 'All of these statements about S corporation stock are correct EXCEPT:', answers: ['Voting differences alone can be permitted', 'Distribution rights are relevant', 'Liquidation rights are relevant', 'Different economic preferences are always ignored'], correct: 3, why: 'Different distribution or liquidation preferences can create a second class of stock.', hint: 'The test focuses on economic rights.', cite: 's1361', type: 'except', difficulty: 2 },
    { prompt: 'All of these statements about an S election filing are correct EXCEPT:', answers: ['A former shareholder may need to consent', 'A timely filing cures any missing signature', 'The filing period depends on the effective date', 'Late relief has additional requirements'], correct: 1, why: 'A timely filing does not cure a missing shareholder consent.', hint: 'Filing date and signatures are separate requirements.', cite: 'i2553', type: 'except', difficulty: 2 },
    { prompt: 'A company has 120 individual owners, including 30 eligible family members counted together as one shareholder. How many shareholders count under this family rule?', answers: ['91', '120', '100', '30'], correct: 0, why: 'Treating 30 family members as one reduces the count by 29: 120 − 29 = 91.', hint: 'Replace the family group with a single shareholder.', cite: 's1361', type: 'calculation', difficulty: 2 },
    { prompt: 'A corporation has 100 shares outstanding. Exactly 50 shares consent to revocation. What is the result?', answers: ['The share threshold is not met', 'The threshold is met exactly', 'The revocation is automatic', 'The election ends after five years'], correct: 0, why: 'Exactly 50% is not more than one-half of the shares.', hint: 'Distinguish half from more than half.', cite: 's1362', type: 'calculation', difficulty: 1 },
    { prompt: 'One shareholder sells all shares before a delayed Form 2553 is filed, but the sale falls within the consent period. What should the corporation do?', answers: ['Obtain the former shareholder’s consent', 'Omit the former owner because they sold', 'Count only the current owners', 'File without any shareholder signatures'], correct: 0, why: 'Former shareholders who owned stock during the relevant consent period must consent.', hint: 'Look back to the effective date.', cite: 'i2553', type: 'scenario', difficulty: 2 },
    { prompt: 'Two classes of common shares have different votes but identical distribution and liquidation rights. What is the general one-class result?', answers: ['Voting differences alone do not create a second class', 'The corporation automatically loses eligibility', 'The shares must be treated as preferred stock', 'Only the voting shares can consent'], correct: 0, why: 'Differences in voting rights alone are disregarded for the one-class test.', hint: 'Separate governance rights from economic rights.', cite: 's1361', type: 'scenario', difficulty: 2 },
    { prompt: 'A corporation’s S election terminates during 2025. Absent consent or an exception, when does the general re-election waiting period end?', answers: ['After the 5-tax-year waiting period', 'Five calendar years after discovery', 'Immediately after correcting the ownership issue', 'At the end of the current month'], correct: 0, why: 'The general waiting rule runs from the first taxable year in which termination is effective.', hint: 'Start with the effective tax year.', cite: 's1362', type: 'scenario', difficulty: 3 },
  ],
  sources: {
    s1361: ['26 U.S.C. §1361 · S Corporation Defined', 'https://www.law.cornell.edu/uscode/text/26/1361'],
    s1362: ['26 U.S.C. §1362 · Election, Revocation, and Termination', 'https://www.law.cornell.edu/uscode/text/26/1362'],
    i2553: ['Instructions for Form 2553 · Election by a Small Business Corporation', 'https://www.irs.gov/instructions/i2553'],
  },
}
