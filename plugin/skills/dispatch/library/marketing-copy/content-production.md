# Content production

Take one approved topic from research to a publish-ready blog post, article or guide, with drafting rules and pre-publish gates.

Keywords: content production, write a blog post, blog writing, article writing, long-form content, guide writing, draft article, outline, intro, readability, flesch reading ease, pre-publish checklist, quality gates, editorial process, 콘텐츠 제작, 블로그 글쓰기, 아티클 작성, 롱폼 콘텐츠, 가이드 작성, 초안 작성, 가독성, 발행 전 체크리스트, 글 다듬기

## When to open this

- Someone asks to write a blog post, an article or a guide, or to turn notes into a full piece.
- A draft exists and needs to be made publish-ready.

Deciding what to write is [content-strategy.md](content-strategy.md). Landing pages and conversion copy are [copy-landing-pages.md](copy-landing-pages.md) and the `marketing-copy` hub. Line editing is [copy-editing.md](copy-editing.md).

## Collect in one pass

Read any product, brand or voice file in the project first. Then ask once, not in a drip, for what is missing. In a headless run, take the most likely reading and list it in the notes.

- Topic or working title, and the specific angle.
- Target query, if search matters.
- Audience, and what they already know.
- Goal. Inform, convert, build authority, drive trials.
- Length. About 800 words, about 2,000, or long-form.
- Key messages. Two to four points the reader must take away.
- Tone, if no voice guide exists. Default to plain and professional and say so.
- Existing pieces this one should link to.

If the topic is vague ("write about AI"), narrow it before writing. Who is the reader, and what problem are they solving? In a headless run, pick the narrowest reading that fits the request and state it.

## Three modes

Start at whichever fits, or run all three in order.

1. Research and brief. A topic, no content yet. Study what ranks, gather sources, define the angle, and fill the brief in [content-briefs.md](content-briefs.md).
2. Draft. A brief exists. Write the full piece to its structure.
3. Optimize and polish. A draft exists. Run the passes and gates below and deliver a publish-ready version.

## Raise these before drafting

- Thin content risk. If strong competitors rank with long, deep pieces, a short post will not compete. Say so up front and propose the length or angle that can.
- Cannibalization. If an existing page already targets the query, a second one splits the effort. Propose updating the old page instead.
- Intent mismatch. A brand-awareness essay on a buying query gets visitors who leave. Call it out.
- Missing sources. Flag every "many companies" or "studies show" with no citation before the piece ships.
- Goal and call to action disconnect. If the goal is trial signups and there is no call to action, or it sits at the bottom of a long page, flag it.

## Draft

### Outline first

Build the heading skeleton before prose.

- An H1 that carries the query naturally and makes people want to read.
- Four to seven H2s in a logical order.
- H3s only where a section really needs subdivision.
- A conclusion that leads to the next step.

Do not over-engineer it. If structure takes more than a few minutes, start writing and restructure later.

### Headline options

Write at least ten title options and pick the strongest. Formulas are in [content-formats.md](content-formats.md). Give the owner your top two or three with one line of reasoning each.

### Intro

The intro has one job. Make the reader believe the piece answers their question. Get there in three or four sentences.

1. Name the reader's problem or situation.
2. Say what this piece does about it.
3. Optionally, give one reason to trust you on this topic.

Avoid openings such as "In today's fast-moving digital world", "Welcome to", a question that is not sharp, and three sentences of context before the point. Keep the intro under about 150 words.

### Sections

For each H2.

1. State the main point in the first sentence. Do not save it for the end.
2. Prove it with an example, a number or a comparison.
3. End with one thing the reader can do.

Readers skim, so each section must be useful on its own. Write so the first 40 to 60 words after a heading answer the question the heading implies, and keep each section readable when lifted out alone (a clear claim, its evidence, its source). Name things in full on first mention, such as the product and version, rather than "it". The same habits help AI assistants quote the passage; the rest of that work belongs to `seo`. Never write for extraction at the cost of the human reader, and never invent a number to make a passage quotable.

### Conclusion

Three parts. One or two sentences on the core argument, the single most important next step, and the call to action if the goal needs one. Keep it under about 150 words and add no new arguments. When it is done, stop.

## Optimize and polish

Run these passes in order. Each looks at one thing.

### Readability pass

- Average sentence length about 15 to 20 words, with variety. Break any sentence over about 35 words.
- No paragraph over four sentences.
- Active voice in most sentences. Find passive ones and flip them; aim for passive in fewer than one sentence in five.
- Cut weak fillers ("very", "really", "quite", "somewhat") and explain jargon for non-experts. Spell out acronyms on first use. Use contractions where natural.
- A visual break (table, list, callout, image) at least every 400 words or so.

