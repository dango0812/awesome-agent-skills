# Diagrams

How to choose, write, render and check an architecture, flow, sequence or state diagram so the figure people see is correct, readable and still editable.

Keywords: diagram, architecture diagram, flowchart, flow diagram, sequence diagram, state diagram, er diagram, mermaid, excalidraw, svg, png, render diagram, diagram as code, system diagram, user flow, 다이어그램, 아키텍처 다이어그램, 흐름도, 플로우차트, 시퀀스 다이어그램, 상태 다이어그램, 머메이드

## When to open this

Open it when someone asks to draw, diagram or visualize a system, a flow, a process or a data model, or when a document, review or plan needs a figure. For charts of numbers, open [data-display-and-tables.md](data-display-and-tables.md) and the `data-analysis` card. For an artistic image, open [visual-art-and-posters.md](visual-art-and-posters.md).

What you hand over.

1. The source, as Mermaid text in a `.mmd` file or a fenced block. It is the single source of truth. Every change starts here.
2. The rendered figure, as SVG for documents and the web and PNG for chat, issues and slides.
3. When people will want to move boxes by hand, an editable scene too, such as an Excalidraw file.

Give all of them one short name from the subject, in lower case words joined by hyphens, such as `deploy-pipeline.mmd`, `.svg`, `.png` and `.excalidraw`. Inside a repository, put them in a `diagrams/` folder the owner can commit, unless the project already keeps figures elsewhere. Outside one, use a temporary folder and give the paths in the report.

A source file alone is not a finished diagram. If you cannot render it, say so plainly in the report and mark the figure as not checked. Never hand over source that fails to parse.

## Step 1. Pick the type from the question

| The reader asks | Type | Mermaid keyword |
| --- | --- | --- |
| What happens, in what order, with which decisions? | Flowchart | `flowchart LR` or `flowchart TD` |
| Who calls whom, and what comes back? | Sequence | `sequenceDiagram` |
| What states can this thing be in, and what moves it? | State | `stateDiagram-v2` |
| How do the records relate? | Entity relationship | `erDiagram` |
| What are the parts of the system and their boundaries? | Flowchart with `subgraph` blocks, or `C4Context` | `flowchart`, `C4Context` |
| How do classes or types depend on each other? | Class | `classDiagram` |
| What happens when, over weeks? | Gantt or timeline | `gantt`, `timeline` |
| How does a person feel at each step of a task? | User journey | `journey` |

In the lab with Mermaid 12.4.1, all of these parsed, along with `mindmap`, `quadrantChart`, `sankey-beta`, `xychart-beta`, `pie`, `gitGraph`, `block-beta`, `architecture-beta`, `packet-beta`, `requirementDiagram` and `kanban`. Names that end in `-beta` may change between versions, so pin the version you render with.

Use `LR` for pipelines and flows that read left to right, and `TD` for hierarchies and trees.

## Step 2. Write it to be read

- Five to fifteen nodes is the readable range. Past that, split into several diagrams, such as an overview and one detail per area, and say why you split.
- Keep node labels short, a noun or a short phrase. Put the detail on the edge labels. In the lab, a 15 word label wrapped into a tall box that dwarfed the rest of the figure.
- Label every edge in an architecture or sequence diagram with what flows across it, such as `REST`, `events` or `push`.
- Give shapes a fixed meaning and keep it. For example, a stadium shape `([ ])` for people and starting points, a cylinder `[( )]` for data stores, a double-bordered box `[[ ]]` for queues, and a dotted line `-.->` for asynchronous or failure paths.
- Use `subgraph` to show boundaries that matter, such as a trust boundary, a network zone or a deploy unit.
- Use the words of the codebase and the product. A box called `OrderService` should match something a reader can find.
- Do not use color as the only carrier of meaning. Pair it with a label or a line style.
- Draw what exists or what is proposed, and say which in the title or caption. Mixing them confuses every reader.

Example, the one rendered in the lab. Korean labels rendered correctly in Edge.

```mermaid
flowchart LR
  dev([개발자]) -->|push| ci[CI 빌드와 테스트]
  ci -->|green| canary[카나리 배포 5%]
  canary -->|metrics ok| prod[전체 배포]
  canary -.->|error rate up| rollback[롤백]
```

## Step 3. Render it

Many places render Mermaid source themselves. GitHub, GitLab and several documentation tools draw a fenced `mermaid` block, and some PDF pipelines do too. When the destination renders the source, put the source in the document rather than a picture, so it never goes stale. Still render it once yourself to check it.

Otherwise, render with a headless browser and a local copy of Mermaid, so the result does not depend on a network or a content delivery network at render time. The official command line tool (`@mermaid-js/mermaid-cli`, command `mmdc`) is another option, not tried in the lab. This script ran in the lab with Node 24, Playwright and Microsoft Edge (`channel: 'msedge'`), Mermaid 12.4.1. It writes SVG and PNG next to the source, reports parse errors without writing anything, and flags overlapping nodes and labels wider than their box.

