# meeting-notes

Decides whether a meeting is needed, prepares the agenda, and turns transcripts or raw notes into decisions and owned actions.

## Core

- A meeting needs a purpose stated as an outcome. Decide X, agree on Y. Without one, suggest a written update instead.
- Notes lead with decisions, action items and open questions, not a replay of who said what.
- Every action has one owner, a verb and a due date, or it is flagged as missing one.
- Write only what was said. Keep names, numbers and dates exact, and mark anything unclear instead of guessing.
- Send the notes the same day, short enough to read in a minute.

## Topics

The full working detail lives in topic files. Start at `meeting-notes/index.md`, or open the file that fits the step.

- `meeting-notes/meeting-gate-and-cost.md`. Before any invite, or when asked if a meeting is worth it or what it costs. The three checks, the verdicts, the cost math and a fillable worksheet.
- `meeting-notes/agendas-and-pre-reads.md`. When writing an agenda or pre-read. Question-shaped items, decision-first order, timebox math, the recap slot, and separate internal and external documents.
- `meeting-notes/meeting-templates.md`. When you need the shape for a decision, status, sprint planning, retro, one to one, brainstorm or standup meeting.
- `meeting-notes/briefings-and-call-prep.md`. When one person must be prepared for a meeting or call. Sources to gather, customer call types, the brief template and the honest short brief.
- `meeting-notes/decision-and-board-meetings.md`. When a meeting exists to make one decision, or for board and executive deliberation. Independent views, the critic pass, synthesis, overrides, failure modes and board minutes.
- `meeting-notes/running-the-meeting.md`. When helping during the meeting. Roles, holding timeboxes, the parking lot and the closing recap.
- `meeting-notes/transcripts-and-transcription.md`. When given audio, video or a transcript export. Getting, normalizing and checking a transcript.
- `meeting-notes/extracting-decisions-and-actions.md`. When pulling decisions and actions from a transcript or notes, with a tested extraction sketch.
- `meeting-notes/notes-and-follow-ups.md`. When writing the notes, the follow-up to attendees, the internal summary or proposed tracker updates.
- `meeting-notes/decision-logs.md`. When recording decisions, checking past ones or finding overdue actions.
- `meeting-notes/meeting-behavior-analysis.md`. Only when asked how someone comes across in meetings.

## When to use

- Use it to judge whether a meeting should happen, to write an agenda or pre-read, to write notes or minutes from a transcript or rough notes, to pull out action items, to draft the follow-up, and to review how someone comes across in their meetings.
- The follow-up email's wording is `work-writing`. Turning actions into a project plan is `write-plan`. A status update that needs no meeting is `work-writing`.

## Before the meeting

1. Gate it. Name the decision the meeting will make and what happens if it is not made this week. If the honest answer is "share an update" or "sync", recommend a written update to the same people instead, and stop. If there is a decision but no agenda or no owner, say the meeting is not ready and name the gap. When asked about cost, give attendees times minutes times an hourly rate, plus about 23 minutes of refocus time per person.
2. Invite only the people needed to make the decision. Everyone else gets the notes.
3. Build the agenda. Each item is a question with a desired outcome that starts with a verb (decide, choose, approve, agree, review), a time box and one owner. Decide, choose and approve items go first. Inform items move to the pre-read. Keep the last five minutes for reading every action aloud. If the items do not fit the length, cut or split them, never stretch the meeting. If the decision is made early, end early.
4. Write the pre-read. Two or three lines of background, the decision required with its deadline and who it affects, the options with pros, cons, cost and risk (including doing nothing), the criteria, a recommendation if there is one, and links to earlier notes and to open actions from the last meeting. Send it early enough to be read.
5. Pick the template for the type of meeting.
   - Decision. Question, options, criteria, decision, rationale, owner, date.
   - Status. Progress, plans, blockers, with numbers against plan.
   - Planning. Goal, capacity, commitments, risks.
   - Retrospective. What to keep, what to stop, what to start, each change with an owner.
   - One to one. Topics from both people, feedback both ways, carry-over items, actions for each.
   - Brainstorm. The problem, the ideas without judgment, then a short list and next steps.

## After the meeting

