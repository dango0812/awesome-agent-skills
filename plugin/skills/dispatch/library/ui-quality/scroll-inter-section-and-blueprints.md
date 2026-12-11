# Scroll inter-section effects and blueprints

Effects where an object persists, travels or grows across section boundaries, and five full page plans that combine the cinematic techniques for common briefs.

Keywords: inter-section animation, floating product, section transition, flip animation, shared element, scale-in pin, zoom into image, motion path, curved path, section peel, sticky reveal, page blueprint, product launch page, portfolio site, game landing page, 섹션 전환, 섹션 간 애니메이션, 제품 랜딩 페이지, 플립 애니메이션, 포트폴리오 사이트, 페이지 구성안

Plan first with [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), and build inside the reduced motion gate from [motion-principles.md](motion-principles.md). Under reduced motion, the traveling object simply sits in each section in its final place.

## 1. Floating product between sections

The signature move for a product brand. A product starts in the hero, rises through the boundary as the page scrolls, hovers between two sections of different color, owned by neither, then settles into the next section.

```css
.inter-section-product-wrapper { position: relative; z-index: 100; height: 0; pointer-events: none; } /* an anchor with no height */
.inter-section-product {
  position: absolute; top: 0; left: 0; right: 0; transform: translateY(-50%); /* centered on the boundary */
  display: flex; justify-content: center; pointer-events: none;
}
.inter-section-product img { width: clamp(280px, 35vw, 560px); }
```

```html
<section class="hero-section" style="background:#0a0014; min-height:100vh; position:relative; z-index:1">
  <!-- depth layers 0 to 2, and the text at depth 4. No product image here -->
</section>
<div class="inter-section-product-wrapper">
  <div class="inter-section-product"><img src="product.png" alt="Bottle of orange juice" class="float-loop"></div>
</div>
<section class="feature-section" style="background:#f5f0ff; min-height:100vh; position:relative; z-index:2; padding-top:15vh">
  ...
</section>
```

```js
function initFloatingProduct() {
  const img = document.querySelector('.inter-section-product img');
  // rise out of the hero, the shadow growing as it lifts
  gsap.timeline({ scrollTrigger: { trigger: '.hero-section', start: 'bottom 80%', end: 'bottom 20%', scrub: 1.5 } })
    .fromTo(img,
      { y: 0, scale: 0.85, filter: 'drop-shadow(0 10px 20px rgb(0 0 0 / 0.2))' },
      { y: '-8vh', scale: 1.05, filter: 'drop-shadow(0 40px 80px rgb(0 0 0 / 0.5))', duration: 0.5 })
    .to(img, { y: '-5vh', scale: 1.1, duration: 0.3 });
  // settle into the next section
  gsap.to(img, {
    y: '8vh', scale: 0.9, ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: '.feature-section', start: 'top 60%', end: 'top 20%', scrub: 1.5 },
  });
}
```

The wrapper has no height, so the product sits centered on the boundary between the two sections and the scroll timeline does the moving. A common version of this effect makes the product `position: sticky; top: 50vh` inside the zero-height wrapper, hoping it stays at the middle of the viewport. In the lab that did nothing, since a sticky element cannot leave its parent's box, and the product scrolled with the boundary exactly as with the absolute placement above. The source built the last phase by calling `gsap.to` inside the trigger's `onUpdate`, creating a new tween on every scroll frame. A second scrubbed tween with `immediateRender: false` does the same job once. A drop shadow filter on a large image repaints each frame, so watch the frame rate on a mid range phone.

## 2. Shared element morph across sections

The same element moves between layout spots in different sections. Large and centered in the hero, small and to the side in the features, full width in the detail section. The Flip plugin records where it was, moves it in the document, and animates the difference.

```js
gsap.registerPlugin(Flip);
function initFlipMorph() {
  const product = document.querySelector('.traveling-product');
  const spot = (name) => document.querySelector('.product-position-' + name);
  const moveTo = (target) => {
    const state = Flip.getState(product);
    target.appendChild(product);
    Flip.from(state, { duration: 0.9, ease: 'power3.inOut' });
  };
  ScrollTrigger.create({ trigger: '.feature-section', start: 'top 60%', onEnter: () => moveTo(spot('feature')), onLeaveBack: () => moveTo(spot('hero')) });
  ScrollTrigger.create({ trigger: '.detail-section', start: 'top 60%', onEnter: () => moveTo(spot('detail')), onLeaveBack: () => moveTo(spot('feature')) });
}
```

