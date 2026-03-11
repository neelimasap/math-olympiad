import type { Topic } from "./math-questions";

export interface TopicDetail {
  subtopics: string[];
  whatYouWillPractice: string[];
  keyFormulas: { label: string; formula: string }[];
  commonTraps: string[];
  bossChallenge: string;
  practiceTips: string[];
}

export const TOPIC_DETAIL: Record<Topic, TopicDetail> = {
  "number-theory": {
    subtopics: ["Primes & Composites", "GCF & LCM", "Divisibility Rules", "Prime Factorisation", "Factor Counting", "Units Digit Patterns", "Modular Arithmetic"],
    whatYouWillPractice: [
      "Identify primes and check divisibility",
      "Find GCF and LCM using prime factorisation",
      "Apply divisibility rules for 2, 3, 5, 9, 11",
      "Count factors using (a+1)(b+1) formula",
      "Find units digits using cyclic patterns",
    ],
    keyFormulas: [
      { label: "Factor count", formula: "If N = pᵃqᵇ… → factors = (a+1)(b+1)…" },
      { label: "GCF × LCM", formula: "GCF(a,b) × LCM(a,b) = a × b" },
      { label: "Divisible by 3", formula: "Sum of digits divisible by 3" },
      { label: "Divisible by 9", formula: "Sum of digits divisible by 9" },
      { label: "Divisible by 11", formula: "Alternating digit sum divisible by 11" },
      { label: "Trailing zeros in n!", formula: "⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …" },
    ],
    commonTraps: [
      "1 is NOT a prime number",
      "0 and 1 are special — always check them",
      "LCM(a,b) ≠ a × b unless GCF = 1",
      "Units digit cycles reset — check the cycle length!",
    ],
    bossChallenge: "Magic Lockers (1000 lockers): only lockers with a perfect-square number stay open — perfect squares have an odd number of factors.",
    practiceTips: [
      "Memorise divisibility rules for 2, 3, 4, 5, 6, 8, 9, 11",
      "Always prime-factorise before finding GCF/LCM",
      "For units digit: find the cycle, then find the remainder of exponent ÷ cycle length",
    ],
  },
  fractions: {
    subtopics: ["Fraction Operations", "Ratio & Proportion", "Percentages", "Rate & Speed", "Work Problems", "Mixture Problems"],
    whatYouWillPractice: [
      "Add, subtract, multiply and divide fractions",
      "Solve ratio and proportion word problems",
      "Navigate percentage increase/decrease traps",
      "Use the harmonic mean for average speed",
      "Add rates (not times) in work problems",
    ],
    keyFormulas: [
      { label: "Average speed", formula: "2ab / (a+b)  — NOT (a+b)/2 !" },
      { label: "% increase then decrease", formula: "1.x × 0.y ≠ 1.00 (usually)" },
      { label: "Combined work rate", formula: "Rate A + Rate B = 1/T_together" },
      { label: "Fraction of fraction", formula: "a/b of c/d = (a×c)/(b×d)" },
      { label: "Part-whole ratio", formula: "Part = (ratio part / total parts) × whole" },
    ],
    commonTraps: [
      "Average speed is NOT the average of the two speeds",
      "'25% off then 25% on' does NOT return to original",
      "Markup is on the ORIGINAL price, discount on the MARKED price",
      "Work problems: add RATES, not TIMES",
    ],
    bossChallenge: "Two-tap + drain: set up Rate_A + Rate_B − Rate_drain = 1/T. Solve for T.",
    practiceTips: [
      "For average speed: always identify the two speeds and use 2ab/(a+b)",
      "Convert % to decimals before multiplying (25% → 0.25)",
      "Work problems: find each person's rate as fraction of job per hour, then add",
    ],
  },
  geometry: {
    subtopics: ["Area & Perimeter", "Pythagorean Triples", "Angle Rules", "Circles", "3D Shapes", "Coordinate Geometry"],
    whatYouWillPractice: [
      "Calculate area and perimeter of all standard shapes",
      "Apply Pythagorean theorem and recognise triples",
      "Use angle rules: parallel lines, polygons, transversals",
      "Work with circles, arcs and sectors",
      "Solve problems involving 3D shapes",
    ],
    keyFormulas: [
      { label: "Pythagorean Triples", formula: "(3,4,5)  (5,12,13)  (8,15,17)  (7,24,25)" },
      { label: "Interior angles sum", formula: "(n−2) × 180°" },
      { label: "Exterior angles sum", formula: "Always 360° for any convex polygon" },
      { label: "Trapezoid area", formula: "½ × (b₁ + b₂) × h" },
      { label: "Circle area", formula: "πr²" },
      { label: "Equilateral triangle area", formula: "(√3/4) × s²" },
      { label: "Space diagonal", formula: "√(l² + w² + h²)" },
    ],
    commonTraps: [
      "Diameter = 2r, not r (inscribed circle: diameter = side)",
      "Check if it's a scaled Pythagorean triple before calculating",
      "Perimeter uses side, area uses side² — don't confuse units",
      "3D diagonal: use Pythagoras twice",
    ],
    bossChallenge: "Painted cube (3×3×3 = 27 cubes): corner cubes (8) have 3 painted faces; edge cubes (12) have 2; face-centre cubes (6) have 1; inner cube (1) has 0.",
    practiceTips: [
      "Memorise all four Pythagorean triples and their multiples",
      "For circles: always distinguish radius from diameter",
      "Interior angles: (n−2)×180°. Exterior angles: always 360°",
    ],
  },
  patterns: {
    subtopics: ["Arithmetic Sequences", "Geometric Sequences", "Sum Formulas", "Algebra & Equations", "Fibonacci & Special Sequences", "Infinite Series"],
    whatYouWillPractice: [
      "Find nth terms of arithmetic and geometric sequences",
      "Apply Gauss's formula for sums",
      "Solve linear equations and word problems",
      "Use difference-of-squares and other algebraic identities",
      "Evaluate infinite geometric series",
    ],
    keyFormulas: [
      { label: "Arithmetic nth term", formula: "aₙ = a₁ + (n−1)d" },
      { label: "Arithmetic sum", formula: "Sₙ = n(a₁ + aₙ)/2  =  n(n+1)/2 for 1…n" },
      { label: "Geometric nth term", formula: "aₙ = a₁ × rⁿ⁻¹" },
      { label: "Infinite geometric sum", formula: "S = a₁/(1−r),  |r| < 1" },
      { label: "Difference of squares", formula: "a²−b² = (a+b)(a−b)" },
      { label: "Sum of squares", formula: "n(n+1)(2n+1)/6" },
    ],
    commonTraps: [
      "Gauss sum: n(n+1)/2 gives 1+2+…+n, NOT 0+1+…+n",
      "Geometric ratio r can be negative or fractional",
      "Infinite series only converges if |r| < 1",
      "'Consecutive' odd numbers differ by 2, not 1",
    ],
    bossChallenge: "Units digit of 7^2024: cycle of 7 is 7,9,3,1 (length 4). 2024 ÷ 4 = 506 remainder 0. Remainder 0 → last in cycle = 1.",
    practiceTips: [
      "For any sequence, find d (arithmetic) or r (geometric) first",
      "Write out the first 4–5 terms of any pattern to spot the cycle",
      "Sum from a to b: sum(1 to b) − sum(1 to a−1)",
    ],
  },
  counting: {
    subtopics: ["Fundamental Counting Principle", "Permutations", "Combinations", "Probability", "Venn Diagrams", "Pigeonhole Principle", "Complementary Counting"],
    whatYouWillPractice: [
      "Apply the multiplication principle for counting",
      "Distinguish permutations (order matters) from combinations",
      "Calculate probabilities of compound events",
      "Use Venn diagrams and inclusion-exclusion",
      "Apply complementary counting for 'at least one' problems",
    ],
    keyFormulas: [
      { label: "Permutation", formula: "P(n,r) = n! / (n−r)!" },
      { label: "Combination", formula: "C(n,r) = n! / [r!(n−r)!]" },
      { label: "Inclusion-Exclusion", formula: "|A∪B| = |A| + |B| − |A∩B|" },
      { label: "Complementary", formula: "P(event) = 1 − P(not event)" },
      { label: "Polygon diagonals", formula: "C(n,2) − n = n(n−3)/2" },
      { label: "Arrangements with repeats", formula: "n! / (r₁! × r₂! × …)" },
    ],
    commonTraps: [
      "Order matters → permutation; order doesn't → combination",
      "'At least one' is almost always easier with complementary counting",
      "Inclusion-exclusion: don't double-count the intersection",
      "Birthday Problem: far more likely than intuition suggests",
    ],
    bossChallenge: "Handshake Party (10 people): each shakes 9 hands, but each handshake is counted twice → C(10,2) = 10×9/2 = 45 handshakes.",
    practiceTips: [
      "Ask: does order matter? Yes → P(n,r). No → C(n,r)",
      "'At least one' problems: compute 1 − P(zero occurrences)",
      "Draw a Venn diagram for any problem with two or three overlapping sets",
    ],
  },
  strategies: {
    subtopics: ["Work Backwards", "Make a List", "Draw a Diagram", "Find a Pattern", "Try Small Cases", "Complementary Counting", "Invariants", "Symmetry"],
    whatYouWillPractice: [
      "Identify the best strategy for each problem type",
      "Work backwards from the answer",
      "Spot hidden patterns with small cases",
      "Use symmetry and invariants to shortcut calculations",
      "Avoid the top 5 common competition traps",
    ],
    keyFormulas: [
      { label: "Try small cases", formula: "Solve n=1,2,3 → find pattern → generalise" },
      { label: "Work backwards", formula: "Start at the end, undo each step in reverse" },
      { label: "Complementary", formula: "Total − (what you don't want) = answer" },
      { label: "Invariant", formula: "Find something that NEVER changes under the operation" },
      { label: "Symmetry", formula: "Pair up symmetric cases to simplify sums" },
    ],
    commonTraps: [
      "Frog-in-well: the last day is special — don't just divide",
      "Mark-up vs discount: they don't cancel unless specific values",
      "Counting 'at least one' — always try complement first",
      "Average of rates ≠ rate of averages",
    ],
    bossChallenge: "Single-elimination tournament (32 teams): every match eliminates exactly 1 team. To eliminate 31 teams you need exactly 31 games.",
    practiceTips: [
      "If stuck: try small cases (n=1,2,3) and look for a pattern",
      "'At least' → complementary. 'Exactly' → direct counting",
      "Invariant method: ask 'what stays the same?' after each move",
    ],
  },
};
