# Math Olympiad App — Curriculum Research Report

**Date:** 2026-03-28
**Goal:** Transform the app into a comprehensive learning platform for a 10-year-old preparing for math olympiads (AMC 8, MATHCOUNTS) and AP math classes.

---

## Current App State

- **122 questions** across 6 topics, 3 difficulty levels
- Topics: Number Theory, Fractions & Ratios, Geometry, Patterns & Algebra, Counting & Probability, Problem Solving Strategies
- Adaptive engine with weighted level selection
- 3-life system, 30s timer, hints, worked solutions, SVG diagrams
- Progress in localStorage only — no backend, no auth, no tests

---

## 1. Testing Mom (testingmom.com)

**What they are:** Gifted test preparation platform — prepares kids for CogAT, OLSAT, NNAT, SCAT, GATE, MAP, ITBS.

**Math topics for gifted/advanced kids:**
- Quantitative Reasoning: number analogies, number series, number puzzles
- SCAT Test (Johns Hopkins CTY): tests 4th-5th graders at 6th-9th grade level
  - Number theory, geometry, math facts, number operations, quantitative comparisons
- CogAT Quantitative Battery: pattern recognition, logical deduction

**Question types:** Multiple choice, quantitative comparisons, pattern completion, series identification, analogies

**Relevance:** Useful for gifted program admission (CTY/SET via SCAT) but NOT a substitute for olympiad prep. Good for diagnostic/reasoning skills.

---

## 2. Khan Academy Math Progression

| Order | Course | Key Topics |
|-------|--------|------------|
| 1 | 5th Grade Math | Decimals, fraction arithmetic, volume, coordinate planes, algebraic thinking |
| 2 | 6th Grade Math | Ratios, proportional relationships, rational numbers, expressions, equations, statistics |
| 3 | 7th Grade Math | Proportional relationships, rational number operations, expressions & equations, geometry, probability |
| 4 | 8th Grade Math | Linear equations, functions, systems of equations, Pythagorean theorem, transformations, irrational numbers |
| 5 | Pre-Algebra | Comprehensive review/fill gaps |
| 6 | Algebra 1 | Linear equations, inequalities, quadratics, polynomials, functions |
| 7 | Geometry | Lines, angles, triangles, circles, area, volume, transformations, right-triangle trig |
| 8 | Algebra 2 | Complex numbers, polynomials, rational functions, logarithms, sequences & series |
| 9 | Precalculus | Trig identities, conic sections, series, combinatorics, limits intro |
| 10 | AP Calculus AB | Limits, derivatives, integrals, fundamental theorem |
| 11 | AP Calculus BC | All AB + series, parametric/polar, advanced integration |
| 12 | AP Statistics | Exploratory data analysis, probability, inference, regression |

**Bridge to AP:** An advanced 10-year-old comfortable with 5th-grade material should work through 6th-7th grade Khan content while doing competition math in parallel.

---

## 3. AMC 8 — Complete Topic Breakdown

**Format:** 25 multiple-choice questions, 40 minutes, no calculator, no penalty for wrong answers.

### Difficulty Tiers
| Questions | Difficulty | Target |
|-----------|-----------|--------|
| 1-15 | Basic to Intermediate | Grades 4-6, aiming for 10-15 points |
| 16-20 | Intermediate | Grades 6-7, aiming for 16-20 points |
| 21-25 | Advanced | Grade 8+, aiming for 21-25 points |

### Category 1: Arithmetic and Number Sense (~15-20%)
- Fractions, decimals, percentages with rapid conversion
- Complex order of operations with nested parentheses
- "Defined operations" (novel rule-based problems)
- Ratios, proportions, percentage questions
- Multi-step word problems
- Mental math: perfect squares to 25^2, powers of 2 to 2^10, factorials through 6!

### Category 2: Algebra / Pre-Algebra (~20-25%)
- Multi-step linear equations
- Inequalities on a number line
- Word problems translated to equations
- Distance = rate x time problems
- Work-rate problems
- Arithmetic and geometric sequences with sum formulas
- Coordinate grids: points, midpoints, lines
- Square roots, inequalities, Diophantine equations

### Category 3: Geometry (~20-25%, recently up to ~36%)
- Perimeter, area, basic volume
- Angles in triangles and quadrilaterals
- Symmetry and congruence
- Pythagorean theorem and triples (3-4-5, 5-12-13, 8-15-17)
- Coordinate geometry with distance calculations
- Polygon area (including Shoelace Theorem)
- Spatial visualization
- Composite figures and shaded-region problems

### Category 4: Number Theory (~15%)
- Prime factorization
- Divisibility rules (2-11)
- GCD and LCM in cycle-based problems
- Parity (even/odd reasoning)
- Remainder cycles and modular arithmetic
- Units digit patterns
- Base systems (occasional)