Readability score. The Flesch Reading Ease formula is

```
206.835 - 1.015 x (words / sentences) - 84.6 x (syllables / words)
```

Higher is easier. Aim for 60 to 70 for a professional audience and 70 or more for a general one. A deeply technical audience may sit lower; say so rather than dumbing down. When giving feedback, be specific to the sentence. Not "improve readability" but "paragraph 3 averages 32 words a sentence; split the second sentence after 'invoice'."

### Voice pass

Check the draft against the brand voice. The method, when there is no voice guide, is in [content-voice-check.md](content-voice-check.md). Rewrite the sections that drift.

### Structure pass

- Does the intro keep the headline's promise?
- Does each H2 earn its place? Cut it if not.
- Are there at least two concrete examples or data points?
- Does the conclusion feel earned?

### Links and metadata

- Two to four internal links, with anchor text that describes the destination, never "click here". Plan at least one link to this piece from a high-traffic existing page.
- Title tag, meta description, slug, canonical, social preview title and description, alt text and query placement are checked with `seo`.

## Pre-publish gates

A failing gate blocks publishing. Fix and re-check. If you consciously skip a gate, write down why; conscious trade-offs are fine, silent shortcuts are not.

1. Search basics. Handed to the `seo` checklist (title, headings, query use, metadata, images, slug). One H1. No duplicate H2s.
2. Readability. The targets in the readability pass above.
3. Structure and quality. The intro names the reader's problem in its first two sentences and makes no false promise. Every H2 leads with its point. At least two concrete examples. Every paragraph earns its place (if removing it changes nothing, cut it). The conclusion has one next step.
4. Internal links. Two to four, descriptive anchors, all working, no page linked over and over, an inbound link planned.
5. Facts. Every statistic carries its source and year. External links go to credible sources, not competitors or thin pages. Claims without evidence are cut or framed as experience. Product facts match the product team's source. Quotes are attributed and not distorted. Date-sensitive facts (prices, rules, figures) are current. For a draft that cites links, run [content-source-audit.md](content-source-audit.md).
6. Brand and voice. Matches the voice guide. One point of view (we, you or they) and one tense throughout. Nothing that overpromises, contradicts other content or sounds unlike the brand. The call to action fits the goal (no demo push on a beginner's explainer).
7. Final read aloud. Anything that makes you stumble gets fixed. Sections flow without rereading. The headline still feels earned. You would share it yourself. No placeholder text, draft notes or formatting debris.

Also check. Word count within about 10 percent of the target. At least one image, table or other visual element. The intro does not open with a stock phrase. Every draft gets the `plain-writing` tell check at the end.

Gate summary to deliver.

| Gate | Pass or fail | Notes |
|---|---|---|
| Search basics | | |
| Readability | | |
| Structure and quality | | |
| Internal links | | |
| Facts | | |
| Brand and voice | | |
| Final read aloud | | |

## What to deliver

| Request | Deliverable |
|---|---|
| Research and brief | The completed brief with angle, structure, sources and competitive gaps |
| Full draft | The article with H1, H2s, intro, body and conclusion, with inline source markers |
| Optimization | The annotated draft and the hand-off list for `seo` |
| Readability review | Sentence-level fixes, each with its reason |
| Publish check | The gate table with pass or fail per gate |

Lead with the bottom line. For each issue give what is wrong, why it matters and the exact fix. After the draft, note the voice and tone applied, any open questions (missing proof, assumed facts), and suggested next steps such as adding a customer quote or cutting it for social ([content-distribution.md](content-distribution.md)).

## Common mistakes

- Drafting before the angle is clear.
- Writing the intro as a warm-up.
- Sections that build to their point instead of starting with it.
- "Studies show" with no study.
- Padding to reach a word count.
- Treating the publish gates as optional on deadline day.

## Related

- [content-briefs.md](content-briefs.md), content brief, the input to drafting.
- [content-formats.md](content-formats.md), article templates, structures for how-tos, listicles, comparisons and more.
- [content-voice-check.md](content-voice-check.md), voice check, the voice pass in detail.
- [content-source-audit.md](content-source-audit.md), fact check, verifying each cited link.
- [content-distribution.md](content-distribution.md), repurposing, what happens after publishing.
- [copy-editing.md](copy-editing.md), editing, line-level editing sweeps.
- [copy-ai-tells.md](copy-ai-tells.md), ai writing, removing machine-sounding patterns.
- [copy-humanize-voice.md](copy-humanize-voice.md), humanize, making an AI draft sound like a person.
- [../plain-writing.md](../plain-writing.md), readability, the final tell check.
- [../seo.md](../seo.md), on-page checklist, metadata and query placement.
