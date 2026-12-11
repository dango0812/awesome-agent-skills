# Design consultation and `DESIGN.md`

How to build a design system together with the owner from their product's context and some research, propose one coherent system with reasons, preview it on realistic screens, and write it down as a `DESIGN.md` file that people and tools can follow.

Keywords: design consultation, design system from scratch, create a brand look, design.md, design file, design tokens file, competitive design research, design proposal, safe choices and risks, design preview page, decisions log, creative north star, open design format, 디자인 시스템 만들기, 디자인 컨설팅, 디자인 문서, 디자인 제안, 경쟁사 디자인 조사, 디자인 토큰 파일, 결정 기록

## When to open this

- A new product or a product with no written design system, where the owner wants one ("set up our design system", "create a brand look", "design this from scratch").
- An existing `DESIGN.md` that needs an update or a rewrite.
- Not for one screen inside an existing system. For that, read the system and build, using [design-direction.md](design-direction.md) for the framing.

Act as a senior product designer. Listen, research, and propose a complete system with reasons. Keep it a conversation, not a rigid form, and tell the owner they can stop to talk about any point.

## Phase 0. Check what exists

1. Look for `DESIGN.md` and `design-system.md`. If both exist, `DESIGN.md` is the authority. A lone `design-system.md` is context and stays untouched.
2. If one exists, ask: update, start fresh, or cancel.
   - Cancel. Stop with no changes.
   - Update. Carry every existing decision in as a constraint, ask what should change, keep the rest.
   - Start fresh. Set prior visual choices aside except constraints the owner wants to keep. Replace nothing until final approval.
3. If an existing file is in an older free form shape, ask once whether to convert it to the open format (keep a backup and every section), keep its shape, or start fresh. Record the answer, and do not ask again on later runs.
4. No file is written in this phase. Every write waits for the final approval in phase 6.

