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

export interface FormulaGuide {
  idea: string;
  pictureIt: string;
  howToUse: string;
  tryOne: string;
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
  geometry: {
    "Pythagorean Triples": {
      idea: "These are special sets of 3 side lengths that already fit a right triangle perfectly.",
      pictureIt: "Picture a right triangle with a square corner. If two sides are 3 and 4, the long side is 5. The same pattern also works for 5,12,13 and the other triples.",
      howToUse: "Use a triple when you see a right triangle and the side lengths match one of the sets or a scaled version of it. That lets you answer fast without doing a full square-root calculation.",
      tryOne: "If a right triangle has legs 9 and 12, think 3,4,5 scaled by 3. So the hypotenuse is 15.",
    },
    "Interior angles sum": {
      idea: "This tells you the total of all inside angles in a polygon.",
      pictureIt: "Split the polygon into triangles. Each triangle adds 180 degrees.",
      howToUse: "Count the sides, subtract 2, and multiply by 180.",
      tryOne: "A pentagon has 5 sides, so (5-2) x 180 = 540 degrees.",
    },
    "Exterior angles sum": {
      idea: "The outside turning angles of any convex polygon always add to 360 degrees.",
      pictureIt: "Imagine walking around the outside of the shape. One full turn is 360 degrees.",
      howToUse: "Use this when the problem gives regular polygon exterior angles or asks for number of sides.",
      tryOne: "If each exterior angle is 40 degrees, then the number of sides is 360 / 40 = 9.",
    },
    "Trapezoid area": {
      idea: "Find the average of the two parallel sides, then multiply by the height.",
      pictureIt: "A trapezoid acts like a stretched rectangle whose width is the average of the two bases.",
      howToUse: "Add the two bases, divide by 2, then multiply by height.",
      tryOne: "Bases 8 and 12 with height 5 gives ((8+12)/2) x 5 = 50.",
    },
    "Circle area": {
      idea: "Area of a circle depends on the radius squared.",
      pictureIt: "Radius is the distance from the center to the edge. You use that number twice because area covers space in two directions.",
      howToUse: "Take the radius, square it, then multiply by pi.",
      tryOne: "If the radius is 7, area = pi x 7 x 7 = 49pi.",
    },
    "Equilateral triangle area": {
      idea: "This formula works because every equilateral triangle can be split into two special right triangles.",
      pictureIt: "Picture a triangle with all sides the same. A line from the top straight down cuts it into two matching halves.",
      howToUse: "Plug the side length into (sqrt(3)/4) x s^2.",
      tryOne: "If the side length is 6, area = (sqrt(3)/4) x 36 = 9sqrt(3).",
    },
    "Space diagonal": {
      idea: "This is the corner-to-corner length inside a box.",
      pictureIt: "First find the diagonal on the floor, then use that with the height to make one more right triangle.",
      howToUse: "Square all three side lengths, add them, then take the square root.",
      tryOne: "For a 3 by 4 by 12 box, the space diagonal is sqrt(9+16+144) = sqrt(169) = 13.",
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
