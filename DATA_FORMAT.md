# DATA_FORMAT.md

## Question Model

Questions use the shared `Question` type from `src/lib/math-questions.ts`.

Fields:

- `id: number`
- `topic: Topic`
- `level: 1 | 2 | 3`
- `question: string`
- `choices: string[]`
- `correct: number`
- `explanation: string`
- `hint: string`
- `figure?: string` — optional inline SVG string rendered above the question
- `solution?: SolutionStep[]` — optional authored worked-solution steps

`SolutionStep` fields:
- `step: string` — step title
- `explanation: string` — step body text

## Topic Model

Topics are defined in `src/lib/math-questions.ts`:

- `number-theory`
- `fractions`
- `geometry`
- `patterns`
- `counting`
- `strategies`

## Topic Detail Model

Topic teaching content in `src/lib/topic-detail.ts`:

`FormulaGuide` fields:
- `idea` — plain-English concept
- `pictureIt` — visual analogy text
- `visual?` — SVG string for the formula diagram overlay
- `howToUse` — usage guidance
- `tryOne` — sample problem text
- `steps?` — `FormulaStep[]` for the walk-me-through overlay
- `why?` — kid-friendly explanation of why the formula is true

`FormulaStep` fields:
- `title: string`
- `content: string`
- `visual?: string` — optional per-step SVG

`SubtopicGuide` fields:
- `icon`
- `kidSummary`
- `pictureIt`
- `firstStep`
- `miniExample`
- `whenToUse`
- `watchFor`

## Progress Model

Stored client-side by `src/hooks/useProgress.ts`.

Storage key: `math-olympiad-progress-v1`

Per-topic fields:
- `attempted`
- `correct`
- `currentLevel`
- `unlockedLevel2`
- `unlockedLevel3`
- `lastPlayed`

## Streak Model

Stored client-side by `src/hooks/useDailyStreak.ts`.

Storage key: `math-olympiad-streak-v1`

Fields:
- `currentStreak` — consecutive days goal was met
- `longestStreak`
- `todayCount` — questions answered today
- `lastActiveDate` — ISO date string
- `goalMetToday` — boolean
- `milestonesHit` — number[] (milestones: 3, 7, 14, 30 days)

Daily goal: 10 questions.

## Data Rules

- Keep question IDs stable once used (1–55 original, 100+ extended)
- Add new content in topic question files, not inline in page components
- If the progress shape changes, update this file and storage strategy
- If level semantics change, update both this file and adaptive logic
