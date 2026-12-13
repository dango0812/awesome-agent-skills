# ui-quality

Builds and reviews interfaces that look chosen for their product, work for everyone, and hold up with real content on real screens.

## Core

- Name the subject, the audience, the one job of the screen and its kind (persuade, operate, read or experience) before building.
- Use the design system, tokens and components the project already has. Invent only where it has none. Replaced interface copy keeps about the length of the old line, at most one and a half times, unless asked for more.
- Decide color, type, layout and motion on purpose. If the plan would fit any product, it is a default, so change it. Every control shows hover, pressed and focus states, and changes on screen, such as an item added, removed or loaded, get a short transition of 150 to 250 ms. In a new build, plan the motion with the look: items entering and leaving, view and state changes, and the feedback after an action each get one, through the motion library of the stack, such as Motion in React, or CSS where there is none.
- Every screen handles loading, empty, error, partial and long content, at narrow and wide widths.
- Keyboard, focus, contrast and labels are part of done. Under reduced motion nothing moves or scales, so movement goes behind `motion-safe` and only opacity and color change for everyone.
- Open it in a browser, use it and look at screenshots before you report. If the browser cannot run here after two tries, say so and prove what you can without it.

## Topics

The folder `ui-quality/` holds the full working detail, listed with keywords in `ui-quality/index.md`; open only the files the task needs.

