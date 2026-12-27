// Lessons added Dec 2026 for topics the course had only mentioned in passing.
// Same compact shape as part2.js: [id, title, lead, recall, sections,
// [graphic title, caption, ...flow], example, trap, focus, checks, vocabulary, citations].
export default [
  [
    '2.4.3',
    'Optional Basis Adjustments Under Sections 754, 743 and 734',
    'A buyer pays $90,000 for a partner’s interest, but the partnership’s books show only $50,000 of asset basis behind it. When the partnership later sells those assets, who reports the extra $40,000 of gain?',
    'Compare the buyer’s outside basis with her share of inside basis. With a section 754 election in effect, or a substantial built-in loss, adjust inside basis for that partner alone.',
    [
      ['Spot the Gap', 'When an interest is bought or inherited, the new partner’s outside basis reflects the price paid or the value at death. The partnership’s inside basis in its assets does not change by itself. Without an adjustment, the buyer can be allocated gain she already paid for when the partnership later sells appreciated property, and she recovers that cost only when she sells or liquidates her interest.'],
      ['Make or Check the Election', 'A section 754 election is made in a written statement filed with a timely partnership return, including extensions. Once made, it applies to the year filed and every later year unless revoked. It covers transfers under section 743 and distributions under section 734. A substantial built-in loss of more than $250,000 requires a downward adjustment on a transfer even without an election.'],
      ['Allocate the Adjustment', 'Under section 743(b), the adjustment is the difference between the transferee’s outside basis and her share of inside basis. That share equals her interest in previously taxed capital plus her share of partnership liabilities. The adjustment belongs to the transferee alone, so the common basis used by the other partners stays the same. The regulations then spread it among the assets so each asset’s built-in gain or loss is matched.'],
    ],
    ['A $40,000 Step-Up', 'Assume a section 754 election and one asset.', ['Outside Basis', 'The buyer paid $90,000 for the interest.'], ['Inside Share', 'Her share of asset basis is $50,000.'], ['Adjustment', 'Add $40,000 of basis for her alone.']],
    'Kai buys a one-third interest for $90,000. The partnership owns land with a $150,000 basis and a $270,000 value and has no debt. His share of inside basis is $50,000. With a section 754 election, his 743(b) adjustment is $40,000. If the land later sells for $270,000, the partnership gain is $120,000. His one-third share is $40,000, and his adjustment reduces it to zero.',
    'The election belongs to the partnership, not the buyer. A buyer who pays for appreciation should confirm that the partnership will file the statement with a timely return.',
    'What changes if the land is worth only $90,000 when Kai buys in and no election is in effect?',
    [
      ['A buyer’s outside basis is $120,000 and her share of inside basis is $95,000. A section 754 election is in effect. What is her 743(b) adjustment?', ['A $25,000 decrease', 'A $25,000 increase', 'A $95,000 increase', 'No adjustment'], 1, 'The adjustment is outside basis minus her share of inside basis, here an increase of $25,000.', 'Compare what she paid with what the books carry.'],
      ['A partnership has no section 754 election. A partner sells his interest when asset basis exceeds value by $300,000. What follows?', ['No adjustment at all', 'An optional increase', 'A required downward adjustment', 'A new partnership return'], 2, 'A built-in loss of more than $250,000 is substantial, so section 743(b) applies without an election.', 'Test the size of the built-in loss.'],
      ['Who benefits from a 743(b) increase?', ['All partners equally', 'Only the transferee', 'Only the selling partner', 'The partnership as a whole'], 1, 'The adjustment is to partnership property with respect to the transferee only.', 'Whose purchase created the gap?'],
    ],
    [['Inside Basis', 'The partnership’s adjusted basis in the assets it owns.'], ['Outside Basis', 'A partner’s adjusted basis in the partnership interest itself.']],
    [['IRC §743', 'https://www.law.cornell.edu/uscode/text/26/743'], ['IRC §754', 'https://www.law.cornell.edu/uscode/text/26/754']],
  ],
]
