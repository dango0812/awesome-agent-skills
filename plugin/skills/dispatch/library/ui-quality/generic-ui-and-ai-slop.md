# Generic UI and AI slop

The catalog of default looks and unfinished work that make a screen read as templated or machine made, with how to spot each one, what to put in its place, and how to judge and fix a page that has many.

Keywords: ai slop, generic ui, template look, design defaults, ai generated design, cookie cutter, saas card kit, purple gradient, three column feature grid, eyebrow label, kicker, unfinished work, placeholder copy, dead link, design tells, waiver, 슬롭, 뻔한 디자인, 템플릿 같은 디자인, 양산형 디자인, ai 티, 기본값 디자인, 미완성 화면

## When to open this

- Reviewing a page or a diff that "looks generated", "looks like every SaaS site", or looks fine but forgettable.
- Before building, to test a design plan against the defaults (see [design-direction.md](design-direction.md)).
- Writing a brief for an image or code generator, to tell it what not to reach for.
- The measurable rules with thresholds and a scanning script are in [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md). This file is the judgment side.

## Two kinds of findings

Keep these apart. Mixing them is the most common review mistake.

1. Unfinished work. A defect whatever the brief says. It blocks.
2. Template defaults. A look nobody chose. It is wrong only when nobody chose it. The brief may ask for exactly that look, and then it is right.

### Unfinished work, always blocking

| Pattern | Examples | Why it ships |
|---|---|---|
| Inert handler | `onClick={() => {}}`, `onClick={undefined}`, a handler that only logs or shows an alert, `@click=""`, a `TODO` inside the handler | Scaffolding that looks finished in every screenshot |
| Dead link | `href="#"`, `href=""`, `javascript:` with no handler | The same for links. If it performs an action, make it a button |
| Placeholder copy | lorem ipsum, TODO, TBD, "[Insert ...]", "your text here", `$XX`, "Coming soon" | Copy is written last or never. Empty and error states are where it survives |
| Focus removed | `outline: none` or `outline-none` with no `:focus-visible` ring or shadow in its place | The commonest way to fail `WCAG` 2.4.7 Focus Visible (failure technique F78) |
| Button with no action | A `<button>` with no handler, no submit or reset type and no enclosing form | Often wired elsewhere (a ref, a parent handler), so treat it as high rather than blocking and confirm |
| Fake send | A form that shows success with no request behind it | Validate, send nowhere, and say plainly that it is not connected yet |
| Invented proof | Made up metrics, testimonials, customer logos, case study counts | Use the owner's real number, leave a marked slot, or nothing |

When one is intentional, mark it in a comment next to the code with a reason a reviewer can check, such as "legal copy pending, ticket LEG-12". A suppression without a checkable reason is a defect deferred.

## How severe is each tell

Use three levels.

- Blocks. Never waived. Correctness, access, honesty, and a few hard bans (a card inside a card, a purple to blue gradient, a missing focus ring, contrast under its threshold, content hidden until script runs, invented proof).
- Ask. A default a model falls into. Fix it, or keep it with a written reason about this page.
- Polish. Craft detail invisible at arm's length. Note it, never block on it.

A tell you can only suspect (an invented number you cannot prove invented) goes to ask so a person confirms it. Some tells are ask rather than blocks on purpose, because they are sometimes right. A label above a heading can be a real figure caption or a plan name. A long read page legitimately exceeds a word budget per screen. Dashes are a problem only when they carry the prose.

## The calibration clusters

Generated design today lands in a few clusters regardless of subject. Each is fine for some briefs and a default for the rest.