- `ui-quality/design-direction.md`. When starting a new screen or look.
- `ui-quality/generic-ui-and-ai-slop.md`. When a page looks generic or machine made.
- `ui-quality/generic-ui-detectable-tells.md`. When scanning pages or code for the generic look.
- `ui-quality/design-exploration-and-variants.md`. When the owner wants options to pick from.
- `ui-quality/design-consultation-and-design-md.md`. When a product has no design system yet.
- `ui-quality/brand-application.md`. When a screen must look on brand.
- `ui-quality/design-tokens-and-systems.md`. When adding or auditing tokens.
- `ui-quality/typography.md`. When choosing or fixing type.
- `ui-quality/color-and-contrast.md`. When picking colors or checking contrast.
- `ui-quality/theming-and-dark-mode.md`. When adding dark mode or a theme.
- `ui-quality/layout-and-spacing.md`. When a layout reads in the wrong order.
- `ui-quality/responsive-design.md`. When a screen breaks at some width.
- `ui-quality/design-to-code-and-handoff.md`. When implementing a design.
- `ui-quality/design-library-method.md`. When design and code tokens disagree.
- `ui-quality/design-library-components.md`. When making or checking library components.
- `ui-quality/components-and-states.md`. When building a component or its states.
- `ui-quality/forms.md`. When building or fixing a form.
- `ui-quality/data-display-and-tables.md`. When showing data people scan.
- `ui-quality/navigation-and-information-architecture.md`. When people cannot find things.
- `ui-quality/ux-copy.md`. When writing interface text.
- `ui-quality/i18n-and-rtl.md`. When a UI ships in more languages.
- `ui-quality/html-css-craft.md`. When building or reviewing markup and styles.
- `ui-quality/single-file-html-and-artifacts.md`. When a page must work as one file.
- `ui-quality/landing-pages.md`. When building a landing or pricing page.
- `ui-quality/design-review-live-audit.md`. When reviewing a running site.
- `ui-quality/design-audit-checklist.md`. When you need every check item.
- `ui-quality/plan-design-review.md`. When reviewing a spec or plan.
- `ui-quality/design-critique.md`. When giving or receiving design feedback.
- `ui-quality/browser-qa-of-ui.md`. Before calling a screen done.
- `ui-quality/design-lint-and-build-loop.md`. When linting design or iterating a build.
- `ui-quality/motion-principles.md`. When adding any animation.
- `ui-quality/motion-review.md`. When reviewing animation in a diff.
- `ui-quality/motion-showcase-loops.md`. When making a showcase loop.
- `ui-quality/motion-showcase-capture.md`. When capturing or exporting a loop.
- `ui-quality/scroll-and-cinematic-effects.md`. When a brief asks for a cinematic page.
- `ui-quality/scroll-patterns.md`. When building scroll architecture.
- `ui-quality/scroll-reveals.md`. When a section should wipe or reveal.
- `ui-quality/scroll-text-animations.md`. When animating text.
- `ui-quality/scroll-inter-section-and-blueprints.md`. When motion spans section boundaries.
- `ui-quality/view-transitions.md`. When adding page or state transitions.
- `ui-quality/view-transitions-patterns-and-recipes.md`. When you need a specific transition pattern.
- `ui-quality/view-transitions-nextjs-and-troubleshooting.md`. When a transition misbehaves in Next.js.
- `ui-quality/accessibility-wcag-22.md`. When you need a criterion's exact ask.
- `ui-quality/accessibility-keyboard-and-focus.md`. When keyboard use or focus breaks.
- `ui-quality/accessibility-screen-readers-and-aria.md`. When building custom widgets.
- `ui-quality/accessibility-testing-and-audit.md`. When auditing accessibility.
- `ui-quality/accessibility-by-framework.md`. When fixing accessibility in a framework.
- `ui-quality/frontend-engineering.md`. When shaping a front-end app.
- `ui-quality/react-patterns-and-composition.md`. When a component API grows messy.
- `ui-quality/frontend-naming-and-types.md`. When naming components, props, hooks or files, or typing state.
- `ui-quality/frontend-project-structure.md`. When deciding where a file or folder goes.
- `ui-quality/nextjs-app-router-conventions.md`. When adding error, loading or not-found files, typing a page, or checking auth in a layout.
- `ui-quality/tailwind-v4-theme-and-lint.md`. When adding or using a Tailwind theme token, or a class seems to do nothing.
- `ui-quality/korean-ui-copy.md`. When writing or reviewing Korean buttons, errors, toasts or status lines.
- `ui-quality/frontend-component-boundaries.md`. When creating, splitting or reusing components.
- `ui-quality/frontend-state-management.md`. When client state is shared or a store is considered.
- `ui-quality/frontend-server-state-and-data.md`. When a screen loads or changes server data.
- `ui-quality/frontend-forms-engineering.md`. When wiring a form with validation and submission.
- `ui-quality/frontend-tooling-setup.md`. When setting up lint, format, editor and type-check tooling for a front-end repo.
- `ui-quality/library-pairings.md`. When a change touches libraries usually used together, such as Tailwind with cva, react-hook-form with zod, or Drizzle with zod.
- `ui-quality/modern-css-platform.md`. When reaching for a positioning library, an animation helper or a custom select.
- `ui-quality/popover-dialog-and-invokers.md`. When building a menu, tooltip, modal, drawer or accordion.
- `ui-quality/modern-web-apis-and-javascript.md`. When about to add a package or hand-write router, timeout or cross-tab code.
- `ui-quality/in-browser-ml-and-audio.md`. When running a model on the device or building audio playback.
- `ui-quality/react-perf-waterfalls-and-server.md`. When data loads slowly or in sequence.
- `ui-quality/react-perf-bundle-and-loading.md`. When the bundle is too big.
- `ui-quality/react-perf-rerender.md`. When components render too often.
- `ui-quality/react-perf-rendering-and-js.md`. When rendering or scripts are slow.
- `ui-quality/react-native-lists-and-performance.md`. When a native list stutters.
- `ui-quality/react-native-ui-patterns.md`. When building React Native UI.
- `ui-quality/react-native-state-and-architecture.md`. When a native app crashes or links badly.
- `ui-quality/ios-and-apple-platforms.md`. When designing for Apple platforms.
- `ui-quality/windows-winui.md`. When starting or building a WinUI app.
- `ui-quality/windows-winui-design.md`. When designing or reviewing a WinUI app.
- `ui-quality/frontend-performance-and-web-vitals.md`. When a page is slow.
- `ui-quality/frontend-performance-frameworks.md`. When tuning a meta-framework page.
- `ui-quality/generative-art.md`. When making art with code.
- `ui-quality/visual-art-and-posters.md`. When making a still visual piece.
- `ui-quality/diagrams.md`. When drawing a diagram.
- `ui-quality/ux-research-and-usability.md`. When you need evidence from users.

## When to use

- Building or changing a page, a component, a form, a dashboard, a landing page, an email template, or any screen people use.
- Reviewing a UI diff or auditing an existing screen for design, accessibility or front-end performance.
- Not for backend work with no screen. For proving the screen works, `verify-work` runs the browser pass. For the words on the page, add `plain-writing` or `marketing-copy`.

## Steps

### 1. Frame the screen

1. Write one sentence each. The subject, who uses it, the one job the screen must do, and what success looks like for that person.
2. Name its kind, since each one is judged differently.
   - Persuade. A landing or pricing page. One message, one main action, proof close to the claim.
   - Operate. A dashboard, a table, an admin tool. Density, scanning, fast repeat use, keyboard paths.
   - Read. Docs, articles, help. Line length near 60 to 75 characters, clear hierarchy, quiet chrome.
   - Experience. A game, a portfolio, a brand piece. Character and motion carry more weight.
