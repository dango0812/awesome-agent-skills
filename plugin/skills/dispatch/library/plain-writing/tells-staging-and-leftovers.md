# Tells of staging, leftovers and the wrong reader

The strongest signs that text was generated, with what to look for, why it fails the reader, and how to fix each one.

Keywords: ai tells, ai writing patterns, humanize, humanizer, sounds like ai, chatbot tone, not x but y, staged contrast, one-line closer, dramatic fragments, run-up, chatbot residue, knowledge cutoff disclaimer, writing about the document, re-explaining, ai 말투, ai 티, 사람처럼 쓰기, 챗봇 말투, 대조 구문, 마무리 문장, 군더더기, 윤문

## Why generated text sounds the way it does

A language model picks the most likely next words, so its default choice is the one that fits the widest range of readers and subjects. A person writes for one reader about one subject, so their choices are uneven and specific. Every tell in this file and in [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md) is a form of that default.

- Staging. A sentence signals that something matters instead of adding a fact.
- Rhythm by rule. Threes and dashes everywhere, whether or not the meaning asks for them.
- Inflation. Ordinary facts dressed as pivotal or expert-backed.
- Formatting by rule. Bold and title case on every item.
- Leftovers. Chat wrappers and drafting moves never meant for the reader.
- Wrong reader. A reply rebuilds background the other person already has, so the decision lands last.

Favorite words change with every model release. The structural habits persist, so look for structure first.

The test for every sentence you keep. It must give the reader something they did not already have, from earlier in the text or from the conversation around it.

## How strong is one sighting

| Group | Act on | Why |
|---|---|---|
| Staging (this file, items 1 to 7) | one sighting | A careful writer almost never does these on purpose. |
| Leftovers (items 8 to 11) | one sighting | They were never meant for the reader. |
| Wrong reader (item 12) | one sighting, in a reply | Only when you can see the conversation or the text is clearly a reply. |
| Rhythm, inflation, formatting (other file) | two or more in the same passage, unless marked strong | A person may use any one of them on purpose. |

People who judge by feel do little better than chance at spotting generated text, and human writing keeps picking up these habits. Never call a text generated. Edit it because the pattern hurts the reader.

## A. Staging instead of stating

### 1. The staged contrast (not X but Y)

Look for
- "It is not X, it is Y", "not just X but Y", "not only X but also Y", "not merely".
- The reversed form, "X rather than Y", when nobody proposed Y.
- The same move split across two sentences. "This does not mean X. It means Y."
- A clipped negative tail. ", no guessing", ", no setup required", ", zero friction".
- The equivalent construction in any language.

Why it fails. The negative half names something nobody claimed, so the positive half seems bigger. It adds weight and no claim.

Fix. State Y with its reason. Keep a contrast only when the reader really holds belief X, or when both halves carry information the reader needs.

| Before | After |
|---|---|
| The new scheduler is not just faster, it is a whole new way to plan your week. | The new scheduler loads a week of events in under a second and suggests free slots. |
| This does not mean every vendor is the same. It means no benchmark will pick one for you. | The vendors differ, but no benchmark will pick one for you. |
| Prices are pulled from the live catalog, no manual updates. | Prices come from the live catalog, so nobody has to update them by hand. |

Keep it when it corrects a real belief. "The timeout is per request, not per session" is fine if readers commonly assume per session.

### 2. One-line closers and dramatic fragments

Look for
- A one-sentence paragraph that restates the paragraph above it.
- "That is the real win." "That distinction matters." "Read that again." "Let that sink in."
- The same closer after several sections.
- A sentence after an example, scene or number that names what it showed. "This shows how much timing matters." "The message was clear." "It was a lesson in patience."
- A row of fragments for punch. "No warning. No logs. No second chance."
- One word shouted in capitals, or periods between words for effect ("every. single. day.").
- A closing "Overall" or "Ultimately" that repeats a verdict the paragraph already gave.

Why it fails. The line asks the reader to pause on a claim instead of adding to it. A short sentence can carry emphasis when it carries a new fact.

Fix. Cut a closer that repeats, including one that explains an example the reader just saw. Keep it when it adds a consequence the example does not show. Merge a row of fragments into one sentence with a specific claim.