```html
<section class="hero-section">
  <div class="product-position-hero" style="width:500px; height:500px; margin:0 auto">
    <img class="traveling-product" src="product.png" alt="Product name" style="width:100%">
  </div>
</section>
<section class="feature-section">
  <div class="product-position-feature" style="width:280px; height:280px"></div>
  <div class="feature-text">...</div>
</section>
```

In the lab the element ended inside the detail spot after the move. Give each placeholder a fixed size so the layout does not jump when the element leaves. For a luxury pace, use about 1.4 s. Between routes of an app rather than sections of one page, the same idea is a shared element view transition, see [view-transitions.md](view-transitions.md).

## 3. Product growing up through the border

The product starts hidden below the section's bottom edge and grows up through it as the section arrives, like a plant breaking through soil. The section itself is the stage.

```css
.birth-section { position: relative; overflow: hidden; min-height: 100vh; }
.birth-product { position: absolute; bottom: -20%; left: 50%; transform: translateX(-50%); width: clamp(300px, 40vw, 600px); }
```

```js
function initClipBirth(section, product) {
  gsap.fromTo(product,
    { y: '120%', scale: 0.7, opacity: 0, filter: 'blur(8px)' },
    { y: '0%', scale: 1, opacity: 1, filter: 'blur(0px)', ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 20%', scrub: 1.2 } });
  gsap.to(product, {
    y: '-50%', opacity: 0, scale: 1.2, ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: section, start: 'bottom 60%', end: 'bottom top', scrub: 1 },
  });
}
```

The centering `translateX(-50%)` survives the animation. In the lab, `GSAP` 3.15 read it as `xPercent: -50` and kept it while animating `y`. The exit used the same per-frame tween pattern in the source and is rewritten the same way as above.

## 4. Scale-in pin

A pinned section starts with a small framed image that grows to fill the screen, then an overlay darkens it and the copy appears on top, before the page moves on. It feels like zooming into the world of the product.

```css
.pin-section { position: relative; height: 100vh; overflow: hidden; }
.pin-frame { position: absolute; inset: 0; overflow: hidden; }
.pin-media { width: 100%; height: 100%; object-fit: cover; }
.pin-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.8)); opacity: 0; }
.pin-content { position: absolute; bottom: 15%; left: 8%; right: 8%; color: white; }
```

```js
function initScaleInPin(section) {
  const q = gsap.utils.selector(section);
  return gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: '+=300%', pin: true, scrub: 1.5 } })
    .fromTo(q('.pin-frame'), { clipPath: 'inset(20% 20% round 20px)' }, { clipPath: 'inset(0% 0% round 0px)', duration: 0.4, ease: 'power2.inOut' })
    .fromTo(q('.pin-media'), { scale: 1.25 }, { scale: 1, duration: 0.4, ease: 'power2.inOut' }, 0)
    .fromTo(q('.pin-overlay'), { opacity: 0 }, { opacity: 0.6, duration: 0.2 }, 0.35)
    .from(q('.pin-line'), { y: 40, opacity: 0, stagger: 0.08, duration: 0.25 }, 0.45);
}
```

The source grew the image by animating its `width`, `left` and `top` along with a scale, which recalculates layout on every frame. Here the image stays full size and a `clip-path` inset opens the frame, while a slight scale on the media keeps the zoom feel. Visually it is the same move. Check the overlay keeps the copy at 4.5 to 1 contrast against the brightest part of the image.

## 5. Travel along a curved path

An object arcs across the page as the reader scrolls, as if floating or thrown, rather than sliding in a straight line.

