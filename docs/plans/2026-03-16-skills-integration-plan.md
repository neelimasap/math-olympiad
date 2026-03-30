# Skills Integration Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Surface the 6 skill `.md` files in the app as a browsable Skills Library and an in-game reference button.

**Architecture:** Skill files are imported as raw strings via Next.js's `?raw` loader suffix and parsed into structured objects at module load time. A shared `SkillSheet` modal renders the content. The modal is opened from both the home screen Skills Library page and the in-game HUD.

**Tech Stack:** Next.js App Router, TypeScript strict, Tailwind CSS, Lucide icons. No new dependencies.

---

### Task 1: Parse skill `.md` files into structured data

**Files:**
- Create: `src/lib/skills.ts`

The `.md` files follow a consistent heading structure. We parse them by splitting on `## ` and extracting each section's text body.

**Step 1: Create the file**

```ts
// src/lib/skills.ts
import type { Topic } from "@/lib/math-questions";

// Raw imports — Next.js bundler supports the ?raw suffix natively
import numberTheoryRaw from "@/content/skills/number-theory.md?raw";
import fractionsRaw from "@/content/skills/fractions.md?raw";
import geometryRaw from "@/content/skills/geometry.md?raw";
import patternsRaw from "@/content/skills/patterns.md?raw";
import countingRaw from "@/content/skills/counting.md?raw";
import strategiesRaw from "@/content/skills/strategies.md?raw";

export interface ParsedSkill {
  subtopics: string;       // comma-separated list from ## Subtopics
  formulas: string;        // raw text block under ## Key Formulas
  traps: string[];         // bullet items under ## Common Traps
  strategy: string;        // text under ## Boss Level Strategy
  tips: string[];          // numbered items under ## Practice Tips
}

function parseSkill(raw: string): ParsedSkill {
  // Split on level-2 headings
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
    formulas: sections["Key Formulas"] ?? "",
    traps,
    strategy: sections["Boss Level Strategy"] ?? "",
    tips,
  };
}

export const SKILLS_MAP: Record<Topic, ParsedSkill> = {
  "number-theory": parseSkill(numberTheoryRaw),
  fractions: parseSkill(fractionsRaw),
  geometry: parseSkill(geometryRaw),
  patterns: parseSkill(patternsRaw),
  counting: parseSkill(countingRaw),
  strategies: parseSkill(strategiesRaw),
};

export function getSkill(topic: Topic): ParsedSkill {
  return SKILLS_MAP[topic];
}
```

**Step 2: Check TypeScript — `?raw` imports need a declaration**

Next.js does NOT support `?raw` out of the box. Instead use `fs/promises` at build time, OR (simpler) just import the files normally as modules that export a string. The easiest zero-config approach: **inline the raw strings as template literals inside `skills.ts`** rather than importing `.md` files.

Update the plan: skip `?raw` imports entirely. Instead, copy the content of each `.md` file as a template literal constant in `skills.ts`. This avoids any bundler config.

**Revised Step 1 — actual file to create:**

```ts
// src/lib/skills.ts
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
    formulas: sections["Key Formulas"] ?? "",
    traps,
    strategy: sections["Boss Level Strategy"] ?? "",
    tips,
  };
}

// Each RAW_* constant is the verbatim content of the corresponding .md file.
// Keeping them here avoids bundler config for ?raw imports.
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

// (Remaining raw strings are read from the .md files and inlined below in Task 2)

export const SKILLS_MAP: Record<Topic, ParsedSkill> = {
  "number-theory": parseSkill(RAW_NUMBER_THEORY),
  fractions: parseSkill(""),   // filled in Task 2
  geometry: parseSkill(""),
  patterns: parseSkill(""),
  counting: parseSkill(""),
  strategies: parseSkill(""),
};

export function getSkill(topic: Topic): ParsedSkill {
  return SKILLS_MAP[topic];
}
```

**Step 3: Run TypeScript check**

```bash
cd c:/Users/opera/math-olympiad && npx tsc --noEmit
```

Expected: no errors related to `skills.ts`.

**Step 4: Commit**

```bash
git add src/lib/skills.ts
git commit -m "feat: add skills.ts with md parser and SKILLS_MAP"
```

---

### Task 2: Inline remaining 5 skill files into skills.ts

**Files:**
- Modify: `src/lib/skills.ts`
- Read: `src/content/skills/fractions.md`, `geometry.md`, `patterns.md`, `counting.md`, `strategies.md`

**Step 1: Read each remaining `.md` file**

Use the Read tool on each file and copy the content verbatim into a template literal constant in `skills.ts`, following the same pattern as `RAW_NUMBER_THEORY`.

Add constants:
- `RAW_FRACTIONS`
- `RAW_GEOMETRY`
- `RAW_PATTERNS`
- `RAW_COUNTING`
- `RAW_STRATEGIES`

