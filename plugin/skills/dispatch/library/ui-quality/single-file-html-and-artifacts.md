# Single-file HTML pages, artifacts and text layout

How to build a self-contained HTML page or artifact that works when emailed, dropped in chat or opened from disk, how to turn a mockup or plan into such a page, and how to measure text in script when CSS alone cannot size it.

Keywords: single file html, self-contained html, inline css, one-pager, html artifact, house style, react artifact, bundle to one file, shadcn, mockup to html, design to html, refinement loop, pretext, text measurement, shrinkwrap, copy button, clipboard fallback, 단일 HTML 파일, 아티팩트, 한 파일 페이지, 목업을 HTML로, 텍스트 측정, 오프라인 문서

## When one file is the right shape

A page that is a deliverable, not a project, should be one file. The recipient double clicks it and it works: from an email attachment, a chat message, a `file://` path, a static host, or a USB stick handed to someone non-technical. A raw file link on a code host is not one of these; it is usually served as plain text, so the browser shows the source instead of the page. One file also has no build step, so it survives "send this to a teammate" without a Node version, a lock file or a dev server.

Good fits: a showcase landing page, a report or spec rendered for reading, a dashboard snapshot, a slide deck, a playground, a prototype for feedback.

Poor fits, where a framework or site generator is the right tool:

| Case | Use instead |
|---|---|
| Several pages (about, blog, pricing) | A static site generator |
| Heavy interactivity (sign in, saved state, complex forms) | The project's app framework |
| A page that must rank in search and reuse the product's components | The site's own stack |
| Several languages | A generator or framework with i18n routing |
| Server rendering needed | A server framework |

The trade is clear. One file deploys in one step, has almost no supply chain risk and is easy to inspect and fork. It caches worse across pages and gets unwieldy past a certain size, and several people cannot comfortably edit it at once.

## The contract

- One `.html` file. All CSS inside a `<style>` block in the head, so it arrives with the markup and nothing flashes unstyled. All script inside `<script>` blocks at the end of the body, placed after the tag of any outside library it calls, so the library has loaded before the page's own script runs.
- At most two outside requests, each with a fallback that leaves the page readable:
  - a web font stylesheet, falling back to a system font stack;
  - one library the page truly needs, such as a syntax highlighter for a document (falls back to plain `<pre>`) or an animation library for a showcase page (falls back to a static page).
- Nothing else from outside. No other CDN, no icon fonts, no analytics or tracking pixels unless the owner asks, no framework runtime, no CSS framework.
- The page shows all its content with script turned off. Script only adds behavior and motion.
- Readable, unminified code, so the owner can edit it.
- Name the file in lowercase kebab case from its subject (`quill-notes.html`). If the name is taken, add a date suffix rather than overwrite.

### Fonts

