# Generative and algorithmic art

How to make original art with code, from a written philosophy to a seeded p5.js sketch in one self-contained page with controls to explore its variations.

Keywords: generative art, algorithmic art, creative coding, p5.js, processing, flow field, particle system, perlin noise, noise field, seeded randomness, random seed, reproducible art, parametric art, voronoi, circle packing, l-system, recursion, interactive sketch, 제너러티브 아트, 알고리즘 아트, 크리에이티브 코딩, 생성 예술, 파티클, 노이즈 필드, 시드 랜덤

## When to open this

Open it when someone asks for art made with code, generative or algorithmic art, a flow field, a particle system, or a sketch they can play with. For one still image such as a poster, open [visual-art-and-posters.md](visual-art-and-posters.md). For motion inside a product interface, open [motion-principles.md](motion-principles.md).

What you hand over.

1. A short philosophy, as Markdown. It names the idea and explains how the code will express it.
2. One self-contained HTML page. It holds the sketch, its parameters, controls to change them, seed navigation, and a button to save a PNG. It opens by double click in any browser with no build step.

Make original work. Do not copy a known artist's piece, style signature or series. Take ideas from processes (noise, growth, packing), not from someone's finished work.

## Step 1. Write the philosophy

The philosophy is a small manifesto for a computational way of seeing. It is not a description of one picture. The beauty is meant to live in the process, so each run with a new seed is a new piece.

How to write it.

1. Name the movement in one or two words, such as Organic Turbulence, Quantum Harmonics or Emergent Stillness.
2. Write four to six short paragraphs. Cover how the idea shows through the computation. Which mathematical relationships drive it? What role do noise and randomness play? How do particles or fields behave? How does the system change over time? Which parameters vary, and what complexity emerges from them?
3. Say each idea once. Do not restate noise theory or particle behavior in several paragraphs unless you add something new.
4. Set the bar. State that the algorithm should feel refined over many careful passes by someone at the top of the field, with every parameter tuned on purpose. This is the standard you will judge the code against.
5. Leave room. Be specific about the direction, and leave the exact implementation choices open, so the build step can make good interpretive decisions.

Example movements, condensed. A real philosophy is four to six full paragraphs.

| Movement | Idea | How the code shows it |
| --- | --- | --- |
| Organic Turbulence | Order emerging from chaos under natural law | A flow field from layered Perlin noise. Thousands of particles follow it and leave trails that build into density maps. Several noise octaves make calm zones and turbulent ones. Fast particles burn bright, slow ones fade |
| Quantum Harmonics | Separate things that behave like waves | Particles on a grid each carry a phase that moves with a sine wave. Nearby phases interfere. In phase makes bright nodes, out of phase makes voids, and mandalas emerge |
| Recursive Whispers | The same shape at every scale | Branches that split recursively, angles held near golden ratios with a little noise to break symmetry. Line weight thins at each level. L-systems or recursive subdivision |
| Field Dynamics | Invisible forces made visible by what they move | Vector fields from functions or noise. Particles are born at the edges, flow along field lines and die at equilibrium or the border. Only their traces are drawn |
| Stochastic Crystallization | Random processes settling into order | Random points relaxed into circle packing or a Voronoi tiling. Cells push apart until they settle. Color follows cell size, neighbor count or distance from the center |

## Step 2. Find the quiet reference

Before you write code, find the thread in the request that gives the piece its meaning. Then hide it inside the system as a subtle reference, not a literal picture. Someone who knows the subject should feel it in the rhythm, the counts or the colors. Everyone else should simply see a strong composition. Think of a jazz player quoting another tune inside a solo.

Examples. A piece for a sailing club might take its noise scale from wave periods and its palette from signal flags. A piece about a city might seed its particle births from the grid of its old map. Keep it inside parameters and behavior. Do not draw the boat.

## Step 3. Build the algorithm

### Start from the philosophy, not a menu

Ask how this philosophy becomes code, not which famous pattern to use.

- Organic emergence suggests things that accumulate or grow over time, random processes held by natural rules, and feedback between parts.
- Mathematical beauty suggests geometric ratios, trigonometric harmonics and exact calculations that give unexpected patterns.
- Controlled chaos suggests random variation inside strict bounds, bifurcation and phase changes, and order rising from disorder.

Aim for most of the work to come from the algorithm and a small part from a few tuned parameters.

### Seed everything

