# TASKS.md

## Default Task Workflow

When working in this repository:

1. Read `CLAUDE.md` and the relevant root docs.
2. Identify whether the request is:
   - UI behavior
   - educational content
   - adaptive difficulty / progression
   - documentation
   - cleanup / refactor
3. Inspect the current implementation before proposing a change.
4. Reuse existing files and patterns.
5. Validate the affected files.
6. Update docs when structure or behavior changes.

## Common Task Mapping

### UI changes

- Start with `src/app/math-olympiad/page.tsx`
- Then inspect the related component in `src/components/`

### Question or explanation changes

- Start with `src/lib/questions/`
- Then inspect `src/lib/mathCoach.ts`, `src/lib/topic-detail.ts`, and `src/lib/adaptive.ts`

### Progress or unlock changes

- Start with `src/hooks/useProgress.ts`
- Then inspect `src/lib/adaptive.ts`

### Documentation or repo workflow changes

- Update the root Markdown files first
- Then make sure `README.md` reflects the same rules

## Current Cleanup Priorities

- Keep the root documentation accurate
- Keep level 1 content easier and more grade-appropriate than level 2
- Keep topic exploration controls clearly interactive
- Avoid leaving generic boilerplate docs when project-specific docs exist
