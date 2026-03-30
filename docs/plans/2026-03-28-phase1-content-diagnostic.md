# Phase 1: Content Expansion + Diagnostic Assessment

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fill AMC 8 coverage gaps by adding ~45 new questions across 6 topics, then build a 12-question diagnostic that calibrates each topic's starting level.

**Architecture:** All changes are purely frontend/localStorage — no backend needed. Questions are added to the existing per-topic files in `src/lib/questions/`. The diagnostic is a new screen (`DiagnosticScreen.tsx`) driven by a new selector in `src/lib/diagnostic.ts`. Levels set by the diagnostic write through a new `recordDiagnostic` function in `useProgress`.

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Vitest, Tailwind CSS, localStorage

---

## File Map

| Action | File | Purpose |
|--------|------|---------|
| Create | `vitest.config.ts` | Vitest configuration |
| Create | `src/test/setup.ts` | Testing library setup |
| Modify | `package.json` | Add test scripts and devDeps |
| Modify | `src/lib/questions/geometry.ts` | +8 Level 3 questions |
| Modify | `src/lib/questions/counting.ts` | +7 Level 3 questions |
| Modify | `src/lib/questions/patterns.ts` | +7 Level 2-3 questions |
| Modify | `src/lib/questions/number-theory.ts` | +6 Level 2-3 questions |
| Modify | `src/lib/questions/fractions.ts` | +5 Level 2-3 questions |
| Modify | `src/lib/questions/strategies.ts` | +5 Level 2-3 questions |
| Create | `src/lib/diagnostic.ts` | Question selection + level computation |
| Create | `src/test/diagnostic.test.ts` | Vitest unit tests |
| Modify | `src/hooks/useProgress.ts` | Add `recordDiagnostic(levels)` |
| Create | `src/components/DiagnosticScreen.tsx` | 12-question diagnostic UI |
| Modify | `src/app/math-olympiad/page.tsx` | Add "diagnostic" GameState |

**New question ID range:** 300–369 (avoids conflict with existing 1–55 and 100–234).

---

## Task 1: Install Vitest

- [ ] **Step 1: Install dependencies**

```bash
cd ~/math-olympiad
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});
```

- [ ] **Step 3: Create `src/test/setup.ts`**

```ts
import '@testing-library/jest-dom';
```

- [ ] **Step 4: Add to `package.json` scripts**

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: Verify**

```bash
npm test
```
Expected: `No test files found`

- [ ] **Step 6: TypeScript check + commit**

```bash
npx tsc --noEmit
git add vitest.config.ts src/test/setup.ts package.json package-lock.json
git commit -m "chore: add Vitest test infrastructure"
```

---

## Task 2: Add Geometry Level 3 Questions (IDs 300–307)

Similar triangles, inscribed angle theorem, Shoelace formula, power of a point.

- [ ] **Step 1: Append inside the array in `src/lib/questions/geometry.ts`**