The same seed must always give the same image. That is what makes a series, a favorite you can return to, and a print you can redo.

```js
// p5.js: seed both random sources before drawing anything.
randomSeed(params.seed);
noiseSeed(params.seed);
```

Rules that keep runs identical. Each was checked in the lab by hashing the canvas pixels for the same seed three times and for a different seed once.

- Use only the seeded `random()` and `noise()`. One stray `Math.random()` breaks reproducibility.
- Re-seed at the start of every full redraw, not only in `setup()`.
- Fix the canvas size and call `pixelDensity(1)` when you need identical pixels. On a high density screen p5 draws at a higher pixel ratio by default, so the same seed gives different pixel data on different displays.
- If the piece animates, tie randomness to the frame count or the seed, never to wall clock time.

Without p5, use a small seeded generator. This one and the string hash were run in Node 24 and gave the same sequence for the same seed.

```js
// mulberry32: a tiny seeded generator, returns floats in [0, 1).
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// FNV-1a, to turn a word or a title into a seed.
function hashSeed(text) {
  let h = 0x811c9dc5;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
const rand = mulberry32(hashSeed('quiet orbit'));
```

### Choose parameters from the system

Ask what qualities of this system should be adjustable, not which pattern types to offer. Typical kinds.

| Kind | Example |
| --- | --- |
| Quantity | Particle count, branch depth, number of cells |
| Scale | Noise scale, step length, stroke weight |
| Speed | Step size per frame, decay rate |
| Probability | Chance of a branch splitting, chance of a color change |
| Ratio | Branch length ratio, palette weights |
| Angle | Branch angle, field rotation |
| Threshold | Speed at which a particle dies, density at which color shifts |

Always include the seed. Keep defaults at the values you tuned. Give each slider a range where every value still looks intended.

### Craft standards

- Balance. Complexity without visual noise, order without stiffness.
- Color. A planned palette of a few related colors, not random RGB values. See [color-and-contrast.md](color-and-contrast.md).
- Composition. Even random work needs a focal area, flow and quiet space.
- Performance. An animated sketch should run smoothly. Draw trails into an offscreen buffer made with `createGraphics()`, avoid creating objects every frame, cap particle counts, and use `noLoop()` with `redraw()` for still pieces.
- Reproducibility. The same seed always gives the same output.

### p5.js versions

p5.js 2.0 removed `preload()`. Load images and fonts in an `async setup()` with `await loadImage(...)`, or with callbacks. Code written for 1.x that uses `preload()` logs an error under 2.x. Pin an exact version, whether you load it from a CDN or embed a local copy, and write for that version. If the page must work offline, inline the library or ship it next to the page.

## Step 4. The viewer page

One HTML file holds everything. A canvas area, and a sidebar with these sections in this order.

1. Seed. Shows the current seed, with Previous, Next and Random buttons, and a number field with a Go button to jump to a seed.
2. Parameters. One labeled control per parameter, usually a slider with its current value shown. The canvas updates as the value changes.
3. Colors, only if the piece needs them. Color pickers for palette entries. Skip it for fixed or one-color pieces.
4. Actions. Regenerate, Reset to the tuned defaults, and Download PNG.

Style the sidebar quietly in the house style of whoever asked, or in a neutral style, so the art is the loudest thing on the page.

This page ran in Microsoft Edge through Playwright in the lab. The same seed gave identical pixels three times, the next seed differed, the console stayed clean, and the download produced `sketch-seed-42.png`. The lab copy loaded p5.js 2.4.0 from a local file. Replace the script source with your pinned copy.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Seeded flow field</title>
<script src="p5.min.js"></script>
<style>
  body { margin: 0; display: flex; gap: 16px; font: 14px system-ui, sans-serif; }
  #canvas { flex: 1; }
  aside { width: 260px; padding: 16px; }
  label { display: block; margin-top: 12px; }
</style>
</head>
<body>
<div id="canvas" role="img" aria-label="Generative flow field artwork"></div>
<aside>
  <h2>Seed <output id="seed-out"></output></h2>
  <button id="prev">Previous</button> <button id="next">Next</button> <button id="random">Random</button>
  <label>Jump to seed <input id="jump" type="number" min="0"></label> <button id="go">Go</button>
  <h2>Parameters</h2>
  <label>Particles <input id="count" type="range" min="100" max="3000" step="100" value="1200"></label>
  <label>Noise scale <input id="noise" type="range" min="0.001" max="0.02" step="0.001" value="0.006"></label>
  <h2>Actions</h2>
  <button id="regen">Regenerate</button> <button id="reset">Reset</button> <button id="save">Download PNG</button>
