# Motion showcase capture and export

How to capture a showcase loop frame by frame with a fake clock, check its seam, empty beat, rest and overflow, and export `MP4` and `GIF` files, plus how to work from design file layers.

Keywords: fake clock capture, frame capture, seamless loop check, seam, contact sheet, psnr, ffmpeg, mp4 export, gif export, palettegen, h.264, web animations api, design file layers, stroke-dashoffset, 영상 캡처, 프레임 캡처, 루프 검사, 움짤 만들기, 영상 내보내기

This file continues [motion-showcase-loops.md](motion-showcase-loops.md). Build the page and its motion there first, including the capture contract (`?capture`, `__start` and `__tick`), then come here.

## Capture with a fake clock

Never record in real time. A screen recording drops and doubles frames. Drive the page's clock yourself and screenshot each step.

- Step the clock in whole milliseconds that average 1000 divided by 60.
- Record about 15 frames before `__start`, then one full cycle starting from the frame just before the start (the empty state), then about 10 frames past it.
- Seek every running `CSS` transition to the time since its state class changed, using the Web Animations `API`.

```js
// Playwright. First page.goto(url + '?still') and save cap/still.png, then page.goto(url + '?capture').
const fps = 60, cycleFrames = cycleSeconds * fps, PRE = 15;
let elapsed = 0, acc = 0, n = 0;
const shot = () => page.screenshot({ path: `cap/frames/${String(n++).padStart(5, '0')}.png` });
for (let i = 0; i < PRE; i++) await shot(); // frames 0 to 14, the empty state before __start
await page.evaluate(() => { window.__start(); window.__clock = 0; window.__markClock = 0; });
for (let i = 0; i < cycleFrames + 10; i++) {
  acc += 1000 / fps;
  const step = Math.round(acc) - elapsed; // whole milliseconds
  elapsed += step;
  await page.evaluate((step) => {
    const mark = window.__mark;
    window.__tick(step / 1000);
    window.__clock += step;
    // __late: seconds the state change overshot its exact phase boundary
    if (window.__mark !== mark) window.__markClock = window.__clock - Math.round((window.__late || 0) * 1000);
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = window.__clock - window.__markClock; }
  }, step);
  await shot();
}
```

The page sets `window.__mark` to a new value on every change of the stage's state classes, and `window.__late` to how far past its phase boundary that change landed. Frame 14 is the last empty frame before the start, which is why the checks and exports below begin there. This loop captured a test page in the lab. The test also caught a real bug. When the cycle wrapped, the intro restarted one tick late, because the state change was stamped at the tick time instead of the exact phase boundary. Record how far past the boundary each state change happened and subtract it, as above.

## Check the motion before any export

| Check | Passes when |
|---|---|
| Seam | The first frame of the window equals the frame one cycle later |
| Empty beat | Every empty beat frame equals the frame before `__start`. This catches script state the reset missed, which the seam cannot see |
| Rest | The last frame before the dissolve equals the still, so every story came back to the design |
| Overflow | Outside the clip mask nothing moves. For an app frame every frame equals the empty first frame. For cards every story frame equals the still. Grow the mask a few pixels to cover shadows |

Equal means identical, or at most one color level apart. In the lab, frames with blurred layers came out one level apart at the same moment of the loop (`PSNR` above 74 dB), so an exact hash comparison gave false failures.

Then look at a contact sheet for ghosting, pops, content moving ahead of its card, and stories too timid to see.

```bash
ffmpeg -start_number 14 -i cap/frames/%05d.png -vf "select='not(mod(n\,12))',scale=200:-1,tile=5x4" -frames:v 1 contact.png
```

Fix, recapture and check again, at most three rounds. Then report what still fails, without exporting. Never encode before the still check and these checks pass, unless the owner accepted a named exception. On the first design of a session, show the contact sheet before exporting so the direction is cheap to change.

## Export

