# Scroll and cinematic effects

How to plan and build a cinematic, scroll-driven page from flat images, from the brief and the asset check to depth layers, technique choice, performance and accessibility.

Keywords: cinematic website, scroll animation, scrollytelling, parallax, 2.5d, depth layers, scroll-driven, gsap, scrolltrigger, hero section, product launch page, asset inspection, background removal, transparent png, apple style scroll, 패럴랙스, 스크롤 애니메이션, 스크롤 인터랙션, 시네마틱 웹, 인터랙티브 랜딩, 히어로 섹션, 배경 제거

## When this applies

Use this when the brief asks for a page that feels cinematic, immersive or like a product launch page, with depth that responds to scroll, text that enters with intent and sections that hand over to each other. It works with flat images, `CSS` and JavaScript only. No `WebGL` and no 3D models.

Sources disagree on how much motion such a page should have. One says never build a flat page and animate every text element. The motion rules for products and ordinary websites say one authored moment per page. The rule here is this. Only treat a page as cinematic when the brief asks for that feel in words. Even then, pick one or two signature techniques per section and leave plain text plain. A page where everything moves reads as a demo reel, and each extra effect costs speed and accessibility. State the choice in the report.

Three modes.

1. Build from scratch, with assets and a brief. Do every step below.
2. Enhance an existing page. Skip to the composition step, read the current structure, and propose depth assignments and a few motion moments.
3. Debug or fix. Check the performance rules, the reduced motion handling and the validation list at the end.

The rest of the techniques live in four files. [scroll-patterns.md](scroll-patterns.md) holds the scroll architecture (parallax, pinning, scrubbed timelines, horizontal scroll, smooth scroll) and simple landing page motion. [scroll-reveals.md](scroll-reveals.md) holds clip-path wipes and directional reveals. [scroll-text-animations.md](scroll-text-animations.md) holds the text techniques. [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md) holds effects that cross section boundaries and five full page blueprints.

## 1. Read the brief and the context

If the project has a product or project context file, read it first and only ask for what it does not cover. Then pin down three things.

1. What it is. A brand site, a portfolio, a software product, an event, a shop.
2. The mood. Dark and cinematic, bright and energetic, minimal and luxurious, and so on.
3. The scope. A hero only, a full page, or one named section.

## 2. Inspect every image before any code

Check each image the owner gave you for format, transparency and size, then decide its role. A small script does the mechanical part.

```python
# Usage: python inspect_assets.py image [image ...]   (needs Pillow)
import sys
from PIL import Image

def corners(im, k=8):
    w, h = im.size
    rgb = im.convert('RGB')
    pts = [(0, 0), (w - k, 0), (0, h - k), (w - k, h - k)]
    return [rgb.crop((x, y, x + k, y + k)).resize((1, 1), Image.Resampling.BOX).getpixel((0, 0)) for x, y in pts]

def describe(path):
    im = Image.open(path)
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    if has_alpha and im.convert('RGBA').getchannel('A').getextrema()[0] < 250:
        bg = 'clean cutout (real transparency)'
    else:
        cs = corners(im)
        spread = max(max(c[i] for c in cs) - min(c[i] for c in cs) for i in range(3))
        lum = sum(sum(c) / 3 for c in cs) / 4
        bg = ('complex or scene background' if spread > 24 else
              'solid dark background' if lum < 40 else
              'solid light background' if lum > 215 else 'solid colored background')
        if has_alpha:
            bg += ' (alpha channel present but fully opaque)'
    print(f'{path}: {im.format} {im.mode} {im.size[0]}x{im.size[1]}, {bg}')

for p in sys.argv[1:]:
    describe(p)
```

The script was run in the lab on a real cutout, a `PNG` with an opaque white background, a dark `JPEG` and a gradient scene, and labeled each one correctly. A `JPEG` never has transparency. A `PNG` can carry an alpha channel that is fully opaque, which is a fake cutout.

### Decide whether the background matters

The script only says a background exists. You decide whether it is a problem.

Remove the background when the image is an isolated product on a studio backdrop (a bottle, shoe, phone, fruit), a character that should float in the scene, a logo or icon placed at any depth, anything at depth 2 or 3 that must float over other content, or anything whose background color will clash with the page.

