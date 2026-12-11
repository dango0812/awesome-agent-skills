# Motion principles

When interface motion earns its place, and how to pick its timing, easing, origin and reduced motion version, then review it.

Keywords: motion design, ui animation, transition, easing, cubic-bezier, duration, timing, choreography, stagger, prefers-reduced-motion, reduced motion, spring, hover, micro-interaction, transform-origin, starting-style, motion review, motion table, 모션, 애니메이션, 트랜지션, 이징, 모션 디자인, 마이크로 인터랙션, 동작 줄이기, 애니메이션 리뷰

## Pick the context first

Motion is judged differently by where it lives. Decide which of these you are in before writing any.

| Context | What it is | Budget |
|---|---|---|
| Product | A component people use in an app, such as a menu, popover, toggle, dialog, toast or drawer | The motion table below decides, its gate row first |
| Website | A marketing or content page | One authored motion moment per page. Pick the one section whose visual most needs explaining, and ask before animating a second |
| Showcase | A finished design turned into a looping video or `GIF` | The motion is the content, so every visual gets a story. See [motion-showcase-loops.md](motion-showcase-loops.md) |
| Cinematic experience | A brand or launch page where the brief asks for depth, scroll storytelling or a feel like a product launch page | See [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md). The rules here on reduced motion and visible content still hold |

In a headless run with an unclear brief, treat a component in a codebase as product, a page as website, and say so in the report. Only treat a page as a cinematic experience when the brief asks for that feel in words.

## Does it earn its place

Two questions, in order. If either says no, the answer is no motion, and that is a good result.

1. Gate by frequency. Something used a hundred or more times a day, or opened by a keyboard shortcut (a command palette, list navigation, a shortcut menu), gets no animation. The instant response is the feature. Something used tens of times a day gets 150 ms at most, or none. Rare moments, such as a modal, onboarding or a first run, can have the full treatment.
2. Name the purpose in one word. Orient (where did this come from, where did it go), confirm (it worked), connect (these two things are the same object), focus (look here), or delight (a rare moment of character). If no word fits, do not animate.

## The motion table

This is the single set of rules and numbers for product and website motion. A design system's own motion tokens win over the numbers here when the project has them.

| Row | Rule |
|---|---|
| Gate | 100 or more uses a day, or opened by a shortcut, means none. Tens a day means 150 ms or none. Rare means full |
| Purpose | One word from orient, confirm, connect, focus, delight, or no motion |
| Tool | A `CSS` transition first. Keyframes only for one-shot motion, never on something that can fire again quickly. The Web Animations `API`, or the project's spring library when the motion follows a gesture |
| Properties | `transform`, `opacity`, `filter` and `clip-path` only. Never `transition: all`. Blur at most 14 px |
| Origin | Popovers, menus and tooltips grow from their trigger. Modals stay centered. UI enters from `scale(0.95)` with opacity, page reveals from 0.85 or more, never from `scale(0)`. Only lines and bars grow from zero |
| Curve | A strong ease-out to enter and to exit, ease-in-out to move something already on screen, linear only for constant motion. Never ease-in on UI. Only a spring may pass 1 |
| Duration | Press and hover 100 to 150 ms. Controls and popovers 150 to 250 ms, 300 ms at most. Dialogs, drawers, sheets and toasts 250 to 400 ms. Website sections 50 to 700 ms. Showcase loops are slower on purpose |
| Spring | Drag, swipe and throw keep the gesture's velocity and barely overshoot |
| Interrupt | A second trigger retargets from the current value. It never restarts from the beginning |
| Asymmetry | Exit takes about 75 percent of the enter time. Hover out is faster than hover in |
| Reduced motion | Under `prefers-reduced-motion: reduce`, no movement and no scale. Opacity and color changes stay |
| Pointer | Hover motion lives inside `@media (hover: hover) and (pointer: fine)` |
| Feel check | Play it at a tenth of the speed, trigger it five times fast, then use it with the keyboard and with reduced motion on |

## Easing

Use named tokens so every component shares the same feel.

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances and exits of UI, transforms |
| `--ease-out-soft` | `cubic-bezier(0.33, 1, 0.68, 1)` | Opacity and blur |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Moving something on screen, wipes, fills, sweeps, camera moves |
| `linear` | `linear` | Constant motion only, such as a shimmer, a progress playhead or a marquee |

None of these curves passes 1, so nothing overshoots. That was checked by sampling each curve in the lab. The keyword `ease-out` in `CSS` is `cubic-bezier(0, 0, 0.58, 1)`, which is much weaker than the token above, so do not treat them as the same.

