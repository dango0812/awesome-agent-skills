# Scroll patterns

Working code for the scroll architecture of a cinematic page, from parallax, pinning and scrubbed timelines to horizontal scroll, snapping and smooth scroll, plus the simple motion set for a landing page.

Keywords: scrolltrigger, gsap, scroll-driven animation, animation-timeline, view timeline, parallax, pin section, sticky section, scrub, horizontal scroll, scroll snap, lenis, smooth scroll, card stack, hero entrance, mouse parallax, 스크롤트리거, 스크롤 애니메이션, 패럴랙스, 고정 섹션, 가로 스크롤, 부드러운 스크롤, 스크롤 스냅

Plan the page first with [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md). Every pattern here assumes the reduced motion gate described in [motion-principles.md](motion-principles.md), so create these animations inside it.

## Setup

`GSAP` with its ScrollTrigger plugin is the common tool for this work. Since version 3.13 every plugin, including SplitText, ScrollSmoother, MorphSVG and ScrambleText, ships in the public package at no charge, under GSAP's own license rather than an open source one, so read its terms for your use. Older guides load SplitText from a 3.12 `CDN` path that does not exist. In the lab that file returned 404 for 3.12.5 and 200 for 3.13.0. The lab used 3.15.1.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js"></script>
<!-- only what you use: SplitText, Flip, MotionPathPlugin, Observer, ScrollSmoother -->
<script>
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // create every scroll animation here, so reduced motion never builds them
  });