1. Warm cream ground (near `#F4F1EA`), a high contrast serif display, a terracotta or warm clay accent (near `#D97757`). On someone else's brief this palette is a tell because it is a well known assistant product's own interface color.
2. Near black ground with a single bright acid green or vermilion accent, often with glowing edges.
3. A broadsheet layout with hairline rules, zero radius, dense newspaper columns, an italic display serif and tiny tracked mono labels.
4. The card kit. Content chopped into identical rounded cards, one radius on everything regardless of hierarchy, the same soft grey shadow (`rgba(0,0,0,.1)`) under each, and gradient washes as decoration.
5. Template chrome that appears whatever the subject. A tracked out capitals eyebrow above every heading, meta strings joined with middle dots, labels built as a word, a spaced dash and a fragment, a tinted near black (`#0B0B0B`, `#111`) standing in for black, a monospace face for small data labels, and an arrow glyph appended to link and button text.

If the page landed in one of these and the brief did not ask for it, nobody kept looking. Move one axis at a time, the accent first, then the ground, then the display face.

## The catalog with replacements

Each line is the tell, then what to do instead.

### Color and surface

- Purple, violet or indigo gradient backgrounds, or a blue to purple scheme. Use one anchor hue and solid ink.
- Gradient text. Solid ink. Carry emphasis with weight, size or a display face.
- Gradient primary buttons. One solid color the palette owns.
- A framework's default palette used as is (Tailwind indigo 500, slate 900 and kin). Mix the palette for this page, ideally in `OKLCH`.
- Pure `#000` or `#fff` as working colors outside the token block, or zero chroma neutrals. Tint the neutrals slightly toward the anchor hue.
- Accent color spread past about 5 percent of a viewport. Pull the accent back to actions and one signal.
- Glow and wash. Blurred orbs, a radial halo behind the hero, a spotlight glow washing the top of the page, a zero offset colored glow on dark surfaces. Use a solid or grained surface. Depth gets an offset and a blur.
- Frosted glass panels as the default surface. One translucent layer only where it explains depth.
- Grey text on a colored surface. Tint secondary text from that surface's hue, or use the paired ink token.
- Light or dark chosen by category ("dark because developer tool", "light because health"). Choose from the use scene.

### Type

- A training data display face (Inter, Roboto, Space Grotesk, Fraunces, Playfair Display and the rest of the overused list in [design-direction.md](design-direction.md)) or a system stack as the display voice. Choose a face for this page. Several are fine as body text on Operate and Read surfaces when you say why.
- One word in a headline set apart by italic, bold, color, highlight or underline. Set the whole heading one way, or use a line break or a second line at a second size.
- An italic display serif reaching for editorial credibility. Set the display upright unless the content earns it.
- Tracked capitals labels. Small text set in capitals or spaced past about 0.03em. Use the body face one step smaller, sentence case, normal tracking.
- A kicker or eyebrow above a heading that only announces it. The strongest default there is. Delete it, or let the label become the heading. If the owner wants it, keep it and state the tradeoff once.
- A pill shaped chip floating above the hero headline. Cut it.
- Monospace as costume on labels and captions that are not code or data. Labels in the body face.
- Headings within a step of body size, or levels that differ only by weight. Pick a scale and let levels differ in size.
- Display type past 6rem on a page that is not a poster. Size is not hierarchy.
- More than three families, or more than three weights in running use.

### Layout and composition

- The three column feature grid. An icon in a colored circle, a bold title and two lines, three times, symmetric. The most recognizable generated layout. Vary widths and heights, put icons inline, or write the features as prose or a table.
- The rounded square icon tile above every heading. Put the icon beside the text or drop the container.
- Everything centered. Left align running text and most headings, center only what is truly symmetric.
- The cookie cutter section rhythm. Hero, three features, testimonials, pricing, call to action, every section the same height. Give each section one job and its own shape, six to nine sections at most, with varied gaps.
- The template hero. Headline left, screenshot right, two buttons. Or a big number with a small label and supporting stats. Open with the most characteristic thing in the subject's world.
- Three big numbers with tiny labels under the hero ("10k+ users", "99.9%"). The template counts, not the product. Use real figures where they do work, once.
- Decorative blobs, floating circles and wavy dividers. A section that feels empty needs better content, not decoration.
- Numbered 01, 02, 03 markers on content that is not a sequence.
- The reflex navigation (wordmark left, inline links, a button right, a hairline under) and the reflex footer (four link columns, a social row, a copyright line). Decide each on purpose. Keeping the convention is allowed, as a decision.
- Ending the page on an email sign up band when the visitor came to buy, book or try. End on what they came to do.

