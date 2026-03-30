import type { Topic } from "./math-questions";

export interface TopicDetail {
  subtopics: string[];
  whatYouWillPractice: string[];
  keyFormulas: { label: string; formula: string }[];
  commonTraps: string[];
  bossChallenge: string;
  practiceTips: string[];
}

export interface SubtopicGuide {
  icon: string;
  kidSummary: string;
  pictureIt: string;
  miniExample: string;
  firstStep: string;
}

export interface FormulaStep {
  title: string;
  content: string;
  visual?: string;
}

export interface FormulaGuide {
  idea: string;
  pictureIt: string;
  howToUse: string;
  tryOne: string;
  visual?: string; // SVG markup string for overlay illustration
  steps?: FormulaStep[]; // scaffolded walkthrough from basics to concept
  why?: string; // conceptual insight: why the formula is true (kid-friendly "aha" moment)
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

const FORMULA_GUIDES: Partial<Record<Topic, Record<string, FormulaGuide>>> = {
  "number-theory": {
    "Factor count": {
      idea: "If you know the prime factorisation of a number, you can count ALL its factors without listing them — just add 1 to each exponent and multiply.",
      pictureIt: "Think of 12 = 2² × 3. The power of 2 can be 0, 1, or 2 (3 choices). The power of 3 can be 0 or 1 (2 choices). 3 × 2 = 6 factors total.",
      howToUse: "Prime-factorise the number, write down each exponent, add 1 to each, then multiply them all.",
      tryOne: "How many factors does 36 have? 36 = 2² × 3². Factors = (2+1) × (2+1) = 9. Check: 1,2,3,4,6,9,12,18,36 ✓",
      steps: [
        { title: "What is a factor?", content: "A factor of a number divides it evenly. Factors of 6 are: 1, 2, 3, 6 — because 6÷1=6, 6÷2=3, 6÷3=2, 6÷6=1. All work perfectly with no remainder." },
        { title: "Prime factorisation", content: "Break a number into its prime building blocks. 12 = 2 × 6 = 2 × 2 × 3 = 2² × 3. Think of it as a recipe: '2 twos and 1 three'.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0f4ff" rx="12"/>
  <!-- factor tree for 36 -->
  <text x="140" y="28" text-anchor="middle" fill="#4f46e5" font-size="18" font-weight="bold">36</text>
  <line x1="140" y1="32" x2="100" y2="58" stroke="#6366f1" stroke-width="2"/>
  <line x1="140" y1="32" x2="180" y2="58" stroke="#6366f1" stroke-width="2"/>
  <text x="100" y="70" text-anchor="middle" fill="#4f46e5" font-size="15" font-weight="bold">4</text>
  <text x="180" y="70" text-anchor="middle" fill="#4f46e5" font-size="15" font-weight="bold">9</text>
  <line x1="100" y1="74" x2="74"  y2="100" stroke="#6366f1" stroke-width="2"/>
  <line x1="100" y1="74" x2="126" y2="100" stroke="#6366f1" stroke-width="2"/>
  <line x1="180" y1="74" x2="154" y2="100" stroke="#6366f1" stroke-width="2"/>
  <line x1="180" y1="74" x2="206" y2="100" stroke="#6366f1" stroke-width="2"/>
  <text x="74"  y="112" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">2 ✓</text>
  <text x="126" y="112" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">2 ✓</text>
  <text x="154" y="112" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">3 ✓</text>
  <text x="206" y="112" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">3 ✓</text>
  <!-- result -->
  <text x="140" y="136" text-anchor="middle" fill="#374151" font-size="13">36 = 2² × 3²</text>
  <rect x="44" y="143" width="192" height="13" rx="5" fill="white" stroke="#c7d2fe" stroke-width="1"/>
  <text x="140" y="153" text-anchor="middle" fill="#4f46e5" font-size="11" font-weight="bold">factors = (2+1)×(2+1) = 9</text>
</svg>` },
        { title: "The exponent trick", content: "For 12 = 2² × 3¹: the power of 2 can be 0, 1, or 2 → that's 3 choices. The power of 3 can be 0 or 1 → that's 2 choices. Every combo gives a different factor!" },
        { title: "Multiply the choices", content: "Total factors = (exponent + 1) for each prime, all multiplied. For 12 = 2² × 3¹: (2+1) × (1+1) = 3 × 2 = 6 factors. Check: 1, 2, 3, 4, 6, 12 ✓" },
        { title: "Now try 36", content: "36 = 2² × 3². Each exponent is 2. Factors = (2+1) × (2+1) = 3 × 3 = 9. List them: 1, 2, 3, 4, 6, 9, 12, 18, 36 — exactly 9! ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f4ff" rx="12"/>
  <!-- factor tree for 12 -->
  <text x="140" y="30" text-anchor="middle" fill="#4f46e5" font-size="18" font-weight="bold">12</text>
  <line x1="140" y1="34" x2="100" y2="64" stroke="#6366f1" stroke-width="2"/>
  <line x1="140" y1="34" x2="180" y2="64" stroke="#6366f1" stroke-width="2"/>
  <text x="100" y="76" text-anchor="middle" fill="#4f46e5" font-size="15" font-weight="bold">4</text>
  <text x="180" y="76" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">3 ✓</text>
  <line x1="100" y1="80" x2="74"  y2="108" stroke="#6366f1" stroke-width="2"/>
  <line x1="100" y1="80" x2="126" y2="108" stroke="#6366f1" stroke-width="2"/>
  <text x="74"  y="120" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">2 ✓</text>
  <text x="126" y="120" text-anchor="middle" fill="#16a34a" font-size="15" font-weight="bold">2 ✓</text>
  <!-- result -->
  <text x="140" y="148" text-anchor="middle" fill="#374151" font-size="13">12 = 2² × 3</text>
  <rect x="50" y="156" width="180" height="34" rx="8" fill="white" stroke="#c7d2fe" stroke-width="1.5"/>
  <text x="140" y="170" text-anchor="middle" fill="#4f46e5" font-size="12" font-weight="bold">factors = (2+1)×(1+1)</text>
  <text x="140" y="184" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 6 factors</text>
</svg>`,
      why: "Every factor of a number is built by choosing how many of each prime to include. Since the exponents are independent choices, you multiply the options — just like counting outfit combinations where you pick a shirt AND trousers AND shoes.",
    },
    "GCF × LCM": {
      idea: "The GCF and LCM of two numbers are secretly connected — multiply them and you always get the product of the original two numbers.",
      pictureIt: "Think of two numbers sharing prime factors. The GCF grabs the shared parts; the LCM grabs everything. Together they cover both numbers exactly once each.",
      howToUse: "If you know one of GCF or LCM and both original numbers, plug into GCF × LCM = a × b and solve.",
      tryOne: "GCF(12, 18) = 6. So LCM = (12 × 18) / 6 = 216 / 6 = 36. Check: LCM(12,18) = 36 ✓",
      steps: [
        { title: "What is the GCF?", content: "The Greatest Common Factor of two numbers is the biggest number that divides both evenly. GCF(12, 18) = 6 because 6 goes into both 12 and 18, and nothing bigger does." },
        { title: "What is the LCM?", content: "The Least Common Multiple is the smallest number that both numbers divide into evenly. LCM(12, 18) = 36 because 36 is the smallest number in both the '12 times table' and the '18 times table'." },
        { title: "The hidden connection", content: "When you multiply GCF × LCM, you always get the same result as multiplying the two original numbers: GCF(12,18) × LCM(12,18) = 6 × 36 = 216, and 12 × 18 = 216. They match!", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fdf4ff" rx="12"/>
  <!-- Venn diagram for 12 and 18 prime factors -->
  <circle cx="100" cy="78" r="56" fill="#fecdd3" stroke="#e11d48" stroke-width="2" opacity="0.75"/>
  <circle cx="176" cy="78" r="56" fill="#bfdbfe" stroke="#2563eb" stroke-width="2" opacity="0.75"/>
  <!-- labels -->
  <text x="66"  y="68"  text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">12</text>
  <text x="66"  y="84"  text-anchor="middle" fill="#9f1239" font-size="11">2²×3</text>
  <text x="210" y="68"  text-anchor="middle" fill="#1e40af" font-size="13" font-weight="bold">18</text>
  <text x="210" y="84"  text-anchor="middle" fill="#1e40af" font-size="11">2×3²</text>
  <!-- overlap = shared primes = GCF -->
  <text x="138" y="68"  text-anchor="middle" fill="#374151" font-size="11" font-weight="bold">GCF=6</text>
  <text x="138" y="83"  text-anchor="middle" fill="#6b7280" font-size="10">2×3</text>
  <!-- formula below -->
  <rect x="24" y="138" width="232" height="16" rx="5" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="140" y="150" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="bold">GCF × LCM = 6 × 36 = 216 = 12 × 18 ✓</text>
</svg>` },
        { title: "Use it to find a missing value", content: "If you know GCF = 4 and a = 12, b = 20, check: 12 × 20 = 240. Then LCM = 240 ÷ 4 = 60. Much faster than listing multiples!" },
        { title: "Now try it yourself", content: "GCF(8, 12) = 4. What is LCM(8, 12)? Use: LCM = (8 × 12) / 4 = 96 / 4 = 24. Check: 24 is in the 8-table and 12-table ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- venn diagram -->
  <circle cx="100" cy="100" r="65" fill="#fecdd3" stroke="#e11d48" stroke-width="2" opacity="0.75"/>
  <circle cx="180" cy="100" r="65" fill="#bfdbfe" stroke="#2563eb" stroke-width="2" opacity="0.75"/>
  <!-- labels -->
  <text x="65"  y="85"  text-anchor="middle" fill="#9f1239" font-size="12" font-weight="bold">12</text>
  <text x="65"  y="102" text-anchor="middle" fill="#9f1239" font-size="11">2²×3</text>
  <text x="215" y="85"  text-anchor="middle" fill="#1e40af" font-size="12" font-weight="bold">18</text>
  <text x="215" y="102" text-anchor="middle" fill="#1e40af" font-size="11">2×3²</text>
  <!-- overlap = GCF -->
  <text x="140" y="90"  text-anchor="middle" fill="#374151" font-size="11" font-weight="bold">GCF</text>
  <text x="140" y="105" text-anchor="middle" fill="#374151" font-size="14" font-weight="bold">6</text>
  <text x="140" y="120" text-anchor="middle" fill="#6b7280" font-size="10">shared: 2×3</text>
  <!-- formula -->
  <rect x="30" y="168" width="220" height="24" rx="6" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="140" y="184" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">GCF × LCM = 12 × 18 = 216</text>
</svg>`,
      why: "The GCF takes the shared prime factors and the LCM takes all prime factors — together they cover every prime factor of both numbers exactly twice (once for each original number). That's exactly a × b, so GCF × LCM = a × b is always true.",
    },
    "Divisible by 3": {
      idea: "A number is divisible by 3 if its digits add up to a multiple of 3. You never need to do long division.",
      pictureIt: "Take 4,317. Add the digits: 4+3+1+7 = 15. Is 15 divisible by 3? Yes! So 4,317 ÷ 3 works perfectly.",
      howToUse: "Add ALL the digits together. If the sum is divisible by 3, the whole number is too.",
      tryOne: "Is 8,052 divisible by 3? 8+0+5+2 = 15. 15 ÷ 3 = 5. Yes!",
      steps: [
        { title: "What does divisible mean?", content: "A number is divisible by 3 if you can split it into equal groups of 3 with nothing left over. 12 ÷ 3 = 4 exactly — divisible! 13 ÷ 3 = 4 remainder 1 — not divisible." },
        { title: "The digit-sum shortcut", content: "Instead of dividing the whole number, just add its digits. The digit sum of 12 is 1+2 = 3, which is divisible by 3. The digit sum of 13 is 1+3 = 4, which is not divisible by 3." },
        { title: "Why does this work?", content: "Every 'place' in our number system (ones, tens, hundreds…) is 1 more than a multiple of 9 (which is 9+1). That leftover 1 means the remainder of a digit × its place is just the digit itself. So the whole number's remainder mod 3 equals its digit sum's remainder mod 3." },
        { title: "Apply it step by step", content: "Is 4,317 divisible by 3? Add digits: 4+3+1+7 = 15. Is 15 divisible by 3? 15 ÷ 3 = 5. Yes! So 4,317 is divisible by 3." },
        { title: "Now try it yourself", content: "Is 7,284 divisible by 3? Add digits: 7+2+8+4 = 21. Is 21 divisible by 3? 21 ÷ 3 = 7. Yes ✓. How about 5,431? 5+4+3+1 = 13. 13 ÷ 3 = 4 remainder 1. No ✗" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- digits of 4317 -->
  <rect x="20"  y="50" width="44" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <rect x="74"  y="50" width="44" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <rect x="128" y="50" width="44" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <rect x="182" y="50" width="44" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <text x="42"  y="82" text-anchor="middle" fill="#166534" font-size="24" font-weight="bold">4</text>
  <text x="96"  y="82" text-anchor="middle" fill="#166534" font-size="24" font-weight="bold">3</text>
  <text x="150" y="82" text-anchor="middle" fill="#166534" font-size="24" font-weight="bold">1</text>
  <text x="204" y="82" text-anchor="middle" fill="#166534" font-size="24" font-weight="bold">7</text>
  <!-- plus signs -->
  <text x="63"  y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <text x="117" y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <text x="171" y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <!-- sum -->
  <text x="140" y="128" text-anchor="middle" fill="#374151" font-size="14">= 4+3+1+7 = <tspan fill="#16a34a" font-weight="bold">15</tspan></text>
  <!-- check -->
  <rect x="60" y="142" width="160" height="44" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="140" y="160" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">15 ÷ 3 = 5 ✓</text>
  <text x="140" y="178" text-anchor="middle" fill="#16a34a" font-size="12">4,317 is divisible by 3!</text>
</svg>`,
      why: "Each digit represents a power of 10 (ones, tens, hundreds…), and every power of 10 is just 1 more than a multiple of 9 (so 10 ≡ 1, 100 ≡ 1, etc. mod 3). That means the remainder when dividing by 3 depends only on the sum of the digits, not on their positions.",
    },
    "Divisible by 9": {
      idea: "Same trick as divisibility by 3, but the digit sum must be a multiple of 9.",
      pictureIt: "Take 2,916. Digits: 2+9+1+6 = 18. 18 is divisible by 9, so 2,916 is too.",
      howToUse: "Add the digits. If the sum is 9, 18, 27, 36… the number is divisible by 9.",
      tryOne: "Is 5,832 divisible by 9? 5+8+3+2 = 18. Yes!",
      steps: [
        { title: "Divisibility by 9 vs 3", content: "The rule for 9 is almost the same as for 3 — add the digits. But the bar is higher: the digit sum must be a multiple of 9 (9, 18, 27…), not just 3." },
        { title: "Quick multiples of 9 to know", content: "Multiples of 9 to recognise instantly: 9, 18, 27, 36, 45, 54, 63, 72, 81, 90. If your digit sum is on this list, you're done!" },
        { title: "Apply it to a big number", content: "Is 2,916 divisible by 9? Digits: 2+9+1+6 = 18. Is 18 a multiple of 9? Yes (9×2=18). So 2,916 ÷ 9 works perfectly." },
        { title: "If the digit sum is still big, repeat!", content: "Digit sum of 99,999 is 9+9+9+9+9 = 45. Still big? Add again: 4+5 = 9. Since 9 is divisible by 9, so is 99,999." },
        { title: "Now try it yourself", content: "Is 4,653 divisible by 9? 4+6+5+3 = 18. 18 ÷ 9 = 2. Yes ✓. Is 7,241 divisible by 9? 7+2+4+1 = 14. 14 is not a multiple of 9. No ✗" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- digits of 2916 -->
  <rect x="20"  y="50" width="44" height="50" rx="8" fill="#e9d5ff" stroke="#9333ea" stroke-width="2"/>
  <rect x="74"  y="50" width="44" height="50" rx="8" fill="#e9d5ff" stroke="#9333ea" stroke-width="2"/>
  <rect x="128" y="50" width="44" height="50" rx="8" fill="#e9d5ff" stroke="#9333ea" stroke-width="2"/>
  <rect x="182" y="50" width="44" height="50" rx="8" fill="#e9d5ff" stroke="#9333ea" stroke-width="2"/>
  <text x="42"  y="82" text-anchor="middle" fill="#6d28d9" font-size="24" font-weight="bold">2</text>
  <text x="96"  y="82" text-anchor="middle" fill="#6d28d9" font-size="24" font-weight="bold">9</text>
  <text x="150" y="82" text-anchor="middle" fill="#6d28d9" font-size="24" font-weight="bold">1</text>
  <text x="204" y="82" text-anchor="middle" fill="#6d28d9" font-size="24" font-weight="bold">6</text>
  <text x="63"  y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <text x="117" y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <text x="171" y="82" text-anchor="middle" fill="#6b7280" font-size="16">+</text>
  <text x="140" y="128" text-anchor="middle" fill="#374151" font-size="14">= 2+9+1+6 = <tspan fill="#7c3aed" font-weight="bold">18</tspan></text>
  <rect x="60" y="142" width="160" height="44" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="140" y="160" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="bold">18 ÷ 9 = 2 ✓</text>
  <text x="140" y="178" text-anchor="middle" fill="#9333ea" font-size="12">2,916 is divisible by 9!</text>
</svg>`,
      why: "Every power of 10 leaves a remainder of 1 when divided by 9 (since 10 = 9+1, 100 = 99+1, etc.). So the whole number's remainder mod 9 equals the sum of its digits mod 9 — which is why checking the digit sum is enough.",
    },
    "Divisible by 11": {
      idea: "Alternate adding and subtracting digits (odd positions minus even positions). If the result is 0 or divisible by 11, the number is too.",
      pictureIt: "For 2,915: (2 - 9 + 1 - 5) = -11. Since -11 is divisible by 11, so is 2,915.",
      howToUse: "Label digits left-to-right as odd/even positions. Sum odd-position digits, subtract sum of even-position digits. Check if result is 0 or ±11, ±22…",
      tryOne: "Is 1,364 divisible by 11? (1 - 3 + 6 - 4) = 0. Yes!",
      steps: [
        { title: "Meet the alternating pattern", content: "For divisibility by 11, you don't just add all digits — you alternate: add, subtract, add, subtract… from left to right. Think of it as a +/− pattern on the digits." },
        { title: "Label odd and even positions", content: "Number the digits from the left starting at 1. Odd positions (1st, 3rd, 5th…) get a '+'. Even positions (2nd, 4th, 6th…) get a '−'." },
        { title: "Compute the alternating sum", content: "For 2,915: positions are 2(+), 9(−), 1(+), 5(−). Alternating sum = 2 − 9 + 1 − 5 = −11. Since −11 is divisible by 11, so is 2,915." },
        { title: "The result can be 0, ±11, ±22…", content: "If the alternating sum is 0, the number is divisible by 11. If it equals ±11, ±22, ±33… also divisible. For 1,364: 1−3+6−4 = 0. Divisible!" },
        { title: "Now try it yourself", content: "Is 83,589 divisible by 11? Alternating sum: 8−3+5−8+9 = 11. 11 is divisible by 11. Yes ✓. Is 7,392? 7−3+9−2 = 11. Yes ✓. Is 4,567? 4−5+6−7 = −2. No ✗" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff7ed" rx="12"/>
  <!-- digits of 2915 with alternating colors -->
  <rect x="20"  y="50" width="50" height="55" rx="8" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
  <rect x="80"  y="50" width="50" height="55" rx="8" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <rect x="140" y="50" width="50" height="55" rx="8" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
  <rect x="200" y="50" width="50" height="55" rx="8" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <text x="45"  y="84" text-anchor="middle" fill="#92400e" font-size="26" font-weight="bold">2</text>
  <text x="105" y="84" text-anchor="middle" fill="#9f1239" font-size="26" font-weight="bold">9</text>
  <text x="165" y="84" text-anchor="middle" fill="#92400e" font-size="26" font-weight="bold">1</text>
  <text x="225" y="84" text-anchor="middle" fill="#9f1239" font-size="26" font-weight="bold">5</text>
  <!-- position labels -->
  <text x="45"  y="116" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">odd +</text>
  <text x="105" y="116" text-anchor="middle" fill="#e11d48" font-size="10" font-weight="bold">even −</text>
  <text x="165" y="116" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">odd +</text>
  <text x="225" y="116" text-anchor="middle" fill="#e11d48" font-size="10" font-weight="bold">even −</text>
  <!-- calculation -->
  <text x="140" y="142" text-anchor="middle" fill="#374151" font-size="13">(2+1) − (9+5) = 3 − 14 = <tspan fill="#ea580c" font-weight="bold">−11</tspan></text>
  <rect x="60" y="155" width="160" height="32" rx="8" fill="white" stroke="#fed7aa" stroke-width="1.5"/>
  <text x="140" y="170" text-anchor="middle" fill="#ea580c" font-size="12" font-weight="bold">−11 divisible by 11 ✓</text>
  <text x="140" y="182" text-anchor="middle" fill="#c2410c" font-size="11">so 2,915 ÷ 11 works!</text>
</svg>`,
      why: "Powers of 10 alternate between leaving remainders of +1 and −1 when divided by 11 (since 10 ≡ −1 mod 11). So each digit contributes its value with alternating signs, and the number is divisible by 11 exactly when those signed contributions cancel out.",
    },
    "Trailing zeros in n!": {
      idea: "Trailing zeros come from multiplying 10s, and each 10 needs one factor of 2 and one factor of 5. In n!, there are always more 2s than 5s, so just count the 5s.",
      pictureIt: "10! = 3,628,800. Two zeros because 10! has two multiples of 5: that's 5 and 10.",
      howToUse: "Divide n by 5, then by 25, then by 125… (ignoring remainders each time) and add the results.",
      tryOne: "Zeros in 100! = ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = 24 trailing zeros.",
      steps: [
        { title: "Where do trailing zeros come from?", content: "A trailing zero is created by multiplying by 10. And 10 = 2 × 5. So every time you have a pair of (2 and 5) in the factors of n!, you get one trailing zero." },
        { title: "Why only count the 5s?", content: "In n!, there are lots of even numbers (multiples of 2) but far fewer multiples of 5. So 2s are never the bottleneck. Each 5 will always find a 2 to pair with. Just count the 5s!" },
        { title: "First pass: count multiples of 5", content: "⌊n/5⌋ tells you how many multiples of 5 are in 1 to n. For n=20: 5, 10, 15, 20 → that's 4 multiples. Each gives one factor of 5." },
        { title: "Don't forget 25, 125, 625…", content: "25 = 5² gives TWO factors of 5, not one. So count it again! Add ⌊n/25⌋ for the extra 5s from 25, 50, 75… Then add ⌊n/125⌋ for numbers like 125." },
        { title: "Now try it yourself", content: "How many trailing zeros in 50!? ⌊50/5⌋ = 10, ⌊50/25⌋ = 2, ⌊50/125⌋ = 0. Total = 10 + 2 = 12 trailing zeros ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f9ff" rx="12"/>
  <!-- number line 1 to 10 -->
  <text x="140" y="22" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="bold">Counting 5s in 20!</text>
  ${[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map((n, i) => {
    const x = 14 + (i % 10) * 26;
    const y = 38 + Math.floor(i / 10) * 40;
    const is5 = n % 5 === 0;
    const is25 = n % 25 === 0;
    return `<rect x="${x}" y="${y}" width="22" height="22" rx="4" fill="${is25 ? '#f59e0b' : is5 ? '#4ade80' : '#e0e7ff'}" stroke="${is5 ? '#16a34a' : '#c7d2fe'}" stroke-width="${is5 ? 2 : 1}"/>
  <text x="${x+11}" y="${y+15}" text-anchor="middle" fill="${is5 ? 'white' : '#6b7280'}" font-size="10" font-weight="${is5 ? 'bold' : 'normal'}">${n}</text>`;
  }).join('')}
  <!-- legend -->
  <rect x="20"  y="128" width="14" height="14" rx="3" fill="#4ade80" stroke="#16a34a" stroke-width="1.5"/>
  <text x="38"  y="140" fill="#374151" font-size="11">mult of 5 (+1 zero each)</text>
  <!-- formula -->
  <rect x="20" y="152" width="240" height="38" rx="8" fill="white" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="140" y="168" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="bold">⌊20/5⌋ + ⌊20/25⌋ = 4 + 0</text>
  <text x="140" y="184" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 4 trailing zeros in 20!</text>
</svg>`,
      why: "A trailing zero needs a factor of 10, which is 2 × 5. In n! there are always far more factors of 2 than 5, so the 5s are the bottleneck. Numbers like 25 = 5² contribute two 5s, so you must count them again — that's why you add ⌊n/5⌋ + ⌊n/25⌋ + …",
    },
  },
  fractions: {
    "Average speed": {
      idea: "When you travel equal distances at two different speeds, the average speed is NOT (v₁+v₂)/2. You spend more time going slow, so the average is pulled lower.",
      pictureIt: "Drive to school at 20 mph and back at 60 mph. You spend 3× longer going slowly, so the average is way closer to 20 than 60.",
      howToUse: "Use 2ab/(a+b) where a and b are the two speeds. Only works when distances are equal.",
      tryOne: "60 km at 30 mph, then 60 km at 60 mph. Average = 2×30×60/(30+60) = 3600/90 = 40 mph (not 45!).",
      steps: [
        { title: "What is average speed?", content: "Average speed = total distance ÷ total time. It's NOT the average of the two speeds, because you spend different amounts of time at each speed." },
        { title: "Why the simple average is wrong", content: "Go 60 km at 20 mph (takes 3 hrs) then 60 km at 60 mph (takes 1 hr). Total: 120 km in 4 hrs = 30 mph average. But (20+60)/2 = 40. Very different!" },
        { title: "The harmonic mean formula", content: "When distances are equal, average speed = 2ab/(a+b). For 20 and 60: 2×20×60/(20+60) = 2400/80 = 30 mph. This matches the correct answer!" },
        { title: "Why 2ab/(a+b) works", content: "Let distance = d each way. Time at speed a = d/a. Time at speed b = d/b. Total time = d/a + d/b. Total distance = 2d. Speed = 2d ÷ (d/a + d/b) = 2ab/(a+b)." },
        { title: "Now try it yourself", content: "You bike to a park at 12 mph and walk back at 4 mph. Same distance each way. Average speed = 2×12×4/(12+4) = 96/16 = 6 mph ✓ (not 8 mph!)" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f9ff" rx="12"/>
  <!-- road -->
  <rect x="20" y="88" width="240" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="140" y1="88" x2="140" y2="112" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- slow car going right -->
  <text x="55"  y="82" text-anchor="middle" font-size="22">🐢</text>
  <text x="55"  y="64" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">20 mph</text>
  <text x="55"  y="76" text-anchor="middle" fill="#ef4444" font-size="10">3 hours</text>
  <!-- fast car going left -->
  <text x="210" y="82" text-anchor="middle" font-size="22">🚀</text>
  <text x="210" y="64" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">60 mph</text>
  <text x="210" y="76" text-anchor="middle" fill="#22c55e" font-size="10">1 hour</text>
  <!-- wrong average crossed out -->
  <text x="140" y="134" text-anchor="middle" fill="#dc2626" font-size="12">(20+60)/2 = 40 ✗</text>
  <!-- correct formula -->
  <rect x="30" y="148" width="220" height="40" rx="8" fill="white" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="140" y="164" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="bold">2×20×60 / (20+60)</text>
  <text x="140" y="181" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 40 mph ✓ (not 45!)</text>
</svg>`,
      why: "Average speed is total distance ÷ total time. When distances are equal, you spend more time crawling at the slow speed than zooming at the fast one, so time is unequally split — the slow speed drags the average down more than the fast speed pulls it up.",
    },
    "% increase then decrease": {
      idea: "Going up 20% then down 20% does NOT get you back to the start. The decrease applies to the bigger number.",
      pictureIt: "$100 → up 20% → $120 → down 20% of $120 → $96. You lost $4! The percentages look equal but they're not.",
      howToUse: "Multiply the two multipliers: 1.20 × 0.80 = 0.96 (= 4% overall loss).",
      tryOne: "Price goes up 25% then down 25%: 1.25 × 0.75 = 0.9375. Net = −6.25%.",
      steps: [
        { title: "Turn a % into a multiplier", content: "A 20% increase means you have 100% + 20% = 120% of the original. As a multiplier: 1.20. A 20% decrease = 80% remaining = multiplier 0.80." },
        { title: "Why they don't cancel", content: "Up 20% then down 20%: $100 → ×1.20 = $120 → ×0.80 = $96. You lost $4! The decrease applies to the BIGGER number, so 20% of it is more money.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0fdf4" rx="12"/>
  <!-- three bars: $100, $120, $96 -->
  <!-- baseline -->
  <line x1="20" y1="140" x2="260" y2="140" stroke="#d1d5db" stroke-width="1.5"/>
  <!-- bar 1: $100 -->
  <rect x="28"  y="60" width="54" height="80" rx="4" fill="#6366f1" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="55"  y="52" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="bold">$100</text>
  <!-- bar 2: $120 (taller) -->
  <rect x="113" y="28" width="54" height="112" rx="4" fill="#22c55e" stroke="#16a34a" stroke-width="1.5"/>
  <text x="140" y="20" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">$120</text>
  <!-- bar 3: $96 (shorter than $100) -->
  <rect x="198" y="64" width="54" height="76" rx="4" fill="#f87171" stroke="#dc2626" stroke-width="1.5"/>
  <text x="225" y="56" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">$96</text>
  <!-- arrows and labels -->
  <text x="98"  y="54" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">+20%↑</text>
  <text x="183" y="54" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="bold">−20%↓</text>
  <!-- net result -->
  <rect x="50" y="148" width="180" height="10" rx="3" fill="none"/>
  <text x="140" y="156" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="bold">Net: −$4 (−4% loss!)</text>
</svg>` },
        { title: "Multiply the multipliers", content: "To find the net effect, just multiply: 1.20 × 0.80 = 0.96. So the result is 96% of the original — a 4% net loss." },
        { title: "Find the exact net percentage", content: "Net change = (multiplier − 1) × 100%. So 0.96 − 1 = −0.04 = −4% net loss. If the result is > 1, it's a net gain; < 1, it's a net loss." },
        { title: "Now try it yourself", content: "A price rises 10% then falls 10%. Multipliers: 1.10 × 0.90 = 0.99. Net change = −1%. So you end up 1% below the original price ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- bar chart -->
  <rect x="40"  y="110" width="50" height="60" rx="4" fill="#6366f1" stroke="#4f46e5" stroke-width="2"/>
  <rect x="115" y="80"  width="50" height="90" rx="4" fill="#22c55e" stroke="#16a34a" stroke-width="2"/>
  <rect x="190" y="116" width="50" height="54" rx="4" fill="#f87171" stroke="#dc2626" stroke-width="2"/>
  <!-- labels above bars -->
  <text x="65"  y="104" text-anchor="middle" fill="#4f46e5" font-size="14" font-weight="bold">$100</text>
  <text x="140" y="74"  text-anchor="middle" fill="#15803d" font-size="14" font-weight="bold">$120</text>
  <text x="215" y="110" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">$96</text>
  <!-- arrows -->
  <text x="102" y="98"  text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">+20%</text>
  <text x="178" y="104" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="bold">−20%</text>
  <!-- net loss -->
  <rect x="60" y="172" width="160" height="22" rx="6" fill="white" stroke="#fecdd3" stroke-width="1.5"/>
  <text x="140" y="187" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">Net result: −4% loss!</text>
</svg>`,
      why: "Percentages are multiplicative, not additive. A 20% increase creates a bigger starting amount, so a 20% decrease removes more actual money than was added. The two operations never cancel unless one is exactly the reverse of the other — which requires different percentage values.",
    },
    "Combined work rate": {
      idea: "When two people work together, add their RATES (fraction of job per hour), not their times.",
      pictureIt: "Alice paints a fence in 3 hrs (rate = 1/3 fence/hr). Bob does it in 6 hrs (rate = 1/6 fence/hr). Together: 1/3 + 1/6 = 1/2 fence/hr → done in 2 hours.",
      howToUse: "Write each person's rate as 1/time. Add rates. Take the reciprocal for total time.",
      tryOne: "A fills a tank in 4 hrs, B in 12 hrs. Together: 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3. Time = 3 hrs.",
      steps: [
        { title: "Think in rates, not times", content: "If a job takes 4 hours, in ONE hour you finish 1/4 of it. That's your rate: 1/4 job per hour. Rate = 1 ÷ time." },
        { title: "Add rates, not times", content: "Alice's rate: 1/3 job/hr. Bob's rate: 1/6 job/hr. Together they do 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 job per hour." },
        { title: "Convert combined rate to time", content: "If together they finish 1/2 job per hour, the full job takes 1 ÷ (1/2) = 2 hours. Always flip the combined rate to get the time." },
        { title: "Watch out: never add times", content: "3 hrs + 6 hrs = 9 hrs is WRONG. If Alice works 3 hrs and Bob works 6 hrs separately, the job is done twice, not once. Their rates combine, not their times." },
        { title: "Now try it yourself", content: "Pipe A fills a pool in 6 hours, Pipe B in 3 hours. Together: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 job/hr. Time = 2 hours ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- fence bar - Alice -->
  <rect x="20" y="40" width="100" height="30" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="20"  y="34" text-anchor="start" fill="#15803d" font-size="12" font-weight="bold">Alice: ⅓/hr</text>
  <rect x="20"  y="40" width="100" height="30" rx="4" fill="#4ade80" stroke="#16a34a" stroke-width="2"/>
  <text x="70"  y="61" text-anchor="middle" fill="white" font-size="13" font-weight="bold">3 hours</text>
  <!-- fence bar - Bob -->
  <rect x="20" y="90" width="100" height="30" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <text x="20"  y="84" text-anchor="start" fill="#15803d" font-size="12" font-weight="bold">Bob: ⅙/hr</text>
  <rect x="20"  y="90" width="100" height="30" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
  <text x="70"  y="111" text-anchor="middle" fill="#166534" font-size="13" font-weight="bold">6 hours</text>
  <!-- together -->
  <text x="20" y="142" text-anchor="start" fill="#0369a1" font-size="12" font-weight="bold">Together: ½/hr</text>
  <rect x="20"  y="148" width="100" height="30" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
  <text x="70"  y="169" text-anchor="middle" fill="white" font-size="13" font-weight="bold">2 hours ✓</text>
  <!-- formula -->
  <rect x="140" y="60" width="128" height="60" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="204" y="80"  text-anchor="middle" fill="#15803d" font-size="12" font-weight="bold">1/3 + 1/6 = 1/2</text>
  <text x="204" y="98"  text-anchor="middle" fill="#0369a1" font-size="12">rate → flip for time</text>
  <text x="204" y="112" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">time = 2 hrs</text>
</svg>`,
      why: "Rate tells you what fraction of a job gets done per hour. When two people work together, their contributions stack up every hour, so you add their rates. Adding rates is like adding flows into a tank — both pipes fill it simultaneously, so you sum them.",
    },
    "Fraction of fraction": {
      idea: "\"a/b of c/d\" means multiply straight across — numerator × numerator, denominator × denominator.",
      pictureIt: "½ of a pizza means you take half. ½ of ¾ of a pizza means you take half of the ¾ slice: that's ⅜.",
      howToUse: "Multiply: (a×c)/(b×d). Simplify if possible.",
      tryOne: "⅔ of ¾ = (2×3)/(3×4) = 6/12 = ½.",
      steps: [
        { title: "What does 'of' mean in maths?", content: "In maths, 'of' means multiply. So '½ of 10' = ½ × 10 = 5. And '½ of ¾' means ½ × ¾." },
        { title: "Multiplying fractions: straight across", content: "To multiply two fractions, multiply the top numbers together and the bottom numbers together. ½ × ¾ = (1×3)/(2×4) = 3/8." },
        { title: "Picture it with a pizza", content: "Start with ¾ of a pizza (3 slices out of 4). Now take ½ of that portion. You're left with 3/8 of the whole pizza — you literally have 3 out of 8 equal slices.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fdf4ff" rx="12"/>
  <!-- full pizza circle -->
  <circle cx="90" cy="84" r="66" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
  <!-- ¾ slice (270° = 3 quarters) filled yellow -->
  <path d="M90,84 L90,18 A66,66 0 1,1 24,84 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
  <!-- ½ of the ¾ = ⅜, the top-right quarter highlighted red -->
  <path d="M90,84 L90,18 A66,66 0 0,1 156,84 Z" fill="#f87171" stroke="#dc2626" stroke-width="2"/>
  <!-- ¾ label -->
  <text x="62" y="62" text-anchor="middle" fill="#92400e" font-size="13" font-weight="bold">¾ of</text>
  <text x="62" y="76" text-anchor="middle" fill="#92400e" font-size="12">pizza</text>
  <!-- ⅜ label -->
  <text x="130" y="55" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">½ of ¾</text>
  <text x="130" y="70" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">= ⅜</text>
  <!-- formula box -->
  <rect x="170" y="44" width="100" height="56" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="220" y="64"  text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="bold">½ × ¾</text>
  <text x="220" y="82"  text-anchor="middle" fill="#6b7280" font-size="11">= (1×3)/(2×4)</text>
  <text x="220" y="96"  text-anchor="middle" fill="#16a34a" font-size="14" font-weight="bold">= ⅜</text>
</svg>` },
        { title: "Simplify early when you can", content: "For ⅔ × ¾: spot that 3 on top and 3 on bottom cancel: (2×3)/(3×4) = 2/4 = ½. Cancelling before multiplying makes numbers smaller and easier." },
        { title: "Now try it yourself", content: "What is ⅗ of ⅚? = (3×5)/(5×6) = 15/30 = ½. Or cancel first: 5 cancels top and bottom → (3×1)/(1×6) = 3/6 = ½ ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- pizza circle -->
  <circle cx="90" cy="105" r="70" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
  <!-- ¾ slice (270° filled) -->
  <path d="M90,105 L90,35 A70,70 0 1,1 20,105 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
  <!-- ½ of ¾ = ⅜ highlighted -->
  <path d="M90,105 L90,35 A70,70 0 0,1 160,105 Z" fill="#f87171" stroke="#dc2626" stroke-width="2"/>
  <!-- labels -->
  <text x="90"  y="68"  text-anchor="middle" fill="#92400e" font-size="13" font-weight="bold">¾ of pizza</text>
  <text x="135" y="88"  text-anchor="middle" fill="#9f1239" font-size="12" font-weight="bold">← ½ of ¾</text>
  <text x="135" y="102" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">= ⅜</text>
  <!-- formula -->
  <rect x="170" y="70" width="100" height="54" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="220" y="90"  text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="bold">½ × ¾</text>
  <text x="220" y="108" text-anchor="middle" fill="#7c3aed" font-size="12">= (1×3)/(2×4)</text>
  <text x="220" y="118" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= ⅜</text>
</svg>`,
      why: "Taking a fraction 'of' something means scaling it — you're shrinking by one fraction and then shrinking again by another. Multiplying numerators together tells you how many pieces you actually get; multiplying denominators tells you how many equal pieces the whole was cut into.",
    },
    "Part-whole ratio": {
      idea: "A ratio like 2:3 means 2 parts + 3 parts = 5 parts total. Each 'part' has the same value.",
      pictureIt: "If red:blue = 2:3 and there are 20 marbles, each 'part' = 20/5 = 4. Red = 2×4 = 8, Blue = 3×4 = 12.",
      howToUse: "Add ratio parts to get total parts. Divide whole by total parts to find one part's value. Multiply for each group.",
      tryOne: "Juice ratio orange:apple = 3:2, total 500 mL. One part = 500/5 = 100 mL. Orange = 300 mL, Apple = 200 mL.",
      steps: [
        { title: "What is a ratio?", content: "A ratio like 3:2 tells you the relative size of two groups. For every 3 of one thing, there are 2 of the other. The numbers don't tell you actual amounts — just the relationship." },
        { title: "Find the total number of parts", content: "Add the ratio numbers together. For 3:2, total parts = 3+2 = 5. Think of dividing the whole thing into 5 equal slices." },
        { title: "Find the value of one part", content: "Divide the total amount by the total number of parts. If you have 500 mL and 5 parts, each part = 500 ÷ 5 = 100 mL." },
        { title: "Multiply to find each group", content: "Orange gets 3 parts: 3 × 100 = 300 mL. Apple gets 2 parts: 2 × 100 = 200 mL. Check: 300 + 200 = 500 mL ✓" },
        { title: "Now try it yourself", content: "Boys:girls = 4:5, total 45 students. Total parts = 9. One part = 45 ÷ 9 = 5. Boys = 4×5 = 20, Girls = 5×5 = 25. Check: 20+25 = 45 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff7ed" rx="12"/>
  <!-- 5 equal bars -->
  <rect x="20"  y="60" width="44" height="60" rx="4" fill="#f87171" stroke="#dc2626" stroke-width="2"/>
  <rect x="68"  y="60" width="44" height="60" rx="4" fill="#f87171" stroke="#dc2626" stroke-width="2"/>
  <rect x="116" y="60" width="44" height="60" rx="4" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>
  <rect x="164" y="60" width="44" height="60" rx="4" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>
  <rect x="212" y="60" width="44" height="60" rx="4" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>
  <!-- part values -->
  <text x="42"  y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">4</text>
  <text x="90"  y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">4</text>
  <text x="138" y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">4</text>
  <text x="186" y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">4</text>
  <text x="234" y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">4</text>
  <!-- labels -->
  <text x="66"  y="140" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">Red = 8</text>
  <text x="186" y="140" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="bold">Blue = 12</text>
  <!-- ratio label -->
  <rect x="60" y="155" width="160" height="36" rx="8" fill="white" stroke="#fed7aa" stroke-width="1.5"/>
  <text x="140" y="170" text-anchor="middle" fill="#92400e" font-size="12" font-weight="bold">Red:Blue = 2:3</text>
  <text x="140" y="185" text-anchor="middle" fill="#ea580c" font-size="12">20 marbles, 1 part = 4</text>
</svg>`,
      why: "A ratio is just a way of dividing the whole into equal-sized chunks. Because all the parts are the same size, once you know how big one chunk is you can find any group by multiplying — the ratio preserves proportionality no matter how large the total is.",
    },
  },
  patterns: {
    "Arithmetic nth term": {
      idea: "Every term in an arithmetic sequence is the first term plus how many steps you've taken multiplied by the step size.",
      pictureIt: "Stairs: you start at height 3 (first step) and each stair adds 4. After 9 more stairs (n=10), you're at 3 + 9×4 = 39.",
      howToUse: "Find a₁ (first term) and d (difference between consecutive terms). Plug into aₙ = a₁ + (n−1)d.",
      tryOne: "Sequence: 7, 11, 15, 19… What's the 20th term? a₁=7, d=4. a₂₀ = 7 + 19×4 = 83.",
      steps: [
        { title: "What is an arithmetic sequence?", content: "An arithmetic sequence is a list of numbers where you always add the same number to get the next one. Like 3, 7, 11, 15… — you add 4 each time. That fixed amount is called the common difference, d.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fdf4ff" rx="12"/>
  <!-- number line with evenly spaced dots -->
  <line x1="20" y1="80" x2="260" y2="80" stroke="#d1d5db" stroke-width="2"/>
  <!-- 5 terms as circles -->
  <circle cx="30"  cy="80" r="18" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="90"  cy="80" r="18" fill="#a78bfa" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="150" cy="80" r="18" fill="#8b5cf6" stroke="#6d28d9" stroke-width="2"/>
  <circle cx="210" cy="80" r="18" fill="#7c3aed" stroke="#6d28d9" stroke-width="2"/>
  <circle cx="270" cy="80" r="18" fill="#6d28d9" stroke="#5b21b6" stroke-width="2"/>
  <!-- term values -->
  <text x="30"  y="85" text-anchor="middle" fill="white" font-size="13" font-weight="bold">3</text>
  <text x="90"  y="85" text-anchor="middle" fill="white" font-size="13" font-weight="bold">7</text>
  <text x="150" y="85" text-anchor="middle" fill="white" font-size="13" font-weight="bold">11</text>
  <text x="210" y="85" text-anchor="middle" fill="white" font-size="13" font-weight="bold">15</text>
  <text x="270" y="85" text-anchor="middle" fill="white" font-size="13" font-weight="bold">19</text>
  <!-- +d labels above arrows -->
  <text x="60"  y="55" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">+4</text>
  <text x="120" y="55" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">+4</text>
  <text x="180" y="55" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">+4</text>
  <text x="240" y="55" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">+4</text>
  <!-- arrows -->
  <line x1="48"  y1="62" x2="72"  y2="62" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#a)"/>
  <line x1="108" y1="62" x2="132" y2="62" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="168" y1="62" x2="192" y2="62" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="228" y1="62" x2="252" y2="62" stroke="#7c3aed" stroke-width="1.5"/>
  <!-- d label -->
  <text x="140" y="130" text-anchor="middle" fill="#6b7280" font-size="11">d = common difference = 4</text>
  <text x="140" y="146" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="bold">aₙ = 3 + (n−1)×4</text>
</svg>` },
        { title: "Find the first term and difference", content: "In 3, 7, 11, 15…: first term a₁ = 3. Difference d = 7−3 = 4 (check: 11−7 = 4, 15−11 = 4 ✓). You need both to use the formula." },
        { title: "Why (n−1)?", content: "To get to term n, you start at a₁ and take (n−1) steps of size d. To reach the 5th term: start at 3, take 4 steps of 4. 3 + 4×4 = 19. Check: 3,7,11,15,19 — yes, that's the 5th term!" },
        { title: "Apply the formula", content: "aₙ = a₁ + (n−1)d. For the 10th term: a₁₀ = 3 + (10−1)×4 = 3 + 36 = 39. You jumped straight to term 10 without listing all the terms." },
        { title: "Now try it yourself", content: "Sequence: 5, 8, 11, 14… What's the 25th term? a₁=5, d=3. a₂₅ = 5 + 24×3 = 5 + 72 = 77 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- staircase -->
  <rect x="20"  y="160" width="30" height="20" fill="#c4b5fd" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="20"  y="140" width="60" height="40" fill="#a78bfa" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="20"  y="120" width="90" height="60" fill="#8b5cf6" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="20"  y="100" width="120" height="80" fill="#7c3aed" stroke="#6d28d9" stroke-width="1.5"/>
  <!-- step values -->
  <text x="35"  y="175" text-anchor="middle" fill="white" font-size="11" font-weight="bold">3</text>
  <text x="50"  y="165" text-anchor="middle" fill="white" font-size="11" font-weight="bold">7</text>
  <text x="65"  y="155" text-anchor="middle" fill="white" font-size="11" font-weight="bold">11</text>
  <text x="80"  y="145" text-anchor="middle" fill="white" font-size="11" font-weight="bold">15</text>
  <!-- +d arrows -->
  <text x="38"  y="136" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="bold">+4</text>
  <text x="68"  y="116" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="bold">+4</text>
  <text x="98"  y="96"  text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="bold">+4</text>
  <!-- formula -->
  <rect x="155" y="80" width="115" height="44" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="212" y="98"  text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">aₙ = a₁ + (n−1)d</text>
  <text x="212" y="116" text-anchor="middle" fill="#9333ea" font-size="12">a₁=3, d=4</text>
  <!-- n label -->
  <text x="212" y="150" text-anchor="middle" fill="#6b7280" font-size="11">n = term number</text>
</svg>`,
      why: "You start at a₁ and add d exactly (n−1) times to reach the nth term — one step for term 2, two steps for term 3, and so on. Multiplying d by (n−1) telescopes all those additions into a single calculation.",
    },
    "Arithmetic sum": {
      idea: "Gauss's trick: pair the first and last term, second and second-to-last… each pair sums to the same value. Multiply by number of pairs.",
      pictureIt: "Sum 1 to 100: pair (1+100), (2+99), (3+98)… = 50 pairs each summing to 101 = 5050.",
      howToUse: "Sₙ = n × (first + last) / 2. For 1 to n: n(n+1)/2.",
      tryOne: "Sum of 5+10+15+…+100 (20 terms): 20 × (5+100)/2 = 20 × 52.5 = 1050.",
      steps: [
        { title: "The pairing idea (Gauss's trick)", content: "Young Gauss was asked to add 1+2+3+…+100. He noticed: 1+100=101, 2+99=101, 3+98=101… Every pair sums to 101! There are 50 such pairs, so total = 50×101 = 5050.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0f9ff" rx="12"/>
  <!-- top row: 1, 2, 3, ..., 9, 10 (show 1 2 3 … 9 10) -->
  <text x="28"  y="44" text-anchor="middle" fill="#0369a1" font-size="15" font-weight="bold">1</text>
  <text x="70"  y="44" text-anchor="middle" fill="#0369a1" font-size="15" font-weight="bold">2</text>
  <text x="112" y="44" text-anchor="middle" fill="#0369a1" font-size="15" font-weight="bold">3</text>
  <text x="154" y="44" text-anchor="middle" fill="#6b7280" font-size="15">…</text>
  <text x="196" y="44" text-anchor="middle" fill="#0369a1" font-size="15" font-weight="bold">9</text>
  <text x="238" y="44" text-anchor="middle" fill="#0369a1" font-size="15" font-weight="bold">10</text>
  <!-- bottom row reversed: 10, 9, 8, ..., 2, 1 -->
  <text x="28"  y="76" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="bold">10</text>
  <text x="70"  y="76" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="bold">9</text>
  <text x="112" y="76" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="bold">8</text>
  <text x="154" y="76" text-anchor="middle" fill="#6b7280" font-size="15">…</text>
  <text x="196" y="76" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="bold">2</text>
  <text x="238" y="76" text-anchor="middle" fill="#dc2626" font-size="15" font-weight="bold">1</text>
  <!-- column pair braces -->
  <line x1="28"  y1="82" x2="28"  y2="96" stroke="#6366f1" stroke-width="1.5"/>
  <line x1="238" y1="82" x2="238" y2="96" stroke="#6366f1" stroke-width="1.5"/>
  <line x1="28"  y1="90" x2="238" y2="90" stroke="#6366f1" stroke-width="1.5"/>
  <text x="133" y="112" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="bold">each pair = 11</text>
  <!-- formula -->
  <rect x="40" y="125" width="200" height="28" rx="8" fill="white" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="140" y="138" text-anchor="middle" fill="#0369a1" font-size="11" font-weight="bold">5 pairs × 11 ÷ 2 = n(n+1)/2</text>
  <text x="140" y="150" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">= 55 for 1+2+…+10</text>
</svg>` },
        { title: "The formula from the trick", content: "For any arithmetic sequence with n terms: Sₙ = n × (first term + last term) / 2. The /2 accounts for the fact that you've paired every term with its mirror." },
        { title: "Sum of 1 to n", content: "For 1+2+3+…+n, first term = 1, last term = n. Sₙ = n(1+n)/2 = n(n+1)/2. For n=10: 10×11/2 = 55. Check: 1+2+…+10 = 55 ✓" },
        { title: "First count the terms", content: "For the sum 5+10+15+…+100, the number of terms isn't obvious. Use: n = (last − first)/d + 1 = (100−5)/5 + 1 = 19+1 = 20 terms." },
        { title: "Now try it yourself", content: "Find 3+6+9+…+60. Terms: (60−3)/3+1 = 20. Sum = 20×(3+60)/2 = 20×31.5 = 630 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f9ff" rx="12"/>
  <!-- top row: 1 2 3 4 5 -->
  <text x="30"  y="38" text-anchor="middle" fill="#0369a1" font-size="16" font-weight="bold">1</text>
  <text x="80"  y="38" text-anchor="middle" fill="#0369a1" font-size="16" font-weight="bold">2</text>
  <text x="140" y="38" text-anchor="middle" fill="#6b7280" font-size="16" font-weight="bold">…</text>
  <text x="200" y="38" text-anchor="middle" fill="#0369a1" font-size="16" font-weight="bold">99</text>
  <text x="250" y="38" text-anchor="middle" fill="#0369a1" font-size="16" font-weight="bold">100</text>
  <!-- bottom row reversed -->
  <text x="30"  y="72" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">100</text>
  <text x="80"  y="72" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">99</text>
  <text x="140" y="72" text-anchor="middle" fill="#6b7280" font-size="16" font-weight="bold">…</text>
  <text x="200" y="72" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">2</text>
  <text x="250" y="72" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">1</text>
  <!-- pair braces -->
  <line x1="30"  y1="78" x2="30"  y2="92" stroke="#6366f1" stroke-width="1.5"/>
  <line x1="250" y1="78" x2="250" y2="92" stroke="#6366f1" stroke-width="1.5"/>
  <line x1="30"  y1="85" x2="250" y2="85" stroke="#6366f1" stroke-width="1.5"/>
  <text x="140" y="106" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="bold">each pair = 101</text>
  <!-- formula -->
  <rect x="40" y="120" width="200" height="56" rx="10" fill="white" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="140" y="140" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="bold">100 pairs × 101 ÷ 2</text>
  <text x="140" y="158" text-anchor="middle" fill="#0284c7" font-size="12">= n(n+1)/2</text>
  <text x="140" y="170" text-anchor="middle" fill="#16a34a" font-size="14" font-weight="bold">= 5050 ✓</text>
</svg>`,
      why: "Gauss noticed that pairing the first and last terms, then the second and second-to-last, and so on always gives the same sum. So there are n/2 identical pairs each worth (first + last), giving n × (first + last) / 2.",
    },
    "Geometric nth term": {
      idea: "Each term is the previous one multiplied by the same ratio. To jump straight to term n, multiply the first term by the ratio (n−1) times.",
      pictureIt: "Doubling: 3, 6, 12, 24… To find the 6th term: start with 3, multiply by 2 five times → 3 × 2⁵ = 96.",
      howToUse: "Find a₁ and r (divide any term by the one before it). aₙ = a₁ × rⁿ⁻¹.",
      tryOne: "Sequence: 5, 15, 45, 135… 7th term = 5 × 3⁶ = 5 × 729 = 3645.",
      steps: [
        { title: "What is a geometric sequence?", content: "In a geometric sequence you multiply by the same number each time. Like 3, 6, 12, 24… — multiply by 2 each time. That fixed multiplier is called the common ratio, r.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0fdf4" rx="12"/>
  <!-- 5 terms as growing boxes to show doubling -->
  <!-- term 1: value 3 -->
  <rect x="10" y="118" width="20" height="24" rx="3" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/>
  <text x="20"  y="131" text-anchor="middle" fill="white" font-size="9" font-weight="bold">3</text>
  <!-- term 2: value 6 -->
  <rect x="46" y="106" width="30" height="36" rx="3" fill="#4ade80" stroke="#16a34a" stroke-width="1.5"/>
  <text x="61"  y="127" text-anchor="middle" fill="white" font-size="10" font-weight="bold">6</text>
  <!-- term 3: value 12 -->
  <rect x="92" y="84" width="44" height="58" rx="3" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
  <text x="114" y="117" text-anchor="middle" fill="white" font-size="11" font-weight="bold">12</text>
  <!-- term 4: value 24 -->
  <rect x="152" y="48" width="60" height="94" rx="3" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
  <text x="182" y="100" text-anchor="middle" fill="white" font-size="13" font-weight="bold">24</text>
  <!-- term 5: value 48 -->
  <rect x="228" y="12" width="42" height="130" rx="3" fill="#15803d" stroke="#14532d" stroke-width="1.5"/>
  <text x="249" y="80" text-anchor="middle" fill="white" font-size="13" font-weight="bold">48</text>
  <!-- ×r arrows above -->
  <text x="40"  y="98" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <text x="84"  y="76" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <text x="144" y="40" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <text x="218" y="8"  text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <!-- labels -->
  <text x="140" y="152" text-anchor="middle" fill="#6b7280" font-size="10">r = common ratio = 2</text>
</svg>` },
        { title: "Find a₁ and r", content: "For 5, 15, 45, 135…: first term a₁ = 5. Ratio r = 15÷5 = 3 (check: 45÷15 = 3, 135÷45 = 3 ✓). You need both for the formula." },
        { title: "Why rⁿ⁻¹?", content: "To reach term n you multiply by r exactly (n−1) times — once to get to term 2, twice for term 3, etc. Term 1 doesn't need any multiplication: r⁰ = 1, and a₁ × 1 = a₁ ✓" },
        { title: "Apply the formula", content: "aₙ = a₁ × rⁿ⁻¹. For the 6th term of 3, 6, 12, 24…: a₆ = 3 × 2⁵ = 3 × 32 = 96. Check by listing: 3, 6, 12, 24, 48, 96 ✓" },
        { title: "Now try it yourself", content: "Sequence: 2, 6, 18, 54… What's the 8th term? a₁=2, r=3. a₈ = 2 × 3⁷ = 2 × 2187 = 4374 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- circles growing -->
  <circle cx="30"  cy="130" r="12" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
  <circle cx="78"  cy="124" r="18" fill="#4ade80" stroke="#16a34a" stroke-width="2"/>
  <circle cx="136" cy="114" r="28" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
  <circle cx="210" cy="96"  r="44" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
  <!-- term labels -->
  <text x="30"  cy="130" y="134" text-anchor="middle" fill="white" font-size="10" font-weight="bold">3</text>
  <text x="78"  cy="124" y="128" text-anchor="middle" fill="white" font-size="11" font-weight="bold">6</text>
  <text x="136" cy="114" y="119" text-anchor="middle" fill="white" font-size="13" font-weight="bold">12</text>
  <text x="210" cy="96"  y="101" text-anchor="middle" fill="white" font-size="16" font-weight="bold">24</text>
  <!-- ×2 arrows -->
  <text x="54"  y="108" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <text x="108" y="94"  text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <text x="174" y="76"  text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">×2</text>
  <!-- formula -->
  <rect x="20" y="158" width="240" height="32" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="140" y="172" text-anchor="middle" fill="#15803d" font-size="12" font-weight="bold">aₙ = 3 × 2ⁿ⁻¹</text>
  <text x="140" y="184" text-anchor="middle" fill="#16a34a" font-size="11">a₆ = 3 × 2⁵ = 96</text>
</svg>`,
      why: "Each term is created by multiplying by r one more time than the previous term. To jump from the first term straight to the nth, you just apply that multiplier (n−1) times — one less because the first term needs zero multiplications.",
    },
    "Infinite geometric sum": {
      idea: "If the ratio is between −1 and 1, the terms shrink toward zero and the whole infinite sum is a finite number.",
      pictureIt: "Walk halfway across a room (½), then half again (¼), then ¼ again (⅛)… You get infinitely close to crossing the room but sum = 1.",
      howToUse: "Check |r| < 1 first. Then S = a₁ / (1−r).",
      tryOne: "1 + ½ + ¼ + ⅛ + … = 1/(1−½) = 2. The infinite sum is exactly 2.",
      steps: [
        { title: "When does an infinite sum make sense?", content: "If r > 1, terms keep growing and the sum blows up to infinity. But if |r| < 1 (like r=½), each term is smaller than the last and the sum settles to a fixed number." },
        { title: "The shrinking room analogy", content: "Start 1 metre from the wall. Step ½ m closer, then ¼ m, then ⅛ m… You never quite reach the wall, but after infinitely many steps you'd be exactly 1 m closer — at the wall." },
        { title: "The formula: S = a₁ / (1−r)", content: "For 1 + ½ + ¼ + ⅛ + …: a₁=1, r=½. Sum = 1 ÷ (1−½) = 1 ÷ ½ = 2. The whole infinite sum equals exactly 2." },
        { title: "Check |r| < 1 first!", content: "For 2 + 4 + 8 + … r=2 > 1 — the sum is infinite. For 3 + 1 + ⅓ + … r=⅓ < 1 — sum = 3/(1−⅓) = 3/(2/3) = 4.5. Always check r first!" },
        { title: "Now try it yourself", content: "Find 4 + 2 + 1 + ½ + … a₁=4, r=½. Sum = 4/(1−½) = 4/(½) = 8 ✓. And 6 + 2 + ⅔ + …? a₁=6, r=⅓. Sum = 6/(1−⅓) = 6/(2/3) = 9 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- room bar -->
  <rect x="20" y="70" width="240" height="40" rx="6" fill="#f3f4f6" stroke="#d1d5db" stroke-width="2"/>
  <!-- shrinking steps -->
  <rect x="20"  y="70" width="120" height="40" rx="0" fill="#a78bfa" stroke="none"/>
  <rect x="140" y="70" width="60"  height="40" fill="#c4b5fd" stroke="none"/>
  <rect x="200" y="70" width="30"  height="40" fill="#ddd6fe" stroke="none"/>
  <rect x="230" y="70" width="15"  height="40" fill="#ede9fe" stroke="none"/>
  <rect x="245" y="70" width="8"   height="40" fill="#f5f3ff" stroke="none"/>
  <!-- labels -->
  <text x="80"  y="95" text-anchor="middle" fill="white" font-size="13" font-weight="bold">½</text>
  <text x="170" y="95" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="bold">¼</text>
  <text x="215" y="95" text-anchor="middle" fill="#7c3aed" font-size="11">⅛</text>
  <text x="252" y="95" text-anchor="middle" fill="#9333ea" font-size="9">…</text>
  <!-- arrow showing it never quite reaches end -->
  <line x1="20" y1="120" x2="258" y2="120" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="260,120 254,116 254,124" fill="#7c3aed"/>
  <text x="140" y="136" text-anchor="middle" fill="#6d28d9" font-size="11">converges → never exceeds 1</text>
  <!-- formula -->
  <rect x="50" y="148" width="180" height="40" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="140" y="164" text-anchor="middle" fill="#7c3aed" font-size="12" font-weight="bold">S = a₁ / (1 − r)</text>
  <text x="140" y="181" text-anchor="middle" fill="#9333ea" font-size="12">= 1/(1−½) = 2</text>
</svg>`,
      why: "When |r| < 1, each term is smaller than the last and they shrink to zero, so the sum doesn't run away. Algebraically, the partial sum formula a₁(1−rⁿ)/(1−r) has rⁿ → 0 as n → ∞, leaving exactly a₁/(1−r).",
    },
    "Difference of squares": {
      idea: "a²−b² always factors into (a+b)(a−b). Use this to multiply or factor without expanding everything.",
      pictureIt: "49 − 25 = 7² − 5² = (7+5)(7−5) = 12 × 2 = 24. Fast!",
      howToUse: "Spot when something is a perfect square minus another perfect square. Factor using (a+b)(a−b).",
      tryOne: "What is 101 × 99? = (100+1)(100−1) = 100² − 1² = 10000 − 1 = 9999.",
      steps: [
        { title: "Perfect squares to know", content: "Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100… A 'difference of squares' means one perfect square minus another, like 49−25 or x²−9." },
        { title: "The factoring pattern", content: "a²−b² = (a+b)(a−b). This always works. Verify: (a+b)(a−b) = a²−ab+ab−b² = a²−b² ✓. The middle terms cancel out!" },
        { title: "Use it to simplify subtraction", content: "49−25 = 7²−5² = (7+5)(7−5) = 12×2 = 24. Much faster than computing 49−25 in your head with this approach applied cleverly." },
        { title: "Use it to multiply numbers close to a round number", content: "98×102: recognise this as (100−2)(100+2) = 100²−2² = 10000−4 = 9996. No long multiplication needed!" },
        { title: "Now try it yourself", content: "What is 53 × 47? = (50+3)(50−3) = 50²−3² = 2500−9 = 2491 ✓. What is 1000²−1²? = (1001)(999) = 999,999 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff7ed" rx="12"/>
  <!-- big square a² -->
  <rect x="20" y="20" width="140" height="140" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
  <text x="90" y="95" text-anchor="middle" fill="#c2410c" font-size="18" font-weight="bold">a²</text>
  <text x="90" y="115" text-anchor="middle" fill="#c2410c" font-size="13">(7×7=49)</text>
  <!-- small square b² cut out (corner) -->
  <rect x="90" y="90" width="70" height="70" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="125" y="133" text-anchor="middle" fill="#92400e" font-size="14" font-weight="bold">b²</text>
  <text x="125" y="150" text-anchor="middle" fill="#92400e" font-size="11">(5×5=25)</text>
  <!-- remainder = (a+b)(a-b) -->
  <rect x="165" y="60" width="105" height="60" rx="8" fill="white" stroke="#fed7aa" stroke-width="1.5"/>
  <text x="217" y="80"  text-anchor="middle" fill="#9a3412" font-size="12" font-weight="bold">a²−b²</text>
  <text x="217" y="96"  text-anchor="middle" fill="#ea580c" font-size="12">= (a+b)(a−b)</text>
  <text x="217" y="112" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 12 × 2 = 24</text>
</svg>`,
      why: "When you expand (a+b)(a−b) you get a² − ab + ab − b². The two middle terms are equal and opposite so they cancel perfectly, leaving a² − b². This cancellation only happens because one factor adds b and the other subtracts it.",
    },
    "Sum of squares": {
      idea: "The sum of 1² + 2² + 3² + … + n² has a closed formula so you don't have to add them all up.",
      pictureIt: "Stack squares: 1 block, then 4, then 9, then 16… The total follows n(n+1)(2n+1)/6.",
      howToUse: "Plug n into n(n+1)(2n+1)/6.",
      tryOne: "1² + 2² + 3² + 4² + 5² = 5×6×11/6 = 55. Check: 1+4+9+16+25 = 55 ✓",
      steps: [
        { title: "What we're summing", content: "We want 1²+2²+3²+…+n². For small n, you can add by hand: 1+4+9 = 14. But for n=100, that's 100 calculations — so we need the formula." },
        { title: "The formula: n(n+1)(2n+1)/6", content: "This formula gives the exact sum of the first n perfect squares. Three things multiply in the top: n, n+1, and 2n+1. Then divide by 6." },
        { title: "Check with small n", content: "For n=3: 3×4×7/6 = 84/6 = 14. And 1+4+9 = 14 ✓. For n=4: 4×5×9/6 = 180/6 = 30. Check: 1+4+9+16 = 30 ✓" },
        { title: "Apply to the formula for n=10", content: "1²+2²+…+10² = 10×11×21/6 = 2310/6 = 385. No need to compute all 10 squares and add them!" },
        { title: "Now try it yourself", content: "Find 1²+2²+…+20². n=20: 20×21×41/6 = 17220/6 = 2870. Check with a smaller piece: 1²+2²+3²+4²+5² = 5×6×11/6 = 55 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f9ff" rx="12"/>
  <!-- 1×1 square -->
  <rect x="20" y="150" width="16" height="16" rx="2" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <text x="28" y="180" text-anchor="middle" fill="#0369a1" font-size="11">1²=1</text>
  <!-- 2×2 square -->
  <rect x="50" y="134" width="32" height="32" rx="2" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.5"/>
  <text x="66" y="180" text-anchor="middle" fill="#0369a1" font-size="11">2²=4</text>
  <!-- 3×3 square -->
  <rect x="96" y="114" width="48" height="48" rx="2" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
  <text x="120" y="180" text-anchor="middle" fill="#0369a1" font-size="11">3²=9</text>
  <!-- 4×4 square -->
  <rect x="158" y="86" width="64" height="64" rx="2" fill="#0ea5e9" stroke="#0284c7" stroke-width="1.5"/>
  <text x="190" y="180" text-anchor="middle" fill="#0369a1" font-size="11">4²=16</text>
  <!-- formula -->
  <rect x="20" y="16" width="240" height="52" rx="10" fill="white" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="140" y="36" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="bold">Σk² = n(n+1)(2n+1)/6</text>
  <text x="140" y="56" text-anchor="middle" fill="#0284c7" font-size="12">n=4: 4×5×9/6 = 30 = 1+4+9+16 ✓</text>
</svg>`,
      why: "The formula can be derived by arranging n copies of the staircase sum 1²+2²+…+n² into a rectangular solid and counting the blocks three different ways. The three factors n, n+1, and 2n+1 appear naturally from that geometric argument, and dividing by 6 removes the triple-counting.",
    },
  },
  counting: {
    "Permutation": {
      idea: "Permutations count ordered arrangements — the order matters. Picking 1st, 2nd, 3rd is different from picking 3rd, 2nd, 1st.",
      pictureIt: "4 runners racing for gold, silver, bronze: 4 choices for gold × 3 for silver × 2 for bronze = 24 ways.",
      howToUse: "P(n,r) = n × (n−1) × … down r factors. Or use n!/(n−r)!.",
      tryOne: "How many 3-letter codes from {A,B,C,D,E} with no repeats? P(5,3) = 5×4×3 = 60.",
      steps: [
        { title: "When does order matter?", content: "If you're assigning distinct roles — like 1st, 2nd, 3rd place — the ORDER matters. ABC and BAC are different arrangements. That means you need a permutation." },
        { title: "The slot-filling method", content: "Fill slots one at a time. For 3 spots from 5 people: slot 1 has 5 choices, slot 2 has 4 left, slot 3 has 3 left. Total = 5×4×3 = 60.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fdf4ff" rx="12"/>
  <!-- three slot boxes -->
  <rect x="18"  y="40" width="72" height="72" rx="10" fill="#fde68a" stroke="#f59e0b" stroke-width="2.5"/>
  <rect x="104" y="40" width="72" height="72" rx="10" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>
  <rect x="190" y="40" width="72" height="72" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>
  <!-- medal emojis -->
  <text x="54"  y="72" text-anchor="middle" font-size="26">🥇</text>
  <text x="140" y="72" text-anchor="middle" font-size="26">🥈</text>
  <text x="226" y="72" text-anchor="middle" font-size="26">🥉</text>
  <!-- choices labels -->
  <text x="54"  y="102" text-anchor="middle" fill="#92400e" font-size="15" font-weight="bold">5</text>
  <text x="140" y="102" text-anchor="middle" fill="#78350f" font-size="15" font-weight="bold">4</text>
  <text x="226" y="102" text-anchor="middle" fill="#92400e" font-size="15" font-weight="bold">3</text>
  <!-- choices text -->
  <text x="54"  y="128" text-anchor="middle" fill="#a16207" font-size="10">choices</text>
  <text x="140" y="128" text-anchor="middle" fill="#a16207" font-size="10">choices</text>
  <text x="226" y="128" text-anchor="middle" fill="#a16207" font-size="10">choices</text>
  <!-- × symbols -->
  <text x="91"  y="80" text-anchor="middle" fill="#6b7280" font-size="18" font-weight="bold">×</text>
  <text x="177" y="80" text-anchor="middle" fill="#6b7280" font-size="18" font-weight="bold">×</text>
  <!-- total -->
  <text x="140" y="152" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="bold">5 × 4 × 3 = 60 arrangements</text>
</svg>` },
        { title: "The factorial formula", content: "P(n,r) = n!/(n−r)!. For P(5,3): 5!/(5−3)! = 120/2 = 60. The (n−r)! in the bottom cancels out the people who aren't chosen." },
        { title: "Special case: all n items", content: "Arranging ALL n items = n! (n factorial). 5 people in a line = 5! = 5×4×3×2×1 = 120 ways." },
        { title: "Now try it yourself", content: "How many ways can you arrange 4 books on a shelf chosen from 7? P(7,4) = 7×6×5×4 = 840 ✓ (or 7!/3! = 5040/6 = 840)" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- podium boxes -->
  <rect x="20"  y="70"  width="70" height="110" rx="8" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
  <rect x="105" y="40"  width="70" height="140" rx="8" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
  <rect x="190" y="100" width="70" height="80"  rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
  <!-- medals -->
  <text x="55"  y="62"  text-anchor="middle" font-size="22">🥈</text>
  <text x="140" y="32"  text-anchor="middle" font-size="22">🥇</text>
  <text x="225" y="92"  text-anchor="middle" font-size="22">🥉</text>
  <!-- position numbers -->
  <text x="55"  y="130" text-anchor="middle" fill="#92400e" font-size="28" font-weight="bold">2</text>
  <text x="140" y="120" text-anchor="middle" fill="#78350f" font-size="28" font-weight="bold">1</text>
  <text x="225" y="148" text-anchor="middle" fill="#92400e" font-size="28" font-weight="bold">3</text>
  <!-- calculation -->
  <rect x="30" y="170" width="220" height="24" rx="6" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="140" y="186" text-anchor="middle" fill="#7c3aed" font-size="13" font-weight="bold">4 × 3 × 2 = 24 arrangements</text>
</svg>`,
      why: "Each slot can only be filled by someone not already assigned. The first slot has n choices, then the pool shrinks by one for each slot filled — you're multiplying independent choices that reduce because order and distinctness both matter.",
    },
    "Combination": {
      idea: "Combinations count selections where order does NOT matter — choosing a team of 3 from 10 kids is the same no matter what order you pick them.",
      pictureIt: "Choosing 2 toppings from {cheese, mushroom, peppers}: {cheese+mushroom} = {mushroom+cheese}. Only 3 choices, not 6.",
      howToUse: "C(n,r) = n! / (r! × (n−r)!). Divide out the duplicate orderings.",
      tryOne: "Choose 3 students from 7 for a team: C(7,3) = 7!/(3!×4!) = 35 ways.",
      steps: [
        { title: "Permutation vs Combination", content: "Permutation: order matters (1st, 2nd, 3rd are different). Combination: order does NOT matter (a team of Alice, Bob, Charlie is the same as Charlie, Bob, Alice).", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0fdf4" rx="12"/>
  <!-- left side: permutations (order matters) -->
  <text x="70" y="22" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">Order MATTERS ✗</text>
  <rect x="10" y="30" width="118" height="30" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
  <text x="69" y="50" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">A B C  ≠  C B A</text>
  <rect x="10" y="66" width="118" height="30" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
  <text x="69" y="86" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">A B C  ≠  B A C</text>
  <text x="70" y="116" text-anchor="middle" fill="#dc2626" font-size="11">6 different orderings</text>
  <text x="70" y="130" text-anchor="middle" fill="#dc2626" font-size="11">of the same 3 people</text>
  <!-- right side: combination (order doesn't matter) -->
  <text x="210" y="22" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">Order IGNORED ✓</text>
  <rect x="152" y="48" width="116" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="210" y="68" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">{ A, B, C }</text>
  <text x="210" y="88" text-anchor="middle" fill="#15803d" font-size="11">all the same team!</text>
  <text x="210" y="120" text-anchor="middle" fill="#16a34a" font-size="11">÷ 3! = 6</text>
  <text x="210" y="134" text-anchor="middle" fill="#16a34a" font-size="11">to remove duplicates</text>
  <!-- divider -->
  <line x1="140" y1="18" x2="140" y2="148" stroke="#d1d5db" stroke-width="1.5" stroke-dasharray="5,3"/>
</svg>` },
        { title: "Start with permutations, then shrink", content: "To choose 3 from 7 where order matters: P(7,3) = 7×6×5 = 210. But each group of 3 appears in 3! = 6 different orders. So combinations = 210/6 = 35." },
        { title: "The formula", content: "C(n,r) = n! / (r! × (n−r)!). The r! in the bottom removes all the repeated orderings of the r chosen items. C(7,3) = 5040/(6×24) = 35." },
        { title: "Symmetry: C(n,r) = C(n, n−r)", content: "Choosing 3 to include is the same as choosing 4 to exclude. C(7,3) = C(7,4) = 35. This shortcut is useful when r is large." },
        { title: "Now try it yourself", content: "How many ways can you pick a committee of 4 from 9 people? C(9,4) = 9!/(4!×5!) = (9×8×7×6)/(4×3×2×1) = 3024/24 = 126 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- 3 topping circles -->
  <circle cx="70"  cy="70" r="28" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <circle cx="140" cy="70" r="28" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
  <circle cx="210" cy="70" r="28" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <text x="70"  y="75" text-anchor="middle" font-size="20">🧀</text>
  <text x="140" y="75" text-anchor="middle" font-size="20">🍄</text>
  <text x="210" y="75" text-anchor="middle" font-size="20">🫑</text>
  <!-- pairs -->
  <text x="140" y="118" text-anchor="middle" fill="#374151" font-size="11" font-weight="bold">Pick any 2 — only 3 combos:</text>
  <rect x="18"  y="128" width="74" height="26" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1.5"/>
  <rect x="103" y="128" width="74" height="26" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1.5"/>
  <rect x="188" y="128" width="74" height="26" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1.5"/>
  <text x="55"  y="145" text-anchor="middle" font-size="16">🧀🍄</text>
  <text x="140" y="145" text-anchor="middle" font-size="16">🧀🫑</text>
  <text x="225" y="145" text-anchor="middle" font-size="16">🍄🫑</text>
  <rect x="60" y="165" width="160" height="24" rx="6" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="140" y="181" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">C(3,2) = 3 not 6!</text>
</svg>`,
      why: "Start with all ordered arrangements (permutations), then undo the ordering by dividing by r! — the number of ways the chosen items could have been arranged among themselves. This collapses all identical groups into one, leaving only truly distinct selections.",
    },
    "Inclusion-Exclusion": {
      idea: "When two groups overlap, adding them double-counts the overlap. Subtract it once to fix the count.",
      pictureIt: "30 kids: 18 like cats, 15 like dogs, 8 like both. If you add 18+15=33 you count the 8 twice. So 33−8 = 25 like at least one.",
      howToUse: "|A or B| = |A| + |B| − |A and B|.",
      tryOne: "Students taking Math or Science: 20 in Math, 17 in Science, 8 in both. Total = 20+17−8 = 29.",
      steps: [
        { title: "The double-counting problem", content: "If 18 kids like cats and 15 like dogs, and you just add: 18+15 = 33. But 8 kids like BOTH — they got counted in the 18 AND in the 15. That's double-counting!" },
        { title: "Fix it: subtract the overlap", content: "Subtract the kids counted twice: 18+15−8 = 25. The 8 'both' kids are now counted exactly once. |A∪B| = |A| + |B| − |A∩B|." },
        { title: "Draw a Venn diagram", content: "Draw two overlapping circles. Left circle only = cats only = 18−8 = 10. Right circle only = dogs only = 15−8 = 7. Overlap = 8. Total = 10+7+8 = 25. Same answer!", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fff1f2" rx="12"/>
  <!-- cats circle -->
  <circle cx="105" cy="82" r="60" fill="#fecdd3" stroke="#e11d48" stroke-width="2" opacity="0.8"/>
  <!-- dogs circle -->
  <circle cx="175" cy="82" r="60" fill="#bfdbfe" stroke="#2563eb" stroke-width="2" opacity="0.8"/>
  <!-- cats-only label -->
  <text x="70"  y="75" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">🐱 only</text>
  <text x="70"  y="92" text-anchor="middle" fill="#9f1239" font-size="20" font-weight="bold">10</text>
  <!-- dogs-only label -->
  <text x="210" y="75" text-anchor="middle" fill="#1e40af" font-size="13" font-weight="bold">🐶 only</text>
  <text x="210" y="92" text-anchor="middle" fill="#1e40af" font-size="20" font-weight="bold">7</text>
  <!-- overlap label -->
  <text x="140" y="74"  text-anchor="middle" fill="#374151" font-size="11" font-weight="bold">Both</text>
  <text x="140" y="92"  text-anchor="middle" fill="#374151" font-size="20" font-weight="bold">8</text>
  <!-- total formula -->
  <rect x="30" y="148" width="220" height="10" rx="4" fill="none"/>
  <text x="140" y="154" text-anchor="middle" fill="#be123c" font-size="11" font-weight="bold">10 + 7 + 8 = 25 total kids</text>
</svg>` },
        { title: "Find the 'both' when it's hidden", content: "If 40 students do Maths or Science (or both), 25 do Maths, 22 do Science: 40 = 25+22−both → both = 47−40 = 7." },
        { title: "Now try it yourself", content: "In a class of 30, 18 play football, 14 play basketball, 6 play both. How many play at least one sport? 18+14−6 = 26 ✓. How many play neither? 30−26 = 4 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff1f2" rx="12"/>
  <!-- cats circle -->
  <circle cx="105" cy="100" r="65" fill="#fecdd3" stroke="#e11d48" stroke-width="2" opacity="0.8"/>
  <!-- dogs circle -->
  <circle cx="175" cy="100" r="65" fill="#bfdbfe" stroke="#2563eb" stroke-width="2" opacity="0.8"/>
  <!-- labels -->
  <text x="72"  y="85"  text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">🐱 Cats</text>
  <text x="72"  y="102" text-anchor="middle" fill="#9f1239" font-size="20" font-weight="bold">18</text>
  <text x="208" y="85"  text-anchor="middle" fill="#1e40af" font-size="13" font-weight="bold">🐶 Dogs</text>
  <text x="208" y="102" text-anchor="middle" fill="#1e40af" font-size="20" font-weight="bold">15</text>
  <!-- overlap -->
  <text x="140" y="90"  text-anchor="middle" fill="#374151" font-size="11" font-weight="bold">Both</text>
  <text x="140" y="108" text-anchor="middle" fill="#374151" font-size="20" font-weight="bold">8</text>
  <!-- formula -->
  <rect x="30" y="170" width="220" height="22" rx="6" fill="white" stroke="#fecdd3" stroke-width="1.5"/>
  <text x="140" y="185" text-anchor="middle" fill="#be123c" font-size="12" font-weight="bold">18 + 15 − 8 = 25 kids</text>
</svg>`,
      why: "When you add |A| and |B|, anyone in both sets gets counted once in |A| and once again in |B| — that's double-counting. Subtracting |A∩B| removes the extra count for those shared elements, so each person is counted exactly once.",
    },
    "Complementary": {
      idea: "Instead of counting what you want (which is hard), count what you DON'T want and subtract from the total.",
      pictureIt: "Counting passwords with at least one number: it's easier to count passwords with NO numbers and subtract from all passwords.",
      howToUse: "P(event happens) = 1 − P(event does NOT happen). Or: Count total − Count of bad outcomes.",
      tryOne: "Flip a coin 3 times. P(at least one head) = 1 − P(all tails) = 1 − 1/8 = 7/8.",
      steps: [
        { title: "The trigger phrase: 'at least one'", content: "Whenever you see 'at least one', consider complementary counting. 'At least one' means 1, 2, 3, or more — many cases to count directly. But the complement is just ZERO, which is one case.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0f4ff" rx="12"/>
  <!-- all outcomes box -->
  <rect x="14" y="14" width="252" height="100" rx="10" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
  <text x="140" y="32" text-anchor="middle" fill="#4f46e5" font-size="11" font-weight="bold">ALL outcomes = 8</text>
  <!-- 7 good outcomes (coins) -->
  <text x="42"  y="58" text-anchor="middle" font-size="12">HHH</text>
  <text x="100" y="58" text-anchor="middle" font-size="12">HHT</text>
  <text x="158" y="58" text-anchor="middle" font-size="12">HTH</text>
  <text x="216" y="58" text-anchor="middle" font-size="12">THH</text>
  <text x="60"  y="88" text-anchor="middle" font-size="12">HTT</text>
  <text x="120" y="88" text-anchor="middle" font-size="12">THT</text>
  <text x="180" y="88" text-anchor="middle" font-size="12">TTH</text>
  <!-- TTT = complement, highlighted bad -->
  <rect x="218" y="78" width="44" height="22" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <text x="240" y="93" text-anchor="middle" fill="#9f1239" font-size="12" font-weight="bold">TTT ✗</text>
  <!-- formula below -->
  <rect x="24" y="122" width="232" height="30" rx="8" fill="white" stroke="#c7d2fe" stroke-width="1.5"/>
  <text x="140" y="136" text-anchor="middle" fill="#4f46e5" font-size="11" font-weight="bold">P(≥1 head) = 1 − P(TTT) = 1 − 1/8</text>
  <text x="140" y="148" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 7/8</text>
</svg>` },
        { title: "The strategy", content: "P(at least one) = 1 − P(none). Or for counting: # with at least one = total − # with none. Pick whichever form suits the problem." },
        { title: "Coin example step by step", content: "Flip 3 coins. P(at least one head): hard to count directly (HHH, HHT, HTH, HTT, THH, THT, TTH = 7 ways). Complement: P(all tails) = 1/8. So P(at least one head) = 1 − 1/8 = 7/8." },
        { title: "Counting version", content: "How many 3-digit numbers contain at least one 7? Total 3-digit numbers: 900. Numbers with NO 7: 8×9×9 = 648 (first digit: 1-9 except 7 = 8 choices; other digits: 0-9 except 7 = 9 choices). Answer: 900−648 = 252." },
        { title: "Now try it yourself", content: "Roll two dice. P(at least one 6) = 1 − P(no 6 on either) = 1 − (5/6)×(5/6) = 1 − 25/36 = 11/36 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f4ff" rx="12"/>
  <!-- all outcomes box -->
  <rect x="20" y="20" width="240" height="130" rx="10" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
  <text x="140" y="14" text-anchor="middle" fill="#4f46e5" font-size="11" font-weight="bold">ALL outcomes = 8</text>
  <!-- 8 coin flip combos -->
  <text x="50"  y="55"  text-anchor="middle" font-size="14">HHH</text>
  <text x="120" y="55"  text-anchor="middle" font-size="14">HHT</text>
  <text x="190" y="55"  text-anchor="middle" font-size="14">HTH</text>
  <text x="50"  y="80"  text-anchor="middle" font-size="14">HTT</text>
  <text x="120" y="80"  text-anchor="middle" font-size="14">THH</text>
  <text x="190" y="80"  text-anchor="middle" font-size="14">THT</text>
  <text x="80"  y="105" text-anchor="middle" font-size="14">TTH</text>
  <!-- TTT = bad, highlighted -->
  <rect x="138" y="90" width="56" height="24" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <text x="166" y="107" text-anchor="middle" fill="#9f1239" font-size="14" font-weight="bold">TTT ✗</text>
  <!-- formula -->
  <rect x="30" y="158" width="220" height="34" rx="8" fill="white" stroke="#c7d2fe" stroke-width="1.5"/>
  <text x="140" y="172" text-anchor="middle" fill="#4f46e5" font-size="12" font-weight="bold">P(≥1 head) = 1 − 1/8</text>
  <text x="140" y="186" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 7/8</text>
</svg>`,
      why: "Every outcome either has the event or doesn't — there's no third option. So the two groups together cover the whole probability of 1, meaning P(event) + P(no event) = 1. Rearranging gives P(event) = 1 − P(no event), which is often far simpler to calculate.",
    },
    "Polygon diagonals": {
      idea: "Connect any 2 vertices to make a line. Subtract the n sides (which are edges, not diagonals) from the total number of connections.",
      pictureIt: "A hexagon has 6 vertices. Any 2 can be connected: C(6,2) = 15 lines total. Minus 6 sides = 9 diagonals.",
      howToUse: "C(n,2) − n = n(n−1)/2 − n = n(n−3)/2.",
      tryOne: "Pentagon (5 sides): C(5,2) − 5 = 10 − 5 = 5 diagonals.",
      steps: [
        { title: "What is a diagonal?", content: "A diagonal of a polygon connects two non-adjacent vertices. Sides connect adjacent vertices and don't count. A square has 2 diagonals; a pentagon has 5." },
        { title: "Count all vertex connections first", content: "Any 2 of the n vertices can be connected. That's C(n,2) = n(n−1)/2 line segments. For a hexagon: C(6,2) = 15 total connections." },
        { title: "Subtract the sides", content: "The n sides of the polygon are included in those connections, but they're sides not diagonals. Subtract n: diagonals = C(n,2) − n = 15 − 6 = 9 for a hexagon." },
        { title: "Simplify to the clean formula", content: "n(n−1)/2 − n = n(n−1)/2 − 2n/2 = n(n−1−2)/2 = n(n−3)/2. For hexagon: 6×3/2 = 9 ✓" },
        { title: "Now try it yourself", content: "How many diagonals does an octagon (8 sides) have? 8×(8−3)/2 = 8×5/2 = 20 diagonals ✓. Check: C(8,2)−8 = 28−8 = 20 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- hexagon vertices -->
  <polygon points="140,18 218,58 218,138 140,178 62,138 62,58" fill="#f3e8ff" stroke="#9333ea" stroke-width="2.5"/>
  <!-- diagonals (dashed purple) -->
  <line x1="140" y1="18"  x2="218" y2="138" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="140" y1="18"  x2="140" y2="178" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="140" y1="18"  x2="62"  y2="138" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="218" y1="58"  x2="62"  y2="138" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="218" y1="58"  x2="62"  y2="58"  stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="218" y1="58"  x2="140" y2="178" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="218" y1="138" x2="62"  y2="58"  stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="218" y1="138" x2="62"  y2="138" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="140" y1="178" x2="62"  y2="58"  stroke="#9333ea" stroke-width="1.5" stroke-dasharray="4,3"/>
  <!-- vertex dots -->
  <circle cx="140" cy="18"  r="4" fill="#7e22ce"/>
  <circle cx="218" cy="58"  r="4" fill="#7e22ce"/>
  <circle cx="218" cy="138" r="4" fill="#7e22ce"/>
  <circle cx="140" cy="178" r="4" fill="#7e22ce"/>
  <circle cx="62"  cy="138" r="4" fill="#7e22ce"/>
  <circle cx="62"  cy="58"  r="4" fill="#7e22ce"/>
  <!-- formula -->
  <rect x="156" y="82" width="116" height="36" rx="8" fill="white" stroke="#e9d5ff" stroke-width="1.5"/>
  <text x="214" y="97"  text-anchor="middle" fill="#7e22ce" font-size="12" font-weight="bold">C(6,2) − 6</text>
  <text x="214" y="112" text-anchor="middle" fill="#9333ea" font-size="13" font-weight="bold">= 9 diagonals</text>
</svg>`,
      why: "Any two vertices can be connected, giving C(n,2) line segments in total. But n of those segments are the actual sides of the polygon, not diagonals. Subtracting them removes the sides and leaves only the interior crossings — the diagonals.",
    },
    "Arrangements with repeats": {
      idea: "When some items are identical, divide out the arrangements that look the same to avoid counting duplicates.",
      pictureIt: "Arranging BANANA: 6 letters but A appears 3 times and N appears 2 times. Many arrangements are identical, so divide by 3! × 2!.",
      howToUse: "Total arrangements = n! / (r₁! × r₂! × …) where r₁, r₂ are the counts of each repeated item.",
      tryOne: "Arrange MISSISSIPPI (11 letters: 4 S's, 4 I's, 2 P's): 11!/(4!×4!×2!) = 34,650.",
      steps: [
        { title: "The over-counting problem", content: "If all letters in BANANA were different (say B,A₁,N₁,A₂,N₂,A₃), we'd have 6! = 720 arrangements. But swapping A₁ and A₂ gives the same word. We've over-counted!" },
        { title: "How much over-counting?", content: "The 3 identical A's can be arranged among themselves in 3! = 6 ways — all looking the same. The 2 identical N's can be swapped in 2! = 2 ways. So we counted each arrangement 6×2 = 12 times." },
        { title: "Fix by dividing", content: "BANANA arrangements = 6! / (3! × 2!) = 720 / (6×2) = 720/12 = 60. The B only appears once so 1! = 1, which doesn't change anything." },
        { title: "General formula", content: "For n total items with r₁ of one type, r₂ of another…: arrangements = n! / (r₁! × r₂! × …). Include every repeated letter, divide by its count factorial." },
        { title: "Now try it yourself", content: "How many ways can you arrange the letters of AARDVARK? Letters: A×3, R×2, D×1, V×1, K×1. Total 8 letters. Arrangements = 8!/(3!×2!) = 40320/(6×2) = 3360 ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff7ed" rx="12"/>
  <!-- BANANA letters -->
  <text x="140" y="34" text-anchor="middle" fill="#c2410c" font-size="22" font-weight="bold" letter-spacing="8">BANANA</text>
  <!-- color-coded letter groups -->
  <rect x="20"  y="48" width="46" height="26" rx="6" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
  <text x="43"  y="65" text-anchor="middle" fill="#92400e" font-size="13" font-weight="bold">B ×1</text>
  <rect x="76"  y="48" width="76" height="26" rx="6" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
  <text x="114" y="65" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="bold">A ×3</text>
  <rect x="162" y="48" width="76" height="26" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <text x="200" y="65" text-anchor="middle" fill="#166534" font-size="13" font-weight="bold">N ×2</text>
  <!-- formula -->
  <rect x="30" y="88" width="220" height="50" rx="10" fill="white" stroke="#fed7aa" stroke-width="1.5"/>
  <text x="140" y="108" text-anchor="middle" fill="#9a3412" font-size="13" font-weight="bold">6! ÷ (3! × 2! × 1!)</text>
  <text x="140" y="128" text-anchor="middle" fill="#ea580c" font-size="13" font-weight="bold">= 720 ÷ 12 = 60 ways</text>
  <!-- example swap -->
  <text x="140" y="162" text-anchor="middle" fill="#6b7280" font-size="11">BAANANA = BAANANA (same!)</text>
  <text x="140" y="178" text-anchor="middle" fill="#6b7280" font-size="11">swapping identical A's doesn't count</text>
</svg>`,
      why: "If all items were different, n! would be correct. But swapping identical items produces arrangements that look the same — they are phantom duplicates. Dividing by r! for each group of identical items cancels out exactly those phantom copies.",
    },
  },
  strategies: {
    "Try small cases": {
      idea: "When n is big and scary, try n=1, 2, 3 first. Spot the pattern, then use it for the big number.",
      pictureIt: "Problem: how many regions do n lines create? Try 0 lines=1, 1 line=2, 2 lines=4, 3 lines=7. Pattern: add n each time.",
      howToUse: "Replace the big number with 1, 2, 3. Write results in a table. Find the pattern. Generalise.",
      tryOne: "How many handshakes in a group of 50? Try 2 people=1, 3=3, 4=6. Pattern: n(n−1)/2. So 50×49/2 = 1225.",
      steps: [
        { title: "Why small cases help", content: "When the problem says n=100 or n=1000, it's too big to try directly. But n=1, 2, 3 are easy — you can solve those by hand in seconds. The small cases reveal the hidden pattern." },
        { title: "Build a table", content: "Write out your results: n=1 → ?, n=2 → ?, n=3 → ?, n=4 → ?. Having results in a table makes patterns much easier to spot." },
        { title: "Look for the pattern", content: "Look at differences: are they constant (arithmetic)? Are they doubling (geometric)? Do they equal n, or n², or something else? Write the differences between consecutive results." },
        { title: "Generalise and verify", content: "Once you spot the pattern, write it as a formula in n. Then check: does it work for n=5? If yes, apply it to the big n." },
        { title: "Now try it yourself", content: "How many squares (of any size) are in an n×n grid? n=1: 1. n=2: 5 (4 small + 1 big). n=3: 14 (9+4+1). See it? It's 1²+2²+…+n² = n(n+1)(2n+1)/6. For n=10: 385." },
      ],
      why: "Mathematical patterns don't just appear at large values — they're already present at n=1, 2, 3. The small cases are the same problem with training wheels on, so the pattern you find there is the exact same structure that scales to any n.",
    },
    "Work backwards": {
      idea: "Start at the end result and undo each operation in reverse order until you reach the unknown start.",
      pictureIt: "Maya ends with $12 after spending half her money then earning $3. Undo: $12 − $3 = $9, then $9 × 2 = $18 start.",
      howToUse: "Circle the final answer. Ask: what happened just before this? Undo that step. Repeat until you reach the start.",
      tryOne: "A number is doubled, then 7 is added, giving 23. Work back: 23−7=16, 16÷2=8. The number was 8.",
      steps: [
        { title: "When to use this strategy", content: "Use 'work backwards' when you know the final result but not the starting value. The sequence of operations is given, and you need to find where it started." },
        { title: "List the operations in order", content: "Identify each step that was done. For example: 'start → ×2 → +7 → answer is 23'. Write them as a forward chain so you can reverse them." },
        { title: "Reverse each operation", content: "Go through the chain in reverse. Undo +7 with −7. Undo ×2 with ÷2. Undo −3 with +3. Addition undoes subtraction; multiplication undoes division." },
        { title: "Apply step by step", content: "Problem: a number is tripled, then 4 is subtracted, giving 17. Work back: 17+4 = 21, then 21÷3 = 7. The number was 7. Check: 7×3−4 = 17 ✓" },
        { title: "Now try it yourself", content: "Maya had some money. She spent half, then earned $8, then spent $5, ending with $11. Work back: 11+5=16, 16−8=8, 8×2=16. Maya started with $16. Check: 16÷2+8−5=11 ✓" },
      ],
      why: "Every mathematical operation has an inverse that undoes it exactly. Working backwards exploits this: since the chain of operations is reversible, you can recover the starting value by applying inverses in reverse order — like rewinding a video.",
    },
    "Complementary": {
      idea: "Total − (what you don't want) = what you do want. Use this when directly counting is complicated.",
      pictureIt: "Counting committees with at least one girl is hard. Count all committees (easier), subtract all-boy committees.",
      howToUse: "Find the total number of outcomes. Subtract the outcomes where the event does NOT happen.",
      tryOne: "5 coin flips: P(at least 2 heads) = 1 − P(0 heads) − P(1 head) = 1 − 1/32 − 5/32 = 26/32 = 13/16.",
      steps: [
        { title: "The idea: count what's easier", content: "Sometimes it's hard to count the cases you WANT, but the cases you DON'T WANT are much simpler. Subtract those from the total to get your answer." },
        { title: "Spot the trigger words", content: "Words like 'at least one', 'at least two', 'not all the same' often signal that complementary counting will be easier than direct counting." },
        { title: "Set up the equation", content: "Answer = Total − (count of what you don't want). Make sure your total really is ALL possible outcomes including the ones you want and don't want." },
        { title: "Example: committees with at least one girl", content: "Pick 3 from 5 boys + 4 girls. Total committees: C(9,3) = 84. All-boy committees: C(5,3) = 10. Committees with at least one girl: 84−10 = 74." },
        { title: "Now try it yourself", content: "From a deck of 52 cards, draw 2 cards. P(at least one red) = 1 − P(both black) = 1 − C(26,2)/C(52,2) = 1 − 325/1326 = 1001/1326 ≈ 75.5% ✓" },
      ],
      why: "The universe of all outcomes splits perfectly into two groups: those where the event happens and those where it doesn't. Since together they account for everything, their counts or probabilities must add to the total — so knowing one immediately gives you the other.",
    },
    "Invariant": {
      idea: "Find a quantity that stays the same no matter what moves are made. Use it to prove something is impossible or always true.",
      pictureIt: "Colour a chessboard black and white. Each move changes the colour of the square you're on. So after an odd number of moves you're always on the opposite colour.",
      howToUse: "Ask 'what stays constant after every operation?' Common invariants: parity (odd/even), total sum, colour pattern.",
      tryOne: "Can you tile a 8×8 board with 2 opposite corners removed using dominoes? No — both removed corners are the same colour. Each domino covers one of each colour. Invariant breaks!",
      steps: [
        { title: "What is an invariant?", content: "An invariant is a quantity or property that NEVER changes, no matter how many operations you perform. Proving something never changes can unlock powerful arguments." },
        { title: "Common invariants to look for", content: "Parity (odd/even totals), colour patterns, total sum, total count, remainders when dividing by some number. Ask: 'what does one operation change? Does it always change the same way?'" },
        { title: "Example: parity of a sum", content: "Start with numbers 1,2,3,…,9. You can replace any two numbers with their difference. Does the parity of the total change? Sum = 45 (odd). Replacing a and b with |a−b|: new sum = old sum − 2×min(a,b). Subtracting 2×something preserves parity. So the sum stays odd — you can never reach 0!" },
        { title: "The chessboard tiling argument", content: "Remove 2 opposite corners from an 8×8 board (both are the same colour, say white). 32 black squares remain, 30 white squares. Each domino covers 1 black + 1 white. So we need equal counts. But 32 ≠ 30. Invariant (balance of colours) is broken — impossible!" },
        { title: "Now try it yourself", content: "In a list of 10 numbers, each operation adds 1 to two different numbers. Start: all zeros (even sum). Can you reach a state where exactly one number is odd? Each operation changes the sum by 2 — always even. One odd number gives an odd sum. Impossible! ✓" },
      ],
      why: "If every allowed operation preserves a quantity, then that quantity is the same at the start and the end — no matter how many steps you take. This creates a hard constraint: any target that has a different value of the invariant is unreachable, no matter how clever you are.",
    },
    "Symmetry": {
      idea: "If a problem has symmetry, you can pair up cases that give the same result and simplify the calculation massively.",
      pictureIt: "Sum 1+2+3+…+100: pair (1,100), (2,99)… each pair sums to 101. 50 pairs × 101 = 5050.",
      howToUse: "Look for pairs, reflections, or rotations that produce equal results. Count one representative and multiply.",
      tryOne: "How many ways can you roll two dice and get the same number? 6 ways (1,1),(2,2)…(6,6). Symmetric — no need to count both orders.",
      steps: [
        { title: "What symmetry means in maths", content: "A problem has symmetry when swapping or reflecting something produces the same result. Instead of counting everything, find ONE representative case and multiply by how many symmetric copies there are." },
        { title: "Pairing symmetry (Gauss style)", content: "For 1+2+…+100: pair the smallest and largest. Each pair (1,100), (2,99), (3,98)… sums to 101. There are 50 pairs, so total = 50×101 = 5050. The symmetry halved the work." },
        { title: "Geometric symmetry", content: "A regular hexagon has 6-fold rotational symmetry. If you're counting something that looks the same under rotation, count just one 'sector' and multiply by 6." },
        { title: "Symmetry in probability", content: "What is P(first die > second die)? By symmetry, P(first > second) = P(first < second). These two cases plus P(equal) = 5/36 cover all outcomes. So P(first > second) = (1−5/36)/2 = 31/72 ≈ 43%." },
        { title: "Now try it yourself", content: "Sum of all 2-digit numbers where digits are different: each pair (ab, ba) sums to 11×(a+b). Count all pairs (a,b) with a≠b: 9×9=72 numbers, 36 pairs. Sum = 11×(sum of all a+b pairs) = much simpler than adding all 72 numbers directly!" },
      ],
      why: "When a problem is symmetric, paired cases contribute equal amounts, so you only need to understand one representative from each pair. The symmetry tells you the rest are identical — multiplying that one case by the number of symmetric copies gives the full answer.",
    },
  },
  geometry: {
    "Pythagorean Triples": {
      idea: "These are special sets of 3 side lengths that already fit a right triangle perfectly.",
      pictureIt: "Picture a right triangle with a square corner. If two sides are 3 and 4, the long side is 5. The same pattern also works for 5,12,13 and the other triples.",
      howToUse: "Use a triple when you see a right triangle and the side lengths match one of the sets or a scaled version of it. That lets you answer fast without doing a full square-root calculation.",
      tryOne: "If a right triangle has legs 9 and 12, think 3,4,5 scaled by 3. So the hypotenuse is 15.",
      steps: [
        { title: "What is the Pythagorean theorem?", content: "In a right triangle, a²+b² = c² where c is the hypotenuse (longest side, opposite the right angle). For a 3,4,5 triangle: 9+16=25 ✓. This always works for any right triangle.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0f4ff" rx="12"/>
  <!-- right triangle -->
  <polygon points="40,130 160,130 160,30" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
  <!-- right angle box -->
  <rect x="145" y="115" width="15" height="15" fill="none" stroke="#4f46e5" stroke-width="2"/>
  <!-- side labels -->
  <text x="98"  y="148" text-anchor="middle" fill="#4f46e5" font-size="15" font-weight="bold">a = 4</text>
  <text x="170" y="85"  text-anchor="start"  fill="#4f46e5" font-size="15" font-weight="bold">b = 3</text>
  <text x="80"  y="74"  text-anchor="middle" fill="#7c3aed" font-size="15" font-weight="bold">c = 5</text>
  <!-- squares on each side (small indicators) -->
  <rect x="40"  y="130" width="30" height="30" rx="2" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5" opacity="0.7"/>
  <text x="55"  y="150" text-anchor="middle" fill="#6d28d9" font-size="10">a²=16</text>
  <rect x="160" y="30"  width="24" height="24" rx="2" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5" opacity="0.7"/>
  <text x="172" y="45"  text-anchor="middle" fill="#6d28d9" font-size="9">b²=9</text>
  <!-- formula -->
  <rect x="170" y="105" width="100" height="36" rx="8" fill="white" stroke="#c7d2fe" stroke-width="1.5"/>
  <text x="220" y="120" text-anchor="middle" fill="#4f46e5" font-size="12" font-weight="bold">a² + b² = c²</text>
  <text x="220" y="135" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">16+9 = 25 ✓</text>
</svg>` },
        { title: "The four triples to memorise", content: "3-4-5: the classic. 5-12-13: a bit bigger. 8-15-17: trickier. 7-24-25: the unusual one. These are the four Pythagorean triples that appear most in competition problems." },
        { title: "Scaling works too!", content: "Any multiple of a triple is also a right triangle. 3,4,5 scaled by 2 = 6,8,10. Scaled by 3 = 9,12,15. Scaled by 5 = 15,20,25. So if you see two legs like 10 and 24, check: 10=5×2, 24=12×2 → triple 5,12,13 scaled by 2 → hypotenuse = 26.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fdf4ff" rx="12"/>
  <!-- small 3-4-5 triangle -->
  <polygon points="20,140 56,140 56,104" fill="#e9d5ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="37"  y="152" text-anchor="middle" fill="#7c3aed" font-size="10">4</text>
  <text x="62"  y="124" text-anchor="start"  fill="#7c3aed" font-size="10">3</text>
  <text x="28"  y="117" text-anchor="middle" fill="#7c3aed" font-size="10">5</text>
  <text x="38"  y="90" text-anchor="middle" fill="#9333ea" font-size="10">×1</text>
  <!-- medium 6-8-10 triangle -->
  <polygon points="80,140 152,140 152,68" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="115"  y="154" text-anchor="middle" fill="#7c3aed" font-size="12">8</text>
  <text x="159"  y="108" text-anchor="start"  fill="#7c3aed" font-size="12">6</text>
  <text x="104"  y="93" text-anchor="middle" fill="#7c3aed" font-size="12">10</text>
  <text x="120"  y="55" text-anchor="middle" fill="#9333ea" font-size="11">×2</text>
  <!-- large 9-12-15 triangle -->
  <polygon points="165,140 273,140 273,32" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
  <text x="218"  y="154" text-anchor="middle" fill="#6d28d9" font-size="12">12</text>
  <text x="278"  y="92"  text-anchor="start"  fill="#6d28d9" font-size="10">9</text>
  <text x="205"  y="74"  text-anchor="middle" fill="#6d28d9" font-size="12">15</text>
  <text x="228"  y="22" text-anchor="middle" fill="#9333ea" font-size="11">×3</text>
</svg>` },
        { title: "Spot the pattern to save time", content: "When you see a right triangle in a problem, check if the sides are a multiple of one of the four triples BEFORE you start computing. This can save huge amounts of time in a competition." },
        { title: "Now try it yourself", content: "A right triangle has legs 20 and 48. What is the hypotenuse? Check: 20=4×5, 48=4×12. That's 5,12,13 scaled by 4 → hypotenuse = 4×13 = 52 ✓. Verify: 400+2304=2704=52² ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f4ff" rx="12"/>
  <!-- right triangle 3-4-5 -->
  <polygon points="40,160 160,160 160,40" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2.5"/>
  <!-- right angle box -->
  <rect x="145" y="145" width="15" height="15" fill="none" stroke="#4f46e5" stroke-width="2"/>
  <!-- side labels -->
  <text x="95" y="178" text-anchor="middle" fill="#4f46e5" font-size="16" font-weight="bold">4</text>
  <text x="168" y="105" text-anchor="start" fill="#4f46e5" font-size="16" font-weight="bold">3</text>
  <text x="85" y="90" text-anchor="middle" fill="#7c3aed" font-size="16" font-weight="bold">5</text>
  <!-- hypotenuse label -->
  <text x="85" y="108" text-anchor="middle" fill="#7c3aed" font-size="11">hypotenuse</text>
  <!-- common triples list -->
  <rect x="185" y="30" width="82" height="130" rx="8" fill="white" stroke="#e0e7ff" stroke-width="1.5"/>
  <text x="226" y="50" text-anchor="middle" fill="#6366f1" font-size="11" font-weight="bold">Common</text>
  <text x="226" y="64" text-anchor="middle" fill="#6366f1" font-size="11" font-weight="bold">Triples</text>
  <text x="226" y="84"  text-anchor="middle" fill="#374151" font-size="12">3, 4, 5</text>
  <text x="226" y="102" text-anchor="middle" fill="#374151" font-size="12">5, 12, 13</text>
  <text x="226" y="120" text-anchor="middle" fill="#374151" font-size="12">8, 15, 17</text>
  <text x="226" y="138" text-anchor="middle" fill="#374151" font-size="12">7, 24, 25</text>
  <text x="226" y="156" text-anchor="middle" fill="#9ca3af" font-size="10">× any number!</text>
</svg>`,
      why: "These are whole-number solutions to a²+b²=c². They exist because certain squares sum perfectly to another square — a fact rooted in number theory. Scaling a triple by k works because (ka)²+(kb)²=k²(a²+b²)=k²c²=(kc)², so the relationship holds at any scale.",
    },
    "Interior angles sum": {
      idea: "This tells you the total of all inside angles in a polygon.",
      pictureIt: "Split the polygon into triangles. Each triangle adds 180 degrees.",
      howToUse: "Count the sides, subtract 2, and multiply by 180.",
      tryOne: "A pentagon has 5 sides, so (5-2) x 180 = 540 degrees.",
      steps: [
        { title: "Start with the triangle", content: "Every triangle has angles that sum to exactly 180°. This is the foundation for all polygon angle rules. Test it: any triangle you draw, measure the angles — they always add to 180°." },
        { title: "Divide any polygon into triangles", content: "Pick one vertex of a polygon and draw lines to all non-adjacent vertices. A pentagon (5 sides) splits into 3 triangles. A hexagon into 4 triangles. An n-gon into (n−2) triangles.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0fdf4" rx="12"/>
  <!-- pentagon -->
  <polygon points="100,14 178,68 152,148 48,148 22,68" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
  <!-- diagonals from top vertex -->
  <line x1="100" y1="14" x2="152" y2="148" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="100" y1="14" x2="48"  y2="148" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5,4"/>
  <!-- triangle number labels -->
  <text x="100" y="75"  text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">①</text>
  <text x="70"  y="120" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">②</text>
  <text x="134" y="120" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">③</text>
  <!-- formula -->
  <rect x="185" y="40" width="86" height="52" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="228" y="58"  text-anchor="middle" fill="#166534" font-size="12" font-weight="bold">3 triangles</text>
  <text x="228" y="74"  text-anchor="middle" fill="#166534" font-size="11">= (5−2)</text>
  <text x="228" y="88"  text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">× 180° = 540°</text>
</svg>` },
        { title: "Each triangle adds 180°", content: "Total interior angles = number of triangles × 180° = (n−2) × 180°. For a pentagon: (5−2)×180 = 3×180 = 540°." },
        { title: "Each angle in a REGULAR polygon", content: "If the polygon is regular (all sides and angles equal), each interior angle = (n−2)×180° / n. For a regular hexagon: 4×180/6 = 120°." },
        { title: "Now try it yourself", content: "What is the sum of interior angles in an octagon (8 sides)? (8−2)×180 = 6×180 = 1080°. Each angle of a regular octagon = 1080/8 = 135° ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- pentagon -->
  <polygon points="140,18 240,88 200,175 80,175 40,88" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
  <!-- diagonals splitting into triangles -->
  <line x1="140" y1="18" x2="200" y2="175" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="140" y1="18" x2="80" y2="175" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,4"/>
  <!-- triangle labels -->
  <text x="140" y="80"  text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">180°</text>
  <text x="100" y="148" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">180°</text>
  <text x="180" y="148" text-anchor="middle" fill="#15803d" font-size="13" font-weight="bold">180°</text>
  <!-- formula -->
  <rect x="8" y="155" width="160" height="36" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="88" y="170" text-anchor="middle" fill="#166534" font-size="12" font-weight="bold">(5 − 2) × 180°</text>
  <text x="88" y="184" text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 540°</text>
  <!-- n label -->
  <text x="250" y="18" text-anchor="middle" fill="#6b7280" font-size="11">n=5 sides</text>
</svg>`,
      why: "Any polygon can be sliced from one vertex into (n−2) triangles using non-crossing diagonals. Each triangle has 180° of angle inside it, so the total interior angle is exactly (n−2) × 180°. The −2 comes from the vertex you started at contributing to every triangle.",
    },
    "Exterior angles sum": {
      idea: "The outside turning angles of any convex polygon always add to 360 degrees.",
      pictureIt: "Imagine walking around the outside of the shape. One full turn is 360 degrees.",
      howToUse: "Use this when the problem gives regular polygon exterior angles or asks for number of sides.",
      tryOne: "If each exterior angle is 40 degrees, then the number of sides is 360 / 40 = 9.",
      steps: [
        { title: "What is an exterior angle?", content: "An exterior angle is formed outside the polygon by extending one side. It's the supplement of the interior angle: exterior = 180° − interior. For a regular hexagon with interior 120°, exterior = 60°." },
        { title: "The walking analogy", content: "Imagine walking along the edges of any convex polygon. At each corner you turn. When you finish the loop, you've turned a total of exactly 360° — one full revolution. That's why exterior angles always sum to 360°." },
        { title: "This is true for ANY convex polygon", content: "Doesn't matter if it's a triangle (exterior angles: 120°+120°+120°=360°), a square (90°×4=360°), or a 100-gon. They all sum to 360°." },
        { title: "Find number of sides from exterior angle", content: "If each exterior angle of a regular polygon is 40°, then the number of sides = 360° ÷ 40° = 9. Each side turns the same amount in a regular polygon." },
        { title: "Now try it yourself", content: "A regular polygon has interior angles of 150°. Each exterior angle = 180°−150° = 30°. Number of sides = 360°/30° = 12. It's a regular 12-gon (dodecagon) ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fdf4ff" rx="12"/>
  <!-- hexagon -->
  <polygon points="140,20 210,60 210,140 140,180 70,140 70,60" fill="#f3e8ff" stroke="#9333ea" stroke-width="2.5"/>
  <!-- exterior angle arcs at each vertex (simplified arrows) -->
  <text x="140" y="12"  text-anchor="middle" fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <text x="220" y="58"  text-anchor="start"  fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <text x="220" y="145" text-anchor="start"  fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <text x="140" y="196" text-anchor="middle" fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <text x="28"  y="145" text-anchor="start"  fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <text x="28"  y="58"  text-anchor="start"  fill="#7e22ce" font-size="11" font-weight="bold">60°</text>
  <!-- total -->
  <rect x="82" y="78" width="116" height="44" rx="10" fill="white" stroke="#e9d5ff" stroke-width="2"/>
  <text x="140" y="97"  text-anchor="middle" fill="#7e22ce" font-size="12" font-weight="bold">6 × 60° = 360°</text>
  <text x="140" y="114" text-anchor="middle" fill="#9333ea" font-size="11">always 360°!</text>
</svg>`,
      why: "When you walk all the way around any closed convex shape and return to your starting direction, you have turned through exactly one full revolution — 360°. Each exterior angle is your turn at one corner, and all those turns together must add up to a complete circle.",
    },
    "Trapezoid area": {
      idea: "Find the average of the two parallel sides, then multiply by the height.",
      pictureIt: "A trapezoid acts like a stretched rectangle whose width is the average of the two bases.",
      howToUse: "Add the two bases, divide by 2, then multiply by height.",
      tryOne: "Bases 8 and 12 with height 5 gives ((8+12)/2) x 5 = 50.",
      steps: [
        { title: "What is a trapezoid?", content: "A trapezoid has exactly ONE pair of parallel sides, called the bases (b₁ and b₂). The height h is the perpendicular distance between the two bases — NOT the slant side length.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fff7ed" rx="12"/>
  <!-- trapezoid shape -->
  <polygon points="60,40 210,40 255,130 15,130" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
  <!-- b1 label (top) -->
  <text x="135" y="32" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₁ = 8</text>
  <!-- b2 label (bottom) -->
  <text x="135" y="152" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₂ = 12</text>
  <!-- height arrow (vertical dashed) -->
  <line x1="240" y1="40" x2="240" y2="130" stroke="#9a3412" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="235" y1="40"  x2="245" y2="40"  stroke="#9a3412" stroke-width="2"/>
  <line x1="235" y1="130" x2="245" y2="130" stroke="#9a3412" stroke-width="2"/>
  <text x="255" y="91" text-anchor="start" fill="#9a3412" font-size="13" font-weight="bold">h=5</text>
  <!-- parallel indicator ticks -->
  <line x1="120" y1="36" x2="120" y2="44" stroke="#c2410c" stroke-width="2"/>
  <line x1="150" y1="36" x2="150" y2="44" stroke="#c2410c" stroke-width="2"/>
  <line x1="108" y1="126" x2="108" y2="134" stroke="#c2410c" stroke-width="2"/>
  <line x1="138" y1="126" x2="138" y2="134" stroke="#c2410c" stroke-width="2"/>
</svg>` },
        { title: "Why average the bases?", content: "If both bases were equal, it'd be a rectangle with area = base × height. For a trapezoid, the 'effective' width is the average of the two bases. Think of it as the width of the equivalent rectangle." },
        { title: "The formula", content: "Area = (b₁ + b₂)/2 × h. Or equivalently: ½(b₁+b₂)×h. Add both bases, divide by 2 to get the average, then multiply by height." },
        { title: "Apply to an example", content: "Trapezoid with bases 6 and 10, height 4. Area = (6+10)/2 × 4 = 8 × 4 = 32. Check: it's between a rectangle of width 6 (area 24) and width 10 (area 40), so 32 makes sense.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#fff7ed" rx="12"/>
  <!-- trapezoid bases 6 and 10, height 4 (scaled up) -->
  <polygon points="65,30 195,30 235,130 25,130" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
  <text x="130" y="22" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₁ = 6</text>
  <text x="130" y="152" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₂ = 10</text>
  <!-- height -->
  <line x1="248" y1="30" x2="248" y2="130" stroke="#9a3412" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="243" y1="30"  x2="253" y2="30"  stroke="#9a3412" stroke-width="2"/>
  <line x1="243" y1="130" x2="253" y2="130" stroke="#9a3412" stroke-width="2"/>
  <text x="263" y="84" text-anchor="start" fill="#9a3412" font-size="12" font-weight="bold">h=4</text>
  <!-- formula box -->
  <rect x="52" y="52" width="156" height="44" rx="8" fill="white" stroke="#fed7aa" stroke-width="1.5"/>
  <text x="130" y="70"  text-anchor="middle" fill="#9a3412" font-size="12" font-weight="bold">(6+10)/2 × 4 = 8×4</text>
  <text x="130" y="88"  text-anchor="middle" fill="#ea580c" font-size="15" font-weight="bold">= 32</text>
</svg>` },
        { title: "Now try it yourself", content: "A trapezoid has parallel sides of 5 cm and 11 cm, and a height of 6 cm. Area = (5+11)/2 × 6 = 8 × 6 = 48 cm² ✓. Watch out: use the PERPENDICULAR height, not the slant!" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#fff7ed" rx="12"/>
  <!-- trapezoid -->
  <polygon points="60,50 220,50 260,150 20,150" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5"/>
  <!-- top base label -->
  <text x="140" y="44" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₁ = 8</text>
  <!-- bottom base label -->
  <text x="140" y="174" text-anchor="middle" fill="#c2410c" font-size="14" font-weight="bold">b₂ = 12</text>
  <!-- height arrow -->
  <line x1="270" y1="50" x2="270" y2="150" stroke="#ea580c" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="270" y1="50" x2="270" y2="150" stroke="#ea580c" stroke-width="2"/>
  <text x="276" y="105" text-anchor="start" fill="#ea580c" font-size="13" font-weight="bold">h=5</text>
  <!-- formula -->
  <rect x="55" y="78" width="170" height="44" rx="10" fill="white" stroke="#fed7aa" stroke-width="2"/>
  <text x="140" y="97"  text-anchor="middle" fill="#9a3412" font-size="12" font-weight="bold">((8+12) ÷ 2) × 5</text>
  <text x="140" y="114" text-anchor="middle" fill="#ea580c" font-size="14" font-weight="bold">= 50</text>
</svg>`,
      why: "A trapezoid is like a rectangle whose width varies from b₁ to b₂. The average width (b₁+b₂)/2 is the width of the equivalent rectangle that has the same area — the extra bits on one side exactly fill the missing bits on the other.",
    },
    "Circle area": {
      idea: "Area of a circle depends on the radius squared.",
      pictureIt: "Radius is the distance from the center to the edge. You use that number twice because area covers space in two directions.",
      howToUse: "Take the radius, square it, then multiply by pi.",
      tryOne: "If the radius is 7, area = pi x 7 x 7 = 49pi.",
      steps: [
        { title: "Radius vs diameter", content: "Radius (r) = distance from the center to the edge. Diameter = distance all the way across = 2r. Problems often give you one but the formula needs the other — always check which you have!", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0f9ff" rx="12"/>
  <!-- circle -->
  <circle cx="120" cy="82" r="64" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
  <!-- center dot -->
  <circle cx="120" cy="82" r="4" fill="#0c4a6e"/>
  <!-- radius line -->
  <line x1="120" y1="82" x2="184" y2="82" stroke="#0c4a6e" stroke-width="2.5"/>
  <text x="152" y="74" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="bold">r = 7</text>
  <!-- diameter line (full) -->
  <line x1="56" y1="82" x2="184" y2="82" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5,4" opacity="0.6"/>
  <text x="84" y="100" text-anchor="middle" fill="#0369a1" font-size="11">r = 7</text>
  <!-- diameter brace -->
  <line x1="56" y1="110" x2="184" y2="110" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="56"  y1="106" x2="56"  y2="114" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="184" y1="106" x2="184" y2="114" stroke="#0369a1" stroke-width="1.5"/>
  <text x="120" y="128" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="bold">diameter = 2r = 14</text>
  <!-- formula -->
  <rect x="192" y="40" width="82" height="44" rx="8" fill="white" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="233" y="58"  text-anchor="middle" fill="#0369a1" font-size="13" font-weight="bold">A = πr²</text>
  <text x="233" y="76"  text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 49π</text>
</svg>` },
        { title: "Why r² (and not just r)?", content: "Area measures 2D space — length × width. The circle 'spans' r in every direction, so the area scales with r × r = r². If you double the radius, the area quadruples." },
        { title: "The formula: A = πr²", content: "π ≈ 3.14159… It's the ratio of a circle's circumference to its diameter. For area: A = πr². For a radius of 5: A = 25π ≈ 78.5 square units." },
        { title: "Leave answers in terms of π", content: "Competition problems often want exact answers like 49π rather than 153.94… Unless the problem asks for a decimal, leave π as a symbol. 49π is exact and clean." },
        { title: "Now try it yourself", content: "A circular pizza has diameter 30 cm. Radius = 15 cm. Area = π×15² = 225π cm² ≈ 707 cm². If the diameter were doubled to 60 cm, new area = π×30² = 900π — four times as big ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0f9ff" rx="12"/>
  <!-- circle -->
  <circle cx="130" cy="105" r="75" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
  <!-- center dot -->
  <circle cx="130" cy="105" r="4" fill="#0284c7"/>
  <!-- radius line -->
  <line x1="130" y1="105" x2="205" y2="105" stroke="#0c4a6e" stroke-width="2.5"/>
  <text x="165" y="98" text-anchor="middle" fill="#0c4a6e" font-size="14" font-weight="bold">r = 7</text>
  <!-- diameter line (dashed) -->
  <line x1="55" y1="105" x2="130" y2="105" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="88" y="122" text-anchor="middle" fill="#0369a1" font-size="11">r = 7</text>
  <!-- formula box -->
  <rect x="168" y="30" width="102" height="50" rx="8" fill="white" stroke="#bae6fd" stroke-width="1.5"/>
  <text x="219" y="50"  text-anchor="middle" fill="#0369a1" font-size="13" font-weight="bold">π × r²</text>
  <text x="219" y="68"  text-anchor="middle" fill="#0284c7" font-size="13" font-weight="bold">= 49π</text>
  <!-- pi symbol big -->
  <text x="50" y="175" text-anchor="middle" fill="#0284c7" font-size="40" opacity="0.15" font-weight="bold">π</text>
</svg>`,
      why: "A circle can be sliced into infinitely thin triangles pointing at the centre. When you unroll them into a rectangle, one side is the radius r and the other is half the circumference (πr) — giving an area of r × πr = πr².",
    },
    "Equilateral triangle area": {
      idea: "This formula works because every equilateral triangle can be split into two special right triangles.",
      pictureIt: "Picture a triangle with all sides the same. A line from the top straight down cuts it into two matching halves.",
      howToUse: "Plug the side length into (sqrt(3)/4) x s^2.",
      tryOne: "If the side length is 6, area = (sqrt(3)/4) x 36 = 9sqrt(3).",
      steps: [
        { title: "What makes it equilateral?", content: "An equilateral triangle has all three sides equal (length s) and all three angles equal (60° each). Because of its perfect symmetry, one formula covers all equilateral triangles." },
        { title: "Find the height by splitting it", content: "Draw a vertical line from the top vertex to the base. This creates two right triangles. Each has hypotenuse s and one leg s/2. By Pythagoras: height² = s² − (s/2)² = s² − s²/4 = 3s²/4. So height = s√3/2.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f0fdf4" rx="12"/>
  <!-- equilateral triangle s=6 -->
  <polygon points="140,14 240,154 40,154" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
  <!-- height line -->
  <line x1="140" y1="14" x2="140" y2="154" stroke="#15803d" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- right angle box -->
  <rect x="140" y="140" width="14" height="14" fill="none" stroke="#15803d" stroke-width="1.5"/>
  <!-- side labels -->
  <text x="78"  y="100" text-anchor="middle" fill="#166534" font-size="13" font-weight="bold">s = 6</text>
  <text x="202" y="100" text-anchor="middle" fill="#166534" font-size="13" font-weight="bold">s = 6</text>
  <text x="140" y="148" text-anchor="middle" fill="#166534" font-size="10">s/2=3 | s/2=3</text>
  <!-- height label -->
  <text x="150" y="86" text-anchor="start" fill="#15803d" font-size="12" font-weight="bold">h = s√3/2</text>
  <text x="150" y="100" text-anchor="start" fill="#15803d" font-size="11">= 3√3</text>
  <!-- formula -->
  <rect x="8" y="12" width="118" height="36" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="67" y="28" text-anchor="middle" fill="#15803d" font-size="11" font-weight="bold">Area = ½ × 6 × 3√3</text>
  <text x="67" y="42" text-anchor="middle" fill="#16a34a" font-size="12" font-weight="bold">= 9√3</text>
</svg>` },
        { title: "Use the standard area formula", content: "Area = ½ × base × height = ½ × s × (s√3/2) = s²√3/4. That's where (√3/4)×s² comes from." },
        { title: "Apply to a specific example", content: "Side = 4 cm. Height = 4×√3/2 = 2√3. Area = ½×4×2√3 = 4√3 cm². Or with the formula: (√3/4)×16 = 4√3 cm² ✓" },
        { title: "Now try it yourself", content: "An equilateral triangle has side 10 cm. Area = (√3/4)×100 = 25√3 cm² ≈ 43.3 cm². If side doubles to 20 cm, area = (√3/4)×400 = 100√3 — four times bigger (area scales with s²) ✓" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f0fdf4" rx="12"/>
  <!-- equilateral triangle -->
  <polygon points="140,20 250,180 30,180" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
  <!-- height line -->
  <line x1="140" y1="20" x2="140" y2="180" stroke="#15803d" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- right angle box -->
  <rect x="140" y="165" width="15" height="15" fill="none" stroke="#15803d" stroke-width="1.5"/>
  <!-- side labels -->
  <text x="82"  y="115" text-anchor="middle" fill="#166534" font-size="14" font-weight="bold">s=6</text>
  <text x="198" y="115" text-anchor="middle" fill="#166534" font-size="14" font-weight="bold">s=6</text>
  <text x="140" y="196" text-anchor="middle" fill="#166534" font-size="14" font-weight="bold">s=6</text>
  <!-- height label -->
  <text x="152" y="110" text-anchor="start" fill="#15803d" font-size="12">h=s√3/2</text>
  <!-- formula -->
  <rect x="158" y="22" width="112" height="44" rx="8" fill="white" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="214" y="40"  text-anchor="middle" fill="#15803d" font-size="12" font-weight="bold">(√3/4) × 6²</text>
  <text x="214" y="58"  text-anchor="middle" fill="#16a34a" font-size="13" font-weight="bold">= 9√3</text>
</svg>`,
      why: "Dropping the height from the top vertex to the base creates two 30-60-90 right triangles. In a 30-60-90 triangle the sides are in ratio 1 : √3 : 2, so the height is s√3/2. Plugging into ½ × base × height = ½ × s × s√3/2 = s²√3/4.",
    },
    "Space diagonal": {
      idea: "This is the corner-to-corner length inside a box.",
      pictureIt: "First find the diagonal on the floor, then use that with the height to make one more right triangle.",
      howToUse: "Square all three side lengths, add them, then take the square root.",
      tryOne: "For a 3 by 4 by 12 box, the space diagonal is sqrt(9+16+144) = sqrt(169) = 13.",
      steps: [
        { title: "What is the space diagonal?", content: "The space diagonal of a rectangular box goes from one corner to the opposite corner, cutting through the interior of the box. It's the longest straight-line distance inside the box." },
        { title: "Step 1: diagonal of the floor", content: "Find the diagonal of the floor (rectangle with sides l and w). By Pythagoras: floor diagonal = √(l²+w²). For a 3×4 floor: √(9+16) = √25 = 5.", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f5f3ff" rx="12"/>
  <!-- floor rectangle (3 × 4, scaled) -->
  <rect x="30" y="60" width="120" height="90" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <!-- floor diagonal -->
  <line x1="30" y1="60" x2="150" y2="150" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6,3"/>
  <!-- dimension labels -->
  <text x="88"  y="56" text-anchor="middle" fill="#5b21b6" font-size="13" font-weight="bold">l = 4</text>
  <text x="16"  y="110" text-anchor="middle" fill="#5b21b6" font-size="13" font-weight="bold">w = 3</text>
  <text x="106" y="118" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">d = 5</text>
  <!-- right angle at corner -->
  <rect x="30" y="140" width="14" height="14" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
  <!-- step 2 preview: height going up -->
  <line x1="30" y1="60" x2="30" y2="10" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="18" y="38" text-anchor="middle" fill="#15803d" font-size="12" font-weight="bold">h=12</text>
  <!-- space diagonal hint -->
  <line x1="30" y1="10" x2="150" y2="150" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4" opacity="0.7"/>
  <text x="215" y="80" text-anchor="middle" fill="#374151" font-size="11">√(4²+3²) = 5</text>
  <text x="215" y="96" text-anchor="middle" fill="#374151" font-size="11">then √(5²+12²)</text>
  <text x="215" y="112" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">= 13</text>
</svg>` },
        { title: "Step 2: use floor diagonal and height", content: "Now the space diagonal is the hypotenuse of a right triangle with legs: the floor diagonal and the height h. Space diagonal = √((floor diagonal)² + h²) = √(l²+w²+h²)." },
        { title: "The shortcut formula", content: "Combine both steps into one: space diagonal = √(l²+w²+h²). For a 3×4×12 box: √(9+16+144) = √169 = 13. Note 3-4-12 isn't a standard triple, but the sum works out perfectly!", visual: `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="160" fill="#f5f3ff" rx="12"/>
  <!-- 3D box (back) -->
  <polygon points="50,30 140,30 140,110 50,110" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- 3D box (front) -->
  <polygon points="85,55 175,55 175,135 85,135" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
  <!-- connecting edges -->
  <line x1="50"  y1="30"  x2="85"  y2="55"  stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="140" y1="30"  x2="175" y2="55"  stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="140" y1="110" x2="175" y2="135" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="50"  y1="110" x2="85"  y2="135" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- space diagonal -->
  <line x1="50" y1="30" x2="175" y2="135" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7,3"/>
  <!-- labels -->
  <text x="95"  y="148" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="bold">w=4</text>
  <text x="178" y="98"  text-anchor="start"  fill="#5b21b6" font-size="11" font-weight="bold">h=12</text>
  <text x="37"  y="72"  text-anchor="end"    fill="#5b21b6" font-size="11" font-weight="bold">l=3</text>
  <text x="100" y="80"  text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">d = 13</text>
  <!-- formula -->
  <rect x="185" y="20" width="88" height="44" rx="8" fill="white" stroke="#ddd6fe" stroke-width="1.5"/>
  <text x="229" y="38"  text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="bold">√(3²+4²+12²)</text>
  <text x="229" y="54"  text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">= √169 = 13</text>
</svg>` },
        { title: "Now try it yourself", content: "A box is 2 by 6 by 9. Space diagonal = √(4+36+81) = √121 = 11 ✓. Can you spot the Pythagorean triple? 2,6,9 doesn't look obvious, but 4+36+81=121=11². Always check if it simplifies!" },
      ],
      visual: `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="280" height="200" fill="#f5f3ff" rx="12"/>
  <!-- box back faces -->
  <polygon points="60,40 160,40 160,140 60,140" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- box front face -->
  <polygon points="100,70 200,70 200,170 100,170" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
  <!-- connecting edges -->
  <line x1="60"  y1="40"  x2="100" y2="70"  stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="160" y1="40"  x2="200" y2="70"  stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="160" y1="140" x2="200" y2="170" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="60"  y1="140" x2="100" y2="170" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- space diagonal -->
  <line x1="60" y1="40" x2="200" y2="170" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7,3"/>
  <!-- dimension labels -->
  <text x="80"  y="158" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="bold">l=3</text>
  <text x="205" y="122" text-anchor="start"  fill="#5b21b6" font-size="12" font-weight="bold">h=12</text>
  <text x="152" y="185" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="bold">w=4</text>
  <!-- diagonal label -->
  <text x="108" y="96" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">d=13</text>
  <!-- formula -->
  <rect x="8" y="8" width="130" height="30" rx="7" fill="white" stroke="#ede9fe" stroke-width="1.5"/>
  <text x="73" y="28" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="bold">√(l²+w²+h²)</text>
</svg>`,
      why: "Pythagoras is applied twice: first on the floor (getting √(l²+w²)), then again in the vertical plane using that floor diagonal and the height. Adding the squares of all three dimensions at once works because the two right triangles are perpendicular to each other.",
    },
  },
};

function buildGenericFormulaGuide(label: string, formula: string): FormulaGuide {
  return {
    idea: `${label} is a shortcut that helps you solve a problem faster once you know what kind of problem you are looking at.`,
    pictureIt: "Read the formula like a recipe. Each piece tells you one part of the job to do.",
    howToUse: `Match the problem to the formula, plug in the known numbers carefully, and then check if the answer makes sense.`,
    tryOne: `Try this formula with small numbers first so the pattern feels easier to see: ${formula}`,
  };
}

export function getFormulaGuide(topic: Topic, label: string, formula: string): FormulaGuide {
  const topicGuides = FORMULA_GUIDES[topic];
  if (topicGuides && topicGuides[label]) {
    return topicGuides[label];
  }
  return buildGenericFormulaGuide(label, formula);
}

const GEOMETRY_SUBTOPIC_GUIDES: Record<string, SubtopicGuide> = {
  "Area & Perimeter": {
    icon: "□",
    kidSummary: "Perimeter means walking all the way around the outside. Area means covering the inside with square tiles.",
    pictureIt: "Picture a rectangle made of floor tiles. The border you walk around is the perimeter. The tiles covering the inside are the area.",
    firstStep: "Ask yourself, 'Am I going around the edge or covering the inside?' That tells you whether the problem wants perimeter or area.",
    miniExample: "A rectangle that is 5 by 3 has perimeter 5 + 3 + 5 + 3 = 16, but area 5 x 3 = 15. Same shape, different question.",
  },
  "Pythagorean Triples": {
    icon: "△",
    kidSummary: "These are special right-triangle side lengths that fit together perfectly, like 3, 4, and 5.",
    pictureIt: "Picture a right triangle with one square corner. If one short side is 3 and the other is 4, the long side is 5. The same idea works for 5,12,13 and the other triples.",
    firstStep: "Check whether the side lengths match a famous triple or a scaled copy before doing a big calculation.",
    miniExample: "If the legs are 9 and 12, think 3 and 4 multiplied by 3. So the long side is 15.",
  },
  "Angle Rules": {
    icon: "∠",
    kidSummary: "Angle rules are like puzzle rules for corners and lines. Some angles match, some add to 180, and some add to 360.",
    pictureIt: "Picture two parallel lines cut by another line. Some angles make a Z shape and match. Some sit on a straight line and add to 180.",
    firstStep: "Spot the picture pattern first: straight line, triangle, around a point, or parallel lines.",
    miniExample: "If two angles in a triangle are 45 and 75, the last angle is 180 - 45 - 75 = 60.",
  },
  Circles: {
    icon: "○",
    kidSummary: "A circle has a center, a radius, and a diameter. The diameter is always two radii.",
    pictureIt: "Picture a pizza. From the center to the crust is the radius. Straight across the pizza through the center is the diameter.",
    firstStep: "Check whether the problem gives radius or diameter, because mixing them up causes lots of mistakes.",
    miniExample: "If the radius is 7, the diameter is 14 and the area starts with pi x 7 x 7.",
  },
  "3D Shapes": {
    icon: "◻",
    kidSummary: "3D shapes are solid objects like cubes, boxes, cones, and cylinders. They have faces, edges, and space inside them.",
    pictureIt: "Picture a cereal box. It has length, width, and height, so you may need to think in three directions.",
    firstStep: "Name the solid first, then look for the measurement the question wants: surface area, volume, or a diagonal.",
    miniExample: "A cube has 6 square faces. If each edge is 4, one face has area 16 and all 6 faces together have area 96.",
  },
  "Coordinate Geometry": {
    icon: "+",
    kidSummary: "Coordinate geometry places points on a grid so you can use counting and patterns to measure or compare them.",
    pictureIt: "Picture graph paper. A point like (3, 2) means move 3 across and 2 up.",
    firstStep: "Plot the points or imagine the grid before you start calculating distances or slopes.",
    miniExample: "The distance from (1, 2) to (1, 6) is 4 because the x-value stays the same and the y-value changes by 4.",
  },
};

const STRATEGY_GUIDES: Record<string, SubtopicGuide> = {
  "Work Backwards": {
    icon: "↩",
    kidSummary: "Start at the ending and undo the steps one by one.",
    pictureIt: "Imagine pressing an undo button. You walk backward through the story until you reach the start.",
    miniExample: "If Maya has $18 left after spending part of her money, undo the spending to find the starting amount.",
    firstStep: "Circle the final result, then ask yourself what happened right before that.",
  },
  "Make a List": {
    icon: "≡",
    kidSummary: "Write every possible case in a neat order so nothing gets skipped.",
    pictureIt: "Picture a checklist with one new case on each line.",
    miniExample: "Listing every way to make 25 cents is easier if you organize by largest coin first.",
    firstStep: "Choose one thing to sort by first, like biggest coin or first letter.",
  },
  "Draw a Diagram": {
    icon: "△",
    kidSummary: "Turn words into a picture so your brain can see the relationships.",
    pictureIt: "Draw the objects, label the numbers, and let the picture hold the facts for you.",
    miniExample: "A Venn diagram can show who plays football, basketball, or both.",
    firstStep: "Sketch the objects and label the important numbers right away.",
  },
  "Find a Pattern": {
    icon: "⋯",
    kidSummary: "Look for something that repeats or grows in a regular way.",
    pictureIt: "Picture a table where each row shows the next step in the pattern.",
    miniExample: "Units digits of powers often cycle, like 3, 9, 7, 1 and then repeat.",
    firstStep: "Write the first few terms or moves and compare how each one changes.",
  },
  "Try Small Cases": {
    icon: "1 2 3",
    kidSummary: "Test tiny versions of the problem before attacking the giant version.",
    pictureIt: "Shrink the problem to size 1, 2, or 3 and see what happens in those tiny versions.",
    miniExample: "If a problem asks about n lines, first test 1 line, 2 lines, and 3 lines.",
    firstStep: "Replace the big number with 1, 2, or 3 and see what happens.",
  },
  "Complementary Counting": {
    icon: "1-",
    kidSummary: "Count the stuff you do not want, then subtract from the total.",
    pictureIt: "Think of a full box of all possible cases, then cross out the bad pile.",
    miniExample: "It is often easier to count committees with no girls, then subtract from all committees.",
    firstStep: "Find the total number of cases before you count the bad cases.",
  },
  Invariants: {
    icon: "∞",
    kidSummary: "Find something that never changes, even while other things move around.",
    pictureIt: "Even if the pieces move, one hidden rule stays locked in place.",
    miniExample: "Parity can stay the same even after many operations, which can prove some answers are impossible.",
    firstStep: "Ask, 'What stays the same after every move?'",
  },
  Symmetry: {
    icon: "↔",
    kidSummary: "Use balance and matching pairs to make the work easier.",
    pictureIt: "Picture two sides balancing each other like a seesaw.",
    miniExample: "Pairing 1 with 100, 2 with 99, and so on makes a long sum much faster.",
    firstStep: "Look for two parts that match or balance each other.",
  },
};

const NUMBER_THEORY_GUIDES: Record<string, SubtopicGuide> = {
  "Primes & Composites": {
    icon: "🔢",
    kidSummary: "A prime number has exactly two factors: 1 and itself. A composite number can be broken into smaller pieces.",
    pictureIt: "Think of prime numbers as Lego bricks that can't be split. Composite numbers are built from those bricks.",
    firstStep: "Check if the number can be divided evenly by anything other than 1 and itself.",
    miniExample: "7 is prime (only 1×7). 12 is composite because 2×6 and 3×4 also work.",
  },
  "GCF & LCM": {
    icon: "⚙️",
    kidSummary: "GCF is the biggest number that divides two numbers evenly. LCM is the smallest number both numbers divide into.",
    pictureIt: "GCF is like finding the biggest tile that fits perfectly in two rooms. LCM is the earliest time two buses meet at the same stop.",
    firstStep: "Prime-factorise both numbers first, then GCF takes the shared factors and LCM takes all factors.",
    miniExample: "12 = 2²×3 and 18 = 2×3². GCF = 2×3 = 6. LCM = 2²×3² = 36.",
  },
  "Divisibility Rules": {
    icon: "÷",
    kidSummary: "Divisibility rules let you check if a number divides evenly without doing long division.",
    pictureIt: "Think of them as shortcuts — like knowing 4,320 is divisible by 9 just by adding its digits: 4+3+2+0 = 9.",
    firstStep: "Add the digits for the 3 and 9 rules. Look at the last digit for the 2, 5, and 10 rules.",
    miniExample: "Is 462 divisible by 3? 4+6+2 = 12, and 12 ÷ 3 = 4. Yes!",
  },
  "Prime Factorisation": {
    icon: "🌳",
    kidSummary: "Break any number down into a multiplication of prime numbers — like a recipe showing its ingredients.",
    pictureIt: "Draw a factor tree: split the number into two factors, then keep splitting until every branch ends in a prime.",
    firstStep: "Divide by the smallest prime that works (start with 2, then 3, then 5…) and keep going.",
    miniExample: "60 → 2×30 → 2×2×15 → 2×2×3×5. So 60 = 2²×3×5.",
  },
  "Factor Counting": {
    icon: "#",
    kidSummary: "Count how many numbers divide evenly into N without listing them all.",
    pictureIt: "If N = 2²×3, think of it as a grid: 3 choices for the power of 2 (0,1,2) and 2 choices for the power of 3 (0,1). That's 3×2 = 6 factors.",
    firstStep: "Prime-factorise N, then add 1 to each exponent and multiply those numbers together.",
    miniExample: "36 = 2²×3². Factors = (2+1)×(2+1) = 9. Check: 1,2,3,4,6,9,12,18,36 ✓",
  },
  "Units Digit Patterns": {
    icon: "🔄",
    kidSummary: "The last digit of powers follows a repeating cycle, so you never need to calculate the full power.",
    pictureIt: "Powers of 3 end in: 3, 9, 7, 1, 3, 9, 7, 1 … It repeats every 4. Like a clock with 4 positions.",
    firstStep: "Find the cycle length (usually 4), then find the remainder of the exponent ÷ cycle length.",
    miniExample: "What is the units digit of 3^101? 101 ÷ 4 = 25 remainder 1. Position 1 in the cycle is 3. Answer: 3.",
  },
  "Modular Arithmetic": {
    icon: "🕐",
    kidSummary: "Modular arithmetic is clock math — when you reach the max, you wrap back to zero.",
    pictureIt: "A clock goes 1 to 12, then back to 1. If it is 10 o'clock and you add 5 hours, you get 3, not 15.",
    firstStep: "Find the remainder when you divide by the modulus. That remainder is your answer.",
    miniExample: "What day of the week is 100 days after Monday? 100 ÷ 7 = 14 remainder 2. Monday + 2 = Wednesday.",
  },
};

const FRACTIONS_GUIDES: Record<string, SubtopicGuide> = {
  "Fraction Operations": {
    icon: "½",
    kidSummary: "Adding and subtracting fractions needs a common denominator. Multiplying is straight across. Dividing flips the second fraction.",
    pictureIt: "Think of fractions as pizza slices. You can only add slices if they are the same size — that's why you need a common denominator.",
    firstStep: "For add/subtract: find the LCD. For multiply: go straight across. For divide: flip the second fraction and multiply.",
    miniExample: "½ + ⅓ = 3/6 + 2/6 = 5/6. And ½ ÷ ⅓ = ½ × 3 = 3/2.",
  },
  "Ratio & Proportion": {
    icon: "⚖️",
    kidSummary: "A ratio compares two amounts. A proportion says two ratios are equal — use cross-multiplication to solve.",
    pictureIt: "If a recipe uses 2 cups of flour for every 3 cups of sugar, that ratio stays the same whether you make a small or huge batch.",
    firstStep: "Write the two ratios as fractions and cross-multiply to find the unknown.",
    miniExample: "If 3 apples cost $1.20, how much do 7 apples cost? 3/1.20 = 7/x → x = 7×1.20/3 = $2.80.",
  },
  Percentages: {
    icon: "%",
    kidSummary: "Percent means 'out of 100'. To find a percent of a number, convert the percent to a decimal and multiply.",
    pictureIt: "Picture a 100-square grid. Shading 30 squares means 30%. The number you shade depends on how big the whole is.",
    firstStep: "Convert the percent to a decimal (divide by 100), then multiply by the whole amount.",
    miniExample: "25% of 80 = 0.25 × 80 = 20. And if a $60 item is 15% off, discount = 0.15 × 60 = $9, so you pay $51.",
  },
  "Rate & Speed": {
    icon: "🚗",
    kidSummary: "Speed = Distance ÷ Time. But average speed for a round trip is NOT the average of the two speeds — use the harmonic mean.",
    pictureIt: "Imagine driving to grandma's house slowly (40 mph) and coming back fast (60 mph). You spend more time going slow, so the average speed is closer to 40.",
    firstStep: "For average speed over equal distances, use 2ab/(a+b). For a straight trip, use distance ÷ time.",
    miniExample: "Drive 60 km at 30 mph, return 60 km at 60 mph. Average speed = 2×30×60/(30+60) = 3600/90 = 40 mph.",
  },
  "Work Problems": {
    icon: "🔧",
    kidSummary: "Work problems are about combining speeds. Add the rates (jobs per hour), not the times.",
    pictureIt: "If Alice can paint a fence in 3 hours and Bob in 6 hours, together they fill 1/3 + 1/6 = 1/2 of the fence per hour.",
    firstStep: "Write each person's rate as (1 ÷ their time). Add the rates, then take the reciprocal to get total time.",
    miniExample: "Alice: 1/3 job/hr. Bob: 1/6 job/hr. Together: 1/3 + 1/6 = 1/2 job/hr. Time = 2 hours.",
  },
  "Mixture Problems": {
    icon: "🧪",
    kidSummary: "Mixture problems combine two amounts with different values. Set up an equation balancing what goes in with what comes out.",
    pictureIt: "Picture mixing a jug of 20% juice with a jug of pure juice. The result is somewhere between 20% and 100% — exactly where depends on how much of each you used.",
    firstStep: "Write: (amount₁ × concentration₁) + (amount₂ × concentration₂) = (total amount × final concentration).",
    miniExample: "Mix 4 L of 25% salt water with 6 L of 50% salt water: 4×0.25 + 6×0.50 = 1 + 3 = 4 L of salt in 10 L = 40%.",
  },
};

const PATTERNS_GUIDES: Record<string, SubtopicGuide> = {
  "Arithmetic Sequences": {
    icon: "➕",
    kidSummary: "Each term is the previous one plus the same fixed number, called the common difference.",
    pictureIt: "Like climbing stairs where every step is exactly the same height.",
    firstStep: "Find d by subtracting any term from the next. Then use aₙ = a₁ + (n−1)d.",
    miniExample: "Sequence 3, 7, 11, 15 … has d = 4. The 10th term = 3 + 9×4 = 39.",
  },
  "Geometric Sequences": {
    icon: "✖️",
    kidSummary: "Each term is the previous one multiplied by the same fixed number, called the common ratio.",
    pictureIt: "Like doubling: 1, 2, 4, 8, 16 … Each step is ×2. It grows much faster than adding.",
    firstStep: "Find r by dividing any term by the previous one. Then use aₙ = a₁ × rⁿ⁻¹.",
    miniExample: "Sequence 3, 6, 12, 24 … has r = 2. The 6th term = 3 × 2⁵ = 96.",
  },
  "Sum Formulas": {
    icon: "Σ",
    kidSummary: "Instead of adding every number, use a shortcut formula to find the sum in one step.",
    pictureIt: "Gauss added 1+2+…+100 by pairing: (1+100)+(2+99)+… = 50 pairs of 101 = 5050. The formula does this automatically.",
    firstStep: "For 1 to n: use n(n+1)/2. For an arithmetic sequence: use n(first+last)/2.",
    miniExample: "Sum of 1 to 50 = 50×51/2 = 1275. Sum of 10+12+14+…+30 (11 terms) = 11×(10+30)/2 = 220.",
  },
  "Algebra & Equations": {
    icon: "x",
    kidSummary: "An equation is a balance scale. Whatever you do to one side, do to the other side too.",
    pictureIt: "Picture a seesaw perfectly balanced. If you add 3 to the left side, you must add 3 to the right to keep it level.",
    firstStep: "Get the variable alone on one side by doing the opposite operation to both sides.",
    miniExample: "3x + 5 = 20. Subtract 5: 3x = 15. Divide by 3: x = 5.",
  },
  "Fibonacci & Special Sequences": {
    icon: "🌀",
    kidSummary: "Fibonacci adds the two previous terms: 1, 1, 2, 3, 5, 8, 13 … It appears in nature and competition problems.",
    pictureIt: "Each Fibonacci number is the sum of the two before it, like a staircase where each new step equals the last two combined.",
    firstStep: "Write out the first several terms — the pattern often becomes obvious quickly.",
    miniExample: "Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21 … The 10th term is 55. Sum of first n terms = F(n+2) − 1.",
  },
  "Infinite Series": {
    icon: "∞",
    kidSummary: "An infinite geometric series has a finite sum only when each term gets smaller (|r| < 1).",
    pictureIt: "Walk halfway across a room, then half of what remains, then half again … You never quite reach the wall, but you get infinitely close to crossing 1 room.",
    firstStep: "Check that |r| < 1, then use S = a₁/(1−r).",
    miniExample: "1 + ½ + ¼ + ⅛ + … = 1/(1−½) = 2. The infinite sum is exactly 2.",
  },
};

const COUNTING_GUIDES: Record<string, SubtopicGuide> = {
  "Fundamental Counting Principle": {
    icon: "×",
    kidSummary: "If one choice has m options and another has n options, there are m×n total combinations.",
    pictureIt: "3 shirt colours × 4 trouser colours = 12 outfits. Each shirt pairs with each pair of trousers.",
    firstStep: "Count the number of independent choices, then multiply the options together.",
    miniExample: "A lunch menu has 4 mains and 3 drinks. Total meals = 4×3 = 12.",
  },
  Permutations: {
    icon: "📋",
    kidSummary: "Permutations count arrangements where order matters — like first, second, third place in a race.",
    pictureIt: "Arranging 3 books on a shelf: 3 choices for the first spot, then 2, then 1. That's 3×2×1 = 6 ways.",
    firstStep: "Ask: does the order matter? If yes, use P(n,r) = n!/(n−r)!.",
    miniExample: "How many ways can 5 runners finish in 1st, 2nd, 3rd? P(5,3) = 5×4×3 = 60.",
  },
  Combinations: {
    icon: "🤝",
    kidSummary: "Combinations count selections where order does NOT matter — like choosing a team from a group.",
    pictureIt: "Choosing 2 toppings from {cheese, peppers, mushrooms}: {cheese+peppers} is the same as {peppers+cheese}. There are only 3 ways, not 6.",
    firstStep: "Ask: does the order matter? If no, use C(n,r) = n!/[r!(n−r)!].",
    miniExample: "Choose 3 students from a class of 10 for a committee: C(10,3) = 120 ways.",
  },
  Probability: {
    icon: "🎲",
    kidSummary: "Probability = (number of ways the event can happen) ÷ (total number of outcomes).",
    pictureIt: "Rolling a die: 6 faces, all equally likely. P(rolling a 4) = 1/6.",
    firstStep: "Count the favourable outcomes, count the total outcomes, then divide.",
    miniExample: "A bag has 3 red and 7 blue marbles. P(picking red) = 3/10.",
  },
  "Venn Diagrams": {
    icon: "⭕",
    kidSummary: "Venn diagrams show overlapping groups. The overlap means belonging to both groups at the same time.",
    pictureIt: "Two circles partly overlapping. Left circle = chess players. Right circle = tennis players. The overlap = students who play both.",
    firstStep: "Fill in the overlap first, then work outward to each circle, then outside both.",
    miniExample: "30 students: 18 like cats, 15 like dogs, 8 like both. Like only cats = 10, only dogs = 7, neither = 5.",
  },
  "Pigeonhole Principle": {
    icon: "🐦",
    kidSummary: "If you have more items than containers, at least one container must hold more than one item.",
    pictureIt: "10 pigeons flying into 9 holes — no matter how they arrange themselves, at least one hole has 2 pigeons.",
    firstStep: "Find the number of items and containers. If items > containers, two items must share a container.",
    miniExample: "In any group of 13 people, at least 2 share a birth month (12 months, 13 people).",
  },
  "Complementary Counting": {
    icon: "🔄",
    kidSummary: "Instead of counting what you want, count what you DON'T want, then subtract from the total.",
    pictureIt: "Counting passwords with at least one number is hard. It's easier to count passwords with NO numbers and subtract.",
    firstStep: "Total outcomes − outcomes where the event does NOT happen = outcomes where it does.",
    miniExample: "P(at least one head in 3 flips) = 1 − P(all tails) = 1 − 1/8 = 7/8.",
  },
};

function buildGenericGuide(topic: Topic, subtopic: string): SubtopicGuide {
  const topicLabel = topic.replace(/-/g, " ");
  return {
    icon: "•",
    kidSummary: `${subtopic} is one useful idea inside ${topicLabel}. It helps you notice what kind of math move to make.`,
    pictureIt: `Picture ${subtopic.toLowerCase()} as a clue-finder. It helps you notice the right move before you start calculating.`,
    miniExample: `Try one small practice question and ask, "Does ${subtopic.toLowerCase()} help me unlock this?"`,
    firstStep: `Start by naming the skill: "${subtopic}." Then look for the clue that matches it.`,
  };
}

export function getSubtopicGuide(topic: Topic, subtopic: string): SubtopicGuide {
  if (topic === "geometry" && GEOMETRY_SUBTOPIC_GUIDES[subtopic]) {
    return GEOMETRY_SUBTOPIC_GUIDES[subtopic];
  }
  if (topic === "strategies" && STRATEGY_GUIDES[subtopic]) {
    return STRATEGY_GUIDES[subtopic];
  }
  if (topic === "number-theory" && NUMBER_THEORY_GUIDES[subtopic]) {
    return NUMBER_THEORY_GUIDES[subtopic];
  }
  if (topic === "fractions" && FRACTIONS_GUIDES[subtopic]) {
    return FRACTIONS_GUIDES[subtopic];
  }
  if (topic === "patterns" && PATTERNS_GUIDES[subtopic]) {
    return PATTERNS_GUIDES[subtopic];
  }
  if (topic === "counting" && COUNTING_GUIDES[subtopic]) {
    return COUNTING_GUIDES[subtopic];
  }
  return buildGenericGuide(topic, subtopic);
}