1. Read the whole transcript or set of notes before writing anything. For a long one, read in chunks and keep a running inventory.
2. Take inventory. Meeting name, date, attendees and who was absent, length, the source format, and whether speakers are labeled. Without speaker labels, say that you cannot attribute statements to people.
3. Pull out decisions. A decision is an explicit choice, such as "we will go with B". Record each with a one-line reason and who made it. "Leaning toward", "probably" and "let us think about it" are not decisions. They go under open questions. If a decision changed later in the meeting, record the final one.
4. Pull out actions. An action is an explicit commitment such as "Sam will send the draft by Friday", a checkbox, or a line marked as an action or to-do. Write each as owner, task starting with a verb, and due date as said. Wishes such as "we should look at pricing" are not actions. List them as open questions or leave them out.
5. Resolve each action's gaps honestly. Two owners named means flag it, or keep the one named as driver. No owner means flag it as owner missing. No date means flag it as date missing. Never invent an owner or a date, even when nobody is there to ask. The flags stay visible in the notes.
6. Pull out open questions with who will answer them, risks and blockers, items parked for later, and every number and date mentioned.
7. Check each extracted item against the source. Find the line it came from. Spell names as the attendee list does. Copy numbers exactly. Convert relative dates such as "next Friday" to a calendar date using the meeting date, and keep the original words when the conversion is uncertain.
8. Write the notes in the shape below and the follow-up message with the actions at the top.
9. Put the actions where the team tracks work. The next meeting starts from the open actions.

## Notes shape

- Title with the meeting name and date. Attendees, and absent people if it matters.
- Summary in two or three lines. What was decided and what happens next.
- Decisions, each with its reason and who made it.
- Action items, one per line. Owner, task, due date, and a flag when one is missing.
- Open questions, each with who answers and by when.
- Notes by topic, only for detail someone will need later.
- A last line with counts. Actions in total, with owner and date, missing an owner, missing a date.

## Reviewing how someone comes across

Use this only when asked to analyze meeting behavior. The full method, report shape and edge cases are in `meeting-notes/meeting-behavior-analysis.md`.

- Per speaker, share of words, number of turns, and the longest uninterrupted stretch.
- Flags. One person over about 60 percent of words in a group meeting. A facilitator under about 15 percent. Someone who never speaks. Interrupting others far more than being interrupted.
- Hedging and avoidance, each with the quote, two turns of context, a severity, and a more direct rewrite. Hedges are normal in brainstorming and a problem in decisions.
- Filler words matter only above about three per hundred words.
- Questions sorted as open, clarifying, building on others, closed, or leading.
- Facilitation. Whether decisions were stated out loud with an owner and date, and whether off-topic items were parked.
- Every finding cites a quote and a timestamp. Weigh speaking share by role. One meeting is a snapshot, so claim a pattern only across three or more.

## Cases to cover

- No speaker labels. Say per-person attribution is not possible and keep actions unassigned unless the text names the owner.
- Speakers mislabeled by the transcription. Cross-check against context before attributing a commitment.
- Transcription errors on names and numbers, such as fifteen and fifty. Mark doubtful ones instead of choosing.
- Relative dates and time zones for deadlines across regions.
- An action given to someone who was not there. Flag that they need to be told.
- A decision reversed later in the same meeting. Record the final one.
- Jokes and sarcasm. Do not turn them into commitments.
- Sensitive matter such as personnel, legal or security. Leave it out of widely shared notes and flag it for the organizer.
- Last meeting's actions came up. Record their status.
- Nothing was decided. Say so plainly instead of dressing up discussion as decisions.
- Several languages in one transcript. Keep quotes in their original language.
- A partial recording. Say which part the notes cover.

## Red flags

- "They clearly meant Alex would do it." Flag it as owner missing unless the text says so.
- "I will put next week as the due date." Flag it as date missing.
- "We should improve onboarding" listed as an action. Move it to open questions.
- "Let me capture the whole discussion." Capture decisions, actions and questions. Add topic detail only if someone needs it later.
- "Close enough on the figure." Copy it from the transcript.
- An agenda item that is a noun such as "Roadmap". Rewrite it as a question with an outcome.
- A status-only meeting on the calendar. Suggest the written update.
- "I will send the invite for them." Output text the user sends. Never send anything yourself unless asked.

## Check

- Every decision and action traces to a line in the source. Keep the quote or timestamp in your working notes.
- The counts line adds up, and every missing owner or date is flagged.
- Names match the attendee list and numbers match the source.
- The summary reads in under a minute, with actions at the top of the follow-up.
- Nothing in the notes was not said.
