# Scroll text animations

Thirteen ways to animate headlines and copy on a cinematic page, from split and converge to masked line reveals and words that light up with scroll, each with working code and what it does to screen readers.

Keywords: text animation, splittext, split text, kinetic typography, text reveal, line reveal, word by word, scroll lighting, scramble text, marquee, variable font animation, bleed typography, outlined text, headline animation, 텍스트 애니메이션, 타이포 애니메이션, 글자 애니메이션, 문장 등장 효과, 마퀴, 스크램블 텍스트

Plan the page with [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), and build every animation here inside the reduced motion gate from [motion-principles.md](motion-principles.md). Under reduced motion all text shows in its final, readable state.

## Splitting text without breaking it

Most of these techniques split text into lines, words or characters. Read aloud piece by piece, split text sounds broken, so the whole string goes on the parent as one label and every piece is hidden from assistive technology.

`GSAP` SplitText (version 3.13 or later) does this by default. Its `aria` option defaults to `auto`, which sets `aria-label` on the element to its full text and `aria-hidden="true"` on every piece. In the lab, a split heading came out with its label and hidden pieces exactly like that. Its `mask` option wraps each line or word in a clipping box for reveals, and `autoSplit` with an `onSplit` callback splits again when fonts load or the width changes, which keeps line breaks right.

```js
gsap.registerPlugin(SplitText);
SplitText.create('.headline', {
  type: 'lines',
  mask: 'lines',
  autoSplit: true,
  onSplit: (self) => gsap.from(self.lines, { yPercent: 110, stagger: 0.12, duration: 0.9, ease: 'power4.out' }),
});
```

Returning the animation from `onSplit` lets SplitText revert and rebuild it on a re-split. Older code passed a `lineThreshold` option, which the current SplitText no longer has.

When you split by hand, do the same thing yourself. Put `aria-label` with the full text on the heading, and `aria-hidden="true"` on each span. `aria-hidden` is an attribute, never a `CSS` property. One source wrote it as a `CSS` declaration, which browsers ignore (`CSS.supports('aria-hidden', 'true')` returned false in the lab). `aria-label` is reliable on headings, links and buttons, but not on a plain `div` or `span`, so put it on the semantic element.

## 1. Split converge

Two halves of a title fly in from opposite sides, meet to form the title, hold while the section is pinned, then part and leave as the section scrolls away.

```html
<h1 class="conv-title" aria-label="Your brand name here">
  <span class="word" aria-hidden="true">Your</span>
  <span class="word" aria-hidden="true">brand</span>
  <span class="word" aria-hidden="true">name</span>
  <span class="word" aria-hidden="true">here</span>
</h1>
```

```js
function initSplitConverge(title) {
  const words = gsap.utils.toArray('.word', title);
  const mid = Math.floor(words.length / 2);
  const left = words.slice(0, mid);
  const right = words.slice(mid);
  return gsap.timeline({
    scrollTrigger: { trigger: title.closest('.scene'), start: 'top top', end: '+=250%', pin: true, scrub: 1.2 },
  })
    .fromTo(left, { x: '-120vw', opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power3.out', stagger: 0.03 }, 0)
    .fromTo(right, { x: '120vw', opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power3.out', stagger: -0.03 }, 0)
    .to({}, { duration: 0.45 }, 0.25) // hold: the title is readable while pinned
    .to(left, { x: '-120vw', opacity: 0, duration: 0.28, ease: 'power3.in', stagger: 0.02 }, 0.7)
    .to(right, { x: '120vw', opacity: 0, duration: 0.28, ease: 'power3.in', stagger: -0.02 }, 0.7);
}
```

The empty tween in the middle keeps the scrub still so the title can be read. Give `.word` `display: inline-block` so transforms apply, and let the title's own overflow stay visible so the halves can start off screen, while the section clips them.

## 2. Masked line reveal

Each line slides up from behind an invisible edge. Use the SplitText `mask` example above, with a scroll trigger.