```bash
# MP4: one cycle of 60 fps frames starting at the empty frame
ffmpeg -framerate 60 -start_number 14 -i cap/frames/%05d.png -frames:v 720 \
  -c:v libx264 -crf 15 -preset slow -pix_fmt yuv420p -movflags +faststart name-x.mp4
# Loop GIF, 960 px wide, 20 fps, its own palette
ffmpeg -framerate 60 -start_number 14 -i cap/frames/%05d.png \
  -vf "trim=end_frame=720,fps=20,scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4" \
  -loop 0 name-loop.gif
```

Set `-frames:v` and `end_frame` to the cycle length in frames (720 for 12 s). Without the trim, the `GIF` in the lab picked up the extra frames past the cycle and ran 4.2 s instead of 4. Both commands produced the expected codec, size, frame rate and duration in the lab.

For the 800 by 500 `GIF`, crop frames that have wide empty borders (most card and bento frames) to the content with about 40 px of margin at exactly 1.6 to 1, by adding `crop=w:h:x:y` before the scale. A frame the content already fills is fitted and padded with a background color. A photo background is always cropped, never padded. If a `GIF` is too heavy, lower its frame rate (to 12) before lowering its size.

Report the still fidelity (the frame and the worst container `PSNR`), each check's result, the three files with size, dimensions, frame rate and duration, and anything not reproduced exactly, named plainly. Offer to copy the exports into the project.

## From a design file

When the source is a design tool file, export the layers instead of a flat image. The exact export calls depend on the tool and are not covered here. The method carries over.

- Export every element that will move as its own image at 3x, and place each at its absolute bounds minus the frame's origin. An export larger than its bounds because of an effect (a shadow or blur) overhangs evenly on each side, so offset it by half the overhang. Uneven overhangs, such as an arrowhead, need the stroke or fill geometry's own bounds.
- In a showcase, keep text as exported layers. Retyping it changes kerning and line metrics.
- Keep the file's z order, static layers included. Frame strokes usually draw above children, so render a card's stroke as an overlay above its clipped content.
- A container whose children move separately is rebuilt in `CSS` from its data (fills, per-corner radii, inside strokes, effects), with each child exported alone. Exporting the container bakes its children in.
- A drop shadow with blur R becomes `box-shadow` with blur R on one element, or `filter: drop-shadow()` with blur about R divided by 2 on a group. A shadow on joined surfaces is the shadow of their union, so use one static container with `drop-shadow`, never per-element shadows that darken where they overlap.
- The background is the original image fill, with the file's scale mode and transform applied in `CSS`.
- A photo baked into a larger layer is exported on its own too. Cover the baked copy with a skeleton and put the separate photo above it for the photo resolve.
- A masked group with blurred content is anchored on the edge the mask did not clip. A pattern far larger than its surface is exported at its full bounds and cropped to the surface.
- When a tool returns no image for a child of a component instance, export the parent instance. Exports with heavy blur, rotation or arcs are placed by their full bounding box.
- Image downloads from a design tool's servers sometimes drop. Retry each one and check every file's size before using it.
- Skip hidden layers and layers buried under opaque shapes. Never print, log or commit an access token for the design tool.

To draw a line on, write its centerline yourself (halfway across the stroke, and a rounded corner's centerline radius is the outline's inner radius plus half the stroke), and use it as a mask over the exported image.

```html
<svg viewBox="0 0 1440 990" style="position:absolute; left:0; top:0; width:1440px; height:990px">
  <mask id="draw1">
    <path d="M193 832 V700 A45 45 0 0 1 238 655 H380" fill="none" stroke="#fff" stroke-width="8"
          pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" />
  </mask>
  <image href="data:image/png;base64,..." x="192" y="653" width="190" height="181" mask="url(#draw1)" />
</svg>
```

Animate `stroke-dashoffset` from 1 to 0 on the script clock. Pulses that travel along the line read their positions with `getPointAtLength` on the same path.

## Related

- [motion-showcase-loops.md](motion-showcase-loops.md), showcase loop, the plan, rebuild, choreography and stories this capture records.
- [motion-principles.md](motion-principles.md), easing, the curves and durations behind the defaults.
- [design-to-code-and-handoff.md](design-to-code-and-handoff.md), design file, exact rebuilds from design tools.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), screenshots, comparing frames as evidence.
- [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md), playwright, the scripted browser the capture runs in.
