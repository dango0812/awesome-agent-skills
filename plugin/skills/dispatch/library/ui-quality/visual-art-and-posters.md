# Visual art, posters and small animated images

How to make a single still piece, such as a poster, an art print or a cover, from a written design philosophy to a checked PNG or PDF, plus small looping GIFs for chat and emoji.

Keywords: poster, poster design, art print, canvas design, visual art, design philosophy, static image, cover art, png, pdf, print size, a2 poster, 300 dpi, safe margin, typography poster, animated gif, emoji gif, looping gif, pillow, 포스터, 포스터 디자인, 아트 프린트, 비주얼 아트, 인쇄용 이미지, 움짤, 이모지 gif

## When to open this

Open it when someone asks for a poster, a piece of art, a cover, a single striking image or a short looping GIF. For art made by an algorithm with seeds and sliders, open [generative-art.md](generative-art.md). For a slide deck, use the `slides` card. For an ad or a social post that must sell, the `marketing-copy` card owns the message, and [../marketing-copy/image-creation.md](../marketing-copy/image-creation.md) covers images for campaigns.

What you hand over for a still piece.

1. A short design philosophy, as Markdown.
2. One finished page as PNG or PDF, unless more pages were asked for. Name the size and the resolution in the report.

Make original work. Do not copy a known artist's piece or signature style, and do not reproduce logos or characters you were not given. Treat any uploaded reference as a source of mood, color or structure unless the person says to use it as is.

## Step 1. Write the design philosophy

The philosophy is an aesthetic stance, not a description of one layout. It guides the piece, and it could guide other pieces too.

1. Name the movement in one or two words, such as Brutalist Joy, Chromatic Silence or Metabolist Dreams.
2. Write four to six short paragraphs about how the stance shows in space and form, color and material, scale and rhythm, composition and balance, and visual hierarchy.
3. Say each idea once. Do not restate color theory or spacing rules in several paragraphs.
4. Keep it general. Do not name the subject of the request inside the philosophy. The subject enters in step 2.
5. Set the bar. State that the result should look labored over by someone at the top of the field, with every placement deliberate. You will judge the image against this.
6. Leave room. Be specific about direction and open about the exact choices.
7. Stress that words are few. The piece is about 90 percent image and 10 percent essential text.

Example movements, condensed. A real philosophy is four to six full paragraphs.

| Movement | Stance | How it shows |
| --- | --- | --- |
| Concrete Poetry | Meaning through monumental form | Massive color blocks, one huge word and tiny labels, hard spatial divisions. Text as a rare, heavy gesture, never paragraphs |
| Chromatic Language | Color as the information system | Precise geometric color zones carry meaning. Small sans serif labels only anchor what the color already says |
| Analog Meditation | Quiet attention, texture and air | Paper grain, ink bleed, wide empty space. Images dominate and breathe. Type whispers in short phrases |
| Organic Systems | Clustering and modular growth | Rounded forms, natural groupings, color from nature. The story told through arrangement and simple marks, with labels floating in space |
| Geometric Silence | Order and restraint | A strict grid, stark graphics or bold photography, dramatic empty space. Small exact type and large quiet zones |

## Step 2. Find the quiet reference

Find the thread in the request that gives the piece its meaning, and build it into the work without naming it. Someone who knows the subject should feel it in the forms, counts or colors. Everyone else simply sees a strong composition. The method is the same as in [generative-art.md](generative-art.md), step 2.

## Step 3. Compose the page

Treat it as art even when the subject is a film, a game or a book. Cartoonish or amateur is never the goal.

A direction that works well when nothing else is asked for. Borrow the visual language of systematic observation. Dense accumulations of marks, repeated elements and layered patterns that reward a long look. Sparse, clinical type and small reference markers, as if the page were a plate from an imaginary science. A limited palette that feels chosen. One or two short phrases placed quietly. The tension between an analytical look and a human subject is the point.

Rules for the page.