```js
function initCurtainReveal(el) {
  SplitText.create(el, {
    type: 'lines', mask: 'lines', autoSplit: true,
    onSplit: (self) => gsap.from(self.lines, {
      yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.12,
      scrollTrigger: { trigger: el, start: 'top 80%' },
    }),
  });
}
```

## 3. Character cylinder

Letters roll into place on a horizontal axis behind them, like an odometer or a slot machine.

```css
.cylinder-text { perspective: 800px; }
.cylinder-text .char { display: inline-block; transform-origin: center center -60px; transform-style: preserve-3d; }
```

```js
function initCylinder(el) {
  const split = SplitText.create(el, { type: 'chars', charsClass: 'char' });
  gsap.from(split.chars, {
    rotateX: -90, opacity: 0, duration: 0.6, ease: 'back.out(1.5)', stagger: 0.04,
    scrollTrigger: { trigger: el, start: 'top 75%' },
  });
}
```

The negative z value in `transform-origin` puts the pivot behind the letter. Best on short words and numbers, such as "10x".

## 4. Words lighting up with scroll

Words go from dim to bright one at a time as the reader scrolls through a pinned passage.

```css
.scroll-lit .word { color: rgb(255 255 255 / 0.15); transition: color 0.1s linear; }
.scroll-lit .word.lit { color: rgb(255 255 255 / 1); }
@media (prefers-reduced-motion: reduce) { .scroll-lit .word { color: rgb(255 255 255 / 1); } }
```

```js
function initWordLighting(container, text) {
  const { words } = SplitText.create(text, { type: 'words', wordsClass: 'word' });
  ScrollTrigger.create({
    trigger: container, start: 'top top', end: '+=' + words.length * 80, // about 80 px of scroll per word
    pin: true, scrub: 0.5,
    onUpdate: (self) => {
      const lit = Math.round(self.progress * words.length);
      words.forEach((w, i) => w.classList.toggle('lit', i < lit));
    },
  });
}
```

Unlit words fail contrast on purpose, so keep the passage short (a sentence or two), make sure everything is lit by the end of the pin, and show it all lit under reduced motion. The pin length grows with the word count, so a long passage becomes a long, tiring scroll.

## 5. Scramble

Characters cycle through random glyphs before settling on the real text. It reads as technical or digital.

```js
function scrambleText(el, finalText, duration = 1.5) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  el.setAttribute('aria-label', finalText); // assistive tech hears the real text, never the noise
  let start;
  function step(now) {
    start ??= now;
    const p = Math.min((now - start) / (duration * 1000), 1);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const c = finalText[i];
      out += c === ' ' || i / finalText.length < p ? c : chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

ScrollTrigger.create({
  trigger: '.scramble-title', start: 'top 80%', once: true,
  onEnter: () => {
    const el = document.querySelector('.scramble-title');
    scrambleText(el, el.dataset.text, 1.8);
  },
});
```

The `ScrambleTextPlugin`, free since 3.13, does the same with more control. Keep the real text in the markup so the page reads correctly without script, and resolve in under two seconds. With a proportional font the width jumps as glyphs change, so a monospaced or tabular font looks steadier.

## 6. Skewed entrance

Elements enter with a skew that straightens out, with a small overshoot. It feels physical and energetic.

```js
function initSkewBounce(els) {
  gsap.from(els, {
    y: 80, skewY: 7, opacity: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.1,
    scrollTrigger: { trigger: els[0], start: 'top 85%' },
  });
}
```

The overshoot is a brand choice for an energetic page. Do not use it on product UI.

## 7. Enter and leave with no script

`CSS` scroll-driven animation can fade and lift an element in as it enters the viewport, and out as it leaves, with no JavaScript. The `.theatrical` classes and their rules are in [scroll-patterns.md](scroll-patterns.md). Remember that `animation-timeline` must come after the `animation` shorthand, and that browsers without support show the element unanimated.

## 8. Offset diagonal title

Lines of a title sit at offset positions, one high on the left and one lower on the right, and each enters from its own side. The staircase reads as dynamic even before anything moves.