- Why never ease-in on UI. An ease-in curve starts slow, so the first frames, the ones the user is watching after a click, barely move and the control feels late.
- Bounce and overshoot (an elastic or back curve, or a cubic-bezier with a control point above 1) on UI state reads as a toy and delays the settled state. Use an exponential ease-out instead. A cinematic brand page may use one overshoot on a hero object when the brief asks for a playful tone. Product UI and ordinary websites do not.
- Library names map like this. In `GSAP`, `power2.out`, `power3.out` and `expo.out` are the ease-out family, `power2.inOut` is ease-in-out, and `back.out` and `elastic.out` overshoot.
- Springs. A spring is the right tool when motion continues a gesture, because it can start from the finger's velocity. Keep the bounce small. A spring can be approximated in plain `CSS` with the `linear()` easing function and a list of points; current Chromium accepts it (checked in the lab), and check support in your target browsers before relying on it.

Sources disagree on exit curves. The product rule says ease-out both ways, while common page transition recipes use a short ease-in on the outgoing snapshot. Use ease-out for controls. For a page snapshot that is leaving and that nobody waits on, a short ease-in is acceptable, see [view-transitions-patterns-and-recipes.md](view-transitions-patterns-and-recipes.md).

## Duration in practice

| Motion | Duration |
|---|---|
| Button press, hover color, small toggle | 100 to 150 ms |
| Dropdown, popover, tooltip, tab change, accordion | 150 to 250 ms |
| Dialog, drawer, sheet, toast | 250 to 400 ms |
| Expand and collapse driven by a view transition | 100 to 200 ms |
| Route change slide | 150 to 250 ms |
| Skeleton to content reveal | 200 to 400 ms |
| Shared element morph between views | 300 to 500 ms |
| A whole landing hero entrance, all pieces together | about 1.5 s. Faster feels rushed, slower feels stuck |
| Stagger between items in one group | 30 to 80 ms in product, about 110 ms for a row of feature cards, never above 200 ms |
| Data bar or meter filling | 0.7 to 1.1 s as a left to right wipe |

Exit at about three quarters of the enter time. A menu that opens in 150 ms closes in about 110 ms. In `CSS` the transition values of the state you are moving to are the ones used, so put the shorter duration on the closed state.

## Properties and cost

- `transform` and `opacity` are the two properties browsers reliably animate on the compositor without layout or paint. Prefer them for everything that moves or fades.
- `filter` and `clip-path` avoid layout but usually repaint the element each frame. Keep the area small, keep blur at 14 px or less, and never run a blur or `backdrop-filter` in an endless animation. Pre-render the blur and animate opacity or transform instead.
- Never animate `width`, `height`, `top`, `left`, `margin` or `padding`. Each frame then recomputes layout for the page. Move with `transform`, reveal with `clip-path`, and resize with a scale or a view transition.
- Never write `transition: all`. It animates things you did not mean to, such as a focus ring or a color change from a theme switch. List the properties.
- `will-change` only while an animation is running or about to run, on the few elements that move. A static `will-change` on a broad selector costs memory for nothing. `GSAP` adds and removes it for you during its tweens.
- Order inside `transform` matters. `scale(0.7) translateY(-50px)` moves the element 35 px, because the scale shrinks the translation. Write the translate first when the distance must be exact.

## Origin and entrances

- A popover, menu, dropdown or tooltip scales from the control that opened it. Set `transform-origin` at the trigger side, for example `top left` for a menu under a left aligned button. Some headless UI libraries expose the computed origin as a `CSS` variable (Radix does, for example `--radix-popover-content-transform-origin`), so use it when it is there.
- A modal stays centered and scales from its center.
- Enter from `scale(0.95)` plus `opacity: 0`. A page level reveal can start at 0.85 or higher. `scale(0)` makes the element appear from a dot, which nothing real does.
- Lines, rules, progress bars and chart bars are the exception. They can grow from zero along one axis, from their start edge.

```css
.menu {
  transform-origin: top left;
  transition:
    opacity 150ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 150ms cubic-bezier(0.16, 1, 0.3, 1);
}
.menu[data-state="closed"] {
  opacity: 0;
  transform: scale(0.95);
  transition-duration: 110ms; /* exit is shorter */
}
@media (prefers-reduced-motion: reduce) {
  .menu { transition-property: opacity; }
  .menu[data-state="closed"] { transform: none; }
}
```

This menu block ran in Chromium, and under reduced motion only opacity transitions.