| Before | After |
|---|---|
| The outage started at 02:10. No alerts fired. No pages went out. Nobody knew. | The outage started at 02:10, and no alert fired, so nobody was paged until customers called at 06:40. |
| Indexes speed up reads. That is the real win. Batching cuts round trips. That is the real win. | Indexes speed up reads. Batching cuts round trips. |

### 3. Sayings that sound deep

Look for "the real question is", "at its core", "in reality", "what really matters", "fundamentally", "the deeper issue", "the heart of the matter", "X is the language of Y", "X is the currency of Y", "X becomes a trap", "X is not a tool but a mirror", "the architecture of".

Why it fails. An ordinary point is dressed as a hidden truth or an aphorism, and the dressing adds no detail.

Fix. Replace the saying with the specific claim.

| Before | After |
|---|---|
| At its core, onboarding is the language of retention. | Users who finish the setup checklist in their first week are more likely to still be active a month later. (Use the real figure if the source has one.) |
| The real question is whether the team can move fast. | The question is whether the team can ship the migration before the March contract renewal. |

### 4. A staged run-up before the point

Look for "let us dive in", "let us break this down", "here is what you need to know", "without further ado", "heads up", "quick note", a standalone "Honestly?", "Look,", "Here is the thing", "The thing is", "Real talk", and casual versions such as "one thing that bit me, so pay attention". Also "the part" standing in for a named thing. "The hard part is", "the part that matters is", "the part worth sharing".

Why it fails. The writer announces the point or stages candor instead of making the point. "The part" either stages what follows or points at something the text never names.

Fix. Remove the run-up, not just its tone, and state the point. Name what "the part" stands for, or state it directly. "Honestly" inside an ordinary casual sentence is fine. A literal part, such as one part of a multipart upload, stays.

| Before | After |
|---|---|
| Let us dive into how the cache works. Here is what you need to know. | The cache keeps each response for ten minutes, keyed by URL and user. |
| Is the upgrade worth it? Honestly? It depends on your traffic. | Whether the upgrade pays off depends on your traffic. |
| Moving to one shared database nearly works. This post is about the part that does not. | Moving to one shared database works until two services write the same table, and then their migrations collide. |

### 5. Arguing with no one

Look for "this is not mainly about", "I am not saying", "to be clear", "do not get me wrong", "this is not to say", "some might say... but", "a tempting approach would be", "one might be tempted to", "you might think... but", "it would be easy to just".

Why it fails. The text answers an objection, or rejects an option, that appears nowhere else. It is usually a leftover from an earlier draft.

Fix. Remove the defense. If it holds a real claim, state the claim. Keep an objection the text attributes to someone or answers in full, and keep an option a reader would actually weigh. Several unrelated rejections in a row are a stronger sign than one.

| Before | After |
|---|---|
| To be clear, I am not saying tests do not matter. The issue is whether the tests run before merge. | The issue is whether the tests run before merge. |
| Backups run nightly. A tempting approach would be to copy the disk by hand, but that would lock the database. Snapshots run without a lock. | Backups run nightly as snapshots, which do not lock the database. |

### 6. Self-answered questions and colon reveals

Look for a question the text answers itself right away ("The result? Three times faster." "What changed? Everything."), and a colon used as a drumroll ("The best part: it learns from you.", "Here is the twist: nobody noticed.").

Why it fails. It stages a reveal instead of stating the fact, the same move as a run-up.

Fix. Write the plain sentence. "The new build is three times faster." Keep a real question the reader would ask, as in a FAQ heading, and a colon that introduces a list or a definition.

### 7. Negation lists

Look for a row of absences used as a pitch. "No setup, no fees, no waiting." "No meetings. No status reports. No friction."

Why it fails. It tells the reader what does not happen and leaves out what does. It is the staged contrast with the positive half missing.

Fix. Say what does happen. Keep one real absence when it matters to the reader's decision. "Install takes one command and the free plan has no card requirement."

## E. Leftovers from the chat and the draft

Remove these outright.

### 8. Chatbot residue

Look for "great question", "of course", "certainly", "absolutely", "you are absolutely right", "I hope this helps", "let me know if you would like", "would you like me to", "want me to", "should I continue", "here is a...", "happy to help".

