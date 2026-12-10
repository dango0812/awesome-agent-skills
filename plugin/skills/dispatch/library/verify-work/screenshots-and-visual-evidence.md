# Screenshots and visual evidence

How to take screenshots that prove something, of a page, an element, a region or the whole desktop, how to read them, compare before and after, annotate them, check that the first view fits, and use them for visual regression tests.

Keywords: screenshot, screen capture, full page screenshot, element screenshot, before and after, visual evidence, visual regression, visual diff, toHaveScreenshot, annotated screenshot, viewport fit, above the fold, clipping, device pixel ratio, desktop screenshot, window capture, screencapture, 스크린샷, 화면 캡처, 전후 비교, 시각적 회귀, 시각 검증, 화면 증거

## Rules for every screenshot

- Look at every screenshot you take. A screenshot nobody looked at is not evidence.
- Take it in the state the claim is about. The button after the click, the list at its fullest, the page at 375 pixels.
- Before and after for every visual change, same page, same width, same data, same scroll position.
- Name files so they explain themselves, such as `issue-004-step-1.png`, `issue-004-result.png` and `issue-004-after.png`, or `page-settings-mobile.png`. Never overwrite an earlier one; add a suffix.
- Keep them in the run's report folder, and link them from the finding.
- Mask or crop anything private before a screenshot leaves your machine, such as names, emails and tokens.
- Report the saved path of each one.

## Where to save

1. If the owner names a path, save there.
2. If the owner asks for a screenshot with no path, use the system's usual screenshot folder.
3. If the screenshot is only for your own check, use a temporary or report folder, not the project tree.

## Page screenshots with Playwright

Checked here with Playwright 1.65 and Edge.

```js
await page.screenshot({ path: 'shots/view.png' });                         // what is in the viewport
await page.screenshot({ path: 'shots/full.png', fullPage: true });         // the whole scrollable page
await page.getByRole('heading', { level: 1 }).screenshot({ path: 'shots/heading.png' }); // one element
await page.screenshot({ path: 'shots/clip.png', clip: { x: 0, y: 0, width: 300, height: 120 } });
await page.screenshot({ path: 'shots/masked.png', mask: [page.getByLabel('Email')], animations: 'disabled' });
await page.screenshot({ path: 'shots/small.jpg', type: 'jpeg', quality: 60 });
```

- Viewport screenshots are the main evidence for sign-off, since that is what a person sees first. Full-page captures help with debugging and long pages.
- `animations: 'disabled'` stops finite animations and transitions so the image is stable. If motion makes a screenshot unclear, wait for the page to settle and say so.
- `mask` paints over the given elements, which keeps private or changing content out of the image.
- A `JPEG` at quality 60 to 85 is much smaller than a `PNG` for photos and gradients, and is fine for evidence. Use `PNG` for pixel comparisons.

### Device pixels and CSS pixels

With `deviceScaleFactor: 2`, an 800 by 600 viewport gave a 1600 by 1200 image by default, and an 800 by 600 image with `scale: 'css'`. When a screenshot will be read to pick coordinates to click, take it at `CSS` scale so its pixels match the page's coordinates. For a clipped or element screenshot, add the clip's top-left corner back to any point picked in the image before clicking. Keep raw device pixels only when you are hunting a high-density rendering problem.

In a headed window without a fixed viewport, some platforms still return device pixels even with `scale: 'css'`. Check the image size against `window.innerWidth` and resize if they differ.

## Responsive captures

```js
for (const [name, width, height] of [['mobile', 375, 812], ['tablet', 768, 1024], ['desktop', 1440, 900]]) {
  await page.setViewportSize({ width, height });
  await page.screenshot({ path: `shots/page-${name}.png`, fullPage: true });
}
```

Record which widths and device profiles you captured, and what still needs a real phone.

## Annotated screenshots

Boxes and numbers on each interactive element help a reader match a finding to the control, and help pick a click target when the accessibility tree is thin. Checked here; it labelled 6 controls on the lab page.

```js
const count = await page.evaluate(() => {
  const els = [...document.querySelectorAll('a, button, input, select, textarea, [role=button], [tabindex]')]
    .filter((el) => el.getClientRects().length > 0);
  els.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const box = document.createElement('div');
    box.setAttribute('data-qa-annotation', '');
    Object.assign(box.style, { position: 'absolute', left: r.left + scrollX + 'px', top: r.top + scrollY + 'px',
      width: r.width + 'px', height: r.height + 'px', outline: '2px solid red', pointerEvents: 'none',
      zIndex: 2147483647, font: '10px sans-serif', color: 'red' });
    box.textContent = String(i + 1);
    document.body.append(box);
  });
  return els.length;
});
await page.screenshot({ path: 'shots/annotated.png', fullPage: true });
await page.evaluate(() => document.querySelectorAll('[data-qa-annotation]').forEach((n) => n.remove()));
```

Remove the overlay straight after, so later screenshots and checks see the real page. This changes the page you are testing, so use it on local targets.

## Does the first view fit?

Decide what the first view must show before signing off. For a scrolling page, the part above the fold must carry the main message and the main action. For an app shell, an editor, a dashboard or a game, the whole working surface and the controls needed to use it must be visible without scrolling.

