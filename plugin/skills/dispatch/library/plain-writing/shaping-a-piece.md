# Shaping a piece from raw material

How to go from scattered notes, fragments or a transcript to an article whose every paragraph lands, by first exploring and then committing to a structure.

Keywords: article, essay, blog post, outline, structure, draft from notes, raw material, fragments, beats, opening, thesis, grounding, prerequisites, reading order, flow, transitions, explore vs exploit, 글 구조, 글감, 초고, 개요, 블로그 글, 에세이, 도입부, 글 흐름, 전개

## Two phases, never at once

| Phase | Goal | Output | Forbidden |
|---|---|---|---|
| Explore | Widen what could be written. | A file of fragments. | Outlines, sections, structure. |
| Exploit | Commit to one path through the material. | An article, written block by block. | Mining for new material. Gaps are named, not filled by invention. |

Mixing them produces a structure too early, built on the first ideas that came up. Explore until the pile is rich, then shape.

## Explore. Collecting fragments

A fragment is any piece of text that might survive into the final piece. The author must understand it. A cold reader need not. The bar is "is this good writing?", not "is this a complete argument?".

Kinds of fragment.
- A sharp sentence with no home yet.
- A claim with a one-line reason.
- A small story, a code snippet, a scenario, an analogy.
- A half-thought. "Something about how X feels like Y, work out later."
- A quote, a line of dialogue, something overheard.
- A cluster of related observations that belong together by feel.
- A complaint, a confession, a punchline.
- A leading word. One compact coinage or metaphor the whole piece can hang on, the way "technical debt" names a whole pattern. This is the most valuable fragment, because it later shapes the structure, the transitions and the title. When the talk keeps circling one idea, push to coin a word for it.

How to run it.
1. Interview the writer hard about what they want to write about. Capture fragments from both sides, starting with the first thing they say.
2. Append fragments to one Markdown file as they come. Do not ask permission for each one. Mention in passing what you added.
3. File format. One top heading with a working title and nothing else at the top. Fragments separated by a horizontal rule line (three hyphens on their own line). No headings in the body, no tags, no order beyond the order added.
4. Re-read the file from disk before every write. The writer may have edited, reordered or deleted. Only append, unless asked to edit a specific fragment.
5. Treat "cut the last one", "make that one sharper", "merge those two" as direct instructions.

```markdown
# Working title

A first fragment.

---

> A line worth keeping.

A reaction to it.

---

- observations
- that belong together
```

## Grounding. The rule both shaping methods share

Every concept must be grounded before a block may lean on it. The reader either walked in knowing it, or met it in an earlier block. A block that reaches for an ungrounded concept loses the reader, even if it uses no jargon. Where the concept has a name, grounding means landing the idea and the name together.

Two ways a concept gets grounded.
- Prerequisite. The reader brings it. Fixed before the opening.
- Introduced. A block establishes it, and it stays grounded from then on.

Keep a running list of grounded concepts in your notes. Update it after each block. When the next move needs a concept nobody has grounded, that is your next block. Ground it first, or make it a prerequisite.

The main lever is the split. Demand too much as prerequisite and you shut readers out. Ground too much inside and the opening drowns in definitions. Settle the split before the opening, and revisit it whenever a tempting block turns out to need an ungrounded concept.

## Exploit, method one. Shape paragraph by paragraph

Use this for an argued article.

1. Read the whole pile once before doing anything. Treat it as read-only. The article goes in a separate file.
2. Settle the prerequisites. What does the reader already know?
3. Draft two or three candidate openings. Each implies a different thesis or angle. The chosen opening sets what the rest must do.
4. Grow block by block. Ask "given what is on the page, what does the reader need next?". Pull material from the pile to answer. The next block may only lean on grounded concepts.
5. Decide each block's form on purpose (paragraph, list, table, callout, quote, code). See the format table in [sentences-and-words.md](sentences-and-words.md).
6. Write each agreed block to the article file right away. Re-read the file from disk before every write. Edit a block in place when asked, and leave the rest alone.
7. Repeat until the article is done.

Questions to push with.
- What does this paragraph do for the reader that the last one did not?
- If I cut this, what breaks?
- Is this prose, or should it be a list? Why?
- This sentence does two jobs. Split it or pick one.
- The opening promised X and we drifted to Y. Re-thread it or change the opening.

## Exploit, method two. A journey of beats

Use this for narrative pieces, talks and explainers where the path matters more than the argument.

A beat is one move. It sets a scene, lands a point, asks a question, drops an aside or turns the angle, then stops where the next beat can pivot. Size it by what the move needs. One sentence ("And then nothing happened for three weeks."), a short paragraph, or several paragraphs for a self-contained story or example. A beat that needs several subheadings is two beats. Split it.

1. Settle prerequisites.
2. Offer two or three candidate starting beats, each a different way in, each using only grounded concepts. Say what each one grounds and what later beats it unlocks.
3. Write only the chosen beat to the article file. Stop.
4. Re-read the file from disk. Offer two or three next beats reachable from the current grounded set, each with what it grounds.
5. Repeat until the journey reaches a natural end.

The piece ends when the journey is complete, not when the pile is empty. Leftover fragments are normal. Having more material than you need is the point.

## Pulling from the pile

The pile is a quarry, not a script. Pull a fragment, rework it to fit, and place it. Split one fragment across paragraphs, merge two, paraphrase or quote. The article must read as one voice.

When the article needs something the pile lacks, name the gap. "This section needs an example and the pile has none. Supply one, or we cut the section." Never invent the example.

## Headless runs

With nobody to pick an opening or a beat, choose the one that serves the stated reader and purpose best, write the article through, and report the openings you rejected in one line each. Settle the prerequisites from the stated audience. If none is stated, assume a reader who knows the field in general but not this topic, and say so in the report.

## Out of scope here

- Editing the raw material file.
- Platform formatting, front matter or publishing the writer did not ask for.
- Sentence polish, which comes after the structure, in [rewrite-workflow.md](rewrite-workflow.md).

## Related

- [rewrite-workflow.md](rewrite-workflow.md). grounding, edit. The sentence-level edit that follows shaping.
- [sentences-and-words.md](sentences-and-words.md). lists vs prose. The format table used for each block.
- [docs-site-structure.md](docs-site-structure.md). learning order. The same grounding idea applied to a whole docs site.
- [../brainstorm/question-craft.md](../brainstorm/question-craft.md). interview, questions. How to ask the questions that draw out fragments.