### Components and containers

- Rounded cards with drop shadows as the container for everything. App screens made of stacked cards are not layout. Use rows, rules, tints and whitespace.
- A card inside a card. Always wrong. One containment layer.
- A colored left border on a card (`border-left: 3px solid` accent), a side tab in costume. Signal state with a background tint, an icon or a label.
- One large bubbly radius on every element. A radius hierarchy, with inner radius equal to outer radius minus the gap.
- Pills on everything. Pill radius only on controls, tags and badges.
- Two filled primary buttons side by side. One filled primary, the second as text or outline.
- An icon inside a colored coin. Put the icon inline, bare.
- A hairline border under a wide soft shadow on the same surface. Pick one.
- Every secondary action in a modal. Inline, a side panel or a new page usually costs less.
- Only the happy path designed. Empty, loading, error, partial and long content states are part of the component. See [components-and-states.md](components-and-states.md).

### Imagery, proof and content

- A generic stock photo hero, a hotlinked stock image, or a grey placeholder box standing in for one. Show the product, the owner's photograph, or nothing.
- Fake avatars, five stars and quotes nobody said. Real names with real claims, or cut the row.
- An infinitely scrolling logo strip. If the logos matter, show them still. If not, cut them.
- Generated doodles, mascots or illustrations assembled from CSS shapes in place of art direction. Commission or license an asset, or ship none.
- Hand drawn browser chrome (traffic light dots, a fake address bar) or device frames around nothing real. A real screenshot in a figure, or no frame.
- Sparklines, progress rings and avatars filling space. Real data or an honest empty state.
- Placeholder people and brands in sample data (John Doe, Acme, Nexus) and round invented numbers (99.99 percent, 10x). Use supplied names and figures, or names that fit the product's world.

### Copy

- Generic hero copy. "Welcome to X", "Unlock the power of", "Your all in one solution", "Built for the modern team", "Designed for teams like yours", "Meet your new". Say what the product does in its own nouns.
- Buzzwords that describe nothing. Seamless, effortless, supercharge, streamline, elevate, revolutionize, next gen. Say the specific thing.
- The rebuttal cadence repeated ("Not a feature. A platform."). Short. Punchy. Fragments. Write like a person explaining something.
- "Get Started" and "Learn More" as the only calls to action. Name the outcome the click buys, or where it goes.
- A stock footer line such as "All rights reserved" by reflex. The page's own line, or nothing.
- "Oops" errors and exclamation marks on success. Say what happened and what to do next.
- Dashes carrying the prose. Commas, colons, full stops and line breaks.

More on copy tells is in [ux-copy.md](ux-copy.md), [../marketing-copy/copy-ai-tells.md](../marketing-copy/copy-ai-tells.md) and [../plain-writing/tells-rhythm-inflation-format.md](../plain-writing/tells-rhythm-inflation-format.md).

### Motion

- Fade and slide up on every section as it scrolls in, and a hover lift on every card. One orchestrated moment beats scattered effects.
- `transition: all`, or animating width, height, top or left. List the properties, animate transform and opacity.
- Bounce or overshoot easing on interface state, ease-in on interface motion, entrances that grow from `scale(0)`. Use a strong ease-out, and start entrances near `scale(0.95)` with opacity 0.
- A pulsing dot or blinking cursor by reflex. Keep one only when it is the one authored moment and say so.
- Hover motion with no `(hover: hover) and (pointer: fine)` media query, so a tap fires it on touch screens.
- More than one scroll choreography pattern on a page. One per page.

