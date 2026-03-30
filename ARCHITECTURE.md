# ARCHITECTURE.md

## Overview

Next.js App Router app. The current product focus is the math practice experience at `src/app/math-olympiad/page.tsx`. The root route redirects there from `src/app/page.tsx`.

## Main Areas

- `src/app/` — App routes and page entry points
- `src/components/` — UI building blocks and feature components
- `src/hooks/` — Stateful client-side hooks
- `src/lib/` — Domain logic, topic metadata, adaptive selection, question banks
- `src/lib/questions/` — Per-topic question bank files
- `src/content/skills/` — Supplemental skill reference content
- `docs/plans/` — Historical implementation plans

## Math Olympiad Flow

1. Home screen (topic grid + streak banner)
2. Topic detail screen — formulas, subtopic exploration, formula overlays
3. Playing state — adaptive question session with figure support
4. Result screen
5. Review / explanation flow — per-question coaching + worked solutions

## Key Runtime Dependencies

- `src/app/math-olympiad/page.tsx` — Main game state machine and screen switching
- `src/components/TopicDetailScreen.tsx` — Topic overview, formulas, subtopic UI
- `src/components/QuestionReview.tsx` — Post-game answer review and coaching
- `src/components/SolutionOverlay.tsx` — Step-by-step worked solution overlay (wrong answers)
- `src/components/FormulaVisualOverlay.tsx` — SVG diagram modal for formula "Picture it"
- `src/components/FormulaStepsOverlay.tsx` — Walk-me-through step overlay for formulas
- `src/hooks/useProgress.ts` — localStorage-backed progress and unlock state
- `src/hooks/useDailyStreak.ts` — Daily streak, goal tracking, milestone celebrations
- `src/lib/adaptive.ts` — Question selection and level progression messaging
- `src/lib/math-questions.ts` — Shared types (`Question`, `Topic`, `SolutionStep`) and topic config
- `src/lib/questions/` — Per-topic question banks
- `src/lib/topic-detail.ts` — Topic teaching metadata, formula guides, subtopic guidance
- `src/lib/mathCoach.ts` — Coaching explanations derived from question data

## Architectural Rules

- Keep educational data separate from UI logic
- Keep shared explanation or selection logic in `src/lib/`
- Do not hardcode topic-specific behavior inside generic components if metadata can drive it
- Prefer extending question banks or metadata files over bloating page components