```ts
  {
    id: 300, topic: "geometry", level: 3,
    question: "Triangle ABC has AB=6, BC=8, AC=10. Triangle DEF is similar with DE=9. What is EF?",
    choices: ["10", "11", "12", "13"],
    correct: 2,
    explanation: "Scale factor = 9/6 = 3/2. EF = 8 × 3/2 = 12. ✅",
    hint: "Find the ratio of corresponding sides, then multiply.",
  },
  {
    id: 301, topic: "geometry", level: 3,
    question: "A central angle of 110° and an inscribed angle intercept the same arc. What is the inscribed angle?",
    choices: ["55°", "110°", "220°", "250°"],
    correct: 0,
    explanation: "Inscribed angle = ½ × central angle = 110/2 = 55°. ✅",
    hint: "Inscribed angle = ½ × central angle (same arc).",
  },
  {
    id: 302, topic: "geometry", level: 3,
    question: "What is the area of the triangle with vertices (0,0), (6,0), and (2,4)?",
    choices: ["10", "12", "14", "16"],
    correct: 1,
    explanation: "Shoelace: ½|0(0−4)+6(4−0)+2(0−0)| = ½|24| = 12. ✅",
    hint: "Shoelace: Area = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)|.",
  },
  {
    id: 303, topic: "geometry", level: 3,
    question: "Two chords intersect inside a circle with segments 4 and 9 on one chord, and segment 6 on the other. What is the missing segment?",
    choices: ["5", "6", "7", "8"],
    correct: 1,
    explanation: "Power of a Point: 4×9 = 6×x → x = 6. ✅",
    hint: "Intersecting chords: product of segments are equal.",
  },
  {
    id: 304, topic: "geometry", level: 3,
    question: "Right triangle with legs 3 and 4 (hypotenuse 5). What is the altitude to the hypotenuse?",
    choices: ["2", "2.4", "2.5", "3"],
    correct: 1,
    explanation: "Area = ½×3×4 = 6 = ½×5×h → h = 12/5 = 2.4. ✅",
    hint: "Compute area two ways: using the legs, then using hypotenuse and altitude h.",
  },
  {
    id: 305, topic: "geometry", level: 3,
    question: "An inscribed angle of 35° intercepts an arc. What is the arc's degree measure?",
    choices: ["17.5°", "35°", "70°", "145°"],
    correct: 2,
    explanation: "Arc = 2 × inscribed angle = 2 × 35° = 70°. ✅",
    hint: "Arc = 2 × inscribed angle.",
  },
  {
    id: 306, topic: "geometry", level: 3,
    question: "Similar triangles ABC and DEF have perimeter ratio 3:5. Area of ABC is 27. What is area of DEF?",
    choices: ["45", "60", "75", "135"],
    correct: 2,
    explanation: "Area ratio = (3/5)² = 9/25. Area DEF = 27 × 25/9 = 75. ✅",
    hint: "Area ratio = (linear ratio)².",
  },
  {
    id: 307, topic: "geometry", level: 3,
    question: "What is the area of the quadrilateral with vertices (1,1), (5,1), (4,4), (2,4)?",
    choices: ["8", "9", "10", "12"],
    correct: 1,
    explanation: "Trapezoid with bases 4 and 2, height 3. Area = ½(4+2)×3 = 9. ✅",
    hint: "Both horizontal sides are parallel — it's a trapezoid. Area = ½(b₁+b₂)×h.",
  },
```

- [ ] **Step 2: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/questions/geometry.ts
git commit -m "feat: add 8 level-3 geometry questions (similar triangles, inscribed angles, Shoelace, power of a point)"
```

---

## Task 3: Add Counting Level 3 Questions (IDs 310–316)

Stars & bars, expected value, geometric probability.

- [ ] **Step 1: Append inside the array in `src/lib/questions/counting.ts`**

```ts
  {
    id: 310, topic: "counting", level: 3,
    question: "How many ways can 7 identical balls be distributed into 3 distinct boxes (boxes may be empty)?",
    choices: ["21", "28", "36", "45"],
    correct: 2,
    explanation: "Stars and bars: C(7+3−1, 3−1) = C(9,2) = 36. ✅",
    hint: "Stars and bars: C(n+k−1, k−1) where n = items, k = boxes.",
  },
  {
    id: 311, topic: "counting", level: 3,
    question: "You roll a fair die. Win $6 for a 6, lose $1 otherwise. What is your expected gain per roll?",
    choices: ["−$0.17", "$0", "$0.17", "$1.00"],
    correct: 2,
    explanation: "E = (1/6)(6) + (5/6)(−1) = 1 − 5/6 = 1/6 ≈ $0.17. ✅",
    hint: "E = P(win)×gain + P(lose)×loss.",
  },
  {
    id: 312, topic: "counting", level: 3,
    question: "A dart hits a random point in a 10×10 square. What is the probability it lands inside the inscribed circle?",
    choices: ["π/5", "π/4", "π/3", "π/2"],
    correct: 1,
    explanation: "Circle area = 25π. Square area = 100. P = 25π/100 = π/4. ✅",
    hint: "P = circle area / square area. Inscribed circle radius = half the side.",
  },
  {
    id: 313, topic: "counting", level: 3,
    question: "How many ways can 10 identical candies be distributed to 4 children if each child gets at least 1?",
    choices: ["56", "84", "120", "165"],
    correct: 1,
    explanation: "Give 1 to each first. Distribute remaining 6 among 4: C(9,3) = 84. ✅",
    hint: "Give 1 to each child first, then use stars and bars for the rest.",
  },
  {
    id: 314, topic: "counting", level: 3,
    question: "A point is chosen randomly on a segment of length 10. What is the probability it is within 2 units of the midpoint?",
    choices: ["1/5", "2/5", "1/2", "3/5"],
    correct: 1,
    explanation: "Midpoint at 5. Within 2 units: [3,7], length 4. P = 4/10 = 2/5. ✅",
    hint: "Length of favorable region / total length.",
  },
  {
    id: 315, topic: "counting", level: 3,
    question: "In how many ways can 3 math books and 2 science books be arranged if all math books must stay together?",
    choices: ["12", "24", "36", "48"],
    correct: 2,
    explanation: "3 math books as one block: 3 items → 3! = 6. Internal math order: 3! = 6. Total = 36. ✅",
    hint: "Treat math books as one block. Arrangements of block × internal arrangements.",
  },
  {
    id: 316, topic: "counting", level: 3,
    question: "How many 4-digit numbers with no repeated digits are divisible by 5?",
    choices: ["952", "1008", "1280", "2016"],
    correct: 0,
    explanation: "Ends in 0: 9×8×7 = 504. Ends in 5: 8×8×7 = 448. Total = 952. ✅",
    hint: "Split into two cases: ends in 0, and ends in 5.",
  },
