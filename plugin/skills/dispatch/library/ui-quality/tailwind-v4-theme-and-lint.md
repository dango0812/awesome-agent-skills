# Tailwind v4 theme and lint

How to define Tailwind CSS v4 theme tokens in CSS so every class in the markup maps to a real utility, and how to catch the classes that silently generate nothing.

Keywords: tailwind v4, tailwindcss, @theme, @theme inline, theme variables, @utility, @custom-variant, @source, arbitrary values, dark mode, v3 migration, eslint-plugin-better-tailwindcss, no-unknown-classes, tailwind-merge, cva, clsx, token gallery, 테일윈드, 디자인 토큰, 클래스 정렬, 테마 변수, 다크 모드, 린트, 커스텀 유틸리티

## When to open this

- You are adding a color, radius, shadow or font size to a Tailwind v4 project, or using one you assume exists.
- A card renders with square corners or no shadow, and the class looks right.
- You are setting up dark mode, `next/font` variables or custom variants in v4.
- You are migrating `tailwind.config.js` from v3, or adding lint for Tailwind classes.

Token design (layers, naming, governance) is in [design-tokens-and-systems.md](design-tokens-and-systems.md). This file is the v4 mechanics. Facts come from tailwindcss.com/docs for v4 and were checked against Tailwind 4.3.5.

## The rule that causes most bugs

A Tailwind v4 class produces CSS only when it matches a built-in utility, a utility made from a theme variable, or an `@utility` you defined. Anything else produces nothing, and nothing warns you.

Tailwind scans source files as plain text, collects every token that could be a class, and drops the ones it cannot map. Compiled with 4.3.5 against a theme that defines `--radius-card` and no `--radius-hero`, the class list `rounded-card rounded-hero` gives a rule for `rounded-card` and nothing at all for `rounded-hero`. The build passes, `tsc` passes, a default ESLint config passes, and the element renders square.

The one place v4 does fail loudly is `@apply`. `@apply rounded-hero` stops the build with "Cannot apply unknown utility class". Markup has no such check, so you need lint (below).

Before using a token class, confirm the variable exists in the project's `@theme` block or is a Tailwind default. Search the CSS entry for `--radius-hero` before writing `rounded-hero`.

## @theme and the namespaces

Theme variables live in CSS. Each namespace creates a family of utilities.

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  --color-brand: oklch(0.58 0.17 255);
  --radius-card: 1rem;
  --shadow-card: 0 1px 2px oklch(0 0 0 / 0.08), 0 4px 12px oklch(0 0 0 / 0.06);
  --text-body: 1rem;
  --text-body--line-height: 1.6;
  --font-weight-strong: 650;
}
```

| Namespace | Example variable | Utilities it creates |
|---|---|---|
| `--color-*` | `--color-brand` | `bg-brand`, `text-brand`, `border-brand`, `ring-brand`, `fill-brand`, with opacity like `bg-brand/50` |
| `--radius-*` | `--radius-card` | `rounded-card`, `rounded-t-card` and the other sides and corners |
| `--shadow-*` | `--shadow-card` | `shadow-card` |
| `--text-*` | `--text-body` | `text-body` (font size, plus line height from `--text-body--line-height`) |
| `--font-*` | `--font-sans` | `font-sans` (family) |
| `--font-weight-*` | `--font-weight-strong` | `font-strong` |
| `--spacing` and `--spacing-*` | `--spacing: 0.25rem` | `p-4`, `gap-6`, `w-80` and every spacing utility |
| `--breakpoint-*` | `--breakpoint-3xl` | the `3xl:` variant |
| `--container-*` | `--container-narrow` | `max-w-narrow` and the `@narrow:` container query variant |
| `--leading-*`, `--tracking-*` | `--leading-snug` | `leading-snug`, `tracking-*` |
| `--ease-*`, `--animate-*` | `--animate-fade` | `ease-*`, `animate-fade` |

The full list (blur, drop shadow, inset shadow, perspective, aspect and more) is on tailwindcss.com/docs/theme. Rules that follow from it:

- The variable name is the class name. `--shadow-card` gives `shadow-card`. A token named `--card-shadow` or kept in `:root` gives no utility.
- `--text-*` is font size, not color. Text color comes from `--color-*`.
- Remove a default family with `--color-*: initial;` before your own values, or all defaults with `--*: initial;`. After that, default classes such as `bg-red-500` stop generating, again silently.
- Only variables that some class uses are emitted to `:root`. Use `@theme static` when other CSS or JavaScript reads them directly.
- Keep `@theme` at the top level of the stylesheet. Nested inside `.dark { }` it still compiles in 4.3.5, but the variables land under a selector such as `.dark :root` that never matches. Per-theme values go in plain CSS (next section).
- Theme variables are CSS, so a shared theme is a CSS file other apps `@import`.

## @theme inline for runtime variables

Use `@theme inline` when a theme variable points at another variable whose value is set at runtime or per element. With `inline`, the utility uses the referenced variable directly, so it resolves where the class is used. Without it, the value resolves where the theme variable is defined and can fall back to the wrong value.

Two common cases:

```css
/* next/font sets --font-suit on <html> through className={suit.variable} */
@theme inline {
  --font-sans: var(--font-suit), system-ui, sans-serif;
}

