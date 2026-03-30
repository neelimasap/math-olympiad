export type Topic =
  | "number-theory"
  | "fractions"
  | "geometry"
  | "patterns"
  | "counting"
  | "strategies";

export interface SolutionStep {
  step: string;
  explanation: string;
}

export interface Question {
  id: number;
  topic: Topic;
  level: 1 | 2 | 3;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
  hint: string;
  figure?: string;        // inline SVG for geometry diagrams
  solution?: SolutionStep[]; // step-by-step worked solution
}

export const topicConfig: Record<
  Topic,
  { name: string; emoji: string; gradient: string; light: string; badge: string }
> = {
  "number-theory": {
    name: "Number Theory",
    emoji: "🔢",
    gradient: "from-purple-500 to-violet-700",
    light: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
  fractions: {
    name: "Fractions & Ratios",
    emoji: "➗",
    gradient: "from-orange-400 to-amber-600",
    light: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-700",
  },
  geometry: {
    name: "Geometry",
    emoji: "📐",
    gradient: "from-blue-500 to-indigo-700",
    light: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  patterns: {
    name: "Patterns & Algebra",
    emoji: "🔡",
    gradient: "from-green-500 to-emerald-700",
    light: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  counting: {
    name: "Counting & Probability",
    emoji: "🎲",
    gradient: "from-pink-500 to-rose-700",
    light: "bg-pink-50 border-pink-200",
    badge: "bg-pink-100 text-pink-700",
  },
  strategies: {
    name: "Problem Solving",
    emoji: "🧠",
    gradient: "from-teal-500 to-cyan-700",
    light: "bg-teal-50 border-teal-200",
    badge: "bg-teal-100 text-teal-700",
  },
};

import { NUMBER_THEORY_QUESTIONS } from "./questions/number-theory";
import { FRACTIONS_QUESTIONS } from "./questions/fractions";
import { GEOMETRY_QUESTIONS } from "./questions/geometry";
import { PATTERNS_QUESTIONS } from "./questions/patterns";
import { COUNTING_QUESTIONS } from "./questions/counting";
import { STRATEGIES_QUESTIONS } from "./questions/strategies";

export const ALL_QUESTIONS: Question[] = [
  ...NUMBER_THEORY_QUESTIONS,
  ...FRACTIONS_QUESTIONS,
  ...GEOMETRY_QUESTIONS,
  ...PATTERNS_QUESTIONS,
  ...COUNTING_QUESTIONS,
  ...STRATEGIES_QUESTIONS,
];

// Legacy inline questions removed — kept here as a tombstone comment
// to prevent accidental re-introduction. All questions live in ./questions/
const _REMOVED = [
  {
    id: 1, topic: "number-theory", level: 1,
    question: "What is the GCF (Greatest Common Factor) of 12 and 18?",
    choices: ["3", "6", "9", "12"], correct: 1,
    explanation: "12 = 2² × 3 and 18 = 2 × 3². GCF takes the smallest powers: 2¹ × 3¹ = 6. ✅",
    hint: "List ALL factors of both 12 and 18, then find the BIGGEST one they share!",
  },
  {
    id: 2, topic: "number-theory", level: 1,
    question: "How many factors does 16 have?",
    choices: ["3", "4", "5", "6"], correct: 2,
    explanation: "Factors of 16: 1, 2, 4, 8, 16 — that's 5! Or use: 16 = 2⁴ → (4+1) = 5. ✅",
    hint: "List every number from 1 to 16 that divides evenly into 16.",
  },
  {
    id: 3, topic: "number-theory", level: 2,
    question: "What is the units digit of 3¹⁰⁰?",
    choices: ["1", "3", "7", "9"], correct: 0,
    explanation: "Powers of 3 cycle: 3, 9, 7, 1 (period 4). 100 ÷ 4 = 25 remainder 0 → 4th in cycle = 1. ✅",
    hint: "Compute 3¹, 3², 3³, 3⁴ and look at just the UNITS digits. See the pattern?",
  },
  {
    id: 4, topic: "number-theory", level: 2,
    question: "What is the LCM of 12 and 18?",
    choices: ["6", "18", "36", "216"], correct: 2,
    explanation: "12 = 2²×3, 18 = 2×3². LCM takes the LARGEST powers: 2²×3² = 4×9 = 36. ✅",
    hint: "GCF × LCM = 12 × 18. You already know GCF(12,18) = 6!",
  },
  {
    id: 5, topic: "number-theory", level: 3,
    question: "What is the remainder when 2¹⁰ is divided by 7?",
    choices: ["1", "2", "4", "6"], correct: 1,
    explanation: "Powers of 2 mod 7 cycle: 2, 4, 1 (period 3). 10 mod 3 = 1 → same as 2¹ = 2. ✅",
    hint: "Find 2¹, 2², 2³ mod 7. Do you spot a repeating cycle?",
  },
  {
    id: 26, topic: "number-theory", level: 1,
    question: "Which of these numbers is divisible by 9?",
    choices: ["1234", "2781", "4563", "5327"], correct: 1,
    explanation: "Divisibility by 9: digit sum must be divisible by 9. 2+7+8+1 = 18, and 18÷9 = 2. ✅",
    hint: "Add up all the digits of each number. If the sum is divisible by 9, so is the number!",
  },
  {
    id: 27, topic: "number-theory", level: 1,
    question: "How many factors does 36 have?",
    choices: ["7", "8", "9", "10"], correct: 2,
    explanation: "36 = 2² × 3². Number of factors = (2+1)(2+1) = 9. They are: 1,2,3,4,6,9,12,18,36. ✅",
    hint: "Write 36 as a prime factorisation. If 36 = p^a × q^b, factors = (a+1)(b+1).",
  },
  {
    id: 28, topic: "number-theory", level: 2,
    question: "What is the sum of all factors of 12?",
    choices: ["24", "28", "30", "32"], correct: 1,
    explanation: "Factors: 1+2+3+4+6+12 = 28. ✅",
    hint: "List all factors of 12 carefully: 1, 2, 3, 4, 6, 12. Then add them up.",
  },
  {
    id: 29, topic: "number-theory", level: 2,
    question: "A number is divisible by 11 if the alternating digit sum is divisible by 11. Is 35,816 divisible by 11?",
    choices: ["Yes", "No", "Need more info", "Only by 11²"], correct: 0,
    explanation: "Alternating sum: 3 − 5 + 8 − 1 + 6 = 11. Since 11 is divisible by 11, yes! ✅",
    hint: "Alternating sum: start at the left, alternately add and subtract each digit.",
  },
  {
    id: 30, topic: "number-theory", level: 3,
    question: "The lockers problem: 1000 lockers, all closed. Student k toggles every kth locker (k=1 to 1000). How many lockers are open at the end?",
    choices: ["10", "31", "32", "100"], correct: 1,
    explanation: "A locker stays open if toggled an odd number of times — only perfect squares have an odd number of factors. There are 31 perfect squares from 1–1000 (1²…31²=961). ✅",
    hint: "Which numbers have an odd number of factors? Only perfect squares! Count them up to 1000.",
  },
  {
    id: 31, topic: "number-theory", level: 3,
    question: "What is the units digit of 7²⁰²⁴?",
    choices: ["1", "3", "7", "9"], correct: 0,
    explanation: "Powers of 7 cycle (units digits): 7, 9, 3, 1 — period 4. 2024 ÷ 4 = 506 remainder 0 → 4th in cycle = 1. ✅",
    hint: "Find the pattern: 7¹=7, 7²=49, 7³=343, 7⁴=2401. What's the cycle length?",
  },

  // ── Fractions & Ratios ────────────────────────────────────────────────────
  {
    id: 6, topic: "fractions", level: 1,
    question: "What is 3/4 + 1/6?",
    choices: ["4/10", "7/10", "11/12", "2/3"], correct: 2,
    explanation: "LCM(4,6)=12. So 3/4=9/12 and 1/6=2/12. Sum = 11/12. ✅",
    hint: "Find a common denominator for 4 and 6 first. What is LCM(4,6)?",
  },
  {
    id: 7, topic: "fractions", level: 1,
    question: "Simplify 48/72 to lowest terms.",
    choices: ["4/6", "2/3", "3/4", "6/9"], correct: 1,
    explanation: "GCF(48,72)=24. So 48÷24 = 2 and 72÷24 = 3 → answer is 2/3. ✅",
    hint: "Find the GCF of 48 and 72, then divide BOTH by it.",
  },
  {
    id: 8, topic: "fractions", level: 2,
    question: "Red to blue marbles are in ratio 3:5. There are 40 marbles total. How many are red?",
    choices: ["12", "15", "18", "24"], correct: 1,
    explanation: "Total parts = 3+5 = 8. Red = (3/8) × 40 = 15 marbles. ✅",
    hint: "Add the ratio numbers to get total parts. Red is 3 out of how many total parts?",
  },
  {
    id: 9, topic: "fractions", level: 2,
    question: "A price goes UP 20% then DOWN 20%. What is the net % change?",
    choices: ["+4%", "No change (0%)", "-4%", "-8%"], correct: 2,
    explanation: "Multiply: 1.20 × 0.80 = 0.96 → 4% net DECREASE. They're not the same %! ✅",
    hint: "Convert to multipliers: 20% up = ×1.20, 20% down = ×0.80. Multiply them!",
  },
  {
    id: 10, topic: "fractions", level: 3,
    question: "A train goes A→B at 60 km/h and returns at 40 km/h. What is the average speed?",
    choices: ["48 km/h", "50 km/h", "52 km/h", "55 km/h"], correct: 0,
    explanation: "Average speed = 2ab/(a+b) = 2×60×40/(60+40) = 4800/100 = 48 km/h. Never average speeds directly! ✅",
    hint: "Pick a distance (say 120 km each way). Find TOTAL distance and TOTAL time.",
  },
  {
    id: 32, topic: "fractions", level: 1,
    question: "What is 2/3 × 3/4?",
    choices: ["1/2", "5/7", "6/12", "2/4"], correct: 0,
    explanation: "Multiply numerators and denominators: (2×3)/(3×4) = 6/12 = 1/2. ✅",
    hint: "Multiply tops together and bottoms together, then simplify.",
  },
  {
    id: 33, topic: "fractions", level: 2,
    question: "Ali and Ben can paint a wall together in 4 hours. Ali alone takes 6 hours. How long does Ben take alone?",
    choices: ["8 hours", "10 hours", "12 hours", "14 hours"], correct: 2,
    explanation: "Ali's rate = 1/6, Together = 1/4. Ben's rate = 1/4 − 1/6 = 3/12 − 2/12 = 1/12. Ben takes 12 hours. ✅",
    hint: "Rate of work: if someone takes n hours, they do 1/n of the job per hour. Add rates!",
  },
  {
    id: 34, topic: "fractions", level: 2,
    question: "A shop reduces a price by 25%, then increases it by 25%. What happens to the original price?",
    choices: ["Same price", "6.25% less", "6.25% more", "50% more"], correct: 1,
    explanation: "0.75 × 1.25 = 0.9375 → 6.25% less than original. Percentage traps! ✅",
    hint: "Start with $100. Reduce by 25% → $75. Now increase $75 by 25%...",
  },
  {
    id: 35, topic: "fractions", level: 3,
    question: "Two taps fill a tank. Tap A fills it in 3 hours, Tap B drains it in 6 hours. Starting empty, how long to fill with both open?",
    choices: ["4 hours", "6 hours", "8 hours", "9 hours"], correct: 1,
    explanation: "A fills 1/3 per hour. B drains 1/6 per hour. Net = 1/3 − 1/6 = 1/6 per hour. Full tank in 6 hours. ✅",
    hint: "Net rate = fill rate − drain rate. Then time = 1 ÷ net rate.",
  },

  // ── Geometry ─────────────────────────────────────────────────────────────
  {
    id: 11, topic: "geometry", level: 1,
    question: "A triangle has base 10 cm and height 6 cm. What is its area?",
    choices: ["16 cm²", "30 cm²", "60 cm²", "90 cm²"], correct: 1,
    explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm². Don't forget the half! ✅",
    hint: "Formula: Area = ½ × b × h. That ½ is very important!",
  },
  {
    id: 12, topic: "geometry", level: 1,
    question: "What is the sum of interior angles of a pentagon (5 sides)?",
    choices: ["360°", "450°", "540°", "720°"], correct: 2,
    explanation: "(n−2)×180° = (5−2)×180° = 3×180° = 540°. ✅",
    hint: "Formula: (n−2)×180°. Try with a triangle: (3−2)×180=180 ✓",
  },
  {
    id: 13, topic: "geometry", level: 2,
    question: "A square has a diagonal of 10 cm. What is its area?",
    choices: ["25 cm²", "50 cm²", "100 cm²", "25√2 cm²"], correct: 1,
    explanation: "For a square: Area = d²/2 = 100/2 = 50 cm². Or: side = 10/√2, Area = (10/√2)² = 50. ✅",
    hint: "Draw the diagonal. Two equal right triangles! Use: Area = d²/2.",
  },
  {
    id: 14, topic: "geometry", level: 2,
    question: "A right triangle has legs of 9 cm and 12 cm. What is the hypotenuse?",
    choices: ["14 cm", "15 cm", "16 cm", "21 cm"], correct: 1,
    explanation: "9-12-? → This is 3×(3,4,5)! So 3×5 = 15 cm. ✅",
    hint: "Spot the Pythagorean triple! (3,4,5)... what if you multiply each number by 3?",
  },
  {
    id: 15, topic: "geometry", level: 3,
    question: "A circle with area 25π cm² is inscribed in a square. What is the square's area?",
    choices: ["50 cm²", "75 cm²", "100 cm²", "200 cm²"], correct: 2,
    explanation: "πr²=25π → r=5. Square's side = diameter = 2r = 10. Area = 10² = 100 cm². ✅",
    hint: "For an inscribed circle, the circle's DIAMETER equals the square's SIDE LENGTH.",
  },
  {
    id: 36, topic: "geometry", level: 1,
    question: "A right triangle has legs 5 and 12. What is the hypotenuse?",
    choices: ["11", "13", "14", "17"], correct: 1,
    explanation: "5-12-13 is a Pythagorean triple! Memorise: (3,4,5), (5,12,13), (8,15,17), (7,24,25). ✅",
    hint: "Do you recognise the Pythagorean triple (5, 12, ?)? No calculation needed!",
  },
  {
    id: 37, topic: "geometry", level: 2,
    question: "A right triangle has legs 8 and 15. What is the hypotenuse?",
    choices: ["16", "17", "18", "23"], correct: 1,
    explanation: "(8,15,17) is a Pythagorean triple! 8²+15²=64+225=289=17². ✅",
    hint: "Try the Pythagorean triple (8, 15, ?). It's one of the key ones to memorise!",
  },
  {
    id: 38, topic: "geometry", level: 2,
    question: "What is the sum of interior angles of an octagon (8 sides)?",
    choices: ["900°", "1080°", "1260°", "1440°"], correct: 1,
    explanation: "(n−2)×180° = (8−2)×180° = 6×180° = 1080°. ✅",
    hint: "Use (n−2)×180°. An octagon has 8 sides.",
  },
  {
    id: 39, topic: "geometry", level: 3,
    question: "A cube has all faces painted red then cut into 27 equal small cubes. How many small cubes have exactly 2 red faces?",
    choices: ["6", "8", "12", "24"], correct: 2,
    explanation: "Edge pieces (not corners) have 2 painted faces. A 3×3×3 cube has 12 edges, each with 1 middle piece → 12 cubes. ✅",
    hint: "Think about where pieces come from: corners (3 faces), edges (2 faces), faces (1 face), inside (0 faces).",
  },
  {
    id: 40, topic: "geometry", level: 3,
    question: "A right triangle has legs 7 and 24. What is its hypotenuse?",
    choices: ["23", "25", "26", "28"], correct: 1,
    explanation: "(7,24,25) is a Pythagorean triple! 7²+24²=49+576=625=25². ✅",
    hint: "This is one of the 4 key triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).",
  },

  // ── Patterns & Algebra ────────────────────────────────────────────────────
  {
    id: 16, topic: "patterns", level: 1,
    question: "What is the next term? 3, 7, 11, 15, ___",
    choices: ["17", "18", "19", "20"], correct: 2,
    explanation: "Common difference d = 4. Next = 15 + 4 = 19. ✅",
    hint: "Subtract consecutive terms. Is the difference always the same?",
  },
  {
    id: 17, topic: "patterns", level: 1,
    question: "What is 1 + 2 + 3 + … + 20?",
    choices: ["190", "200", "210", "220"], correct: 2,
    explanation: "Gauss's formula: n(n+1)/2 = 20×21/2 = 210. ✅",
    hint: "Pair the first and last: (1+20)=21, (2+19)=21... How many pairs? What's the sum?",
  },
  {
    id: 18, topic: "patterns", level: 2,
    question: "Alice is 4× Bob's age. In 6 years she'll be twice his age. How old is Bob NOW?",
    choices: ["3", "4", "5", "6"], correct: 0,
    explanation: "Let Bob=b, Alice=4b. In 6 years: 4b+6=2(b+6) → 2b=6 → b=3. ✅",
    hint: "Write Alice's age as 4b. Set up an equation for 'in 6 years'.",
  },
  {
    id: 19, topic: "patterns", level: 2,
    question: "What is 2024² − 2023²?",
    choices: ["1", "2023", "4047", "4049"], correct: 2,
    explanation: "a²−b²=(a+b)(a−b). So (2024+2023)(2024−2023) = 4047×1 = 4047. ✅",
    hint: "Don't compute 2024²! Use: a²−b² = (a+b)(a−b). Much faster! ⚡",
  },
  {
    id: 20, topic: "patterns", level: 3,
    question: "Find: 1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(9×10)",
    choices: ["1/10", "9/10", "45/55", "99/100"], correct: 1,
    explanation: "Each term = 1/n − 1/(n+1). Telescopes! Sum = 1 − 1/10 = 9/10. ✅",
    hint: "Write 1/(1×2) as (1/1 − 1/2), and 1/(2×3) as (1/2 − 1/3). What cancels?",
  },
  {
    id: 41, topic: "patterns", level: 1,
    question: "What is the next term in the geometric sequence: 3, 6, 12, 24, ___?",
    choices: ["36", "42", "48", "54"], correct: 2,
    explanation: "Each term is multiplied by 2 (common ratio r=2). Next = 24×2 = 48. ✅",
    hint: "Divide each term by the previous one. Is the ratio always the same?",
  },
  {
    id: 42, topic: "patterns", level: 2,
    question: "The sum of three consecutive integers is 54. What is the largest integer?",
    choices: ["17", "18", "19", "20"], correct: 2,
    explanation: "Let them be n, n+1, n+2. Sum = 3n+3 = 54 → n=17. Largest = 19. ✅",
    hint: "Let the middle number be n. Then the three are n−1, n, n+1. Their sum = 3n.",
  },
  {
    id: 43, topic: "patterns", level: 2,
    question: "At a party, every person shakes hands with every other person exactly once. If there are 10 people, how many handshakes total?",
    choices: ["40", "45", "50", "90"], correct: 1,
    explanation: "C(10,2) = 10×9/2 = 45 handshakes. Each pair of people = 1 handshake. ✅",
    hint: "Each handshake involves 2 people. Count pairs: C(10,2) = ?",
  },
  {
    id: 44, topic: "patterns", level: 3,
    question: "What is 1² + 2² + 3² + … + 10²?",
    choices: ["330", "385", "400", "440"], correct: 1,
    explanation: "Formula: n(n+1)(2n+1)/6 = 10×11×21/6 = 2310/6 = 385. ✅",
    hint: "There's a formula for sum of squares: n(n+1)(2n+1)/6. Try it with n=10!",
  },

  // ── Counting & Probability ────────────────────────────────────────────────
  {
    id: 21, topic: "counting", level: 1,
    question: "In how many ways can you arrange 4 different books on a shelf?",
    choices: ["12", "16", "24", "32"], correct: 2,
    explanation: "4! = 4×3×2×1 = 24 ways. ✅",
    hint: "4 choices for spot 1, then 3 for spot 2, then 2, then 1...",
  },
  {
    id: 22, topic: "counting", level: 1,
    question: "Choose 2 students from 6 for a team. How many ways?",
    choices: ["12", "15", "18", "30"], correct: 1,
    explanation: "C(6,2) = 6×5/(2×1) = 15 ways. Order doesn't matter! ✅",
    hint: "C(6,2) = 6×5 divided by 2! (because order doesn't matter in a team).",
  },
  {
    id: 23, topic: "counting", level: 2,
    question: "Roll a die twice. What is P(sum = 7)?",
    choices: ["1/6", "1/7", "5/36", "7/36"], correct: 0,
    explanation: "Pairs summing to 7: (1,6)(2,5)(3,4)(4,3)(5,2)(6,1) = 6 pairs. P = 6/36 = 1/6. ✅",
    hint: "List all (die1, die2) pairs that add up to 7. Then divide by total outcomes (36).",
  },
  {
    id: 24, topic: "counting", level: 2,
    question: "25 students: 14 like Math, 12 like Science, 5 like neither. How many like BOTH?",
    choices: ["4", "5", "6", "7"], correct: 2,
    explanation: "At least one = 25−5=20. By inclusion-exclusion: 14+12−x=20 → x=6. ✅",
    hint: "Draw a Venn diagram! Students in at least one circle = Total − Neither.",
  },
  {
    id: 25, topic: "counting", level: 3,
    question: "How many shortest paths from bottom-left to top-right of a 3×3 grid (right/up only)?",
    choices: ["15", "20", "25", "35"], correct: 1,
    explanation: "Need 3 rights + 3 ups = 6 moves total. Arrange them: C(6,3) = 20 paths. ✅",
    hint: "Every path is exactly 3 Rights and 3 Ups. In how many orders can you arrange RRRUUU?",
  },
  {
    id: 45, topic: "counting", level: 1,
    question: "How many 3-digit numbers can be made from digits {1, 2, 3} if repetition is allowed?",
    choices: ["6", "9", "27", "64"], correct: 2,
    explanation: "3 choices for each of 3 positions: 3 × 3 × 3 = 27. ✅",
    hint: "For each digit position you have 3 choices, independently. Multiply!",
  },
  {
    id: 46, topic: "counting", level: 2,
    question: "A bag has 5 red and 3 blue balls. What is the probability of picking 2 red balls in a row (without replacement)?",
    choices: ["5/14", "25/64", "10/28", "5/8"], correct: 0,
    explanation: "P(1st red) = 5/8. P(2nd red | 1st red) = 4/7. Product = 20/56 = 5/14. ✅",
    hint: "After picking the first red ball, there are now 4 red out of 7 total remaining.",
  },
  {
    id: 47, topic: "counting", level: 2,
    question: "You have 5 pigeons and 4 pigeonholes. What is guaranteed?",
    choices: ["All holes are full", "At least one hole has 2+ pigeons", "One hole is empty", "All pigeons fit"], correct: 1,
    explanation: "Pigeonhole Principle: 5 pigeons into 4 holes → at least one hole must have ≥2 pigeons. ✅",
    hint: "If you have MORE objects than containers, at least one container must hold 2 or more!",
  },
  {
    id: 48, topic: "counting", level: 3,
    question: "How many ways to choose 3 people from 8, where order DOES matter (for President, VP, Secretary)?",
    choices: ["56", "168", "336", "512"], correct: 2,
    explanation: "P(8,3) = 8×7×6 = 336. This is a permutation (order matters)! ✅",
    hint: "Order matters → use permutations: P(n,r) = n×(n−1)×…×(n−r+1).",
  },

  // ── Problem-Solving Strategies ────────────────────────────────────────────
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

  // ── NUMBER THEORY Extended (ids 100-111) ──────────────────────────────────
  {
    id: 100, topic: "number-theory", level: 1,
    question: "Which of these is a prime number?",
    choices: ["51", "57", "61", "91"], correct: 2,
    explanation: "61 is prime. 51=3×17, 57=3×19, 91=7×13. Always check divisibility! ✅",
    hint: "Try dividing each by small primes: 2, 3, 5, 7...",
  },
  {
    id: 101, topic: "number-theory", level: 1,
    question: "What is the prime factorization of 60?",
    choices: ["2² × 3 × 5", "2 × 3² × 5", "2³ × 3 × 5", "2² × 3² × 5"], correct: 0,
    explanation: "60 = 2 × 30 = 2 × 2 × 15 = 2² × 3 × 5. ✅",
    hint: "Start dividing by the smallest prime: 60÷2=30, 30÷2=15, 15÷3=5, 5÷5=1.",
  },
  {
    id: 102, topic: "number-theory", level: 1,
    question: "Is 2,346 divisible by 3?",
    choices: ["Yes", "No", "Only by 6", "Only by 9"], correct: 0,
    explanation: "Sum of digits: 2+3+4+6 = 15. 15 is divisible by 3, so 2346 is too. ✅",
    hint: "Divisibility rule for 3: add all the digits. Is that sum divisible by 3?",
  },
  {
    id: 103, topic: "number-theory", level: 2,
    question: "How many prime numbers are between 1 and 30?",
    choices: ["8", "9", "10", "11"], correct: 2,
    explanation: "Primes: 2,3,5,7,11,13,17,19,23,29 — that's 10 primes. ✅",
    hint: "List them: start with 2, then skip evens. Check each odd number carefully.",
  },
  {
    id: 104, topic: "number-theory", level: 2,
    question: "What is GCF(84, 120)?",
    choices: ["6", "12", "24", "42"], correct: 1,
    explanation: "84=2²×3×7, 120=2³×3×5. GCF = 2²×3 = 12. ✅",
    hint: "Prime factorise both. GCF = product of COMMON prime factors with SMALLEST exponents.",
  },
  {
    id: 105, topic: "number-theory", level: 2,
    question: "A number N has exactly 3 factors. What must be true about N?",
    choices: ["N is prime", "N is even", "N is the square of a prime", "N is a perfect cube"], correct: 2,
    explanation: "If N=p², factors are 1, p, p². Only squares of primes have exactly 3 factors. Examples: 4, 9, 25, 49. ✅",
    hint: "A prime has 2 factors. What kind of number has exactly one more factor than a prime?",
  },
  {
    id: 106, topic: "number-theory", level: 2,
    question: "What is the units digit of 4^99?",
    choices: ["2", "4", "6", "8"], correct: 1,
    explanation: "Powers of 4 cycle: 4, 6, 4, 6... (period 2). 99 is odd → units digit = 4. ✅",
    hint: "Compute 4¹=4, 4²=16, 4³=64, 4⁴=256. What's the pattern in units digits?",
  },
  {
    id: 107, topic: "number-theory", level: 3,
    question: "How many zeros are at the end of 25! (25 factorial)?",
    choices: ["4", "5", "6", "7"], correct: 2,
    explanation: "Count factors of 5: ⌊25/5⌋+⌊25/25⌋ = 5+1 = 6. Each pairs with a factor of 2 → 6 trailing zeros. ✅",
    hint: "Trailing zeros come from 2×5 pairs. There are plenty of 2s, so just count factors of 5 in 25!",
  },
  {
    id: 108, topic: "number-theory", level: 3,
    question: "What is the remainder when 1! + 2! + 3! + ... + 100! is divided by 10?",
    choices: ["0", "3", "7", "8"], correct: 1,
    explanation: "From 5! onwards all terms end in 0. So sum mod 10 = (1+2+6+24) mod 10 = 33 mod 10 = 3. ✅",
    hint: "For n≥5, n! has a factor of 10 so contributes 0 mod 10. Only need 1!+2!+3!+4!.",
  },
  {
    id: 109, topic: "number-theory", level: 3,
    question: "LCM(12, 18, 24) = ?",
    choices: ["36", "48", "72", "144"], correct: 2,
    explanation: "12=2²×3, 18=2×3², 24=2³×3. LCM = 2³×3² = 8×9 = 72. ✅",
    hint: "For LCM of multiple numbers, take the highest power of EACH prime that appears.",
  },
  {
    id: 110, topic: "number-theory", level: 1,
    question: "What is the smallest number divisible by both 6 and 10?",
    choices: ["20", "30", "40", "60"], correct: 1,
    explanation: "LCM(6,10) = 30. 6=2×3, 10=2×5. LCM = 2×3×5 = 30. ✅",
    hint: "Smallest number divisible by both = LCM. Try listing multiples of 10: 10, 20, 30...",
  },
  {
    id: 111, topic: "number-theory", level: 2,
    question: "Which number between 50 and 60 has the most factors?",
    choices: ["54", "56", "58", "60"], correct: 3,
    explanation: "60=2²×3×5 has (2+1)(1+1)(1+1)=12 factors. Most of any number in this range. ✅",
    hint: "Numbers with many small prime factors have the most divisors. Which is most composite?",
  },

  // ── GEOMETRY Extended (ids 125-136) ───────────────────────────────────────
  {
    id: 125, topic: "geometry", level: 1,
    question: "A rectangle has perimeter 28 cm and width 5 cm. What is its area?",
    choices: ["45 cm²", "65 cm²", "90 cm²", "140 cm²"], correct: 0,
    explanation: "Perimeter=2(l+w)=28 → l+w=14 → l=9. Area=9×5=45 cm². ✅",
    hint: "From perimeter find length: 2(l+5)=28 → l+5=14 → l=9. Then Area = l×w.",
  },
  {
    id: 126, topic: "geometry", level: 1,
    question: "What is the area of a circle with radius 7? (use π≈22/7)",
    choices: ["44", "154", "196", "308"], correct: 1,
    explanation: "Area = πr² = (22/7) × 7² = (22/7) × 49 = 22 × 7 = 154. ✅",
    hint: "Area = πr². With π=22/7 and r=7, you get a very clean calculation!",
  },
  {
    id: 127, topic: "geometry", level: 1,
    question: "Two angles of a triangle are 45° and 75°. What is the third angle?",
    choices: ["50°", "55°", "60°", "70°"], correct: 2,
    explanation: "Angles sum to 180°. Third = 180 − 45 − 75 = 60°. ✅",
    hint: "The three angles of ANY triangle always add up to 180°.",
  },
  {
    id: 128, topic: "geometry", level: 2,
    question: "A right triangle has hypotenuse 26 and one leg 10. What is the other leg?",
    choices: ["20", "22", "24", "28"], correct: 2,
    explanation: "10² + b² = 26² → 100 + b² = 676 → b² = 576 → b = 24. (10,24,26) = 2×(5,12,13). ✅",
    hint: "Use the Pythagorean theorem: a²+b²=c². Or: is this a scaled Pythagorean triple?",
  },
  {
    id: 129, topic: "geometry", level: 2,
    question: "A trapezoid has parallel sides of 8 and 12, and height 5. What is its area?",
    choices: ["50", "75", "100", "120"], correct: 0,
    explanation: "Area = ½(b₁+b₂)×h = ½(8+12)×5 = ½×20×5 = 50. ✅",
    hint: "Trapezoid area = ½ × (sum of parallel sides) × height.",
  },
  {
    id: 130, topic: "geometry", level: 2,
    question: "A regular hexagon has side length 6. What is its perimeter?",
    choices: ["24", "30", "36", "42"], correct: 2,
    explanation: "A regular hexagon has 6 equal sides. Perimeter = 6 × 6 = 36. ✅",
    hint: "Regular means ALL sides are equal. How many sides does a hexagon have?",
  },
  {
    id: 131, topic: "geometry", level: 2,
    question: "Two parallel lines are cut by a transversal. One angle is 65°. What is its alternate interior angle?",
    choices: ["25°", "65°", "115°", "125°"], correct: 1,
    explanation: "Alternate interior angles are EQUAL when lines are parallel. So 65°. ✅",
    hint: "Alternate interior angles (Z-angles) are equal for parallel lines.",
  },
  {
    id: 132, topic: "geometry", level: 3,
    question: "A cone has radius 3 and height 4. What is its slant height?",
    choices: ["4", "5", "6", "7"], correct: 1,
    explanation: "Slant height l = √(r²+h²) = √(9+16) = √25 = 5. That's the 3-4-5 triple! ✅",
    hint: "The radius, height, and slant height form a right triangle. Use Pythagoras!",
  },
  {
    id: 133, topic: "geometry", level: 3,
    question: "A 3×4×5 rectangular box. What is the length of the space diagonal (corner to corner)?",
    choices: ["5√2", "5√2", "√50", "5√2"], correct: 0,
    explanation: "Space diagonal = √(3²+4²+5²) = √(9+16+25) = √50 = 5√2. ✅",
    hint: "3D diagonal formula: d = √(l²+w²+h²). Apply Pythagoras twice!",
  },
  {
    id: 134, topic: "geometry", level: 3,
    question: "A large square has side 10. Four identical right triangles (legs 3 and 4) are cut from each corner. What is the remaining area?",
    choices: ["74", "76", "78", "80"], correct: 1,
    explanation: "Large area = 100. Each triangle area = ½×3×4=6. Four triangles = 24. Remaining = 100−24 = 76. ✅",
    hint: "Find the area of ONE triangle, multiply by 4, then subtract from the square's area.",
  },
  {
    id: 135, topic: "geometry", level: 1,
    question: "What is the area of an equilateral triangle with side 6? (formula: (√3/4)×s²)",
    choices: ["9√3", "12√3", "15.57", "9"], correct: 0,
    explanation: "Area = (√3/4)×s² = (√3/4)×36 = 9√3. ✅",
    hint: "Formula for equilateral triangle: Area = (√3/4) × side².",
  },
  {
    id: 136, topic: "geometry", level: 2,
    question: "Each exterior angle of a regular polygon is 40°. How many sides does it have?",
    choices: ["7", "8", "9", "10"], correct: 2,
    explanation: "Exterior angles of any polygon sum to 360°. Sides = 360/40 = 9. ✅",
    hint: "Sum of all exterior angles of any convex polygon = 360°. Divide to find n.",
  },

  // ── COUNTING & PROBABILITY Extended (ids 150-162) ─────────────────────────
  {
    id: 150, topic: "counting", level: 1,
    question: "A coin is flipped 3 times. How many possible outcomes are there?",
    choices: ["6", "8", "9", "12"], correct: 1,
    explanation: "2 outcomes per flip × 3 flips = 2³ = 8 outcomes. ✅",
    hint: "Each flip is independent with 2 outcomes. Multiply: 2 × 2 × 2.",
  },
  {
    id: 151, topic: "counting", level: 1,
    question: "How many ways can you choose 1st, 2nd, 3rd place from 8 runners?",
    choices: ["24", "56", "336", "512"], correct: 2,
    explanation: "P(8,3) = 8×7×6 = 336. Order matters for rankings! ✅",
    hint: "8 choices for 1st, then 7 for 2nd, then 6 for 3rd. Multiply!",
  },
  {
    id: 152, topic: "counting", level: 1,
    question: "A password has 3 digits (0-9). How many passwords are possible if digits can repeat?",
    choices: ["27", "720", "900", "1000"], correct: 3,
    explanation: "10 choices for each of 3 positions: 10³ = 1000. ✅",
    hint: "10 options per digit, 3 digits, repetition allowed — multiply.",
  },
  {
    id: 153, topic: "counting", level: 2,
    question: "A fair coin is flipped 4 times. What is P(exactly 2 heads)?",
    choices: ["1/4", "3/8", "1/2", "5/8"], correct: 1,
    explanation: "C(4,2) = 6 ways to get 2 heads out of 2⁴=16 total. P = 6/16 = 3/8. ✅",
    hint: "Count ways to get exactly 2 heads: C(4,2). Total outcomes = 2⁴ = 16.",
  },
  {
    id: 154, topic: "counting", level: 2,
    question: "From a deck of 52 cards, what is P(drawing a King or a Heart)?",
    choices: ["4/13", "16/52", "17/52", "1/4"], correct: 0,
    explanation: "Kings: 4, Hearts: 13, King of Hearts counted twice → 4+13−1=16. P=16/52=4/13. ✅",
    hint: "Inclusion-exclusion: P(A or B) = P(A) + P(B) − P(A and B). The King of Hearts is in both!",
  },
  {
    id: 155, topic: "counting", level: 2,
    question: "How many ways to arrange the letters in 'MATH'?",
    choices: ["12", "16", "24", "48"], correct: 2,
    explanation: "4 distinct letters: 4! = 24 arrangements. ✅",
    hint: "All 4 letters are different. Number of arrangements = 4! = 4×3×2×1.",
  },
  {
    id: 156, topic: "counting", level: 2,
    question: "How many ways to arrange the letters in 'LEVEL'?",
    choices: ["30", "40", "10", "120"], correct: 2,
    explanation: "5!/(3!×2!) = 120/(6×2) = 10 distinct arrangements. ✅",
    hint: "When letters repeat, divide by the factorials of repeat counts: 5!/(3!×2!).",
  },
  {
    id: 157, topic: "counting", level: 3,
    question: "In a class of 30, what is the probability that at least 2 people share a birthday? (assume 365 days)",
    choices: ["About 30%", "About 50%", "About 70%", "More than 70%"], correct: 3,
    explanation: "The Birthday Problem: with just 23 people it's already >50%. With 30 people, P ≈ 70.6%. Counterintuitive! ✅",
    hint: "This is the famous Birthday Problem! More likely than most people think.",
  },
  {
    id: 158, topic: "counting", level: 3,
    question: "How many diagonals does a decagon (10 sides) have?",
    choices: ["25", "35", "40", "45"], correct: 1,
    explanation: "Diagonals = C(n,2)−n = C(10,2)−10 = 45−10 = 35. ✅",
    hint: "Connect every pair of vertices: C(10,2). Subtract the 10 sides. The rest are diagonals!",
  },
  {
    id: 159, topic: "counting", level: 3,
    question: "There are 5 boys and 4 girls. A committee of 3 must include at least 1 girl. How many ways?",
    choices: ["46", "74", "80", "84"], correct: 1,
    explanation: "Total C(9,3)=84. All-boys = C(5,3)=10. At least 1 girl = 84−10 = 74. ✅",
    hint: "Use complementary counting: Total committees − committees with NO girls.",
  },
  {
    id: 160, topic: "counting", level: 2,
    question: "Roll two dice. What is the probability of getting doubles (same number on both)?",
    choices: ["1/12", "1/6", "1/4", "1/3"], correct: 1,
    explanation: "6 doubles out of 36 total outcomes: (1,1),(2,2),...,(6,6). P = 6/36 = 1/6. ✅",
    hint: "List the doubles: (1,1),(2,2),(3,3),(4,4),(5,5),(6,6). How many total outcomes?",
  },
  {
    id: 161, topic: "counting", level: 1,
    question: "In how many ways can 5 people sit in a row?",
    choices: ["20", "60", "100", "120"], correct: 3,
    explanation: "5! = 5×4×3×2×1 = 120 ways. ✅",
    hint: "5 choices for seat 1, 4 for seat 2, 3 for seat 3... multiply all together.",
  },
  {
    id: 162, topic: "counting", level: 2,
    question: "In a group of 12 students, 7 like pizza and 6 like burgers. If all like at least one, how many like both?",
    choices: ["0", "1", "2", "3"], correct: 1,
    explanation: "Inclusion-exclusion: 7+6−both = 12 → both = 1. ✅",
    hint: "|A∪B| = |A|+|B|−|A∩B|. You know all three counts except one!",
  },

  // ── FRACTIONS & RATIOS Extended (ids 175-184) ─────────────────────────────
  {
    id: 175, topic: "fractions", level: 1,
    question: "What is 5/8 of 96?",
    choices: ["50", "55", "60", "65"], correct: 2,
    explanation: "96 ÷ 8 = 12. Then 12 × 5 = 60. ✅",
    hint: "Divide by the denominator first, then multiply by the numerator. Easier than it looks!",
  },
  {
    id: 176, topic: "fractions", level: 1,
    question: "Convert 0.375 to a fraction in lowest terms.",
    choices: ["3/8", "3/7", "4/9", "37/100"], correct: 0,
    explanation: "0.375 = 375/1000 = 3/8 (divide by 125). ✅",
    hint: "0.375 = 375/1000. Now find GCF(375, 1000) to simplify.",
  },
  {
    id: 177, topic: "fractions", level: 2,
    question: "The ratio of boys to girls is 3:4. If there are 84 students total, how many boys are there?",
    choices: ["28", "36", "42", "48"], correct: 1,
    explanation: "Total parts = 7. Each part = 84/7 = 12. Boys = 3×12 = 36. ✅",
    hint: "3+4=7 total parts. Find the value of 1 part first, then multiply.",
  },
  {
    id: 178, topic: "fractions", level: 2,
    question: "A recipe needs 2¼ cups of flour. You want to make 1.5× the recipe. How much flour?",
    choices: ["3 cups", "3¼ cups", "3⅜ cups", "3½ cups"], correct: 2,
    explanation: "2¼ × 1.5 = 9/4 × 3/2 = 27/8 = 3⅜ cups. ✅",
    hint: "Convert 2¼ to an improper fraction first: 9/4. Then multiply by 3/2.",
  },
  {
    id: 179, topic: "fractions", level: 2,
    question: "A car travels 150 km in 2.5 hours. How long to travel 300 km at the same speed?",
    choices: ["4 hours", "4.5 hours", "5 hours", "5.5 hours"], correct: 2,
    explanation: "Speed = 150/2.5 = 60 km/h. Time = 300/60 = 5 hours. ✅",
    hint: "Find the speed first: distance ÷ time. Then use time = distance ÷ speed.",
  },
  {
    id: 180, topic: "fractions", level: 3,
    question: "Tom can mow a lawn in 3 hours. Jerry takes 5 hours. Working together from the start, what fraction is done after 1 hour?",
    choices: ["7/15", "8/15", "2/5", "3/8"], correct: 1,
    explanation: "Tom does 1/3/hr, Jerry does 1/5/hr. Together: 1/3+1/5 = 5/15+3/15 = 8/15 per hour. ✅",
    hint: "Add their individual rates: 1/3 + 1/5 = ?/15.",
  },
  {
    id: 181, topic: "fractions", level: 1,
    question: "Order from smallest to largest: 3/5, 2/3, 5/8",
    choices: ["3/5, 5/8, 2/3", "2/3, 5/8, 3/5", "3/5, 2/3, 5/8", "5/8, 2/3, 3/5"], correct: 0,
    explanation: "Convert: 3/5=0.6, 5/8=0.625, 2/3≈0.667. Order: 3/5 < 5/8 < 2/3. ✅",
    hint: "Convert each to decimals to compare easily.",
  },
  {
    id: 182, topic: "fractions", level: 2,
    question: "If 40% of a number is 28, what is 75% of that number?",
    choices: ["42", "49", "52.5", "56"], correct: 2,
    explanation: "40% = 28 → 1% = 0.7 → 100% = 70. Then 75% of 70 = 52.5. ✅",
    hint: "First find the whole number. 40% of N = 28, so N = ?",
  },
  {
    id: 183, topic: "fractions", level: 3,
    question: "Pipe A fills a pool in 4 hours. Pipe B fills it in 6 hours. Pipe C drains it in 12 hours. All three open simultaneously — how long to fill the empty pool?",
    choices: ["3 hours", "4 hours", "5 hours", "6 hours"], correct: 0,
    explanation: "Net rate = 1/4 + 1/6 − 1/12 = 3/12 + 2/12 − 1/12 = 4/12 = 1/3/hr. Time = 3 hours. ✅",
    hint: "Fill rates are positive, drain rates are negative. Add them all up to get net rate.",
  },
  {
    id: 184, topic: "fractions", level: 2,
    question: "A store marks up an item by 50% then offers a 1/3 discount. What is the net effect on the original price?",
    choices: ["No change", "+10%", "−10%", "+25%"], correct: 0,
    explanation: "1.50 × (2/3) = 1.00. Exactly back to original! These operations cancel out. ✅",
    hint: "A 1/3 off discount means you pay 2/3 of the marked-up price. Calculate 1.5 × 2/3.",
  },

  // ── PATTERNS & ALGEBRA Extended (ids 200-210) ─────────────────────────────
  {
    id: 200, topic: "patterns", level: 1,
    question: "What is the 10th term of the sequence 5, 9, 13, 17, ...?",
    choices: ["37", "41", "45", "49"], correct: 1,
    explanation: "First term a=5, common difference d=4. 10th term = 5+(10−1)×4 = 5+36 = 41. ✅",
    hint: "Arithmetic sequence: aₙ = a + (n−1)×d. Plug in n=10.",
  },
  {
    id: 201, topic: "patterns", level: 1,
    question: "What is the sum of the first 10 EVEN numbers (2+4+6+...+20)?",
    choices: ["100", "110", "120", "130"], correct: 1,
    explanation: "Sum = 2+4+...+20 = 2(1+2+...+10) = 2×55 = 110. ✅",
    hint: "Factor out the 2: 2(1+2+3+...+10). Use Gauss's formula for the inner sum.",
  },
  {
    id: 202, topic: "patterns", level: 2,
    question: "The 5th term of a geometric sequence is 48 and the 3rd term is 12. What is the common ratio?",
    choices: ["2", "3", "4", "6"], correct: 0,
    explanation: "T₅/T₃ = r². So 48/12 = 4 = r² → r = 2. ✅",
    hint: "In a geometric sequence, Tₙ = T₁×rⁿ⁻¹. What is T₅ ÷ T₃ in terms of r?",
  },
  {
    id: 203, topic: "patterns", level: 2,
    question: "Solve: 3x + 7 = 5x − 3",
    choices: ["x = 3", "x = 5", "x = 4", "x = 6"], correct: 1,
    explanation: "3x+7=5x−3 → 10=2x → x=5. ✅",
    hint: "Get all x terms on one side: subtract 3x from both sides, then add 3.",
  },
  {
    id: 204, topic: "patterns", level: 2,
    question: "A number is 5 more than twice another. Their sum is 23. What are the numbers?",
    choices: ["6 and 17", "7 and 16", "8 and 15", "9 and 14"], correct: 0,
    explanation: "Let x and y=2x+5. x+(2x+5)=23 → 3x=18 → x=6. y=17. ✅",
    hint: "Let the smaller number be x. Write the other as 2x+5. Then x+(2x+5)=23.",
  },
  {
    id: 205, topic: "patterns", level: 2,
    question: "Find the missing term: 1, 4, 9, 16, ___, 36",
    choices: ["20", "25", "28", "30"], correct: 1,
    explanation: "These are perfect squares: 1², 2², 3², 4², 5², 6². Missing = 5² = 25. ✅",
    hint: "What operation connects 1→4→9→16? Look at the square root of each term.",
  },
  {
    id: 206, topic: "patterns", level: 3,
    question: "Find the sum: 1/2 + 1/4 + 1/8 + 1/16 + ... (infinite geometric series)",
    choices: ["1/2", "3/4", "1", "2"], correct: 2,
    explanation: "Sum = a/(1−r) = (1/2)/(1−1/2) = (1/2)/(1/2) = 1. ✅",
    hint: "Formula for infinite geometric series: S = a/(1−r), where |r|<1.",
  },
  {
    id: 208, topic: "patterns", level: 1,
    question: "The Fibonacci sequence: 1, 1, 2, 3, 5, 8, 13, ___, ___",
    choices: ["18, 29", "21, 34", "20, 33", "22, 35"], correct: 1,
    explanation: "Each term = sum of previous two. 13+8=21, 21+13=34. ✅",
    hint: "Add the last two terms to get the next: 8+13=? then 13+?=?",
  },
  {
    id: 209, topic: "patterns", level: 3,
    question: "What is the value of x if 2^x = 32?",
    choices: ["4", "5", "6", "8"], correct: 1,
    explanation: "32 = 2⁵, so x = 5. ✅",
    hint: "Keep multiplying 2 by itself: 2,4,8,16,32. Count how many times.",
  },
  {
    id: 210, topic: "patterns", level: 2,
    question: "Three consecutive odd numbers sum to 45. What is the largest?",
    choices: ["13", "15", "17", "19"], correct: 2,
    explanation: "Let them be n−2, n, n+2. Sum=3n=45 → n=15. Largest=17. ✅",
    hint: "Consecutive odd numbers differ by 2. Let the middle one = n.",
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