Link the font service's stylesheet with `display=swap`, so text shows in a fallback font while the web font loads.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap">
```

The stylesheet is tiny and the font files load only when text uses them. Embedding the font files as base64 instead adds hundreds of kilobytes for a family with several weights. Always end the `font-family` with a fallback stack (`system-ui, sans-serif` for sans, `Georgia, serif` for serif, `ui-monospace, monospace` for code).

### A syntax highlighter for documents

When a document has code, pick the highlighter with the smallest core that loads language grammars on demand. Prism's core with its autoloader plugin fetches only the languages the page uses, so a document with one language pays for one grammar. highlight.js ships many languages in its default bundle, and Shiki gives editor-grade colors at a much larger size, which suits a docs site more than a single file. Load it with `defer`, and keep the code readable as plain monospaced `<pre><code>` when it fails to load. The sizes here are relative; check the current bundle sizes before quoting numbers.

### Images and icons

- Icons and logos as inline SVG, with `aria-hidden="true"` when decorative or a `<title>` and `role="img"` when they carry meaning.
- Hero shapes and backgrounds from CSS gradients and shapes.
- A small raster logo with no SVG version may be base64 embedded. Keep it small: base64 makes data about a third larger and it cannot be cached apart from the page.
- Photos are linked from a host, or left out. Sources disagree here (one says embed local images, another says never embed); this file embeds only tiny assets because large embedded images defeat the size target.

### Size targets

| Part | Target |
|---|---|
| Page file, uncompressed | About 30 to 80 KB for a landing page, under about 100 KB |
| Page file, compressed by the server | About 8 to 20 KB |
| First visit including fonts and the one library | Under about 200 KB |
| Typical rendered document of 100 to 500 Markdown lines | About 15 to 25 KB |

### Anti-patterns

- `<link rel="stylesheet" href="./style.css">` or `<script src="./app.js">`. The recipient gets a broken page.
- Relative image paths such as `./logo.png`.
- The Tailwind Play CDN script. It generates CSS in the browser and its own documentation says it is not for production. Write the CSS you use.
- A React, Vue, Svelte or Alpine runtime for a page that is a document.
- Custom elements loaded from a CDN registry, icon font CDNs, service worker registration.
- CSS-in-JS libraries. CSS goes in `<style>`.

### Delivery checklist

- [ ] All CSS inline, all script inline, only the allowed outside requests.
- [ ] `<meta name="viewport">`, `lang` on `<html>`, semantic regions, one `<h1>`, sections start at `<h2>`.
- [ ] Actions are `<button>` or `<a>`, never a clickable `<div>`.
- [ ] Icon-only controls have accessible names.
- [ ] Text passes contrast, and motion is gated by reduced motion.
- [ ] The page reads fully with script turned off.
- [ ] File size within target.
- [ ] Opened in a browser at a phone width and a desktop width and looked at.

The rest of the page floor (title, description, skip link, real links, real content) is in [html-css-craft.md](html-css-craft.md).

## Long documents as interactive pages

Plain Markdown loses readers somewhere past about a hundred lines, because it has one channel (indented text) for everything. Below that, keep the Markdown; a rendered page adds nothing. Above it, an HTML rendering restores orientation with lightweight, framework-free features.

Settle a few questions first, and state the defaults you took in a headless run.

- Is the document for skimming, deciding or deep reading? Density follows. A reading layout (about 720 pixels wide, line height about 1.75) suits deep reading; a dense technical layout with smaller code suits reference material.
- Which table of contents? A sticky sidebar for longer documents, a collapsible list at the top for short ones (thresholds in [navigation-and-information-architecture.md](navigation-and-information-architecture.md)).
- Which interactive features? Each one below costs about a kilobyte of script, so most documents can have all of them.
- Code theme light, dark or automatic? Automatic, following the system setting, is the default.
- The document's single top heading becomes the page `<title>` and is left out of the contents list.

The features to choose from, all plain script with no framework.

- A sticky table of contents with the current section marked, anchored headings, and smooth scrolling that respects reduced motion. The patterns are in [navigation-and-information-architecture.md](navigation-and-information-architecture.md).
- Real tables with `<thead>` and `<tbody>` and per-column alignment.
- `<details>` for material the reader can skip on first pass.
- Callouts (note, tip, important, warning, caution) as `<aside>` with a strong left border, so they interrupt the flow on purpose.
- A search box that filters sections, cleared with Escape.
- A copy button on each code block.
- Light and dark themes following `prefers-color-scheme`. One source left out a theme toggle on purpose; this file follows the system setting by default and adds a toggle only when asked.

Keep out of scope: multi-page navigation, live collaboration, sliders and knobs that turn a document into an app.

### A copy button that always works

The Clipboard `API` can be blocked by a sandbox or an insecure origin, so always ship a fallback that selects the text.

```html
<div class="copy-block">
  <button type="button" class="copy-btn">Copy</button>
  <pre>npm run build</pre>
