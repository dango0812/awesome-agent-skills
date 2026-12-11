# Writing LinkedIn posts

Draft, edit and review LinkedIn posts around the specific thing only the author can say, written to the mobile fold, with five post shapes, a worked example, the accessibility floor and a lint pass before anything ships.

Keywords: linkedin post, linkedin writing, linkedin hook, see more fold, post shapes, field note, engagement bait, pseudo bold, alt text, captions, post review, linkedin copywriting, 링크드인 글쓰기, 링크드인 게시물, 첫 문장, 더보기, 링크드인 훅, 접근성

## The point

The post is not the deliverable. The specific thing only this person can say is, what actually happened and what it cost. That comes from the author and cannot be generated.

## Workflow

1. Check a positioning brief exists ([linkedin-strategy.md](linkedin-strategy.md)). Posts without pillars are noise, so offer to make one first, as a question. Headless, use the context file and say the brief is missing.
2. Pick the format from the material you have, not fashion ([linkedin-formats.md](linkedin-formats.md)).
3. Interview for specifics before writing a line (the number, the mistake, the sentence someone said). Then write to the fold.
4. Lint, then revise. Two passes is normal. Stop when it is clean or the author knowingly accepts a warning.
5. For repurposed material, use the reuse ledger in [linkedin-repurposing.md](linkedin-repurposing.md).

## Rules

- Never invent a number, client, result or quote, not even as a placeholder.
- Write to the mobile fold. A sentence must complete within about the first 140 characters.
- Links go in the first comment, and the post says so.
- No Unicode pseudo-bold, ever (below).
- Alt text on every image, edited captions on every video.
- No engagement bait. Ask the question the post earned.
- The author reads every line before it ships, since they are the author of record.

## The fold

| Limit | Value | Confidence |
|---|---|---|
| Post cap | 3,000 characters | Documented by third parties, stable |
| Mobile "see more" fold | About 140 characters | Varies by device and locale |
| Desktop fold | About 210 characters | Varies |
| Highest median engagement band | About 1,300 to 2,500 characters | Third-party studies, a correlation not a rule |
| Comment cap | 1,250 characters | Documented by third parties |

Mobile is the binding constraint, so write to about 140 and desktop follows. A short post with something specific beats a padded long one.

A hook has three jobs. Complete a thought inside the fold (a truncated fragment gives nothing to decide on). Create a specific gap the reader can feel ("Our onboarding took six weeks. We got it to four days without hiring anyone." The gap is how). Signal who it is for, so others can skip cleanly.

| Hook shape | Example | Why it works |
|---|---|---|
| Number and reversal | "Our onboarding took 6 weeks. We got it to 4 days without hiring anyone." | Concrete, names the constraint people assume binds |
| The mistake | "I spent five weeks automating the wrong step." | Admitting error is costly, so it reads true |
| The measurement | "Work in progress was 6 days. Waiting between owners was 35." | The number does the work |
| Something someone said | "'Nobody believes the dashboard.' That was the problem." | Quoted speech carries a voice |
| The refusal | "We deleted the kickoff call. 80% of accounts never needed it." | A decision with a consequence |

Use only real numbers in your own versions. Delete these openers on sight: "I'm excited to announce", "I'm thrilled", "I'm humbled", "In today's fast-paced world", "Quick thought:" and any first eight words that would fit any post. Excitement openers put your feeling first in the two sentences you can least afford. Announce the thing, then why it mattered.

Formatting. Line breaks are structure, three or four lines per block. Avoid one-line paragraphs all the way down (a run of six or more reads as formatted for an algorithm). Close with a real, narrow question a specific person can answer ("What did the handoff cost you the last time you measured it?"), never "Thoughts?" or "Agree?", which the platform's community policies treat as engagement bait.

Editing pass. Cut the first paragraph and check whether the post starts better at paragraph two (it usually does). Read the first 140 characters alone and ask whether you would tap "see more". Read it aloud and fix every stumble.

## Accessibility floor

Much of a professional audience uses assistive technology, and most failures are self-inflicted formatting tricks.

