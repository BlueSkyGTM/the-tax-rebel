// Targeted quiz questions. They join their lesson's quiz and practice sets and add
// depth where the exam weight is heaviest relative to the existing bank.
// Each row: [lesson id, source key (deep by default, or collection:key for Part 3 Chapter 7), type, difficulty, prompt, answers, why, hint].
// The first answer is correct; answers are shuffled when shown.
import part1 from './part1.js'
import part2 from './part2.js'
import part3 from './part3.js'

export default [...part1, ...part2, ...part3]