```css
.offset-title .line-1 { display: block; text-align: left; padding-left: 5%; font-size: clamp(48px, 8vw, 100px); }
.offset-title .line-2 { display: block; text-align: right; padding-right: 5%; margin-top: 0.4em; font-size: clamp(48px, 8vw, 100px); }
```

```js
function initOffsetDiagonal(title) {
  const st = { trigger: title, start: 'top 75%' };
  gsap.from(title.querySelector('.line-1'), { x: '-15vw', opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: st });
  gsap.from(title.querySelector('.line-2'), { x: '15vw', opacity: 0, duration: 1, ease: 'power4.out', delay: 0.15, scrollTrigger: { ...st } });
}
```

Each tween needs its own scroll trigger config object, hence the copy.

## 9. Line clip wipe

Each line is uncovered from left to right in a clean sweep, staggered line by line.

```js
function initLineClipWipe(el) {
  const { lines } = SplitText.create(el, { type: 'lines' });
  gsap.fromTo(lines, { clipPath: 'inset(0 100% 0 0)' }, {
    clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power3.out', stagger: 0.12,
    scrollTrigger: { trigger: el, start: 'top 80%' },
  });
}
```

## 10. Marquee that reacts to scroll speed

An endless strip of large text that speeds up when the reader scrolls fast and slows back to a drift.

```html
<div class="marquee">
  <div class="marquee-track">
    <div class="marquee-set"><span>Available for work</span><span>Based in London</span><span>Open to remote</span></div>
    <div class="marquee-set" aria-hidden="true"><span>Available for work</span><span>Based in London</span><span>Open to remote</span></div>
  </div>
  <button type="button" class="marquee-pause" aria-pressed="false">Pause</button>
</div>
```

```css
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-track { display: inline-flex; }
.marquee-set { display: inline-flex; gap: 4rem; padding-inline-end: 4rem; font-size: clamp(2rem, 5vw, 5rem); font-weight: 700; }
```

```js
function initReactiveMarquee(wrapper) {
  const track = wrapper.querySelector('.marquee-track');
  let setWidth = track.children[0].offsetWidth; // one full copy, including its end padding
  new ResizeObserver(() => { setWidth = track.children[0].offsetWidth; }).observe(track.children[0]);
  let x = 0, boost = 0, lastY = scrollY, visible = true, paused = false;
  addEventListener('scroll', () => { boost = Math.min(30, boost + Math.abs(scrollY - lastY) * 0.1); lastY = scrollY; }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(wrapper);
  wrapper.addEventListener('pointerenter', () => (paused = true));
  wrapper.addEventListener('pointerleave', () => (paused = false));
  gsap.ticker.add(() => {
    if (!visible || paused) return;
    boost *= 0.92;          // decay back to the base drift
    x -= 0.8 + boost;       // pixels per frame
    if (-x >= setWidth) x += setWidth;
    track.style.transform = `translate3d(${x}px, 0, 0)`;
  });
  return { setPaused: (v) => { paused = v; } };
}
```

Wire the pause button to `setPaused` and its `aria-pressed`. What changed from the source, and why. The first copy stays readable and the second copy is hidden from assistive tech, so the text is read once. Each copy carries its gap as end padding, so one copy's width is exactly the loop distance (the source estimated it from the first child's width times the count, which drifts when items differ in width). Width is measured once and on resize, not every frame. The loop stops off screen and pauses on hover, and the button meets WCAG 2.2.2, since the strip moves on its own for more than five seconds. Under reduced motion, do not start it at all. On a shipped product page a running marquee is a generic tell, so keep it for brand and portfolio pages.

## 11. Variable font wave

With a variable font, animate an axis such as weight across the characters for a ripple.

```js
function initVariableFontWave(title) {
  const { chars } = SplitText.create(title, { type: 'chars' });
  gsap.to(chars, {
    fontVariationSettings: '"wght" 800', duration: 0.4, ease: 'power2.inOut',
    stagger: { each: 0.06, yoyo: true, repeat: 3 },
  });
}
```

It needs a variable font with that axis, such as Inter, Fraunces or Recursive, loaded with its axis range. The source repeated it forever. A finite repeat ends in a few seconds and stays clear of the pause requirement. A weight change also changes the width of each glyph, so the line reflows on every frame. Keep it to a short title.