### Category 5: Counting and Probability (~15-20%)
- Systematic enumeration
- Complementary counting
- Basic permutations and combinations
- Probability with equally likely outcomes
- Arrangements on a line or grid
- Casework

---

## 4. MATHCOUNTS

**Format:**
- Sprint Round: 30 problems, 40 minutes, no calculator
- Target Round: 8 problems (4 pairs), 6 minutes per pair, calculator allowed
- Team Round: 10 problems, 20 minutes, calculator allowed
- Countdown Round: head-to-head rapid-fire

**Competition levels:** School (Nov-Jan) -> Chapter (Feb) -> State (Mar) -> National (May)

**Additional topics beyond AMC 8:**
- Stars and bars (distributing identical objects)
- Multiple formulas for triangle area (base-height, Heron's, coordinate)
- Inscribed angle theorem
- Angle bisector theorem
- Diophantine equations
- Quadratics and factoring
- Vieta's formulas
- Probability with dependent events

---

## 5. AP Math Pathway from 5th Grade

### Standard Accelerated Track
| Grade | Age | Course |
|-------|-----|--------|
| 5th | 10 | Advanced Math 5 / Math 6 |
| 6th | 11 | Pre-Algebra or Algebra 1 |
| 7th | 12 | Algebra 1 or Geometry |
| 8th | 13 | Geometry or Algebra 2 |
| 9th | 14 | Algebra 2 or Precalculus |
| 10th | 15 | Precalculus or AP Precalculus |
| 11th | 16 | AP Calculus AB or BC |
| 12th | 17 | AP Calc BC / AP Stats / Multivariable |

---

## 6. Four-Tier Topic Taxonomy

### TIER 1: Foundation (Master First)

**Arithmetic Fluency**
- Four operations with whole numbers, fractions, decimals
- Order of operations (PEMDAS) with nested expressions
- Fraction-decimal-percentage conversions (rapid, mental)
- GCD and LCM
- Prime factorization
- Divisibility rules for 2-12

**Number Sense**
- Place value through billions
- Rounding, estimation, reasonableness
- Perfect squares through 25^2
- Perfect cubes through 10^3
- Powers of 2 through 2^10
- Factorials through 6!

**Basic Geometry**
- Perimeter and area of rectangles, triangles, parallelograms, trapezoids
- Circumference and area of circles
- Volume of rectangular prisms
- Angle relationships (supplementary, complementary, vertical)
- Triangle angle sum = 180
- Coordinate plane basics

**Pre-Algebra Foundations**
- Variables and simple expressions
- Evaluating expressions by substitution
- One-step and two-step equations
- Ratios and proportions
- Unit rates

### TIER 2: Competition Core (AMC 8 Q1-15 / MATHCOUNTS School)

**Algebra**
- Multi-step linear equations
- Inequalities on a number line
- Word problems to equations
- Distance = rate x time
- Work-rate problems
- Arithmetic sequences and sums: Sum = n(n+1)/2
- Geometric sequences

**Geometry**
- Pythagorean theorem and common triples
- Area of composite/irregular shapes
- Shaded region problems
- Special quadrilateral properties
- Circle properties: central angles, arc length, sector area
- Symmetry (line and rotational)
- Basic transformations

**Number Theory**
- Prime vs composite identification
- Factoring into primes
- Counting divisors from prime factorization
- Even/odd (parity) reasoning
- Units digit patterns and cycles
- Modular arithmetic basics

**Counting and Probability**
- Multiplication principle
- Organized listing / systematic enumeration
- Basic probability = favorable / total
- Complement events
- Independent events

**Data and Statistics**
- Reading graphs (bar, line, pie, scatter)
- Mean, median, mode, range
- Weighted averages

### TIER 3: Competition Advanced (AMC 8 Q16-25 / MATHCOUNTS Chapter-State)

**Algebra**
- Systems of two equations
- Quadratic equations (factoring, recognition)
- Vieta's formulas
- Diophantine equations
- Absolute value equations and inequalities
- Function notation and composition
- Inverse variation
- Recursive definitions, telescoping sums

**Geometry**
- Similar triangles and proportional reasoning
- Area ratios in similar figures
- Inscribed angle theorem
- Power of a point
- Angle bisector theorem
- Coordinate geometry: midpoint, distance, slope
- Shoelace theorem
- 3D spatial visualization
- Surface area and volume of cylinders, cones, spheres

**Number Theory**
- Euler's totient (conceptual)
- Chinese Remainder Theorem (simple cases)
- Fermat's Little Theorem (pattern recognition)
- Base conversions
- Floor and ceiling functions
- Sum of divisors, number of divisors formulas
- Chicken McNugget theorem (Frobenius)

**Counting and Probability**
- Permutations: n! and nPr
- Combinations: nCr
- Stars and bars
- Complementary counting
- Overcounting and inclusion-exclusion
- Probability with dependent events
- Expected value (intuitive)
- Geometric probability

### TIER 4: Bridge to AP (Parallel Track)

- Properties of real numbers
- Rational vs irrational numbers
- Square roots and simplifying radicals
- Exponent rules (product, quotient, power, negative, zero)
- Scientific notation
- Polynomial basics
- Graphing linear equations (slope-intercept form)
- Systems of linear equations
- Intro to quadratic functions
- Proportional reasoning and scaling
- Percent increase/decrease, simple/compound interest

---

## 7. Problem-Solving Strategies

### Core Heuristics
1. **Draw a diagram** — especially geometry, but also counting and logic
2. **Look for a pattern** — compute small cases (n=1,2,3,4,5) first
3. **Work backwards** — start from the answer, reverse-engineer steps
4. **Solve a simpler version** — reduce, solve, then generalize
5. **Consider extreme cases** — test boundaries (0, 1, very large)
6. **Adopt a different point of view** — reframe ("not X" instead of "X")
7. **Organize data systematically** — tables, charts, lists
8. **Account for all possibilities** — exhaustive casework
9. **Use complementary counting** — total minus what you don't want
10. **Intelligent guessing and checking** — eliminate, estimate, use parity

### Competition-Specific Tactics
- Read the last sentence first — confirm what the question asks
- Don't leave blanks on AMC 8 — no penalty, always guess
- Time management: max 1.5 min per Q1-15, save harder ones
- MATHCOUNTS Countdown: practice speed drills
- Check with small numbers — plug in to verify
- Recognize problem types — pattern recognition from hundreds of practice problems

---

## 8. Mental Math Must-Knows

### Memorization
- Multiplication table through 15x15
- Perfect squares: 1^2 through 25^2
- Perfect cubes: 1^3 through 10^3
- Powers of 2: 2^0 through 2^10
- Factorials: 1! through 6!
- Common fraction-decimal equivalents
- Pi ~ 3.14159; sqrt(2) ~ 1.414; sqrt(3) ~ 1.732
- 7 x 11 x 13 = 1001

### Speed Techniques
- Multiplying by 11: ends + consecutive pair sums
- Divisibility shortcuts: digit sums for 3/9, last two for 4, alternating for 11
- Squaring numbers ending in 5: n5^2 = n(n+1) followed by 25
- Difference of squares: a^2 - b^2 = (a+b)(a-b)
- Estimation by rounding
- Percentage shortcuts: 15% = 10% + 5%; 99x = 100x - x

---

## 9. Recommended Progression

### Immediate (Now)
1. Diagnostic assessment — past AMC 8 exam, timed
2. Solidify Tier 1 gaps
3. Begin Tier 2 competition topics
4. Start daily mental math (10-15 min/day)

### 6 Months
- Score 15+ on AMC 8 practice consistently
- Master all Tier 2 topics
- Begin MATHCOUNTS Trainer

### 12 Months
- Score 19+ on AMC 8 practice
- Working through Tier 3 systematically
- Competing in MATHCOUNTS School/Chapter
- Complete Khan Pre-Algebra, begin Algebra 1

### 18-24 Months
- AMC 8 score 21+ (Honor Roll / Distinguished)
- MATHCOUNTS Chapter qualifier
- Algebra 1 complete
- Ready for AMC 10 preparation

---

## 10. Feature Priorities for the App

### Phase 1: Content & Practice Modes
- Expand to 500+ questions covering all 4 tiers
- Add AMC 8 practice test simulation (25Q/40min)
- Add MATHCOUNTS speed drill mode
- Add mental math trainer
- Add diagnostic assessment
- Add new topics: systems of equations, similar triangles, geometric probability, stars and bars, etc.

### Phase 2: Smart Learning
- Spaced repetition (SM-2 algorithm)
- Elo-based difficulty calibration
- Weak topic detection and recommendations
- Progress milestones mapped to AMC 8 score predictions

### Phase 3: Infrastructure
- Backend + database (Supabase/Neon)
- User authentication (Clerk)
- Cross-device progress sync
- Parent dashboard
- Analytics and performance tracking

### Phase 4: Engagement
- Daily challenge problems
- Achievement system
- Leaderboard
- Video/animated explanations

---

## Sources

- Testing Mom: testingmom.com (SCAT, CogAT prep)
- Khan Academy: khanacademy.org (math progression K-AP)
- MAA: maa.org (AMC 8 official)
- Math Prep Pro: mathpreppro.com (AMC 8 categories 2026)
- AlphaStar Academy: alphastar.academy (AMC 8 prep)
- Think Academy: thethinkacademy.com (AMC 8 + MATHCOUNTS guides)
- MATHCOUNTS Foundation: mathcounts.org
- Art of Problem Solving: artofproblemsolving.com (Beast Academy, Alcumus)