```

- [ ] **Step 2: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/questions/counting.ts
git commit -m "feat: add 7 level-3 counting questions (stars and bars, expected value, geometric probability)"
```

---

## Task 4: Add Patterns Level 2–3 Questions (IDs 320–326)

Systems of equations, Vieta's formulas, quadratics.

- [ ] **Step 1: Append inside the array in `src/lib/questions/patterns.ts`**

```ts
  {
    id: 320, topic: "patterns", level: 2,
    question: "If x + y = 10 and x − y = 4, what is x × y?",
    choices: ["12", "18", "21", "24"],
    correct: 2,
    explanation: "Add equations: 2x = 14 → x = 7, y = 3. Product = 21. ✅",
    hint: "Add both equations to eliminate y.",
  },
  {
    id: 321, topic: "patterns", level: 3,
    question: "The two roots of x² − 7x + 12 = 0 are r and s. What is r² + s²?",
    choices: ["13", "25", "37", "49"],
    correct: 1,
    explanation: "Vieta's: r+s=7, rs=12. r²+s² = (r+s)²−2rs = 49−24 = 25. ✅",
    hint: "r²+s² = (r+s)²−2rs. Vieta's gives r+s and rs from coefficients.",
  },
  {
    id: 322, topic: "patterns", level: 2,
    question: "Which is a root of x² − 5x + 6 = 0?",
    choices: ["1", "2", "4", "5"],
    correct: 1,
    explanation: "(x−2)(x−3) = 0 → roots are 2 and 3. ✅",
    hint: "Factor: find two numbers that multiply to 6 and add to −5.",
  },
  {
    id: 323, topic: "patterns", level: 3,
    question: "If xy = 12 and x + y = 7, what is x² + y²?",
    choices: ["19", "23", "25", "29"],
    correct: 2,
    explanation: "x²+y² = (x+y)²−2xy = 49−24 = 25. ✅",
    hint: "Use the identity x²+y² = (x+y)²−2xy.",
  },
  {
    id: 324, topic: "patterns", level: 2,
    question: "What is the sum of the first 20 positive even numbers?",
    choices: ["200", "380", "420", "440"],
    correct: 2,
    explanation: "Sum = 2(1+2+…+20) = 2×210 = 420. ✅",
    hint: "Sum of first n even numbers = n(n+1).",
  },
  {
    id: 325, topic: "patterns", level: 2,
    question: "The sum of three consecutive integers is 54. What is the largest?",
    choices: ["17", "18", "19", "20"],
    correct: 2,
    explanation: "Middle = n: 3n = 54 → n = 18. Largest = 19. ✅",
    hint: "Call the middle integer n. The three are n−1, n, n+1.",
  },
  {
    id: 326, topic: "patterns", level: 3,
    question: "For x² + bx + c = 0, product of roots = 15 and sum of roots = −8. What is b + c?",
    choices: ["7", "8", "23", "30"],
    correct: 2,
    explanation: "Vieta's: −b = −8 → b = 8; c = 15. b+c = 23. ✅",
    hint: "Vieta's for x²+bx+c: sum = −b, product = c.",
  },
```

