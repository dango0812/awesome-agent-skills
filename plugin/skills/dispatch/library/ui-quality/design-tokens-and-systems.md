# Design tokens and design systems

How to find, build, name, document, audit and version a design system in code, from the token layers up to the component library and its governance.

Keywords: design tokens, design system, css variables, custom properties, primitive tokens, semantic tokens, component tokens, token naming, style dictionary, dtcg, atomic design, component library, component documentation, design system audit, hardcoded values, token versioning, governance, tailwind theme, 디자인 토큰, 디자인 시스템, 컴포넌트 라이브러리, 토큰 이름, 디자인 시스템 감사, 하드코딩 값, 버전 관리

## When to open this

- The project has tokens, a theme file or a component library and you need to use or extend it.
- There is nothing, and the screen needs a small system so the next screen can reuse it.
- Someone asks for an audit of naming, hardcoded values or component coverage.
- A token or component must change and you need to know what that breaks.

First look for what exists. Search for `tokens`, `theme`, `:root {`, `--color`, `tailwind.config`, `@theme`, `createTheme`, `ThemeProvider` and a `components/ui` folder. Reuse the house system even where a new value would look slightly better. Invent only where the project has nothing, and then keep it small.

## What a design system holds

| Layer | What it is | Examples |
|---|---|---|
| Tokens | The atomic values of the visual language | color, type scale, spacing, radius, border width, shadow, motion, breakpoints, z-index |
| Components | Reusable pieces with defined variants, states, sizes, behavior and accessibility | button, input, dialog, table, tabs |
| Patterns | Recurring solutions built from components | form with validation, side navigation, data table with filters, toast and inline message |

Four principles hold it together.

1. Consistency over creativity. The system exists so nobody reinvents a button.
2. Flexibility inside constraints. Components compose; they are not rigid one-offs.
3. If it is not documented, it does not exist for the next person.
4. Every breaking change ships with a migration path.

## Token layers

Use three layers, even in a small project.

1. Primitive tokens hold raw values with no meaning. `--blue-500: #0066cc`, `--space-4: 16px`. Components never read these directly.
2. Semantic tokens name a role and point at a primitive. `--color-text`, `--color-surface`, `--color-accent`, `--color-danger`. Themes switch by remapping this layer, which is why dark mode costs little when the layering is right.
3. Component tokens are optional and name one component's slot. `--button-primary-bg: var(--color-accent)`. Add them only where a component needs to differ from the semantic default.

```css
:root {
  /* primitives */
  --blue-500: #0066cc;  --blue-600: #0052a3;  --gray-900: #17211f;  --gray-50: #f4f3ee;
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;  --space-4: 16px;  --space-6: 24px;  --space-8: 32px;
  --radius-sm: 4px;  --radius-md: 8px;  --radius-lg: 12px;
  /* semantic */
  --color-bg: var(--gray-50);
  --color-text: var(--gray-900);
  --color-accent: var(--blue-500);
  --color-accent-hover: var(--blue-600);
  /* component */
  --button-primary-bg: var(--color-accent);
}
.button--primary { background: var(--button-primary-bg); padding: var(--space-2) var(--space-4); border-radius: var(--radius-md); }
.button--primary:hover { background: var(--color-accent-hover); }
```

How big the set should be depends on how many surfaces it serves.

| Set size | When | Shape |
|---|---|---|
| About 8 | One landing page or hero | background, accent, card background, card border, text, muted text, one glow or highlight |
| About 12 | A generated document, report or single artifact | the document set below |
| Grows with the product | One product with many screens | full ramps for each palette, role tokens on top that change per theme, and scales for spacing, type, radius, shadow and motion |
| Larger again | A family of products, brands or white label clients | one shared base of ramps and scales, with a role layer per brand and per theme that the build combines |

The same layers belong in the design tool, so a designer picks a role just as a developer does. Keeping the tool and the code on one token source is in [design-library-method.md](design-library-method.md).

### The twelve token document set

For one artifact type, such as a generated report or long document, twelve tokens cover every decision.

| Group | Token | Role | How to derive it from one brand color |
|---|---|---|---|
| Surface | `--bg` | Page background | the brand color if it is dark, else a near neutral |
| Surface | `--surface` | Cards, callouts, quotes | background moved 4 to 6 percent in lightness |
| Surface | `--border` | Hairlines, table rules | background moved 8 to 12 percent |
| Surface | `--code-bg` | Inline and fenced code | background moved 4 to 5 percent |
| Text | `--text` | Body text | off white on dark, near black on light |
| Text | `--text-muted` | Captions, metadata | text at about 68 percent opacity, then measured |
| Accent | `--accent` | Callout headers, key emphasis | the brand if vibrant, a lighter shift if dark |
| Accent | `--accent-soft` | Hover and highlight backgrounds | accent at about 14 percent opacity |
| Link | `--link` | Links | walked until it reaches 4.5 to 1 on the background |
| Link | `--link-hover` | Link hover | link moved 6 to 8 percent in lightness |
| Semantic | `--success` | Passed, approved | a green matched in lightness to the others |
| Semantic | `--warn` | Caution, to do | an amber matched the same way |