**Step 2: Update `SKILLS_MAP` to use the new constants**

```ts
export const SKILLS_MAP: Record<Topic, ParsedSkill> = {
  "number-theory": parseSkill(RAW_NUMBER_THEORY),
  fractions: parseSkill(RAW_FRACTIONS),
  geometry: parseSkill(RAW_GEOMETRY),
  patterns: parseSkill(RAW_PATTERNS),
  counting: parseSkill(RAW_COUNTING),
  strategies: parseSkill(RAW_STRATEGIES),
};
```

**Step 3: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 4: Commit**

```bash
git add src/lib/skills.ts
git commit -m "feat: inline all 6 skill md files into SKILLS_MAP"
```

---

### Task 3: Build the SkillSheet modal component

**Files:**
- Create: `src/components/SkillSheet.tsx`

This modal mirrors the pattern in `src/components/ReferenceSheet.tsx` (fixed inset overlay, white card, gradient header, close button). It renders the `ParsedSkill` data.

**Step 1: Create the component**

```tsx
// src/components/SkillSheet.tsx
"use client";

import { topicConfig, type Topic } from "@/lib/math-questions";
import { getSkill } from "@/lib/skills";

export default function SkillSheet({ topic, onClose }: { topic: Topic; onClose: () => void }) {
  const skill = getSkill(topic);
  const cfg = topicConfig[topic];

  // Render the formulas section: it's a markdown table — just render as
  // pre-formatted text with a monospace font. No parser needed.
  const formulaLines = skill.formulas
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("|---")); // drop separator row

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4">
      <div className="my-4 w-full max-w-lg rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className={`rounded-t-3xl bg-gradient-to-r ${cfg.gradient} p-5 text-white`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-1 text-3xl">{cfg.emoji}</div>
              <h2 className="text-xl font-black">{cfg.name}</h2>
              <p className="mt-0.5 text-sm text-white/70">Skill Reference</p>
            </div>
            <button onClick={onClose} className="text-2xl font-bold text-white/70 hover:text-white">
              ✕
            </button>
          </div>
          {skill.subtopics && (
            <p className="mt-3 text-xs text-white/70">{skill.subtopics}</p>
          )}
        </div>

        <div className="space-y-5 p-5">
          {/* Formulas */}
          {formulaLines.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">📐 Key Formulas</h3>
              <div className="space-y-1.5">
                {formulaLines.map((line, i) => {
                  // Table rows look like: | label | value |
                  const cells = line
                    .split("|")
                    .map((c) => c.trim())
                    .filter(Boolean);
                  if (cells.length >= 2) {
                    return (
                      <div key={i} className="flex flex-col rounded-xl bg-blue-50 px-3 py-2">
                        <span className="text-xs font-bold text-blue-600">{cells[0]}</span>
                        <span className="mt-0.5 font-mono text-sm text-gray-800">{cells[1]}</span>
                      </div>
                    );
                  }
                  return (
                    <div key={i} className="rounded-xl bg-blue-50 px-3 py-2 font-mono text-sm text-gray-800">
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Common Traps */}
          {skill.traps.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">⚠️ Common Traps</h3>
              <ul className="space-y-1">
                {skill.traps.map((trap, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="mt-0.5 flex-shrink-0 text-red-400">!</span>
                    {/* Render **bold** markers as bold */}
                    <span dangerouslySetInnerHTML={{ __html: trap.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Boss Level Strategy */}
          {skill.strategy && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">👾 Boss Level Strategy</h3>
              <div className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm text-gray-700">
                {skill.strategy}
              </div>
            </div>
          )}

          {/* Practice Tips */}
          {skill.tips.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-black uppercase tracking-wide text-gray-800">💡 Practice Tips</h3>
              <ol className="space-y-1">
                {skill.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="flex-shrink-0 font-bold text-yellow-500">{i + 1}.</span>
                    {tip}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="px-5 pb-5">
          <button
            onClick={onClose}
            className={`w-full rounded-2xl bg-gradient-to-r ${cfg.gradient} py-3 font-bold text-white`}
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
```

**Step 2: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/components/SkillSheet.tsx
git commit -m "feat: add SkillSheet modal component"
```

---

### Task 4: Build the Skills Library page

**Files:**
- Create: `src/app/math-olympiad/skills/page.tsx`

A page with 6 topic cards. Clicking a card opens the `SkillSheet` modal.

**Step 1: Create the page**

```tsx
// src/app/math-olympiad/skills/page.tsx
"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { topicConfig, type Topic } from "@/lib/math-questions";
import SkillSheet from "@/components/SkillSheet";

const TOPICS = Object.keys(topicConfig) as Topic[];

