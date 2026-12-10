# Should this be a meeting

Decides whether a meeting should exist at all, prices it, and turns a failed gate into a written update instead.

Keywords: should this be a meeting, meeting cost, meeting gate, async update, cancel meeting, recurring meeting audit, meeting calculator, refocus time, too many meetings, status meeting, memo instead of meeting, 회의 필요 여부, 회의 비용, 회의 줄이기, 비동기 공유, 정기 회의 정리, 서면 보고

## Why the gate comes first

A meeting is a purchase. Six people for an hour at a loaded rate of 90 per hour is a 540 bill before anyone counts lost focus, yet it is approved with one calendar click. Research on meetings keeps finding the same thing. Most of the value or waste is decided before the meeting starts, by whether it should exist, who is invited and what the agenda demands. Teams that deleted recurring meetings in bulk and showed a cost on every invite saw people decline meetings they would have accepted. The number only changes behavior when it arrives before the commitment.

## The three checks

Run these before writing an agenda or sending an invite. If the decision to be made is unstated, ask one question to get it. With nobody to ask, read the request for a decision and state the reading you used.

1. A decision. Name the specific decision the meeting will make, and what happens if it is not made this week. A meeting with no decision is a status update in a meeting's clothes.
2. An agenda. Topics written as questions with a desired outcome (see `agendas-and-pre-reads.md`). The gate only checks that one exists. The agenda rules check its quality.
3. An owner. One named person who runs the timeboxes, owns the closing recap and chases the actions afterwards. A meeting nobody owns produces notes nobody reads.

## The verdict

Give one of three verdicts. A score from 0 to 100 invites haggling. Three verdicts with hard edges do not.

| Verdict | When | What you hand over |
|---|---|---|
| Async | No decision. The honest purpose is "share an update", "align" or "sync". | A memo or thread outline for the same people. Stop here. Do not build an agenda anyway. |
| Not ready | A real decision exists, but the agenda or the owner is missing. | The named gap, such as "no owner for the meeting" or "the pricing topic has no desired outcome". |
| Meet | Decision, agenda and owner are all present. | The total cost and the cost per minute, then the agenda. |

An async verdict is a good result, not a failure. It saves the whole cost.

If the same meeting comes back not ready twice on the same gap, hand the gap to the person and stop. Never invent an owner to get past the gate. If the person says "just book it", give the cost line once and then do what they asked. It is their calendar.

## Pricing a meeting

Direct cost is attendees times length in hours times the average loaded hourly rate. Use 90 per hour when nobody gives a rate, and say so.

Refocus cost adds the time people need to get back into focused work after an interruption. Research on interrupted work measured about 23 minutes on average. Add 23 minutes per attendee at the same rate. It is a deliberately low estimate (one refocus, not two), and it often doubles the price of a short meeting.

Worked example. Six people, 45 minutes, 90 per hour.

- Direct cost. 6 times 0.75 hours times 90 is 405.
- Refocus cost. 6 times 23 minutes is 138 minutes, which is 2.3 hours, times 90 is 207.
- Total 612. Per minute of meeting, 612 divided by 45 is 13.60.

Say the cost per minute next to the agenda, so each timebox gets budgeted like money. A 15-minute topic in this meeting costs 204.

Survey figures about meeting waste vary a lot (managers in some studies spend over 20 hours a week in meetings, and attendees rate roughly half of meeting time as ineffective). Use them only as background, never as a number in someone's report, unless you cite the study.

## Who to invite

- Invite only the people needed to make the decision. Everyone else gets the notes.
- When asked whether the cost is worth it, ask the person to read the total as an invoice for the decision. If they would not pay it, cut attendees or minutes until they would.
- A large audience is a sign the meeting is really an announcement. Announcements go in writing (see `work-writing`).

## When the verdict is async

Write the outline of the update that replaces the meeting. Keep it to the parts of the planned meeting that carried information.

1. One line on why it is written instead of met.
2. What changed since last time, with numbers against plan.
3. What is coming next.
4. Blockers, each with what is needed and from whom.
5. The one question, if any, that needs replies, with a reply-by date.

The update's wording is `work-writing`.

## Auditing recurring meetings

Apply the same checks to each recurring series.

- What decision did the last three instances make? If none, propose converting it to a written update or cancelling it.
- Who has not spoken in the last three instances? They probably only need the notes.
- Does the length match the agenda, or does the agenda grow to fill the slot? Work expands to fill the time given, so shorten the slot.
- Does a status-only standing meeting repeat what a tracker already shows? Point people at the tracker.

## Fillable gate worksheet

Fill this in before sending the invite. A line you cannot fill means the meeting is not ready.

```
1. Decision this meeting will make:
   What happens if it is not made this week:
   (If this says "share an update", "align" or "sync", stop and write the update.)

2. Price
   Attendees (only those needed to decide):
   Length in minutes:
   Average loaded hourly rate (90 if unsure):
   Include 23-minute refocus per attendee (y/n):
   Total cost:
   Would you pay this as an invoice for the decision above?

3. Meeting owner (runs timeboxes, owns the recap, chases actions):

4. Agenda (outcome starts with a verb; decide, choose and approve go first)
   | Topic | Desired outcome | Minutes | Topic owner |
   Timebox check: topics + 5 minute recap <= meeting length?

5. Pre-read: documents, sent by whom, by when

6. Commitments for the room
   [ ] End with the actions recap, every action read aloud with owner and date
   [ ] Actions without an owner get one before anyone leaves
   [ ] Notes and the action list go out the same day
   [ ] If the decision is made early, end early

Verdict: Async / Not ready / Meet
```

## Never send

Output is text the person sends. Never send invites, emails or messages, and never book a calendar slot, unless the person asked for that action in so many words.

## Common mistakes

- Building an agenda before the gate passed.
- Accepting "alignment" as a decision. Ask what will be different after the meeting.
- Inventing an owner so the gate passes.
- Quoting a survey statistic as if it were the person's own data.
- Treating an async verdict as a failure and booking the meeting anyway.

## Related

- [agendas-and-pre-reads.md](agendas-and-pre-reads.md) - agenda, timebox. The next step once the verdict is meet.
- [meeting-templates.md](meeting-templates.md) - status meeting. The status template is the shape the async update replaces.
- [running-the-meeting.md](running-the-meeting.md) - meeting owner. What the owner does once the meeting happens.
- [decision-and-board-meetings.md](decision-and-board-meetings.md) - decision meeting. The fullest case of a meeting that passes the gate.
- [../work-writing/status-updates.md](../work-writing/status-updates.md) - status update. Writing the update that replaces a status meeting.
