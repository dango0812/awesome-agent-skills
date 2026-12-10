# Design exploration

How to make a rough wireframe of a chosen approach that has a UI, explore a few visual directions, collect the person's pick with feedback, and record the approved image in the design note.

Keywords: design exploration, wireframe, sketch, mockup variants, visual direction, design brief, comparison board, interaction states, empty state, error state, information hierarchy, design system, design system file, aesthetic, 디자인 탐색, 와이어프레임, 스케치, 시안 비교, 디자인 방향, 디자인 브리프, 상태 디자인, 빈 상태, 정보 위계

## When

After the approach is picked and before the design note, only when the chosen approach has a user-facing UI (screens, pages, forms, dashboards, interactive parts). For backend-only, infrastructure or anything without a UI, skip this silently. Memo sessions skip it too.

## Step 1. Gather design context

- Look for a design system file such as `DESIGN.md` in the repo root, or tokens, a component library and existing screens. If it exists, it constrains colors, type, spacing and components.
- If there is none, explore wide across clearly different directions.
- Apply these principles while sketching.
  - Information hierarchy. What does the user see first, second, third?
  - Interaction states. Loading, empty, error, success, partial.
  - Edge cases. A 47-character name, zero results, a failed network call.
  - Subtraction by default. As little design as possible. Every element earns its place.
  - Design for trust. Every element builds or erodes the user's trust.

## Step 2. Write the wireframe

One HTML page with these limits.

- Deliberately rough. System fonts, thin gray borders, no color, a hand-drawn feel. A sketch, not a polished mockup.
- Self-contained. Inline CSS only, no external links or CDN files.
- The core interaction flow only, one to three screens or states.
- Realistic placeholder content that matches the real use, never lorem ipsum.
- HTML comments that explain each design decision.

Write it into a private folder of its own that holds nothing else, since a preview server shares the whole folder. Never use a fixed shared temp name another user could create first.

## Step 3. Render and check

Open the page in a browser and take a screenshot if you have a browser tool. Show the screenshot or the page, and ask whether it feels right or should change. Regenerate with their feedback and render again until they approve or say it is good enough. If no browser is available, show the HTML and describe the layout in words, and say the render was skipped.

## Step 4. Save it

Copy the HTML and the screenshot next to the design note with a dated name, such as `<topic>-sketch-<date>.html` and `.png`. In the recommended approach section of the note, add a line `Wireframe: <path>`, or `Wireframe: none (<reason>)`.

## Exploring visual directions

When an image generation or design tool is available and the look matters, explore styles before settling.

1. Write a short design brief into a file. The product, the user, the screen, the mood, and the design system limits if any. Keep the brief and the person's feedback in private files, never pasted into a shell command.
2. Generate three variants of the same brief. Tell the person how many were requested and how many actually came back, and name any that failed. If none came back, report that and stop here.
3. Show each saved image inline first, then put them side by side on one comparison page with letters A, B and C in a fixed order. Keep that order in a small list file so a letter always maps to the right image. Archive the feedback from any earlier round so an old approval cannot approve new images.
4. Ask the person to review and tell you their pick or what to change. If they want another round, rewrite the brief with their feedback, generate again, and rebuild the comparison.
5. When they pick, record the approved letter, the image file name, their feedback (or "none"), the date and the branch in a small file next to the images. Map the letter through your list file, never through a directory listing. Reference the approved image in the design note or the plan.

Without such a tool, fall back to the HTML wireframe above.

## Outside design voices

After the wireframe is approved, you may offer one or two independent design opinions from a fresh helper or another model. Run them in parallel if you can, wait for both, then compare.

- Voice one asks for a visual thesis (one sentence on mood, material and energy), a content plan (hero, support, detail, call to action), and two interaction ideas that change how the page feels. Ask for an opinion, composition first, with a recommendation and a product-specific reason.
- Voice two asks what design direction fits (aesthetic, typography, interaction patterns), what would make the approach feel inevitable to the user, and specific values (font names, hex colors, spacing). Tell it to avoid stock looks and choose again if its first idea is one of them. Common stock looks are a cream background with a high-contrast serif and a terracotta accent, near-black with one neon accent and glowing edges, italic accent words inside headlines, numbered 01, 02, 03 section labels, tiny tracked monospace labels, and pill-shaped buttons.

Show each answer under its own heading. Failures are not blocking. Skip and go on.

## Related

- [visual-companion.md](visual-companion.md) - mockup, show don't tell; when and how to show screens.
- [design-note.md](design-note.md) - wireframe line; where the approved sketch is referenced.
- [second-opinion.md](second-opinion.md) - outside voice; the same independent-read idea for premises.
- [../ui-quality.md](../ui-quality.md) - interaction states, hierarchy, design system; the full UI quality rules.