3. List the content that must appear, with real samples where you can get them. Design around the real words, not lorem ipsum.
4. In a headless run with a thin brief, pick the most likely reading of audience and kind, and state it in the report.

### 2. Find the system

1. Look for what exists. A component library, tokens or CSS variables, a theme file, Tailwind config, a Storybook, existing screens that do something similar.
2. Reuse first. A house button, input, dialog or table beats a new one, even when a new one would look a little better.
3. Match the conventions of the codebase. File layout, styling method, naming, state management, how data is fetched.
4. Only where the project has nothing, make a small plan of your own in the next step, and keep it in tokens so the next screen can reuse it.

### 3. Plan, when there is no system or the screen is new

1. Write the plan in a few lines before code.
   - Colors. Four to six, by hex, each with a role. Background, surface, text, muted text, one accent, and a danger color if needed. Check text pairs for contrast now.
   - Type. One or two typefaces with their roles. A scale with a fixed ratio such as 1.25 or 1.333, and a body size of at least 16 pixels on the web.
   - Spacing. A base unit of 4 or 8 pixels, used everywhere.
   - Layout. One sentence. What the eye hits first, second and third.
   - Motion. At most one or two planned moments, each with a reason.
2. Check the plan against the brief. Could you swap in another product's name and logo without changing anything? Then it is a default. Change the part that makes it generic, starting with color and type.
3. Avoid the generic look.
   - Identical rounded cards with the same soft shadow everywhere.
   - Purple and blue gradients, glows and blurred blobs as decoration.
   - A small label in capitals above every heading.
   - One accent word in a different color or style in each headline.
   - Fade and slide on every section as it scrolls in.
   - Three feature columns with an icon each, as the default answer to every page.
   - Emoji used as icons.
   - Placeholder copy, vague verbs such as get started on every button, and labels that do not use the words users use.

### 4. Build

1. Build with components. One component per job, props for what varies, and no copies of near-identical markup.
2. Keep state small. Derive values in render instead of storing and syncing them. Keep state as local as it can be. Lift it only when two parts truly share it.
3. Use semantic HTML first. Use button for actions and a for navigation, label tied to every input, headings in order, landmarks such as header, nav, main and footer, lists for lists and tables for tabular data.
4. Add ARIA only when HTML cannot say it. For custom widgets like tabs, menus, comboboxes and dialogs, follow the patterns in the WAI-ARIA authoring practices, including their keyboard behavior.
5. Use the tokens for every color, space, radius and font size. No raw hex or magic pixel values in components.
6. Style for change. Name the properties you animate, never `transition: all`. Animate transform and opacity rather than layout properties. Keep motion short, about 150 to 300 milliseconds for small UI changes.
7. Forms. A visible label on every field, the right input type and autocomplete, errors shown next to the field in words that say how to fix it, the submit button disabled or guarded while sending, and the user's input kept after an error.

### 5. States and content

1. Every view that loads data has a loading state that keeps the layout stable, an empty state that says what to do next, an error state with a way to retry, and a partial state when some parts failed.
2. Success is visible. After an action, the user can tell it worked.
3. Copy is specific. Buttons say what they do, such as save changes or delete project. Error text says what happened and what to do.
4. Format with the platform. Use `Intl.NumberFormat`, `Intl.DateTimeFormat` and `Intl.PluralRules`, or the project's i18n library, never string concatenation for numbers, dates or plurals.
5. Text can grow. Translations are often 30 percent longer. Leave room, and let text wrap rather than clip.

### 6. Accessibility, to WCAG 2.2 AA

1. Contrast. At least 4.5 to 1 for body text, and 3 to 1 for large text, icons and the borders of inputs. Never use color alone to carry meaning. Add an icon, a label or a pattern.
2. Keyboard. Everything works with Tab, Shift Tab, Enter, Space, Escape and the arrow keys where the pattern expects them. The order follows the visual order. Nothing traps focus except an open dialog.
3. Focus. Always visible, with enough contrast, never removed without a replacement. When a dialog opens, focus moves into it. When it closes, focus returns to what opened it. After a route change, focus moves to the new content or its heading.
4. Names. Every input has a label, every icon button has an accessible name, every meaningful image has alt text, and decorative images have empty alt.
5. Targets. At least 24 by 24 pixels, and aim for 44 by 44 on touch.
6. Zoom and reflow. The page works at 200 percent zoom, and at 320 pixels wide with no sideways scrolling for ordinary content.
7. Announcements. Status messages, toasts and form errors that appear without a page load use a live region, polite for status and assertive only for urgent errors.
8. Motion. Respect `prefers-reduced-motion`. No content that flashes more than three times a second. Autoplaying motion longer than five seconds can be paused.

