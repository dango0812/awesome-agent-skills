# Design direction

How to frame a screen and choose its look on purpose, so the color, type, layout and motion fit this product and its people instead of landing on a default.

Keywords: design direction, aesthetic direction, visual direction, art direction, taste, creative north star, surface mode, persuade operate read experience, memorable thing, font selection, color strategy, design plan, safe choices and risks, anti-convergence, 디자인 방향, 디자인 콘셉트, 미적 방향, 아트 디렉션, 톤앤매너, 폰트 선택, 색상 전략, 디자인 기획, 취향

## When to open this

- A new screen, page, site or product look, with no design system yet or with room left in it.
- A redesign where the owner says it looks generic, bland or like every other product.
- Before generating variants ([design-exploration-and-variants.md](design-exploration-and-variants.md)) or writing a `DESIGN.md` ([design-consultation-and-design-md.md](design-consultation-and-design-md.md)).
- Skip most of it when the project already has a design system and the task is a screen inside it. Then frame the screen (step 1), read the system (step 2) and build.

## 1. Frame the screen

Write one sentence for each before any styling.

1. The subject. What the product or page is about, in concrete words.
2. The audience. Who uses it, how expert they are, and where they are when they use it.
3. The one job. What the screen must get done for that person.
4. Success. What that person can do or knows after the screen did its job.

If the brief does not name the subject, name it yourself as a proposal (one concrete subject, its audience, its job) and confirm it with the owner. In a headless run, take the most likely reading and state it in the report.

### Ground the look in the subject's world

Distinct choices come from the subject's industry, its materials, its objects and its vernacular, not from the category of software. A toy for girls aged 8 to 11 and a dashboard for financial analysts should look nothing alike. Ask what this audience reads and handles in its own world (a publication, a notation, a uniform, a printed form, a tool) and take color, type and texture cues from there. Build with the brief's real content from the start. Lorem ipsum hides every problem the real words would show.

### Name the surface mode

Each surface is judged by a different standard. Give every surface one mode.

| Mode | Examples | Judged by |
|---|---|---|
| Persuade | Landing page, pricing, campaign | One message, one main action, proof close to the claim |
| Operate | Dashboard, table, admin tool, settings | Density, scanning, fast repeat use, keyboard paths |
| Read | Docs, articles, help, reports | Line length, clear hierarchy, quiet chrome |
| Experience | Game, portfolio, brand piece, immersive story | Character and motion carry more weight |

A product often has several. An analytics product might be Operate for the app, Read for its reports and Persuade for a small marketing site. Same tokens, different density and scale per mode.

### Ask for the memorable thing

Ask the owner one question on its own: "What is the one thing you want someone to remember after seeing this for the first time?" The answer is a feeling, a visual, a claim or a posture, in one sentence. Every later decision must serve it, and it is the tiebreaker when two good options compete. With nobody to ask, write a working answer yourself, label it as yours, and ask the team to confirm it.

## 2. Read what already exists

1. Look for a design file (`DESIGN.md` or `design-system.md`), a product context file (`PRODUCT.md`), tokens, theme files, a component library and similar screens. If both a `DESIGN.md` and a `design-system.md` exist, `DESIGN.md` wins.
2. An existing system constrains color, type, spacing and components. Follow it by default. Departing from it needs the owner's yes.
3. Notes about the owner's taste from earlier sessions (fonts, colors, layouts and looks they approved or rejected) are preferences, not rules. Lean toward them. When today's request contradicts a strong earlier signal, say so once ("you have preferred minimal so far, this asks for playful, should I treat it as a one-off?") and follow today's request. Learning taste from corrections is in [../retro/design-taste.md](../retro/design-taste.md).
4. An empty codebase with an unclear purpose needs product direction before design direction. Settle what the product is first, with `brainstorm`.

## 3. Choose the direction

Pick each dial on purpose and be able to say "X because Y" for it.

### Aesthetic directions

| Direction | What it looks like |
|---|---|
| Brutally minimal | Type and whitespace only, no decoration, modernist |
| Maximalist | Dense, layered, pattern heavy |
| Retro futuristic | Vintage technology nostalgia, phosphor palette, bitmap type, warm monospace for data. No glow halos, no grid paper backgrounds |
| Luxury, refined | Serifs, high contrast, generous whitespace, metallic accents |
| Playful, toy like | Rounded forms, springy motion without overshoot, bold primaries |
| Editorial, magazine | Strong typographic hierarchy, asymmetric grids, pull quotes |
| Brutalist, raw | Exposed structure, one utilitarian grotesk, visible grid, no polish. A system font stack only when the owner asks for it |
| Art deco | Geometric precision, metallic accents, symmetry, decorative borders |
| Organic, natural | Earth tones, rounded forms, hand drawn texture, grain |
| Industrial, utilitarian | Function first, data dense, monospace accents, muted palette |