- [ ] **Step 2: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/questions/patterns.ts
git commit -m "feat: add 7 level-2-3 patterns questions (systems, Vieta's formulas, quadratics)"
```

---

## Task 5: Add Number Theory Level 2–3 Questions (IDs 330–335)

- [ ] **Step 1: Append inside the array in `src/lib/questions/number-theory.ts`**

```ts
  {
    id: 330, topic: "number-theory", level: 3,
    question: "How many positive integer solutions does 2x + 3y = 24 have?",
    choices: ["2", "3", "4", "5"],
    correct: 1,
    explanation: "y must be even for 24−3y to be divisible by 2. y=2→x=9; y=4→x=6; y=6→x=3. Total: 3. ✅",
    hint: "For x to be a positive integer, which even values of y keep 24−3y positive and even?",
  },
  {
    id: 331, topic: "number-theory", level: 3,
    question: "How many integers from 1 to 20 are relatively prime to 20?",
    choices: ["6", "7", "8", "10"],
    correct: 2,
    explanation: "φ(20) = 20×(1−1/2)×(1−1/5) = 8. These are: 1,3,7,9,11,13,17,19. ✅",
    hint: "Euler's totient: φ(n) = n × product of (1−1/p) for each prime p dividing n.",
  },
  {
    id: 332, topic: "number-theory", level: 3,
    question: "What is the sum of all positive divisors of 24?",
    choices: ["48", "56", "60", "72"],
    correct: 2,
    explanation: "24 = 2³×3. Sum = (1+2+4+8)×(1+3) = 15×4 = 60. ✅",
    hint: "For pᵃ×qᵇ, sum of divisors = (1+p+…+pᵃ)(1+q+…+qᵇ).",
  },
  {
    id: 333, topic: "number-theory", level: 2,
    question: "Two numbers have GCD = 6 and LCM = 180. One number is 60. What is the other?",
    choices: ["12", "18", "24", "30"],
    correct: 1,
    explanation: "GCD × LCM = a × b → 6×180 = 60×b → b = 18. ✅",
    hint: "GCD(a,b) × LCM(a,b) = a × b.",
  },
  {
    id: 334, topic: "number-theory", level: 2,
    question: "What is the largest prime factor of 360?",
    choices: ["3", "5", "7", "11"],
    correct: 1,
    explanation: "360 = 2³×3²×5. Largest prime factor is 5. ✅",
    hint: "Factor 360 by dividing by 2, then 3, then check what remains.",
  },
  {
    id: 335, topic: "number-theory", level: 3,
    question: "What is the remainder when 5^99 is divided by 4?",
    choices: ["0", "1", "2", "3"],
    correct: 1,
    explanation: "5 ≡ 1 (mod 4) → 5^99 ≡ 1. ✅",
    hint: "Find 5 mod 4. Any power of 1 is still 1.",
  },
```

- [ ] **Step 2: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/questions/number-theory.ts
git commit -m "feat: add 6 level-2-3 number theory questions (Diophantine, totient, modular arithmetic)"
```

---

## Task 6: Add Fractions and Strategies Questions (IDs 340–349)

- [ ] **Step 1: Append inside the array in `src/lib/questions/fractions.ts`**

```ts
  {
    id: 340, topic: "fractions", level: 2,
    question: "Alice paints a fence in 4 hours. Bob paints it in 6 hours. Together, how many hours?",
    choices: ["2", "2.4", "3", "5"],
    correct: 1,
    explanation: "Combined rate = 1/4+1/6 = 5/12/hr. Time = 12/5 = 2.4 hours. ✅",
    hint: "Add rates (fraction of job per hour). Time = 1 ÷ combined rate.",
  },
  {
    id: 341, topic: "fractions", level: 3,
    question: "What is (1/2 + 1/3) ÷ (1/4 + 1/6)?",
    choices: ["1", "2", "3", "4"],
    correct: 1,
    explanation: "(5/6) ÷ (5/12) = (5/6)×(12/5) = 2. ✅",
    hint: "Simplify numerator and denominator separately, then divide.",
  },
  {
    id: 342, topic: "fractions", level: 3,
    question: "A solution is 40% juice. How many liters of pure juice must be added to 10 L to make it 50%?",
    choices: ["1", "2", "3", "4"],
    correct: 1,
    explanation: "(4+x)/(10+x) = 0.5 → x = 2. ✅",
    hint: "(original juice + x) / (10 + x) = 0.5",
  },
  {
    id: 343, topic: "fractions", level: 2,
    question: "A car goes 120 miles in 2 hours. How long to go 300 miles at the same speed?",
    choices: ["3", "4", "5", "6"],
    correct: 2,
    explanation: "Speed = 60 mph. Time = 300/60 = 5 hours. ✅",
    hint: "Speed = distance ÷ time. Then time = distance ÷ speed.",
  },
  {
    id: 344, topic: "fractions", level: 2,
    question: "A recipe needs 2/3 cup of sugar per batch. How much for 2.5 batches?",
    choices: ["1⅓", "1½", "1⅔", "2"],
    correct: 2,
    explanation: "2/3 × 5/2 = 10/6 = 5/3 = 1⅔. ✅",
    hint: "Convert 2.5 to 5/2, then multiply by 2/3.",
  },
```

