# Design to code and handoff

How to turn a design file, a mockup image or a written spec into production UI that matches it, how to map design tokens and components onto the code that already exists, how to check the result against the reference, and how to write a handoff spec when you are the one handing a design to engineers.

Keywords: design to code, implement design, figma to code, mockup to code, design handoff, handoff spec, developer handoff, redlines, design spec, visual parity, pixel perfect, token mapping, component mapping, design system rules, agents.md, design reference, 디자인 구현, 시안 구현, 피그마 코드 변환, 디자인 핸드오프, 개발 전달, 퍼블리싱, 픽셀 퍼펙트, 디자인 스펙

## When to use it

- Someone gives you a design tool link, an exported frame, a screenshot or an approved mockup and asks you to build it.
- Someone asks for a spec sheet so engineers can build a design without guessing.
- You need to tell a coding agent, once and for all, how this project turns designs into code.

Keeping the design tool library and the code in sync is [design-library-method.md](design-library-method.md). Choosing a look from scratch is [design-direction.md](design-direction.md).

## Know what kind of input you have

The input decides what counts as the source of truth. Name the mode in your report.

| Input | Mode | Source of truth |
|---|---|---|
| A link into a design tool, or an export from one | Design file | What the tool reports about the frame (sizes, text, tokens), checked against a picture of it |
| A PNG or screenshot of an approved mockup | Approved mockup | The image, plus the project's tokens for system values |
| A product plan or design review notes, no pixels | Plan driven | The plan; the owner's feedback during refinement |
| Only a description | Freeform | Purpose, audience, feel and content you confirm or infer |
| An earlier finished build of the same screen | Evolve | The existing code; change it in place, keep the owner's edits |

When a project design document such as `DESIGN.md` exists, its tokens win over values you read off a picture for system level things: brand colors, font family, spacing scale. A screenshot shows `#3A7FF5`, the system says `--color-accent` is `#3B82F6`, use the token.

Headless with only a description, pick the most likely audience and feel, write them down, and build. See [design-direction.md](design-direction.md) for making that choice on purpose.

## The fidelity rule

A design pulls two ways. Matching it exactly is one goal. Fitting the product it lands in is the other. Which one wins depends on where the code will live.

- Inside a product that has a design system, consistency wins. Build with the house components and tokens even when the drawing is a few pixels off from them. If the gap is visible, nudge spacing or size within the system's scale rather than adding a one off value. Note each deviation in a code comment and in the report, so the designer can update the drawing or ask for a new token.
- For a standalone page, a prototype or a first build with no system yet, the picture wins. Match it closely, even with literal values, and turn repeated values into tokens once the parts settle into components.
- Accessibility outranks both. Text that fails 4.5 to 1 contrast or a target under 24 by 24 pixels gets fixed in the build, with the reason given. See [accessibility-wcag-22.md](accessibility-wcag-22.md).

## Implementing from a design file

### Gather before you build

- The exact frames for the thing you are building: each variant, each state the designer drew and each width. Ask for any that are missing rather than guessing them.
- A picture of each frame at the size you will compare against, exported at 2x so thin lines and small text stay readable.
- The token and style names the frame uses, not only their values. A design tool's inspect view usually shows both.
- The assets: icons as SVG, photos and illustrations as raster at 1x and 2x, or as the source file if the project builds its own sizes.
- The intent behind anything odd. A strange gap may be a mistake or a deliberate optical correction. A one line question saves a rebuild.

### Read the frame as a description, not as code

Many design tools and plugins can generate markup from a frame. Treat that output as a spec sheet. It describes sizes, colors and nesting, but it does not know your components, token names, routing, data loading or state. Rewrite it in the project's terms.

- Replace drawn shapes with the project's components wherever one exists, and literal values with tokens.
- Replace absolute positions with layout: flex or grid, gaps and padding. A frame drawn at 1440 pixels wide becomes a container with a max width, not a fixed width.
- Replace text boxes with the project's type styles, and let text wrap. A fixed height text box in the drawing is not a rule for the code.
- Type the props of anything new, keep inline styles for values that are truly dynamic, and give named constants to numbers that are not tokens.

### Assets

- If the project already has an icon set and the design uses icons from it, import from the project's set. Mixing two icon libraries makes sizes and stroke widths drift.
- Export icons that are new to the project as SVG. Clean them with an optimizer such as SVGO, remove fixed fills so they inherit `currentColor`, and keep the `viewBox`.
- Store assets where the project keeps them, with names that say what they show. Do not ship a placeholder when the real asset exists in the design, and do not ship a design tool's temporary asset URL.

### Build and compare in small pieces

Build one region at a time, such as the header, then the sidebar, then the main column, and compare each with its picture before starting the next. Small comparisons catch a wrong gap while it is still cheap to fix. Finish with the whole screen checks in "Checking against the reference" below.

