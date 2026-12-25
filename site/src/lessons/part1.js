export default [
  [
    "1.2.1",
    "Wages, Tips and Overtime Pay",
    "A bartender’s check can contain three kinds of pay. Separate the regular wage, the customer’s tip and the employer’s service charge before you touch Schedule 1-A.",
    "Report compensation first. Deduct eligible tips and the required overtime premium after AGI.",
    [
      ["Reconcile the Pay Stub","Start with Form W-2 box 1 for income-tax wages. Bonuses, severance and taxable fringe benefits generally belong there. Traditional 401(k) deferrals can reduce box 1 while remaining in Social Security and Medicare wages. Reconcile the differences before adding anything to the return."],
      ["Separate Tips From Charges","Report cash and charged tips, including amounts pooled with coworkers. Cash tips totaling at least $20 in a month for one employer generally require a report to that employer by the tenth of the next month. Smaller tips still count as income. A mandatory service charge paid to the worker is wages."],
      ["Calculate Two Deductions","For 2025–28, eligible voluntary tips in qualifying occupations can yield up to $25,000 per return. A self-employed worker also faces a net-income limit. For overtime, isolate the premium required by federal wage law. The ceiling is $12,500, or $25,000 jointly. Check valid employment SSNs, joint filing if married and supporting records. Keep pay statements if 2025 forms lack a breakout."],
      ["Apply the Phaseouts","For each deduction subtract $100 per full $1,000 of modified AGI over $150,000, or $300,000 jointly. Stop at zero. Both deductions flow through Schedule 1-A after AGI. Payroll taxes generally still apply."]
    ],
    ["One Shift, Three Payments","Assume an eligible server below the phaseout.",["Guest Leaves $80","Include the tip in income and test it for the tip deduction."],["Hotel Adds $80","A compulsory fee distributed as pay is ordinary wages."],["Federal Overtime Pays $45","If the regular rate is $30, the required premium is $15."]],
    "Rae files single with $158,750 modified AGI, $12,000 of qualified tips and $4,500 of time-and-a-half pay for federally required overtime. The premium is $4,500 ÷ 3 = $1,500. Eight complete increments reduce each deduction by $800. She deducts $11,200 plus $700, a total of $11,900.",
    "A weekend differential can be generous without qualifying as federally required overtime.",
    "How would your calculation change if the employer paid double time voluntarily?",
    [
      ["Which payment to an eligible server can qualify as a tip?",["Mandatory banquet charge","Voluntary card tip","Late-shift bonus","Regular hourly pay"],1,"The customer chose the amount. A compulsory banquet fee remains wages when distributed.","Who decided what to pay?"],
      ["An eligible single worker earns $27 per hour for 120 federally required overtime hours at 1.5 times regular pay. The $27 is the overtime rate. What qualifies before phaseout?",["$3,240","$1,620","$2,160","$1,080"],3,"Regular pay is $18. The premium is $9 × 120. Half the gross overtime check would overstate it.","Recover the regular rate first."],
      ["A single worker has $7,000 eligible tips and $152,999 modified AGI. What deduction remains?",["$6,800","$6,700","$7,000","$4,001"],0,"Two complete thousands reduce the amount by $200. The last $999 has no effect.","Read the rounding direction on Schedule 1-A."]
    ],
    [
      ["Qualified Overtime Compensation","The federally required premium above the employee’s regular rate that meets the deduction rules."]
    ],
    [
      ["Schedule 1-A","https://www.irs.gov/pub/irs-prior/f1040s1a--2025.pdf"],
      ["Publication 525","https://www.irs.gov/pub/irs-prior/p525--2025.pdf"]
    ]
  ],
  [
    "1.2.2",
    "Interest, Dividends and Schedule B",
    "A broker’s statement may show both ordinary and qualified dividends. Adding the two can double-count the best part of the portfolio.",
    "Trace each amount to taxable income, exempt interest or a basis adjustment.",
    [
      ["Identify the Issuer","Bank and Treasury interest generally enter federal taxable income. State and local bond interest is often federally exempt but still reported on Form 1040. Specified private activity bond interest can affect AMT. A gain on selling a tax-exempt bond is a separate transaction."],
      ["Read the Dividend Boxes","Form 1099-DIV box 1b is included in box 1a. Qualified dividends can receive capital gain rates. For common stock, generally hold the shares more than 60 days during the 121 days beginning 60 days before the ex-dividend date. Reinvested dividends still produce income and create basis in the new shares.","Count the sale date and leave out the acquisition date. Then remove days when a hedge substantially reduced the risk of loss. Suppose a shareholder held common shares for 68 days in the window but had an option to sell the same shares for eight of them. Only 60 days count. Box 1b may show a dividend that the shareholder must treat as ordinary because more than 60 days are required.","Check what period a preferred dividend covers. For a period longer than 366 days, the shareholder needs more than 90 qualifying days in the 181 days beginning 90 days before the ex-dividend date. A holder with exactly 90 days fails. A preferred dividend covering 366 days or fewer uses the ordinary holding period test."],
      ["Check Schedule B","More than $1,500 in taxable interest or more than $1,500 in ordinary dividends generally triggers Schedule B. Test each separately. Foreign accounts, certain trusts, nominee income and claiming the education savings bond exclusion can also require it. Answer Part III independently of the FBAR dollar test."],
      ["Protect the Basis Record","A nondividend distribution generally reduces stock basis until it reaches zero. The excess is capital gain. For eligible EE or I bonds redeemed for education, verify ownership, age at issue, tuition after aid, filing status and modified AGI on Form 8815."]
    ],
    ["Read the Statement","Follow the federal treatment of each receipt.",["Treasury Interest","Include in federal taxable interest."],["Municipal Interest","Report eligible exempt interest separately."],["Reinvested Dividend","Recognize the dividend and record a new purchase."]],
    "A brokerage account reports $1,260 ordinary dividends including $860 qualified. Another bank pays $1,420 taxable interest. Enter $1,260 of dividends, of which $860 may receive preferential rates, plus $1,420 interest. Neither category alone exceeds $1,500.",
    "A qualified dividend changes the rate calculation. It remains part of ordinary dividends on the income lines.",
    "Which document would you use to check a holding period the broker could not verify?",
    [
      ["A filer has $1,450 taxable interest and $1,400 ordinary dividends. No other Schedule B trigger exists. Which amount compels Schedule B?",["The $2,850 total","Interest alone","Neither category","Dividends alone"],2,"Each category has its own more-than-$1,500 test. Combining them creates a false trigger.","Compare like receipts together."],
      ["A $900 nondividend distribution arrives on shares with $650 remaining basis. What is the immediate capital gain?",["$250","$650","$900","$0"],0,"The first $650 exhausts basis. Only the remaining $250 is gain.","Reduce basis as far as zero."],
      ["An investor holds eligible common stock for exactly 60 qualifying days within the required window. How is its cash dividend treated?",["Tax-exempt interest","Qualified dividend","Return of capital","Nonqualified dividend"],3,"The common-stock rule requires more than 60 qualifying days. Exactly 60 falls short.","Pay attention to the strict inequality."]
    ],
    [
      ["Ex-Dividend Date","The date on or after which a new buyer generally loses the right to the upcoming dividend."]
    ],
    [
      ["Publication 550","https://www.irs.gov/pub/irs-prior/p550--2025.pdf"],
      ["Schedule B","https://www.irs.gov/pub/irs-prior/f1040sb--2025.pdf"]
    ]
  ],
  [
    "1.2.3",
    "IRAs, Pensions and Retirement Distributions",
    "A 1099-R shows money leaving a plan. Before treating it as income, ask how the original contributions were taxed and where the money went.",
    "Separate eligibility to contribute, deductibility, taxable distributions and additional tax.",
    [
      ["Test the Contribution","For 2025, traditional and Roth IRAs share a $7,000 limit, $8,000 at age 50 or older, generally constrained by compensation. Joint filers can use spousal IRA rules. For a covered traditional IRA contributor, deduction phaseouts are $79,000–$89,000 single and $126,000–$146,000 joint. An uncovered contributor with a covered spouse filing jointly uses $236,000–$246,000. Direct Roth contributions phase out at $150,000–$165,000 single and $236,000–$246,000 joint. Check separate-return rules."],
      ["Follow the Basis","Use Form 8606 to track nondeductible traditional IRA contributions. Allocate basis across traditional, SEP and SIMPLE IRA balances under the form’s formula. A pension with employee after-tax cost may return part of each payment tax free under the Simplified Method. Roth IRA ordering generally distributes regular contributions, conversions and then earnings. Qualified withdrawals require five tax years plus age 59½, death, disability or qualifying first-home use within the lifetime limit."],
      ["Identify the Transfer","A direct transfer avoids the ordinary 60-day rollover clock. One indirect IRA-to-IRA rollover generally applies across all IRAs per 12 months. An eligible employer-plan payout to the participant generally loses 20% to withholding. Replace that amount to roll over the entire gross payment. A Roth conversion generally taxes previously untaxed amounts."],
      ["Test Age and Deadline","Before age 59½, a taxable withdrawal generally carries 10% additional tax unless an exception applies. Qualified education expenses can protect an IRA withdrawal. Separation in or after the year of turning 55 can protect distributions from that employer’s plan. Early withdrawals of conversions have separate five-year clocks.","A traditional IRA owner turning 73 in 2025 ordinarily has until April 1, 2026 for the first required minimum distribution and December 31, 2026 for the next. No lifetime RMD applies to the original Roth IRA owner. A missed amount can cost 25%, reduced to 10% with qualifying timely correction. Check Form 5329 for relief.","Calculate each required minimum distribution (RMD) separately before deciding where to take the cash. An owner whose two traditional IRAs require $2,700 and $4,300 may withdraw all $7,000 from either IRA or split it between them. A separate 401(k) requiring $1,900 must pay its own amount. Taking $8,900 from the first IRA would still leave the full 401(k) requirement outstanding.","Separate the income on a traditional IRA withdrawal from the 10% additional tax. The first-home exception can remove the additional tax on up to $10,000 over a lifetime. A qualifying buyer generally must have had no present ownership interest in a main home in the two years ending on acquisition. Apply that test to a spouse as well. Use the money for qualifying acquisition costs by the end of day 120 after receipt.","Rae, 36, withdraws $8,000 from an entirely pretax traditional IRA. She qualifies as a first-time buyer and spends it all at closing 45 days later. She used $4,000 of the exception on a previous qualifying purchase. That leaves $6,000 protected. All $8,000 enters income and the extra tax is 10% of the remaining $2,000, or $200, absent another exception."]
    ],
    ["Where Did the Check Go?","Compare a $10,000 eligible pretax plan distribution.",["Direct Rollover","All $10,000 reaches the traditional IRA."],["Deposit Only the Check","With $2,000 withheld, only $8,000 rolls over."],["Replace the Withholding","Add $2,000 within 60 days to defer the whole amount."]],
    "At age 57, Lin leaves her employer and withdraws $16,000 from its pretax 401(k). All $16,000 is taxable. The separation exception avoids $1,600 of additional tax. Moving the funds to a traditional IRA before withdrawing would remove that specific exception.",
    "A penalty exception can leave every dollar of ordinary income intact.",
    "When might delaying a first RMD place two taxable distributions in the same return?",
    [
      ["At age 52, a worker contributes $3,200 to a traditional IRA. Assuming abundant compensation and Roth eligibility, how much regular Roth contribution room remains?",["$3,800","$4,800","$7,000","$8,000"],1,"The combined ceiling is $8,000. Both accounts use it.","Apply the age allowance once."],
      ["A retiree turns 73 during 2025 and takes her first traditional IRA RMD on March 15, 2026. What follows?",["A 25% penalty","No distribution until 2027","Another RMD by December 31, 2026","A 10% penalty"],2,"March is timely for the first RMD. The ordinary 2026 year-end deadline remains.","Keep separate distribution years on the calendar."],
      ["A 41-year-old withdraws $6,000 of fully pretax IRA funds for $6,000 eligible college costs after aid. What is taxable and what extra tax applies?",["$6,000 and $0","$0 and $600","$6,000 and $600","$0 and $0"],0,"The education exception removes the 10% additional tax. The pretax distribution remains ordinary income.","Test regular and additional taxes separately."]
    ],
    [
      ["Required Minimum Distribution","The amount a retirement account must distribute for a year under the applicable age or beneficiary rules."]
    ],
    [
      ["Publication 590-A","https://www.irs.gov/pub/irs-prior/p590a--2025.pdf"],
      ["Publication 590-B","https://www.irs.gov/pub/irs-prior/p590b--2025.pdf"],
      ["Form 5329 Instructions","https://www.irs.gov/pub/irs-prior/i5329--2025.pdf"],
      ["Publication 575","https://www.irs.gov/publications/p575"],
      ["IRA and Workplace Plan Withdrawals · Question 5", "https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs"]
    ]
  ],
  [
    "1.2.4",
    "Social Security and Government Benefits",
    "Municipal bond interest can raise taxable Social Security even when the interest itself stays exempt. Work through the benefits worksheet one step at a time.",
    "Find provisional income, apply the correct threshold and cap the result at 85% of benefits.",
    [
      ["Build the Starting Amount","Start with net Social Security or equivalent Tier 1 railroad benefits, generally box 5. Add half to other income measured under Publication 915, including tax-exempt interest. Follow the worksheet for exclusions and adjustments. Schedule 1-A deductions occur after AGI and do not change this test."],
      ["Choose the Thresholds","Single, head of household, qualifying surviving spouse and married filing separately while apart all year generally use $25,000 and $34,000. Joint filers combine both spouses and use $32,000 and $44,000. A separate filer who lived with the spouse at any time generally has zero thresholds."],
      ["Calculate the Taxable Share","Below or at the lower threshold, generally none is taxable. Within the band take the smaller of half the benefits or half the excess over the lower threshold. Above the upper threshold add 85% of the excess to the smaller of half the benefits or $4,500 ($6,000 jointly). Cap the total at 85% of benefits.","If a 2025 payment includes benefits for an earlier year, first run the regular calculation with the full payment. Then compare the lump-sum election in Publication 915. Recalculate the earlier year with its share of the payment and subtract taxable benefits already reported for that year. Add only the increase to the taxable 2025 benefits calculated without that earlier portion.","For example, the earlier year’s taxable benefits rise from $600 to $1,400. That adds $800 to this year’s $3,100 taxable benefits. If the regular method gave $5,200, electing the lower $3,900 reduces taxable income by $1,300. Report the result on the 2025 return. Leave the earlier return alone."],
      ["Sort Other Payments","Supplemental Security Income is exempt. State unemployment compensation is generally taxable federally. A state income tax refund follows the prior deduction’s actual tax benefit. A prior standard deduction ordinarily leaves no taxable refund."]
    ],
    ["Follow a Single Filer","Hold net Social Security at $20,000 and vary provisional income.",["$24,000","No taxable benefits."],["$30,000","Half of the $5,000 excess is $2,500."],["$60,000","The maximum $17,000 inclusion controls."]],
    "June receives $20,000 net benefits, $24,000 taxable pension and $4,000 exempt interest. Provisional income is $10,000 + $24,000 + $4,000 = $38,000. Taxable benefits are $4,500 + 85% × $4,000 = $7,900. The $17,000 ceiling does not bind.",
    "The 85% figure limits the income included. Ordinary rates still determine the tax due.",
    "What changes if June’s exempt interest disappears?",
    [
      ["A couple filing jointly has $28,000 net benefits and $23,000 of other income, with no adjustments. How much Social Security is taxable?",["$14,000","$5,000","$0","$2,500"],3,"Provisional income is $37,000. Half the $5,000 excess over $32,000 is $2,500.","Start by halving the benefits."],
      ["A single retiree has $8,000 net benefits and $120,000 taxable pension income. What is the maximum benefit inclusion?",["$8,000","$6,800","$4,000","$0"],1,"Even at high income, inclusion is capped at 85% of $8,000.","Apply the cap to benefits alone."],
      ["After using the standard deduction in 2024, a taxpayer receives a $500 state income tax refund and $2,000 state unemployment in 2025. How much generally enters federal income?",["$2,000","$500","$2,500","$0"],0,"Unemployment is generally taxable. The state tax produced no prior federal deduction.","Ask what the previous return deducted."]
    ],
    [
      ["Provisional Income","A measure used to determine the taxable portion of Social Security and equivalent railroad benefits."]
    ],
    [
      ["Publication 915","https://www.irs.gov/pub/irs-prior/p915--2025.pdf"],
      ["Publication 525","https://www.irs.gov/pub/irs-prior/p525--2025.pdf"]
    ]
  ],
  [
    "1.2.5",
    "Rental Property, Royalties and Pass-Through Income",
    "A landlord can have a genuine cash loss and no current deduction. Classify the activity before deciding which losses reach Form 1040.",
    "Allocate personal use first, then work through basis, at-risk and passive loss limits.",
    [
      ["Start With Schedule E","Report ordinary rentals and nonbusiness royalties on Schedule E. Substantial services for occupants or a writer’s ongoing business can point to Schedule C. Include advance rent when received. A genuinely refundable security deposit ordinarily stays out of income. Separate repairs from improvements and allocate cost between depreciable buildings and land."],
      ["Count the Days","A dwelling used as a home and rented fewer than 15 days generally produces no reportable rent or rental expense deduction. Personal use must exceed the greater of 14 days or 10% of fair rental days to count as a home. With 15 or more rental days, allocate expenses. For a home the rental deductions generally cannot create a current rental loss."],
      ["Test Participation","Most rental real estate is passive. An active participant with at least 10% ownership may use up to $25,000 against other income. Reduce the allowance by half of modified AGI over $100,000. MFS while apart all year generally halves the dollar limits. Living together at any time eliminates this MFS allowance.","A real estate professional generally needs more than 750 qualifying hours and more than half of personal service time in qualifying real property businesses. Test material participation in the rental separately."],
      ["Read the K-1","Partnership and S corporation owners may report allocated profit without receiving cash. Preserve separately stated items. Check basis and amount at risk before passive limits. Suspended passive losses generally wait for passive income or a fully taxable sale of the entire interest to an unrelated buyer."]
    ],
    ["Test an Active Landlord","Assume single status, adequate basis and risk, and no other passive income.",["$95,000 MAGI","Up to $25,000 of qualifying losses can offset wages."],["$130,000 MAGI","Subtract $15,000 from the maximum."],["$150,000 MAGI","The special allowance has reached zero."]],
    "Miles actively manages his own duplex. With $124,000 modified AGI, the $25,000 allowance falls by $12,000. From a $19,000 loss he deducts $13,000 against wages and suspends $6,000 on Form 8582.",
    "A favorable under-15-day rule requires sufficient personal use. A vacant investment house has a different result.",
    "How would passive partnership income change the amount Miles must suspend?",
    [
      ["A vacation home has 120 fair rental days and 14 personal days. Is it used as a home under this test?",["Yes, because 14 exceeds 12","No, personal use must exceed 14","Yes, any personal use counts","No, rentals must exceed 180 days"],1,"The greater threshold is 14. Personal use equals it without exceeding it.","Choose the larger threshold before comparing."],
      ["A single active landlord has $140,000 modified AGI, $12,000 rental loss, sufficient basis and risk, and no passive income. What currently offsets wages?",["$12,000","$7,000","$5,000","$0"],2,"Half the $40,000 excess reduces $25,000 to $5,000. The remaining $7,000 waits.","Compute the allowance before applying the loss."],
      ["A partnership allocates $8,000 ordinary profit to a partner who receives $2,000 cash. How much ordinary profit does the partner report?",["$8,000","$2,000","$6,000","$10,000"],0,"The K-1 allocation determines profit. The distribution generally changes basis separately.","Separate the income statement from cash movements."]
    ],
    [
      ["Active Participation","A rental owner’s meaningful management decisions that can help qualify for a special passive loss allowance."]
    ],
    [
      ["Publication 527","https://www.irs.gov/pub/irs-prior/p527--2025.pdf"],
      ["Publication 925","https://www.irs.gov/pub/irs-prior/p925--2025.pdf"],
      ["Schedule E Instructions","https://www.irs.gov/pub/irs-prior/i1040se--2025.pdf"]
    ]
  ],
  [
    "1.2.6",
    "Basis, Capital Gains and Losses",
    "A broker can supply proceeds without knowing the correct basis. Reconstruct the investment history before deciding whether the sale produced a gain.",
    "Calculate each disposition, separate holding periods and net the two groups.",
    [
      ["Build Adjusted Basis","Start with cost plus acquisition costs. Add capital improvements and subtract basis reductions such as depreciation allowed or allowable. Gain or loss equals net amount realized less adjusted basis. Report sales needing detail on Form 8949 and summarize on Schedule D."],
      ["Trace Gifts and Inheritances","Inherited capital assets generally take date-of-death fair market value and long-term treatment. For a gift worth less than the donor’s basis, use donor basis to measure gain and gift-date value to measure loss. A sale between those amounts yields neither. Donor holding time generally carries when donor basis controls."],
      ["Net in Order","Holding more than one year ordinarily makes gain long term. Combine short-term results together and long-term results together, then offset opposing signs. Individuals generally deduct net capital losses up to $3,000 against other income, $1,500 MFS. Carry excess forward with character, using short-term loss first for the annual deduction."],
      ["Check Replacement Purchases","Buying substantially identical securities within 30 days before or after a loss sale can defer the matching loss. In an ordinary taxable replacement account add it to replacement basis and carry holding time. An IRA repurchase can disallow the loss without a basis increase."]
    ],
    ["Gift Worth Less Than Cost","At transfer, donor basis was $17,000 and value was $11,000. Ignore gift tax.",["Sale for $20,000","Gain is $3,000 using donor basis."],["Sale for $14,000","The price lies between the two bases. No gain or loss."],["Sale for $9,000","Loss is $2,000 using gift-date value."]],
    "Chris sells 100 equal-basis shares for a $5,000 loss. Within 12 days he buys 40 identical shares for $3,800 in his brokerage account. Defer 40% × $5,000 = $2,000. His replacement basis becomes $5,800 and $3,000 of loss enters netting.",
    "Exactly one year is still short term. Check both dates before choosing a Form 8949 part.",
    "Which loss would remain if the replacement purchase occurred 31 days later?",
    [
      ["A single filer has $9,000 net long-term loss and $4,000 net short-term gain, with ample taxable income. What carries forward?",["$6,000 long term","$5,000 long term","$2,000 long term","$2,000 short term"],2,"Net loss is $5,000 long term. The $3,000 deduction leaves $2,000 of that character.","Offset the gains first."],
      ["Gifted stock had $21,000 donor basis and $13,000 value at transfer. It sells for $16,000. What results?",["$5,000 loss","No gain or loss","$3,000 gain","$8,000 loss"],1,"The sale fails to create gain using $21,000 or loss using $13,000.","Try both potential bases."],
      ["An heir sells inherited investment shares one month later for $4,000 above date-of-death value. Ordinary valuation applies. What results?",["Short-term gain","Tax-free proceeds","Ordinary income","Long-term gain"],3,"Inherited shares using estate valuation receive long-term treatment despite the short interval.","Identify the acquisition method."]
    ],
    [
      ["Wash Sale","A sale at a loss paired with the acquisition of substantially identical securities during the statutory window."]
    ],
    [
      ["Publication 551","https://www.irs.gov/pub/irs-prior/p551--2025.pdf"],
      ["Publication 550","https://www.irs.gov/pub/irs-prior/p550--2025.pdf"],
      ["Schedule D","https://www.irs.gov/pub/irs-prior/f1040sd--2025.pdf"]
    ]
  ],
  [
    "1.2.7",
    "Selling a Principal Residence",
    "A check from closing tells you how much cash arrived. The gain calculation asks what the buyer paid, what selling cost and how much basis remained.",
    "Compute gain first. Apply the ownership, use and frequency tests before excluding it.",
    [
      ["Rebuild the Gain","Subtract selling expenses from selling price. Compare that amount with purchase cost plus eligible improvements and acquisition costs, reduced by items such as allowable rental depreciation. Paying off mortgage principal changes cash at closing. It does not reduce gain. Loss on a purely personal home is generally nondeductible."],
      ["Check the Five-Year Window","A seller generally must own and use the home as a principal residence for at least two years each during the five years ending on sale. The periods can differ. Generally no other home-sale exclusion may have been used in the prior two years. The usual maximum is $250,000."],
      ["Test Each Spouse","For a $500,000 joint ceiling, either spouse can satisfy ownership, both must satisfy use and neither may fail the frequency test. An eligible unmarried survivor selling within two years of death may retain the higher ceiling under special rules."],
      ["Handle Exceptions Before Reporting","Qualifying work, health or unforeseen events may reduce the ceiling proportionately. Separate depreciation allowed or allowable after May 6, 1997 and allocate gain to nonqualified use under Publication 523. Post-2008 rental time before moving in can matter. Report taxable gain or a sale reported on Form 1099-S even if all gain is excluded.","For a job transfer, compare both job locations with the home being sold. One work safe harbor requires the new workplace to be at least 50 miles farther away than the old one. A move from 18 miles to 65 adds only 47 miles. At 68 miles the distance test is met. Falling short still leaves the facts and circumstances test in Publication 523.","Suppose a single owner lived in the home for all 15 months of ownership before a qualifying work move and had no previous exclusion. The shortened period gives a $250,000 × 15/24 = $156,250 ceiling. On $170,000 of gain with no other adjustments, $13,750 remains taxable. Apply the fraction to the ceiling before comparing it with the gain."]
    ],
    ["Test the Timing","Assume a qualifying work move after 18 months of ownership and use, with no earlier exclusion.",["Full Single Ceiling","Start with $250,000."],["Reduced Ceiling","18 ÷ 24 × $250,000 = $187,500."],["Gain of $160,000","The entire gain fits inside the reduced ceiling."]],
    "An eligible couple sells for $820,000, pays $41,000 selling expenses and has $255,000 adjusted basis. Gain is $779,000 − $255,000 = $524,000. With no rental issues, the $500,000 joint exclusion leaves $24,000 taxable.",
    "A partial exclusion scales the permitted ceiling. Multiplying the gain by the same percentage can understate the exclusion.",
    "If only one spouse satisfies the use test, what facts would you need to determine each spouse’s individual exclusion?",
    [
      ["Only one spouse owns the home. Both used it for three years and meet all remaining tests. What joint maximum applies?",["$500,000","$250,000","$125,000","$0"],0,"One owner is sufficient when both spouses pass use and frequency.","Compare ownership and occupancy separately."],
      ["A single seller qualifies for a reduced exclusion based on 12 months. Gain is $154,000 with no other limitations. How much remains taxable?",["$77,000","$0","$29,000","$125,000"],2,"The ceiling is half of $250,000. Subtract $125,000 from actual gain.","Scale the maximum first."],
      ["A seller receives Form 1099-S and can exclude all gain. What should happen?",["Omit the sale","Report the sale and exclusion","Deduct closing proceeds","Tax all gross proceeds"],1,"Receipt of Form 1099-S triggers reporting even if the exclusion eliminates tax.","Distinguish reporting from paying."]
    ],
    [
      ["Nonqualified Use","Certain periods after 2008 when a property was outside principal residence use that can restrict the gain exclusion."]
    ],
    [
      ["Publication 523","https://www.irs.gov/pub/irs-prior/p523--2025.pdf"]
    ]
  ],
  [
    "1.2.8",
    "Digital Assets and Virtual Currency",
    "A client can owe tax without converting a token into dollars. Every time ownership changes, establish what each party gave and received.",
    "Record the dollar value at receipt and carry that basis into the next transaction.",
    [
      ["Answer the Return Question","Every filer answers the digital asset question. Merely holding tokens, buying with dollars or moving between the owner’s wallets without paying a fee in tokens generally permits a no answer. Receiving assets for services or selling, swapping or spending them generally requires yes."],
      ["Recognize Compensation","An employee paid in tokens has wages at fair market value. A self-employed consultant generally records business receipts of the same value. Mining and staking rewards can produce ordinary income when the recipient has dominion and control. Record the valuation, units and time. Previously included value generally becomes basis."],
      ["Compute a Disposition","Treat investment tokens as property. Compare value received with adjusted basis of the units surrendered, accounting for transaction costs. Use holding period to determine character and report capital dispositions through Form 8949 and Schedule D. A token-for-token swap also establishes basis in the new holding."],
      ["Reconcile Broker Data","For 2025 covered broker sales, Form 1099-DA generally supplies gross proceeds. Do not assume basis accompanies them. Trace lots by wallet or account. Preserve timely identification evidence or determine the applicable default ordering, generally oldest units first within the wallet or account."]
    ],
    ["One Token, Two Events","Assume a consultant keeps a token as an investment after receipt.",["Paid for Services","Recognize $1,800 of business receipts and $1,800 basis."],["Spent at $2,100","Using it to buy equipment creates $300 gain."],["Exchanged at $1,400 Instead","An investment disposition produces a $400 loss."]],
    "A designer receives four equal tokens worth $2,400 total for contract work. Basis is $600 each. She sells one eight months later for $850 after fees. Record $2,400 of business revenue and a separate $250 short-term gain. The other three units retain $1,800 total basis.",
    "A transfer between your own wallets can include a separate disposition if you pay a network fee with tokens.",
    "What evidence would support the value you recorded for a payment at midnight on December 31?",
    [
      ["A taxpayer buys tokens with dollars and keeps them throughout 2025. No other digital activity occurs. How is the digital asset question answered?",["Yes, because of ownership","Leave it blank","No","Yes, because of market gains"],2,"Holding and purchases solely with ordinary currency generally permit no. Every filer still answers.","Identify whether any property was disposed of."],
      ["An investor swaps tokens with $900 basis for different tokens worth $1,350. Ignore costs. What gain arises?",["$450","$0","$900","$1,350"],0,"The swap realizes $1,350 less $900 basis. Cash is unnecessary.","Measure what came back in dollars."],
      ["A consultant includes $5,200 in receipts for a token then sells that investment for $4,600. What is the second event?",["$4,600 additional business income","$600 capital loss","$600 ordinary wage deduction","No reportable event"],1,"The previously included $5,200 supplies basis. The later investment sale has its own loss.","Which amount has already entered income?"]
    ],
    [
      ["Dominion and Control","The practical ability to sell, exchange or otherwise dispose of an asset received."]
    ],
    [
      ["Form 1040 Instructions","https://www.irs.gov/instructions/i1040gi"],
      ["Publication 550","https://www.irs.gov/pub/irs-prior/p550--2025.pdf"]
    ]
  ],
  [
    "1.2.9",
    "Gambling, Canceled Debt and Alimony",
    "A casino statement, a lender’s notice and a divorce decree raise three different income questions. Identify the controlling fact on each document.",
    "Report gambling winnings, test debt exclusions and date the divorce instrument.",
    [
      ["Keep Winnings and Losses Separate","A casual gambler reports taxable winnings, including prizes at fair market value, even without Form W-2G. For 2025, documented wagering losses can be itemized up to gambling winnings. Keep a log and receipts. Withholding is a payment against tax. It does not reduce the winnings reported."],
      ["Measure Debt Relief","A lender’s discharge of recourse debt generally creates income unless an exception or exclusion applies. Bankruptcy under Title 11 and insolvency are separate routes. Measure insolvency immediately before discharge using all liabilities less fair market value of all assets, including creditor-protected property. Limit the exclusion to that positive difference.","Use Form 982 to claim qualifying exclusions and address reduction of tax attributes. Check separate requirements for qualifying farm, real property business or principal residence debt. A foreclosure can require a distinct disposition calculation."],
      ["Read the Agreement","Qualifying alimony under a pre-2019 instrument generally is deductible by the payer and taxable to the recipient. A later modification changes that treatment if it expressly adopts the newer rules. Under instruments executed after 2018 the payer gets no deduction and the recipient generally has no income from alimony. Child support stays outside both calculations."]
    ],
    ["Compare an $8,000 Discharge","Assume no bankruptcy or other exclusion.",["Assets Exceed Debts","Generally include $8,000."],["Liabilities Exceed Assets by $3,000","Exclude $3,000 and include $5,000."],["Liabilities Exceed Assets by $12,000","Exclude the entire $8,000."]],
    "Inez has $91,000 liabilities and $70,000 ordinary assets plus a protected $15,000 retirement balance. Insolvency is $91,000 − $85,000 = $6,000. A $10,000 cancellation leaves $4,000 taxable and a $6,000 exclusion reported on Form 982.",
    "Being protected from collection does not remove an asset from the insolvency worksheet.",
    "Which document would tell you whether a modification changed the federal alimony rules?",
    [
      ["A casual gambler has $6,000 winnings and $7,500 documented losses in 2025 and itemizes. How much can be deducted?",["$7,500","$1,500","$0","$6,000"],3,"The deduction reaches the winnings ceiling. Extra losses cannot offset wages.","Use the 2025 loss rule."],
      ["A lender forgives $22,000. Immediately beforehand debts were $95,000 and total asset value was $83,000. Only insolvency applies. What is taxable?",["$12,000","$10,000","$22,000","$0"],1,"Insolvency shelters $12,000. The remaining $10,000 enters income.","Take the balance sheet snapshot before the discharge."],
      ["A 2017 instrument was amended in 2023 solely to change the payment amount. Qualifying alimony continues. What is the payer’s treatment?",["Generally deductible","Only itemized","Always nondeductible","A tax credit"],0,"The original rule survives because the amendment did not expressly adopt the new tax treatment.","Check the language of the amendment."]
    ],
    [
      ["Insolvency","The amount by which liabilities exceed the fair market value of assets immediately before debt cancellation."]
    ],
    [
      ["Publication 4681","https://www.irs.gov/pub/irs-prior/p4681--2025.pdf"],
      ["Publication 504","https://www.irs.gov/pub/irs-prior/p504--2025.pdf"],
      ["Schedule A Instructions","https://www.irs.gov/pub/irs-prior/i1040sca--2025.pdf"]
    ]
  ],
  [
    "1.2.10",
    "Adjustments to Income and Schedule 1-A",
    "Two deductions worth the same amount can affect an income-tested credit differently. Locate each deduction on Form 1040 before calculating the next limitation.",
    "Schedule 1 adjustments reduce AGI. Schedule 1-A deductions enter later.",
    [
      ["Build Adjusted Gross Income","Schedule 1 Part II includes qualifying educator expenses up to $300 per eligible educator, deductible IRA contributions, the deductible portion of self-employment tax, certain self-employed health premiums, early savings withdrawal penalties and eligible older alimony. Each has its own eligibility test."],
      ["Check Health and Education","For full-year HSA eligibility, 2025 limits are $4,300 self-only and $8,550 family including employer contributions. Eligible individuals age 55 or older can add $1,000 to their own account. Medicare enrollment generally ends contribution eligibility. Self-employed health insurance is limited by eligible earnings and months without access to qualifying subsidized employer coverage through the taxpayer or spouse.","Qualified student loan interest is capped at $2,500 per return. Phaseout ranges are $85,000–$100,000 modified AGI for eligible nonjoint filers and $170,000–$200,000 jointly. Separate filers and individuals claimable as dependents generally cannot deduct it."],
      ["Place Four Additional Deductions","Schedule 1-A covers qualified tips, overtime, personal vehicle loan interest and the senior deduction. Both standard deduction users and itemizers can qualify. For 2025–28, an eligible person age 65 or older can deduct up to $6,000, reduced by 6% of modified AGI above $75,000 or $150,000 jointly for each eligible senior. Require valid SSNs and joint filing if married."],
      ["Document Vehicle Interest","For 2025–28 check a qualifying post-2024 first-lien purchase loan, original personal use, final U.S. assembly and gross vehicle weight rating below 14,000 pounds. Record the VIN. Used cars and leases fail. The $10,000 maximum falls by $200 per $1,000 or fraction above $100,000 modified AGI, $200,000 jointly."]
    ],
    ["Trace the Return","Start with total income of $89,000.",["Schedule 1","Subtract $3,000 deductible HSA contributions."],["AGI","Use $86,000 before later deductions."],["Schedule 1-A","Additional deductions reduce taxable income farther down the return."]],
    "Both spouses are 67 and otherwise eligible with $168,000 joint modified AGI. The $18,000 excess reduces each $6,000 senior amount by $1,080. They claim $9,840 combined even if they itemize. Their AGI stays unchanged.",
    "The vehicle phaseout counts a partial $1,000. Tips and overtime count complete increments.",
    "Which expenses could change the AGI used for the medical deduction floor?",
    [
      ["A single taxpayer has $101,100 modified AGI and $4,000 eligible car interest. What remains deductible?",["$3,800","$3,780","$3,600","$4,000"],2,"Two increments reduce the deduction by $400. The second increment began at $101,001.","Check how the auto worksheet handles a fraction."],
      ["An eligible 45-year-old with self-only HSA coverage all year has $1,200 employer contributions. What regular contribution room remains?",["$4,300","$3,100","$5,500","$7,350"],1,"Employer funding uses part of the $4,300 self-only limit.","Count all funding sources."],
      ["Which otherwise allowable claim reduces AGI?",["Senior deduction","Qualified tips","Personal vehicle loan interest","Student loan interest"],3,"Student loan interest is an adjustment on Schedule 1. The other three enter on Schedule 1-A.","Look above the AGI line."]
    ],
    [
      ["Adjustment to Income","An allowable deduction used to calculate adjusted gross income before standard or itemized deductions."]
    ],
    [
      ["Schedule 1-A","https://www.irs.gov/pub/irs-prior/f1040s1a--2025.pdf"],
      ["Publication 969","https://www.irs.gov/publications/p969"],
      ["Publication 970","https://www.irs.gov/pub/irs-prior/p970--2025.pdf"],
      ["Vehicle Loan Requirements","https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers"]
    ]
  ],
  [
    "1.3.1",
    "Medical Expenses, State Taxes and Interest",
    "The first number on a receipt rarely equals the deduction. Work through each Schedule A category before comparing the total with the standard deduction.",
    "Apply the medical floor, calculate the SALT ceiling and trace how borrowed funds were used.",
    [
      ["Measure Unreimbursed Care","Include eligible medical and dental payments made in 2025 for the taxpayer, spouse and qualifying individuals. Subtract insurance and tax-free reimbursements. Deduct the excess over 7.5% of AGI. A supported relative can sometimes qualify even when the dependent gross income test fails. Exclude ordinary personal expenses and most elective cosmetic procedures."],
      ["Calculate State and Local Taxes","Choose state and local income taxes or general sales taxes. Add eligible real property and value-based annual personal property taxes. The 2025 SALT cap starts at $40,000. Reduce by 30% of modified AGI over $500,000 with a $10,000 minimum. Deduct the lesser of eligible payments or the cap.","For MFS, start the worksheet with $40,000, use a $250,000 income threshold, apply the $10,000 floor and then halve the resulting limit. The maximum is $20,000 and the floor is $5,000."],
      ["Trace Mortgage and Investment Funds","Qualifying post-December 15, 2017 acquisition debt generally has a combined $750,000 ceiling, $375,000 MFS. Older qualifying debt can use $1 million or $500,000 MFS. Home equity borrowing must buy, build or substantially improve the secured qualified home. Refinancing points generally spread over the loan term.","Investment interest generally stops at net investment income with unused interest carried forward. Including otherwise preferential qualified dividends or net capital gains by election sacrifices preferential treatment on those amounts."]
    ],
    ["Calculate the SALT Limit","A joint filer paid $45,000 of eligible taxes.",["$490,000 MAGI","The $40,000 maximum applies."],["$550,000 MAGI","Subtract $15,000, leaving $25,000."],["$620,000 MAGI","The floor protects $10,000."]],
    "Sal has $100,000 AGI and $11,800 eligible medical bills, of which insurance repaid $1,300. Net cost is $10,500. Subtract $7,500 to reach $3,000. Add $12,000 eligible state income and property tax and $5,500 qualified mortgage interest for $20,500 total itemized deductions.",
    "Using a home as collateral does not establish what the borrowed money purchased.",
    "How would a lower AGI change the deductible portion of the same medical bills?",
    [
      ["A separate filer pays $24,000 eligible SALT with $270,000 modified AGI. What is the deduction?",["$14,000","$17,000","$20,000","$24,000"],1,"Subtract 30% of $20,000 from $40,000 and halve $34,000. Starting at $20,000 would double the effective reduction.","Follow the worksheet order for MFS."],
      ["Which use of a qualifying home equity loan can produce deductible mortgage interest?",["Paying college tuition","Buying a family car","Refinancing credit card debt","Adding a room to that home"],3,"The addition substantially improves the home securing the loan. Personal spending fails this use test.","Trace where the funds went."],
      ["At $80,000 AGI a filer pays $9,000 eligible expenses and receives $2,000 insurance reimbursement. What qualifies?",["$1,000","$3,000","$7,000","$9,000"],0,"Net expenses of $7,000 exceed the $6,000 floor by $1,000.","Remove reimbursements before comparing."]
    ],
    [
      ["SALT Deduction","The itemized deduction for eligible state and local taxes after applying the statutory limit."]
    ],
    [
      ["Schedule A Instructions","https://www.irs.gov/pub/irs-prior/i1040sca--2025.pdf"],
      ["Publication 936","https://www.irs.gov/pub/irs-prior/p936--2025.pdf"],
      ["Publication 550","https://www.irs.gov/pub/irs-prior/p550--2025.pdf"]
    ]
  ],
  [
    "1.3.2",
    "Charitable Gifts and Casualty Losses",
    "A donation and a disaster both reduce a family’s resources. Each deduction starts with a different measure of that reduction.",
    "Measure the charitable benefit transferred or the uninsured loss sustained. Then apply the appropriate limits.",
    [
      ["Value the Contribution","For 2025, individual charitable contributions generally require itemizing. Confirm an eligible recipient and subtract the value of benefits received. Volunteer time has no deduction, though qualifying unreimbursed expenses can count. Long-term appreciated stock given to a public charity generally uses fair market value. Ordinary-income property usually requires a reduction for unrealized ordinary income."],
      ["Apply the Limits and Keep Proof","Cash to qualifying public charities generally has a 60% AGI ceiling. Appreciated long-term capital gain property at fair value commonly uses 30%. Other organizations and mixed gifts can change the limits. Excess contributions generally carry five years. Keep evidence for every cash gift and obtain a contemporaneous written acknowledgment for each gift of at least $250.","Noncash deductions totaling more than $500 generally require Form 8283. For property or similar items over $5,000, check qualified appraisal requirements. Publicly traded securities are a key exception."],
      ["Calculate a Personal Casualty","Generally require a loss caused by a federally declared disaster. Use the smaller of adjusted basis or the decline in fair market value, less insurance and other reimbursements. For the ordinary rule subtract $100 per event and then 10% of AGI from the net eligible loss. Use Form 4684.","Check special qualified disaster treatment before using those floors. Certain losses can receive a $500 reduction with no 10% floor. Personal casualty gains can also change the result. A qualifying disaster loss may be elected onto the preceding year’s return."]
    ],
    ["Read the Charity Receipt","A charity receives $600 from a donor.",["Pure Gift","The full $600 can qualify before limits."],["Dinner Worth $140","The potential contribution falls to $460."],["Volunteer Labor Valued at $600","The donor’s time produces no deduction."]],
    "One federally declared disaster damages a personal vehicle. Basis is $18,000 and value falls $12,000. Insurance covers $4,000. Under ordinary casualty rules at $60,000 AGI, the result is $12,000 − $4,000 − $100 − $6,000 = $1,900.",
    "Being inside a declared area does not make an unrelated loss disaster-caused.",
    "Which additional records would you request for a gift of closely held shares?",
    [
      ["An eligible public charity receives long-held listed stock worth $9,000 with $2,000 basis. Limits do not bind. What generally applies?",["$2,000 deduction","$7,000 deduction","$9,000 deduction with Form 8283","No deduction without appraisal"],2,"Long-term listed shares generally use fair value and qualify for the appraisal exception. The noncash reporting form still applies.","Distinguish information reporting from valuation proof."],
      ["A donor gives $400 cash once and keeps only a canceled check. What is missing?",["An independent qualified appraisal","A timely written acknowledgment","A signed casualty loss statement","A detailed inventory valuation"],1,"One contribution reached $250. Payment evidence alone is insufficient.","Use the threshold for each individual contribution."],
      ["An ordinary qualifying disaster causes $14,000 measured loss. Reimbursement is $3,000. AGI is $75,000. What remains after both floors?",["$3,400","$3,500","$10,900","$6,400"],0,"The uninsured loss is $11,000. One $100 reduction and $7,500 AGI floor leave $3,400.","Count events before subtracting the AGI floor."]
    ],
    [
      ["Contemporaneous Written Acknowledgment","A charity’s required written record obtained by the earlier of filing or the return due date including extensions."]
    ],
    [
      ["Publication 526","https://www.irs.gov/pub/irs-prior/p526--2025.pdf"],
      ["Publication 547","https://www.irs.gov/pub/irs-prior/p547--2025.pdf"]
    ]
  ],
  [
    "1.3.3",
    "The Qualified Business Income Deduction",
    "A Schedule C profit is the starting point for a sole proprietor. Several deductions elsewhere on the return can change the amount eligible for the 20% calculation.",
    "Adjust business income first, test taxable income thresholds and apply the overall ceiling.",
    [
      ["Identify Qualified Items","Start with net eligible domestic trade or business items from a sole proprietorship, partnership or S corporation. Exclude employee wages, reasonable S corporation compensation, partner guaranteed payments for services and most investment income. Reduce profit by allocable deductions such as the deductible portion of self-employment tax, self-employed health coverage and retirement contributions."],
      ["Choose the Calculation","For 2025 compare taxable income before the QBI deduction with $197,300 for nonjoint returns or $394,600 jointly. At or below that threshold the simplified Form 8995 generally applies. Above it use Form 8995-A. Wage and property restrictions and specified service business exclusions phase in over the next $50,000 or $100,000 jointly."],
      ["Apply the Business Limit","Above the full range, specified service trades such as accounting generally lose the business component. For other qualified businesses compare 20% of QBI with the greater of 50% of W-2 wages or 25% of wages plus 2.5% of unadjusted basis immediately after acquisition of qualified property. Take the smaller result."],
      ["Finish the Return","Address qualified business losses and carryovers. Eligible REIT dividends and publicly traded partnership income have a separate component. Check specified service limitations on PTP income. The combined deduction generally cannot exceed 20% of taxable income before QBI less net capital gain including qualified dividends."]
    ],
    ["Test an Accounting Practice","Look at a single proprietor’s taxable income before the deduction.",["$170,000","The service classification alone does not block QBI."],["$220,000","Apply the partial phase-in calculation."],["$260,000","The specified service component is fully excluded."]],
    "A consultant has $80,000 profit and $8,000 total allocable deductions. QBI is $72,000, giving $14,400 initially. Taxable income before QBI is $68,000 including $8,000 net capital gain. The overall limit is 20% × $60,000 = $12,000. That limit controls.",
    "A business can clear its wage test and still lose part of the deduction to the overall taxable income ceiling.",
    "What happens if the same consultant’s taxable income includes no net capital gain?",
    [
      ["A proprietor has $65,000 profit and $5,000 allocable deductions. Below the threshold with no other limits, what is the deduction?",["$13,000","$5,000","$12,000","$10,000"],2,"Adjusted QBI is $60,000. Multiplying unadjusted profit by 20% overstates the result.","Build QBI before applying the percentage."],
      ["Above the phase-in range, a nonservice business has $200,000 QBI, $40,000 W-2 wages and $600,000 qualified property basis. The overall limit is ample. What is allowed?",["$20,000","$40,000","$15,000","$25,000"],3,"Wages alone give $20,000. The alternative gives $10,000 + $15,000. The larger $25,000 limits the $40,000 tentative amount.","Take the greater wage test before comparing with 20%."],
      ["An S corporation owner receives $60,000 reasonable wages and $38,000 of separately computed eligible QBI. Which amount enters the business component?",["$98,000","$38,000","$60,000","$22,000"],1,"Wage compensation stays outside QBI. The pass-through figure is already computed.","Separate employee and owner roles."]
    ],
    [
      ["Specified Service Trade or Business","A listed service activity whose QBI eligibility narrows as taxable income rises above the statutory threshold."]
    ],
    [
      ["Form 8995 Instructions","https://www.irs.gov/pub/irs-prior/i8995--2025.pdf"],
      ["Form 8995-A Instructions","https://www.irs.gov/pub/irs-prior/i8995a--2025.pdf"]
    ]
  ],
  [
    "1.3.4",
    "Child, Dependent and Care Credits",
    "Three credits can involve the same household. Test the child’s age and identification, the filer’s tax liability and the reason care was purchased separately.",
    "Calculate the family credit, then test the refundable portion and work-related care independently.",
    [
      ["Identify Each Dependent","For 2025 the child tax credit is up to $2,200 per qualifying child under 17 with a timely employment-valid SSN. The claimant also needs a qualifying SSN. On a joint return at least one spouse needs it and the other needs a timely SSN or ITIN. A qualifying dependent outside CTC may support a $500 nonrefundable credit for other dependents. Verify U.S. citizenship, nationality or residency and identification."],
      ["Apply the Phaseout","Combine potential CTC and ODC. Reduce by $50 for each $1,000 or fraction of modified AGI over $400,000 jointly or $200,000 otherwise. Apply Schedule 8812’s tax liability limit."],
      ["Test Refundability","The additional child tax credit generally uses 15% of earned income above $2,500, constrained by unused eligible credit and a $1,700 ceiling per qualifying child. Families with at least three qualifying children may benefit from an alternative payroll tax computation. ODC alone cannot generate a refund."],
      ["Price Work-Related Care","Form 2441 generally covers qualifying care allowing work or job search for a dependent child under 13 or an eligible person incapable of self-care. Limit expenses to $3,000 for one qualifying person or $6,000 for two or more, reduced by excluded dependent care benefits. Check each spouse’s earned income, student or incapacity rules and eligible provider.","Day camp can qualify. Overnight camp and ordinary school tuition generally fail.","If a spouse qualifies as a full-time student, count at least $250 of earnings for each qualifying month with one qualifying person, or $500 with two or more. Use actual earnings when higher. Only one spouse can use this rule in a month. With one child and no actual earnings, eight student months supply $2,000. Even a $3,000 bill can yield a base of only $2,000 if that spouse’s earnings are the lowest limit.","After applying the expense and earned income limits, find the nonrefundable credit rate on Form 2441, line 8. Start at 35% for AGI up to $15,000. Above $15,000, subtract one percentage point from 35% for each $2,000 or part of $2,000 of excess AGI, stopping at 20%. With $2,400 of eligible expenses and $23,000 AGI, four steps give 31%, or $744 before the tax liability limit. One more dollar starts the fifth step. The rate falls to 30% and the credit to $720."]
    ],
    ["One Family, Different Tests","Assume all other tests are met.",["Age 9","The child can support CTC and work-related care."],["Age 14","CTC can continue after the ordinary child care age cutoff."],["Age 19","A dependent student can support ODC instead of CTC."]],
    "A parent with two eligible children has $20,000 earned income and no remaining income tax. The ordinary ACTC formula gives 15% × $17,500 = $2,625. The $3,400 two-child refundable ceiling and $4,400 unused credit both exceed that amount, so $2,625 is refundable.",
    "A signed Form 8332 can release the child tax claim. It does not transfer the custodial parent’s care credit.",
    "Which part changes if one of the two children turns 17 on December 31?",
    [
      ["A single parent has one CTC child and $201,001 modified AGI. What remains before the tax limit?",["$2,100","$2,150","$2,200","$1,700"],0,"The $1,001 excess counts as two increments. Subtract $100.","Count partial thousands."],
      ["Joint filers have two eligible children, ample earnings and tax, $7,000 eligible care expenses and $2,000 excluded employer care benefits. At 20%, what credit is available?",["$1,400","$1,200","$800","$1,000"],2,"Reduce the $6,000 expense ceiling by $2,000. Apply 20% to $4,000.","The employer exclusion reduces the statutory expense limit."],
      ["A taxpayer claims an eligible 18-year-old dependent with a valid SSN. Which benefit can the dependent generate on Schedule 8812?",["$2,200 CTC","Up to $500 ODC","$1,700 ACTC","A $2,500 education credit"],1,"The dependent exceeds the under-17 CTC age requirement. ODC remains possible.","Look at age on the last day of the year."]
    ],
    [
      ["Additional Child Tax Credit","The potentially refundable portion of unused child tax credit calculated on Schedule 8812."]
    ],
    [
      ["Schedule 8812 Instructions","https://www.irs.gov/pub/irs-prior/i1040s8--2025.pdf"],
      ["Form 2441 Instructions","https://www.irs.gov/pub/irs-prior/i2441--2025.pdf"]
    ]
  ],
  [
    "1.3.5",
    "Education Credits and Qualified Expenses",
    "One household can have a freshman and a graduate student. Build a separate expense record for each before choosing education credits.",
    "Use one credit per student and allocate each qualifying expense once.",
    [
      ["Identify the Claimant","If a parent claims the student as a dependent, the parent generally claims the education credit, including eligible costs treated as paid by the student. Reconcile Form 1098-T with payments and required materials. Subtract tax-free aid allocated to the same expenses and amounts used for tax-free education distributions. Student loans can fund eligible payments."],
      ["Calculate the American Opportunity Credit","For an eligible student in the first four years of postsecondary education, count 100% of the first $2,000 plus 25% of the next $2,000. The $2,500 maximum is per student. Up to 40% can be refundable, subject to restrictions including younger claimants’ support rules.","Check the four-tax-year claim limit, at least half-time enrollment for one academic period, a credential program, timely taxpayer identification numbers and no disqualifying felony drug conviction. Required course materials can qualify even when purchased elsewhere."],
      ["Compare Lifetime Learning","The nonrefundable lifetime learning credit uses 20% of up to $10,000 per return. Even one eligible job-skills course can qualify. Materials generally must be paid to the institution as a condition of enrollment or attendance. No four-year limit applies."],
      ["Apply Income Limits","Both credits phase out over $80,000–$90,000 modified AGI for eligible nonjoint returns and $160,000–$180,000 jointly. MFS cannot claim either. Use Form 8863 and check tax liability for the nonrefundable amounts.","Inside the phaseout range, Form 8863 measures how much room remains before the credit disappears. Subtract modified AGI from the upper limit, then divide by the width of the range. A single parent at $86,000 has ($90,000 − $86,000) ÷ $10,000 = 40% left. A tentative $2,500 American opportunity credit becomes $1,000. Apply the refundable share to that reduced amount if eligible. Joint filers use a $20,000 width."]
    ],
    ["Allocate $4,000 of Tuition","Assume full American opportunity eligibility and no income limitation.",["No Aid","The potential credit reaches $2,500."],["$1,000 Restricted Scholarship","Use $3,000 and calculate $2,250."],["$4,000 Restricted Scholarship","No tuition remains for the credit."]],
    "Marta claims two students. An eligible freshman has $3,200 net qualified costs, yielding $2,000 + $300 = $2,300. A graduate student has $6,500 eligible tuition, yielding $1,300 lifetime learning credit. Combined potential credit is $3,600 before income and tax limitations.",
    "The four-year test and four prior claims are distinct. Ask about prior returns as well as the transcript.",
    "How would a scholarship restricted to the freshman’s tuition affect the combined credit?",
    [
      ["Two graduate students on one return each have $8,000 eligible expenses. What is the maximum combined lifetime learning credit?",["$3,200","$4,000","$1,600","$2,000"],3,"The $10,000 expense cap applies once per return, yielding $2,000.","Identify the unit of limitation."],
      ["A single parent has $85,000 modified AGI and $4,000 fully eligible American opportunity expenses. What remains after phaseout?",["$2,500","$1,250","$1,000","$500"],1,"Halfway through the range, half of the $2,500 credit remains. The refundable portion is a separate calculation.","Calculate the complete credit before reducing it."],
      ["An eligible freshman pays $1,900 tuition and $500 for required books off campus using a student loan. What potential American opportunity credit results?",["$2,100","$1,900","$2,400","$480"],0,"The loan-funded tuition and required books count. $2,000 plus 25% of $400 equals $2,100.","Loan proceeds differ from tax-free grants."]
    ],
    [
      ["Qualified Education Expenses","Costs that satisfy the specific education benefit’s rules after coordination with assistance and other benefits."]
    ],
    [
      ["Publication 970","https://www.irs.gov/pub/irs-prior/p970--2025.pdf"],
      ["Form 8863","https://www.irs.gov/pub/irs-prior/f8863--2025.pdf"]
    ]
  ],
  [
    "1.3.6",
    "Earned Income Credit and Preparer Due Diligence",
    "A separated parent may qualify for the earned income credit even on a separate return. Work through the residence and household facts before ruling it out.",
    "Test earned income and AGI independently. Verify the child, filing status and documentation.",
    [
      ["Screen the Return","Require earned income, eligible residency, timely employment-valid SSNs for the taxpayer and any joint spouse and the children counted, and no Form 2555. Investment income over $11,950 disqualifies the return in 2025. Include tax-exempt interest in that investment income test. A worker without a qualifying child generally needs age 25 through 64, a U.S. home over half the year and independence from another taxpayer’s claim."],
      ["Test the Child and Household","Check relationship, age, U.S. residence for more than half the year and joint-return restrictions. Apply tie-breakers if several people qualify. The dependency test of the child’s own support does not govern EITC. Form 8332 does not transfer this credit.","For a married taxpayer filing separately, require a qualifying child living with the taxpayer more than half the year and either living apart from the spouse the last six months or a written separation agreement or separate maintenance decree with different households at year-end."],
      ["Compare Both Income Measures","Both earned income and AGI must be below the applicable limit. In order of zero, one, two and three or more children, 2025 nonjoint ceilings are $19,104, $50,434, $57,310 and $61,555. Joint ceilings are $26,214, $57,554, $64,430 and $68,675. Use the EIC table for the actual credit."],
      ["Document the Reasoning","Paid preparers use Form 8867 for EITC, the child and other dependent credit group, American opportunity credit and head of household. Complete calculations, ask reasonable follow-ups and record answers. Keep required evidence for three years from the latest applicable date. For returns filed in calendar 2025, the penalty is $635 for each covered benefit with a due diligence failure. Use the calendar year of filing to select the penalty amount."]
    ],
    ["Compare Maximum Credits","The income table determines how much of the maximum is available.",["No Children","Up to $649."],["One Child","Up to $4,328."],["Two Children","Up to $7,152."],["Three or More","Up to $8,046."]],
    "A separated mother lives with her child all year and apart from her spouse from June onward. She files separately with $49,000 wages and $2,000 taxable interest. Her marital facts pass the special rule and her investment income is within limits. AGI of $51,000 still fails the $50,434 one-child test.",
    "Passing one threshold does not guarantee a credit. Keep the earned income, AGI and investment tests separate.",
    "Which records would clarify conflicting accounts of where a child lived?",
    [
      ["A worker has $10,000 taxable interest and $2,000 exempt municipal interest. What happens to EITC eligibility?",["Only taxable interest counts","The credit is halved","Investment income disqualifies the worker","Exempt interest increases earned income"],2,"The combined $12,000 exceeds $11,950. The cutoff eliminates eligibility.","The investment worksheet includes some exempt amounts."],
      ["A separate filer lives with a qualifying child all year and apart from the spouse from July 1 onward. Which conclusion fits?",["The separation test can be met","MFS automatically bars the credit","A divorce is required","Both spouses must sign Form 8332"],0,"Living apart the entire last six months can satisfy this condition. The remaining EITC tests still apply.","Check the last six months rather than the whole marriage."],
      ["A paid preparer fails due diligence on HOH and EITC for a return filed in March 2025. The only education credit is lifetime learning. What potential penalty applies for the two failures?",["$635","$1,905","$2,540","$1,270"],3,"Two covered categories at $635 each give $1,270. Lifetime learning is outside this checklist.","Count covered categories once each."]
    ],
    [
      ["Earned Income Credit","A refundable credit for eligible workers determined by earned income, AGI, filing status and qualifying children."]
    ],
    [
      ["Publication 596","https://www.irs.gov/pub/irs-prior/p596--2025.pdf"],
      ["Calendar 2025 Preparer Penalties, Page 22","https://www.irs.gov/pub/irs-drop/rp-23-34.pdf#page=22"],
      ["Form 8867 Instructions","https://www.irs.gov/pub/irs-prior/i8867--2025.pdf"]
    ]
  ],
  [
    "1.3.7",
    "Energy, Adoption, Retirement and Other Credits",
    "A purchase order, an installation date and a final adoption decree can each decide which year gets a credit. Identify the event before applying a percentage.",
    "Check effective dates, the credit ceiling, refundability and what can carry forward.",
    [
      ["Date the Energy Investment","For 2025 residential clean energy improvements such as qualifying solar generally earn 30% on Form 5695. Check completion timing and carryforward. The energy efficient home improvement credit generally gives 30% with a $1,200 general annual ceiling, individual product caps and a separate $2,000 limit for certain heat pumps and biomass equipment. Check required product IDs.","Section 25C ends for property placed in service after 2025. Section 25D generally ends for expenditures treated as made after 2025. For qualifying new and used clean vehicles, check acquisition by September 30, 2025, income and vehicle restrictions. Maximum credits are $7,500 new and $4,000 previously owned. Reconcile any dealer transfer."],
      ["Work Through Adoption","Form 8839 allows up to $17,280 per child for 2025. Up to $5,000 per eligible child can be refundable. The modified AGI phaseout runs from $259,190 to $299,190. Exclude reimbursed amounts. Domestic expenses before finalization generally count the following year. Foreign adoption expenses generally wait for finalization. Check special needs rules and five-year nonrefundable carryforward."],
      ["Compare Two Personal Credits","Form 8880 gives eligible individual savers 10%, 20% or 50% of up to $2,000 in qualifying net contributions per person. Exclude dependents, full-time students and people under 18. AGI ceilings are $39,500 single or MFS, $59,250 HOH and $79,000 jointly. Schedule R separately tests age 65 or qualifying permanent and total disability with taxable disability income, filing status, AGI and nontaxable benefits."],
      ["Reconcile Marketplace Coverage","Use Form 1095-A to compare advance premium tax credit with the allowable credit on Form 8962. Excess advances can increase tax. Test the 2025 repayment limits before assigning the entire excess."]
    ],
    ["Choose the Credit Calculation","The same $2,000 expense can produce different amounts.",["Qualifying Solar","30% gives $600 before tax limitations."],["Eligible Saver at 20%","A $2,000 net contribution gives $400."],["Fully Reimbursed Adoption Fees","No unreimbursed expense remains for this calculation."]],
    "An eligible couple installs $8,000 of qualifying solar in 2025. The $2,400 credit exceeds the $1,900 tax available under Form 5695. They apply $1,900 and carry $500 forward. Paying the installer alone would not establish timely installation.",
    "The $3,200 combined home improvement ceiling cannot all be spent on ordinary windows.",
    "Which date would you verify if a car was ordered in September and delivered in November?",
    [
      ["A taxpayer first enters a purchase agreement for a new clean vehicle October 3, 2025. Which federal Section 30D amount applies?",["$0","$3,750","$7,500","$4,000"],0,"This acquisition is after the September cutoff. A 2025 purchase alone is insufficient.","Check the acquisition deadline."],
      ["An eligible saver in the 20% credit band contributes $3,000 with no reducing distributions and ample tax. What is the credit?",["$600","$200","$400","$1,000"],2,"Only $2,000 per eligible saver enters the percentage calculation.","Apply the contribution ceiling before the rate."],
      ["Which document starts reconciliation of advance Marketplace credits?",["Form W-2","Form 1095-A","Form 1098-T","Form 1099-R"],1,"The Marketplace reports premiums, benchmark premiums and advance payments on Form 1095-A. Form 8962 does the reconciliation.","Look for the Marketplace statement."]
    ],
    [
      ["Advance Premium Tax Credit","Estimated credit paid to a Marketplace insurer and reconciled against the allowable annual credit."]
    ],
    [
      ["Form 5695 Instructions","https://www.irs.gov/pub/irs-prior/i5695--2025.pdf"],
      ["Clean Energy Credit Deadlines","https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb"],
      ["Form 8839 Instructions","https://www.irs.gov/pub/irs-prior/i8839--2025.pdf"],
      ["Form 8880","https://www.irs.gov/pub/irs-prior/f8880--2025.pdf"],
      ["Schedule R Instructions","https://www.irs.gov/pub/irs-prior/i1040sr--2025.pdf"],
      ["Form 8962 Instructions","https://www.irs.gov/pub/irs-prior/i8962--2025.pdf"]
    ]
  ],
  [
    "1.4.1",
    "Regular Tax, Capital Gain Rates and Kiddie Tax",
    "When income crosses a bracket boundary, only the next dollars move into the higher band. Preferential gains add another layer to that calculation.",
    "Separate ordinary and preferential income and choose the correct tax worksheet.",
    [
      ["Read the Ordinary Brackets","The 2025 rates are 10%, 12%, 22%, 24%, 32%, 35% and 37%. For single filers, the first six bands end at $11,925, $48,475, $103,350, $197,300, $250,525 and $626,350. Joint endpoints are $23,850, $96,950, $206,700, $394,600, $501,050 and $751,600. For ordinary income generally use the Tax Table below $100,000 taxable income and Tax Computation Worksheet at or above it."],
      ["Stack Preferential Income","Apply ordinary taxable income first. For a single filer, the general 0% long-term gain and qualified dividend band ends at $48,350 and the 15% band at $533,400. Joint limits are $96,700 and $600,050. The excess generally enters 20%. Use the proper dividend and gain worksheet. Collectibles and unrecaptured Section 1250 gains have special calculations."],
      ["Test the Child","Form 8615 generally applies when a child required to file has over $2,700 unearned income, at least one living parent and no joint return. Check age under 18, or age 18 or a full-time student age 19–23 whose earned income did not exceed half of support. Apply the parental calculation to net unearned income, limited by taxable income. Preserve qualified dividend treatment and include relevant siblings in the worksheet."],
      ["Consider a Parent Election","Form 8814 can allow a parent to include an eligible child’s limited interest and dividend income, including capital gain distributions, when gross income is below $13,500 and other tests hold. Wages prevent this election. Check withholding and estimated payments."]
    ],
    ["Stack a Single Return","Assume $12,000 eligible long-term gain and no other special income.",["$30,000 Ordinary","All $12,000 fits below the zero-rate ceiling."],["$45,000 Ordinary","Only $3,350 remains at zero."],["$60,000 Ordinary","All $12,000 falls in the 15% band."]],
    "A single investor has $43,000 ordinary taxable income and $15,000 eligible long-term gain. The first $5,350 of gain fills the zero-rate range. The other $9,650 costs $1,447.50 before rounding, in addition to ordinary tax.",
    "A child’s wages can affect filing and support tests without becoming parental-rate investment income.",
    "What if the same $15,000 came from stock held for exactly one year?",
    [
      ["A single filer moves from $48,000 to $49,000 ordinary taxable income. How much enters the 22% band?",["$1,000","$525","$475","$49,000"],1,"The 12% band ends at $48,475. Only $525 crosses it.","Find the boundary for ordinary income."],
      ["A 16-year-old has only $4,900 taxable interest. All Form 8615 conditions hold and the usual standard deduction applies. What is net unearned income for that calculation?",["$4,900","$3,550","$0","$2,200"],3,"Subtract the $2,700 threshold. Taxable income is sufficient to support the result.","Separate the filing threshold from the parental calculation."],
      ["A child has small wages and otherwise eligible interest. What happens to the parent election?",["Wages prevent Form 8814","All income moves to the parent","Only the wages transfer","The election is mandatory"],0,"The election requires specified investment income only. Check the child’s own filing requirements.","Identify the income categories first."]
    ],
    [
      ["Marginal Tax Rate","The rate applicable to the next increment of income in a given bracket."]
    ],
    [
      ["Revenue Procedure 2024-40","https://www.irs.gov/irb/2024-45_IRB"],
      ["Form 8615 Instructions","https://www.irs.gov/pub/irs-prior/i8615--2025.pdf"],
      ["Form 8814","https://www.irs.gov/pub/irs-prior/f8814--2025.pdf"],
      ["Form 1040 Instructions","https://www.irs.gov/instructions/i1040gi"]
    ]
  ],
  [
    "1.4.2",
    "Alternative Minimum Tax",
    "A large incentive stock option exercise can create a second tax calculation before the employee receives any sale proceeds. Trace the adjustment and the later basis consequences.",
    "Build alternative minimum taxable income (AMTI), subtract the available exemption and compare tentative minimum tax with the regular tax measure.",
    [
      ["Identify Adjustments","Form 6251 adjusts regular-return figures to calculate alternative minimum taxable income (AMTI). Add back the standard deduction when used or disallowed Schedule A taxes for an itemizer. Check specified private activity bond interest, differences in depreciation and incentive stock options. Avoid adding both standard and itemized deductions."],
      ["Calculate the Option Spread","For vested incentive option shares held beyond year-end, the excess of market value at exercise over exercise price generally increases AMTI. Track the resulting AMT basis separately. A same-year disposition can remove the exercise adjustment."],
      ["Apply the Exemption","For 2025 the exemption is $88,100 single or HOH, $137,000 jointly or qualifying surviving spouse and $68,500 MFS. Phaseout generally reduces it by 25% of AMTI over $626,350, or $1,252,700 for joint and qualifying surviving returns. Consult the separate-filer worksheet for additional rules."],
      ["Compare the Tax Amounts","On ordinary excess after exemption apply 26% through $239,100, $119,550 MFS, then 28%. Preserve preferential rates through Part III where applicable. Account for the AMT foreign tax credit. Only positive excess of tentative minimum tax over the regular measure creates AMT. Deferral adjustments may generate a later minimum tax credit on Form 8801."]
    ],
    ["Compare Two Systems","Assume $32,000 regular tax for comparison.",["Tentative $29,000","No additional AMT."],["Tentative $32,000","Equality produces no AMT."],["Tentative $36,500","Add $4,500 AMT."]],
    "A single filer has $188,100 AMTI after all adjustments, entirely ordinary. Subtract $88,100, leaving $100,000 at 26%. With no credits, tentative tax is $26,000. If the comparison tax is $22,900, AMT adds $3,100.",
    "An AMT adjustment changes the base. It seldom equals the additional tax.",
    "Which basis record would you need when incentive option shares are sold next year?",
    [
      ["An employee exercises 400 vested incentive options at $15 when shares trade for $42 and holds past year-end. What is the usual AMT adjustment?",["$16,800","$6,000","$10,800","$0"],2,"The $27 spread times 400 gives $10,800. Gross share value ignores exercise cost.","Compute the spread per share."],
      ["A single filer has AMTI $40,000 above the exemption phaseout threshold. How much exemption is lost?",["$10,000","$40,000","$20,000","$0"],0,"For 2025 the phaseout is 25% of the excess. Applying a later year’s rate changes the result.","Use the 2025 phaseout fraction."],
      ["Tentative minimum tax is $42,800 and the regular comparison is $40,000. What additional AMT applies?",["$42,800","$82,800","$0","$2,800"],3,"The positive excess is $2,800. Adding the full tentative amount double counts regular tax.","Calculate the difference."]
    ],
    [
      ["Alternative Minimum Taxable Income","Income after applying the adjustments and preferences required for the separate minimum tax calculation."]
    ],
    [
      ["Form 6251 Instructions","https://www.irs.gov/pub/irs-prior/i6251--2025.pdf"],
      ["Form 8801 Instructions","https://www.irs.gov/instructions/i8801"]
    ]
  ],
  [
    "1.4.3",
    "Self-Employment Tax and the Wage Base",
    "A salary and a side business can use the same Social Security wage base. Begin with the pay stub before applying 15.3% to a business profit.",
    "Convert profit to net earnings, apply the remaining Social Security base and calculate Medicare separately.",
    [
      ["Identify Covered Earnings","Ordinary sole proprietor profit and the qualifying distributive share and service payments of general partners can generate self-employment tax. S corporation distributions generally do not, though shareholder employees must receive reasonable wages for services. Ordinary investment income and most rental real estate income are outside Schedule SE."],
      ["Calculate the Filing Trigger","Combine covered activities and generally multiply net profit by 92.35%. Net earnings of at least $400 ordinarily trigger Schedule SE. For exempt-employer church wages, check the separate $108.28 filing trigger. Optional methods for low earnings use special rules."],
      ["Split the Tax","Apply 12.4% Social Security to the smaller of net earnings and remaining 2025 wage base of $176,100 after covered wages. Apply 2.9% Medicare to all covered net earnings. Compute each spouse’s Schedule SE separately. Test Additional Medicare Tax on Form 8959 afterward."],
      ["Trace the Deduction","The deductible portion, generally half the regular SE tax, goes to Schedule 1. It can also reduce QBI when allocable. Do not subtract it from the same Schedule C profit before computing SE tax."]
    ],
    ["Test $10,000 of Net Earnings","Assume the 92.35% conversion has already occurred.",["No Wages","$1,240 Social Security plus $290 Medicare."],["$171,100 Wages","Only $5,000 remains for Social Security. Medicare still uses $10,000."],["$176,100 Wages","No remaining Social Security base. Medicare is $290."]],
    "Niko has $20,000 net profit and $170,000 covered wages. Net SE earnings are $18,470. Social Security is 12.4% × $6,100 = $756.40. Medicare is 2.9% × $18,470 = $535.63. Total regular SE tax is $1,292.03 before rounding and the deductible portion is about $646.",
    "The $400 test measures net SE earnings. A $400 Schedule C profit ordinarily becomes $369.40 before that test.",
    "How much would Niko’s regular SE tax increase if he had no wages?",
    [
      ["A sole proprietor has $420 profit and no other covered earnings. Under the ordinary method, does this alone trigger SE tax?",["Yes, profit exceeds $400","No, net earnings are below $400","Yes, all profit is covered from dollar one","No, the threshold is $600"],1,"$420 × 92.35% = $387.87. The ordinary trigger is $400 after conversion.","Calculate line 4a before testing the threshold."],
      ["An employee has already reached the Social Security wage base and earns $12,000 net SE earnings. What regular SE tax applies?",["$0","$1,836","$348","$1,488"],2,"Only regular Medicare remains. $12,000 × 2.9% = $348.","The two components have different ceilings."],
      ["Regular self-employment tax is $4,800. Where does the $2,400 deductible portion generally go?",["Schedule 1 adjustment","Schedule C payroll expense","Schedule A tax deduction","A payment credit"],0,"The deduction enters the AGI calculation after Schedule SE. It does not reduce the tax dollar for dollar.","Classify it as an adjustment."]
    ],
    [
      ["Social Security Wage Base","The annual per-worker earnings ceiling for the Social Security component of payroll and self-employment taxes."]
    ],
    [
      ["Schedule SE","https://www.irs.gov/pub/irs-prior/f1040sse--2025.pdf"],
      ["Publication 334","https://www.irs.gov/pub/irs-prior/p334--2025.pdf"],
      ["S Corporation Compensation","https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues"]
    ]
  ],
  [
    "1.4.4",
    "Additional Medicare Tax and Net Investment Income Tax",
    "A couple can owe one surtax, both or neither. Build a column for earnings and a second for investment income before testing the thresholds.",
    "Form 8959 taxes covered earnings over a threshold. Form 8960 uses the smaller of two amounts.",
    [
      ["Calculate Additional Medicare Tax","Apply 0.9% to excess covered wages and self-employment income under Form 8959. Thresholds are $250,000 jointly, $125,000 MFS and $200,000 for others, including qualifying surviving spouses. Apply wages first and reduce the threshold available for self-employment income without going below zero. Separately handle railroad compensation."],
      ["Reconcile Withholding","An employer begins additional withholding on wages it pays an employee above $200,000 regardless of the employee’s filing status or other jobs. No employer match applies. Compare actual household liability with withholding already paid."],
      ["Measure Net Investment Income","Include taxable interest, dividends, taxable net gains, certain annuities and passive income, less properly allocable deductions. Generally exclude wages, active business earnings, qualified retirement distributions, tax-exempt interest and excluded home-sale gain. Taxable retirement distributions can still raise modified AGI."],
      ["Apply the Lesser-of Rule","Calculate 3.8% of the smaller of net investment income or positive modified AGI excess. Use $250,000 for joint and qualifying surviving filers, $125,000 MFS and $200,000 single or HOH. Start with AGI and check the foreign income adjustments on Form 8960."]
    ],
    ["Compare Single Filers","Assume no other income or adjustments.",["$225,000 Wages Only","Additional Medicare is $225. No investment tax."],["$180,000 Wages and $45,000 Dividends","The $25,000 MAGI excess creates $950 NIIT."],["$225,000 Wages and $10,000 Dividends","Additional Medicare is $225 and NIIT is $380."]],
    "Joint filers earn $155,000 and $125,000 in Medicare wages plus $18,000 net dividends. Additional Medicare is 0.9% × $30,000 = $270 despite no employer crossing $200,000. Modified AGI exceeds $250,000 by $48,000, so the smaller $18,000 investment amount produces $684 NIIT.",
    "The qualifying surviving spouse has different thresholds on these two forms.",
    "Could a taxable traditional IRA distribution raise NIIT when all investment holdings stay unchanged?",
    [
      ["A single person has $190,000 wages and $32,000 net investment income. MAGI is $222,000. What is NIIT?",["$1,216","$198","$836","$0"],2,"The $22,000 MAGI excess limits the 3.8% base. Applying it to all $32,000 overstates tax.","Compare the two possible bases."],
      ["Joint spouses earn $150,000 each with separate employers. What Additional Medicare liability applies?",["$450","$0","$900","$2,700"],0,"Combined wages exceed the joint threshold by $50,000 even though neither employer had to withhold extra.","Use household wages for liability."],
      ["A qualifying surviving spouse has $230,000 wages and $10,000 dividends. MAGI is $240,000. Which taxes apply?",["Both taxes","Net Investment Income Tax only","Neither tax","Additional Medicare Tax only"],3,"Wages exceed $200,000. MAGI remains below the $250,000 NIIT threshold for this status.","Look up the status separately on each form."]
    ],
    [
      ["Net Investment Income Tax","A 3.8% tax on the lesser of net investment income or the applicable positive MAGI excess."]
    ],
    [
      ["Form 8959","https://www.irs.gov/pub/irs-prior/f8959--2025.pdf"],
      ["Form 8960 Instructions","https://www.irs.gov/pub/irs-prior/i8960--2025.pdf"]
    ]
  ],
  [
    "1.4.5",
    "Household Employment and Recapture Taxes",
    "A household payroll question often gives annual wages to one worker and quarterly totals for everyone. Keep both records. They answer different filing questions.",
    "Test household payroll by worker and quarter. For recapture, identify the earlier benefit and later event.",
    [
      ["Classify the Worker","A household employee performs domestic work under the household’s direction over what and how work is done. An independent business directing its own methods may have a different result. Determine who employs an agency worker. Check exemptions for spouses, children under 21, parents and younger workers under the applicable tax."],
      ["Separate the Wage Tests","For 2025, $2,800 or more in cash wages to one covered employee generally triggers Social Security and Medicare on all covered cash wages. Within the wage base, employee and employer shares are each 7.65%. Federal income tax withholding generally requires agreement. Prepare Form W-2 when required and ordinarily report household taxes on Schedule H.","For household Social Security and Medicare taxes, check the worker’s age before adding wages. If the worker was under 18 at any point during the year, exclude those wages unless household work was the worker’s principal occupation. A student’s principal occupation is school. Paying an unrelated 16-year-old student $3,200 to babysit therefore creates no household Social Security or Medicare tax. Check unemployment tax separately.","For federal unemployment tax, combine covered household cash wages. At least $1,000 in any quarter of 2024 or 2025 triggers the 2025 test. FUTA generally applies to the first $7,000 per covered employee, with state unemployment credits affecting the rate."],
      ["Revisit an Earlier Benefit","A tuition refund after filing may reduce an earlier education credit. Refigure the earlier tax using adjusted expenses and apply the recapture rules in the refund year. Marketplace advance payments instead reconcile on Form 8962. For 2025 check repayment caps."],
      ["Separate Depreciation From Appreciation","On a gain from Section 1245 equipment, ordinary recapture generally reaches the lesser of gain or depreciation allowed or allowable. Straight-line rental building depreciation commonly creates unrecaptured Section 1250 gain taxed at a maximum of 25%. Keep land separate."]
    ],
    ["Read the Payroll Totals","Assume covered employees and no wages in earlier quarters or 2024.",["One Employee Earns $900","Neither threshold is met."],["Two Earn $600 Each in One Quarter","FUTA applies although neither reaches $2,800."],["One Earns $3,200 in One Quarter","Both annual payroll and quarterly FUTA tests are met."]],
    "A family pays its covered housekeeper $800 each quarter. Annual cash wages are $3,200. Each 7.65% share is $244.80. No other household wages were paid in either year and no quarter reached $1,000, so there is no FUTA trigger.",
    "A credit repayment depends on the benefit actually received. A tuition refund does not automatically become additional tax in that full amount.",
    "What changes if two workers each receive $600 in the same quarter?",
    [
      ["Two covered household workers earn $550 each in one 2025 quarter and no other wages. What applies?",["Neither tax","FUTA only","Social Security and Medicare only","Both tests"],1,"Quarterly cash wages total $1,100. Neither worker reaches the annual individual threshold.","Use one total for unemployment."],
      ["An adult covered nanny earns exactly $2,800 cash in 2025. What wages enter the ordinary household Social Security calculation?",["$0","$1,000","$2,800","Only wages over $2,800"],2,"At the threshold all qualifying wages enter the calculation.","The trigger is inclusive."],
      ["Business equipment cost $25,000 and accumulated depreciation is $14,000. It sells for $19,000. What is ordinary Section 1245 recapture?",["$8,000","$14,000","$6,000","$19,000"],0,"Basis is $11,000. The $8,000 gain is less than accumulated depreciation and is entirely recaptured.","Determine actual gain before classifying it."]
    ],
    [
      ["Household Employee","A domestic worker whose work and methods the household has the right to control."]
    ],
    [
      ["Publication 926","https://www.irs.gov/pub/irs-prior/p926--2025.pdf"],
      ["Publication 544","https://www.irs.gov/pub/irs-prior/p544--2025.pdf"],
      ["Form 8962 Instructions","https://www.irs.gov/pub/irs-prior/i8962--2025.pdf"],
      ["Publication 970","https://www.irs.gov/pub/irs-prior/p970--2025.pdf"]
    ]
  ],
  [
    "1.4.6",
    "Estimated Payments and Underpayment Penalties",
    "A taxpayer can pay every dollar by April and still owe an underpayment penalty. The calculation asks when enough money reached the Treasury.",
    "Compare current and prior tax, subtract expected withholding and test each required installment.",
    [
      ["Check the Small Balance Exception","Generally no estimated payments are required if current tax after applicable credits and withholding leaves less than $1,000. Test this before counting estimated payments. A separate exception can cover no prior-year tax liability with a full prior tax year and qualifying U.S. status throughout that year."],
      ["Compare Safe Harbors","The usual annual target is the smaller of 90% of current tax or 100% of prior tax using the form definitions. The prior return must cover 12 months. Use 110% of prior tax if prior AGI exceeded $150,000, or $75,000 for current MFS. A safe harbor can leave an April balance due."],
      ["Date Each Installment","For calendar-year 2025 the regular dates are April 15, June 16, September 15 and January 15, 2026. Equal installments generally work for even income. Schedule AI of Form 2210 can match payments to uneven income. Withholding ordinarily counts evenly across due dates unless actual dates are established."],
      ["Check Special Rules","Qualifying farmers and fishers generally need at least two-thirds of gross income from those activities in the current or preceding year. Compare 66⅔% of current tax with 100% of prior tax. Check the January 15 payment option or filing and full payment by March 2, 2026."]
    ],
    ["Build the Annual Target","Prior tax is $12,000 and current tax is $20,000.",["Ordinary Prior AGI","Compare $12,000 with $18,000. Use $12,000."],["High Prior AGI","Compare $13,200 with $18,000. Use $13,200."],["High AGI With $9,200 Withheld","Plan $4,000 more in timely installments."]],
    "A single filer had $180,000 prior AGI and $22,000 prior tax. Current tax is projected at $25,000. Compare $24,200 with $22,500. With $16,500 evenly withheld, the shortfall is $6,000. Four timely $1,500 payments meet the target but leave $2,500 due at filing.",
    "A large January estimated payment generally cannot erase the time a spring installment was overdue.",
    "How could a November business sale affect which installment method you choose?",
    [
      ["A joint return shows exactly $150,000 prior AGI and $11,000 prior tax for a full year. What prior-year target applies?",["$12,100","$9,900","$15,000","$11,000"],3,"The 110% rule requires AGI over $150,000. Equality keeps the 100% amount.","Test the boundary exactly."],
      ["A calendar-year filer makes the second regular 2025 payment on June 16. How is it treated?",["One day late","Timely","One month late","A third payment"],1,"June 15 fell on Sunday. The 2025 due date moved to Monday.","Check the actual Form 1040-ES calendar."],
      ["A consultant earns most income in December. What can align installments with that timing?",["Form 2210, Schedule AI","Form 4868, extension","Schedule D, capital gains","Form 8379, injured spouse"],0,"Annualization reflects when income arose. A filing extension does not change installment dates.","Look for the annualized income method."]
    ],
    [
      ["Required Annual Payment","The amount used to calculate timely estimated installments under the applicable current or prior tax rules."]
    ],
    [
      ["Form 1040-ES","https://www.irs.gov/pub/irs-prior/f1040es--2025.pdf"],
      ["Form 2210 Instructions","https://www.irs.gov/pub/irs-prior/i2210--2025.pdf"]
    ]
  ],
  [
    "1.5.1",
    "Information Returns and Record Retention",
    "A client brings a payment app statement, two 1099s and a cash receipts log. Your first job is to determine whether the same sale appears in more than one place.",
    "Reconcile gross receipts to supporting records and keep evidence through the applicable limitation period.",
    [
      ["Map the Forms","For 2025, ordinary business payments for nonemployee services generally trigger Form 1099-NEC at $600. Many rents and prizes use 1099-MISC at $600, royalties generally at $10. Taxable interest and ordinary dividend reporting often begins at $10. Form W-9 supplies payee identification. Missing or incorrect identification can trigger 24% backup withholding on covered payments."],
      ["Separate the Payment Channels","A third-party settlement network generally reports when payments exceed $20,000 and transactions exceed 200. Payment cards have no comparable minimum. Form 1099-K can report gross amounts before fees or refunds. Separate personal transfers and reconcile duplicate data. Taxable income can exist without any form."],
      ["Respond to a Mismatch","Compare a CP2000 proposal with the return, payer records and basis documentation. Request corrected forms where appropriate and answer by the stated deadline. A proposal is not an assessment. For 2025 wages and ordinary NEC reporting the normal January 31 deadline moves to February 2, 2026."],
      ["Preserve Evidence","The ordinary assessment period is generally three years from filing, treating an early return as filed on the due date. Substantial omissions exceeding 25% of reported gross income can extend it to six years. Fraud or no return can leave it open indefinitely. Keep employment tax records at least four years after due or paid, whichever is later. Keep basis documentation through the limitations period for the disposition return."]
    ],
    ["Test Network Reporting","Use third-party network payments for goods and services.",["$25,000 Across 200 Transactions","The count does not exceed 200."],["$20,000 Across 250 Transactions","The dollars do not exceed $20,000."],["$25,000 Across 250 Transactions","Both thresholds are exceeded."]],
    "A seller’s 1099-K shows $28,400. The processor retained $900 and refunded $500, leaving $27,000 deposited. Reconcile the $28,400 gross amount, record the refund and deduct the eligible fee once. A customer’s separate record of a sale already in this total should not create a second sale.",
    "The reporting threshold controls a payer’s paperwork. It cannot turn taxable consulting receipts into tax-free money.",
    "When can a decade-old purchase invoice still matter on a current return?",
    [
      ["A contractor receives $490 business income in cash with no form. How much enters gross receipts?",["$0","$490","$600","Only the amount above $600"],1,"The full earned amount enters receipts. The payer’s filing threshold is separate.","Identify whose obligation is being tested."],
      ["A payment card settlement totals $800 in five transactions. Does the third-party network threshold exempt the processor?",["Yes, receipts are under $20,000","Yes, there are fewer than 201 sales","Only if all the sales were online","No, card settlements are separate"],3,"The combined amount and count test concerns third-party networks. Payment card transactions have no comparable minimum.","Identify the settlement channel."],
      ["A building purchased in 2008 is sold in 2025. When may the purchase records generally be discarded for federal basis purposes?",["When the purchase year closes","When depreciation begins","When the sale year’s limitations period ends","When the buyer takes title at closing"],2,"The purchase price supports 2025 gain. The original purchase year alone cannot determine retention.","Find the last return affected."]
    ],
    [
      ["Backup Withholding","Federal tax a payer must withhold on specified payments when a reporting or identification condition applies."]
    ],
    [
      ["Form 1099-K Reporting","https://www.irs.gov/businesses/understanding-your-form-1099-k"],
      ["Record Retention","https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records"],
      ["Assessment Periods","https://www.irs.gov/filing/time-irs-can-assess-tax"],
      ["Understanding CP2000","https://www.irs.gov/individuals/understanding-your-cp2000-notice"],
      ["Backup Withholding","https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding"]
    ]
  ],
  [
    "1.5.2",
    "Tax Planning Across Life Events",
    "A marriage, separation, retirement or death can change several return entries at once. Build the year’s timeline before recommending a filing choice.",
    "Identify the event date, eligibility changes, basis records and payments that need updating.",
    [
      ["Revisit the Household","A marriage generally changes filing choices based on December 31 status. Compare combined tax, joint liability, credit restrictions and withholding. A child’s birth can change credits and care needs. A child born during the year generally meets the time test if the home was the child’s home for more than half the time alive, allowing qualifying temporary absences."],
      ["Document a Separation","Establish custody by nights and test special rules before accepting a state decree. A post-2008 decree alone generally cannot release a child to a noncustodial parent. Use Form 8332 or a qualifying equivalent. The release can move the dependent claim and child-related tax credit. HOH, EITC and dependent care tests remain with the qualifying custodial household.","Use Part I of Form 8332 for the current year and Part II to list future years. A release can cover more than one year. The noncustodial parent attaches a copy for each year the release is used. Read the years on the form before carrying last year’s claim forward.","A parent wants to undo an earlier release and gives the other parent a copy of the signed Part III revocation in November 2024. The earliest affected return is 2025. The rule looks to the year after notice or a reasonable effort to give notice. Keep proof of delivery or attempted delivery and attach a copy of the revocation each year the child is claimed because of it.","Property transferred between spouses or incident to divorce generally carries basis without current gain. Obtain improvement and depreciation records. Check exceptions such as a nonresident alien transferee."],
      ["Review Employment and Retirement","A job change can create excess Social Security withholding across employers. Compare a direct rollover with a payout, update Form W-4 or pension withholding and test estimates after a move into consulting. A sale of employer stock or a large conversion can also affect benefit taxation."],
      ["Plan After a Death","Check joint filing for the death year, the two subsequent qualifying surviving spouse years and the child and home requirements. Revisit beneficiary designations, basis at death and whether an estate return for portability merits attention."]
    ],
    ["Map a Survivor’s Filing Choices","A spouse dies in 2025. Assume no remarriage and all household tests met.",["2025","A joint return may still be available."],["2026 and 2027","Consider qualifying surviving spouse."],["2028","Recheck HOH or single status."]],
    "As part of a qualifying divorce transfer, Joy receives stock worth $95,000 with a $41,000 adjusted basis. No current gain arises. Selling later for $102,000 gives $61,000 gain before costs. Using settlement value as new basis would hide $54,000.",
    "Equal market values in a divorce settlement can conceal very different future tax costs.",
    "What records would you request before agreeing that a brokerage account and cash have equal after-tax value?",
    [
      ["A custodial parent signs Form 8332 under a qualifying 2025 arrangement. Which claim can move to the other parent?",["Child tax credit","Head of household","Earned income credit","Dependent care credit"],0,"The release can move the child credit. The household-based benefits require separate eligibility.","Identify the benefit tied to the dependency release."],
      ["A U.S. resident spouse receives investment land incident to divorce. Value is $150,000 and transferor basis $82,000. What basis generally carries?",["$150,000","$68,000","$82,000","$0"],2,"The qualifying transfer preserves the transferor’s adjusted basis. The $68,000 appreciation remains unrealized.","Distinguish divorce from inheritance."],
      ["A spouse dies in 2025. The survivor stays unmarried and meets the qualifying child and household tests. What is the earliest qualifying surviving spouse year?",["2025","2026","2027","2028"],1,"The year after death starts the two-year period. Joint status may still be available for 2025.","Place the death year first."]
    ],
    [
      ["Custodial Parent","Generally the parent with whom the child spent more nights during the year under the applicable custody rules."]
    ],
    [
      ["Publication 504","https://www.irs.gov/pub/irs-prior/p504--2025.pdf"],
      ["Publication 501","https://www.irs.gov/pub/irs-prior/p501--2025.pdf"],
      ["Publication 559","https://www.irs.gov/pub/irs-prior/p559--2025.pdf"],
      ["Form 8332 · Release and Revocation", "https://www.irs.gov/pub/irs-pdf/f8332.pdf"]
    ]
  ],
  [
    "1.5.3",
    "Injured Spouse and Innocent Spouse Relief",
    "When a client loses a refund, start with the notice. Was a valid overpayment diverted to someone else’s debt, or is the IRS collecting tax from a joint return?",
    "Form 8379 allocates an offset. Form 8857 requests relief from joint liability.",
    [
      ["Identify an Offset","An injured spouse may recover a share of a joint overpayment applied to the other spouse’s separate debt, such as past-due child support or a qualifying federal debt. Determine legal responsibility for that debt. Allocate income, payments, deductions and credits using Form 8379, including community property rules when applicable."],
      ["Investigate an Understatement","Joint returns generally create joint and several liability. Traditional innocent spouse relief examines whether an understatement arose from the other spouse’s erroneous items, whether the requester knew or had reason to know when signing and whether holding the requester liable would be inequitable. Obtain the signed return, notices and records showing what each spouse knew."],
      ["Compare the Other Routes","Separation of liability can allocate a deficiency for spouses who are divorced, legally separated, widowed or lived in separate households throughout the 12 months before requesting relief. Actual knowledge can bar allocation. Equitable relief can address a properly reported but unpaid balance as well as some understatements. Examine hardship, abuse, knowledge and other circumstances."],
      ["Watch the Clock","Generally request traditional relief or separation of liability within two years after the first qualifying IRS collection activity against the requester. Equitable relief uses separate collection or refund limitation periods. File Form 8857 promptly and document the triggering events."]
    ],
    ["Read the Notice","Identify what happened to the account.",["Joint Overpayment Diverted","Check Form 8379 and the separate debt."],["Joint Income Omitted","Investigate the understatement routes on Form 8857."],["Correct Balance Left Unpaid","Consider equitable relief."]],
    "A joint return produces a $4,200 overpayment. Treasury applies it to one spouse’s premarital support debt. The other spouse has no liability for that debt and calculates a $2,650 allocable share under Form 8379. Request that amount rather than automatically dividing $4,200 in half.",
    "A divorce decree assigning responsibility to one spouse generally does not release the other from federal joint liability.",
    "Which notice date would you need before advising a former spouse about the two-year filing period?",
    [
      ["A joint refund offsets only the husband’s old child support arrears. His wife wants her allocable share. What form should she investigate?",["Form 8857","Form 8379","Form 8332","Form 2848"],1,"The joint return produced an overpayment applied to a separate debt. Allocation addresses that issue.","Determine whether any tax was understated."],
      ["A joint return correctly reported income and tax, but the spouse who promised payment spent the money. Which route can address an underpayment?",["Separation of liability only","Traditional innocent spouse only","Injured spouse allocation","Equitable relief"],3,"Equitable relief can apply to an accurate but unpaid liability. The understatement routes require a different issue.","Read whether the return itself was accurate."],
      ["Former spouses divorced last month. A joint deficiency comes from the other spouse’s omitted receipts. Which fact can generally block separation of liability for that item?",["Actual knowledge of the item when signing","Filing jointly in the disputed year","The recent divorce alone","A separate current address"],0,"Actual knowledge can defeat allocation for that item. Divorce itself can satisfy a status condition.","Distinguish knowledge from marital eligibility."]
    ],
    [
      ["Joint and Several Liability","The IRS can generally collect the full unpaid joint tax from either spouse unless relief applies."]
    ],
    [
      ["Publication 971","https://www.irs.gov/pub/irs-prior/p971--2021.pdf"]
    ]
  ],
  [
    "1.5.4",
    "Adjusting Withholding and Estimated Payments",
    "A client expects a bonus in December and a large balance in April. Show two calculations, the amount needed to limit penalties and the amount needed to cover the expected bill.",
    "Project total tax, credit expected payments and select the payment method that fits the remaining calendar.",
    [
      ["Project the Whole Household","Annualize pay from current stubs. Include the spouse’s wages, freelance profit, benefits, gains and expected credits. Recompute income and employment taxes. Compare expected payments with projected total tax and the separate estimated tax safe harbor. Revisit after material changes."],
      ["Choose a Withholding Form","Employees use Form W-4, including the multiple-jobs step and extra withholding per pay period in Step 4(c). Use Form W-4P for periodic pensions and annuities. Form W-4R covers nonperiodic payments and eligible rollover distributions. Ordinary nonperiodic payments generally default to 10%. An eligible rollover distribution paid to the participant generally requires at least 20%.","Form W-4V requests voluntary withholding from specified government payments. Social Security choices include 7%, 10%, 12% or 22%. Unemployment withholding is 10%. Backup withholding serves a separate reporting purpose."],
      ["Choose the Timing","A wage earner may cover side income by increasing payroll withholding. Generally withholding is treated as paid evenly across the year. A late estimated payment is credited when paid. For irregular earnings review Form 2210 Schedule AI. A taxpayer without a withholding source can pay estimates using Form 1040-ES."]
    ],
    ["Compare Two Targets","Expected tax is $18,000 and projected withholding is $13,200.",["Avoid a Penalty","With a $15,000 safe harbor, find another $1,800 in timely payments."],["Cover the Whole Bill","Find $4,800 to reach projected tax."],["Use Six Checks","Add $300 per check for the first target or $800 for the second."]],
    "Val has eight checks left and projects $21,600 total tax with $18,400 already expected through withholding. A $20,000 safe harbor leaves a $1,600 shortfall. An extra $200 per check reaches it. To cover the full $3,200 gap she needs $400 per check.",
    "Step 4(c) asks for an amount per paycheck. Entering the annual shortage there can drain the next check.",
    "How would you revise the recommendation if only a pension payment remained?",
    [
      ["A retiree wants to change withholding from monthly pension payments. Which form fits?",["Form W-4P","Form W-4V","Form W-4R","Form 2210"],0,"Recurring pension payments use W-4P. W-4R addresses nonperiodic payments and eligible rollovers.","Check payment frequency."],
      ["Expected tax exceeds projected withholding by $2,880. With 12 equal checks left, what extra amount per check would cover it?",["$120","$2,880","$240","$288"],2,"Divide $2,880 by the 12 remaining pay periods. Payroll repeats that amount.","Count the remaining checks."],
      ["A $30,000 eligible pretax plan rollover distribution is paid directly to the employee. What minimum federal withholding generally applies?",["$3,000","$6,000","$0","$7,200"],1,"The usual minimum is 20%. A direct rollover to an eligible destination has different treatment.","Identify who receives the payment."]
    ],
    [
      ["Voluntary Withholding","Federal income tax deducted from eligible payments at the recipient’s request."]
    ],
    [
      ["Publication 505","https://www.irs.gov/pub/irs-prior/p505--2025.pdf"],
      ["Form W-4R","https://www.irs.gov/pub/irs-prior/fw4r--2025.pdf"],
      ["Form W-4P","https://www.irs.gov/pub/irs-prior/fw4p--2025.pdf"],
      ["Form W-4V","https://www.irs.gov/pub/irs-pdf/fw4v.pdf"]
    ]
  ],
  [
    "1.6.1",
    "Estate Tax and Income in Respect of a Decedent",
    "A family brings a final paycheck, a brokerage statement and an executor’s appointment. The same death can create filing duties for three different returns.",
    "Assign income to its recipient, value transferred property and check the estate filing threshold.",
    [
      ["Separate the Returns","A cash-method decedent’s final Form 1040 includes income received or constructively available through death. Use ordinary filing deadlines and generally a full standard deduction if eligible. Check joint filing, signature and Form 1310 refund rules. Estate administration income belongs on Form 1041 or flows to beneficiaries. A domestic estate generally files at $600 gross income or with a nonresident alien beneficiary."],
      ["Identify IRD","Income in respect of a decedent includes the right to taxable earnings or other amounts that were not properly reportable before death. The recipient reports income when recognized, generally preserving its character. Unpaid wages and pretax traditional IRA distributions are common examples. No date-of-death basis reset applies to IRD.","Suppose a cash-method consultant died before collecting an earned $9,000 fee. The estate collects it the following year. The estate reports ordinary income on Form 1041 for that year. If federal estate tax was paid on that right, the recipient including the income can deduct the attributable estate tax in the same income year under section 691(c). Look for the portion tied to this income. The entire estate tax bill is not deductible."],
      ["Test the Estate Return","For a U.S. citizen or resident dying in 2025, compare gross estate plus adjusted taxable gifts and any specific exemption with $13,990,000. The gross estate can include certain insurance proceeds, jointly owned assets and retained interests outside probate. Marital and charitable deductions affect taxable estate separately. The top rate is 40%. Nonresident noncitizens have separate situs, threshold and treaty rules."],
      ["Preserve Elections","Form 706 generally is due nine months after death. Form 4768 can extend filing. Portability requires an election to preserve a deceased spouse’s unused exclusion even for some smaller estates. Check limited late relief. Alternate valuation must reduce both gross estate and net combined estate and generation-skipping transfer tax. Value generally six months after death or on earlier disposition."]
    ],
    ["Separate the Assets","Assume ordinary date-of-death valuation.",["Inherited Shares","Generally take fair market value and long-term treatment."],["Unpaid Final Bonus","The person who collects the IRD generally reports compensation."],["Estate Bank Interest","Post-death income enters fiduciary accounting."]],
    "A citizen dies in 2025 with a $12.8 million gross estate and $1.5 million adjusted taxable gifts. Their $14.3 million total exceeds the filing threshold by $310,000. A qualifying marital deduction might eliminate estate tax without eliminating Form 706 filing.",
    "A small taxable estate can still require filing. The threshold calculation starts before marital and charitable deductions.",
    "What election might matter most if the surviving spouse already owns a growing business?",
    [
      ["An heir collects $9,000 earned but unavailable to a cash-method decedent before death. What generally happens?",["The inheritance exemption covers it","It receives market-value basis","The heir reports IRD","The final return always includes it"],2,"The right existed but the cash-method taxpayer could not yet receive it. The recipient reports IRD.","Ask whether the amount was available before death."],
      ["An estate below the ordinary filing threshold wants to preserve unused exclusion for the surviving spouse. What generally accomplishes this?",["A gift tax return on Form 709","A portability election on Form 706","A final estate return on Form 1041","A joint final Form 1040"],1,"The transfer of unused exclusion generally requires an estate return election.","Locate the transfer tax return."],
      ["An executor finds lower aggregate asset values six months later but no decrease in combined estate and GST tax. Is alternate valuation available?",["No, both reductions are required","Yes, any decline suffices","Yes, if heirs consent","Yes, automatically after six months"],0,"The combined tax test fails even though gross value fell.","Test aggregate value and tax separately."]
    ],
    [
      ["Income in Respect of a Decedent","Income rights surviving death that were not properly includible in the decedent’s prior or final income tax returns."]
    ],
    [
      ["Publication 559","https://www.irs.gov/pub/irs-prior/p559--2025.pdf"],
      ["Form 706 Instructions","https://www.irs.gov/pub/irs-prior/i706--2025.pdf"],
      ["Nonresident Estate Tax","https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states"]
    ]
  ],
  [
    "1.6.2",
    "Gift Tax and Form 709",
    "A parent can make a large gift, owe no immediate gift tax and still have a filing obligation. Separate annual exclusions from lifetime exclusion used.",
    "Group transfers by recipient, remove qualifying direct payments and test filing before calculating tax.",
    [
      ["Identify the Gift","A completed transfer for less than adequate consideration generally creates a gift equal to value given less value received. The donor generally reports it. A recipient ordinarily excludes the gift from income but takes the applicable gift basis for later dispositions."],
      ["Apply the Annual Exclusion","For 2025 each donor generally excludes up to $19,000 of present-interest gifts to each recipient. Future interests generally get no annual exclusion and can trigger Form 709 from the first dollar. Qualifying transfers to a U.S. citizen spouse generally receive an unlimited marital deduction. Qualifying present-interest gifts to a noncitizen spouse have a special $190,000 annual limit."],
      ["Separate Direct Payments","Tuition paid directly to a qualifying institution and qualifying unreimbursed medical care paid directly to a provider can be excluded without using the annual amount. Room and board are outside the tuition exclusion. A check to the student uses ordinary gift rules even if spent on tuition."],
      ["Check Elections and Filing","Eligible spouses can consent to treat qualifying gifts to third parties during the year as half from each. Form 709 returns are individual. Review both exceptions allowing only one spouse to file. An eligible 529 contribution election can spread up to $95,000 per donor per beneficiary across five years. The 2025 return generally is due April 15, 2026.","Taxable gifts ordinarily consume available unified exclusion before out-of-pocket federal tax. Include earlier taxable gifts in the calculation."]
    ],
    ["Follow a $30,000 Transfer","Assume a single donor and no other gifts to this recipient.",["Tuition Paid to the College","Qualifying tuition is excluded directly."],["Cash Paid to the Student","$11,000 exceeds the annual exclusion."],["Future Interest in Trust","The full $30,000 may be taxable with no present-interest exclusion."]],
    "Aunt Bea pays $27,000 directly for qualifying tuition and $8,000 for housing. She also sends $17,000 cash. Remove tuition, combine $8,000 and $17,000, and subtract $19,000. Report a $6,000 taxable gift. Ample remaining exclusion means no current gift tax.",
    "Two spouses consenting to split gifts cannot file one joint gift return. The instructions also contain exceptions to filing two separate returns.",
    "How would the answer change if Bea sent the full tuition payment to the student?",
    [
      ["One donor gives $18,000 each to three adult children in 2025 with no other gifts. How much exceeds the annual exclusions?",["$35,000","$54,000","$16,000","$0"],3,"Each recipient has a separate $19,000 present-interest exclusion. Aggregating all three recipients is incorrect.","Group amounts by donee."],
      ["A grandparent pays $24,000 directly to a hospital for qualifying unreimbursed surgery and gives the patient $21,000 cash. What taxable gift remains?",["$2,000","$26,000","$21,000","$0"],0,"The provider payment qualifies separately. Cash exceeds the annual exclusion by $2,000.","Remove direct medical payments first."],
      ["A donor transfers a $12,000 future interest with no right to present enjoyment and no special exception. Which statement fits?",["The annual exclusion covers it","Only $6,000 is taxable","It generally requires Form 709","The recipient files Form 709"],2,"A future interest can require filing below $19,000. The donor reports it.","Check when enjoyment begins."]
    ],
    [
      ["Present Interest","An immediate right to use, possess or enjoy property or its income."]
    ],
    [
      ["Form 709 Instructions","https://www.irs.gov/pub/irs-prior/i709--2025.pdf"],
      ["Publication 551","https://www.irs.gov/pub/irs-prior/p551--2025.pdf"]
    ]
  ],
  [
    "1.6.3",
    "Foreign Earned Income and the Foreign Tax Credit",
    "An employee abroad can face two income taxes on the same pay. Compare the available relief after locating the work and determining the qualifying period.",
    "Use Form 2555 for eligible earnings. Use Form 1116 for qualifying foreign tax on income that remains taxable.",
    [
      ["Locate the Income","U.S. citizens and resident aliens generally report worldwide income. Compensation generally follows the place services are performed. Foreign dividends and pensions do not become earned income because they arrive in a foreign bank. Pay for work as a U.S. government employee cannot qualify for the foreign earned income exclusion."],
      ["Establish Eligibility","Require a tax home in a foreign country and consider whether a U.S. abode defeats the claim. The bona fide residence test generally requires an uninterrupted period including an entire tax year for a U.S. citizen or qualifying treaty-country resident alien. The physical presence test generally requires 330 full days in foreign countries during any consecutive 12 months. Count full days and examine time in international waters."],
      ["Calculate the Exclusion","The 2025 ceiling is $130,000 per qualifying person, prorated by qualifying days in the tax year and limited to eligible earnings. Test the housing exclusion for employer-provided amounts or housing deduction for self-employed amounts. Compute tax on remaining income using the applicable foreign earned income tax worksheet. The exclusion generally does not remove self-employment tax. Check any applicable totalization agreement."],
      ["Compare the Credit","Form 1116 generally limits the credit by category to U.S. tax attributable to foreign-source taxable income. Remove foreign tax allocable to excluded income. Qualifying excess credits generally carry back one year and forward ten. Eligible passive foreign income reported on qualified statements can support an election to skip Form 1116 when total qualified foreign taxes are at most $300 or $600 jointly. Check all election conditions."]
    ],
    ["Classify the Receipt","Assume a qualifying foreign tax home and presence period.",["Local Salary","Potentially eligible for the earnings exclusion."],["Foreign Dividends","Consider passive-category foreign tax credit."],["U.S. Government Salary","The employee exclusion restriction applies even for work abroad."]],
    "A U.S. citizen qualifies all year and receives $146,000 eligible foreign wages plus $6,000 foreign dividends. Ignoring housing relief, $130,000 of wages can be excluded. The other $16,000 of wages and $6,000 dividends remain in the calculation. Allocate foreign taxes before testing the credit.",
    "A foreign employer’s address does not convert services performed from a U.S. home into foreign workdays.",
    "Why might an employee in a high-tax country prefer the credit without electing the exclusion?",
    [
      ["A citizen with a foreign tax home spends 330 full days in foreign countries during a 12-month period crossing two calendar years. Which test can that satisfy?",["Bona fide residence automatically","Physical presence","The U.S. substantial presence test","None because the years differ"],1,"The 12 consecutive months can cross calendar years. Bona fide residence has a separate full-tax-year requirement.","Identify which test counts days."],
      ["A qualifying worker has $98,000 foreign salary and $13,000 foreign dividends for the full year. What maximum can the earnings exclusion cover?",["$111,000","$130,000","$98,000","$13,000"],2,"Salary qualifies up to actual eligible earnings. Dividends cannot fill unused exclusion space.","Classify the income before applying the cap."],
      ["A taxpayer excludes all foreign salary and pays foreign tax solely on that salary. What credit is generally available for that tax?",["$0","The full foreign tax","Half the foreign tax","An automatic $300"],0,"Tax allocated to excluded wages does not also produce a foreign tax credit. The simplified election cannot change that.","Avoid overlapping relief on the same income."]
    ],
    [
      ["Foreign Tax Home","Generally the taxpayer’s principal place of business or employment located in a foreign country, subject to the U.S. abode rule."]
    ],
    [
      ["Form 2555 Instructions","https://www.irs.gov/pub/irs-prior/i2555--2025.pdf"],
      ["Publication 54","https://www.irs.gov/pub/irs-prior/p54--2025.pdf"],
      ["Publication 514","https://www.irs.gov/pub/irs-prior/p514--2025.pdf"]
    ]
  ],
  [
    "1.6.4",
    "Foreign Accounts, FBAR and Form 8938",
    "One account can require two disclosures even if it earned no interest. Prepare one inventory and run two distinct tests against it.",
    "FBAR goes to FinCEN. Form 8938 goes with the federal income tax return.",
    [
      ["Inventory Accounts and Authority","List financial accounts outside the United States, ownership, signature authority, annual high values and year-end balances. Convert foreign amounts using the required exchange rates. Also identify direct foreign financial assets outside accounts, such as stock issued by a foreign corporation. Income reporting is a separate obligation."],
      ["Test FBAR","A U.S. person generally files FinCEN Form 114 when the aggregate maximum value of covered foreign financial accounts exceeds $10,000 during the calendar year. Include covered signature authority even without ownership, subject to exceptions. File electronically with FinCEN by April 15, 2026 for 2025, with an automatic extension to October 15. Keep the required FBAR records for five years."],
      ["Test Form 8938","For an individual required to file a federal income tax return and living in the United States, specified foreign financial assets must exceed $50,000 at year-end or $75,000 at any time. Joint filers use $100,000 or $150,000. For qualifying filers abroad, the respective limits are $200,000 or $300,000 and jointly $400,000 or $600,000.","Count eligible financial interests, generally excluding mere signature authority. Direct foreign real estate is generally outside Form 8938, though an interest in a foreign entity holding it can count. Attach Form 8938 to the income tax return by its due date including extensions. Review Schedule B Part III separately."]
    ],
    ["Compare One Foreign Bank Account","Assume a U.S.-resident single filer, required return and no other assets.",["$9,000 All Year","Neither dollar threshold is met."],["$22,000 All Year","FBAR generally applies alone."],["$82,000 Peak and $41,000 at Year-End","The peak triggers both reports."]],
    "A single U.S. resident has two foreign accounts simultaneously worth $6,700 and $5,900. Their combined value is $12,600. She also directly holds foreign company stock worth $42,000. At year-end all values are unchanged. The accounts trigger FBAR. The $54,600 of specified assets also crosses the $50,000 Form 8938 year-end threshold.",
    "The $10,000 FBAR threshold applies across accounts. Splitting money among banks does not reset it.",
    "How would the result change if the taxpayer held only signature authority over one account?",
    [
      ["A domestic joint couple has a foreign account peaking at $120,000 and ending at $90,000. No other specified assets exist. Which disclosure generally applies?",["Both forms","Neither form","Form 8938 only","FBAR only"],3,"FBAR exceeds $10,000. The joint year-end and anytime Form 8938 thresholds both remain unmet.","Choose the joint limits before comparing amounts."],
      ["A single domestic taxpayer required to file directly owns $60,000 foreign corporate stock outside any financial account all year. No accounts exist. What generally applies?",["Form 8938 only","FBAR only","Both","Neither"],0,"Direct foreign shares can be specified assets for Form 8938. FBAR requires a covered account.","Separate the investment itself from its custodian."],
      ["Where does a taxpayer submit the 2025 FBAR?",["With Schedule B","With Form 8938","Electronically to FinCEN","With the state return"],2,"FinCEN receives the separate report. Schedule B may ask about the filing obligation.","Identify the receiving agency."]
    ],
    [
      ["Signature Authority","Authority to control disposition of account assets by direct communication with the institution, alone or with others."]
    ],
    [
      ["IRS Foreign Reporting Comparison","https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements"],
      ["Form 8938 Instructions","https://www.irs.gov/instructions/i8938"]
    ]
  ],
  [
    "1.6.5",
    "Amended Individual Returns and Refund Claims",
    "A corrected statement arrives after a return was accepted. Reconstruct what changed, whether the IRS already adjusted it and which deadline controls recovery.",
    "Use Form 1040-X to explain substantive corrections. Check filing timeliness and the refund lookback independently.",
    [
      ["Decide Whether to Amend","Correct omitted receipts, basis errors, missed credits or an eligible filing-status change. A simple arithmetic error may be corrected during IRS processing. If the IRS has proposed changes, read the notice and follow its response instructions. Avoid sending an amendment that duplicates an adjustment already made."],
      ["Reconstruct Three Columns","In column A show amounts originally reported or previously adjusted. Column B shows the net change and column C shows the corrected total. Recompute affected deductions, tax, credits and payments, attach required corrected schedules and explain why each material amount changed. Use a separate amended return for each year and consider state consequences."],
      ["Test Time and Amount","For an original return already filed, a refund claim generally must be filed by the later of three years from filing or two years from payment. A timely early return generally counts as filed on its due date. Under the three-year route, recoverable payments generally look back three years plus applicable filing extensions. Under the two-year route, recovery generally reaches only payments made within two years before the claim.","Check special periods for worthless securities, bad debts and foreign tax claims. Pay additional tax promptly because interest generally runs from the original payment deadline."],
      ["Check Filing Status","Separate returns can generally be changed to a joint return within three years from the original unextended due date, subject to restrictions. Joint to separate generally closes after the original return deadline. Check limited exceptions such as an eligible personal representative acting after a death."]
    ],
    ["Read Across Form 1040-X","Assume the IRS already increased original interest from $500 to $700.",["Column A","Enter the adjusted $700."],["Column B","A corrected total of $950 requires another $250."],["Column C","Show $950, then trace dependent changes."]],
    "A taxpayer filed a 2025 return on March 10, 2026 and paid all tax through withholding. Treat both filing and withholding as of April 15, 2026 for the ordinary federal refund analysis. A claim filed in March 2029 falls within three years. Check the lookback to confirm that the withholding is recoverable.",
    "The deadline for a refund claim and the dollar amount recoverable are separate tests. A recent partial payment may preserve only that amount.",
    "Which schedules would change if the missing form reported freelance receipts instead of interest?",
    [
      ["The IRS previously changed AGI from $62,000 to $64,000. A further $1,500 adjustment is needed. What belongs in column A?",["$62,000","$64,000","$65,500","$1,500"],1,"Start from the previously adjusted amount. Column B carries the new change.","Identify the current baseline."],
      ["A filer paid $800 last year and all other tax five years ago. Only the two-year refund route remains and no exception applies. What is the maximum reachable payment?",["All tax ever paid","$0","The original withholding","$800"],3,"Only the recent payment lies inside the two-year lookback. Actual refund still depends on overpayment.","Trace payments individually."],
      ["A couple filed jointly and wants separate returns six months after the original deadline. No exception applies. What is the ordinary result?",["The switch is unavailable","Either spouse can amend alone","Three years remain automatically","Payment of all tax allows the change"],0,"The ordinary joint-to-separate window has closed. The broader three-year rule usually concerns the opposite direction.","Check which direction the change goes."]
    ],
    [
      ["Refund Lookback Period","The period before a timely claim used to determine which tax payments can be recovered."]
    ],
    [
      ["Form 1040-X Instructions","https://www.irs.gov/pub/irs-prior/i1040x--2025.pdf"]
    ]
  ]
]