Keep the background when the image is a screenshot of a site, app or dashboard, a photo used as a section background or a depth 0 fill, an artwork or poster meant to be seen whole, a device mockup or an image inside a card, or any photo where the background is part of the content. When unsure, ask whether the image needs to float freely over other content. If yes, the background goes. If no, it stays.

Never remove a background silently and never ignore one silently. Tell the owner about every image before building, and wait for an answer on each problem image when someone can answer. A notice can read like this.

> Asset notice for `juice.jpg`. This is a `JPEG` with a solid white background, so it will show as a white box on the page instead of a floating product. It is meant as the hero product, so I think the background should go. The options are (1) a new transparent `PNG`, the best result, (2) a `CSS` blend mode workaround, quick but approximate, or (3) keeping the background if it is meant to be seen. Which do you prefer?

Clean images get one line each, such as "`bottle.png` is a clean transparent `PNG`, resized to 1200 px, placed at depth 3 as the hero". In a headless run, use the clean images as planned, use option 2 for problem images only where it will look right (see below), and list every decision in the report.

The blend mode workaround, only after the owner picks it.

```css
/* a dark background image on a very dark page: black pixels disappear */
.on-dark-bg { mix-blend-mode: screen; }
/* a light background image on a very light page: white pixels disappear */
.on-light-bg { mix-blend-mode: multiply; }
```

Leave a comment in the markup naming the file and saying it should be replaced by a real cutout. `screen` lightens mid tones and `multiply` darkens them, so each only works on a page background near black or near white, and neither works over gradients or busy backgrounds.

For any transparent image, give it a shadow with `filter: drop-shadow()`, which follows the shape, never `box-shadow`, which draws a rectangle. Never put `border-radius`, `overflow: hidden` on its parent, `object-fit: cover` or a background color on a cutout. Each of these turns the shape back into a box.

### Size by role

| Depth | Role | Longest edge | File size budget |
|---|---|---|---|
| 0 | Background fill | 1920 px | 150 KB |
| 1 | Glow and atmosphere | 800 to 1000 px | 60 KB |
| 2 | Decorations and companions | 400 px | 50 KB |
| 3 | Hero product | 1200 px | 120 KB |
| 4 | UI images | 600 to 800 px | 40 KB |
| 5 | Particles and sparkles | 128 px | 10 KB |

Keep all assets together under about 2 MB. The two source tables gave slightly different limits for depth 1 and depth 4, so this table shows both as a range. Resize with Pillow's `thumbnail((edge, edge), Image.Resampling.LANCZOS)` and save photos without transparency as `WebP` or `JPEG`.

## 3. Plan the composition

Do not give every asset the same size. Real depth needs deliberate contrast.

| Role | Display size | Depth |
|---|---|---|
| The hero, the one thing the scene is about | 50 to 85 vw | 3 |
| Primary companion | 8 to 15 vw, about 15 to 25 percent of the hero | 2 |
| Secondary companion | 5 to 10 vw | 2 |
| Accent or particle | 1 to 5 vw | 5 |
| Background fill | the full section | 0 |

Every scene has exactly one hero. Place companions against the hero's edges, not in random corners.

```css
/* hero width clamp(600px, 70vw, 1000px), so half of it is clamp(300px, 35vw, 500px) */
.companion-right { position: absolute; right: calc(50% - clamp(300px, 35vw, 500px) - 20px); }
.companion-left  { position: absolute; left:  calc(50% - clamp(300px, 35vw, 500px) - 20px); }
/* vertical spots: upper shoulder top 35%, waist top 55%, base top 72%, each with translateY(-50%) */
```

When the hero grows or leaves on scroll, companions scatter outward rather than just fading, which shows they were held in its orbit.

```js
heroTimeline
  .to('.companion-right', { x: 80, y: -50, scale: 1.3 }, at)
  .to('.companion-left', { x: -70, y: 40, scale: 1.25 }, at)
  .to('.companion-lower', { x: 30, y: 80, scale: 1.1 }, at);
```

Before sizing, answer for each asset. Is it the hero, and is it big enough to command the viewport? Is a companion about a fifth of the hero? Would it read better bigger or smaller than your first instinct? Is there enough size contrast between layers to read as depth? Does the whole thing feel balanced, or does everything look the same size?