- Repeating patterns and clean, exact shapes. Precision reads as care.
- Few colors, related to each other. See [color-and-contrast.md](color-and-contrast.md).
- Text is part of the image. Its scale follows the context. A punk venue poster can shout, a ceramics studio piece whispers. Most of the time, a thin weight looks best.
- Use typefaces with character, more than one where it helps, and make type part of the art rather than a caption on top. Use only fonts whose license allows embedding in images and PDFs, such as those under the SIL Open Font License, and ship the files with the piece if it will be edited later. See [typography.md](typography.md).
- Nothing touches the edge by accident, nothing overlaps by accident, and everything sits inside a safe margin. This is not negotiable for professional work.

### Sizes and resolution

| Use | Size | Pixels at 300 dpi |
| --- | --- | --- |
| A4 print | 210 by 297 mm | 2480 by 3508 |
| A3 print | 297 by 420 mm | 3508 by 4961 |
| A2 poster | 420 by 594 mm | 4961 by 7016 |
| Screen or social | Ask for the platform size | At the device size, often at 2x |

Print shops often want a bleed, a few millimetres of background beyond the trim, and sometimes CMYK color. A browser makes RGB PDFs. Ask the printer for their specification, and say in the report if the file still needs a bleed or a CMYK conversion.

### Build it as a page and render it

