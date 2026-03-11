# Counting & Probability — Skill Reference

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
| Inclusion-Exclusion | \|A∪B\| = \|A\| + \|B\| − \|A∩B\| |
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
