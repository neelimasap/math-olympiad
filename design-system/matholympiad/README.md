# Math Olympiad Design System Usage

This directory contains the design system specifically for the Math Olympiad application.

## How to Use

1. **Colors**: Use CSS variables like `var(--color-primary)`, `var(--color-cta)`, etc.
2. **Fonts**: Use `font-baloo` for headings and `font-comic-neue` for body text
3. **Spacing**: Use spacing variables like `var(--space-md)`, `var(--space-lg)`, etc.
4. **Shadows**: Use shadow variables like `var(--shadow-md)`, `var(--shadow-lg)`, etc.

## Page-Specific Rules

When building specific pages, check `design-system/pages/[page-name].md` first.
If no page-specific file exists, follow the rules in `MASTER.md`.

## Components

For component styling, reference the specs in `MASTER.md` for buttons, cards, and other elements.

## Important

- This design system is specific to the Math Olympiad app
- Do not use generic UI/UX skills or global design systems
- All styling should follow the kid-friendly, educational aesthetic defined here