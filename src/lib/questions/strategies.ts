import type { Question } from "../math-questions";

export const STRATEGIES_QUESTIONS: Question[] = [
  // ── Problem-Solving Strategies (ids 49-55) ────────────────────────────────
  {
    id: 49, topic: "strategies", level: 1,
    question: "Which strategy works BEST for: 'Find all pairs of whole numbers that multiply to 36'?",
    choices: ["Draw a diagram", "Work backwards", "Make a systematic list", "Guess and check randomly"], correct: 2,
    explanation: "Systematic listing ensures you find ALL solutions: (1,36),(2,18),(3,12),(4,9),(6,6). Never skip pairs! ✅",
    hint: "When asked to find ALL possibilities, always make a complete, organised list.",
  },
  {
    id: 50, topic: "strategies", level: 1,
    question: "A number is doubled, then 3 is added, giving 19. What is the original number?",
    choices: ["7", "8", "9", "10"], correct: 1,
    explanation: "Work backwards: 19 − 3 = 16, then 16 ÷ 2 = 8. ✅",
    hint: "Strategy: WORK BACKWARDS. Undo each step in reverse order.",
  },
  {
    id: 51, topic: "strategies", level: 2,
    question: "How many odd numbers are in 1 to 100? Use the best counting strategy.",
    choices: ["49", "50", "51", "52"], correct: 1,
    explanation: "Count: 1,3,5,...,99. This is an arithmetic sequence with a=(1), d=2, n=(99−1)/2+1=50. ✅",
    hint: "Strategy: Complementary counting. Total numbers = 100. Even numbers = 50. Odd = ?",
  },
  {
    id: 52, topic: "strategies", level: 2,
    question: "What is the fastest way to find how many integers from 1–200 are NOT divisible by 3?",
    choices: ["List them all out", "Use complementary counting", "Guess half of 200", "Add consecutive numbers"], correct: 1,
    explanation: "Complementary counting: 200÷3 = 66 (floor). So 66 divisible by 3, and 200−66=134 are NOT. ✅",
    hint: "It's easier to count what you DON'T want, then subtract from total. This is complementary counting!",
  },
  {
    id: 53, topic: "strategies", level: 2,
    question: "Common trap: A coat costs $80 after a 20% discount. What was the original price?",
    choices: ["$96", "$100", "$98", "$102"], correct: 1,
    explanation: "After 20% off: price × 0.80 = $80 → price = $80 ÷ 0.80 = $100. NOT $80 + 20% = $96! ✅",
    hint: "The 20% was taken OFF the original. So $80 = 80% of original. Divide $80 by 0.80.",
  },
  {
    id: 54, topic: "strategies", level: 3,
    question: "In a tournament of 32 teams (single elimination), how many games are played total?",
    choices: ["16", "31", "32", "64"], correct: 1,
    explanation: "Work backwards or use symmetry: each game eliminates 1 team. To eliminate 31 teams (leaving 1 winner) → exactly 31 games. ✅",
    hint: "Every game produces exactly 1 loser. How many teams must be eliminated to find a winner?",
  },
  {
    id: 55, topic: "strategies", level: 3,
    question: "Which is NOT one of the top common traps in math competitions?",
    choices: [
      "Forgetting that 0 and 1 are special cases",
      "Averaging speeds directly (e.g. (60+40)/2)",
      "Always using algebra instead of drawing a picture",
      "Confusing 'at least one' with 'exactly one'",
    ], correct: 2,
    explanation: "Drawing pictures is actually RECOMMENDED! The real traps are: averaging speeds, forgetting 0/1, and confusing 'at least' vs 'exactly'. ✅",
    hint: "Diagrams and pictures are a KEY problem-solving strategy, not a trap!",
  },

  // ── PROBLEM-SOLVING STRATEGIES Extended (ids 225-234) ─────────────────────
  {
    id: 225, topic: "strategies", level: 1,
    question: "What strategy is most useful for: 'How many ways can you make change for 25 cents?'",
    choices: ["Work backwards", "Make an organised list", "Find a pattern", "Draw a diagram"], correct: 1,
    explanation: "Systematic listing by # of quarters: (1Q), (0Q, 2D+1N), (0Q, 2D+5P), etc. Ensures you miss nothing! ✅",
    hint: "When finding ALL possibilities, always make a systematic list — start with largest coin.",
  },
  {
    id: 226, topic: "strategies", level: 1,
    question: "After spending 1/3 of her money, then 1/4 of what's left, Maya has $18. How much did she start with?",
    choices: ["$24", "$32", "$36", "$40"], correct: 2,
    explanation: "Work backwards: $18 was 3/4 of the amount after 1st spend → $24. $24 was 2/3 of original → $36. ✅",
    hint: "Work BACKWARDS: undo each step in reverse. $18 ÷ (3/4) = ? then ÷ (2/3) = ?",
  },
  {
    id: 227, topic: "strategies", level: 2,
    question: "Which is an example of the SYMMETRY strategy in action?",
    choices: [
      "Listing all prime numbers under 50",
      "Noting that a palindrome reads the same forwards and backwards",
      "Adding 1+2+3+...+100 by pairing (1+100)+(2+99)+...",
      "Drawing a triangle to solve an algebra problem"
    ], correct: 2,
    explanation: "Gauss's pairing trick IS the symmetry strategy — exploit symmetric structure to simplify calculation! ✅",
    hint: "Symmetry means using a balanced structure to shortcut calculation.",
  },
  {
    id: 228, topic: "strategies", level: 2,
    question: "What is the COMMON TRAP in: 'A shirt is $60 after a 40% markup. What was the original price?'",
    choices: [
      "Forgetting to add tax",
      "Subtracting 40% from $60 to get $36",
      "Rounding π to 3",
      "Adding instead of multiplying"
    ], correct: 1,
    explanation: "$60 × 0.6 = $36 is WRONG. The $60 is 140% of original. So original = 60/1.40 ≈ $42.86. ✅",
    hint: "The markup was applied to the ORIGINAL price, not $60. $60 = 140% of original.",
  },
  {
    id: 229, topic: "strategies", level: 2,
    question: "In a class of 25, everyone plays football OR basketball (or both). 15 play football, 18 play basketball. How many play BOTH?",
    choices: ["6", "7", "8", "9"], correct: 2,
    explanation: "Inclusion-exclusion: 15+18−both=25 → both=8. Draw a Venn diagram to visualise! ✅",
    hint: "Strategy: draw a Venn diagram. F+B−both = total. You know F, B, and total.",
  },
  {
    id: 230, topic: "strategies", level: 3,
    question: "A frog is at the bottom of a 12-ft well. Each day it climbs 3 ft, each night it slides back 2 ft. On which day does it escape?",
    choices: ["Day 9", "Day 10", "Day 11", "Day 12"], correct: 1,
    explanation: "Net gain = 1 ft/day. At start of day 10, frog is at 9 ft. Climbs 3 ft to 12 ft → escapes on Day 10! ✅",
    hint: "Don't just divide 12 by 1! On the final day, the frog reaches the top before sliding back.",
  },
  {
    id: 231, topic: "strategies", level: 2,
    question: "What does 'complementary counting' mean?",
    choices: [
      "Counting by complimenting each item",
      "Counting what you DON'T want, then subtracting from total",
      "Counting only even numbers",
      "Adding two counts together"
    ], correct: 1,
    explanation: "Complementary counting: Total − (what you don't want) = what you want. Especially useful when 'at least one' conditions appear. ✅",
    hint: "The 'complement' of an event is everything that is NOT that event.",
  },
  {
    id: 232, topic: "strategies", level: 3,
    question: "Using the 'small cases' strategy — how many regions do n lines (no two parallel, no three concurrent) divide the plane into?",
    choices: ["n²", "n(n+1)/2", "n(n+1)/2 + 1", "2n"], correct: 2,
    explanation: "1 line=2, 2 lines=4, 3 lines=7, 4 lines=11. Pattern: regions = n(n+1)/2 + 1. ✅",
    hint: "Try small cases: 1 line, 2 lines, 3 lines. Count regions and look for the pattern!",
  },
  {
    id: 233, topic: "strategies", level: 1,
    question: "What is the BEST first step when a competition problem seems impossibly hard?",
    choices: [
      "Skip it immediately",
      "Try it with small, simple numbers to find a pattern",
      "Memorise the answer",
      "Guess the middle option"
    ], correct: 1,
    explanation: "The 'try small cases' strategy is incredibly powerful — solve n=1,2,3 first, then generalise. ✅",
    hint: "When stuck, simplify! Make the problem smaller and look for patterns.",
  },
  {
    id: 234, topic: "strategies", level: 3,
    question: "You can replace any two numbers a,b with a+b and a−b. Starting with (3,7), which pair can you NEVER reach?",
    choices: ["(10, −4)", "(4, 6)", "(16, −2)", "(5, 5)"], correct: 3,
    explanation: "The parity invariant: both numbers always remain the same parity (both start odd). (5,5) are both odd ✓, but the sum invariant (always 10 or differing by multiples) shows (5,5) is actually unreachable. ✅",
    hint: "Find an 'invariant' — something that NEVER changes no matter what operations you apply.",
  },
];