```js
gsap.registerPlugin(MotionPathPlugin);
function initCurvedPath(product) {
  gsap.timeline({ scrollTrigger: { trigger: '.journey', start: 'top top', end: '+=400%', pin: true, scrub: 1.5 } })
    .to(product, {
      motionPath: {
        path: [{ x: 0, y: 0 }, { x: -200, y: -100 }, { x: 100, y: -300 }, { x: 300, y: -150 }, { x: 200, y: 50 }],
        curviness: 1.4, // 0 is straight lines, 2 is very curved
      },
      ease: 'none', duration: 1,
    })
    .to(product, { keyframes: { scale: [0.8, 1.1, 0.9, 1, 1.2] }, ease: 'none', duration: 1 }, 0);
}
```

The points are offsets from where the element starts. Leave `autoRotate` off to keep a product upright. The source passed `gsap.utils.interpolate([...])` as the scale value. That helper returns a function, which `GSAP` treats as a per-element value function, so the scale never followed the list. In the lab it ended at 0.8 instead of 1.2. Array keyframes, as above, passed through 0.8, 1.1, 0.9 and on to 1.2 at even steps.

## 6. Section peel

The upper section peels away to uncover the one below, like turning a page. The lower section sticks to the bottom of the viewport while the upper one is clipped away.

```css
.peel-container { position: relative; }
.peel-upper { position: relative; z-index: 2; min-height: 100vh; }
.peel-lower { position: sticky; bottom: 0; z-index: 1; min-height: 100vh; }
```

```js
gsap.fromTo('.peel-upper', { clipPath: 'inset(0 0 0% 0)' }, {
  clipPath: 'inset(0 0 100% 0)', ease: 'none',
  scrollTrigger: { trigger: '.peel-container', start: 'top top', end: 'center top', scrub: true },
});
gsap.from('.peel-lower .peel-content > *', {
  y: 30, opacity: 0, stagger: 0.1, duration: 0.6,
  scrollTrigger: { trigger: '.peel-container', start: '30% top', toggleActions: 'play none none reverse' },
});
```

## Choosing between them

| Situation | Technique |
|---|---|
| A brand or product site with a hero image | Floating product between sections |
| The product appears in several contexts | Shared element morph |
| The product should rise out of a section | Growing up through the border |
| A feeling of entering the product's world | Scale-in pin |
| The product goes on a journey | Curved path travel |
| An elegant handover between two sections | Section peel |
| A dark section handing over to a light one | Floating product, with the backgrounds changing beneath it |

## Five page blueprints

Each blueprint names the techniques and their order. Treat them as starting points, then cut. Every section listed here does not need its own effect, and the restraint rule in [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md) still applies.

### Drink brand launch

A premium juice brand. A glass floats in the hero, and the product rises between sections.

1. Intro curtain with the logo on black, splitting open.
2. Hero on a deep purple gradient. Depth 0 the gradient, depth 1 an orange glow in the brand color, depth 2 floating citrus slices, depth 3 the glass with a slow float, depth 4 a three word headline entering with split converge, depth 5 small splash particles.
3. The glass floats across the boundary into the next section.
4. Ingredients on warm cream, born from the top, with a large orange illustration at depth 3 and the ingredient line lighting up word by word as the glass arrives.
5. Flavors as a stack of three full screen cards (orange, mango, berry), each burying the last, each with its bottle at depth 3 and its name at depth 4.
6. A minimal dark call to action opened with a circle iris, an oversized bleed headline, and one form or button.

Palette from the source, as an example of the contrast it relies on. Hero `#0a0014` to `#2d0b4e`, glow `#ff6b00` and `#ff9900`, ingredients `#fdf4e7`, and the call to action back on `#0a0014`.

### Analytics software

A business analytics product that should feel modern and premium, with animated product screenshots.

1. Hero on midnight blue, opened from a keyhole with a window pane iris. Depth 0 a mesh gradient, depth 1 a faint `CSS` grid at 0.15 opacity, depth 2 low opacity shapes, depth 3 the dashboard screenshot with a very slight float, depth 4 a headline with a cylinder roll on the number (such as "10x"), depth 5 small glow dots.
2. A pinned feature zoom over about three screens. The dashboard screenshot scales in to fill the view, then three features enter one by one on a scrubbed timeline, from the left, the right and the center, each description revealed with a line clip wipe.
3. How it works, born from the top, with three steps entering from different directions and the step numbers using a weight animation.
4. Integrations in a horizontal scroll, with a scroll-speed marquee line.
5. Pricing as a curtain roll-up through the tiers, each price resolving with a scramble.
6. A dark call to action opened with a circle iris, a bleed headline and a button.

