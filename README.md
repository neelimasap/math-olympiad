# Math Olympiad Practice App

A Next.js application centered on an interactive math practice experience at `src/app/math-olympiad/page.tsx`.

## Documentation

- [CLAUDE.md](./CLAUDE.md) — Claude Code instructions and coding rules
- [ARCHITECTURE.md](./ARCHITECTURE.md) — App structure and key files
- [DATA_FORMAT.md](./DATA_FORMAT.md) — Data model reference
- [TASKS.md](./TASKS.md) — Task workflow guide

## Current App Focus

The main user flow currently includes:

- topic selection
- topic detail exploration
- adaptive question sessions
- result review with coaching explanations
- local progress tracking

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Lucide React

## Getting Started

Run the development server:

```bash
npm run dev
```

On Windows PowerShell systems where `npm.ps1` is blocked, use:

```bash
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

Run lint:

```bash
npm run lint
```

If PowerShell blocks `npm.ps1`, use:

```bash
npm.cmd run lint
```

## Project Structure

```text
repo/
  CLAUDE.md        ← Claude Code instructions
  ARCHITECTURE.md  ← App structure
  DATA_FORMAT.md   ← Data model reference
  TASKS.md         ← Task workflow guide
  README.md
  docs/plans/      ← Historical implementation plans
  src/
```

## Notes

- Educational content and progression rules live under `src/lib/`
- Feature UI lives under `src/components/`
- App routes live under `src/app/`
- Progress is stored locally in the browser