export default function SkillsPage() {
  const router = useRouter();
  const [openTopic, setOpenTopic] = useState<Topic | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3">
        <button onClick={() => router.back()} className="text-gray-600 transition-colors hover:text-gray-900">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-lg font-black text-gray-800">Skills Library</h1>
      </div>

      <div className="mx-auto max-w-2xl p-4">
        <p className="mb-4 text-sm text-gray-500">
          Tap any topic to study formulas, traps, and strategies before you play.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TOPICS.map((topic) => {
            const cfg = topicConfig[topic];
            return (
              <button
                key={topic}
                onClick={() => setOpenTopic(topic)}
                className={`group rounded-[1.5rem] border-2 border-white/20 bg-gradient-to-br ${cfg.gradient} p-4 text-left shadow-xl transition-all duration-200 hover:scale-105 active:scale-95`}
              >
                <div className="mb-1 text-3xl">{cfg.emoji}</div>
                <div className="text-sm font-bold leading-tight text-white">{cfg.name}</div>
                <div className="mt-2 rounded-2xl bg-white/10 px-2 py-1 text-[11px] text-white/80">
                  Tap to study
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {openTopic && (
        <SkillSheet topic={openTopic} onClose={() => setOpenTopic(null)} />
      )}
    </div>
  );
}
```

**Step 2: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 3: Commit**

```bash
git add src/app/math-olympiad/skills/page.tsx
git commit -m "feat: add Skills Library page at /math-olympiad/skills"
```

---

### Task 5: Add Skills button to home screen + in-game HUD button

**Files:**
- Modify: `src/app/math-olympiad/page.tsx`

Two changes in one file:

**Change A — Home screen:** Add a "Skills Library" button next to the existing "8-Week Study Plan" button (line ~415). Add `"skills"` to `GameState` type OR use `router.push("/math-olympiad/skills")`. The simpler approach is `router.push` — no new game state needed.

**Change B — In-game HUD:** Add a `BookOpen` button (already imported) that opens `SkillSheet` for `filter` (the current topic). For `"mixed"` mode show nothing (or skip the button).

**Step 1: Add state for in-game skill sheet**

In the component's state declarations (around line 100), add:
```ts
const [showSkillSheet, setShowSkillSheet] = useState(false);
```

**Step 2: Add `useRouter` import**

```ts
import { useRouter } from "next/navigation";
```

And inside the component:
```ts
const router = useRouter();
```

**Step 3: Add SkillSheet import**

```ts
import SkillSheet from "@/components/SkillSheet";
```

**Step 4: Home screen — add Skills Library button**

Find the existing button block at line ~415:
```tsx
<div className="mt-4 flex gap-3">
  <button
    onClick={() => setGameState("study-plan")}
    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 py-3 font-bold text-white transition-all hover:bg-white/20"
  >
    <BookOpen className="h-5 w-5" />
    8-Week Study Plan
  </button>
```

Add a second button after it (before the reset button):
```tsx
  <button
    onClick={() => router.push("/math-olympiad/skills")}
    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 py-3 font-bold text-white transition-all hover:bg-white/20"
  >
    <FileText className="h-5 w-5" />
    Skills Library
  </button>
```

`FileText` is already imported in the component.

**Step 5: In-game HUD — add BookOpen button**

Find the playing state HUD. Look for the timer row or lives row. Add a small icon button:
```tsx
{filter !== "mixed" && (
  <button
    onClick={() => setShowSkillSheet(true)}
    className="rounded-xl bg-white/10 p-2 text-white/70 hover:bg-white/20 hover:text-white"
    title="Open skill reference"
  >
    <BookOpen className="h-5 w-5" />
  </button>
)}
```

**Step 6: Render SkillSheet overlay when open**

At the bottom of the playing JSX (before the closing `</div>`):
```tsx
{showSkillSheet && filter !== "mixed" && (
  <SkillSheet topic={filter} onClose={() => setShowSkillSheet(false)} />
)}
```

**Step 7: TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

**Step 8: Commit**

```bash
git add src/app/math-olympiad/page.tsx
git commit -m "feat: add Skills Library button on home + in-game skill sheet button"
```

---

### Task 6: Final verification

**Step 1: Full TypeScript check**

```bash
cd c:/Users/opera/math-olympiad && npx tsc --noEmit
```

Expected: 0 errors.

**Step 2: Start dev server and manually verify**

```bash
# Dev server runs on port 3010 (3000-3002 are taken)
npx next dev -p 3010
```

Checklist:
- [ ] Home screen has "Skills Library" button
- [ ] Skills Library page loads at `/math-olympiad/skills`
- [ ] Each topic card opens a SkillSheet modal with formulas, traps, strategy, tips
- [ ] Modal close button works
- [ ] Start a single-topic game → BookOpen button visible in HUD
- [ ] Clicking BookOpen opens correct topic's SkillSheet
- [ ] Mixed mode → no BookOpen button shown
- [ ] No console errors

**Step 3: Commit if any fixes were needed**

```bash
git add -p
git commit -m "fix: skills integration edge cases"
```