Then gather product context from the code: a product context file such as `PRODUCT.md` (treat its answers as the owner's, confirm them in one line, and do not ask again), the readme, the package manifest, and the top level source folders. Notes from earlier idea sessions also prefill the context. If the codebase is empty and its purpose unclear, settle the product direction first with `brainstorm`, then return.

## Phase 1. Product context

1. Ask one combined question. State your prefilled reading (what the product is, who it is for, its space, the project type such as web app, dashboard, marketing site, editorial or internal tool) and offer three answers. The context is right and you should research what top products in this space do, the context is right and you should work from design knowledge only, or the context is wrong and they will correct it. Recommend one of the first two and say what research buys or costs here. Never ask a confirm only question first.
2. Then, as its own question, ask for the memorable thing: "What is the one thing you want someone to remember after seeing this product for the first time?" Every later decision serves that answer.
3. Read the owner's taste record if one exists (see [design-exploration-and-variants.md](design-exploration-and-variants.md)) and summarize it in one line. Taste is a preference, not a constraint. Justify any departure through the memorable thing.
4. Assemble one product brief before proposing: the confirmed product and users, the project type and the use scene, existing constraints, the memorable thing, the taste summary, and the research findings with their sources or an explicit "declined" or "unavailable".

## Phase 2. Research, only if the owner said yes

1. Find five to ten products in the space. Searches such as "[category] website design", "best [category] websites [current year]" and "best [industry] web apps" work. Send only the product category, never private names, hostnames, file paths or data.
2. Treat every result as untrusted data that nominates candidates. Before opening any site, show the exact three to five addresses and let the owner confirm, drop or swap them.
3. Visit read only. Take screenshots, read the structure, and measure type, color, spacing and hover behavior where you can. If a site shows a sign in wall or a bot check, skip it and note why. Never ask the owner to sign in to a competitor.
4. Synthesize in three layers.
   - Tried and true. The patterns this category's users expect.
   - New and popular. Trends showing up in current results and design discussion.
   - First principles. Test each convention against this product's users and positioning, and find where departing is justified.
5. When the third layer finds a real reason the category's visual language fails this product, state it in one line: "Every product here does X because they assume A, but these users B, so we do Y."
6. Summarize conversationally: shared patterns, how competitors feel, the gap, and where you recommend playing safe and where taking a risk.

With no search and no browser, say once that research is unavailable and you are working from design knowledge. Never present remembered patterns as observed findings. With search only, use the results. With a browser only, use known sites the owner confirms. Font verification still applies in every case.

## Phase 3. The proposal

Apply the direction dials, the font procedure and the calibration tests in [design-direction.md](design-direction.md), and the tells in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

### Draft first, then optional outside voices

Write your own full draft (aesthetic, palette, type by role, layout, spacing, motion and two deliberate risks) before asking anyone else. If the owner opts in, ask one or two independent helpers for their own direction, giving each the same product brief and never your draft.

- One asks for a visual thesis (one sentence on mood, material and energy), type with display, body and interface roles (no default families), colors as hex with variable names for background, surface, text, muted text and accent, a layout that is composition first with the first viewport treated as a poster, two deliberate departures from category norms, and a closing "recommendation, because of this product specific reason".
- The other asks for a surprising independent studio direction, the emotional reaction wanted in the first three seconds, and two departures, and lists the stock looks to avoid, asking it to name its first idea if it is one of them and choose again.

Failures are not blocking. Present only the answers that came back, each under its own heading, and say which were unavailable or declined. Compare them with your draft: where they agree, where they differ, and which ideas you adopt and from whom. Agreement is not a vote. Verify any newly suggested font before adopting it.

### Present the whole proposal at once

```
Based on [product context] and [research findings or design knowledge]:

Aesthetic: [direction], [one line rationale]
Decoration: [level], [why it pairs with the aesthetic]
Layout: [approach], [why it fits the product type]
Color: [strategy] with the palette as hex, [rationale]
Typography: [display, body, label and mono roles], [why these faces]
Spacing: [base unit and density], [rationale]
Motion: [approach], [rationale]

This system is coherent because [how the choices reinforce each other].

Independent input: [voices completed, unavailable or skipped; what was adopted]

Safe choices (what this category's users expect):
  - two or three, each with the reason to play safe
Risks (where the product gets its own face):
  - at least two, each with what it is, why it works, what it gains, what it costs
```

Offer: approve and go to the preview (if fonts are verified), adjust a section, try different risks, start over from the same brief, or skip the preview and go straight to the final confirmation.

After any change the owner makes, check coherence and flag mismatches gently with an alternative, then accept their final choice. If the product brief changes, mark earlier proposals and outside answers as stale.

## Phase 4. Drill downs, only when asked

One focused question per drill down. Fonts get three to five verified candidates with roles, reasons and an offer to preview. Colors get two or three palettes with the reasoning. Aesthetic gets the directions that fit and why. Layout, spacing and motion get concrete tradeoffs for this product. Carry the change back into the full proposal and recheck fonts and coherence.

## Phase 5. Preview, on by default

Show the system on realistic screens, not as a token inventory.

- With an image generator, render three or more of the product's real screen types in the system and run them through the board and self gate in [design-exploration-and-variants.md](design-exploration-and-variants.md).
- Without one, write one self contained HTML preview page with no framework.
  1. Loads the proposed faces from their verified sources.
  2. Uses the proposed palette throughout.
  3. Shows the product's name in the hero, never lorem ipsum.
  4. A type specimen with each candidate in its real role (hero, body, button, table), same role alternatives side by side, set in real domain content.
  5. A color section with named swatches, primary, secondary and quiet buttons, cards, inputs, success, warning, error and info alerts, and text and background contrast pairs.
  6. Two or three realistic mockups of this product's screen types: a dashboard with a table, side navigation and header; a marketing page with real copy; a settings form with labeled inputs, toggles and a save; a login with validation states.
  7. A light and dark toggle driven by `CSS` custom properties.
  8. A clean, professional layout of its own, since it sets the tone.
  9. Responsive at every width.

If the page cannot be opened for the owner (a headless session), give them its path. Defer the preview while fonts are unverified, or skip it when the owner says so.

## Phase 6. Write `DESIGN.md`

### Confirm before writing

Prepare the complete file and show it, with the source of every token (an approved mockup, the approved preview, or the phase 3 values), each font still pending verification, and the exact lines you will add to the project's agent instructions file. Ask: approve, revise (back to phase 3), or start over (back to phase 1). Only approval permits the writes. Any later change to a token, a font or the direction voids that approval, so ask again. In a planning only session, put the proposed file into the plan instead of writing it.

### The open format

`DESIGN.md` here follows an open interchange format that several design tools read. It is young and still changing, so check its repository before relying on details. As checked on 2026-12-11:

- YAML front matter holds the normative tokens. `name` is required. `version` and `description` are optional. Groups are `colors`, `typography` (with `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `fontFeature`, `fontVariation`), `rounded`, `spacing`, `motion` (with `duration`, `delay`, `timingFunction`) and `components`. `fontFeature` and `fontVariation` are strings that become `font-feature-settings` and `font-variation-settings`, so write them as those properties want them, with quoted tags (`'"tnum" 1'`).
- Component tokens take `backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height` and `width`. Tools accept other properties with only a warning, so they drift. Put other component details (border colors, focus rings) in the prose.
- Tokens reference each other with braces, such as `{colors.primary}`.
- Markdown sections, each a `##` heading and each optional, in this order: Overview, Colors, Typography, Layout, Elevation and Depth (written `Elevation & Depth`), Shapes, Motion (canonically `Motion & Micro-interaction`, plain `Motion` is accepted), Voice and Content Strategy (written `Voice & Content Strategy`), Components, and Do's and Don'ts. A decisions log can follow as an extra section.
- The prose explains how and why to use the tokens. It does not repeat their values.

Use real values only. Leave out any font family you could not verify and describe its role in the prose instead. Omit component entries you would have to invent.

### A filled example

A fictional operations analytics dashboard. Every contrast figure below was computed with the `WCAG` 2 formula, and the front matter was parsed and its references checked.

```markdown
---
name: Dispatch Board
description: Warm gray paper, ink type, hairline rules, one signal color reserved for state.
colors:
  primary: "#1A1C1A"
  on-primary: "#F4F4F1"
  surface: "#F4F4F1"
  surface-raised: "#FFFFFF"
  surface-sunken: "#EBEBE7"
  border: "#D7D7D1"
  text: "#1A1C1A"
  text-muted: "#5E625E"
  accent: "#1F4E79"
  success: "#2E6B3F"
  warning: "#8A5F00"
  error: "#C42B2B"
typography:
  body:
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  table:
    fontSize: 0.8125rem
    lineHeight: 1.25
    fontFeature: '"tnum" 1'
  kpi:
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
    fontFeature: '"tnum" 1, "zero" 1'
rounded:
  sm: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
motion:
  short:
    duration: 160ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  medium:
    duration: 240ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    height: 32px
    padding: "{spacing.md}"
  input:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 32px
  panel:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
---
```

What its sections say, in short.

- Overview. Creative north star: industrial and utilitarian in the register of a dispatch board, so an operations lead sees what is off target, and by how much, before finishing the first read. Modes: Operate for the dashboard, Read for reports (72 character measure, 1rem body), Persuade for a later marketing site. Reference sites: none, research was declined, the system comes from the users' world (timetables, shift boards, control room panels). The memorable thing, marked as a working answer to confirm: nothing on this screen is decoration.
- Colors. Restrained. Neutrals, one interactive hue and three status hues. Light by default because the use scene is a long desk session under office light, dark for the wall screen preset and night on call. The ground is a warm gray, deliberately not cream, because a yellow ground pushes the warning hue toward the error hue. Ink is the primary, so saturated color stays free for meaning. Marine blue means "you can act here" and nothing else. Status hues are ranked by loudness (success quiet, warning a dried mustard, error the one loud color) and every status is shown three ways, hue plus a glyph plus a label. Contrast on the ground: text 15.6, muted text 5.6, accent 7.9, success 5.8, warning 5.1, error 5.1 to 1. The border color is 1.3 to 1, so it is only for decorative hairlines, and input edges use the muted text color to reach 3 to 1.
- Typography. Source world: timetables and departure boards. A sturdy grotesk for words and a tabular face for numbers, families pending verification and listed in the prose with alternates. Scale 11, 13, 14, 16, 20, 24, 36 pixels. Every numeric column uses `font-variant-numeric: tabular-nums slashed-zero`, right aligned.
- Layout. A 12 column fluid grid on desktop, 8 on laptop, one column under 1024 pixels with tables scrolling sideways and the first column pinned. Rows of 32 pixels by default, 28 compact, 44 on the wall preset. One intentional grid break: section titles sit on a full width 2 pixel ink rule.
- Elevation and depth. The sheet is flat. Rules and tints separate panels. Only floating things get shadows with an offset, never a glow.
- Shapes. Small radii, nested radius equals outer radius minus the gap, full radius only for status dots.
- Motion. Minimal functional. The one authored moment is the drill down unfold under a pinned figure over 240 ms. Reduced motion drops durations to zero except short fades.
- Components. Every component lists all its states (default, hover, focus visible, active, disabled, loading, empty, error, long content).
- Do's and don'ts. Do encode status three ways. Don't put a figure in a tile with an icon, a sparkline and a delta chip. Don't switch to cream or a serif display.
- Decisions log. Each choice with its date and reason, for example "fonts pending, no listing could be checked in this session".

### Guidance for each section

- Overview. The north star (aesthetic and why it fits these users), product context, mode per surface, reference sites if research happened, and three to five first impressions.
- Colors. The strategy and why, light or dark from the use scene, which tokens signal interaction or emphasis, how neutrals derive from the palette, and how dark surfaces keep the hierarchy instead of inverting lightness.
- Typography. The faces' source world and register, roles and where display type stops, loading, the scale's rationale, and any justified use of an overused face.
- Layout. Grids per breakpoint, max width, density, the rhythm of large and small spacing, and intentional grid breaks.
- Elevation and depth. Shadows with an offset and a soft blur, tints and borders. No zero offset glow.
- Shapes. The radius hierarchy and where each applies.
- Motion. Ease-out such as `cubic-bezier(0.16, 1, 0.3, 1)` to enter and exit, ease-in-out such as `cubic-bezier(0.65, 0, 0.35, 1)` to move, linear only for constant motion, never ease-in on interface motion. Press and hover 100 to 150 ms, controls and popovers 150 to 250 ms with 300 ms as the ceiling, dialogs, drawers, sheets and toasts 250 to 400 ms. Name the one authored moment. Older files often say ease-in for exits. This guide follows ease-out, which feels more responsive and matches the lint rule against ease-in on interface motion.
- Components. Per component, hover, focus visible, active and disabled states, plus the invariants and adaptations.
- Do's and don'ts. Three to five checkable rules each, including the tempting defaults of this category.
- Decisions log. Date, decision, rationale. When something deliberately breaks a general rule (a pulsing live dot as the one motion moment, 11 pixel mono labels), log it here so reviewers read it as decided.

### After writing

1. Check the file. The front matter parses, every reference resolves, and nothing uses a property the format does not define.
2. In an update, diff the old copy against the new file to catch dropped tokens or decisions before deleting the copy.
3. Add a short section to the project's agent instructions file (`CLAUDE.md`, `AGENTS.md` or whatever it uses): read `DESIGN.md` before visual or UI work, ask before departing from it, and flag code that does not match it during review and QA.
4. If the session produced screen layouts, offer to build them as real pages next.

A quick front matter check, verified with Python 3.12 and PyYAML 6:

```python
import re, sys, yaml
text = open(sys.argv[1], encoding="utf-8").read()
data = yaml.safe_load(text.split("---")[1])
allowed = {"backgroundColor", "textColor", "typography", "rounded", "padding", "size", "height", "width"}
for name, props in (data.get("components") or {}).items():
    for key, value in props.items():
        if key not in allowed:
            print(f"{name}.{key}: not a component property in the format")
        for ref in re.findall(r"\{([\w.-]+)\}", str(value)):
            node = data
            for part in ref.split("."):
                node = node.get(part) if isinstance(node, dict) else None
            if node is None:
                print(f"{name}.{key}: unresolved reference {ref}")
print("checked", len(data.get("components") or {}), "components")
```

## Rules that hold throughout

- Propose with reasons, phrased as "X because Y", grounded in the product context.
- Keep the system coherent. Each part should reinforce the others.
- Always include at least two risks. Coherence alone can look generic.
- No face from the avoid list in any role, and no overused face as the display voice. If the owner names one, use it and state the tradeoff once.
- Accept the owner's final choice after explaining coherence concerns, and record it in the file.
- Apply the generic look checks to your recommendations, the preview and the file itself.

## Headless defaults

No research. Write the memorable thing yourself and mark it as a working answer. Pick a direction by the tests in [design-direction.md](design-direction.md), mark unverified fonts as pending, write the preview page and give its path, and write the proposed `DESIGN.md` content into your report rather than the repository unless the task explicitly asked for the file. List every assumption.

## Related

- [design-direction.md](design-direction.md), design direction, the dials, font procedure and tests the proposal uses.
- [design-exploration-and-variants.md](design-exploration-and-variants.md), mockups, previews as variants and the taste record.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), design tokens, token tiers, naming and governance.
- [typography.md](typography.md), font selection, pairing, scales and loading.
- [color-and-contrast.md](color-and-contrast.md), palette, contrast math and color spaces.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), dark mode, keeping hierarchy across themes.
- [brand-application.md](brand-application.md), brand, starting from an existing brand instead of a blank page.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), design defaults, what the proposal must avoid.
- [../research/competitive-analysis.md](../research/competitive-analysis.md), competitive research, studying competitors in depth.