Then give each image a role in the scroll story. Floating beside the hero means depth 2, a slow float and a scatter on exit. Being the hero means depth 3, a strong entrance and growth on scrub. Filling a section during a scale-in pin means depth 0 or a full background. Living in a sticky side column while content scrolls past is a sticky column. Decorating a section edge means depth 2 with a clip-path reveal.

## 4. Choose techniques

| The brief says | Main patterns | Text | Signature effect |
|---|---|---|---|
| Product launch or brand site | Floating product between sections, perspective zoom | Split converge, word lighting | Scale-in pin |
| Hero with a big title | Depth parallax, pinned section | Offset diagonal, masked line reveal | Bleed typography |
| Cinematic sections | Curtain roll-up, scrubbed timeline | Theatrical enter and exit | Top-down clip birth |
| Feel like a product launch page | Scrubbed timeline, clip-path wipe | Word by word lighting | Character cylinder |
| Things moving between sections | Floating product, clip-path birth | Scramble | Window pane iris |
| Cards or features | Cascading card stack | Skew entrance | Section peel |
| Portfolio or showcase | Horizontal scroll, shared element morph | Line clip wipe | Diagonal wipe |
| Software product or startup | Window pane iris, stagger grid | Variable font wave | Curved path travel |

What people ask for, and the technique that answers it.

- It stays in place while things change. A pinned section with a scrubbed timeline.
- It rises out of the section. The floating product or a clip-path birth.
- It is born from the top. A top-down clip birth or a curtain roll-up.
- Sections overlap or stack. A cascading card stack or a section peel.
- Text flies in from the sides. Split converge or the offset diagonal layout.
- Text lights up word by word. Word by word scroll lighting.
- The whole section transforms. A window pane iris with a scrubbed timeline.
- The section drops down. `clip-path: inset(0 0 100% 0)` to `inset(0)`.
- Like a curtain. The curtain roll-up. A circle opens means a circle iris.
- Something travels between sections. A shared element morph or curved path travel.

## 5. Lay out depth

Every element belongs to one of six depth levels, and its level sets four signals together, parallax speed, blur, scale and shadow.

| Level | Name | Parallax | Blur | Scale | Shadow opacity | z-index |
|---|---|---|---|---|---|---|
| 0 | Far background | 0.10 | 8 px | 0.70 | 0.05 | 0 |
| 1 | Glow and atmosphere | 0.25 | 4 px | 0.85 | 0.10 | 1 |
| 2 | Mid decorations | 0.50 | 0 | 1.00 | 0.20 | 2 |
| 3 | Main objects | 0.80 | 0 | 1.05 | 0.35 | 3 |
| 4 | Text and UI | 1.00 | 0 | 1.00 | none | 4 |
| 5 | Foreground effects | 1.20 | 0 | 1.10 | 0.50 | 5 |

The movement of a layer is its factor times the scroll distance, so at 500 px of scroll depth 0 moves 50 px and depth 5 moves 600 px. Mark each element with `data-depth` and the matching class. Give a section at least three layers, put product images at depth 3 by default and background images at depth 0 with a slight blur, and mark every decorative layer `aria-hidden="true"`.

```css
:root { --scroll-y: 0; }
.layer { position: absolute; inset: 0; }
/* translate before scale, so the distance moved is exactly factor times scroll */
.depth-0 { z-index: 0; filter: blur(8px); transform: translateY(calc(var(--scroll-y) * -0.10px)) scale(0.70); }
.depth-1 { z-index: 1; filter: blur(4px); transform: translateY(calc(var(--scroll-y) * -0.25px)) scale(0.85); mix-blend-mode: screen; }
.depth-2 { z-index: 2; transform: translateY(calc(var(--scroll-y) * -0.50px)); }
.depth-3 { z-index: 3; transform: translateY(calc(var(--scroll-y) * -0.80px)) scale(1.05); filter: drop-shadow(0 20px 40px rgb(0 0 0 / 0.35)); }
.depth-4 { z-index: 4; transform: translateY(calc(var(--scroll-y) * -1px)); }
.depth-5 { z-index: 5; transform: translateY(calc(var(--scroll-y) * -1.20px)) scale(1.10); }
@media (prefers-reduced-motion: reduce) {
  .layer { transform: none !important; }
}
```

