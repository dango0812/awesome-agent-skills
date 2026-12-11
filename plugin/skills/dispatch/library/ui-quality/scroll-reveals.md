# Scroll reveals

Clip-path wipes and directional reveals for sections and elements, such as a section dropping from the top, an iris opening, a curtain rolling up or a diagonal sweep, with working code and the geometry that makes them cover fully.

Keywords: clip-path, clip path animation, wipe reveal, inset, circle iris, iris reveal, curtain reveal, diagonal wipe, polygon, section reveal, blinds, loading screen, intro curtain, svg clip path, morph border, stagger grid, 클립패스, 와이프 효과, 섹션 등장, 리빌 애니메이션, 커튼 효과, 로딩 화면, 아이리스 효과

Read [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md) first for when to use these, and create them inside the reduced motion gate from [motion-principles.md](motion-principles.md). Under reduced motion a reveal shows its end state.

## How clip-path reveals work

`clip-path` hides everything outside a shape. Animating the shape reveals what was already in place, so nothing moves and no layout changes. The shape's start and end must have the same kind and the same number of points for the browser to interpolate between them. It skips layout but repaints the element, so keep revealed areas reasonable and do not run many at once.

| Shape | Hidden | Fully shown | Reads as |
|---|---|---|---|
| `inset(0 100% 0 0)` | Right edge pushed to the left | `inset(0 0% 0 0)` | Wipe from left to right |
| `inset(0 0 100% 0)` | Bottom edge pushed to the top | `inset(0 0 0% 0)` | Drop from the top |
| `inset(100% 0 0 0)` | Top edge pushed to the bottom | `inset(0% 0 0 0)` | Rise from the bottom |
| `inset(45% 30% 45% 30% round 8px)` | A small centered window | `inset(0 round 0)` | A keyhole opening to full |
| `circle(0% at 50% 50%)` | A dot | `circle(75% at 50% 50%)` | An iris from the center |

Two geometry traps, both checked in the lab by hit testing points under the clip (hit testing respects `clip-path`).

- A circle's percentage radius is measured against the box diagonal divided by the square root of 2. From the center, about 71 percent reaches the corners, so 75 percent covers the box. From a corner, the far corner needs about 141 percent. A circle of 100 percent drawn from a corner left the far corner hidden, and 150 percent covered it.
- A diagonal triangle from one corner must reach past the opposite corner. A triangle with legs of 120 percent, as one source used, left the far corner hidden. Legs of 200 percent covered it.

## Simple wipes on entry

```js
function wipe(el, from, to, vars = {}) {
  return gsap.fromTo(el, { clipPath: from }, {
    clipPath: to, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 80%' },
    ...vars,
  });
}
wipe(image, 'inset(0 100% 0 0)', 'inset(0 0% 0 0)');                     // left to right
wipe(panel, 'inset(0 0 100% 0)', 'inset(0 0 0% 0)', { duration: 1, ease: 'power2.out' }); // top down
wipe(photo, 'circle(0% at 50% 50%)', 'circle(75% at 50% 50%)', { duration: 1.4, ease: 'power2.inOut' });
```

A plain `CSS` version, when the trigger is a class added by an observer.

```css
.top-drop { clip-path: inset(0 0 100% 0); }
.top-drop.revealed { clip-path: inset(0 0 0% 0); transition: clip-path 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
```

Add the hidden class from script, as described in [motion-principles.md](motion-principles.md), so the section is visible when the script never runs.

## 1. Top-down birth

A section is born at its top edge and grows downward like a curtain dropping, the opposite of the usual rise from below. On the way out it retracts upward, back where it came from.

```js
function initTopDownBirth(section) {
  gsap.fromTo(section, { clipPath: 'inset(0 0 100% 0)' }, {
    clipPath: 'inset(0 0 0% 0)', ease: 'power2.out',
    scrollTrigger: { trigger: section.previousElementSibling, start: 'bottom 80%', end: 'bottom 20%', scrub: 1.5 },
  });
  gsap.fromTo(section, { clipPath: 'inset(0 0 0% 0)' }, {
    clipPath: 'inset(0 0 100% 0)', ease: 'power2.in', immediateRender: false,
    scrollTrigger: { trigger: section, start: 'bottom 20%', end: 'bottom top', scrub: 1 },
  });
}
```

The entry moves the bottom edge of the visible area down from the top. The exit moves that same edge back up, so the section retracts upward, back where it came from. Growing the top inset instead, toward `inset(100% 0 0 0)`, would wipe the section away from the top down, which is a different move (some guides label that one a retract upward by mistake). `immediateRender: false` stops the exit tween from overwriting the entry's start state at load.

## 2. Window pane iris

The whole section starts as a small centered window, like a keyhole, and opens to fill the screen. Scaling the content inside down at the same time adds depth.