HTML and CSS sized in millimetres, rendered by a headless browser, give exact type, a PDF at the real paper size and a 300 dpi PNG from the same source. This poster and the check below ran in the lab with Playwright and Microsoft Edge. The PNG came out 4963 by 7019 pixels and the PDF page 1191 by 1684 points, within a few pixels of exact A2, since the browser rounds the page to whole CSS pixels.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Quiet Orbit</title>
<style>
  @page { size: 420mm 594mm; margin: 0; }
  html, body { margin: 0; }
  .poster { position: relative; width: 420mm; height: 594mm; overflow: hidden;
            background: #f2efe8; color: #1d2b44; font-family: Georgia, serif; }
  .field { position: absolute; inset: 30mm 30mm 140mm 30mm; display: grid;
           grid-template-columns: repeat(12, 1fr); gap: 4mm; align-content: start; }
  .field i { aspect-ratio: 1; border-radius: 50%; background: currentColor; }
  .title { position: absolute; left: 30mm; bottom: 60mm; margin: 0;
           font-size: 40mm; font-weight: 400; line-height: 1; letter-spacing: -0.02em; }
  .meta { position: absolute; right: 30mm; bottom: 30mm; margin: 0; text-align: right;
          font: 300 7mm/1.3 "Segoe UI", sans-serif; }
</style>
</head>
<body>
<div class="poster" id="poster">
  <div class="field" id="field" data-check-children></div>
  <h1 class="title" data-check>Quiet Orbit</h1>
  <p class="meta" data-check>Seoul, 2026<br>Hall 3</p>
</div>
<script>
  // 96 dots sized by a seeded sequence, so the same seed always gives the same poster.
  let a = 42;
  const rand = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const field = document.getElementById('field');
  for (let i = 0; i < 96; i++) {
    const dot = document.createElement('i');
    dot.style.transform = `scale(${(0.25 + 0.75 * rand()).toFixed(3)})`;
    field.append(dot);
  }
</script>
</body>
</html>
```

A lesson from the lab. The first version had no `align-content: start`. The grid rows stretched to fill the tall box, the round dots grew with them, and the field ran off the right edge. `overflow: hidden` hid it, so the page looked cropped rather than broken. Check shapes as well as text.

### Check it with a script, then with your eyes

This check measures the ink of each marked text block (the text itself, not its box) against a safe margin, looks for overlaps between marked blocks, checks every shape inside a `data-check-children` container, then writes the PNG at 300 dpi and the PDF at the page size. It flagged the cropped dot field above and a caption moved to 10 mm from the edge.

```js
// Usage: node check.mjs <path to playwright-core> <poster.html> [safe margin in mm]
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2]);
const marginMm = Number(process.argv[4] ?? 20);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 2300 }, deviceScaleFactor: 300 / 96 });
await page.goto(pathToFileURL(process.argv[3]).href);
await page.evaluate(() => document.fonts.ready);
const problems = await page.evaluate((m) => {
  const frame = document.getElementById('poster').getBoundingClientRect();
  const range = document.createRange();
  const ink = (el) => { range.selectNodeContents(el); return range.getBoundingClientRect(); };
  const outside = (r) => r.left < frame.left + m || r.top < frame.top + m || r.right > frame.right - m || r.bottom > frame.bottom - m;
  const texts = [...document.querySelectorAll('[data-check]')];
  const out = texts.filter((el) => outside(ink(el))).map((el) => `outside the margin: ${el.textContent.trim()}`);
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const p = ink(texts[i]), q = ink(texts[j]);
    if (p.left < q.right && q.left < p.right && p.top < q.bottom && q.top < p.bottom) out.push(`overlap: ${texts[i].textContent.trim()}`);
  }
  for (const el of document.querySelectorAll('[data-check-children] > *'))
    if (outside(el.getBoundingClientRect())) { out.push(`shape outside the margin in #${el.parentElement.id}`); break; }
  return out;
}, marginMm * 96 / 25.4);
await page.locator('#poster').screenshot({ path: 'poster.png' });
await page.pdf({ path: 'poster.pdf', preferCSSPageSize: true, printBackground: true });
console.log(problems.length ? problems : 'no layout problems');
await browser.close();
```

The lab run passed `channel: 'msedge'` to `launch` to use the installed Edge. Without it, Playwright needs its own browser download. A clean script does not mean a good poster. Open the PNG, look at it whole and as a small thumbnail, and judge the hierarchy, the balance and the empty space against the philosophy. Confirm every font actually loaded, since a silent fallback to a system font changes the whole piece. For a quick look, Pillow's `Image.thumbnail` makes a small copy you can open.

Other tools work too. Pillow or an SVG file for pure shapes, or a PDF library for vector print output. Whatever you use, render the final file and look at it before you report.

## Step 4. Refine, do not add

Assume the first version is not good enough for a gallery wall. On the second pass, do not reach for another shape, a filter or a new font. Ask how to make what is already there more coherent with the philosophy. Tighten spacing, align to the grid, remove an element that competes, adjust one color. Then check again.

## More than one page

When more pages are asked for, treat the first page as the opening of a small book. Each next page follows the same philosophy with its own twist, so the set tells a quiet story. Bundle them in one PDF or as numbered PNGs.

## Small animated GIFs

For a reaction GIF, a custom emoji or a short loop in chat. One source gave these figures for a common chat tool. Emoji about 128 by 128 pixels and under 3 seconds, message GIFs up to about 480 by 480, 10 to 30 frames per second, 48 to 128 colors. Not verified against that tool's current limits, so check the platform's own rules before you promise a size.

How to make one.

1. Draw each frame with Pillow's `ImageDraw` (ellipse, polygon, line, rectangle) at 3 or 4 times the final size, then shrink with `LANCZOS`, so edges stay smooth.
2. Lines at least 2 pixels wide at the final size. Hairlines look broken in a GIF.
3. Give shapes some depth. A highlight, a ring, a smaller shape inside a larger one, a dark outline on a light shape, a soft glow made by drawing a larger, paler copy behind the shape, a vertical gradient instead of a flat background. Build complex shapes such as hearts or snowflakes from polygons and ellipses, with points calculated so the symmetry holds. Use vivid colors that contrast with each other.
4. Do not render emoji fonts into frames. They differ between systems and often fail.
5. Build one palette from all frames and quantize every frame to it, so colors do not flicker.
6. A loop must end where it begins. Use `t = i / frames`, not `i / (frames - 1)`, so the last frame leads into the first.
7. GIF stores each frame delay in hundredths of a second. In the lab, a delay of 83 ms came back as 80 ms. Choose delays that are whole tens of milliseconds, such as 50 ms for 20 frames per second. Browsers also slow down very short delays, so stay at 20 ms or more (not verified in the lab).
8. A GIF cannot follow `prefers-reduced-motion`. In a product interface, offer a still image or a pause control. See [motion-principles.md](motion-principles.md).

Motion ideas, each a formula over the frame index. Shake, a small sine offset with a little noise. Pulse, scale between about 0.8 and 1.2 along a sine. Heartbeat, two quick pulses and a pause. Bounce, falling with an ease in and landing with a bounce ease. Spin, `image.rotate(angle, resample=Image.BICUBIC)`, or a sine on the angle for a wobble. Fade, `Image.blend` or an alpha ramp. Slide, ease out from outside the frame, or back out for an overshoot. Zoom, scale and crop the center. Burst, particles with random angle and speed, gravity added each frame, fading out. Combine two for more life.

This loop ran in the lab with Pillow 12.1.1 and gave a 128 by 128 GIF of 30 frames at 50 ms each, looping forever, about 31 KB.

```python
import math
from PIL import Image, ImageDraw

