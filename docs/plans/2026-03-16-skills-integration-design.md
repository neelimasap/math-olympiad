# Skills Integration Design

**Date:** 2026-03-16
**Status:** Approved

## Problem

Six skill reference `.md` files exist in `src/content/skills/` but are not surfaced anywhere in the app. Students have no way to study formulas/traps before practicing, and there is no in-game reference while answering questions.

## Goal

1. A browsable **Skills Library** where students can study any topic's reference sheet.
2. An **in-game skill button** that opens the relevant reference sheet while playing.

## Approach

Parse `.md` files at runtime using Next.js `?raw` imports. The skill files remain the single source of truth — no duplication, no build step.

## Architecture

### New files
- `src/lib/skills.ts` — imports all 6 `.md` files as raw strings, parses them into `ParsedSkill` objects, exports `getSkill(topic)` and `SKILLS_MAP`
- `src/components/SkillSheet.tsx` — modal component rendering three sections (Formulas, Traps, Strategy), shared by both surfaces
- `src/app/math-olympiad/skills/page.tsx` — Skills Library page: 6 topic cards, click → SkillSheet modal

### Modified files
- `src/app/math-olympiad/page.tsx` — add "Skills" button on home screen; add BookOpen in-game HUD button that opens SkillSheet for current topic

## Data Flow

```
src/content/skills/*.md
  ↓ import ?raw
src/lib/skills.ts → parseSkill() → { formulas, traps, strategy }
                  → SKILLS_MAP: Record<Topic, ParsedSkill>
                  → getSkill(topic): ParsedSkill
  ↓
SkillSheet.tsx
  ↓ used by
├── skills/page.tsx  (library)
└── page.tsx game HUD  (in-game button)
```

### Markdown parser

Split raw string on `## ` headings. Extract text under:
- `Key Formulas` → formulas section
- `Common Traps` → traps section
- Last section (Boss Level Strategy / Strategy) → strategy section

No external markdown parser dependency needed.

## UI

### SkillSheet modal
- Reuses existing ReferenceSheet modal pattern
- Three sections: Formulas (table), Common Traps (bullets), Strategy
- Rendered as pre-formatted text (split on `\n`)
- Close button top-right

### Skills Library (`/math-olympiad/skills`)
- Grid of 6 topic cards matching existing topic card style
- Click → SkillSheet modal
- Linked from home screen via new "Skills" button

### In-game HUD button
- `BookOpen` icon (already imported) added to timer/lives row
- Visible only during `playing` state
- Opens SkillSheet for current topic; for Mixed mode shows a topic selector or first topic

## Constraints
- No new npm dependencies
- TypeScript strict — run `npx tsc --noEmit` before completion
- Follow existing component patterns (Tailwind, Lucide icons, modal overlay style)