### The other dials

- Decoration. Minimal (type does all the work), intentional (subtle texture, grain or a background treatment), or expressive (full creative direction, layered depth, pattern).
- Layout. Grid disciplined (strict columns, predictable alignment), creative editorial (asymmetry, overlap, grid breaks), or hybrid (a grid for the app, editorial freedom for marketing).
- Color strategy. Restrained (one accent plus neutrals, color is rare and meaningful), committed (one hue owns the page and the neutrals derive from it), full palette (primary, secondary and semantic colors build hierarchy), or drenched (color is the main tool and surfaces carry it). Details in [color-and-contrast.md](color-and-contrast.md).
- Motion. Minimal functional (only transitions that help people understand a change), intentional (a few entrances and meaningful state transitions), or expressive (choreography, scroll driven, playful). Details in [motion-principles.md](motion-principles.md).
- Light or dark. This is not a style dial. It comes from the use scene, meaning who uses it, where, and under what light. An eight hour desk session under office light suggests light. A wall screen in a dim operations room or a phone at night suggests dark. "Dark because it is a developer tool" and "light because it is health" are defaults, not reasons. Keep the choice fixed until the use scene changes.

### Coherence

The dials must reinforce each other. Some pairs fight.

| Mismatch | Offer instead |
|---|---|
| Brutalist or minimal with expressive motion | Quieter motion, or keep it as a stated exception |
| Drenched color with minimal decoration | Some supporting decoration so color has structure |
| Editorial layout for dense data | A hybrid, grid for the data and editorial for the story parts |

Flag a mismatch gently and offer the alternative. Never block. If the owner keeps their choice, honor it and record it.

## 4. Choose typefaces with a procedure

A list of good fonts is how every product ended up looking the same, so choose by procedure.

1. Name the audience's world and the surface mode, and match their tone.
2. Shortlist three faces for each role you need. Display, body, label, and mono for data or code. One face may serve several roles.
3. Apply the role exclusions below.
4. Verify each proposed family on its official listing (for example Google Fonts or Fontshare) for the exact family name, the weights you need, the license and the loading address. For a local face, inspect its files and license. Drop any face you cannot verify. Never invent a font name or a loading address.
5. Write down the verified loading source and the loading strategy (self hosted `WOFF2` or a font service, `font-display`, which face to preload, subsets).

If you cannot verify fonts in this session (offline, no search), skipping research does not waive the check. Check local files and licenses if you can. Otherwise describe each role by its qualities (a sturdy grotesk with tabular figures, a high contrast serif for display) and its weights, mark the selection as pending verification, leave the family names out of the tokens, and keep working on color and layout. Defer any preview that depends on the faces until they are verified, unless the owner says to skip it.

### Role exclusions

These are calibration lists from one design practice, not a standard. Use them as a check on reflex choices.

- Overused as a display voice (never the display face on any surface): Inter, Roboto, Arial, Helvetica, Open Sans, Lato, Montserrat, Poppins, Space Grotesk, Space Mono, Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, IBM Plex Sans, IBM Plex Serif, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans, Geist.
- Fine as body or interface text on an Operate or Read surface when the plan says so and why: DM Sans, Instrument Sans, IBM Plex Sans.
- Mono for data and code: JetBrains Mono, IBM Plex Mono, Fira Code.
- Avoid in every role: Papyrus, Comic Sans, Lobster, Impact, Jokerman, Bleeding Cowboys, Permanent Marker, Bradley Hand, Brush Script, Hobo, Trajan, Raleway, Clash Display, Courier New.
- Less common free faces worth a look (verify in session): Satoshi, General Sans, Clash Grotesk and Cabinet Grotesk on Fontshare. Instrument Serif, Source Sans 3, JetBrains Mono and Fira Code on Google Fonts. The list is short on purpose.
- `system-ui` or `-apple-system` as the primary display or body face reads as giving up on type. Pick a real face, unless the owner asks for the system stack by name.

If the owner asks for a listed face by name, use it and state the tradeoff once. Pairing, scales and font loading are in [typography.md](typography.md).