- Unicode pseudo-bold is blocking. "Bold text generators" substitute mathematical symbol characters. Screen readers announce them as symbols or skip them, search does not index them as words, and copying and translation break. The same goes for fullwidth and enclosed letters. Emphasis comes from line breaks, word order and putting the important thing first.
- Alt text on images. The field exists but is not filled for you. Describe what the image communicates, not what it is ("Line chart: median onboarding time falling from 41 days in March to 4 in July", not "chart"). Upload document posts as real PDFs with selectable text.
- Captions on video. Most feed video plays silent. Edit the auto-captions, since they mangle the domain terms the post is about (`WCAG` 2.2 success criterion 1.2.2).
- Emoji are read aloud by name, so a few as consistent list markers are fine and a dozen as decoration is tiring.
- All-caps lines may be spelled letter by letter, so use sentence case.
- On slides, never encode meaning in color alone, keep body text at 4.5 to 1 contrast and large text at 3 to 1, and make text readable on a phone at feed size.
- Plain language helps everyone. Short sentences, one idea per paragraph, acronyms expanded on first use.

It costs about four minutes a post and almost nobody does it, which makes it differentiating.

## Lint before shipping

Check mechanics (length under the cap, a sentence complete before the fold, blocks of three or four lines, no long run of one-liners), the hook (no banned opener), integrity (no invented specifics, no bait closer) and accessibility (no pseudo-bold, alt text present, captions edited). Treat over-cap, bait and pseudo-bold as blocking. The general machine-tell check in [copy-ai-tells.md](copy-ai-tells.md) also applies.

## Five post shapes

Scaffolding, not templates to fill and ship. The specific detail is the post.

```text
1. The measurement that changed our mind (trust, authority; text or carousel)
[The number nobody believed.]
[The instinct everyone had, named fairly.]
What we actually measured: [the two figures that reframed it]
[What we changed, three items, each with a consequence.]
The part I got wrong: [what you spent time on before measuring]
[A question for someone facing the same measurement.]
```

```text
2. The decision with its cost (thought leadership; text)
[We stopped doing X.] [The consequence, quantified.]
The argument for keeping it was [the strongest version of the other side].
It was a real argument. Here is why it lost: [two or three sentences of reasoning]
What it cost us: [the real downside]
[Where does this break for you?]
```

```text
3. The teardown (authority, consulting; carousel or long text)
[One named artifact, with permission, or anonymized.]
[What it gets right, said first and meant.]
Three things I would change: [change, because mechanism] x3
The one I am least sure about: [honest uncertainty]
[A question for someone who has done it differently.]
```

```text
4. The field note (any pillar, keeps cadence alive in a bad week; about 500 to 900 characters)
[What you did this week, concretely.]
[What surprised you.]
[What you will do differently next week because of it.]
[Optional: a question only someone doing the same work could answer.]
```

```text
5. The transition post (career change; text)
[The specific thing you did in the new field this month, not an announcement.]
What I brought from [old field] that mattered: [one capability, evidenced]
What I had to learn from zero: [one honest gap]
[Where you are heading, as a direction rather than a request.]
[A question for people already doing it.]
```

The steelman in shape 2 is rare and earns trust. The stated uncertainty in shape 3 invites the comment worth having. The field note costs 15 minutes and cannot be faked. The transition post demonstrates rather than announces, aimed at the target field.

## Worked example (fictional)

"Our onboarding took 6 weeks. We got it to 4 days without hiring anyone.

The bottleneck was not the product. Three teams each owned one step and nobody owned the handoff.

What we changed:
1. One named owner for the whole path, not per step. Every stall now ruins someone's week.
2. We replaced the kickoff call with a four-question form. Most accounts never needed the call.
3. We stopped treating the CRM stage as the truth and measured the customer's first real use.

The part I got wrong: I assumed the delay was engineering capacity. It was handoffs. We spent five weeks automating the wrong step before anyone measured where the time went.

If your onboarding number is slow, measure the wait between steps before optimizing any one step.

What did the handoff cost you the last time you measured it?"

Why it works. Two complete sentences with numbers land inside the fold, and the second names a constraint people assume binds. Every number is one the author could be challenged on. The admission is the paragraph practitioners reply to. Seven short blocks, a numbered list where the content is a sequence, no pseudo-bold, emoji or hashtags. A real closing question. Any write-up link goes in the first comment.

## Related

- [linkedin-formats.md](linkedin-formats.md), post formats, choosing among the nine native formats.
- [linkedin-strategy.md](linkedin-strategy.md), positioning brief, what the posts are about.
- [linkedin-engagement.md](linkedin-engagement.md), comments, a different craft with its own budget.
- [linkedin-platform-rules.md](linkedin-platform-rules.md), engagement bait, platform policies behind the rules.