</aside>
<script>
const DEFAULTS = { seed: 42, count: 1200, noiseScale: 0.006, steps: 120 };
let params = { ...DEFAULTS };
const $ = (id) => document.getElementById(id);

new p5((p) => {
  p.setup = () => { p.createCanvas(600, 600).parent('canvas'); p.pixelDensity(1); p.noLoop(); };
  p.draw = () => {
    p.randomSeed(params.seed); p.noiseSeed(params.seed);
    p.background(246, 242, 234);
    p.stroke(30, 40, 60, 18);
    for (let i = 0; i < params.count; i++) {
      let x = p.random(p.width), y = p.random(p.height);
      for (let s = 0; s < params.steps; s++) {
        const a = p.noise(x * params.noiseScale, y * params.noiseScale) * p.TWO_PI * 2;
        const nx = x + Math.cos(a), ny = y + Math.sin(a);
        p.line(x, y, nx, ny); x = nx; y = ny;
        if (x < 0 || x > p.width || y < 0 || y > p.height) break;
      }
    }
    $('seed-out').textContent = params.seed;
  };
  const set = (patch) => { Object.assign(params, patch); p.redraw(); };
  $('prev').onclick = () => set({ seed: Math.max(0, params.seed - 1) });
  $('next').onclick = () => set({ seed: params.seed + 1 });
  $('random').onclick = () => set({ seed: Math.floor(Math.random() * 1e6) }); // picks a seed, the art stays seeded
  $('go').onclick = () => set({ seed: Number($('jump').value) || 0 });
  $('count').oninput = (e) => set({ count: Number(e.target.value) });
  $('noise').oninput = (e) => set({ noiseScale: Number(e.target.value) });
  $('regen').onclick = () => p.redraw();
  $('reset').onclick = () => { params = { ...DEFAULTS }; $('count').value = DEFAULTS.count; $('noise').value = DEFAULTS.noiseScale; p.redraw(); };
  $('save').onclick = () => p.saveCanvas(`sketch-seed-${params.seed}`, 'png');
});
</script>
</body>
</html>
```

Requirements to check before you hand it over.

- Every parameter has a control, and every control has a visible label.
- Seed display, Previous, Next, Random and Jump all work.
- Regenerate, Reset and Download PNG all work.
- The canvas has a text alternative, such as `role="img"` with an `aria-label` that says what the piece is.
- An animated piece respects `prefers-reduced-motion` by starting paused or drawing a still frame, and offers a pause button. See [motion-principles.md](motion-principles.md).

## Variations and series

Seed navigation already lets people browse variations. When they want a curated set, add it to the same page.

- Seed presets, such as buttons for Variation 1 at seed 42 and Variation 2 at seed 127.
- A gallery mode that draws small thumbnails of many seeds side by side, for example seeds 1 to 100 when asked for a hundred variations.

Think of it as a series of prints from one plate. The algorithm stays fixed, and each seed shows another side of it.

## Check your work

1. Open the page in a real browser. The console is clean.
2. Hash or compare the canvas output for one seed twice. It must match. A different seed must differ.
3. Look at screenshots of at least five seeds, including the extremes of each slider. Reject settings that look broken, empty or muddy, and narrow the slider ranges.
4. Test the PNG download and confirm the file name carries the seed.
5. If it animates, watch it for a minute on a slower machine or with CPU throttling, and check that it stays smooth.
6. Report the seed and parameter values of the favorites you show, so anyone can reproduce them.

The whole process in short. Read the intent, write the philosophy, find the quiet reference, build the algorithm, choose the parameters, build the controls, check the output.

## Related

- [visual-art-and-posters.md](visual-art-and-posters.md), design philosophy, still images, posters and the shared philosophy step.
- [motion-principles.md](motion-principles.md), reduced motion, when motion earns its place and how to respect reduced motion.
- [color-and-contrast.md](color-and-contrast.md), palette, building a planned palette.
- [design-direction.md](design-direction.md), one bold idea, choosing an aesthetic direction on purpose.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), screenshots, checking the page in a real browser.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), screenshots, capturing visual evidence of the output.