## Implementing from a mockup image

1. Write an implementation spec before code. Colors as hex with a role each, font families and weights, the spacing scale, the component list and the layout type. Describe the layout from the image yourself if no extraction tool is available.
2. Read the project's tokens and let them override the values you read off the image.
3. Use the real text from the mockup. If the mockup has none, use realistic content. Never lorem ipsum or "your text here".
4. Choose the output form. If the project uses React, Vue, Svelte or another framework, build a component in it. A plain single HTML file is right for a first preview or when there is no framework. Headless, follow the framework the repo uses.
5. Build with semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a correct heading order, visible focus styles, token custom properties, dark mode through `prefers-color-scheme` if the project supports it, and layouts that hold at about 375, 768, 1024 and 1440 pixels wide.
6. Leave out generic filler that is not in the mockup. A gradient, a blob, a row of hero metrics or a "Get started" button the design never had are inventions. [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md) lists them. If the mockup itself has one, keep it; the approved design is the brief.
7. Screenshot at three widths (375, 768, 1440) and fix overflow, collapse and overlap before you show anyone.
8. Refine with small, targeted edits, never a full rewrite, so earlier fixes and the owner's own edits survive. After each round, say what changed and take fresh screenshots. Stop when the owner says done. After about ten rounds, ask whether to keep going.
9. If the project has no design document, offer to write one from the tokens you used, so the next screen stays consistent. See [design-consultation-and-design-md.md](design-consultation-and-design-md.md).

## Mapping tokens

A design names values one way and the code another. Build a small table before writing styles, and keep it in the pull request description.

| In the design | In the code | Matched by | Note |
|---|---|---|---|
| `color/bg/brand` `#2563EB` | `--color-accent` | value and role | Names differ, same role |
| `spacing/md` 16 | `--space-4` | value | The code uses a 4 pixel step scale |
| Body 16/24 Regular | `.text-body` | style | Same size, weight and line height |
| `#3A7FF5`, no token | `--color-accent` | nearest | Raw value in the design, raise it with the designer |

- Match by role first, then by value. Two tokens can share a hex code and mean different things. Use the one whose role fits the element.
- Use the most specific token the code has. A component token such as `--button-primary-bg` beats the role it points to, and the role beats a raw palette value.
- A raw value in the design with no token behind it maps to the nearest token, and the mismatch goes in the report. Do not create a token for a single use.
- When a design token and a code token share a name but not a value, stop and ask which is right. In a headless run, keep the code value and list the difference. How the two sides are kept aligned is in [design-library-method.md](design-library-method.md).

Unit conversions that come up on almost every screen:

- Line height in pixels becomes a unitless ratio: 24 over 16 is `1.5`.
- Letter spacing in percent becomes `em` divided by 100: `-2%` is `-0.02em`.
- Pixel sizes become `rem` if the project uses them, usually divided by 16.
- A drop shadow given as x, y, blur and spread maps in that order to `box-shadow`, so x 0, y 4, blur 6, spread -1 is `box-shadow: 0 4px 6px -1px`.

## Mapping components

For each component in the design, find its counterpart in the code before writing anything new.

- Judge by purpose and options, not by name. A design called "Primary CTA" is often the code's `Button` with one option set. Search the component folders, read the candidates, and compare their props, defaults and structure with the design's options.
- Read the code's defaults. A call that passes only `size` gets every other option from the component's defaults, and those may differ from what the design shows.
- When one candidate fits apart from a small difference, extend it with a new option rather than copying it. When nothing fits, show the closest candidates and ask. In a headless run, extend the closest one and say so in the report.
- Create a new component only when nothing fits. Put it in the project's component folder, follow its naming and type its props.

How design options line up with props, and how to keep the two in step, is in [design-library-components.md](design-library-components.md).

## Translating layout

Design tools describe layout with stacks, constraints and fixed frames. Code describes it with flow, flex and grid. Translate the intent, then check the rendered result rather than the numbers.

- A stack of items with a gap and padding is a flex container with `gap` and `padding`. Items that should share leftover space get `flex: 1` and `min-width: 0`, so long content can shrink instead of pushing siblings out.
- Items that must line up in columns across rows are a grid, not separate flex rows.
- Content-sized boxes get no width at all. Boxes that stretch get the stretch from their parent (`align-self: stretch` or a grid track), not a measured pixel width.
- Pinning to an edge in the design (left and right constraints, or scale) is usually a percentage, a max width with auto margins, or a grid track in code.
- Overlap is rare in real layouts. Use `position: absolute` only for true overlays such as badges and close buttons, inside a parent with `position: relative`.
- The frame widths the designer drew are samples. Hold the layout between them as well as at them, as described in [responsive-design.md](responsive-design.md).