</div>
<script>
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.copy-btn');
  if (!btn) return;
  const pre = btn.nextElementSibling;
  const done = () => { btn.textContent = 'Copied'; setTimeout(() => { btn.textContent = 'Copy'; }, 1500); };
  const select = () => {
    const range = document.createRange();
    range.selectNodeContents(pre);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    btn.textContent = 'Selected, press Ctrl+C or Cmd+C';
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(pre.textContent).then(done, select);
  else select();
});
</script>
```

## Artifacts with a house style

When one tool or product produces many pages (reports, call sheets, snapshots), they should read as one product.

First decide whether a page is needed at all. Make one when the owner will refer back to the result, print it, hand it to someone or paste from it: a dashboard, a call sheet, a checklist, recommendations with text to copy. Skip it for a single number or a one-line answer, where a page around one sentence is noise. The page adds to the reply and never replaces it; the short answer still goes in the message.

- One palette and type set for every page, held in custom properties. Override the color tokens with the owner's brand when it is known; the component patterns never change.
- Semantic colors (good, warning, critical) stay separate from the brand accent and are never reused for decoration.
- Ship both themes with one structure, so an explicit choice wins either way.

A house default that works when no brand is known.

```css
:root {
  --ink: #17211F; --paper: #F4F3EE; --paper-raised: #FFFFFF; --line: #DEDCD1;
  --accent: #0B6B5C; --accent-soft: #E4EFEC;
  /* semantic, never reused for branding; good and warn darkened so small text passes 4.5 to 1 */
  --good: #256B42; --good-soft: #E4F0E8;
  --warn: #8A5A14; --warn-soft: #F6EBDA;
  --critical: #B3392C; --critical-soft: #FBEAE7;
  --font-display: 'Zilla Slab', Georgia, serif;
  --font-body: 'Public Sans', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --ink: #EDEAE2; --paper: #14201C; --paper-raised: #1B2A25; --line: #2C3A34;
    --accent: #4FBFA5; --accent-soft: #1E332C;
    --good: #6FCB94; --good-soft: #1D3226; --warn: #E0A559; --warn-soft: #362A16;
    --critical: #E37B6B; --critical-soft: #3A211C;
  }
}
:root[data-theme="dark"] {
  --ink: #EDEAE2; --paper: #14201C; --paper-raised: #1B2A25; --line: #2C3A34;
  --accent: #4FBFA5; --accent-soft: #1E332C;
  --good: #6FCB94; --good-soft: #1D3226; --warn: #E0A559; --warn-soft: #362A16;
  --critical: #E37B6B; --critical-soft: #3A211C;
}
```

In Node 24 with the WCAG formula, ink on paper measured 14.84 to 1 (light) and 13.94 to 1 (dark), accent on the raised surface 6.42 and 6.64, accent on its soft tint 5.46 and 5.96. Every status color on its soft tint passes 4.5 to 1 as given here (light good 5.50, warn 5.01, critical 5.09; dark 6.93, 6.47, 5.17). The original amber and green shades of this palette failed (see [data-display-and-tables.md](data-display-and-tables.md)). The hairline color is decoration, not a boundary anyone must see, so it is allowed to be faint.

How the pieces look.

- Type. The display face only for page titles and section headings, weight 600, with `text-wrap: balance`. The body face for everything read as prose. The mono face with `font-variant-numeric: tabular-nums` for every number that sits in a column. One scale, kept: 0.75, 0.875, 1, 1.125, 1.375, 1.75 and 2.25 rem, the largest only for the one big number on a dashboard.
- Panels. Content sits in bordered panels (`--paper-raised` on `--paper`, a 1 pixel `--line` border, a 6 pixel radius), stacked with `gap` rather than margins, in a column about 840 pixels wide with side padding. Wide tables get their own scroll wrapper.
- Header. The business or tool name, the page's job in one line, and when it was generated, beside a two-letter monogram drawn from the name in the accent color on its soft tint. The same shape on every page.
- Status tags. Small rectangular stamps with a 3 pixel radius, semantic colors only, with the status in words ("On track", "Review", "Overdue").
- Fonts come from the one font host the publishing surface allows, with a preconnect and a single stylesheet link.

- Component rules read colors only from the tokens, never a literal hex, so one override point (the brand colors or the dark block) recolors the whole page.
- If the brand's font is not available from the font host the publishing surface allows, keep the house font. A close substitute that loads beats a brand font that silently falls back.
- Money carries its currency code from the data (`GBP 1,240`, `USD 18,240`). A currency in an example is there to show the shape, not to set a default.
- A checklist with progress ("3 of 9 done") computes the count from the items, never types it by hand, so it cannot drift.
- An operating tool is a ledger, not a landing page. No hero, no illustration, no marketing copy. Every page opens the same way (the name, the page's job in one line, when it was generated) and ends with the same quiet footer.
- One deliverable. If the page is published as an artifact, do not also hand over the same page as an HTML download; the owner would have to work out which one is real. Only a genuinely different format the task promised (a spreadsheet, a Word file, a PDF) ships alongside.
- When the publishing surface wraps your content in its own document, send only the styles and the body content, not a second doctype, `<html>`, `<head>` or `<body>`.
- A one-off request for another format (Word, Markdown) wins over the default for that run.

### Multi-component artifacts built with React

When an artifact needs real state, routing or many components, build it as a small React project and bundle it into one file.

1. Scaffold React with TypeScript and Vite, Tailwind and a component kit such as shadcn/ui, with path aliases.
2. Build the interface from the kit's components, styled with the project's tokens.
3. Bundle everything into a single HTML file with all script, styles and assets inlined. One known route is Parcel plus an HTML inlining step; Vite has single-file plugins too. The project needs an `index.html` at its root.
4. Open the bundled file and check it renders before handing it over.

Some guidance says to skip testing until after delivery to save time. This library's rule is to look before reporting (see the hub's check), so keep the check short rather than skipping it.

Watch for the generic look these kits produce by default: everything centered, purple gradients, the same rounded corners on every element, one default sans font everywhere. Choose on purpose; see [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

## From a mockup or plan to a finished page

1. Find the source of truth, in this order: an approved mockup image, the project's `DESIGN.md` or token file, a written plan, then a free description. Say which one you used. Tokens from `DESIGN.md` win for system values (fonts, brand colors, spacing scale) even over a mockup. With no mockup and no plan, settle the purpose and audience, the feel (dark or light, playful or serious, dense or spacious), the content structure and any reference sites; in a headless run, choose and state each. If a finished page from an earlier session exists, decide whether to evolve it (apply the new changes on top, keeping the owner's manual edits) or start fresh; evolve is the safer default.
2. Write a short implementation spec before code: colors by hex, fonts with weights, the spacing scale, the component list and the layout type, with realistic content (never lorem ipsum).
3. Check whether the project uses a framework. Offer a plain HTML preview first and a framework component when the page is going into the codebase.
4. Build one section at a time, top down. Include tokens as custom properties, the fonts with a load gate before any script measures text, semantic landmarks, focus-visible styles, a dark mode media query, and adjustments at 375, 768, 1024 and 1440 pixels.
5. Serve the folder on a local port so relative paths resolve (`python -m http.server 0 --bind 127.0.0.1` picks a free port), and take screenshots at 375, 768 and 1440 pixels. Fix overflow, collapsed layouts and broken breakpoints before showing anyone.
6. Refine with small targeted edits, never by regenerating the whole file, so manual edits survive. Each round, put the approved mockup beside the page when one exists, say briefly what changed, and re-screenshot. After about ten rounds, ask whether to keep going. Stop the local server when the loop ends. Build one page per run. A preview can mark headings and body text `contenteditable`, so the owner can try real copy in place and watch the layout respond. Before showing it, run the project's design lint once and fix what it reports in one pass; the lint and build loop are in [design-lint-and-build-loop.md](design-lint-and-build-loop.md).
7. When an approved mockup exists, match it closely even if that means a literal width. Clean code comes later, when the page is split into components.
8. If no token file exists, offer to write one from the values the page used, so the next page matches. See [design-consultation-and-design-md.md](design-consultation-and-design-md.md).

The general design to code method, handoff specs and pixel comparison are in [design-to-code-and-handoff.md](design-to-code-and-handoff.md). Screenshots as evidence are in [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md).

## Measuring text in script

CSS sizes text for you in nearly every case. Measure in script only when layout depends on text size before it is painted: virtualized lists with rows of varying height, chat bubbles that shrink to their widest line, text flowing around shapes, canvas or SVG rendering, or checking that labels fit without a browser. Reading sizes back from the DOM (`getBoundingClientRect`, `offsetHeight`) forces a layout, one of the most expensive things a browser does.

One source routes every generated page through a text measurement library, even simple ones. This file measures only in the cases above, because CSS already sizes ordinary text and the library adds a script dependency (in a one-file page it uses up the one outside library allowed) and a font loading gate.

The `@chenglou/pretext` library measures with the browser's own font engine through canvas, once, and then computes line breaks with plain arithmetic. Version 1.0.0 was checked here against its type definitions and run in Node 24 with a stub canvas that gives every character 10 pixels.

| Need | Functions |
|---|---|
| Height of a block at a width, recomputed on resize | `prepare(text, font)` once, then `layout(prepared, maxWidth, lineHeight)` returning `{ height, lineCount }` |
| Shrink a bubble to its widest line | `walkLineRanges(prepared, maxWidth, onLine)` or `measureLineStats(prepared, maxWidth)` returning `{ lineCount, maxLineWidth }` |
| Lines with their text, for canvas or SVG | `prepareWithSegments(text, font)`, then `layoutWithLines(prepared, maxWidth, lineHeight)` |
| A different width per line, around obstacles | `layoutNextLine(prepared, maxWidth, start)` in a loop, passing each line's `end` as the next `start` |

```js
import { prepareWithSegments, layoutNextLine } from '@chenglou/pretext';