### Creative portfolio

A designer's portfolio, bold and experimental. The work is the hero.

1. Intro on stark black with no loading screen, shocking with the name immediately. A huge bleed title in an offset diagonal layout, first name high on the left, last name lower on the right, the role small and italic on the far right. A spotlight follows the pointer. A quiet "See work" link at the bottom right.
2. A scroll-speed marquee divider with availability and location.
3. Projects in a horizontal scroll, four full bleed panels, each title revealed with a line clip wipe and its description with the enter and leave effect. A diagonal wipe between projects. On hover, the project image is not scaled (a generic tell), so use a caption or cursor label change instead.
4. About through a section peel, with the portrait opening as a circle iris and the text revealed line by line.
5. Process as a pinned scrubbed timeline of three stages, each born from the top, with cylinder numbers.
6. Contact, minimal, opened with a circle iris, the email scrambling once on first hover.

### Game launch

Dark, cinematic and intense, with characters and deep environments.

1. Intro curtain styled as a game loader, the logo rolling in, splitting open.
2. Hero with all six depth levels. Distant sky heavily blurred, a fog layer with a screen blend, near terrain, the main character with a float, the title converging from the sides, and embers at depth 5. Optionally a spark trail following the pointer on fine pointer devices only.
3. A fly-through over about three screens, the background rushing toward the viewer, the character arriving from far away, and the title resolving with a scramble.
4. Lore as a long pinned passage lighting up word by word, with slow particles and a faint character silhouette at depth 1. Keep it short, since the pin grows with the word count.
5. Characters as a stack of four full screen cards, names rolling in, descriptions wiping in, stat bars filling on entry, and each buried card shrinking and blurring.
6. A world map in a horizontal scroll of five zones, zone titles in the offset layout, environment art at different parallax speeds.
7. Pre-order opened with a window pane iris and a bleed headline.

### Luxury product shop

A high end watch or jewelry brand. Every animation whispers. The product is the hero.

1. Hero on white or soft cream with no loading screen. A very faint warm glow at about 0.2 opacity, thin line decoration at 0.3, the watch centered with generous space and a slow 14 s float with tiny movement, the brand name in a thin weight with wide tracking. Parallax factors halved, depth 3 at about 0.3.
2. The watch moves from the hero center to the left of a detail view with a shared element morph over about 1.4 s, while the detail text reveals line by line on the right.
3. Materials on beige, the product growing up through the section border, close ups fading in gently from below, and text lines revealed 0.2 s apart.
4. Craftsmanship born from the top, a gentle scale-in on a video or photo of the maker, and very slow word lighting.
5. The collection through a section peel into a horizontal gallery of four variants, each with a clip wipe caption.
6. Purchase opened with a small, slow circle iris (about 2 s), showing price, materials and add to cart, with trust signals revealed line by line.

## Combinations that recur

| Name | Techniques |
|---|---|
| Product hero | Floating product between sections, top-down birth, split converge title, word lighting |
| Cinematic chapter | Pinned section, scrubbed timeline, curtain roll-up, enter and leave text |
| Technical premium | Window pane iris, scale-in pin, line clip wipe, cylinder numbers |
| Editorial | Bleed typography, offset diagonal title, horizontal scroll, diagonal wipe |
| Minimal luxury | Shared element morph, section peel, masked line reveal, halved parallax |

## Related

- [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md), cinematic website, the planning steps and depth system behind these plans.
- [scroll-patterns.md](scroll-patterns.md), pinned sections, the scroll mechanics each effect uses.
- [scroll-reveals.md](scroll-reveals.md), clip-path, the iris, curtain and wipe reveals named in the blueprints.
- [scroll-text-animations.md](scroll-text-animations.md), text animation, the headline techniques named in the blueprints.
- [view-transitions.md](view-transitions.md), shared element, the same morph between routes of an app.
- [landing-pages.md](landing-pages.md), landing page, the conversion structure under the cinematic layer.