## Checking against the reference

Compare before you say done, in three passes.

1. Side by side. Put your build and the picture next to each other at the same width and zoom. Look at alignment, spacing rhythm, the type (family, size, weight, line height, wrapping), colors and borders, image crops and icon sizes. Then switch to dark mode, if the product has it, and look again.
2. Behavior. Use the screen. Go through every state the design drew, plus the ones it forgot: hover, keyboard focus, pressed, disabled, loading, empty, error and very long content. Resize from narrow to wide and watch for sideways scrolling, overlap and clipped text. Check contrast, accessible names, focus order and target sizes. See [components-and-states.md](components-and-states.md).
3. Measured. When the owner cares about exact parity, diff the pixels as described below.

Also look for leftovers: placeholder words such as "Title" or "Button", sample names, and assets that never loaded.

For the measured pass, capture your page at the same size as the reference and diff the pixels. This Node script uses `pixelmatch` and `pngjs` (install them in a scratch folder). It ran on Node 24 with pixelmatch 8, which ignores anti aliased pixels by default.

```js
// Usage: node pixel-diff.mjs reference.png actual.png diff.png
import { readFileSync, writeFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [refPath, actualPath, diffPath] = process.argv.slice(2);
const ref = PNG.sync.read(readFileSync(refPath));
const actual = PNG.sync.read(readFileSync(actualPath));
if (ref.width !== actual.width || ref.height !== actual.height) {
  console.error(`size differs: ${ref.width}x${ref.height} vs ${actual.width}x${actual.height}`);
  process.exit(2);
}
const { width, height } = ref;
const diff = new PNG({ width, height });
const changed = pixelmatch(ref.data, actual.data, diff.data, width, height, { threshold: 0.1 });
writeFileSync(diffPath, PNG.sync.write(diff));
console.log(`${changed} pixels differ (${(100 * changed / (width * height)).toFixed(2)}%)`);
process.exitCode = changed > 0 ? 1 : 0;
```

Read the diff image, not only the number. A box shifted 4 pixels lights up both edges; different font rendering lights up every glyph. The design tool and the browser always render text a little differently, so diff section crops at the same device pixel ratio and judge what the red areas are. For capturing pages and visual regression tests, see [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md).

## Writing a handoff spec

When the design is done and engineers will build it, the spec should leave nothing to guess. Whatever you do not specify, the developer will decide.

Principles.

1. Specify everything. Measurements, states, behavior, limits.
2. Name tokens, not values. Write `spacing-md`, not `16px`.
3. Show every state. Default, hover, focus, active, disabled, loading, empty, error.
4. Say why. "This collapses into a menu on mobile because most visits are one handed" lets a developer make the right call in a case you did not draw.

Cover these areas.

- Visual. Measurements, tokens, breakpoints and responsive behavior, variants and states.
- Interaction. Click and tap, hover, transitions with duration and easing, gestures such as swipe and long press.
- Content. Character limits, truncation, empty, loading and error states.
- Edge cases. Minimum and maximum content, translated text that runs 30 percent longer, slow networks, missing data, a hundred items instead of three.
- Accessibility. Focus order, names and roles, keyboard behavior, what a screen reader announces.

Ask for the stack so the notes fit it, and link the spec to the ticket.

```markdown
## Handoff spec: [screen or feature]

### Overview
[What it does and for whom, in two or three sentences.]

### Layout
[Grid, max width, breakpoints, what changes between them.]

### Tokens used
| Token | Value | Used for |
|---|---|---|
| `color-primary` | #[hex] | Main button, links |
| `spacing-md` | [n]px | Between sections |
| `font-heading-lg` | [size, weight, family] | Page title |

### Components
| Component | Variant | Props | Notes |
|---|---|---|---|

### States and interactions
| Element | State | Behavior |
|---|---|---|
| Main button | Hover | [Background one step darker] |
| Main button | Loading | [Spinner, disabled, label kept] |
| Form | Error | [Message under the field, field border uses danger token] |

### Responsive behavior
| Width | Changes |
|---|---|
| 1024 px and up | [Default layout] |
| 768 to 1023 px | [What changes] |
| Below 768 px | [What changes] |

### Edge cases
- Empty: [what shows when there is no data]
- Long text: [wrap or truncate rule, character limit]
- Loading: [skeleton or spinner, layout kept stable]
- Error: [message and retry]

### Motion
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|

### Accessibility
- Focus order: [list]
- Names and roles: [list]
- Keyboard: [keys and what they do]
- Announcements: [live region messages]
```

## Delivering tokens to developers

When the handoff includes the token set itself, ship it in the formats the stack reads and keep one source.