```js
// Usage: node render.mjs <playwright-core path> <mermaid.min.js path> <diagram.mmd> [png width in px]
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2]);
const [mermaidJs, file] = [process.argv[3], process.argv[4]];
const pngWidth = Number(process.argv[5] ?? 1950);       // 6.5 inches at 300 dpi
const base = file.replace(/\.mmd$/, '');
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage();
await page.setContent('<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff"><div id="d"></div>');
await page.addScriptTag({ path: mermaidJs });             // a local copy, so rendering works offline
const result = await page.evaluate(async (text) => {
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
  try { await mermaid.parse(text); } catch (e) { return { error: String(e.message || e).split('\n').slice(0, 3).join(' ') }; }
  const { svg } = await mermaid.render('diagram-1', text);
  document.getElementById('d').innerHTML = svg;
  const root = document.querySelector('#d svg');
  const nodes = [...root.querySelectorAll('g.node')].map((n) => ({
    id: n.id, box: n.querySelector('rect, polygon, circle, path')?.getBoundingClientRect(),
    label: n.querySelector('.label, text')?.getBoundingClientRect() }));
  const overlaps = [];
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i].box, b = nodes[j].box;
    if (a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) overlaps.push([nodes[i].id, nodes[j].id]);
  }
  const clipped = nodes.filter((n) => n.box && n.label && n.label.width > n.box.width + 1).map((n) => n.id);
  return { svg, width: root.getBoundingClientRect().width, nodes: nodes.length, overlaps, clipped };
}, fs.readFileSync(file, 'utf8'));
if (result.error) { console.log('Parse error, nothing written:', result.error); process.exitCode = 1; }
else {
  fs.writeFileSync(base + '.svg', result.svg);
  const scaled = await browser.newPage({ deviceScaleFactor: pngWidth / result.width });
  await scaled.setContent(`<!doctype html><meta charset="utf-8"><body style="margin:0;background:#fff">${result.svg}</body>`);
  await scaled.locator('svg').first().screenshot({ path: base + '.png' });
  console.log({ nodes: result.nodes, overlaps: result.overlaps, clippedLabels: result.clipped, wrote: [base + '.svg', base + '.png'] });
}
await browser.close();
```

Notes from the lab runs.

- A broken source such as `flowchart LR` followed by `A -->` stopped with `Parse error on line 4`. Show that error, fix the source and render again.
- PNG width is the width the figure will be placed at, in inches, times 300 for print, such as 1950 pixels for 6.5 inches. Pick it per figure. A two node diagram scaled to 1950 pixels wide came out with letters several centimetres tall. For a chat or a web page, about twice the displayed CSS width is enough.
- `securityLevel: 'strict'` is the default. Keep it, so labels cannot run script or inject markup.
- By default Mermaid 12.4.1 draws labels as HTML inside `foreignObject` elements. Browsers draw them well, but many tools outside a browser, such as some SVG editors and converters, do not draw `foreignObject` (not verified here). The top-level setting `htmlLabels: false` removed every `foreignObject`. Setting it only under `flowchart` left the edge labels as HTML. With `htmlLabels: false`, the edge lines were drawn through the edge label text in the lab, so look at the result before you ship it. Use the default for browser and PNG output, and the plain text setting only when the SVG must open in other tools.
- When you pass source text into code that runs in the page, send it as an argument, as the script does, or encode it as base64. Never paste the text into a JavaScript template string, since backticks, `${` and backslashes in the source would break it. `atob` returns one byte per character, so non-`ASCII` labels need `new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)))` to come back as UTF-8. Both points were checked in Node 24.

### An editable copy

When people will edit the figure by hand, also produce an Excalidraw scene with the official Mermaid to Excalidraw converter. One source reports that flowcharts and sequence diagrams convert into real boxes, arrows and text, while the other types come in as one image that can be moved and annotated but not edited box by box. Not verified here. Tell the person which case they got, and that the `.excalidraw` file opens in the Excalidraw editor through its open file command. If they edit the scene, export from the edited scene rather than from the old source, and from then on treat the scene as the source.

## Step 4. Look at the figure

A clean script run is not proof. Open the PNG and check.

1. It answers the question it was drawn for. A reader can follow the main path without your explanation.
2. No overlapping boxes, no clipped or crossed-out labels, no arrows passing through boxes, and few crossing lines.
3. Text is legible at the size it will be shown. Check a thumbnail for slides and chat.
4. Every box and edge name matches the real system or the proposal, and nothing important is missing.
5. It reads in dark mode if it will be shown there, or it has a solid background.
6. It has a caption or alt text that states its main point in one sentence, such as "Deploys go to 5 percent canary first and roll back automatically when the error rate rises." Images of diagrams need a text alternative for screen reader users. See [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md).

## Keep diagrams true

- Store the source next to the rendered files, or inside the document, so the next person edits the source rather than redrawing.
- When the code or plan changes, update the diagram in the same change. A stale diagram misleads more than no diagram.
- In a review, check that diagrams in the diff still match the code they describe.

## Red flags

- A picture with no source anywhere.
- Thirty boxes on one figure.
- Unlabeled arrows between services.
- A figure never opened after rendering.
- A Mermaid script pulled from a content delivery network in a build that must run offline.

## Related

- [data-display-and-tables.md](data-display-and-tables.md), charts in UI, when the figure shows numbers rather than structure.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), user flow, flows and site structure.
- [visual-art-and-posters.md](visual-art-and-posters.md), png, rendering and checking still images with a headless browser.
- [../work-writing/onboarding-and-architecture-docs.md](../work-writing/onboarding-and-architecture-docs.md), architecture diagram, architecture documents that carry diagrams.
- [../pdf/making-from-html.md](../pdf/making-from-html.md), mermaid, diagrams inside generated PDFs.
- [../code-review/threat-modeling.md](../code-review/threat-modeling.md), system diagram, data flow diagrams with trust boundaries.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), svg, checking rendered output by looking at it.