```js
function initWindowPaneIris(section) {
  const st = { trigger: section, start: 'top 90%', end: 'top 10%', scrub: 1.2 };
  gsap.fromTo(section, { clipPath: 'inset(42% 35% 42% 35% round 12px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: st });
  gsap.fromTo(section.querySelector('.iris-content'), { scale: 1.4 },
    { scale: 1, ease: 'none', scrollTrigger: { ...st } });
}
```

An inset of 42 percent top and bottom leaves 16 percent of the height showing, and 35 percent on each side leaves 30 percent of the width.

A blinds variant splits two bars apart, one up and one down.

```js
function initBlindsOpen(topBar, bottomBar, revealEl) {
  gsap.timeline({ scrollTrigger: { trigger: revealEl, start: 'top 70%', toggleActions: 'play none none reverse' } })
    .to(topBar, { yPercent: -100, duration: 1, ease: 'power3.inOut' })
    .to(bottomBar, { yPercent: 100, duration: 1, ease: 'power3.inOut' }, 0);
}
```

## 3. Curtain panel roll-up

Several stacked panels roll up one after another, like layers of wallpaper peeling back, each exposing the one beneath.

```css
.curtain-stack { position: relative; height: 100vh; overflow: hidden; }
.curtain-panel { position: absolute; inset: 0; }
.curtain-panel:nth-child(1) { z-index: 5; background: #0f0f0f; }
.curtain-panel:nth-child(2) { z-index: 4; background: #1a0a2e; }
.curtain-panel:nth-child(3) { z-index: 3; background: #2d0b4e; }
/* the final content sits underneath at z-index 1 */
```

```js
function initCurtainRollUp(container) {
  const panels = gsap.utils.toArray('.curtain-panel', container);
  const seg = 1 / panels.length;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: container, start: 'top top', end: '+=' + panels.length * 120 + '%', pin: true, scrub: 1 },
  });
  panels.forEach((panel, i) => {
    tl.to(panel, { clipPath: 'inset(0 0 100% 0)', duration: seg, ease: 'power2.inOut' }, i * seg);
    const heading = panel.nextElementSibling?.querySelector('.panel-heading'); // the panel being uncovered
    if (heading) tl.from(heading, { opacity: 0, y: 30, duration: seg * 0.4 }, i * seg + seg * 0.1);
  });
  return tl;
}
```

Two corrections to the source. It clipped each panel with `inset(100% 0 0% 0)`, which shrinks the panel downward, while its own comment described a roll up. A roll up clips the bottom, `inset(0 0 100% 0)`. It also faded in the heading of the panel that was leaving. The heading that should appear is the one on the panel being uncovered.

## 4. Changing section edge

A section's lower edge changes shape as the page scrolls, from straight to a wave to a slant, using an `SVG` clip path.

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <clipPath id="edge" clipPathUnits="objectBoundingBox">
    <path id="edge-path" d="M0,0 L1,0 L1,1 L0,1 Z" />
  </clipPath>
