import type { Topic } from "@/lib/math-questions";

export interface ParsedSkill {
  subtopics: string;
  formulas: string;
  traps: string[];
  strategy: string;
  tips: string[];
}

function parseSkill(raw: string): ParsedSkill {
  const sections: Record<string, string> = {};
  const chunks = raw.split(/^## /m);
  for (const chunk of chunks) {
    const newline = chunk.indexOf("\n");
    if (newline === -1) continue;
    const heading = chunk.slice(0, newline).trim();
    const body = chunk.slice(newline + 1).trim();
    sections[heading] = body;
  }

  const traps = (sections["Common Traps"] ?? "")
    .split("\n")
    .filter((l) => l.startsWith("-"))
    .map((l) => l.replace(/^-\s*/, "").trim());

  const tips = (sections["Practice Tips"] ?? "")
    .split("\n")
    .filter((l) => /^\d+\./.test(l))
    .map((l) => l.replace(/^\d+\.\s*/, "").trim());

  return {
    subtopics: sections["Subtopics"] ?? "",
    formulas: (sections["Key Formulas"] ?? sections["The 8 Core Strategies"] ?? "") +
              (sections["Pythagorean Triples (memorise all four)"]
                ? "\n\n" + sections["Pythagorean Triples (memorise all four)"]
                : ""),
    traps,
    strategy: sections["Boss Level Strategy"] ?? "",
    tips,
  };
}

const RAW_NUMBER_THEORY = `# Number Theory — Skill Reference

**Competitions:** MOEMS · AMC 8 · MATHCOUNTS
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Primes & Composites · GCF & LCM · Divisibility Rules · Prime Factorisation · Factor Counting · Units Digit Patterns · Modular Arithmetic

## Key Formulas

| Formula | Rule |
|---------|------|
| Factor count | If N = pᵃqᵇ… → number of factors = (a+1)(b+1)… |
| GCF × LCM | GCF(a,b) × LCM(a,b) = a × b |
| Divisible by 3 | Sum of digits divisible by 3 |
| Divisible by 9 | Sum of digits divisible by 9 |
| Divisible by 11 | Alternating digit sum (odd − even positions) divisible by 11 |
| Trailing zeros in n! | ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + … |
| Units digit cycle 2 | 2,4,8,6 → repeats every 4 |
| Units digit cycle 3 | 3,9,7,1 → repeats every 4 |
| Units digit cycle 7 | 7,9,3,1 → repeats every 4 |

## Common Traps
- **1 is NOT prime.** Primes start at 2.
- **0 and 1** — edge cases; always check them separately.
- **LCM(a,b) ≠ a × b** unless GCF(a,b) = 1 (coprime).
- **Units digit cycles reset** — find the remainder mod the cycle length.
- **2 is the only even prime.**

## Boss Level Strategy
Magic Lockers (1000 lockers): only lockers with a perfect-square number stay open because perfect squares have an odd number of factors.

## Practice Tips
1. Memorise divisibility rules for 2, 3, 4, 5, 6, 8, 9, 11.
2. Always prime-factorise before finding GCF/LCM.
3. For units digit: find the cycle, find remainder of exponent ÷ cycle length.
`;

const RAW_FRACTIONS = `# Fractions, Ratios & Percentages — Skill Reference

**Competitions:** AMC 8 · MATHCOUNTS
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Fraction Operations · Ratio & Proportion · Percentages · Rate & Speed · Work Problems · Mixture Problems

## Key Formulas

| Formula | Rule |
|---------|------|
| Average speed | 2ab / (a+b) — harmonic mean. NEVER (a+b)/2 |
| % increase then decrease | 1.x × 0.y ≠ 1.00 (they don't cancel) |
| Combined work rate | Rate_A + Rate_B = 1/T_together |
| Fraction of fraction | a/b of c/d = (a×c)/(b×d) |
| Part-whole ratio | Part = (ratio part / total parts) × whole |
| Cross-multiply proportion | a/b = c/d → a×d = b×c |

## Common Traps
- **Average speed ≠ (v₁+v₂)/2** — only use harmonic mean 2ab/(a+b).
- **"25% off then 25% on"** does NOT return to original price: 0.75 × 1.25 = 0.9375.
- **Markup on ORIGINAL, discount on MARKED price.**
- **Work problems: add RATES (jobs/hour), not TIMES.**
- **Ratio a:b means a+b total parts**, not a and b separately.

## Boss Level Strategy
Two-tap + drain: set up equation Rate_A + Rate_B − Rate_drain = 1/T. Solve for T.

## Practice Tips
1. For average speed problems, always identify the two speeds and use 2ab/(a+b).
2. Convert % to decimals before multiplying (25% → 0.25).
3. Work problems: find each person's rate as fraction of job per hour, then add.
`;

const RAW_GEOMETRY = `# Geometry — Skill Reference

**Competitions:** AMC 8 · MATHCOUNTS
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Area & Perimeter · Pythagorean Triples · Angle Rules · Circles · 3D Shapes · Coordinate Geometry

## Key Formulas

| Shape | Formula |
|-------|---------|
| Triangle area | ½ × base × height |
| Trapezoid area | ½ × (b₁ + b₂) × h |
| Circle area | πr² |
| Circle circumference | 2πr |
| Equilateral triangle area | (√3/4) × s² |
| Sector area | (θ/360°) × πr² |
| Space diagonal (box) | √(l² + w² + h²) |
| Interior angles sum | (n−2) × 180° |
| Exterior angles sum | Always 360° for any convex polygon |

## Pythagorean Triples (memorise all four)
- **(3, 4, 5)** — and multiples: 6-8-10, 9-12-15…
- **(5, 12, 13)**
- **(8, 15, 17)**
- **(7, 24, 25)**

## Common Traps
- **Radius vs diameter** — inscribed circle: diameter = side length.
- **Check for scaled triples** before applying Pythagoras (e.g. 6-8-10 is 3-4-5 ×2).
- **Perimeter uses side, area uses side²** — don't confuse linear and square units.
- **3D space diagonal**: apply Pythagoras twice (floor diagonal first, then up).
- **Regular hexagon**: six equilateral triangles, area = (3√3/2)s².

## Boss Level Strategy
Painted cube (3×3×3 = 27 cubes): corner cubes (8) have 3 painted faces; edge cubes (12) have 2; face-centre cubes (6) have 1; inner cube (1) has 0.

## Practice Tips
1. Memorise all four Pythagorean triples and their multiples.
2. For polygon angles: interior sum = (n−2)×180°; each interior = that ÷ n for regular polygons.
3. Always label diagrams with all known lengths and angles.
`;

const RAW_PATTERNS = `# Patterns & Algebraic Thinking — Skill Reference

**Competitions:** MATHCOUNTS · AMC 8
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Arithmetic Sequences · Geometric Sequences · Sum Formulas · Algebra & Equations · Fibonacci & Special Sequences · Infinite Series

## Key Formulas

| Formula | Rule |
|---------|------|
| Arithmetic nth term | aₙ = a₁ + (n−1)d |
| Arithmetic sum | Sₙ = n(a₁ + aₙ)/2 = n(n+1)/2 for 1…n |
| Geometric nth term | aₙ = a₁ × rⁿ⁻¹ |
| Geometric sum (finite) | Sₙ = a₁(1−rⁿ)/(1−r) |
| Infinite geometric sum | S = a₁/(1−r), requires |r| < 1 |
| Difference of squares | a²−b² = (a+b)(a−b) |
| Sum of squares | n(n+1)(2n+1)/6 |
| Sum of cubes | [n(n+1)/2]² |

## Common Traps
- **Gauss sum n(n+1)/2** gives 1+2+…+n. For 0+1+…+n it's the same — zero doesn't change the sum.
- **Geometric ratio r** can be negative or a fraction; check sign carefully.
- **Infinite series diverges if |r| ≥ 1** — don't apply the formula blindly.
- **"Consecutive odd numbers"** differ by 2, not 1 (e.g. 3, 5, 7, 9…).
- **Telescoping sums**: write out first and last few terms to see what cancels.

## Boss Level Strategy
Units digit of 7^2024: cycle of 7 is 7,9,3,1 (length 4). 2024 ÷ 4 = 506 remainder 0. Remainder 0 → last in cycle = **1**.

## Practice Tips
1. For any sequence, find d (arithmetic) or r (geometric) first.
2. Write out first 4–5 terms of any pattern to spot the cycle.
3. Sum from 1 to n: Gauss formula. Sum from a to b: sum(1 to b) − sum(1 to a−1).
`;

const RAW_COUNTING = `# Counting & Probability — Skill Reference

**Competitions:** AMC 8 · MATHCOUNTS · MOEMS
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Fundamental Counting Principle · Permutations · Combinations · Probability · Venn Diagrams · Pigeonhole Principle · Complementary Counting

## Key Formulas

| Formula | Rule |
|---------|------|
| Multiplication principle | If step 1 has m ways and step 2 has n ways → m×n total |
| Permutation P(n,r) | n! / (n−r)! — ordered selection of r from n |
| Combination C(n,r) | n! / [r!(n−r)!] — unordered selection of r from n |
| Inclusion-Exclusion | |A∪B| = |A| + |B| − |A∩B| |
| Complementary counting | P(event) = 1 − P(not event) |
| Polygon diagonals | C(n,2) − n = n(n−3)/2 |
| Arrangements with repeats | n! / (r₁! × r₂! × …) |
| Handshakes / pairs | C(n,2) = n(n−1)/2 |

## Common Traps
- **Order matters → permutation; order doesn't → combination.**
- **"At least one"** → almost always easier with complementary counting: 1 − P(none).
- **Inclusion-exclusion**: double-counting is the #1 mistake. Always subtract the intersection.
- **Birthday Problem**: P(two share a birthday in 23 people) ≈ 50% — far higher than intuition.
- **Pigeonhole Principle**: if n+1 items in n bins, at least one bin has ≥2 items.

## Boss Level Strategy
Handshake Party (10 people): each person shakes 9 hands, but each handshake is counted twice → C(10,2) = 10×9/2 = **45 handshakes**.

## Practice Tips
1. Ask: does order matter? Yes → P(n,r). No → C(n,r).
2. "At least one" problems: compute 1 − P(zero occurrences). Much easier.
3. Draw a Venn diagram for any problem with two or three overlapping sets.
`;

const RAW_STRATEGIES = `# Problem-Solving Strategies — Skill Reference

**Competitions:** MATHCOUNTS · AMC 8 · MOEMS
**Level unlock:** 3 correct → Level 2 · 6 correct → Level 3

## Subtopics
Work Backwards · Make a List · Draw a Diagram · Find a Pattern · Try Small Cases · Complementary Counting · Invariants · Symmetry

## The 8 Core Strategies

| Strategy | When to Use |
|----------|------------|
| **Work Backwards** | Given the end result; undo each step in reverse |
| **Try Small Cases** | Solve n=1,2,3 → find pattern → generalise |
| **Draw a Diagram** | Any geometry or spatial reasoning problem |
| **Make a Systematic List** | Counting problems; avoids missing cases |
| **Find a Pattern** | Sequence or cycle problems |
| **Complementary Counting** | "At least one" — count what you DON'T want |
| **Invariant Method** | Find what NEVER changes under the operation |
| **Symmetry** | Pair up symmetric cases to simplify sums |

## Key Principles

| Principle | Description |
|-----------|-------------|
| Try small cases | Solve n=1,2,3 → find pattern → generalise |
| Work backwards | Start at the end, undo each step in reverse |
| Complementary | Total − (what you don't want) = answer |
| Invariant | Find something that NEVER changes under the operation |
| Symmetry | Pair up symmetric cases to simplify sums |

## Common Traps
- **Frog-in-well**: on the last day the frog reaches the top before sliding — don't just divide total distance by net daily progress.
- **Mark-up vs discount**: applying 20% markup then 20% discount does NOT return to original (1.2 × 0.8 = 0.96).
- **"At least one"**: always try complement first — 1 − P(zero).
- **Average of rates ≠ rate of averages**: use harmonic mean for speeds.
- **Off-by-one**: "from Monday to Friday" = 5 days, not 4.

## Boss Level Strategy
Single-elimination tournament (32 teams): every match eliminates exactly 1 team. To eliminate 31 teams you need exactly **31 games**. (No need to map the bracket!)

## Practice Tips
1. If stuck: try small cases (n=1,2,3) and look for a pattern.
2. "At least" → complementary. "Exactly" → direct counting.
3. Invariant method: ask "what stays the same?" after each move.
4. Symmetry: if the answer shouldn't depend on labelling, the answer is the same for all symmetric cases.
`;

export const SKILLS_MAP: Record<Topic, ParsedSkill> = {
  "number-theory": parseSkill(RAW_NUMBER_THEORY),
  fractions: parseSkill(RAW_FRACTIONS),
  geometry: parseSkill(RAW_GEOMETRY),
  patterns: parseSkill(RAW_PATTERNS),
  counting: parseSkill(RAW_COUNTING),
  strategies: parseSkill(RAW_STRATEGIES),
};

export function getSkill(topic: Topic): ParsedSkill {
  return SKILLS_MAP[topic];
}