- [ ] **Step 2: Append inside the array in `src/lib/questions/strategies.ts`**

```ts
  {
    id: 345, topic: "strategies", level: 2,
    question: "In a class of 13 students, what is the minimum number guaranteed to share a birth month?",
    choices: ["1", "2", "3", "4"],
    correct: 1,
    explanation: "Pigeonhole: 13 students, 12 months → at least 2 share a month. ✅",
    hint: "Pigeonhole: n items into k bins, n > k → at least one bin has ≥ 2 items.",
  },
  {
    id: 346, topic: "strategies", level: 2,
    question: "A number is multiplied by 3, then 7 is added, giving 34. What was the original number?",
    choices: ["7", "8", "9", "11"],
    correct: 2,
    explanation: "Work backwards: 34−7 = 27, then 27÷3 = 9. ✅",
    hint: "Work backwards, undoing each operation in reverse order.",
  },
  {
    id: 347, topic: "strategies", level: 3,
    question: "How many 3-digit numbers (100–999) contain NO digit equal to 5?",
    choices: ["576", "612", "648", "729"],
    correct: 2,
    explanation: "Hundreds: 8 (1–9, not 5). Tens: 9. Units: 9. Total = 8×9×9 = 648. ✅",
    hint: "Count directly: for each position, how many digits are available excluding 5?",
  },
  {
    id: 348, topic: "strategies", level: 2,
    question: "How many ways can you make 25¢ using only nickels and dimes?",
    choices: ["2", "3", "4", "5"],
    correct: 1,
    explanation: "0d+5n; 1d+3n; 2d+1n. Three ways. ✅",
    hint: "Make an organized list starting from 0 dimes.",
  },
  {
    id: 349, topic: "strategies", level: 3,
    question: "At a party of 10 people, everyone shakes hands once with everyone else. How many handshakes?",
    choices: ["25", "40", "45", "50"],
    correct: 2,
    explanation: "C(10,2) = 10×9/2 = 45. ✅",
    hint: "Each handshake = choosing 2 people. C(n,2) = n(n−1)/2.",
  },
```

- [ ] **Step 3: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/questions/fractions.ts src/lib/questions/strategies.ts
git commit -m "feat: add 10 questions (fractions: work/rate/mixture; strategies: pigeonhole, complementary counting)"
```

---

## Task 7: Build Diagnostic Selector (TDD)

**Files:** `src/lib/diagnostic.ts`, `src/test/diagnostic.test.ts`

- [ ] **Step 1: Write failing tests in `src/test/diagnostic.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import {
  DIAGNOSTIC_QUESTION_IDS,
  selectDiagnosticQuestions,
  computeDiagnosticLevels,
} from '@/lib/diagnostic';
import type { Topic } from '@/lib/math-questions';

const ALL_TOPICS: Topic[] = [
  'number-theory', 'fractions', 'geometry', 'patterns', 'counting', 'strategies',
];

describe('DIAGNOSTIC_QUESTION_IDS', () => {
  it('has an entry for every topic', () => {
    ALL_TOPICS.forEach((t) => expect(DIAGNOSTIC_QUESTION_IDS[t]).toBeDefined());
  });
  it('has exactly 2 IDs per topic', () => {
    ALL_TOPICS.forEach((t) => expect(DIAGNOSTIC_QUESTION_IDS[t]).toHaveLength(2));
  });
});

describe('selectDiagnosticQuestions', () => {
  it('returns exactly 12 questions', () => {
    expect(selectDiagnosticQuestions()).toHaveLength(12);
  });
  it('returns 2 questions per topic', () => {
    const qs = selectDiagnosticQuestions();
    ALL_TOPICS.forEach((t) =>
      expect(qs.filter((q) => q.topic === t)).toHaveLength(2)
    );
  });
  it('all questions have valid structure', () => {
    selectDiagnosticQuestions().forEach((q) => {
      expect(q.id).toBeGreaterThan(0);
      expect(q.topic).toBeDefined();
      expect(q.choices).toHaveLength(4);
    });
  });
});

