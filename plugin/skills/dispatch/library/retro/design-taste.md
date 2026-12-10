# Learning the user's design taste

How to turn the user's corrections to UI work into reasoned rules in the project's design rules file, and how to prune that file.

Keywords: design taste, learn my taste, ui corrections, design rules, design.md, design system rules, style preferences, do's and don'ts, colors, typography, layout, spacing, components, motion, design lint, taste prune, 디자인 취향, 디자인 규칙, UI 수정, 스타일 선호, 디자인 시스템, 여백, 타이포그래피

This is the harvest and writing flow of `session-harvest.md` and `lesson-writing.md`, aimed at visual work. It may change only the design rules file (often `DESIGN.md` at the repo root), one approved line in the instruction file, and the learnings store. It never edits components, styles or tests, even when a rule names a fix.

## 1. Collect the UI corrections

Read this conversation and any transcript the user names by path. Do not search other sessions. Collect the five kinds of correction (stated, silent edit, repeated nudge, revert or rejection, confirmed choice) that touch how the interface looks or behaves, each with its evidence. Find silent edits the way `session-harvest.md` describes.

Skip bug fixes (broken, not off-taste), one-off copy edits and misread tasks, each listed in one line so the user can pull it back.

## 2. Propose one rule per class

For each correction, or group sharing a cause, write these parts.

- Rule. The narrowest class that would have prevented the next mistake. "Toolbar icon buttons use the outline icon set."
- Why. The user's reason, or your inferred one marked inferred and put to the user to confirm.
- Where. The section of the design rules file it belongs in. Do's and Don'ts by default, or Colors, Typography, Layout, Elevation and Depth, Shapes, Components or Motion when it is about one of those.
- Existing rule. Check the file for the same subject. A duplicate is dropped or becomes a stricter rewrite. A conflict shows both and asks which wins.
- Check. When a violation can be matched in code, such as a class name, a CSS property or a value range, name the lint rule that already catches it, propose a new one, or, when the new rule makes an existing lint finding intended, the waiver comment the user can add. Only propose. This mode writes no code.

The state of the design file adds items to the list.

- No design file. Add an item to create one with these rules and a decisions log, and mention that a full design system is a bigger piece of work (`ui-quality`).
- A design file in an old or unusual format. If the project has a converter or a format checker, offer converting it as its own item, done on the temporary copy only, so a failed conversion leaves the original exactly as it was. If the user declines, add the rules to the file as it is.
- A format you cannot recognize. Say why, add the rules to the file as it is, and show the user the diff before writing, since no checker can catch a broken edit.

When no instruction file at the repo root tells agents to read the design file before UI work, add that pointer line as an item, shown as the exact diff.

## 3. Report and stop

Show the numbered list with a choice id and the reply line, exactly as in `lesson-writing.md`. Stop until the user answers. Only an answer that names items approves them.

## 4. Write

Follow the all-or-none write in `lesson-writing.md`. Above each rule put a dated comment with the user's words, such as `<!-- taste 2026-11-30: "too much padding on cards" -->`, and add a decisions log row per rule, `| <date> | <rule> | <why> (taste) |`. After the design file is written, apply the approved pointer line, then record each rule in the learnings store as a preference, key `taste-` plus a short kebab-case name, the rule and its reason in one sentence, confidence 9, source user-stated, files the design file.

## Taste prune

Skip the collection. Read the rules in the design file and propose merges of overlapping rules, stricter wording for vague ones ("keep spacing consistent" becomes a number), and removal of rules a later decisions log row contradicts. Then report, stop and write as above.

## Close

Report what was written, where, and the lint follow-ups the user may want. Point out that the next UI task should read the design rules file first, so the loop pays off.

## Related

- [session-harvest.md](session-harvest.md), shares silent edits and repeated nudges. The general harvest this narrows.
- [lesson-writing.md](lesson-writing.md), shares decisions log and choice id. The approval and write flow used here.
- [learnings-store.md](learnings-store.md), shares preference. Where each taste rule is also recorded.
- [lesson-pruning.md](lesson-pruning.md), shares prune. Pruning other instruction files the same way.
- [../ui-quality.md](../ui-quality.md), shares design system and spacing. The card for building and reviewing the UI itself.