Muted text made with opacity must be measured as the color the eye sees. Near black `#17211f` at 68 percent on `#f4f3ee` composites to about `#5e6461`, which is 5.44 to 1 and passes. The same trick at 50 percent on white gives 3.24 to 1 and fails. Contrast math and the walk procedure are in [color-and-contrast.md](color-and-contrast.md).

Rules for a small set.

- Every rule in the stylesheet reads a variable. No literal hex anywhere else, so changing the brand re-derives the whole page.
- A new token needs a deliberate name, a purpose and a derivation rule. Do not slip brand meaning into an ad hoc variable.
- Settings must change behavior. If a style option such as editorial, technical, minimal or playful exists, each value must render differently, or it is decoration.
- When settings come from several places, use a fixed precedence (project over user over defaults) with a deep merge, so overriding one nested value keeps its siblings. A bypass for continuous integration is fine, but never switch it on silently for a person at a keyboard.

## Naming

Pick one pattern and apply it everywhere.

```
{category}-{property}-{variant}-{state}
color-primary-500
color-primary-500-hover
color-text-muted
space-md
font-size-lg
shadow-md
radius-lg
```

- Semantic names say the role, not the value. `--color-danger`, not `--red`. A rebrand then changes values, not names.
- Number primitive ramps by lightness step (50 to 900), and spacing either by step (`--space-4`) or by t-shirt size (`--space-md`). Do not mix both for one category.
- Components in PascalCase (`Button`), variants as props rather than new component names where the codebase allows it (`<Button variant="ghost">`). `ButtonPrimary` style names are acceptable only if the codebase already uses them.
- `CSS` classes in one convention. With `BEM` that is `.button`, `.button__icon`, `.button--primary`, `.button--lg`, `.button__icon--loading`.

## The starter categories

When building from nothing, generate these categories, then cut what the product does not need.

| Category | Contents |
|---|---|
| Colors | primary ramp, secondary, neutral ramp, semantic (success, warning, error, info, each with a text color that reads on it), surface (background, raised, overlay) |
| Typography | font families (sans, serif or display, mono), sizes from one ratio, weights, line heights |
| Spacing | a 4 or 8 pixel scale, plus semantic steps from xs to 3xl |
| Sizing | container widths, control heights, icon sizes |
| Borders | radius steps, border widths |
| Shadows | none, sm, md, lg, xl, 2xl, inner |
| Motion | durations and easings |
| Breakpoints | xs to 2xl, or the project's own |
| Z-index | base, dropdown, sticky, overlay, modal, popover, toast, in rising order |

A token generator may offer style presets. One such preset table reads as follows. Treat it as a starting set to change, not a recommendation, since Inter and Poppins are heavily overused as display faces (see [typography.md](typography.md)).

| Aspect | Modern | Classic | Playful |
|---|---|---|---|
| Sans | Inter | Helvetica | Poppins |
| Mono | Fira Code | Courier | Source Code Pro |
| Default radius | 8px | 4px | 16px |
| Shadows | layered, subtle | single layer | soft, pronounced |

Details for each category live in their own files: color ramps in [color-and-contrast.md](color-and-contrast.md), type scales in [typography.md](typography.md), spacing, radius and shadow in [layout-and-spacing.md](layout-and-spacing.md), breakpoints in [responsive-design.md](responsive-design.md), themes in [theming-and-dark-mode.md](theming-and-dark-mode.md).

## Token file formats

| Format | Use it for |
|---|---|
| `JSON`, ideally the W3C Design Tokens Community Group shape with `$value`, `$type` and aliases such as `{color.blue.500}` | the single source, design tool sync, build tools such as Style Dictionary that emit every other format |
| `CSS` custom properties | any web project; runtime theming; the user can override a token with their own `:root` rule |
| `SCSS` variables and maps | Sass pipelines; note they are compile time only, so they cannot switch theme at runtime |
| A typed theme object | `CSS`-in-JS libraries such as styled-components or Emotion |
| Tailwind | v3 reads tokens in `tailwind.config.js` under `theme` or `theme.extend`; v4 declares them in `CSS` inside `@theme { --color-brand-500: ...; }` |

```json
{
  "color": {
    "blue": { "500": { "$type": "color", "$value": { "colorSpace": "srgb", "components": [0, 0.4, 0.8], "hex": "#0066cc" } } },
    "accent": { "$type": "color", "$value": "{color.blue.500}", "$description": "Links and primary actions" }
  },
  "space": { "4": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } } }
}
```

