# How someone comes across in meetings

Measures speaking share, turn taking, hedging, filler words, questions and facilitation from transcripts, and turns them into evidence-backed coaching.

Keywords: meeting analysis, meeting insights, speaking time, talk time, talk ratio, interruptions, filler words, hedging, directness, conflict avoidance, listening, question quality, communication coaching, facilitation review, 회의 분석, 발언 비율, 말버릇, 화법 코칭, 경청, 질문 유형, 커뮤니케이션 피드백

Use this only when someone asks how they, or a team, come across in meetings. It is coaching, not surveillance, and the findings are about the person who asked unless they say otherwise.

## Procedure

1. Inventory the transcripts. For each file, the date (from a YYYY-MM-DD prefix or timestamps), the speaker label format, length from timestamps, number of participants and word count. Show the table so the scope is confirmed before the heavy work.
2. Identify the person being analyzed. Ask if it is unclear. With nobody to ask, pick the most likely speaker (the most frequent one, or a name in the file names), state the reading, and lower confidence. Never guess silently.
3. Normalize every transcript into turns of speaker, time and text (see `transcripts-and-transcription.md`).
4. Run the modules below that apply. Skip any that need data you do not have, and say which you skipped.
5. Write the report in the shape further down.

## Modules

### Speaking dynamics

Per speaker.

- Words and share of all words.
- Number of turns.
- Average turn length in words.
- Longest uninterrupted stretch. Flag turns over about 60 seconds or 200 words.
- Interruptions. A turn starting within about 2 seconds of the previous speaker's last timestamp, or a sentence broken off mid-way.

Flags.

- The person speaks over about 60 percent of the words in a meeting with several people (dominating).
- The person speaks under about 15 percent in a meeting they facilitate (disengaged or over-delegating).
- A participant never speaks (an excluded voice).
- The person interrupts others more than twice as often as they are interrupted.

Weigh share by role. A facilitator should talk less and a presenter more. Equal time is not the goal.

### Directness and conflict

Hedging markers.

- Qualifiers. Maybe, kind of, sort of, I guess, potentially, arguably.
- Asking permission. "If that is okay", "I do not know if this is right but".
- Deflection. "Whatever you think", "up to you", "I am flexible".
- Softeners before disagreeing. "I do not want to push back but", "this might be a dumb question".

Avoidance patterns, flagged with a confidence level since they need context.

- Changing the topic right after tension (someone raises a problem, the person moves to logistics).
- Agreeing without committing ("yeah, totally") with no action after.
- Shrinking someone's concern ("it is probably not that big a deal").
- No feedback in a one to one where a performance topic was expected.

For each instance, give the full quote with two turns of context before and after, a severity (low for a single hedge word, medium for a pattern within one exchange, high for clearly avoiding a needed conversation), and a more direct rewrite.

Hedges are normal and useful in brainstorming. They are a problem in decisions.

### Filler words

Count um, uh, like (when not comparing), you know, actually, basically, literally, a tag "right?", so yeah, I mean. Report the total, the rate per 100 words spoken, the breakdown by type, and spikes in particular situations (answering a senior person, giving bad news, a cold question). Flag it only above about 3 per 100 words. Below that it is normal speech.

### Questions and listening

Sort the person's questions.

| Type | Example |
|---|---|
| Closed | "Did you finish the report?" |
| Leading | "Don't you think we should ship sooner?" |
| Open | "What is blocking you on this?" |
| Clarifying | "When you said X, did you mean Y?" |
| Building | "What if we also did Z?" |

Good listening shows as clarifying and building questions, paraphrasing ("so what I am hearing is"), referring back to an earlier point, and inviting quieter people. Poor listening shows as asking what was already answered, repeating one's own point without acknowledging the reply, and answering a question with an unrelated topic. Report the ratio of open, clarifying and building questions to closed and leading ones.

### Facilitation

Only when the person ran the meeting. Did it follow the agenda or drift? How long did each topic take against plan? Were quiet people drawn in? Were decisions stated out loud with an owner and date? Were actions assigned or left vague? Were off-topic items parked or did they derail? (See `running-the-meeting.md`.)

### Energy

Track the tone of the person's language through the meeting. Positive (enthusiasm, encouragement, humor, praise), negative (frustration, dismissiveness, sarcasm, curt replies) and flat (short, low-effort answers). Flag drops, where turns get shorter and thinner. They often line up with discomfort, boredom or avoidance.

## Report shape

```markdown
# Meeting insights

Period: [first date] to [last date]
Meetings analyzed: [n]   Words: [n]   Your average speaking share: [x percent]
Skipped: [modules skipped and why]

## Top three findings
[Ranked by impact. Two or three sentences each, with a quote and timestamp.]

## Speaking dynamics
[Table, interpretation, flags]

## Directness and conflict
[Instances grouped by pattern, with quotes, severity and rewrites]

## Verbal habits
[Only if over about 3 per 100 words]

## Questions and listening
[Breakdown and examples]

## Facilitation
[Only if they ran the meeting]

## Energy
[Arc and drops]

## Strengths
[Three, each with evidence]

## Growth opportunities
[Three, ranked. What to change, why it matters, one thing to try next time.]

## Compared with last period
[Only if an earlier analysis exists]
```

Offer afterwards a deeper look at one meeting or pattern, a one-page cheat sheet of the top three habits to change, saving the numbers as a baseline, or an export.

## Edge cases

- No speaker labels. Say so first. Run text-level analysis on the whole transcript (fillers, question types) and skip per-speaker numbers. Suggest exporting again with speaker identification on.
- Very short meetings, under about 5 minutes or 500 words. Analyze but say patterns may not be representative. Filler and conflict analysis need meetings of about 20 minutes or more. Skip them for a short standup.
- Non-English transcripts. The marker lists above are English. Say so and focus on structure (share, turns, question counts), or use equivalent markers for that language if you know them well.
- One meeting only. It is a snapshot. Make no claims about patterns or trends. Claim a pattern only across three or more meetings.

## Common mistakes

| Mistake | Why it fails | Instead |
|---|---|---|
| Analyzing without speaker labels | Per-person numbers are impossible | Ask for an export with speakers identified |
| Every module on a 5-minute standup | Too little text to mean anything | Skip modules by meeting length |
| Raw counts with no context | "You said um 47 times" discourages without informing | Give rates, norms and the trend |
| Treating equal talk time as the goal | Roles differ | Weigh share by role and meeting type |
| Flagging every hedge | Hedges suit brainstorming | Flag them in decision moments |
| Findings without quotes | Unverifiable | Every finding cites a quote and a timestamp |

## Related

- [transcripts-and-transcription.md](transcripts-and-transcription.md) - speaker labels, talk time. Parsing transcripts and counting words per speaker.
- [running-the-meeting.md](running-the-meeting.md) - facilitation. What good facilitation looks like.
- [extracting-decisions-and-actions.md](extracting-decisions-and-actions.md) - decisions. Whether decisions and actions were stated clearly.
- [../research/interview-craft.md](../research/interview-craft.md) - open and leading questions. The same question types in research interviews.