The source wrote the scale before the translate. In the lab that version moved a depth 0 layer 35 px at 500 px of scroll instead of 50 px, because the scale shrinks the translation, so the order above is the corrected one.

```js
// one write per frame, never per scroll event
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--scroll-y', scrollY);
    ticking = false;
  });
}, { passive: true });
```

If the page already uses a scroll library, drive the layers with it instead (see [scroll-patterns.md](scroll-patterns.md)), and do not run both.

What goes at each depth. Depth 0 holds sky, gradients and textures, large and low in detail since they get blurred. Depth 1 holds radial glow blobs and soft light, always with a screen or lighten blend and a heavy blur of 40 to 100 px. Depth 2 holds shapes and brand patterns with a moderate shadow and no blur. Depth 3 holds the hero product or character, a clean cutout with the strongest shadow. Depth 4 holds headlines, copy, buttons and cards, always sharp. Depth 5 holds sparkles and small particles, several copies with different delays.

### Floating, shadows and glow

A slow float keeps a hero from looking pasted on. Give the hero and a few companions a loop of 6 to 14 s, with different durations so nothing moves in lockstep. Float loops are ambient motion that runs forever, so turn them off under reduced motion and pause them off screen.

```css
@keyframes float-y { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-18px); } }
@keyframes float-orbit {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(8px, -12px) rotate(2deg); }
  50% { transform: translate(0, -20px) rotate(0deg); }
  75% { transform: translate(-8px, -12px) rotate(-2deg); }
}
@keyframes float-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
.depth-2 .float-loop { animation: float-y 10s ease-in-out infinite; }
.depth-3 .float-loop { animation: float-orbit 8s ease-in-out infinite; }
.float-loop:nth-child(2) { animation-delay: -2s; }
.float-loop:nth-child(3) { animation-delay: -4s; }
@media (prefers-reduced-motion: reduce) { .float-loop { animation: none; } }

.depth-2 img { filter: drop-shadow(0 10px 20px rgb(0 0 0 / 0.20)); }
.depth-3 img { filter: drop-shadow(0 25px 50px rgb(0 0 0 / 0.35)); }
.glow-blob {
  position: absolute; width: 600px; height: 600px; border-radius: 50%;
  background: radial-gradient(circle, var(--brand-color) 0%, transparent 70%);
  filter: blur(80px); opacity: 0.45; mix-blend-mode: screen;
}
```

The float sits on the image inside the layer, so it does not fight the layer's own scroll transform. Do not animate the glow's blur, which repaints a large area every frame.

### Section skeleton

```html
<section class="scene" data-scene="hero">
  <div class="layer depth-0" data-depth="0" aria-hidden="true"><!-- gradient or texture --></div>
  <div class="layer depth-1" data-depth="1" aria-hidden="true"><div class="glow-blob"></div></div>
  <div class="layer depth-2" data-depth="2" aria-hidden="true"><img class="float-loop" src="shape.png" alt=""></div>
  <div class="layer depth-3" data-depth="3">
    <img class="float-loop" src="product.png" alt="Glass of fresh orange juice with ice" width="1000" height="1200">
  </div>
  <div class="layer depth-4" data-depth="4">
    <h1>Pure. Fresh. Bright.</h1>
    <p>One supporting sentence.</p>
    <a class="cta" href="#flavors">See the flavors</a>
  </div>
  <div class="layer depth-5" data-depth="5" aria-hidden="true"><img src="sparkle.png" alt=""></div>
</section>
```

## 6. Performance, always