## Interruption

A `CSS` transition retargets. If the user closes a menu halfway through opening, it reverses from where it is. A keyframe animation restarts from its first frame, so a toast, toggle or button that can fire twice in a second jumps back to the start. Use transitions or a spring for anything that can be triggered again quickly, and keyframes only for one-shot motion such as a first-run hint.

## Elements that appear

For an element inserted into the page, such as a toast, `@starting-style` gives the transition a starting point without any script.

```css
.toast {
  transition:
    opacity 200ms cubic-bezier(0.33, 1, 0.68, 1),
    translate 200ms cubic-bezier(0.16, 1, 0.3, 1);
}
@starting-style {
  .toast { opacity: 0; translate: 0 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .toast { transition-property: opacity; }
}
```

Checked in Chromium. The toast fades and rises when added, and under reduced motion it only fades.

## Hover, focus and pointer

- Put hover motion inside `@media (hover: hover) and (pointer: fine)`. On a touch screen a tap otherwise fires the hover state and it sticks. Tailwind v4 wraps its `hover:` variant in a `(hover: hover)` query, which covers the sticky tap. Add the pointer check yourself if you need it (from the Tailwind docs, not checked in the lab).
- One hover signal per element, on the container rather than the image inside it. Do not lift every card the same way, do not stack two effects on one element, do not scale images on hover, and do not give a hover state to something that does nothing.
- Focus rings appear at once. Leave `outline` and `box-shadow` out of transitions so the ring never fades in.
- A tooltip may wait before showing on hover, but on keyboard focus it shows with no delay.
- Content that rotates on its own (a carousel, a ticker) pauses on hover and on focus, and gets a visible pause control when it runs longer than five seconds.

## Content never waits on motion

- The page renders complete with no script, under reduced motion, and before any intro fires. A crawler, a failed script or a slow device must still see everything, and the main action never waits for an animation.
- Add the hidden start state from script, only after the observer is ready, and only to elements that are not already on screen. Then a script failure leaves everything visible.
- Start reveals with `IntersectionObserver`, once per element. Never use an unthrottled scroll listener. A scroll-linked effect reads the scroll position inside `requestAnimationFrame`.
- Stagger in reading order inside one section. Never stagger across the whole page.
- Loops pause when off screen and resume when they return.
- Full-height sections use `min-height: 100dvh` rather than `100vh`, so mobile browser bars do not cut them.

```html
<style>
  .reveal-pending { opacity: 0; translate: 0 12px; }
  .reveal-pending.is-in {
    opacity: 1;
    translate: 0 0;
    transition:
      opacity 500ms cubic-bezier(0.33, 1, 0.68, 1),
      translate 600ms cubic-bezier(0.16, 1, 0.3, 1);
  }
</style>
<script type="module">
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    for (const el of document.querySelectorAll('[data-reveal]')) {
      if (el.getBoundingClientRect().top < innerHeight) continue; // already visible, leave it alone
      el.classList.add('reveal-pending');
      io.observe(el);
    }
  }
</script>
```

Tested in Chromium with motion allowed and with reduced motion. One trap showed up in the test. With a negative bottom root margin, an element at the very end of a page that cannot scroll any further sits inside the excluded band and never reveals. Leave the last element of a page out of reveals, or give it a root margin of zero.

## Reduced motion

`prefers-reduced-motion: reduce` means remove movement, scale, parallax and zoom. Opacity and color changes may stay, and crossfades are usually fine. It does not mean freezing the page in its start state.

| Effect | Under reduced motion |
|---|---|
| Scroll parallax and depth layers | Off. Continuous motion tied to scroll is a common vestibular trigger |
| Floating loops and ambient drift | Off |
| Zoom, scale-in pins, perspective fly-throughs | Off |
| Particles | Off |
| One-shot clip-path wipes and curtain reveals | Keep short, or show the end state |
| Opacity-only fades | Keep |
| Color changes, such as words lighting up | Keep |
| One-shot text slides | Show the end state, or keep only the fade |
| Page and view transitions | Duration to zero, or opacity only |

Three ways this goes wrong, all checked in the lab.