This is the shape of the first stable version of the format (2025.10). A color value is an object with `colorSpace` and `components` (with an optional `hex` fallback), and a dimension is an object with a number `value` and a `unit` of `px` or `rem`. Older drafts and many existing token files use plain strings such as `"#0066cc"` and `"16px"`. Check which shape your build tool and design tool sync expect before converting a set.

Keep `SCSS` maps only when code loops over them. Export one source and generate the rest, so values cannot drift between formats. The handoff checklist and framework setup for developers are in [design-to-code-and-handoff.md](design-to-code-and-handoff.md).

## Component architecture

A common way to organize the library is atomic design.

| Level | Examples |
|---|---|
| Tokens | colors, type, spacing, shadows |
| Atoms | Button, Input, Icon, Label, Badge |
| Molecules | FormField, SearchBar, Card, ListItem |
| Organisms | Header, Footer, DataTable, Modal |
| Templates | DashboardLayout, AuthLayout, SettingsLayout |
| Pages | HomePage, LoginPage, UserProfile |

Or group by job, which is easier to search.

| Group | Examples |
|---|---|
| Primitives | Box, Text, Stack, Grid |
| Inputs | Button, Input, Select, Checkbox |
| Display | Card, Badge, Avatar, Icon |
| Feedback | Alert, Toast, Progress, Skeleton |
| Navigation | Link, Menu, Tabs, Breadcrumb |
| Overlay | Modal, Drawer, Popover, Tooltip |
| Layout | Stack, Container, Divider |

Keep each component's files together.

```
components/Button/
  Button.tsx          component
  Button.styles.ts    styles that read tokens
  Button.test.tsx     tests
  Button.stories.tsx  stories for every variant and state
  Button.types.ts     prop types
  index.ts            export
```

### Variants as token maps

Map each variant and size to tokens, never to raw values.

| Size | Height | Horizontal padding | Font size | Icon |
|---|---|---|---|---|
| sm | 32px | 12px | 14px | 16px |
| md | 40px | 16px | 16px | 20px |
| lg | 48px | 20px | 18px | 24px |

The sm height is below the 44 pixel touch target. Keep it for dense desktop tools, or extend its hit area with padding or a pseudo element on touch screens. WCAG 2.2 AA asks for at least 24 by 24 (see [accessibility-wcag-22.md](accessibility-wcag-22.md)).

| Variant | Background | Hover | Active | Text | Border |
|---|---|---|---|---|---|
| primary | primary-500 | primary-600 | primary-700 | white, if it measures 4.5 to 1 | none |
| secondary | neutral-100 | neutral-200 | neutral-300 | neutral-900 | none |
| outline | transparent | primary-50 | primary-100 | primary-500 or darker | primary-500 |
| ghost | transparent | neutral-100 | neutral-200 | neutral-700 | none |

States need care, because one common recipe has two bugs.

- Focus. A recipe of `outline: none` plus `box-shadow: 0 0 0 2px <light tint>` disappears in Windows forced colors mode, which drops box shadows (checked in Chromium with forced colors emulated). Keep `outline: 2px solid transparent` under the shadow, or use a real outline at 3 to 1 contrast, shown on `:focus-visible`.
- Disabled. `opacity: 0.5` with `pointer-events: none` also hides the `not-allowed` cursor, because the element no longer receives the pointer. Use the native `disabled` attribute or `aria-disabled="true"`, a muted color that does not rely on opacity alone, and no click handling.
- Active may use `transform: scale(0.98)`, kept short and dropped under reduced motion.
- Loading sets `aria-busy`, keeps the width stable and blocks double submits.

The full state matrix for every component is in [components-and-states.md](components-and-states.md).

### Which tokens each component reads

| Component | Token groups |
|---|---|
| Button | colors, sizing, borders, shadows, typography |
| Input | colors, sizing, borders, spacing |
| Card | colors, borders, shadows, spacing |
| Typography | type tokens, colors |
| Icon | sizing, colors |
| Modal | colors, shadows, spacing, z-index, motion |

## Documenting a component

Write the page while building the component; it is cheaper than later. Use this shape.

```markdown
# ComponentName
What it is and when to use it, one or two lines.

## Usage
<the import and the smallest real example>

## Props
| Prop | Type | Default | Description |

## Variants
| Variant | Use when |

## States
| State | Looks like | Behaves like |
Default, hover, focus, active, disabled, loading, error

## Accessibility
Role, keyboard (Tab, Enter, Space, Escape, arrows), what a screen reader announces

## Tokens used
color-primary-*, space-*, radius-md, shadow-sm

## Do and don't
| Do | Don't |
```

Type the props so the docs and the code cannot disagree.

```ts
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: () => void;
  children: React.ReactNode;
}
```

## Documenting the whole system