- Animate `transform` and `opacity`. `filter` and `clip-path` are acceptable for reveals but repaint. Never animate width, height, top, left, margin or padding. The details are in [motion-principles.md](motion-principles.md).
- Run motion only while it is visible. An `IntersectionObserver` adds an active class when an animated layer enters and removes it when it leaves, so float loops and particles pause off screen.
- Apply `content-visibility: auto` with `contain-intrinsic-size: auto 100vh` to heavy sections below the first one, never to the first section.
- Load the hero image eagerly with `fetchpriority="high"` (or preload it), lazy load images below the fold, and give every image `width`, `height` and a `srcset` where sizes vary. Never lazy load the largest image in the first view.
- On touch devices, with reduced motion, or on a low core count (`navigator.hardwareConcurrency <= 4` as a rough hint), switch to a lite mode. Turn off mouse tracking, float loops, particles and perspective zoom, and hide glow blobs. Keep simple one-shot reveals.
- With more than about 80 animated elements, cut back or lazy start them.
- Check in Chrome DevTools before shipping. Record a scroll in the Performance panel and look for long frames over 16 ms. Turn on layer borders in the Rendering panel and open the Layers panel to see how many layers are promoted, aiming for under about 20. Take two heap snapshots before and after a long scroll to see memory does not grow. The Coverage panel shows unused animation code.

`will-change`, `GSAP` tips and the measurement method are in [scroll-patterns.md](scroll-patterns.md) and in [../experiment-loop/frontend-performance.md](../experiment-loop/frontend-performance.md).

## 7. Accessibility, always

- Reduced motion turns off parallax, floats, zooms, particles and scale-in pins, and shows one-shot reveals in their end state. Build that branch with a gate, never by freezing a timeline, as [motion-principles.md](motion-principles.md) explains. A page this heavy should also offer its own motion switch, described there too.
- Real structure. One `h1` per page, headings in order, a `main` landmark, sections labeled when there are several, `lang` on the `html` element, and a skip link as the first focusable element.
- Every decorative layer, glow, particle and ghost text gets `aria-hidden="true"`, and decorative images get `alt=""`. Meaningful images get alt text that says what the product is and looks like.
- Text split into pieces for animation is read as one label. See [scroll-text-animations.md](scroll-text-animations.md).
- Keyboard. Every link and button is reachable, with a visible `:focus-visible` ring at 3 to 1 contrast. Scroll hijacking must keep working with arrow keys, Page Down and Space.
- Contrast over imagery. Test text against the lightest and darkest parts of the background behind it. A semi-opaque scrim behind the text is measurable. A text shadow halo helps but contrast tools cannot measure it, so do not rely on it alone.
- A loading curtain is `aria-hidden="true"`, short, and skipped under reduced motion. The real content is in the page behind it from the start.

## 8. Output and validation

Deliver one self-contained `HTML` file with inline `CSS` and script unless the owner asks for separate files. Load libraries from a pinned version on a `CDN` or from the project's package manager, comment each major section with the technique it uses, and list the techniques applied at the top of the file. In the report, mark each technique as checked in a browser, experimental, or limited in browser support.

Before reporting, check by hand or with a small script.

1. Every animated element has a `data-depth` and depth class, and every section has at least three layers.
2. Decorative layers carry `aria-hidden="true"`, and every `img` has an `alt` attribute.
3. A reduced motion branch exists, and in a browser with reduced motion emulated nothing moves and all content is visible.
4. No more than about 80 animated elements, and `will-change` is not declared statically.
5. Screenshots at 375 and 1440 px wide, scrolled through, show nothing hidden, overlapping text or sideways scrolling.

Raise these without being asked. `JPEG` product images, since they cannot be transparent. All assets at one size, since the composition then has no hero. No depth assignment for an element. A request for smooth animation with no reduced motion plan. Parallax with no performance plan. More than 80 animated elements.

## Related

- [scroll-patterns.md](scroll-patterns.md), scroll animation, the pinning, scrubbing, parallax and smooth scroll code.
- [scroll-reveals.md](scroll-reveals.md), clip-path, directional wipes and iris reveals.
- [scroll-text-animations.md](scroll-text-animations.md), text animation, the text techniques and their accessibility.
- [scroll-inter-section-and-blueprints.md](scroll-inter-section-and-blueprints.md), cinematic website, cross-section effects and full page plans.
- [motion-principles.md](motion-principles.md), reduced motion, the rules every effect here still follows.
- [landing-pages.md](landing-pages.md), hero section, the page structure these effects decorate.
- [brand-application.md](brand-application.md), brand, the mood and colors the scene expresses.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), performance, keeping heavy pages fast.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), budgets, page weight and vitals targets.
- [../verify-work/browser-checks.md](../verify-work/browser-checks.md), browser checks, scrolling the page in a real browser before reporting.