describe('computeDiagnosticLevels', () => {
  const zero: Record<Topic, number> = {
    'number-theory': 0, fractions: 0, geometry: 0,
    patterns: 0, counting: 0, strategies: 0,
  };
  const one: Record<Topic, number> = {
    'number-theory': 1, fractions: 1, geometry: 1,
    patterns: 1, counting: 1, strategies: 1,
  };
  const two: Record<Topic, number> = {
    'number-theory': 2, fractions: 2, geometry: 2,
    patterns: 2, counting: 2, strategies: 2,
  };

  it('returns 1 for score 0', () => {
    ALL_TOPICS.forEach((t) => expect(computeDiagnosticLevels(zero)[t]).toBe(1));
  });
  it('returns 2 for score 1', () => {
    ALL_TOPICS.forEach((t) => expect(computeDiagnosticLevels(one)[t]).toBe(2));
  });
  it('returns 2 for score 2', () => {
    ALL_TOPICS.forEach((t) => expect(computeDiagnosticLevels(two)[t]).toBe(2));
  });
  it('handles mixed scores', () => {
    const mixed: Record<Topic, number> = {
      'number-theory': 0, fractions: 2, geometry: 1,
      patterns: 0, counting: 2, strategies: 1,
    };
    const lvls = computeDiagnosticLevels(mixed);
    expect(lvls['number-theory']).toBe(1);
    expect(lvls['fractions']).toBe(2);
    expect(lvls['patterns']).toBe(1);
    expect(lvls['counting']).toBe(2);
  });
});
```

- [ ] **Step 2: Run tests — confirm FAIL**

```bash
npm test
```
Expected: `Cannot find module '@/lib/diagnostic'`

- [ ] **Step 3: Create `src/lib/diagnostic.ts`**

```ts
import { ALL_QUESTIONS, type Question, type Topic } from "./math-questions";

/**
 * One Level-1 and one Level-2 question ID per topic.
 * If any ID doesn't exist in ALL_QUESTIONS, the test "returns exactly 12" will fail.
 * Fix by substituting a valid ID of the same topic and level.
 */
export const DIAGNOSTIC_QUESTION_IDS: Record<Topic, [number, number]> = {
  "number-theory": [2, 4],
  fractions:       [32, 6],
  geometry:        [11, 36],
  patterns:        [16, 41],
  counting:        [21, 45],
  strategies:      [49, 50],
};

/**
 * Returns 12 questions interleaved: L1 from each topic, then L2 from each topic.
 */
export function selectDiagnosticQuestions(): Question[] {
  const map = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const topics = Object.keys(DIAGNOSTIC_QUESTION_IDS) as Topic[];
  const result: Question[] = [];
  for (const topic of topics) {
    const q = map.get(DIAGNOSTIC_QUESTION_IDS[topic][0]);
    if (q) result.push(q);
  }
  for (const topic of topics) {
    const q = map.get(DIAGNOSTIC_QUESTION_IDS[topic][1]);
    if (q) result.push(q);
  }
  return result;
}

/**
 * 0 correct → Level 1. 1–2 correct → Level 2.
 */
export function computeDiagnosticLevels(
  scores: Record<Topic, number>
): Record<Topic, 1 | 2> {
  const result = {} as Record<Topic, 1 | 2>;
  for (const topic of Object.keys(scores) as Topic[]) {
    result[topic] = scores[topic] >= 1 ? 2 : 1;
  }
  return result;
}
```

- [ ] **Step 4: Run tests — confirm PASS**

```bash
npm test
```

- [ ] **Step 5: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/lib/diagnostic.ts src/test/diagnostic.test.ts
git commit -m "feat: add diagnostic selector and level computation with Vitest tests"
```

---

## Task 8: Add `recordDiagnostic` to useProgress

- [ ] **Step 1: Add callback after `resetProgress` in `src/hooks/useProgress.ts`**

```ts
  const recordDiagnostic = useCallback(
    (levels: Record<Topic, 1 | 2>) => {
      setProgress((prev) => {
        const updatedTopics = { ...prev.topics };
        (Object.keys(levels) as Topic[]).forEach((topic) => {
          const level = levels[topic];
          updatedTopics[topic] = {
            ...updatedTopics[topic],
            currentLevel: level,
            unlockedLevel2: level >= 2,
            unlockedLevel3: false,
            lastPlayed: new Date().toISOString(),
          };
        });
        return { ...prev, topics: updatedTopics };
      });
    },
    []
  );
```