### 7. Responsive and performance

1. Design for widths of about 375, 768, 1024 and 1440 pixels, or the project's breakpoints. Mobile first, with layouts that also hold between the breakpoints.
2. Images. Set width and height or an aspect ratio so nothing shifts, serve sized and modern formats, lazy load below the fold, and load the main hero image eagerly with high priority.
3. Data. Start independent requests together, never one after another in a waterfall. Fetch on the server when the framework allows it.
4. Bundles. Import what you use, not a whole barrel file or library. Load heavy parts such as editors, charts and maps on demand.
5. Lists. Paginate or virtualize long lists, as a rule of thumb past a few hundred rows or when scrolling stutters. Give list items stable keys, never the index when items can move.
6. Rendering. Measure before adding memoization. Do not create objects or functions in render that defeat it when it is there.
7. Server rendering. Keep request data out of module-level variables, since they are shared across users. Make the first client render match the server, with dates, random values and browser-only APIs read after mount.
8. Conditional rendering. Write `count > 0 ? <List /> : null` rather than `count && <List />`, since a zero renders as text.
9. Targets. Largest contentful paint under 2.5 seconds, layout shift under 0.1, interaction to next paint under 200 milliseconds, on a mid-range phone.

### 8. Review a screen

1. First impression. Look at a screenshot for five seconds. What did you notice first, and is it the one job of the screen?
2. The trunk test. From any page, can a newcomer tell what site this is, what page they are on, what the main sections are and what they can do here?
3. Walk the main flows end to end as a user, then with the keyboard only.
4. Check consistency with the rest of the product. Same components, same spacing, same words for the same things.
5. Run the accessibility and performance steps above, plus an automated checker such as axe or Lighthouse. Automated tools catch only part of the problems, so the manual pass still counts.
6. Rate each finding by impact. Blocks a user, hurts many users, polish.
7. Report each as `file:line`, what is wrong, who it affects and the fix, one or two lines each.

## Cases to cover

- Names. Very long, very short, a single letter, with accents, in Chinese, Japanese or Korean, in Arabic or Hebrew, and with emoji including family and flag emoji that are several code points.
- Text with no break points. A long email address, a URL, a German compound word. Use `overflow-wrap: anywhere` where it must wrap.
- Counts of 0, 1, 2, 5 and 21, which hit different plural forms in different languages, and very large numbers.
- Locale formats for dates, times, currency, and decimal commas.
- Missing optional fields, a broken image, a missing avatar.
- Right-to-left layout. Use logical properties such as `margin-inline-start` rather than left and right.
- Flex and grid overflow. A child that will not shrink needs `min-width: 0`. An icon that gets squashed needs `flex-shrink: 0`.
- Initials taken with `charAt(0)`, which splits emoji and some scripts. Use a grapheme-aware method such as `Intl.Segmenter`.
- Slow network, offline, a request that fails halfway, a double click on submit.
- Dark mode and high contrast mode, if the product supports them.
- Touch only, keyboard only, a screen reader, 200 percent zoom.

## Red flags

- It looks fine on my screen. Check 375 and 1440 widths and with real content.
- I will add a new button style for this page. Use the house component.
- A div with an onClick. Use a button, which brings focus and keyboard for free.
- `outline: none` with nothing in its place. Keep a visible focus style.
- Placeholder as the only label. Add a real label.
- A modern look, gradient and glass. Tie the look to the brief instead of the trend.
- An animation on every section. Keep one or two with a reason.
- Error handling later. Build the empty, loading and error states with the happy path.
- The checker says no issues. Do the keyboard and screen pass by hand too.
- It compiled, so it is done. Open it in a browser and look.

## Check

1. The subject, audience, job and kind are written down, and the screen serves that job first.
2. It uses the project's system and tokens, or a short written plan where none existed.
3. Loading, empty, error, partial and long content were each seen in the browser.
4. Screenshots were taken and looked at, at narrow and wide widths, with no sideways scrolling.
5. Keyboard only works end to end with visible focus. Contrast, labels, names and reduced motion pass.
6. The console is clean, and nothing shifts while loading.
7. The report lists what was built or found, as `file:line` with the fix, and what was not checked.