</script>
```

In a bundled app, install `gsap` from npm and import the plugins from `gsap/ScrollTrigger` and so on. In React, the `@gsap/react` package's `useGSAP` hook cleans up on unmount.

All of the code in this file and in the reveal, text and inter-section files was run together in one test page in Chromium with the plugins loaded, called, and scrolled from top to bottom, with no errors (40 scroll triggers in all).

## Plain CSS first

Two effects need no library at all.

Scroll-driven animation ties a `CSS` animation to an element's progress through the viewport.

```css
@keyframes enter { from { opacity: 0; transform: translateY(60px); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes leave { to { opacity: 0; transform: translateY(-60px); } }
.theatrical {
  animation: enter linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 40%;
}
.theatrical-both {
  animation: enter linear both, leave linear both;
  animation-timeline: view(), view();
  animation-range: entry 0% entry 30%, exit 60% exit 100%;
}
@media (prefers-reduced-motion: reduce) {
  .theatrical, .theatrical-both { animation: none; }
}
```

Order matters. The `animation` shorthand resets `animation-timeline`, so `animation-timeline` must come after it. In the lab, the same rule written the other way round ran on the normal document clock instead of the scroll. The browser compatibility data (version 8.1.13) lists `animation-timeline` and `animation-range` from Chrome and Edge 115, Safari 26 and Firefox 159. Older browsers ignore them, so the content must look right when the animation never runs (only Chromium was run in the lab). A shortened global animation duration does not stop a scroll-driven animation, which is why the reduced motion rule sets `animation: none`.

Section snapping is built into `CSS` and keeps the keyboard, page search and accessibility tools working.

```css
html { scroll-snap-type: y mandatory; }
.snap-section { scroll-snap-align: start; min-height: 100dvh; }
```

Use `proximity` instead of `mandatory` when a section is taller than the screen, or people cannot reach its lower part.

## Pattern 1, layered parallax

Layers move at different speeds as their scene passes. This is the base of the depth illusion.

```js
const factors = { 0: 0.1, 1: 0.25, 2: 0.5, 3: 0.8, 4: 1, 5: 1.2 };
document.querySelectorAll('[data-depth]').forEach((layer) => {
  gsap.to(layer, {
    yPercent: -15 * (factors[layer.dataset.depth] ?? 1), // raise the 15 for a stronger effect
    ease: 'none',
    scrollTrigger: { trigger: layer.closest('.scene'), start: 'top bottom', end: 'bottom top', scrub: true },
  });
});
```

Use this or the `CSS` variable driver in [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), not both. For a calm luxury feel, halve the factors.

## Pattern 2, pinned section

A section holds still while its content plays out over a stretch of scroll, like a chapter.

```js
function initPinnedSection(scene) {
  const q = gsap.utils.selector(scene);
  return gsap.timeline({
    scrollTrigger: { trigger: scene, start: 'top top', end: '+=150%', pin: true, scrub: 1, anticipatePin: 1 },
  })
    .from(q('.pinned-title'), { opacity: 0, y: 60, duration: 0.3 })
    .from(q('.pinned-image'), { scale: 0.8, opacity: 0, duration: 0.4 })
    .to(q('.pinned-bg'), { backgroundColor: '#1a0a2e', duration: 0.3 })
    .from(q('.pinned-sub'), { opacity: 0, x: -40, duration: 0.3 });
}
```

`end: '+=150%'` keeps it pinned for one and a half screens of scroll. `scrub: 1` smooths the link to the scroll by about a second, and `anticipatePin` avoids a jump as the pin starts.

## Pattern 3, cascading card stack

Each new section slides over the last, and the buried one shrinks and darkens as if it were receding.

```css
.stack-card { position: sticky; top: 0; height: 100vh; }
/* later cards stack above earlier ones: give each a higher z-index */
```

```js
const cards = gsap.utils.toArray('.stack-card');
cards.forEach((card, i) => {
  if (i === cards.length - 1) return;
  gsap.to(card, {
    scale: 0.88, filter: 'brightness(0.5) blur(3px)', borderRadius: '20px', ease: 'none',
    scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true },
  });
});
```

## Pattern 4, scrubbed timeline

Elements change exactly with the scroll position, frame for frame. Write the timeline in quarters of the pinned distance.

```js
function initScrubTimeline(scene) {
  const q = gsap.utils.selector(scene);
  return gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: '+=200%', pin: true, scrub: 1.5 } })
    .fromTo(q('.hero-product'), { scale: 0.6, opacity: 0, y: 100 }, { scale: 1, opacity: 1, y: 0, duration: 0.25 })
    .to(q('.hero-title .left'), { x: '-30vw', opacity: 0, duration: 0.25 }, 0.25)
    .to(q('.hero-title .right'), { x: '30vw', opacity: 0, duration: 0.25 }, 0.25)
    .to(q('.hero-product'), { scale: 1.3, y: -50, duration: 0.25 }, 0.5)
    .fromTo(q('.next-content'), { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.25 }, 0.5)
    .to(q('.hero-product'), { opacity: 0, scale: 1.6, duration: 0.25 }, 0.75);
}
```

A `scrub` of 0 or `true` is precise. A larger number such as 1.5 lags behind the scroll for a softer, dreamier feel.

## Pattern 5, clip-path wipes

Wipes and directional reveals have their own file, [scroll-reveals.md](scroll-reveals.md).

## Pattern 6, horizontal scroll

Vertical scrolling drives a row of panels sideways.

```css
.h-container { display: flex; width: 300vw; height: 100vh; } /* panels times 100vw */
.h-panel { width: 100vw; height: 100vh; flex-shrink: 0; }
```

```js
function initHorizontalScroll(container) {
  const panels = gsap.utils.toArray('.h-panel', container);
  gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container, pin: true, scrub: 1,
      snap: 1 / (panels.length - 1),
      end: () => '+=' + container.offsetWidth * (panels.length - 1),
    },
  });
}
```

Panels off to the side are still in the tab order. Make sure focusing a link in a later panel scrolls to it, or keep interactive content out of the horizontal track.

## Pattern 7, perspective fly-through

The viewer seems to fly toward the content, from scale, depth and opacity on a long pin.

```css
.zoom-scene { perspective: 1200px; perspective-origin: 50% 50%; transform-style: preserve-3d; overflow: hidden; }
```

```js
function initPerspectiveZoom(scene) {
  const q = gsap.utils.selector(scene);
  gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: '+=300%', pin: true, scrub: 2 } })
    .fromTo(q('.zoom-bg'), { scale: 0.4, filter: 'blur(14px)', opacity: 0.3 }, { scale: 1.2, filter: 'blur(0px)', opacity: 1, duration: 0.6 })
    .fromTo(q('.zoom-product'), { scale: 0.1, z: -2000, opacity: 0 }, { scale: 1, z: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.2)
    .fromTo(q('.zoom-title'), { opacity: 0, letterSpacing: '0.6em' }, { opacity: 1, letterSpacing: '0.02em', duration: 0.3 }, 0.55);
}
```

The source animated the blur from 20 px and the letter spacing from 2em. The blur here is capped at 14 px to keep the repaint cost down. Letter spacing is a layout property, so it reflows the title on every frame. Keep it on short titles only, or fade the title in without it.

## Pattern 8, snapping between full screens

For a book-like page where each scroll moves exactly one full screen, the `CSS` snap above is the default. When the design needs custom transitions between screens, take over the wheel and touch input, and handle the keyboard too, or keyboard users are stuck.

```js
function initSectionSnap() {
  const sections = gsap.utils.toArray('.snap-section');
  let current = 0;
  let animating = false;
  function goTo(index) {
    if (animating || index === current) return;
    animating = true;
    const dir = index > current ? 1 : -1;
    gsap.timeline({ onComplete: () => { current = index; animating = false; } })
      .to(sections[current], { yPercent: -100 * dir, opacity: 0, duration: 0.8, ease: 'power2.inOut' })
      .fromTo(sections[index], { yPercent: 100 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power2.inOut' }, 0);
  }
  const next = () => goTo(Math.min(current + 1, sections.length - 1));
  const prev = () => goTo(Math.max(current - 1, 0));
  Observer.create({ type: 'wheel,touch', onDown: next, onUp: prev, tolerance: 100, preventDefault: true });
  addEventListener('keydown', (e) => {
    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
    if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  });
}
```

Needs the Observer plugin. Hidden sections must not hold focusable elements, or Tab lands on something invisible. Set `inert` on the sections that are not current.

## Pattern 9, elastic drop with an impact shake

An object falls from above with an elastic overshoot, then a quick wobble on landing sells its weight.

```js
function initElasticDrop(product, wrapper) {
  return gsap.timeline({ delay: 0.3 })
    .from(product, { y: -180, opacity: 0, scale: 1.1, duration: 1.3, ease: 'elastic.out(1, 0.65)' })
    .to(wrapper, {
      keyframes: [
        { rotation: -2, duration: 0.08 }, { rotation: 2, duration: 0.08 },
        { rotation: -1.5, duration: 0.07 }, { rotation: 1, duration: 0.07 }, { rotation: 0, duration: 0.1 },
      ],
      ease: 'power1.inOut',
    }, '-=0.35');
}
```

Shake the wrapper, not the product, so the two transforms do not fight. `elastic.out(1, 0.65)` suits a normal product, `elastic.out(1.2, 0.5)` a heavier object, `elastic.out(0.8, 0.8)` a lighter, quicker settle, and `back.out(2.5)` gives one clean overshoot with no wobble. Do not use it for airy things such as feathers or petals, which want `power3.out`. This is a deliberate overshoot for a brand moment, never for UI state.

## Smooth scroll with Lenis

Lenis replaces the browser's wheel scrolling with eased scrolling. Pair it with ScrollTrigger like this.

```js
const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

The package is now called `lenis`. The old `@studio-freight/lenis` name is deprecated, and the `CDN` path older guides use returned 404 in the lab. Lenis 1.3 reads `prefers-reduced-motion` and turns its smoothing off by default (the `respectReducedMotion` option), and it ships a small stylesheet, `lenis/dist/lenis.css`, that the docs ask you to include. Add `data-lenis-prevent` to inner scroll areas such as a modal body or a code block so they scroll natively. Smooth scrolling changes how the whole page feels, so use it only on experience pages and never on an app.

## Start animations only when visible

```js
const presets = {
  'fade-up': (el) => gsap.from(el, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out' }),
  'fade-in': (el) => gsap.from(el, { opacity: 0, duration: 1, ease: 'power2.out' }),
  'slide-left': (el) => gsap.from(el, { x: -80, opacity: 0, duration: 0.8, ease: 'power3.out' }),
};
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    presets[entry.target.dataset.animate]?.(entry.target);
    io.unobserve(entry.target);
  }
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-animate]').forEach((el) => io.observe(el));
```

A `from` tween hides the element only when it starts, so content without script stays visible.

## GSAP habits

- Never create a tween inside a scroll handler or an `onUpdate` callback. That makes a new tween every frame. Use `scrub`, or a second scrubbed tween on a later trigger with `immediateRender: false` so it does not overwrite the first one's start values.
- `GSAP` adds `will-change` while a tween runs and removes it after, so do not add your own. Outside `GSAP`, set it just before an animation and clear it on `animationend`.
- Use `gsap.set()` for instant placement, `gsap.quickTo()` for values that follow the pointer, and `ScrollTrigger.batch()` for many similar elements.
- Kill triggers you no longer need, and in a single page app revert the whole context when the view unmounts.
- Measure pinned and scrubbed sections at the end of layout. Call `ScrollTrigger.refresh()` after fonts or images change the page height.

## The simple landing set

A landing page that should feel premium without turning into a demo reel needs at most these five patterns, and often fewer.

| Pattern | Tool | Purpose |
|---|---|---|
| Hero entrance | `GSAP` timeline | Staggered rise of the hero pieces on load |
| Pointer parallax | `GSAP` quickTo | Depth in the hero as shapes drift with the pointer |
| Feature card reveals | ScrollTrigger batch | Cards rise and tilt up as they enter |
| Floating shapes | `CSS` keyframes | Ambient motion in the hero background |
| Scroll hint | `CSS` keyframes | A small downward nudge at the bottom of the hero |

### Hero entrance without a flash or a trap

The classic bug is a flash. The hero shows at its final place for a frame, then jumps to its hidden start and animates. The classic fix, hiding it in `CSS` until the script runs, traps it hidden when the script fails. Do both safely. Hide only under a class that an inline script adds, and remove that class after a few seconds no matter what.

```html
<script>
  // in <head>
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    document.documentElement.classList.add('hero-pending');
    setTimeout(() => document.documentElement.classList.remove('hero-pending'), 3000);
  }
</script>
<style>.hero-pending .hero [data-enter] { opacity: 0; }</style>
```

```js
const items = ['.hero-eyebrow', '.hero h1', '.hero .subtitle', '.hero .cta'];
gsap.set(items, { opacity: 0, y: 30 });
document.documentElement.classList.remove('hero-pending');
gsap.timeline({ defaults: { ease: 'power3.out' } })
  .to(items[0], { opacity: 1, y: 0, duration: 0.6 })
  .to(items[1], { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
  .to(items[2], { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')
  .to(items[3], { opacity: 1, y: 0, duration: 0.5 }, '-=0.3');
```

The whole entrance takes about 1.5 s. `power3.out` settles firmly, `power2.out` is gentler for small reveals, and `expo.out` decelerates hardest. Avoid linear easing on entrances, which feels mechanical. The eyebrow in this example stands for any small first line. A label above every heading is a generic tell, see [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

### Pointer parallax

```js
function initPointerParallax(hero) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return; // no pointer, no effect
  const back = [gsap.quickTo('.shapes-back', 'x', { duration: 0.8 }), gsap.quickTo('.shapes-back', 'y', { duration: 0.8 })];
  const mid = [gsap.quickTo('.shapes-mid', 'x', { duration: 0.8 }), gsap.quickTo('.shapes-mid', 'y', { duration: 0.8 })];
  hero.addEventListener('pointermove', (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
    const y = (e.clientY / innerHeight - 0.5) * 2;
    back[0](x * 45); back[1](y * 22);
    mid[0](x * 22); mid[1](y * 11);
  });
}
```

The far layer moves most (45 by 22 px), the middle layer half as much, and content barely or not at all. All layers move with the pointer. A 0.8 s follow gives the lag that reads as depth. 0.3 s feels twitchy, and more than 1.2 s feels slow. The source created a new tween on every pointer move. `quickTo` reuses one, which is the cheaper habit.

### Feature cards

```js
gsap.set('.feature-card', { opacity: 0, y: 55, rotateX: 18 });
ScrollTrigger.batch('.feature-card', {
  start: 'top 80%',
  onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.11, ease: 'power2.out' }),
});
```

A tilt of about 18 degrees reads as the card flipping up. Over 30 looks gimmicky, and under 8 is invisible. 110 ms between cards reads as a sequence. Faster feels like a burst, and over 200 ms feels broken. The trigger at 80 percent of the viewport height starts the motion slightly before the card is fully in view, so it has mostly settled by the time someone looks at it.

### Floating shapes and the scroll hint

Ambient motion that never ends belongs in `CSS` keyframes, which the browser runs cheaply, while triggered and interactive motion belongs in the timeline library.

```css
@keyframes float-a { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 50% { transform: translate(20px, -30px) rotate(8deg); } }
@keyframes float-b { 0%, 100% { transform: translate(0, 0) rotate(0deg); } 50% { transform: translate(-15px, 25px) rotate(-6deg); } }
.shapes-back .shape-a { animation: float-a 12s ease-in-out infinite; }
.shapes-back .shape-b { animation: float-b 16s ease-in-out infinite; }

@keyframes nudge { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
.scroll-hint { animation: nudge 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .shapes-back > *, .scroll-hint { animation: none; }
}
```

Give each shape a different duration (10, 12 and 16 s) so they never move in step. The hint moves 8 px. At 16 px or more it looks anxious, and at 4 px nobody sees it. Both run forever, so they are off under reduced motion.

### Landing anti-patterns

- No initial state before the entrance, which causes the flash.
- A script library running endless ambient motion that `CSS` does more cheaply.
- Pointer parallax with no check for touch devices.
- More than five motion patterns on one page.
- Linear easing on entrances, staggers over 200 ms, tilts over 30 degrees, a hint bouncing more than 16 px.
- No reduced motion branch. The source left this as a future note. Here it is required.

## Related

- [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), cinematic website, planning, assets and depth before these patterns.
- [scroll-reveals.md](scroll-reveals.md), clip-path, wipes and directional reveals.
- [scroll-text-animations.md](scroll-text-animations.md), text animation, split text and scroll-lit words.
- [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md), pinned sections, cross-section effects built on these patterns.
- [motion-principles.md](motion-principles.md), reduced motion, the gate every pattern sits inside.
- [landing-pages.md](landing-pages.md), hero, the landing structure the simple set animates.
- [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md), performance, profiling scroll jank.