- [ ] **Step 2: Add to return statement**

Change:
```ts
  return { progress, recordAttempt, getMaxLevelForTopic, getAccuracy, resetProgress };
```
To:
```ts
  return { progress, recordAttempt, recordDiagnostic, getMaxLevelForTopic, getAccuracy, resetProgress };
```

- [ ] **Step 3: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/hooks/useProgress.ts
git commit -m "feat: add recordDiagnostic to useProgress hook"
```

---

## Task 9: Build DiagnosticScreen Component

- [ ] **Step 1: Create `src/components/DiagnosticScreen.tsx`**

```tsx
"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { selectDiagnosticQuestions, computeDiagnosticLevels } from "@/lib/diagnostic";
import { topicConfig, type Topic } from "@/lib/math-questions";

interface DiagnosticScreenProps {
  onComplete: (levels: Record<Topic, 1 | 2>) => void;
  onCancel: () => void;
}

type Phase = "intro" | "quiz" | "results";
const QUESTIONS = selectDiagnosticQuestions();

export default function DiagnosticScreen({ onComplete, onCancel }: DiagnosticScreenProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [scores, setScores] = useState<Record<Topic, number>>({
    "number-theory": 0, fractions: 0, geometry: 0,
    patterns: 0, counting: 0, strategies: 0,
  });

  const q = QUESTIONS[idx];

  function pick(choice: number) {
    if (answered) return;
    setSelected(choice);
    setAnswered(true);
    if (choice === q.correct) {
      setScores((s) => ({ ...s, [q.topic]: s[q.topic as Topic] + 1 }));
    }
  }

  function next() {
    if (idx + 1 >= QUESTIONS.length) { setPhase("results"); return; }
    setIdx((i) => i + 1);
    setSelected(null);
    setAnswered(false);
  }

  if (phase === "intro") return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-8 text-center">
        <div className="text-5xl mb-4">🎯</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Skill Check</h1>
        <p className="text-gray-600 mb-2">
          Answer <strong>12 quick questions</strong> — 2 per topic — to set your starting level.
        </p>
        <p className="text-sm text-gray-400 mb-8">No timer. No pressure.</p>
        <button onClick={() => setPhase("quiz")}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 transition-colors">
          Start Skill Check
        </button>
        <button onClick={onCancel}
          className="mt-3 w-full py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
          Maybe later
        </button>
      </div>
    </div>
  );

  if (phase === "quiz") {
    const cfg = topicConfig[q.topic];
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-indigo-50 to-white p-4">
        <div className="max-w-lg mx-auto w-full mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{cfg.name}</span>
            <span>{idx + 1} / {QUESTIONS.length}</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-2 bg-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${((idx + 1) / QUESTIONS.length) * 100}%` }} />
          </div>
        </div>

        <div className="max-w-lg mx-auto w-full bg-white rounded-3xl shadow p-6 flex-1">
          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold mb-4 ${cfg.badge}`}>
            {cfg.emoji} {cfg.name}
          </div>
          <p className="text-lg font-semibold text-gray-900 mb-6 leading-snug">{q.question}</p>
          <div className="flex flex-col gap-3">
            {q.choices.map((choice, i) => {
              let cls = "p-4 rounded-xl border-2 text-left font-medium transition-all ";
              if (!answered) cls += "border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer";
              else if (i === q.correct) cls += "border-green-500 bg-green-50 text-green-800";
              else if (i === selected) cls += "border-red-400 bg-red-50 text-red-700";
              else cls += "border-gray-100 text-gray-400";
              return <button key={i} className={cls} onClick={() => pick(i)}>{choice}</button>;
            })}
          </div>
          {answered && (
            <div className="mt-4 p-3 rounded-xl bg-gray-50 text-sm">
              {selected === q.correct
                ? <span className="flex items-start gap-1 text-green-700">
                    <CheckCircle className="h-4 w-4 mt-0.5 shrink-0" />{q.explanation}
                  </span>
                : <span className="flex items-start gap-1 text-red-700">
                    <XCircle className="h-4 w-4 mt-0.5 shrink-0" />{q.explanation}
                  </span>
              }
            </div>
          )}
        </div>

        {answered && (
          <div className="max-w-lg mx-auto w-full mt-4">
            <button onClick={next}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors">
              {idx + 1 < QUESTIONS.length ? "Next Question" : "See Results"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // Results
  const levels = computeDiagnosticLevels(scores);
  const topics = Object.keys(scores) as Topic[];
  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">📊</div>
          <h1 className="text-2xl font-bold text-gray-900">Your Starting Levels</h1>
          <p className="text-sm text-gray-500 mt-1">Based on your skill check results</p>
        </div>
        <div className="flex flex-col gap-3 mb-6">
          {topics.map((topic) => {
            const cfg = topicConfig[topic];
            return (
              <div key={topic} className={`flex items-center justify-between p-4 rounded-2xl border ${cfg.light}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{cfg.emoji}</span>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{cfg.name}</div>
                    <div className="text-xs text-gray-500">{scores[topic]}/2 correct</div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${cfg.badge}`}>
                  Level {levels[topic]}
                </div>
              </div>
            );
          })}
        </div>
        <button onClick={() => onComplete(levels)}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 transition-colors mb-3">
          Apply These Levels →
        </button>
        <button onClick={onCancel}
          className="w-full py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
          Keep current levels
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: TypeScript check + commit**

```bash
npx tsc --noEmit
git add src/components/DiagnosticScreen.tsx
git commit -m "feat: add DiagnosticScreen (intro → quiz → per-topic results)"
```

---

## Task 10: Wire DiagnosticScreen into page.tsx

- [ ] **Step 1: Add `"diagnostic"` to `GameState` type**

```ts
type GameState = "home" | "topic-detail" | "playing" | "result" | "study-plan" | "diagnostic";
```

- [ ] **Step 2: Add `recordDiagnostic` to useProgress destructure**

```ts
const { progress, recordAttempt, recordDiagnostic, getMaxLevelForTopic, getAccuracy, resetProgress } = useProgress();
```

- [ ] **Step 3: Add import**

```ts
import DiagnosticScreen from "@/components/DiagnosticScreen";
```

- [ ] **Step 4: Add render branch (after `study-plan` block)**

```tsx
if (gameState === "diagnostic") {
  return (
    <DiagnosticScreen
      onComplete={(levels) => { recordDiagnostic(levels); setGameState("home"); }}
      onCancel={() => setGameState("home")}
    />
  );
}
```

- [ ] **Step 5: Add skill check banner to home screen (above topic grid)**

```tsx
{Object.values(progress.topics).every((t) => t.attempted === 0) && (
  <div className="mb-4 p-4 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-3">
    <div>
      <p className="font-semibold text-indigo-900 text-sm">New here?</p>
      <p className="text-xs text-indigo-600">Take a quick skill check to start at the right level.</p>
    </div>
    <button onClick={() => setGameState("diagnostic")}
      className="shrink-0 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors">
      Skill Check
    </button>
  </div>
)}
```

- [ ] **Step 6: TypeScript check**

```bash
npx tsc --noEmit
```

- [ ] **Step 7: Run all tests**

```bash
npm test
```
Expected: All PASS.

- [ ] **Step 8: Commit**

```bash
git add src/app/math-olympiad/page.tsx
git commit -m "feat: wire DiagnosticScreen — skill check banner for new users"
```

---

## Self-Review

### Coverage

| Requirement | Task |
|------------|------|
| Geometry gaps (similar triangles, inscribed angle, Shoelace, power of a point) | 2 |
| Counting gaps (stars & bars, expected value, geometric probability) | 3 |
| Algebra gaps (systems, Vieta's, quadratics) | 4 |
| Number theory depth (Diophantine, totient, modular arithmetic) | 5 |
| Fractions depth (work/rate/mixture) | 6 |
| Strategies depth (pigeonhole, complementary counting) | 6 |
| Diagnostic: 12 questions, 2 per topic | 7, 9 |
| Diagnostic: sets initial level per topic | 7, 8 |
| Home screen entry point for new users | 10 |
| Test suite bootstrapped | 1 |
| Diagnostic logic covered by tests | 7 |

### Notes

- **Verify diagnostic IDs** — `DIAGNOSTIC_QUESTION_IDS` references IDs 2, 4, 6, 11, 16, 21, 32, 36, 41, 45, 49, 50. If any don't exist, the `returns exactly 12` test will fail. Substitute any valid ID of the same topic and level.
- **`topicConfig` fields** — `DiagnosticScreen` uses `cfg.badge` and `cfg.light`. Verify these exist on `topicConfig` entries. If not, add them or substitute equivalent class names.
- **No new topic added** — algebra goes into `patterns`. A dedicated `algebra` topic is Phase 2.