A system document has these parts.

1. System info. Name, version, owner, status (active, beta, deprecated), last updated.
2. Principles. Three or four, each one checkable sentence, such as "accessible by default, every component meets WCAG 2.2 AA".
3. Color. Brand colors with hex, `RGB` and use; neutrals from darkest text to white background; semantic colors; the contrast rules.
4. Type. Families with fallback stacks, and a scale table with size, weight, line height and use.
5. Spacing. The base unit, the scale with uses, and layout spacing such as page margins per breakpoint, card padding, form field gap and section gap.
6. Components. A table with status (stable, beta, deprecated, planned), description and variants.
7. Usage rules. Do use components as documented, follow the spacing scale, test across browsers and widths, use semantic colors for their meaning, reference tokens. Don't override component internals without contributing back, build one-offs when a component fits, use brand colors for error or success, skip accessibility on internal tools, or mix system versions in one app.
8. Contribution. To propose a component, check nothing existing solves it, write a proposal with use case, behavior, variants and accessibility, get a design review, build it with system patterns, review code, design and accessibility, document it, release it in a minor version. To change one, file the reason, assess impact by finding every usage, build it backward compatible where possible, write a migration guide for breaking parts, release with a changelog entry. Bug reports carry steps, screenshots, the component name, severity, browser and OS.

## Auditing a system

Start with an audit; know where you are before deciding where to go. Find hardcoded values with search, then judge each hit.

```bash
# literal colors outside token files
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(" src --include=*.css --include=*.scss --include=*.tsx --include=*.ts --exclude=tokens.css
# raw spacing lengths
grep -rnE "(padding|margin|gap)[a-zA-Z-]*: *'?[0-9.]+(px|rem)" src
# Tailwind arbitrary values such as p-[13px] or text-[#333]
grep -rnoE "\b[a-z-]+-\[[^]]+\]" src
# raw font sizes and runaway z-index
grep -rnE "font-?[sS]ize: *'?[0-9]" src
grep -rnE "z-?[iI]ndex: *[0-9]{3,}" src
```

These patterns were run against a small fixture and caught a raw hex, an `rgb()` call, `13px` padding, `p-[13px]`, `text-[#333]`, a raw font size and `z-index: 9999`. They also hit legitimate values, such as `0` or a hairline width, so read each match.

Report in this shape.

```markdown
## Design system audit
Components reviewed: N. Issues: N. Score: N/100.

### Naming consistency
| Issue | Components | Standard to adopt |

### Token coverage
| Category | Tokens defined | Hardcoded values found |
| Colors | 24 | 37 literal hex values |

### Component completeness
| Component | States | Variants | Docs | Score |

### Priority actions
1. The change with the most visible gain for the least risk
```

To extend the system with a new component, write the problem, the existing components that come close and why each is not enough, the proposed props, variants and states, the tokens it reads, its role, keyboard and announced name, and open questions for review. Coverage beats perfection; most components documented well enough beats a few documented perfectly.

## Versioning and governance

Use ordinary semantic versioning for the token set and the library, the same policy as the handoff file.

| Change | Release |
|---|---|
| Add a token or component | minor |
| Change a value, same role, no contrast pair broken | minor |
| Change a value that changes meaning or breaks a contrast pair | major |
| Rename or remove a token, prop or component | major, with a migration note and a deprecation period |

One source files new tokens as a patch. That hides new features from consumers, so this file uses minor. Keep a changelog with each release, mark deprecated items in code and docs, and remove them only in the next major.

## Checks before calling the system done

- Every color, space, radius and font size in components comes from a token.
- Every size and variant exists, and every state works, including focus visible, disabled and loading.
- Text and interface pairs meet contrast in every theme.
- Touch targets meet 44 by 44 where touch matters, 24 by 24 at minimum.
- Components use the right element, work by keyboard and are announced correctly.
- Types are complete, stories cover every variant and state, tests pass, docs exist.
- Tokens export in the formats the consumers need, the design tool matches by name and value, and the changelog is current.

## Related

- [design-to-code-and-handoff.md](design-to-code-and-handoff.md), design tokens, delivering token files and mapping them to components from a design.
- [design-library-method.md](design-library-method.md), design library, keeping the design tool and the code on one token source.
- [color-and-contrast.md](color-and-contrast.md), color tokens, ramps, roles and contrast for the color layer.
- [typography.md](typography.md), type tokens, scales, pairings and loading.
- [layout-and-spacing.md](layout-and-spacing.md), spacing tokens, radius and shadow scales.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), semantic tokens, remapping per theme.
- [components-and-states.md](components-and-states.md), component api, the full state matrix.
- [design-consultation-and-design-md.md](design-consultation-and-design-md.md), design system document, writing the project's design file with the owner.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), hardcoded values, catching system violations in a diff.
