# Motion review

How to review motion in a diff or a live screen, the tells to look for, how to feel-check by hand, and when to block.

Keywords: motion review, animation review, animation audit, transition review, easing review, reduced motion check, feel check, hover gate, ease-in, scale(0), transition all, will-change, animations panel, 모션 리뷰, 애니메이션 리뷰, 애니메이션 점검, 동작 줄이기 확인, 트랜지션 검토

## Reviewing a motion diff

For a diff, take only the motion hunks: transitions, keyframes, transforms, `:hover` rules, motion media queries and motion library calls. If there are none, approve and stop. Read the whole file for each hunk to see what opens the motion and how often. Walk the motion table in [motion-principles.md](motion-principles.md) over each one.

Report one table with three columns. Before (the `file:line`, the tell and the code as written), After (the exact fix), and Why (what the user feels). Group rows as feel-breaking, noticeable and polish, then note what already follows the rules. Block while a feel-breaking row stands, meaning a gate, origin, curve, duration, interruption, reduced motion or pointer break. Otherwise approve.

Look for each of these. The tell names are short labels to put in a finding so the same problem gets the same name every time.

| Tell | What it looks like | Fix |
|---|---|---|
| `motion-on-high-frequency` | Open or close animation on a command palette, shortcut menu or list navigation | Make it instant |
| `ease-in-ui` | `ease-in` or an ease-in curve on a UI transition | A strong ease-out |
| `scale-zero-entrance` | An entrance from `scale(0)` | `scale(0.95)` with opacity 0 |
| `popover-center-origin` | A popover, menu or tooltip scaling from its own center | `transform-origin` at the trigger |
| `keyframes-rapid-trigger` | Keyframes on a toast, toggle or anything fired twice a second | A transition or spring that retargets |
| `ungated-hover-motion` | Hover motion with no hover and fine pointer query | Move it under the query |
| `slow-ui-duration` | A control transition over 300 ms | 150 to 250 ms. Dialogs, drawers, sheets and toasts are excepted |
| `layout-transition` | `transition: all`, or animated width, height, top or left | List properties, use transform and opacity |
| `spacing-transition` | Transitioned margin or padding | `transform` |
| `static-will-change` | `will-change` declared always or on a broad selector | Only during active animation |
| `continuous-blur-animation` | `blur()` or `backdrop-filter` in an infinite animation | Static blur, animate opacity or transform |
| `bounce-easing` | Overshoot or bounce on UI state, a control point above 1 | Exponential ease-out |
| `hover-tells` | Same lift on every card, two effects on one element, image scale on hover, hover on inert things | One signal per element, on the container |
| `focus-ring-fade` | A focus ring that fades in | Exclude outline and box-shadow from the transition |
| `tooltip-focus-delay` | A tooltip with the same delay on focus as on hover | No delay on focus |
| `autorotate-no-pause` | Auto-rotating content without pause on hover and focus | Pause on both, and a pause control past five seconds |
| `missing-reduced-motion` | Keyframes or transform transitions with no reduced motion branch | Add one |
| `content-hidden-at-rest` | A reveal class that hides content until script runs | Visible by default, hide only from script, or use `@starting-style` |
| `scroll-listener` | A scroll event listener driving motion | `IntersectionObserver`, or read scroll inside `requestAnimationFrame` |
| `pulsing-dot`, `blinking-cursor`, `marquee` | Endless pulse beside a live label, a blinking caret, a scrolling logo row on a shipped page | Remove. These belong only in showcase loops |

## Find the tells fast

A first pass with grep finds most of the mechanical tells. It flags `transition: all`, ease-in that is not ease-in-out, `scale(0)`, every `will-change`, every infinite animation, and cubic-bezier curves with a control value above 1.

```bash
grep -rnE "transition:[^;]*\ball\b|ease-in([^-]|$)|scale\(0\)|will-change|infinite|cubic-bezier\([^)]*[^0-9.]1\.[0-9]" \
  --include=*.css --include=*.scss --include=*.tsx --include=*.jsx --include=*.vue src
```

The pattern was run against a sample stylesheet in the lab and matched each of those tells while leaving `ease-in-out` alone. It cannot judge the rest. Hover rules outside a hover media query, popovers scaling from their center, keyframes on rapid triggers, durations on controls and motion on high frequency actions all need a person reading the code with the motion table in mind. Tailwind utilities (`ease-in`, `scale-0`, `transition-all`, `will-change-transform`, `animate-*`) need their own search.

## Feel check by hand

Numbers in code do not tell you how motion feels. Do this for each animated piece before approving it.

1. Slow it down. In Chrome DevTools, open the Animations panel (from the More tools menu) and set the playback speed to 10 percent. Watch the origin, the curve and whether anything overshoots, pops or ghosts.
2. Trigger it five times fast. A menu or toast that restarts from zero instead of reversing from where it is uses keyframes where it needs a transition.
3. Use it with the keyboard only. Motion must never delay focus, and focus rings must appear at once.
4. Turn on reduced motion. In DevTools, the Rendering panel can emulate `prefers-reduced-motion: reduce`. In a Playwright script, create the context with `reducedMotion: 'reduce'`, which the lab used for every reduced motion check in these files. Nothing should move or scale, and all content should be visible.
5. On a touch device or touch emulation, tap things that have hover effects. A hover state that sticks after a tap means the hover rule is not gated.
6. Scroll the page fast and slowly. Reveals should never leave content hidden, and nothing should jump when an animation ends.

## Motion in a design audit

In a full design audit, motion is one graded category. It is a small share of the score, but a missing reduced motion branch or content hidden behind animation is a high impact finding. A page fails the category when every section has the same entrance, everything has a hover effect, or content waits on animation timing.

## Report

Write each finding as `file:line`, the tell, the code as written, the exact fix, and what the user feels. Group by feel-breaking, noticeable and polish. End with the verdict, block or approve, and list what you could not feel-check yourself, such as a real phone.

## Related

- [motion-principles.md](motion-principles.md), motion table, the rules each finding is judged against.
- [design-audit-checklist.md](design-audit-checklist.md), design audit, the other categories graded with motion.
- [design-review-live-audit.md](design-review-live-audit.md), live audit, where the motion pass fits in a screen review.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), reduced motion, testing it with the rest of accessibility.
- [view-transitions-nextjs-and-troubleshooting.md](view-transitions-nextjs-and-troubleshooting.md), animation bugs, when the motion under review is a view transition.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui diff review, the wider review a motion pass sits in.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser checks, running the feel check in a real browser.