| Format | File | Fits |
|---|---|---|
| JSON | `design-tokens.json` | Build tools, JavaScript theme objects, design tool import |
| CSS custom properties | `design-tokens.css` | Any web stack, CSS in JS, plain CSS |
| SCSS variables and maps | `_design-tokens.scss` | Sass pipelines |

Projects consume them as CSS variables (`var(--color-primary-500)`, works everywhere), as a typed theme object passed to a CSS in JS theme provider, or through a Tailwind config (`theme.extend`, or `@theme` in CSS for Tailwind v4). Load the token CSS in the component workshop too (Storybook's preview file, for example) so stories render with real values, and bring the same file into the design tool through its native variables or a token plugin, so design and code read one source.

Handoff checklist.

- Token files are in the repo, imported once, and the build picks up changes.
- The design tool's variables match the token file by name and value.
- Components and their stories use the tokens, dark mode values included.
- Colors, type, spacing and breakpoints were checked in a browser.
- The token set has a usage note and a changelog.

Version the token set. This file uses ordinary semantic versioning meaning (one source used patch for new tokens, which hides new features). Adding a token is a minor release. Changing a value is a minor release when the role stays the same, and a major one when it changes meaning or breaks a contrast pair. Renaming or removing a token is a major release with a migration note. More on governance in [design-tokens-and-systems.md](design-tokens-and-systems.md).

## Writing design rules for coding agents

When a project turns designs into code often, write its conventions down once in the file its coding agent reads. Every later run then starts from the same rules instead of rediscovering them. Write or update this file when a repo starts taking designs, when an agent keeps producing off-system code, or when the component structure changes.

What belongs in it, read from the repo itself, not from memory:

- Where components live, which ones to prefer, and where new ones go.
- Where tokens come from, and the rule that styles read tokens instead of literal colors and sizes.
- The styling method (CSS Modules, Tailwind, a CSS-in-JS library) and any patterns it imposes.
- How to treat generated code from a design tool: as a description to rewrite in project terms.
- Where assets go and which icon set to use.
- How to check the work: the command that runs the dev server, the story or test to add, and the widths to look at.

How to write it:

- Name paths and components. "Use `Stack` from `src/ui/layout/Stack.tsx` for vertical spacing" can be followed. "Follow the design system" cannot.
- Give a reason when a rule would look arbitrary to a newcomer, in one clause.
- Keep it short. Agents and people skim long files. Put the handful of rules that cause most mistakes first, and link to longer documents for detail.
- Add a section to an existing file rather than replacing it.

Where to put it depends on the agent. Claude Code reads `CLAUDE.md` and files under `.claude/rules/`. Codex and several other agents read `AGENTS.md`. Cursor reads `.mdc` files under `.cursor/rules/`, whose front matter says when each file applies. Check the agent's current documentation, since these locations change.

Test the rules on one small component. If the agent ignores a rule, make the rule more concrete or move it higher, and remove rules that contradict each other.

```markdown
## Building UI from designs

- Components: check `src/ui/` first; new shared components go there, one folder each, named export.
- Styles: CSS Modules next to the component; values come from `src/ui/tokens.css`, never a literal hex or pixel size.
- Design exports: treat generated markup as a spec; rebuild it with `src/ui/` components and tokens.
- Icons: `src/ui/icons/` only; new icons are optimized SVG using `currentColor`.
- Done means: a story for each variant and state, keyboard focus visible, no sideways scroll at 360 px.
```

## What to report

- Which kind of input you worked from, and what you treated as the source of truth.
- The files you built or changed, and the existing components and tokens they use.
- Every place the build differs from the design, with the reason: a system token, accessibility, or a technical limit.
- How you compared: the widths and states checked, screenshots, and the pixel diff result if you ran one.
- What you could not get or check, such as a missing asset or a state the design never showed.

## Related

- [design-library-method.md](design-library-method.md), design tokens, keeping the design tool library and the code token set in sync.
- [design-library-components.md](design-library-components.md), component mapping, keeping component options the same in the design tool and the code.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), design tokens, token layers, naming and versioning in code.
- [components-and-states.md](components-and-states.md), component mapping, the full state matrix a design often leaves out.
- [design-consultation-and-design-md.md](design-consultation-and-design-md.md), design spec, writing the project design document the build reads.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), mockup to code, filler a build must not invent.
- [html-css-craft.md](html-css-craft.md), mockup to html, semantic HTML and single file builds.
- [responsive-design.md](responsive-design.md), design reference, holding the layout between the drawn widths.
- [browser-qa-of-ui.md](browser-qa-of-ui.md), visual parity, the rendered checks before sign off.
- [../verify-work/screenshots-and-visual-evidence.md](../verify-work/screenshots-and-visual-evidence.md), pixel perfect, capture, compare and visual regression tests.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), design system rules, reviewing a UI diff for system violations.
