import type { Question } from "../math-questions";

export const GEOMETRY_QUESTIONS: Question[] = [
  // ── Geometry (ids 11-15, 36-40) ───────────────────────────────────────────
  {
    id: 11, topic: "geometry", level: 1,
    question: "A triangle has base 10 cm and height 6 cm. What is its area?",
    choices: ["16 cm²", "30 cm²", "60 cm²", "90 cm²"], correct: 1,
    explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm². Don't forget the half! ✅",
    hint: "Formula: Area = ½ × b × h. That ½ is very important!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0fdf4" rx="10"/>
  <polygon points="30,110 190,110 110,20" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <line x1="110" y1="20" x2="110" y2="110" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="110" y="15" text-anchor="middle" font-size="11" fill="#16a34a">apex</text>
  <text x="110" y="125" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">b = 10 cm</text>
  <text x="120" y="68" font-size="11" fill="#dc2626">h = 6</text>
  <line x1="105" y1="110" x2="105" y2="104" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="105" y1="104" x2="111" y2="104" stroke="#dc2626" stroke-width="1.5"/>
</svg>`,
    solution: [
      { step: "Recall the formula", explanation: "Area of a triangle = ½ × base × height." },
      { step: "Read the values", explanation: "Base = 10 cm, height = 6 cm." },
      { step: "Substitute and calculate", explanation: "Area = ½ × 10 × 6 = ½ × 60 = 30 cm²." },
      { step: "Watch out!", explanation: "A very common mistake is forgetting the ½ and writing 10 × 6 = 60 cm². Always halve the product!" },
    ],
  },
  {
    id: 12, topic: "geometry", level: 1,
    question: "What is the sum of interior angles of a pentagon (5 sides)?",
    choices: ["360°", "450°", "540°", "720°"], correct: 2,
    explanation: "(n−2)×180° = (5−2)×180° = 3×180° = 540°. ✅",
    hint: "Formula: (n−2)×180°. Try with a triangle: (3−2)×180=180 ✓",
    solution: [
      { step: "Recall the polygon interior angle formula", explanation: "Sum of interior angles = (n − 2) × 180°, where n is the number of sides." },
      { step: "Identify n", explanation: "A pentagon has 5 sides, so n = 5." },
      { step: "Calculate", explanation: "(5 − 2) × 180° = 3 × 180° = 540°." },
      { step: "Why does this work?", explanation: "Any polygon can be divided into (n − 2) triangles, each with 180°. For a pentagon: 3 triangles × 180° = 540°." },
    ],
  },
  {
    id: 13, topic: "geometry", level: 2,
    question: "A square has a diagonal of 10 cm. What is its area?",
    choices: ["25 cm²", "50 cm²", "100 cm²", "25√2 cm²"], correct: 1,
    explanation: "For a square: Area = d²/2 = 100/2 = 50 cm². Or: side = 10/√2, Area = (10/√2)² = 50. ✅",
    hint: "Draw the diagonal. Two equal right triangles! Use: Area = d²/2.",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <rect x="55" y="20" width="90" height="90" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <line x1="55" y1="20" x2="145" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="108" y="72" font-size="11" fill="#dc2626" transform="rotate(-45 108 72)">d = 10 cm</text>
  <text x="55" y="15" text-anchor="middle" font-size="11" fill="#4338ca">s</text>
  <text x="145" y="15" text-anchor="middle" font-size="11" fill="#4338ca">s</text>
  <text x="170" y="68" font-size="11" fill="#4338ca">s</text>
  <text x="170" y="68" font-size="11" fill="#4338ca">s</text>
  <text x="100" y="68" text-anchor="middle" font-size="12" fill="#4338ca" font-weight="bold">Area = d²/2</text>
</svg>`,
    solution: [
      { step: "Know the shortcut formula", explanation: "For a square with diagonal d: Area = d² / 2." },
      { step: "Substitute", explanation: "d = 10, so Area = 10² / 2 = 100 / 2 = 50 cm²." },
      { step: "Alternative method", explanation: "Find the side: s = d / √2 = 10/√2 = 5√2. Then Area = s² = (5√2)² = 25 × 2 = 50 cm²." },
      { step: "Why d²/2?", explanation: "The diagonal splits the square into two right triangles. The square's area equals two of those triangles: 2 × (½ × d/√2 × d/√2) = d²/2." },
    ],
  },
  {
    id: 14, topic: "geometry", level: 2,
    question: "A right triangle has legs of 9 cm and 12 cm. What is the hypotenuse?",
    choices: ["14 cm", "15 cm", "16 cm", "21 cm"], correct: 1,
    explanation: "9-12-? → This is 3×(3,4,5)! So 3×5 = 15 cm. ✅",
    hint: "Spot the Pythagorean triple! (3,4,5)... what if you multiply each number by 3?",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="40,110 160,110 40,20" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <rect x="40" y="100" width="10" height="10" fill="none" stroke="#4338ca" stroke-width="1.5"/>
  <text x="90" y="125" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">9 cm</text>
  <text x="25" y="68" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">12 cm</text>
  <text x="112" y="60" font-size="12" fill="#dc2626" font-weight="bold">? = 15</text>
</svg>`,
    solution: [
      { step: "Recognise the triple", explanation: "The legs are 9 and 12. Notice 9 = 3×3 and 12 = 3×4, so this is 3 times the (3, 4, 5) triple." },
      { step: "Scale the hypotenuse", explanation: "In (3, 4, 5) the hypotenuse is 5. Scaled by 3: hypotenuse = 3 × 5 = 15 cm." },
      { step: "Verify with Pythagoras", explanation: "9² + 12² = 81 + 144 = 225 = 15². ✓" },
      { step: "Key triples to memorise", explanation: "(3,4,5), (5,12,13), (8,15,17), (7,24,25) — and their multiples save a lot of calculation time." },
    ],
  },
  {
    id: 15, topic: "geometry", level: 3,
    question: "A circle with area 25π cm² is inscribed in a square. What is the square's area?",
    choices: ["50 cm²", "75 cm²", "100 cm²", "200 cm²"], correct: 2,
    explanation: "πr²=25π → r=5. Square's side = diameter = 2r = 10. Area = 10² = 100 cm². ✅",
    hint: "For an inscribed circle, the circle's DIAMETER equals the square's SIDE LENGTH.",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <rect x="45" y="10" width="110" height="110" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/>
  <circle cx="100" cy="65" r="55" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <line x1="100" y1="65" x2="155" y2="65" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/>
  <circle cx="100" cy="65" r="2" fill="#dc2626"/>
  <text x="127" y="60" font-size="11" fill="#dc2626" font-weight="bold">r = 5</text>
  <text x="100" y="128" text-anchor="middle" font-size="11" fill="#4338ca">side = 2r = 10</text>
</svg>`,
    solution: [
      { step: "Find the radius from the area", explanation: "Circle area = πr² = 25π, so r² = 25, meaning r = 5 cm." },
      { step: "Use the inscribed circle property", explanation: "When a circle is inscribed in a square, the circle's diameter equals the square's side length." },
      { step: "Find the side length", explanation: "Side = diameter = 2r = 2 × 5 = 10 cm." },
      { step: "Calculate the square's area", explanation: "Area = side² = 10² = 100 cm²." },
    ],
  },
  {
    id: 36, topic: "geometry", level: 1,
    question: "A right triangle has legs 5 and 12. What is the hypotenuse?",
    choices: ["11", "13", "14", "17"], correct: 1,
    explanation: "5-12-13 is a Pythagorean triple! Memorise: (3,4,5), (5,12,13), (8,15,17), (7,24,25). ✅",
    hint: "Do you recognise the Pythagorean triple (5, 12, ?)? No calculation needed!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="40,110 170,110 40,20" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <rect x="40" y="100" width="10" height="10" fill="none" stroke="#4338ca" stroke-width="1.5"/>
  <text x="105" y="125" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">5</text>
  <text x="24" y="68" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">12</text>
  <text x="120" y="55" font-size="13" fill="#dc2626" font-weight="bold">13</text>
</svg>`,
    solution: [
      { step: "Recognise the Pythagorean triple", explanation: "(5, 12, 13) is one of the four key triples. No calculation is needed — the hypotenuse is 13." },
      { step: "Verify", explanation: "5² + 12² = 25 + 144 = 169 = 13². ✓" },
      { step: "The four key triples to memorise", explanation: "(3,4,5), (5,12,13), (8,15,17), (7,24,25). Recognising these saves time in competitions." },
    ],
  },
  {
    id: 37, topic: "geometry", level: 2,
    question: "A right triangle has legs 8 and 15. What is the hypotenuse?",
    choices: ["16", "17", "18", "23"], correct: 1,
    explanation: "(8,15,17) is a Pythagorean triple! 8²+15²=64+225=289=17². ✅",
    hint: "Try the Pythagorean triple (8, 15, ?). It's one of the key ones to memorise!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="40,110 185,110 40,20" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <rect x="40" y="100" width="10" height="10" fill="none" stroke="#4338ca" stroke-width="1.5"/>
  <text x="112" y="125" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">8</text>
  <text x="24" y="68" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">15</text>
  <text x="125" y="55" font-size="13" fill="#dc2626" font-weight="bold">17</text>
</svg>`,
    solution: [
      { step: "Recognise the Pythagorean triple", explanation: "The legs 8 and 15 belong to the triple (8, 15, 17)." },
      { step: "State the hypotenuse", explanation: "Hypotenuse = 17." },
      { step: "Verify with algebra", explanation: "8² + 15² = 64 + 225 = 289 = 17². ✓" },
      { step: "Competition tip", explanation: "Memorising the four key triples means you recognise these instantly without computing square roots." },
    ],
  },
  {
    id: 38, topic: "geometry", level: 2,
    question: "What is the sum of interior angles of an octagon (8 sides)?",
    choices: ["900°", "1080°", "1260°", "1440°"], correct: 1,
    explanation: "(n−2)×180° = (8−2)×180° = 6×180° = 1080°. ✅",
    hint: "Use (n−2)×180°. An octagon has 8 sides.",
    solution: [
      { step: "Apply the formula", explanation: "Sum of interior angles = (n − 2) × 180°." },
      { step: "Substitute n = 8", explanation: "(8 − 2) × 180° = 6 × 180°." },
      { step: "Calculate", explanation: "6 × 180° = 1080°." },
      { step: "Memory check", explanation: "Triangle 180°, quadrilateral 360°, pentagon 540°, hexagon 720°, heptagon 900°, octagon 1080°." },
    ],
  },
  {
    id: 39, topic: "geometry", level: 3,
    question: "A cube has all faces painted red then cut into 27 equal small cubes. How many small cubes have exactly 2 red faces?",
    choices: ["6", "8", "12", "24"], correct: 2,
    explanation: "Edge pieces (not corners) have 2 painted faces. A 3×3×3 cube has 12 edges, each with 1 middle piece → 12 cubes. ✅",
    hint: "Think about where pieces come from: corners (3 faces), edges (2 faces), faces (1 face), inside (0 faces).",
    solution: [
      { step: "Categorise small cube positions", explanation: "In a 3×3×3 cube: corner pieces (8) touch 3 faces, edge pieces touch 2 faces, face-centre pieces touch 1 face, and the 1 core piece touches 0 faces." },
      { step: "Count the edges", explanation: "A cube has 12 edges. Each edge of the 3×3×3 cube has 3 small cubes: 2 corners + 1 middle. The middle piece on each edge has exactly 2 painted faces." },
      { step: "Multiply", explanation: "12 edges × 1 middle piece each = 12 small cubes with exactly 2 red faces." },
      { step: "Verify the total", explanation: "8 (corners) + 12 (edges) + 6 (face centres) + 1 (core) = 27. ✓" },
    ],
  },
  {
    id: 40, topic: "geometry", level: 3,
    question: "A right triangle has legs 7 and 24. What is its hypotenuse?",
    choices: ["23", "25", "26", "28"], correct: 1,
    explanation: "(7,24,25) is a Pythagorean triple! 7²+24²=49+576=625=25². ✅",
    hint: "This is one of the 4 key triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="40,110 200,110 40,20" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <rect x="40" y="100" width="10" height="10" fill="none" stroke="#4338ca" stroke-width="1.5"/>
  <text x="120" y="125" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">7</text>
  <text x="24" y="68" text-anchor="middle" font-size="13" fill="#15803d" font-weight="bold">24</text>
  <text x="135" y="55" font-size="13" fill="#dc2626" font-weight="bold">25</text>
</svg>`,
    solution: [
      { step: "Recognise the Pythagorean triple", explanation: "(7, 24, 25) is the fourth key triple to memorise." },
      { step: "State the hypotenuse", explanation: "Hypotenuse = 25." },
      { step: "Verify", explanation: "7² + 24² = 49 + 576 = 625 = 25². ✓" },
      { step: "All four key triples", explanation: "(3,4,5), (5,12,13), (8,15,17), (7,24,25). Knowing these is essential for Olympiad geometry." },
    ],
  },

  // ── GEOMETRY Extended (ids 125-136) ───────────────────────────────────────
  {
    id: 125, topic: "geometry", level: 1,
    question: "A rectangle has perimeter 28 cm and width 5 cm. What is its area?",
    choices: ["45 cm²", "65 cm²", "90 cm²", "140 cm²"], correct: 0,
    explanation: "Perimeter=2(l+w)=28 → l+w=14 → l=9. Area=9×5=45 cm². ✅",
    hint: "From perimeter find length: 2(l+5)=28 → l+5=14 → l=9. Then Area = l×w.",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0fdf4" rx="10"/>
  <rect x="30" y="30" width="145" height="70" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <text x="102" y="22" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">l = 9 cm</text>
  <text x="185" y="70" font-size="12" fill="#15803d" font-weight="bold">w = 5 cm</text>
  <text x="102" y="115" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">l = 9 cm</text>
  <text x="15" y="70" font-size="12" fill="#15803d" font-weight="bold">5</text>
</svg>`,
    solution: [
      { step: "Use the perimeter formula", explanation: "Perimeter = 2(l + w). Given: 2(l + 5) = 28." },
      { step: "Solve for the length", explanation: "l + 5 = 14, so l = 9 cm." },
      { step: "Calculate the area", explanation: "Area = l × w = 9 × 5 = 45 cm²." },
      { step: "Check", explanation: "Perimeter = 2(9 + 5) = 2 × 14 = 28 cm. ✓" },
    ],
  },
  {
    id: 126, topic: "geometry", level: 1,
    question: "What is the area of a circle with radius 7? (use π≈22/7)",
    choices: ["44", "154", "196", "308"], correct: 1,
    explanation: "Area = πr² = (22/7) × 7² = (22/7) × 49 = 22 × 7 = 154. ✅",
    hint: "Area = πr². With π=22/7 and r=7, you get a very clean calculation!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <circle cx="120" cy="65" r="52" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <line x1="120" y1="65" x2="172" y2="65" stroke="#dc2626" stroke-width="2"/>
  <circle cx="120" cy="65" r="3" fill="#dc2626"/>
  <text x="146" y="58" font-size="12" fill="#dc2626" font-weight="bold">r = 7</text>
  <text x="120" y="90" text-anchor="middle" font-size="11" fill="#4338ca">A = πr²</text>
</svg>`,
    solution: [
      { step: "Write the formula", explanation: "Area of a circle = πr²." },
      { step: "Substitute values", explanation: "Area = (22/7) × 7²  = (22/7) × 49." },
      { step: "Simplify", explanation: "49/7 = 7, so Area = 22 × 7 = 154." },
      { step: "Why 22/7?", explanation: "22/7 is a convenient approximation for π that cancels nicely when r is a multiple of 7." },
    ],
  },
  {
    id: 127, topic: "geometry", level: 1,
    question: "Two angles of a triangle are 45° and 75°. What is the third angle?",
    choices: ["50°", "55°", "60°", "70°"], correct: 2,
    explanation: "Angles sum to 180°. Third = 180 − 45 − 75 = 60°. ✅",
    hint: "The three angles of ANY triangle always add up to 180°.",
    solution: [
      { step: "Apply the triangle angle sum property", explanation: "The three interior angles of any triangle sum to 180°." },
      { step: "Subtract the known angles", explanation: "Third angle = 180° − 45° − 75°." },
      { step: "Calculate", explanation: "180 − 45 = 135; 135 − 75 = 60°." },
      { step: "Check", explanation: "45° + 75° + 60° = 180°. ✓" },
    ],
  },
  {
    id: 128, topic: "geometry", level: 2,
    question: "A right triangle has hypotenuse 26 and one leg 10. What is the other leg?",
    choices: ["20", "22", "24", "28"], correct: 2,
    explanation: "10² + b² = 26² → 100 + b² = 676 → b² = 576 → b = 24. (10,24,26) = 2×(5,12,13). ✅",
    hint: "Use the Pythagorean theorem: a²+b²=c². Or: is this a scaled Pythagorean triple?",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="40,110 205,110 40,20" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/>
  <rect x="40" y="100" width="10" height="10" fill="none" stroke="#4338ca" stroke-width="1.5"/>
  <text x="122" y="125" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">? = 24</text>
  <text x="24" y="68" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">10</text>
  <text x="138" y="52" font-size="12" fill="#dc2626" font-weight="bold">26</text>
</svg>`,
    solution: [
      { step: "Spot the scaled triple", explanation: "Hypotenuse 26 = 2 × 13, leg 10 = 2 × 5. This is 2 × (5, 12, 13)." },
      { step: "Find the missing leg", explanation: "Other leg = 2 × 12 = 24." },
      { step: "Verify with Pythagoras", explanation: "10² + 24² = 100 + 576 = 676 = 26². ✓" },
      { step: "Alternative approach", explanation: "Use a² + b² = c²: 10² + b² = 26² → b² = 676 − 100 = 576 → b = 24." },
    ],
  },
  {
    id: 129, topic: "geometry", level: 2,
    question: "A trapezoid has parallel sides of 8 and 12, and height 5. What is its area?",
    choices: ["50", "75", "100", "120"], correct: 0,
    explanation: "Area = ½(b₁+b₂)×h = ½(8+12)×5 = ½×20×5 = 50. ✅",
    hint: "Trapezoid area = ½ × (sum of parallel sides) × height.",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0fdf4" rx="10"/>
  <polygon points="50,100 190,100 170,30 70,30" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <line x1="120" y1="30" x2="120" y2="100" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="120" y="22" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">b₁ = 8</text>
  <text x="120" y="115" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">b₂ = 12</text>
  <text x="133" y="68" font-size="11" fill="#dc2626">h = 5</text>
  <rect x="116" y="96" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.2"/>
</svg>`,
    solution: [
      { step: "Recall the trapezoid area formula", explanation: "Area = ½ × (b₁ + b₂) × h, where b₁ and b₂ are the parallel sides and h is the height." },
      { step: "Substitute values", explanation: "Area = ½ × (8 + 12) × 5." },
      { step: "Simplify", explanation: "= ½ × 20 × 5 = ½ × 100 = 50." },
      { step: "Intuition", explanation: "A trapezoid's area is like a rectangle with width equal to the average of the two parallel sides: ((8+12)/2) × 5 = 10 × 5 = 50." },
    ],
  },
  {
    id: 130, topic: "geometry", level: 2,
    question: "A regular hexagon has side length 6. What is its perimeter?",
    choices: ["24", "30", "36", "42"], correct: 2,
    explanation: "A regular hexagon has 6 equal sides. Perimeter = 6 × 6 = 36. ✅",
    hint: "Regular means ALL sides are equal. How many sides does a hexagon have?",
    solution: [
      { step: "Understand 'regular'", explanation: "A regular polygon has all sides of equal length." },
      { step: "Count the sides", explanation: "A hexagon has 6 sides." },
      { step: "Calculate the perimeter", explanation: "Perimeter = number of sides × side length = 6 × 6 = 36." },
      { step: "General rule", explanation: "For any regular n-gon: Perimeter = n × side length." },
    ],
  },
  {
    id: 131, topic: "geometry", level: 2,
    question: "Two parallel lines are cut by a transversal. One angle is 65°. What is its alternate interior angle?",
    choices: ["25°", "65°", "115°", "125°"], correct: 1,
    explanation: "Alternate interior angles are EQUAL when lines are parallel. So 65°. ✅",
    hint: "Alternate interior angles (Z-angles) are equal for parallel lines.",
    solution: [
      { step: "Identify the angle relationship", explanation: "Alternate interior angles are formed on opposite sides of the transversal, between the two parallel lines." },
      { step: "Apply the parallel lines theorem", explanation: "When two lines are parallel, alternate interior angles are equal." },
      { step: "State the answer", explanation: "The alternate interior angle = 65°." },
      { step: "Distinguish from co-interior angles", explanation: "Co-interior (same-side interior) angles are supplementary, summing to 180°. Alternate interior angles are equal — do not confuse them." },
    ],
  },
  {
    id: 132, topic: "geometry", level: 3,
    question: "A cone has radius 3 and height 4. What is its slant height?",
    choices: ["4", "5", "6", "7"], correct: 1,
    explanation: "Slant height l = √(r²+h²) = √(9+16) = √25 = 5. That's the 3-4-5 triple! ✅",
    hint: "The radius, height, and slant height form a right triangle. Use Pythagoras!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <ellipse cx="120" cy="100" rx="55" ry="15" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5"/>
  <line x1="65" y1="100" x2="120" y2="20" stroke="#4338ca" stroke-width="2"/>
  <line x1="175" y1="100" x2="120" y2="20" stroke="#4338ca" stroke-width="2"/>
  <line x1="120" y1="20" x2="120" y2="100" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="120" y1="100" x2="175" y2="100" stroke="#15803d" stroke-width="2"/>
  <text x="127" y="62" font-size="11" fill="#dc2626" font-weight="bold">h=4</text>
  <text x="148" y="112" text-anchor="middle" font-size="11" fill="#15803d" font-weight="bold">r=3</text>
  <text x="160" y="58" font-size="11" fill="#4338ca" font-weight="bold">l=5</text>
  <rect x="116" y="96" width="8" height="8" fill="none" stroke="#dc2626" stroke-width="1.2"/>
</svg>`,
    solution: [
      { step: "Identify the right triangle", explanation: "The radius (r), height (h), and slant height (l) of a cone form a right triangle with l as the hypotenuse." },
      { step: "Apply the Pythagorean theorem", explanation: "l² = r² + h² = 3² + 4² = 9 + 16 = 25." },
      { step: "Take the square root", explanation: "l = √25 = 5." },
      { step: "Recognise the triple", explanation: "r = 3, h = 4, l = 5 — the classic (3, 4, 5) Pythagorean triple." },
    ],
  },
  {
    id: 133, topic: "geometry", level: 3,
    question: "A 3×4×5 rectangular box. What is the length of the space diagonal (corner to corner)?",
    choices: ["5√2", "5√2", "√50", "5√2"], correct: 0,
    explanation: "Space diagonal = √(3²+4²+5²) = √(9+16+25) = √50 = 5√2. ✅",
    hint: "3D diagonal formula: d = √(l²+w²+h²). Apply Pythagoras twice!",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0f4ff" rx="10"/>
  <polygon points="30,90 110,90 130,70 50,70" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.5"/>
  <polygon points="30,90 30,30 50,10 50,70" fill="#a5b4fc" stroke="#4338ca" stroke-width="1.5"/>
  <polygon points="50,10 130,10 130,70 50,70" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.5"/>
  <line x1="130" y1="10" x2="110" y2="90" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="50" y="105" font-size="11" fill="#4338ca" font-weight="bold">3</text>
  <text x="18" y="60" font-size="11" fill="#4338ca" font-weight="bold">4</text>
  <text x="88" y="65" font-size="11" fill="#4338ca" font-weight="bold">5</text>
  <text x="148" y="52" font-size="11" fill="#dc2626" font-weight="bold">d=5√2</text>
</svg>`,
    solution: [
      { step: "Recall the 3D diagonal formula", explanation: "For a box with dimensions l, w, h: space diagonal d = √(l² + w² + h²)." },
      { step: "Substitute", explanation: "d = √(3² + 4² + 5²) = √(9 + 16 + 25) = √50." },
      { step: "Simplify √50", explanation: "√50 = √(25 × 2) = 5√2." },
      { step: "Why this formula?", explanation: "Apply Pythagoras twice: first get the face diagonal √(3²+4²) = 5, then the space diagonal √(5²+5²) = √50 = 5√2." },
    ],
  },
  {
    id: 134, topic: "geometry", level: 3,
    question: "A large square has side 10. Four identical right triangles (legs 3 and 4) are cut from each corner. What is the remaining area?",
    choices: ["74", "76", "78", "80"], correct: 1,
    explanation: "Large area = 100. Each triangle area = ½×3×4=6. Four triangles = 24. Remaining = 100−24 = 76. ✅",
    hint: "Find the area of ONE triangle, multiply by 4, then subtract from the square's area.",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0fdf4" rx="10"/>
  <rect x="30" y="10" width="100" height="100" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  <polygon points="30,10 54,10 30,40" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <polygon points="130,10 106,10 130,40" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <polygon points="30,110 54,110 30,80" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <polygon points="130,110 106,110 130,80" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <text x="80" y="65" text-anchor="middle" font-size="11" fill="#15803d" font-weight="bold">Remaining</text>
  <text x="80" y="78" text-anchor="middle" font-size="11" fill="#15803d" font-weight="bold">area = 76</text>
  <text x="150" y="65" font-size="10" fill="#dc2626">4 red</text>
  <text x="150" y="78" font-size="10" fill="#dc2626">triangles</text>
  <text x="80" y="122" text-anchor="middle" font-size="11" fill="#15803d">side = 10</text>
</svg>`,
    solution: [
      { step: "Find the square's total area", explanation: "Area of large square = 10² = 100." },
      { step: "Find one triangle's area", explanation: "Each corner triangle has legs 3 and 4. Area = ½ × 3 × 4 = 6." },
      { step: "Find four triangles' total area", explanation: "4 × 6 = 24." },
      { step: "Subtract", explanation: "Remaining area = 100 − 24 = 76." },
    ],
  },
  {
    id: 135, topic: "geometry", level: 1,
    question: "What is the area of an equilateral triangle with side 6? (formula: (√3/4)×s²)",
    choices: ["9√3", "12√3", "15.57", "9"], correct: 0,
    explanation: "Area = (√3/4)×s² = (√3/4)×36 = 9√3. ✅",
    hint: "Formula for equilateral triangle: Area = (√3/4) × side².",
    figure: `<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <rect width="240" height="130" fill="#f0fdf4" rx="10"/>
  <polygon points="120,12 195,122 45,122" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <text x="120" y="8" text-anchor="middle" font-size="12" fill="#15803d" font-weight="bold">6</text>
  <text x="163" y="82" font-size="12" fill="#15803d" font-weight="bold">6</text>
  <text x="72" y="82" font-size="12" fill="#15803d" font-weight="bold">6</text>
  <text x="120" y="100" text-anchor="middle" font-size="11" fill="#15803d">A = (√3/4)×36 = 9√3</text>
</svg>`,
    solution: [
      { step: "Write the formula", explanation: "Area of equilateral triangle = (√3/4) × s², where s is the side length." },
      { step: "Substitute s = 6", explanation: "Area = (√3/4) × 6² = (√3/4) × 36." },
      { step: "Simplify", explanation: "36/4 = 9, so Area = 9√3." },
      { step: "Where does (√3/4) come from?", explanation: "An equilateral triangle with side s has height h = (√3/2)s. Area = ½ × s × (√3/2)s = (√3/4)s²." },
    ],
  },
  {
    id: 136, topic: "geometry", level: 2,
    question: "Each exterior angle of a regular polygon is 40°. How many sides does it have?",
    choices: ["7", "8", "9", "10"], correct: 2,
    explanation: "Exterior angles of any polygon sum to 360°. Sides = 360/40 = 9. ✅",
    hint: "Sum of all exterior angles of any convex polygon = 360°. Divide to find n.",
    solution: [
      { step: "Recall the exterior angle sum", explanation: "The exterior angles of any convex polygon always sum to 360°." },
      { step: "Divide by each exterior angle", explanation: "Number of sides = 360° ÷ 40° = 9." },
      { step: "Verify", explanation: "A regular 9-gon (nonagon) has exterior angles of 360°/9 = 40°. ✓" },
      { step: "The relationship between interior and exterior angles", explanation: "Each interior angle = 180° − 40° = 140°. Check: (9−2) × 180° / 9 = 7 × 180° / 9 = 140°. ✓" },
    ],
  },
];