Why it fails. A greeting, praise, offer or closing from a chat stays in text that should stand alone. It is the clearest tell and the easiest to miss when it wraps real content.

Fix. Remove the wrapper and keep the content. A plain "let me know" between colleagues in a real message predates chatbots and can stay.

| Before | After |
|---|---|
| Great question! Here is an overview of the refund policy. Refunds are issued within 14 days of a return. I hope this helps! | Refunds are issued within 14 days of a return. |

### 9. Knowledge-limit disclaimers and filled-in guesses

Look for "as of my last update", "while specific details are limited", "based on available information", "not widely documented", "not publicly available", "in the provided sources", "maintains a low profile", "keeps personal details private", "likely grew up", "it is believed that".

Why it fails. The text reports where the writer's knowledge ends, or admits no source and then fills the gap with a plausible guess. The guess reads as fact.

Fix. State plainly what the source does not show, or cut the sentence. Never keep the guess.

| Before | After |
|---|---|
| While the company's founding is not widely documented, it was likely established in the early 2000s. | The sources do not give a founding date. (Or cut the sentence.) |

### 10. A heading repeated by the first sentence

Look for a heading followed by a short line that restates it before the real content. "## Security" then "Security is important."

Fix. Delete the restating line. Let the heading do the work.

### 11. Writing about the document instead of its subject

Look for
- What the text replaced. "This function was added to replace the old loop."
- How it was assembled or sourced. "Compiled from", "generated from", "anything we could not confirm is flagged rather than guessed."
- A layout or order the reader can see. "The table below compares", "this section is organized by owner."

Why it fails. The text describes itself instead of its subject.

Fix.
- Mention an earlier version only in change logs, release notes, migration guides and other documents about change.
- Keep a source credit the reader can follow. Cut the account of how you worked.
- Keep a caveat that changes what the reader should do.
- State a convention only when the reader cannot infer it, and state it once.
- One description of the page alone is weak. Act when it repeats or stacks with other tells.

| Before | After |
|---|---|
| This helper was added to replace the previous approach of scanning the whole list, which was slow. | This helper looks items up in a map, so a lookup does not scan the whole list. |
| The figures below come from each vendor's site; anything we could not verify is flagged rather than guessed. | Prices are each vendor's published rate. Two vendors publish no price, so ask them for a quote. |

## F. Writing for the wrong reader

### 12. Re-explaining what the reader already knows

Act on this when you can see the conversation around the text, or the text is clearly a reply. Otherwise leave it, or ask in a live session.

Look for
- A short reply that restates the problem, walks through the diagnosis and lays out the evidence before it reaches the decision.
- A query, command or set of numbers included to prove that a plan will work.
- Background the other person wrote or already agreed to.
- The actual answer sitting in the last line.

Why it fails. In a reply the reader already has the context. Rebuilding it adds nothing and buries the point. Each sentence may read fine alone, so this survives sentence-level cleanup.

Fix. Lead with the decision. Keep only the reasoning that would change whether the reader agrees, usually one fact they lack and any link they need to act. Leave the diagnosis and the proof for the ticket or document that follows. A reviewer who raises a topic is not asking for the full write-up.

Before, as a reply to a reviewer who said the change looks like a workaround.

> You are right that this works around the bug. The root cause is in the shared export job, which drops the time zone when it copies rows. We could patch the rows with a script, and I checked staging: 412 exports, 9 wrong. Because the export job is shared by every team, I would rather not widen this PR. The workaround is fine until then.

After.

> Agreed, it is a workaround. I would rather keep this PR small and open a separate ticket for the export job fix and the cleanup of the 9 bad exports.
>
> The export job is shared by every team, so fixing it here means testing every team's exports.

## Related

- [tells-rhythm-inflation-format.md](tells-rhythm-inflation-format.md). ai tells. The weaker tells that need two sightings, and the second-generation check.
- [rewrite-workflow.md](rewrite-workflow.md). humanize. How to mark, rewrite and check a passage using these tells, and when to leave text alone.
- [multilingual-editing.md](multilingual-editing.md). ai 말투. The same tells in Korean and other languages.
- [terse-and-compressed.md](terse-and-compressed.md). chatbot residue. Terse answers cut the same openers and closers.