/* semantic colors that switch per theme */
:root {
  --surface: oklch(0.99 0 0);
  --on-surface: oklch(0.2 0 0);
}
.dark {
  --surface: oklch(0.18 0 0);
  --on-surface: oklch(0.95 0 0);
}
@theme inline {
  --color-surface: var(--surface);
  --color-on-surface: var(--on-surface);
}
```

`bg-surface` then compiles to `background-color: var(--surface)` and follows whatever `.dark` sets, without a `dark:` class on every element.

## @utility and @custom-variant

- `@utility` adds a class that works with variants (`hover:`, `md:`) and is sorted with the utilities.

```css
@utility content-auto {
  content-visibility: auto;
}

@theme {
  --tab-size-github: 8;
}
@utility tab-* {
  tab-size: --value(--tab-size-*, integer);
}
```

`--value(--tab-size-*)` matches theme keys (`tab-github`), `integer` matches bare numbers (`tab-4`), and `[integer]` would match arbitrary values (`tab-[76]`). `--modifier()` reads the part after a slash.

- Use `@layer components { .card { ... } }` for a multi-property component class that utilities should be able to override. Prefer a React component with utilities over either when the markup is yours.
- `@custom-variant` defines a variant. The shorthand takes a selector, the block form uses `@slot`.

```css
@custom-variant theme-midnight (&:where([data-theme="midnight"] *));