const prepared = prepareWithSegments(text, '16px Inter');
let cursor = { segmentIndex: 0, graphemeIndex: 0 };
let y = 0;
const lines = [];
while (true) {
  const width = y < image.bottom ? columnWidth - image.width : columnWidth;
  const line = layoutNextLine(prepared, width, cursor);
  if (line === null) break;
  lines.push({ text: line.text, x: 0, y });
  cursor = line.end;
  y += lineHeight;
}
```

One source's cheat sheet put the cursor before the width (`layoutNextLine(segs, cursor, maxWidth)`); the published signature takes the width second and the start cursor third, as above, and the stub run confirmed it.

Rules that keep the numbers true.

- Prepare once per text and font, and only re-run `layout()` on resize. Re-prepare when the text changes. A `ResizeObserver` on the container drives the relayout; an `input` listener or a `MutationObserver` drives re-preparing when the text is editable, as in a `contenteditable` preview.
- Wait for the web font before preparing: `await document.fonts.load('16px Inter', text)`. `document.fonts.ready` does not wait for a font nothing has used yet.
- Use a named font in px, matching the CSS exactly. `system-ui` is unreliable for measurement on macOS, and `rem` sizes must be resolved to px first.
- Paint the text with `overflow-wrap: break-word` and the same width and line height you measured with.
- Letter spacing counts only when you pass it to the prepare call as a pixel number (`prepare(text, font, { letterSpacing: 1 })`). Text painted with `text-wrap: balance` or `pretty`, `hyphens: auto`, a non-default `font-kerning` or `word-spacing` can wrap differently from the prediction.
- Set `lang` on `<html>`, since language changes fonts and line breaks. The library's `setLocale(locale)` retargets its word segmenter for later prepare calls, and `clearCache()` frees its measurement caches when a page cycles through many fonts.
- Outside a browser there is no canvas, so supply a measuring stub or the library throws.

Not run in a browser here: the painted result matching the prediction. Check that one in a real browser on your fonts.

## Related

- [html-css-craft.md](html-css-craft.md), html, the guideline list and the full page floor.
- [landing-pages.md](landing-pages.md), one-pager, building a persuasion page, often as one file.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), table of contents, scrollspy and anchored headings for long pages.
- [design-to-code-and-handoff.md](design-to-code-and-handoff.md), mockup to html, implementing a design faithfully.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode, theme token structure.
- [data-display-and-tables.md](data-display-and-tables.md), dashboard, stat tiles, tables and status labels on report pages.
- [../data-analysis/dashboards.md](../data-analysis/dashboards.md), html dashboard, building a dashboard as one HTML file.
- [../marketing-copy/copy-landing-build.md](../marketing-copy/copy-landing-build.md), single file html, the showcase landing page build.
- [../slides/index.md](../slides/index.md), html deck, slide decks as one file.