- Screenshots are the main evidence. Numbers support them and never overrule visible clipping.
- Any required region that is clipped, hidden, covered or pushed out of view fails, even when the page-level scroll numbers look fine.
- For a fixed shell, scrolling to reach part of the working surface is not acceptable.
- Check the bounds of each required region, not only the document.

```js
console.log(await page.evaluate(() => ({
  innerWidth, innerHeight,
  scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth,
  scrollHeight: document.documentElement.scrollHeight, clientHeight: document.documentElement.clientHeight,
})));
const box = await page.locator('#toolbar').boundingBox();   // compare with the viewport size
```

Passing the fit check only proves the intended view is visible. It does not prove the view is right or that it looks good.

## The visual pass

Treat looking as its own pass, separate from checking that things work.

- Restate each visible claim and check it in the state where a person would notice it.
- Look at the first view before scrolling, then every required region, not only the part you changed.
- Look at the states you listed, including at least one state after an interaction.
- If labels, overlays or highlights should follow changing content, check that they still do after the change.
- Look at the densest realistic state, and at the smallest supported size.
- Something that is technically present but hard to see, because of weak contrast, overlap or clipping, is a failure.
- Look for clipping, overflow, distortion, uneven spacing, misalignment, unreadable text, weak contrast, wrong layering and awkward states mid-animation.
- Judge whether it looks intentional and coherent, not only whether it is correct.
- Before sign-off, ask what you have not looked at closely, and what visible defect would most embarrass the result.

## Comparing before and after

1. Take the before screenshot from the evidence of the bug, or capture it now before the change.
2. Make the change, reload, and reach the same state.
3. Take the after screenshot with the same size, data and scroll position.
4. Look at both. Describe what changed and confirm nothing else did.
5. For a bug, also compare the accessibility snapshot and the console errors from before and after.

## Visual regression tests

Playwright Test compares a screenshot with a stored baseline.

```js
await expect(page.getByRole('heading', { level: 1 })).toHaveScreenshot('heading.png');
await expect(page).toHaveScreenshot('home.png', { fullPage: true, mask: [page.locator('.clock')] });
```

Checked here. The first run had no baseline, so it wrote one and failed. The second run passed. Baseline files carry the platform in their name, such as `heading-win32.png`, because fonts and rendering differ between systems, so create baselines on the machine or container that runs the checks, usually the same one as `CI`. After an intended change, regenerate them with `npx playwright test --update-snapshots`, look at the new images, and commit them with the change. `maxDiffPixels` or `maxDiffPixelRatio` allow a small tolerance; keep it small, or real breaks slip through.

Freeze what changes on its own before comparing, such as dates, random data, animations and ads. Mask what you cannot freeze.

## Desktop and app window screenshots

Use the tool closest to what you capture. A browser automation tool for pages and Electron windows, a design tool's export for designs, and an operating system capture only for the whole desktop or a native app.

Windows, PowerShell, checked here. The whole virtual desktop across all monitors, and a region.

```powershell
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$b = [System.Windows.Forms.SystemInformation]::VirtualScreen
$bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($b.Left, $b.Top, 0, 0, $bmp.Size)
$bmp.Save("$PWD\desktop.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()

$r = New-Object System.Drawing.Rectangle 100, 200, 800, 600   # x, y, width, height
$bmp = New-Object System.Drawing.Bitmap $r.Width, $r.Height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($r.Left, $r.Top, 0, 0, $bmp.Size)
$bmp.Save("$PWD\region.png", [System.Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $bmp.Dispose()
```

On a display scaled above 100 percent, check that the image covers what you expect; a process that is not aware of display scaling can be handed scaled coordinates. To capture one window, ask the owner to bring it to the front and capture its region.

macOS and Linux, not run here.

```bash
screencapture -x shot.png                  # macOS, whole screen, no sound; one file per display with several monitors
screencapture -x -R100,200,800,600 region.png
screencapture -x -l <window-id> window.png
screencapture -x -i pick.png               # let the person pick a window or area
scrot shot.png                             # Linux
scrot -a 100,200,800,600 region.png
scrot -u window.png                        # the focused window
gnome-screenshot -f shot.png
gnome-screenshot -w -f window.png
import -window root shot.png               # ImageMagick
import -window root -crop 800x600+100+200 region.png
```

On macOS, capturing other apps needs the Screen Recording permission for the terminal or tool doing it; grant it once rather than meeting a prompt on every capture. On Linux and Windows a full-screen capture covers all monitors in one image; crop to isolate one.

### Electron windows

A Playwright screenshot of an Electron window may come back in device pixels. Capturing from the main process with `BrowserWindow.capturePage()` and resizing with the returned image's `resize()` gives an image in the window's own coordinates. Not run here.

## Related

- [browser-checks.md](browser-checks.md), screenshot, where screenshots fit in a browser check.
- [playwright-scripts.md](playwright-scripts.md), toHaveScreenshot, the scripts that take these screenshots.
- [issue-taxonomy-and-reports.md](issue-taxonomy-and-reports.md), before and after, screenshots inside a finding and a report.
- [evidence-by-claim.md](evidence-by-claim.md), visual evidence, what a screenshot can and cannot prove.
- [worst-case-inputs.md](worst-case-inputs.md), clipping, the states and widths to capture.
- [mobile-qa.md](mobile-qa.md), screen capture, screenshots on simulators and phones.
- [browser-safety.md](browser-safety.md), screenshot, keeping private data out of evidence.
