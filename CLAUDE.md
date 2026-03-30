# CLAUDE.md — Math Olympiad App

This file is the primary guide for Claude Code in this repository. Read it before making any changes.

## Project Overview

A Next.js math practice app for kids, focused on Math Olympiad preparation. Entry point: `src/app/math-olympiad/page.tsx`. The root route redirects there.

## Architecture

- `src/app/` — App Router routes and page entry points
- `src/components/` — UI components (topic detail, review, overlays, study plan)
- `src/hooks/` — Client-side stateful hooks (progress, streak)
- `src/lib/` — Domain logic, topic metadata, adaptive selection, question banks
- `src/lib/questions/` — Per-topic question files
- `src/content/skills/` — Human-readable skill reference docs

## Key Files

| File | Purpose |
|------|---------|
| `src/app/math-olympiad/page.tsx` | Main game state machine and screen switching |
| `src/lib/math-questions.ts` | Shared `Question`/`Topic` types + topic config |
| `src/lib/topic-detail.ts` | Teaching metadata: formulas, subtopics, traps, coaching |
| `src/lib/adaptive.ts` | Adaptive question selector + motivational messages |
| `src/lib/mathCoach.ts` | Coaching explanations derived from question data |
| `src/hooks/useProgress.ts` | localStorage progress (key: `math-olympiad-progress-v1`) |
| `src/hooks/useDailyStreak.ts` | Daily streak + goal tracking (key: `math-olympiad-streak-v1`) |
| `src/components/TopicDetailScreen.tsx` | Topic overview, formulas, subtopic UI |
| `src/components/QuestionReview.tsx` | Post-game answer review + coaching |
| `src/components/SolutionOverlay.tsx` | Step-by-step worked solution overlay |
| `src/components/FormulaVisualOverlay.tsx` | SVG diagram overlay for formulas |
| `src/components/FormulaStepsOverlay.tsx` | Walk-me-through step overlay |

## Data Models

See `DATA_FORMAT.md` for full field reference.

## Database

The app uses IndexedDB for robust client-side data storage. See `DATABASE.md` for details on the database schema and migration from localStorage.

## Dev Notes

- Dev server runs on port 3010 (`ports 3000-3002` occupied by other apps)
- If dev server won't start: delete `.next/dev/lock`
- TypeScript validation: `npx tsc --noEmit` — run before claiming complete
- No test suite yet

## Coding Rules

- Reuse `useProgress`, `getAdaptiveQuestions`, topic config, and shared question data — don't duplicate
- Keep question data in `src/lib/questions/`, shared metadata in `src/lib/`
- Do not change stored progress shape without updating `DATA_FORMAT.md`
- UI components stay focused; shared logic goes in `src/lib/`
- Educational data stays separate from UI logic
- Do not hardcode topic-specific behavior inside generic components if metadata can drive it

## Workflow

1. Read this file + relevant docs before writing code
2. Inspect current implementation before proposing changes
3. Make the minimum clean change that solves the problem
4. Run `npx tsc --noEmit` before claiming complete
5. Update `DATA_FORMAT.md` or `ARCHITECTURE.md` if structure/data changes
