# Design library and code in sync

How to keep a design tool library and the coded design system describing the same tokens, themes and names, from choosing where the truth lives to catching and settling drift.

Keywords: design library, design system sync, design tokens, token pipeline, w3c design tokens, dtcg, style dictionary, token export, token import, themes, light and dark mode, token naming, single source of truth, token drift, design and code drift, design tool variables, 디자인 시스템 동기화, 디자인 라이브러리, 디자인 토큰, 토큰 파이프라인, 디자인 코드 불일치, 라이트 다크 모드

## When to open this

- A team has a design tool library and a coded system, and the two have started to disagree.
- Someone asks for the tokens in the design tool to "match the code", or the other way round.
- A new token, theme or brand must land on both sides at once.

Token layers, naming and versioning on the code side are in [design-tokens-and-systems.md](design-tokens-and-systems.md). Making components that match on both sides is in [design-library-components.md](design-library-components.md). Building a screen from a design is in [design-to-code-and-handoff.md](design-to-code-and-handoff.md).

## Decide where the truth lives

Drift starts when two places can both change a value and nobody agreed which one counts. Pick one of three setups and write it in the system document.

| Setup | How it works | Good for | Watch out for |
|---|---|---|---|
| Code first | Tokens live in the repo. The design tool imports them after each release | Teams where engineers own the system | Designers wait for a release to try a new value |
| Design first | Designers edit values in the tool and export them. A pull request brings them into the repo | Teams where designers own the visual language | Exports that skip review, and values code cannot express |
| Shared token file | A token file in version control is the only source. Both the tool and the build read it | Most teams with more than one platform | Needs a small pipeline and someone who owns it |

The shared file is the safest default. Every change becomes a reviewed diff, and both sides read the same bytes. Whichever you pick, a value edited anywhere else is a bug, not a decision.

## The pipeline

A typical shared-file setup has four parts.

1. The source. One or more JSON files in the W3C Design Tokens format, with `$value`, `$type`, optional `$description` and aliases written as `{color.blue.500}`. Group names form the path.
2. The transform. A build tool such as Style Dictionary reads the source, resolves aliases, changes names and units for each platform and writes the outputs: CSS custom properties, a JavaScript module, Swift and Kotlin constants.
3. The design tool side. The tool's own variables import, or a token plugin, loads the same file. Some tools can also export their variables in this format, which is what makes the drift check below possible.
4. The check. Continuous integration builds the outputs and fails when a generated file was edited by hand or the design export no longer matches.

A Style Dictionary 4 configuration has roughly this shape. Option names change between major versions, so check the documentation for the version you install.

```js
// style-dictionary.config.mjs
export default {
  source: ['tokens/**/*.tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } }],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'build/js/',
      files: [{ destination: 'tokens.js', format: 'javascript/es6' }],
    },
  },
};
```

`outputReferences` keeps an alias as `var(--color-blue-500)` in the CSS rather than flattening it to a hex value, so a theme can remap the layer below at runtime. Commit the source, and either commit the outputs or generate them in the build. Never edit an output by hand.

## Carry the layers across

Both sides should have the same tiers, so a change in one tier means the same thing everywhere.

- Raw palette. Ramps and scales with no meaning attached (`blue.500`, `space.4`). Designers rarely need these day to day. Most tools let you leave a set out of the published library or out of the everyday menus, so people reach for roles instead.
- Roles. Semantic tokens such as `color.text.muted` or `color.surface.raised`, each an alias of a raw value. This is the layer people should pick from in both the tool and the code.
- Component hooks. Optional tokens such as `button.primary.background`, added only where a theme author needs to change one component without touching the role.

Themes are a separate dimension from tiers. Light and dark, high contrast, brand and density each change which raw value a role points to. In the token file this is usually one file or set per theme. In a design tool it is usually a mode or theme switch on the same variables. Keep independent dimensions apart. Brand times color scheme times density gives many combinations, and modeling them as one long list makes every new brand a large edit. If one side has a theme the other lacks, the missing one is drift too.

## One name, many spellings

Give every token one canonical path, the group path in the token file (`color.text.muted`). Every other spelling is generated from it.

| Where | Spelling |
|---|---|
| Token file | `color.text.muted` |
| CSS | `--color-text-muted` |
| JavaScript | `colorTextMuted` |
| Swift or Kotlin | `colorTextMuted`, or a nested type the project prefers |
| Design tool | `color/text/muted`, shown as a folder tree |

- Generate the spellings with the transform step. Handwritten copies drift.
- Some design tools let you attach the code spelling to a variable, so the inspect view shows what a developer types. Fill that field from the generated output, not by hand.
- When the code already has names, the token file adopts them. Renaming tokens to make the design tool tidier breaks every consumer.
- A path segment that starts with a digit (`space.2xl`) is fine in CSS but not as a Swift or Kotlin identifier. Let the transform add a prefix there rather than renaming the token.