1. Cascade order. A reduced motion block placed before the rule it overrides loses, because the later rule with the same specificity wins. In the lab, `@media (prefers-reduced-motion: reduce) { .r { transition-duration: 0s } }` followed by `.r { transition: opacity 300ms }` left the duration at 0.3 s. Put the media block after the rules, or raise its specificity.
2. Freezing instead of skipping. Setting a global animation clock to zero, for example `gsap.globalTimeline.timeScale(0)`, leaves every `from` tween and every `gsap.set` start state where it was, which is usually invisible. Gate the motion instead, so it is never created. With `GSAP`, wrap it in `gsap.matchMedia()`.
3. Scroll-driven `CSS` animations. A global rule that shortens `animation-duration` does not stop an animation whose timeline is the scroll position. Set `animation: none` on those elements under reduced motion.

```js
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.hero h1', { opacity: 0, y: 24, duration: 0.6, ease: 'power3.out' });
  // Tweens and ScrollTriggers created here are reverted if the setting changes.
});
```

In the lab, content gated this way stayed fully visible under reduced motion.

A common global fallback shortens every animation and transition to almost nothing. It is a safety net, not a design.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

The tiny non-zero value keeps `animationend` and `transitionend` events firing for code that waits on them.

Beyond the system setting, a page with a lot of motion can offer its own switch. Use a real button with `aria-pressed`, start from the system setting, and remember the choice.

```html
<button type="button" id="motion-toggle" aria-pressed="false">Reduce motion</button>
<script>
  const btn = document.getElementById('motion-toggle');
  const os = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = (on) => {
    document.documentElement.classList.toggle('reduce-motion', on);
    btn.setAttribute('aria-pressed', String(on));
  };
  const saved = localStorage.getItem('reduce-motion'); // 'on', 'off' or null
  apply(saved ? saved === 'on' : os.matches);
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    localStorage.setItem('reduce-motion', on ? 'on' : 'off');
    apply(on);
  });
  os.addEventListener('change', (e) => {
    if (!localStorage.getItem('reduce-motion')) apply(e.matches);
  });
</script>
```

Then style `html.reduce-motion` the same way as the media query, and check the class before starting any script-driven motion. The toggle was clicked through in the lab.

### What WCAG asks

- 2.2.2 Pause, Stop, Hide, level A. Moving, blinking or scrolling content that starts on its own, lasts more than five seconds and sits next to other content needs a way to pause, stop or hide it.
- 2.3.1 Three Flashes or Below Threshold, level A. Nothing flashes more than three times in any one second, unless it stays under the flash thresholds.
- 2.3.3 Animation from Interactions, level AAA. Motion triggered by interaction can be turned off unless it is essential. It is not required for AA, but honoring `prefers-reduced-motion` is how you meet it, and it is the expected baseline.

The full criteria list is in [accessibility-wcag-22.md](accessibility-wcag-22.md).

## Product motion, step by step

1. Read the component, what opens it (a click, a shortcut or both) and how often people use it. Read the project's motion stack (plain `CSS`, Tailwind, Motion or Framer Motion, a spring library) and any motion tokens in its design docs.
2. Gate. Opened by a shortcut or used a hundred or more times a day means no animation. Say so, name the gate, and stop.
3. Pick each ingredient in table order, one line each. Purpose word, tool, properties, origin, curve and duration, interruption, reduced motion, pointer gate.
4. Write it in the project's idiom. Enter and exit, with the exit shorter. `transform-origin` at the trigger for anything anchored to a control. A reduced motion branch. Hover motion inside the hover and fine pointer query. No `scale(0)`, no `transition: all`, no layout properties, no ease-in.
5. Lint or grep the touched files for the tells in [motion-review.md](motion-review.md), fix each, and check again.
6. Report the gate result and why, each ingredient with `file:line`, what the check found, and what still needs a feel check by a person.

## Report

State the context you chose and why, what you animated with each purpose word, the gate results for anything you left still, the reduced motion behavior you checked, and anything you could not feel-check, such as a real touch device.

## Related

- [motion-review.md](motion-review.md), motion review, the tells to grep for and how to report and block.
- [motion-showcase-loops.md](motion-showcase-loops.md), choreography, the loading kinds, stories and loop cycle for showcase motion.
- [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), parallax and scroll reveals, when a brief asks for a cinematic page.
- [view-transitions.md](view-transitions.md), page transitions, animating between states and routes.
- [components-and-states.md](components-and-states.md), hover and focus states, the states that motion connects.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), reduced motion, the pause and flash criteria.
- [design-audit-checklist.md](design-audit-checklist.md), motion audit, the motion category in a full audit.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), fade on every section, motion as a generic tell.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), motion tokens, durations and easing as tokens.
- [react-native-ui-patterns.md](react-native-ui-patterns.md), animation, the native side of the same rules.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), animation cost, measuring jank and long frames.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui diff review, where motion review fits a UI review.
