---
name: ui-quality
description: Build and review user interfaces that look intentional and work for everyone. Use when creating or changing a page, screen or component, or when asked to review UI, UX or accessibility. Covers design direction, the generic AI look, states, accessibility and frontend performance.
---

# ui-quality

A generated page is easy to spot. The same cards, the same gradient, the same copy. Make choices instead of taking defaults.

## Before building

- Name the subject, the audience and the one job of the screen.
- Reach for the design system and components of the project first. A house component beats a new one.
- Write a short plan. Four to six colors by hex, one or two typefaces with their roles, the layout in one sentence.
- Check the plan against the brief. If it would fit any other product just as well, it is a default. Change it.

## Avoid the generic look

- Identical rounded cards with the same soft shadow everywhere.
- Gradient washes and glow used as decoration.
- A label in capitals above every heading.
- One accent word in another color or style in each headline.
- Fade and slide on every section. One planned motion beats ten.
- Placeholder copy. Words are part of the design, so name things the way users do.

## Every screen handles

Loading, empty, error, partial and success states. Long text, missing images, a slow network. Narrow and wide viewports.

## Accessibility

- Semantic HTML first. Button, a, label, nav, main. Add ARIA only when HTML cannot say it.
- Everything works from the keyboard, with a visible focus.
- Text contrast of at least 4.5 to 1. Never use color alone to carry meaning.
- Labels on inputs, alt text on images, names on icon buttons.
- Respect the reduced motion setting.

## Performance

- Fetch in parallel instead of in a waterfall.
- Import what you use and load heavy parts on demand.
- Size images, set width and height, and lazy load below the fold.
- Measure re-renders before adding memoization.

## Review

Open it in a browser. See `verify-work`. Report each finding as `file:line`, what is wrong, and the fix.