## Values that do not carry over cleanly

Check these before you promise a perfect match.

- Composite tokens. The W3C format has composite types such as `typography`, `shadow`, `border`, `transition` and `gradient`. Design tools often keep these as styles rather than variables. Plan for each composite to become a style that references the single-value tokens where the tool allows it.
- Units. A design tool usually works in pixels, while code may use `rem`, a unitless line height or `em` letter spacing. Decide the conversion once, such as a 16 pixel root, and put it in the transform. The common conversions are listed in [design-to-code-and-handoff.md](design-to-code-and-handoff.md).
- Color spaces. A token in `oklch` or Display P3 may be clipped to sRGB in a tool that only handles sRGB. Keep the source value and accept a hex fallback in the tool, or keep the source in sRGB.
- Math and responsive values. `calc()`, `clamp()` and values that change per breakpoint have no equal in most tools. Keep them in code, document them, and give the tool the value at each breakpoint you design for.
- Things with no token type in the tool, such as z-index or easing curves. Keep them in the token file for code and list them in the system document as code only.

## Catch drift

Compare both sides by name and resolved value, not by eye. If the design tool can export its variables in the W3C format, this script compares the two files. It ran on Node 24 against a code file and a design file that differed in one value, one code-only token and one design-only token, and it listed all three.

```js
// Usage: node token-drift.mjs code.tokens.json design.tokens.json
import { readFileSync } from 'node:fs';

const flatten = (node, path = [], out = new Map()) => {
  if (node && typeof node === 'object' && '$value' in node) {
    out.set(path.join('.'), JSON.stringify(node.$value));
    return out;
  }
  for (const [key, child] of Object.entries(node ?? {})) {
    if (!key.startsWith('$')) flatten(child, [...path, key], out);
  }
  return out;
};

const [codePath, designPath] = process.argv.slice(2);
const code = flatten(JSON.parse(readFileSync(codePath, 'utf8')));
const design = flatten(JSON.parse(readFileSync(designPath, 'utf8')));
let drift = 0;
for (const [name, value] of code) {
  if (!design.has(name)) { console.log(`only in code    ${name} = ${value}`); drift++; }
  else if (design.get(name) !== value) { console.log(`value differs   ${name}: code ${value}, design ${design.get(name)}`); drift++; }
}
for (const [name, value] of design) {
  if (!code.has(name)) { console.log(`only in design  ${name} = ${value}`); drift++; }
}
console.log(drift ? `${drift} difference(s)` : 'in sync');
process.exitCode = drift ? 1 : 0;
```

It compares raw `$value` entries, so an alias in one file and a literal in the other count as different. That is usually what you want, because a role that lost its alias stops following theme changes. Run it once per theme file. Without an export, list the tool's variables by hand for one theme and compare a sample, starting with the roles people use most.

## When the two sides disagree

Do not pick a side quietly. For each difference, write the token, both values, where each is used and which setup the team chose above. Then ask the owner.

- Under code first or a shared file, the file's value stands until someone changes it through review. Say so, but still ask, because the designer may have a reason.
- Under design first, the tool's value is the proposal. Bring it in through a pull request so the change is reviewed and versioned.
- A token that exists on one side only is either new work or something to retire. Ask which.

In a headless run with nobody to ask, change nothing. Report the full list with a suggested value for each difference.

## Changing a token

1. Propose it with the role, the value in every theme, the contrast pairs it affects and where it will be used.
2. Change the source file in a pull request. Let the build regenerate the outputs.
3. Import into the design tool and publish the library under the same version number.
4. Note the change in the changelog. Mark a token being retired with the format's `$deprecated` property and a pointer to its replacement, and remove it only in a major release.

The release rules are in [design-tokens-and-systems.md](design-tokens-and-systems.md).

## What to report

- The setup in use (code first, design first or shared file), and whether it was written down before you started.
- The drift found, as a list of tokens with both values per theme.
- What you changed, on which side, and through which review.
- Values that cannot match by nature (composites, units, color spaces, math) and how each is handled.
- Anything you could not check, such as a theme with no export.

## Related

- [design-tokens-and-systems.md](design-tokens-and-systems.md), design tokens, token layers, file formats, naming and versioning in code.
- [design-library-components.md](design-library-components.md), component library, keeping component options the same on both sides.
- [design-to-code-and-handoff.md](design-to-code-and-handoff.md), token mapping, reading tokens out of a design while implementing it.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), light and dark mode, what each theme must remap.
- [color-and-contrast.md](color-and-contrast.md), semantic tokens, contrast pairs to check after any color change.
- [typography.md](typography.md), text styles, the type scale behind composite typography tokens.
- [design-consultation-and-design-md.md](design-consultation-and-design-md.md), design system document, recording the chosen setup and owners.
