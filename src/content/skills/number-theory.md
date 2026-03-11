# Number Theory — Skill Reference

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