Thresholds and timings are in [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md) and [motion-principles.md](motion-principles.md).

### Emoji and icons

- Emoji used as icons, as bullets or in headings. One icon library, custom SVG, or typography.
- Two icon libraries on one page. One library.

## Reviewing a page for generic risk

1. Collect the traits. Run the scan in [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md), then read the page against the catalog above. Count each trait once, not each occurrence, so the count means something.
2. Grade the risk. Low for zero or one trait, medium for two or three, high for four or more. These thresholds are a working convention, not research. They tell you when to stop and ask whether anyone chose this look.
3. Compare with the brief. If the brief asks for the look, record that in the sign off and move on.
4. If it does not, pick one trait and replace it with a choice specific to the subject, such as the product's own data, its users' vocabulary, or a real photograph. Changing one deliberate thing beats sanding down nine.
5. Check token drift. Many distinct raw hex values in component files (outside files named tokens, theme, colors or the Tailwind config) mean the screen drifted from its system. About 12 is a sensible ceiling, a neutral ramp plus brand and semantic colors. Raise it for illustration heavy pages. Define the palette first, with about 8 to 10 shades per hue, and pick from it rather than inventing values per screen.
6. Remember why this matters. Polished but generic screens get an easy pass in review because attractive things are perceived as easier to use (the aesthetic usability effect). Judge whether the look was chosen, not whether it is pretty.

## Keeping a default on the record

Sometimes a default is the right call. Keep it, with a written reason in a comment next to the code.

- The reason is about this page, in its own words. "The chapter number is the reader's bookmark through a forty page spec" passes. "By design", "intentional" and "looks better" do not.
- A reason under about 24 characters, a reason copied word for word from another waiver, or one that shares no real word with the page's content is boilerplate. Reject it.
- One waiver per tell per page.
- Hard blocks (unfinished work, contrast, focus, invented proof, the bans) are never waived.
- More than three waivers on one page is a house style. Write it into `DESIGN.md` as a decision instead (see [design-consultation-and-design-md.md](design-consultation-and-design-md.md)).

## Stopping slop at generation time

When you brief an image generator, a design tool or another agent, add one line before the end of the brief: "Never by default, unless the brief above asks for it: " followed by plain English names of the strongest tells. A good set is the kicker above a heading, an icon tile stacked over every heading, gradient text, a purple and blue palette, the cream, serif and terracotta look, nested cards, glowing edges on dark surfaces, a pulsing dot, a grid of identical cards, and hero metrics. Then check every result against this file anyway, since generators ignore lines. Reject and regenerate any result a human designer would be embarrassed to sign.

## Common mistakes

- Treating template defaults as defects when the brief asked for them, or treating unfinished work as taste.
- Fixing the count instead of the page. Nine tiny edits that each remove a tell still leave a page with no point of view.
- Swapping one default for its obvious opposite (cream to near black) instead of choosing from the subject.
- Trusting a clean scan. Most judgment tells (the template hero, cards of unequal content in equal boxes, every action in a modal) need a human look.

## Related

- [generic-ui-detectable-tells.md](generic-ui-detectable-tells.md), design lint, the measurable rules, thresholds and scan script.
- [design-direction.md](design-direction.md), design defaults, choosing the look on purpose so the tells never appear.
- [design-audit-checklist.md](design-audit-checklist.md), ai slop, the generic look category inside a full design audit.
- [design-review-live-audit.md](design-review-live-audit.md), design review, auditing a live page and fixing what it finds.
- [design-exploration-and-variants.md](design-exploration-and-variants.md), variants, the self check before showing generated options.
- [components-and-states.md](components-and-states.md), happy path only, every state a component needs.
- [ux-copy.md](ux-copy.md), generic copy, specific button and error text.
- [../marketing-copy/copy-ai-tells.md](../marketing-copy/copy-ai-tells.md), ai tells, the same idea for marketing prose.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), ui review, catching these in a diff.