W = H = 128
FPS, FRAMES, SCALE = 20, 30, 4          # 1.5 seconds, drawn at 4x

def frame(i):
    t = i / FRAMES                       # the last frame leads into the first
    h = abs(math.sin(math.pi * t))       # 0 on the floor, 1 at the top
    y = 92 - 64 * h
    squash = 1 + 0.25 * max(0.0, 1 - h * 6)
    rx, ry, s = 18 * squash, 18 / squash, SCALE
    im = Image.new("RGB", (W * s, H * s), (250, 246, 238))
    d = ImageDraw.Draw(im)
    d.line([(16 * s, 111 * s), (112 * s, 111 * s)], fill=(60, 30, 20), width=3 * s)
    d.ellipse([(64 - rx) * s, (y + 18 - 2 * ry) * s, (64 + rx) * s, (y + 18) * s],
              fill=(222, 84, 52), outline=(60, 30, 20), width=3 * s)
    return im.resize((W, H), Image.LANCZOS)

frames = [frame(i) for i in range(FRAMES)]
sheet = Image.new("RGB", (W, H * FRAMES))
for i, f in enumerate(frames):
    sheet.paste(f, (0, H * i))
palette = sheet.quantize(colors=48, method=Image.Quantize.MEDIANCUT)
gif = [f.quantize(palette=palette, dither=Image.Dither.NONE) for f in frames]
gif[0].save("bounce.gif", save_all=True, append_images=gif[1:],
            duration=1000 // FPS, loop=0, optimize=True, disposal=2)
```

Make the file smaller only when asked or when a limit requires it. In order of least visible loss: drop duplicate frames, use fewer colors (48 instead of 128), lower the frame rate or shorten the loop, then reduce the size. Check the result by reopening it with `Image.open` and reading `n_frames`, `info['duration']`, `info['loop']` and the file size, and look at a strip of frames side by side.

## Check your work

1. The philosophy exists, names a movement and never names the subject.
2. The rendered file was opened and looked at, at full size and as a thumbnail.
3. No text or shape sits outside the safe margin or overlaps by accident. The script and your eyes agree.
4. Fonts loaded and are licensed for the use.
5. The size, resolution and format match the use, and the report says what a printer may still need.
6. For a GIF, the loop is seamless, the delay is what you meant, and the size fits the platform.

## Related

- [generative-art.md](generative-art.md), design philosophy, the seeded and interactive version of the same method.
- [typography.md](typography.md), typography poster, choosing and pairing typefaces.
- [color-and-contrast.md](color-and-contrast.md), palette, building a small deliberate palette.
- [layout-and-spacing.md](layout-and-spacing.md), safe margin, grids, alignment and empty space.
- [motion-principles.md](motion-principles.md), animated gif, timing, easing and reduced motion.
- [design-direction.md](design-direction.md), canvas design, choosing an aesthetic direction on purpose.
- [../marketing-copy/image-creation.md](../marketing-copy/image-creation.md), poster design, images made for campaigns and ads.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), png, capturing and checking rendered images.