@custom-variant any-hover {
  @media (any-hover: hover) {
    &:hover {
      @slot;
    }
  }
}
```

- `@variant dark { ... }` applies a variant inside your own CSS rule.
- In CSS modules or component `<style>` blocks, `@reference "../app/globals.css";` gives `@apply` access to the theme without emitting the CSS again.

## @source and class detection

- Tailwind scans every file except those in `.gitignore`, `node_modules`, binaries, CSS files and lock files.
- Class names must appear whole in the source. `` `bg-${tone}-600` `` never generates. Map each variant to complete strings (see [frontend-component-boundaries.md](frontend-component-boundaries.md)).
- `@source "../node_modules/@acme/ui";` adds a package that ships Tailwind classes. `@source not "../src/legacy";` excludes a path.
- `@import "tailwindcss" source("../src");` sets the base path in a monorepo. `source(none)` turns off detection so you list sources yourself.
- `@source inline("{hover:,}bg-brand")` replaces v3's `safelist`, with brace expansion for variants and ranges. `@source not inline(...)` blocks classes from generating.

## Arbitrary values, and when they are a smell

v4 syntax:

- Arbitrary value: `top-[117px]`, `grid-cols-[1fr_auto]`.
- CSS variable: `bg-(--brand-color)`, which is short for `bg-[var(--brand-color)]`. v3's `bg-[--brand-color]` no longer works.
- Type hint when ambiguous: `text-(length:--size)` or `text-(color:--ink)`.
- Arbitrary property: `[mask-type:luminance]`.
- Theme math: `rounded-[calc(var(--radius-card)-1px)]`, `py-[calc(--spacing(4)-1px)]`.

They are fine for a one-off layout value that is not a design decision. They are a smell when:

- The value is a color (`bg-[#3b82f6]`, `text-[#333]`) or a font size (`text-[13px]`). That is a missing token.
- The same arbitrary value appears in more than one file. Add it to `@theme`.
- It matches an existing utility (`p-[16px]` with the default spacing is `p-4`).

```bash
rg -n "\b(bg|text|border|fill|stroke|ring)-\[#" src
rg -n "\btext-\[[0-9.]+(px|rem)\]" src
rg -n -o "\b[a-z-]+-\[[^\]]+\]" src | sort | uniq -c | sort -rn | head -20
```

## Dark mode

- By default `dark:` follows `prefers-color-scheme`. No setup is needed for system-only dark mode.
- For a toggle, override the variant: `@custom-variant dark (&:where(.dark, .dark *));`, or with an attribute, `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`.
- Set the class before first paint. Tailwind's docs suggest an inline script in `<head>` that reads the saved choice and falls back to the system preference. In Next.js the theme library or a cookie read on the server does this.
- With semantic tokens through `@theme inline` (above), most components need no `dark:` classes. Theme structure, contrast and the flash are covered in [theming-and-dark-mode.md](theming-and-dark-mode.md).

## Migrating from v3

- Run `npx @tailwindcss/upgrade` on a branch and review the diff. It needs Node.js 20 or later.
- v4 targets Safari 16.4, Chrome 111 and Firefox 128 or newer. Stay on v3.4 for older browsers.
- PostCSS uses `@tailwindcss/postcss`, and `postcss-import` and `autoprefixer` can go. Vite uses `@tailwindcss/vite`.
- `tailwind.config.js` is no longer read automatically. Move tokens into `@theme`, or load the file with `@config "../tailwind.config.js";` during the move. `corePlugins`, `safelist` and `separator` are not supported.
- `@tailwind base; @tailwind components; @tailwind utilities;` becomes `@import "tailwindcss";`.
- `theme()` in CSS is deprecated. Use the variables (`var(--color-brand)`, `--spacing(4)`).

Renamed scales, so an unchanged v3 class now means a different size:

| v3 class | v4 class |
|---|---|
| `shadow-sm` | `shadow-xs` |
| `shadow` | `shadow-sm` |
| `rounded-sm` | `rounded-xs` |
| `rounded` | `rounded-sm` |
| `blur-sm`, `blur` | `blur-xs`, `blur-sm` |
| `drop-shadow-sm`, `drop-shadow` | `drop-shadow-xs`, `drop-shadow-sm` |
| `outline-none` | `outline-hidden` (the new `outline-none` sets `outline-style: none`) |
| `ring` | `ring-3` |

Other changes that alter rendering without an error:

- `border` and `divide` default to `currentColor` instead of gray-200. Add a color to each.
- `ring` is 1px and `currentColor` by default.
- Opacity utilities such as `bg-opacity-50` are gone. Use `bg-black/50`.
- The important modifier goes at the end, `flex!`. The leading form still works but is deprecated.
- `space-y-*` now sets bottom margin on all but the last child. Inline children or extra margins can shift. `flex flex-col gap-*` avoids it.
- `hover:` applies only where the primary input can hover. Restore the v3 behavior with `@custom-variant hover (&:hover);` if a design depends on it.

## Catching unknown classes

Nothing in the default toolchain reports a class that generates nothing. Add these.

**eslint-plugin-better-tailwindcss.** Its `no-unknown-classes` rule reports classes Tailwind does not know, reading your v4 CSS entry. Older releases named the rule `no-unregistered-classes`. Point the plugin at the CSS file with `entryPoint`:

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config'
import betterTailwind from 'eslint-plugin-better-tailwindcss'

export default defineConfig([
  // ...the project's existing configs
  {
    files: ['**/*.{ts,tsx}'],
    extends: [betterTailwind.configs.correctness],
    settings: { 'better-tailwindcss': { entryPoint: 'src/app/globals.css' } },
    rules: {
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^toaster$'] }],
    },
  },
])
```

- The `correctness` config (errors by default) holds `no-unknown-classes`, `no-conflicting-classes` (two classes setting the same property) and `no-concatenated-classes`. The `stylistic` config (warnings) holds class order, line wrapping, duplicates and `no-deprecated-classes`. `recommended` is both. The README example extends `configs.recommended`; check it for the current shape, since it changes between majors.
- Plain class names that are not Tailwind (a third-party hook class) go in `ignore` as regexes. Classes from `@layer components` need `detectComponentClasses: true`.
- `no-restricted-classes` (opt-in) can ban patterns such as `^bg-\[#` or `^text-white$` in favor of tokens.
- Run it in CI. A token rename then fails the build instead of shipping square cards.

**Tailwind CSS IntelliSense** in the editor shows the generated CSS on hover. A class with no hover card generates nothing. Its settings for helper functions are in [frontend-tooling-setup.md](frontend-tooling-setup.md).

**A token gallery** shows every token rendered (below), so a broken token is visible in review and in screenshots.

## Class order

`prettier-plugin-tailwindcss` sorts classes, and on v4 it needs `tailwindStylesheet` pointing at the CSS entry. The setup is in [frontend-tooling-setup.md](frontend-tooling-setup.md). Use it or the lint plugin's `enforce-consistent-class-order`, not both.

## Composing classes: clsx, tailwind-merge v3 and cva

The `cn` helper (`clsx` plus `twMerge`) and typed variant maps are in [frontend-component-boundaries.md](frontend-component-boundaries.md). Two v4 points to add:

- tailwind-merge v3 supports Tailwind v4 (v2.6 is for Tailwind v3). It does not read your CSS. Custom theme names in a namespace whose prefix is shared by several groups, like `text-body` (a `--text-*` size) next to `text-brand` (a color), can be grouped wrongly and one gets dropped. Register them with the theme keys, which follow the namespace names (`text`, `color`, `radius`, `shadow`, `font`, `spacing` and so on).

```ts
import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['body', 'caption', 'title'],
      radius: ['card', 'control'],
      shadow: ['card'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- `cva` from `class-variance-authority` writes each variant as complete class strings, which keeps them visible to the scanner and the lint rule.

```ts
import { cva, type VariantProps } from 'class-variance-authority'

export const button = cva('inline-flex items-center rounded-control font-strong', {
  variants: {
    tone: { primary: 'bg-brand text-white', quiet: 'bg-transparent text-on-surface' },
    size: { sm: 'h-8 px-3 text-caption', md: 'h-10 px-4 text-body' },
  },
  defaultVariants: { tone: 'primary', size: 'md' },
})

export type ButtonVariants = VariantProps<typeof button>
```

Call it through `cn(button({ tone, size }), className)` so a caller's override wins.

## A token gallery page

One page that renders every token turns a missing one into something you can see. Keep it out of production.

```tsx
// src/app/(dev)/tokens/page.tsx
import { notFound } from 'next/navigation'

const radii = ['rounded-control', 'rounded-card'] as const
const shadows = ['shadow-card'] as const
const colors = ['bg-brand', 'bg-surface', 'bg-on-surface'] as const
const sizes = ['text-caption', 'text-body', 'text-title'] as const

export default function TokensPage() {
  if (process.env.NODE_ENV === 'production') notFound()
  return (
    <main className="grid gap-8 p-8">
      <section className="flex flex-wrap gap-4">
        {radii.map((c) => <div key={c} className={`${c} size-24 border p-2 text-xs`}>{c}</div>)}
        {shadows.map((c) => <div key={c} className={`${c} rounded-card size-24 p-2 text-xs`}>{c}</div>)}
      </section>
      <section className="flex flex-wrap gap-4">
        {colors.map((c) => <div key={c} className={`${c} size-24 border p-2 text-xs`}>{c}</div>)}
      </section>
      <section className="grid gap-2">
        {sizes.map((c) => <p key={c} className={c}>{c} 가나다 Aa 123</p>)}
      </section>
    </main>
  )
}
```

- Write each class as a whole string in the arrays, so the scanner sees it. A token missing from `@theme` shows up as a square box, a flat box or default-size text.
- Add new tokens to the gallery in the same change that adds them to `@theme`.
- A Playwright screenshot of this page in light and dark catches token regressions in CI. The screenshot loop is in [design-lint-and-build-loop.md](design-lint-and-build-loop.md).

## Check

- [ ] Every custom class used in markup has a matching variable in `@theme` (or an `@utility`), searched by name, not assumed.
- [ ] Token variables use the namespace that creates the utility (`--radius-*`, `--shadow-*`, `--text-*` for size, `--color-*` for color).
- [ ] Variables that reference runtime values (next/font, per-theme colors) are in `@theme inline`, and `@theme` is never nested in a selector.
- [ ] No dynamic class building (`bg-${x}`), and packages with Tailwind classes are added with `@source`.
- [ ] No arbitrary colors or font sizes, and repeated arbitrary values have become tokens.
- [ ] Dark mode uses `@custom-variant dark` when it is toggled, and the theme is set before first paint.
- [ ] v3 class names were migrated (`shadow`, `rounded`, `ring`, `outline-none`, border color).
- [ ] `better-tailwindcss/no-unknown-classes` runs with `entryPoint` set, in CI.
- [ ] tailwind-merge v3 knows the custom theme names that share a prefix.
- [ ] A token gallery page renders every token.

## Related

- [design-tokens-and-systems.md](design-tokens-and-systems.md), token layers and naming, which tokens the theme should hold.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode and semantic tokens, theme structure beyond the Tailwind variant.
- [frontend-tooling-setup.md](frontend-tooling-setup.md), prettier-plugin-tailwindcss and editor setup, class sorting and IntelliSense settings.
- [frontend-component-boundaries.md](frontend-component-boundaries.md), cn helper and variant maps, composing classes in components.
- [design-lint-and-build-loop.md](design-lint-and-build-loop.md), design lint and screenshots, the loop that catches visual regressions.
- [layout-and-spacing.md](layout-and-spacing.md), spacing, radius and shadow scales, the values the theme encodes.
