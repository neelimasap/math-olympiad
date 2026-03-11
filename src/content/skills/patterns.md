# Patterns & Algebraic Thinking — Skill Reference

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