</svg>
<section class="morphed-section" style="clip-path: url(#edge)">...</section>
```

```js
function initMorphBorder(path) {
  const shapes = [
    'M0,0 L1,0 L1,1 L0,1 Z',                                         // straight
    'M0,0 L1,0 L1,0.95 Q0.75,1.05 0.5,0.95 Q0.25,0.85 0,0.95 Z',      // wave
    'M0,0 L1,0 L1,0.88 L0,1 Z',                                      // slant
  ];
  ScrollTrigger.create({
    trigger: '.morphed-section', start: 'top 80%', end: 'bottom 20%',
    onUpdate: (self) => path.setAttribute('d', shapes[Math.min(shapes.length - 1, Math.floor(self.progress * shapes.length))]),
  });
}
```

This version switches between shapes in steps. The source's comments promised a smooth blend, but its code also only switched. For a real blend, use the MorphSVG plugin on the path, or write every shape with the same commands and point count and interpolate the numbers yourself. Units are fractions of the section's box, so 1 is the full width or height.

## 5. Diagonal wipe

Content is uncovered by a sweep from one corner.

```js
function initDiagonalWipe(el, direction = 'top-left') {
  const shapes = {
    'top-left': ['polygon(0 0, 0 0, 0 0)', 'polygon(0 0, 200% 0, 0 200%)'],
    'top-right': ['polygon(100% 0, 100% 0, 100% 0)', 'polygon(-100% 0, 100% 0, 100% 200%)'],
    'center-out': ['polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', 'polygon(-10% -10%, 110% -10%, 110% 110%, -10% 110%)'],
  };
  const [from, to] = shapes[direction];
  gsap.fromTo(el, { clipPath: from }, {
    clipPath: to, duration: 1.4, ease: 'power3.inOut',
    scrollTrigger: { trigger: el, start: 'top 70%' },
  });
}
```

The triangle legs are 200 percent so the sweep reaches the far corner, as measured above.

## 6. Circle iris

A circle opens from a point, like an aperture or a spotlight coming on. Scrubbed with the scroll, it feels like a camera.

```js
function initCircleIris(el, x = '50%', y = '50%') {
  gsap.fromTo(el, { clipPath: `circle(0% at ${x} ${y})` }, {
    clipPath: `circle(75% at ${x} ${y})`, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 25%', scrub: 1 },
  });
}
```

Use 75 percent or more from the center, and about 150 percent when the origin is near a corner.

A pointer variant opens the iris from where the pointer enters.

```js
function initHoverIris(el) {
  el.addEventListener('pointerenter', (e) => {
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100 + '%';
    const y = ((e.clientY - r.top) / r.height) * 100 + '%';
    gsap.fromTo(el, { clipPath: `circle(0% at ${x} ${y})` },
      { clipPath: `circle(150% at ${x} ${y})`, duration: 0.6, ease: 'power2.out' });
  });
}
```

The source opened to 100 percent, which leaves the far corner hidden when the pointer enters at a corner. Hover effects only make sense with a fine pointer, so set this up only when `(hover: hover) and (pointer: fine)` matches. The element must be visible before any hover, so this belongs on decoration such as an image overlay, never on the content itself.

## 7. Grid from every direction

Instead of every card rising the same way, each enters from a different edge, which reads as the grid assembling itself.

```js
function initMultiDirectionalGrid(grid) {
  const dirs = [[-80, 0], [0, -80], [80, 0], [0, 80], [-60, -60], [60, -60], [-60, 60], [60, 60]];
  gsap.utils.toArray('.grid-item', grid).forEach((item, i) => {
    const [x, y] = dirs[i % dirs.length];
    gsap.from(item, {
      x, y, opacity: 0, duration: 0.8, ease: 'power3.out', delay: i * 0.08,
      scrollTrigger: { trigger: grid, start: 'top 75%' },
    });
  });
}
```

With more than about eight items the total delay grows long. Keep the per item delay at 80 ms or less and cap the total near one second.

## 8. Intro curtain on load

A full screen branded cover lifts off the page on load, splitting in two. It sets a cinematic tone before any scroll effect, and it delays the first view of the page, so keep it short and skip it when it would hurt.

```css
.loading-curtain { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; }
.curtain-top, .curtain-bottom { position: absolute; left: 0; right: 0; height: 50%; background: #0a0a0a; }
.curtain-top { top: 0; }
.curtain-bottom { bottom: 0; }
```

```js
function initLoadingCurtain(onDone) {
  const q = gsap.utils.selector('.loading-curtain');
  gsap.timeline({ onComplete: () => { document.querySelector('.loading-curtain').remove(); onDone?.(); } })
    .from(q('.curtain-logo'), { opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.out' })
    .to(q('.curtain-logo'), { opacity: 0, duration: 0.25 }, '+=0.2')
    .to(q('.curtain-top'), { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '-=0.1')
    .to(q('.curtain-bottom'), { yPercent: 100, duration: 0.7, ease: 'power4.inOut' }, '<');
}
```

Rules for an intro curtain.

- Mark it `aria-hidden="true"`. The real page is already in the document behind it, so screen readers and crawlers get the content at once.
- Keep it under about 1.5 s in total. The source held the logo and waited for the full window load event before starting, which can keep the cover up for seconds on a slow connection and pushes back the largest paint people see. Start it as soon as the script runs instead.
- Do not lock page scrolling while it plays, or lock it only for its short duration.
- Skip it under reduced motion, and consider skipping it on repeat visits in the same session.
- Start the scroll animations when it finishes, through the `onDone` callback.
- It is the wrong choice for a portfolio that wants to shock with immediate bold type, or for a calm luxury page.

## Chaining reveals between sections

Giving each section handover its own reveal keeps a long page varied. One sequence that works.

1. Section 1 to 2, a window pane iris, so section 2 peeks through a keyhole.
2. Section 2 to 3, a top-down birth, so section 3 drops from the top.
3. Section 3 to 4, a diagonal wipe from a corner.
4. Section 4 to 5, a circle iris from the center.
5. Section 5 to 6, a curtain roll-up through several layers.

That is a lot of motion for one page. On most pages two or three of these, saved for the moments that matter, read better than one on every boundary.

## Related

- [scroll-patterns.md](scroll-patterns.md), scrolltrigger, the scrub and pin mechanics these reveals use.
- [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), cinematic website, when a page should use reveals at all.
- [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md), section transitions, effects that carry an object between sections.
- [scroll-text-animations.md](scroll-text-animations.md), line clip wipe, the same wipe applied to lines of text.
- [motion-principles.md](motion-principles.md), clip-path, cost and reduced motion rules for reveals.
- [motion-showcase-loops.md](motion-showcase-loops.md), wipe, the same clip-path wipe used for bars in showcase loops.