## 5. Write the plan, then test it against the brief

Work in two passes. First a short plan, then the code.

### The plan

Keep it to a few lines, a compact token system with reasons.

- Color. The core palette as four to six named hex values, each with a role (background, surface, text, muted text, one accent, a danger color if needed). Check text pairs for contrast now, not after building.
- Type. The faces and their roles, and a scale with a fixed ratio (for example 1.25 or 1.333), body at 16 pixels or more on the web.
- Layout. One sentence on what the eye hits first, second and third, plus a rough wireframe in plain text characters to compare options. Say how content aligns (left, centered or justified) and why.
- Spacing. A base unit of 4 or 8 pixels and the density (compact, comfortable, spacious).
- Motion. The approach, and at most one or two planned moments, each with a reason.
- Principles. Two to four lines on what makes this page itself and not another page.

### The tests

Run each before writing code.

1. The similar prompt test. Imagine a similar brief for a different product and sketch what you would produce. If you land in the same place, that part of the plan is a default.
2. The swap test. Could you put another product's name and logo on it without changing anything else? Then it is generic.
3. The category test. Could someone guess the look from the product category alone? Then it fails.
4. The calibration test. Generated design clusters around a few looks whatever the subject: a cream ground with a high contrast serif and a terracotta accent, near black with one acid green or vermilion accent and glowing edges, broadsheet hairlines with an italic display serif and tiny tracked mono labels, the card kit of identical rounded cards and soft grey shadows, and template chrome such as an eyebrow label over every heading. The full catalog is in [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

Each of these looks is right for some briefs. When the brief pins a visual direction, follow its words exactly, even when it asks for one of these looks. When it leaves an axis free, do not spend that freedom on a default, and do not simply flip to the obvious opposite either. Choose from these users and this subject. A book product can take its colors from cloth bindings and jackets instead of defaulting to cream and serif.

Revise every part that failed a test, and say in a line what you changed and why. Write code only after the plan passed.

### Safe choices and risks

Coherence alone can still look generic. Present the plan in two lists.

- Safe choices. Two or three decisions that match what this category's users expect, each with the reason to play safe (people expect the logo top left, a search field where search usually is, a familiar table pattern).
- Risks. At least two deliberate departures from category habit, in type, accent, spacing, layout or motion. For each, say what it is, why it works for these users, what it gains and what it costs.

When research shows a convention that fails this product's users, name the insight in one line: "Every product in this category does X because they assume A, but these users B, so we do Y." That is usually the best risk on the list.

## 6. Principles while building

- The hero. The first thing people see should be the most characteristic thing in the subject's world, in the most fitting form: a headline, an image, a live demo, an interactive moment. A big number with a small label, supporting stats and a gradient accent is the default hero, so use it only if it truly is best.
- Type carries the personality. One family or two. If two, make them clearly different. Set a deliberate scale with intended weights, widths and spacing. When type is the headline or a visual element, treat the type itself as part of the design, not a neutral carrier.
- Line length. Keep running text under about 80 characters a line, near 60 to 75 for reading. Serif body text can run a little longer and wants a little more line height than a sans.
- Structure is information. Borders, outlines, numbering, dividers and labels should encode something about the content, not decorate it. Numbered markers (01, 02, 03) belong only on content that truly is a sequence, a process or a timeline.
- Motion is rare. Motion nobody triggered should only draw attention, and one orchestrated moment (one page load sequence or one reveal) lands better than effects on every section. A fade and slide on each section and a hover lift on every card read as generated. Motion that answers a person's action (opening, expanding, confirming) is welcome when it shows what changed.
- Words are design content. They exist to make the screen easier to understand and use. Name things the way users think of them, write active verbs that say what happens, keep one name for an action through the whole flow (a Publish button produces a Published message), and treat errors and empty screens as directions, not moods. The full rules are in [ux-copy.md](ux-copy.md).
- Watch selector specificity. It is easy to write classes that cancel each other out, for example a type selector such as `.section` and a role selector such as `.cta` fighting over padding and margin between sections. Check computed values when spacing looks wrong.

## 7. Restraint and self-critique

1. Spend your boldness in one place. One element is the memorable thing. Keep everything around it quiet and disciplined, and cut decoration that does not serve the brief.
2. Build to a quality floor without announcing it. Responsive down to phone width, visible keyboard focus, reduced motion respected, readable contrast, a harmonious palette.
3. Critique as you build. Take screenshots and look at them, at narrow and wide widths, if your environment allows it. See [browser-qa-of-ui.md](browser-qa-of-ui.md).
4. Before you finish, remove one accessory. Find the one decoration or effect that adds least and delete it.
5. Vary across projects. Human designers remember what they did last time and try something new. If you have somewhere to keep notes, write down the direction, faces and palette you used, and do not repeat them on the next unrelated project without a reason. Unjustified sameness across projects is a default too.

## A worked example

A tide and passage planner for people sailing small boats, used on a phone in the cockpit and on a laptop the night before.

- Subject, audience, job. Tides and currents for a planned passage. Recreational sailors with some chart reading skill. Pick a safe departure window and see where the current turns against them.
- Modes. Operate for the planner. Read for the passage notes.
- Memorable thing. "It reads like my paper chart, but it knows the time."
- Use scene. Bright daylight on a phone in the cockpit, so light by default with strong contrast. A dark mode for night passages, with dim surfaces.
- Source world. Nautical charts. Water white, buff land, pale blue shoals, and magenta, which real charts use for important overprinted information.
- Palette. Paper `#F4F7F8`, ink `#13212B` (15.2 to 1 on paper), muted text `#4D5E68` (6.3 to 1), chart magenta `#A3166F` for the one action color and the planned track (6.7 to 1, and paper text on magenta is also 6.7 to 1), shoal `#CFE3EC` and land `#E9E1C8` as data fills only, danger `#B3261E` (6.1 to 1) for a closing window.
- Type. A condensed grotesk with tabular figures for times and heights, one text face for notes. Both pending verification.
- Layout. The tide curve runs full width as the hero, with the departure window marked on it. Times and heights sit in one tabular column on the left, left aligned.

```
+------------------------------------------+
| Passage: Harbor to Point   Sat 14 June   |
|                                          |
|  tide curve, full width, window marked   |
|  ~~~~~~/^^^^^^\~~~~~~~/^^^^^\~~~~~~      |
|        [ depart 06:40 - 08:10 ]          |
|                                          |
| 05:12  low   0.4 m    | current turns    |
| 11:31  high  3.9 m    | against you 09:55|
+------------------------------------------+
```

- Safe choices. A familiar bottom tab bar on phones, a standard time picker, a plain table for the tide list.
- Risks. Chart magenta as the only accent, which no weather app uses and every sailor recognizes. The tide curve as the hero instead of a summary card, which costs vertical space on small phones but answers the job at a glance.
- Test results. The similar prompt test for a generic weather app gave blue gradients and rounded cards, so the plan avoids both. The contrast pairs above were computed with the `WCAG` 2 formula.

## Headless defaults

With nobody to ask, keep going and record every choice.

- Mode from the page type (landing is Persuade, dashboard is Operate, docs are Read).
- The memorable thing written by you and marked as a working answer.
- Restrained color, intentional decoration, a grid disciplined layout and minimal functional motion when the brief says nothing, since they fail least. Then apply the tests above so the restraint is still specific to this subject.
- Fonts pending verification when you cannot check them.

## Common mistakes

- Starting with components and colors before the subject, audience and job are written down.
- Treating a trend (gradient, glass, glow) as a direction. Tie the look to the brief instead.
- Choosing dark or light by category habit instead of the use scene.
- A long list of safe choices and no risks, which produces a coherent but forgettable page.
- Overriding an existing design system because a new look would be a little nicer.
- Inventing font names or loading addresses instead of verifying them.

## Related

- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), generic defaults, the looks to test the plan against and what to replace them with.
- [design-exploration-and-variants.md](design-exploration-and-variants.md), design variants, turning one direction into several and letting the owner pick.
- [design-consultation-and-design-md.md](design-consultation-and-design-md.md), design system, writing the chosen direction down as `DESIGN.md`.
- [brand-application.md](brand-application.md), brand, when an existing brand already fixes part of the direction.
- [typography.md](typography.md), font selection, pairing, scales and loading.
- [color-and-contrast.md](color-and-contrast.md), color strategy, palettes and contrast math.
- [motion-principles.md](motion-principles.md), motion approach, timing and the one authored moment.
- [ux-copy.md](ux-copy.md), words in the design, microcopy rules.
- [../brainstorm/design-exploration.md](../brainstorm/design-exploration.md), wireframe, the rough sketch step during idea work.
- [../retro/design-taste.md](../retro/design-taste.md), taste, learning the owner's preferences from their corrections.
