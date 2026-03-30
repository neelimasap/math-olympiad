# Historical Plan: 2026-03-10 UI Refactor And Question Split

Status: completed in part and no longer a source of truth for current implementation decisions.

## Why This File Still Exists

This note records a previous refactor direction:

- splitting the large question file into topic files
- moving math app UI toward shared UI components
- cleaning up the topic detail and review flows

Some of that work has already happened. Some recommendations here are now outdated because the product direction changed afterward.

## What Is Still True

- Question content is now split across `src/lib/questions/`
- Shared app logic still belongs in `src/lib/`
- Topic detail, review, and play flows remain the main feature surfaces

## What Is Outdated

- Tool-specific instructions aimed at a particular assistant
- Commit-by-commit checklists as if the work is still pending
- UI replacement guidance that does not match the current product styling
- Any assumption that this plan overrides the root documentation files

## Current Source Of Truth

Use the root docs instead:

1. [../../AI_START_HERE.md](../../AI_START_HERE.md)
2. [../../SUPERPOWERS.md](../../SUPERPOWERS.md)
3. [../../ARCHITECTURE.md](../../ARCHITECTURE.md)
4. [../../DATA_FORMAT.md](../../DATA_FORMAT.md)
5. [../../TASKS.md](../../TASKS.md)

## Useful Follow-Up Themes

- keep beginner content more fifth-grade friendly at level 1
- make exploration controls obviously interactive
- keep explanation systems reusable across play and review
- document any data model changes before implementing them