## 12. Bleed typography

An oversized headline that runs past the edges of its section, for drama and depth.

```css
.bleed-title {
  font-size: clamp(80px, 18vw, 220px); font-weight: 900; line-height: 0.9; letter-spacing: -0.04em;
  position: relative; z-index: 10; pointer-events: none;
  margin-inline: -0.05em;
  transform: translateY(30%); /* optional: half above, half below the section edge */
}
.bleed-section { overflow: visible; position: relative; z-index: 2; }
.bleed-section + .next-section { position: relative; z-index: 3; } /* the next section covers the overhang */
```

```js
gsap.to('.bleed-title', {
  y: '-12%', ease: 'none',
  scrollTrigger: { trigger: '.bleed-section', start: 'top bottom', end: 'bottom top', scrub: true },
});
```

The small parallax sets the title on a different depth from the body content. Check it at 375 px wide, where a huge word can cause sideways scrolling. Clip at the page level with `overflow-x: clip` on a wrapper if needed.

## 13. Ghost outlined text behind the hero

Very large text drawn only as a thin outline, sitting behind the hero product. It adds atmosphere without competing.

```css
.ghost-bg-text {
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 0.15);
  font-size: clamp(5rem, 15vw, 18rem); font-weight: 900; line-height: 0.85; letter-spacing: -0.04em;
  white-space: nowrap; z-index: 2; /* below the hero at depth 3 */
  pointer-events: none; user-select: none;
}
```

```js
// entrance: lines slide up from a clipping parent
gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, stagger: 0.1, duration: 1.1, ease: 'power4.out', delay: 0.2 });
// exit inside the hero's scrubbed timeline: the lines drift apart and fade
heroTimeline
  .to(line1, { x: '-12vw', opacity: 0.06, duration: 0.3 }, 0)
  .to(line2, { x: '12vw', opacity: 0.06, duration: 0.3 }, 0)
  .to(line1, { x: '-40vw', opacity: 0, duration: 0.25 }, 0.4)
  .to(line2, { x: '40vw', opacity: 0, duration: 0.25 }, 0.4);
```

Stroke opacity of 0.08 to 0.12 is barely there, 0.15 to 0.22 is visible on a second look, and 0.25 to 0.35 is prominent, only when it is the visual focus. Always mark it `aria-hidden="true"` and keep a real `h1` elsewhere. It works only on dark backgrounds, where a thin stroke shows. Use two lines at most, and the heaviest weights with tight spacing.

## Combining techniques

The strongest results layer a few techniques in one pinned sequence, for example a bleed title already in place, a subtitle revealed line by line, a call to action with a skewed entrance, and the title parting as the section scrolls away.

```js
gsap.timeline({ scrollTrigger: { trigger: '.hero-scene', start: 'top top', end: '+=300%', pin: true, scrub: 1 } })
  .from('.hero-sub .line', { yPercent: 110, duration: 0.2, stagger: 0.05 }, 0)
  .from('.hero-cta', { y: 40, skewY: 5, opacity: 0, duration: 0.15, ease: 'back.out' }, 0.15)
  .to('.hero-title .left', { x: '-80vw', opacity: 0, duration: 0.25, stagger: 0.03 }, 0.7)
  .to('.hero-title .right', { x: '80vw', opacity: 0, duration: 0.25, stagger: -0.03 }, 0.7);
```

A call to action that only appears partway through a scrubbed pin is invisible to anyone who has not scrolled. Put it inside the pin only when it is also reachable elsewhere on the page.

## Related

- [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), cinematic website, the plan these text effects serve.
- [scroll-patterns.md](scroll-patterns.md), scrolltrigger, pins and scrubbed timelines used here.
- [scroll-reveals.md](scroll-reveals.md), clip-path, the same wipes applied to whole sections.
- [typography.md](typography.md), type, choosing the faces and sizes being animated.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria-label, how split text is announced.
- [motion-principles.md](motion-principles.md), reduced motion, pause controls and the five second rule.
