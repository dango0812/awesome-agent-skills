# Extracting decisions and actions

Pulls decisions, owned and dated actions, open questions and commitments out of a transcript or raw notes, and flags every gap instead of filling it.

Keywords: action items, action item extraction, todo, to-do, next steps, decisions, owner, due date, deadline, orphan action, commitments, who owes what, raci, smart, 액션 아이템, 할 일 추출, 후속 조치, 결정 사항, 담당자, 마감일, 기한, 누가 무엇을

## The output of a meeting is its actions

The discussion, the slides and even the decision are not the output. The output is the set of committed next actions that exist afterwards. A meeting that ends without owned, dated actions used its budget and produced a feeling.

Why owner and date matter, briefly.

- Outcomes do not get done. Next actions do. "Handle the pricing situation" is a project. "Maria sends the pricing one-pager by Friday" is an action. The test is what the next visible step is and who takes it.
- Two owners means zero owners. Each can assume the other has it. This is the single accountable person in RACI and DACI.
- An undated commitment cannot be late, so it never becomes urgent, so it loses to everything that can. Time-bound is one of the original SMART criteria.
- Research on implementation intentions finds that plans naming who, when and how get acted on far more often than equally sincere vague goals. An action with an owner and a date is such a plan. One without is a wish.

## Procedure

1. Read the whole source first. For a long transcript, read in chunks and keep a running inventory. Check the transcript itself first (see `transcripts-and-transcription.md`).
2. Note the meeting facts. Name, date, attendees, absent people, length, source format, whether speakers are labeled.
3. Pull decisions. A decision is an explicit choice, such as "we will go with B" or "approved". Record each with a one-line reason and who made it. "Leaning toward", "probably", "let us think about it" and "sounds good" with no choice named are not decisions. They go under open questions. If a decision changed later in the meeting, record only the final one, and mention the change if it matters.
4. Pull actions. An action is an explicit commitment.
   - A checkbox line, such as "- [ ] Maria to update the pricing page by 14 March".
   - A tagged line starting with `ACTION:`, `TODO:` or `AI:` (action item).
   - "@name will ..." or "Name will ... by date" or "Name to ...".
   - A spoken commitment, such as "I will send the draft by Friday" from a labeled speaker.
   Write each as owner, then a task starting with a verb, then the due date as said.
5. Leave out wishes. "We should look at pricing", "someone should", "the team agreed onboarding matters" are not actions. List them as open questions or leave them out. Promoting sentiment to a checklist turns vagueness into false progress.
6. Resolve gaps honestly.
   - No owner. Flag it as owner missing (an orphan). Group orphans under "unassigned" so they get claimed while people still remember.
   - Two owners. Flag it, or keep the person named as driver and list the other as helping.
   - No date. Flag it as date missing.
   - Never invent an owner or a date, even when nobody can be asked. A name typed by an agent is not a commitment. The flags stay visible.
7. Pull everything else that matters later. Open questions with who will answer and by when, risks and blockers, parked items, dependencies between actions, and every number and date said.
8. Separate commitments by side when there are two sides (a customer call, a vendor call). Our commitments, their commitments, and external actions such as outside counsel or a partner. Also note follow-up meetings that need booking.
9. Check each item against the source. Find the line or timestamp it came from and keep it in your working notes. Spell names as the attendee list does. Copy numbers exactly.
10. Convert relative dates. "Next Friday" becomes a calendar date computed from the meeting date, not today's date. Keep the original words beside it when the conversion is uncertain, and add a time zone when people span zones.
11. Count. Total actions, how many have an owner and a date, how many miss an owner, how many miss a date.

If nothing was decided and nothing was committed, say so plainly. Do not dress discussion up as decisions or invent a checklist. Ask, or note for next time, whether the meeting should have been held (see `meeting-gate-and-cost.md`).

## Pattern-based extraction

Fixed patterns make extraction auditable. Anyone can look at a line and know whether it will be picked up, and teams learn to write `ACTION: @sam send the draft by Friday` so nothing is lost. Judgment still applies to spoken commitments in transcripts, but every item must trace to a line.

This Python sketch extracts actions from notes with checkboxes, tagged lines and "Name will" lines, and flags orphans and missing dates (tested with Python 3.12). It is a starting point. Read the source for spoken commitments it cannot see.

```python
import re, sys

CHECKBOX = re.compile(r'^\s*[-*]\s*\[( |x|X)\]\s*(.+)$')
TAGGED = re.compile(r'^\s*(?:ACTION|TODO|AI)\s*:\s*(.+)$', re.I)
WILL = re.compile(r'^\s*@?([A-Z][a-z]+|@\w+)\s+(?:will|to)\s+(.+)$')
OWNER_AT = re.compile(r'@(\w+)')
OWNER_NAME = re.compile(r'^([A-Z][a-z]+)\s+(?:will|to)\b')
DUE = re.compile(r'\b(?:by|due|before)\s+([A-Z][a-z]+day|\d{4}-\d{2}-\d{2}|[A-Z][a-z]{2,8}\s+\d{1,2})\b')

items = []
for line in open(sys.argv[1], encoding='utf-8'):
    box = CHECKBOX.match(line)
    m = box or TAGGED.match(line) or WILL.match(line)
    if not m:
        continue
    text = box.group(2).strip() if box else line.strip()
    done = bool(box) and box.group(1).lower() == 'x'
    owner = (OWNER_AT.search(text) or OWNER_NAME.search(text) or [None, None])[1]
    due = DUE.search(text)
    items.append((owner, text, due.group(1) if due else None, done))

open_items = [i for i in items if not i[3]]
for owner, text, due, _ in open_items:
    flags = ([] if owner else ['OWNER MISSING']) + ([] if due else ['DATE MISSING'])
    print(f"- [ ] {owner or '(unassigned)'}: {text}" + (f" (due {due})" if due else '') + (f"  [{', '.join(flags)}]" if flags else ''))
orphans = sum(1 for i in open_items if not i[0])
nodue = sum(1 for i in open_items if not i[2])
print(f"{len(open_items)} open actions, {len(open_items) - orphans} with an owner, {orphans} missing an owner, {nodue} missing a date")
```

Given these notes,

```
- [ ] Maria to update the pricing page by 2026-03-14
ACTION: @sam send the draft by Friday
TODO: check churn numbers
Alex will review the contract
We should think about onboarding
- [x] Priya shared the deck
```

it prints four open actions. Maria with a date, Sam with "Friday", "check churn numbers" missing an owner and a date, and Alex missing a date. "We should think about onboarding" is correctly not an action, and Priya's checked item is already done. "Friday" still needs converting to a calendar date from the meeting date.

## Writing an action well

- Specific. "Send the redline of section 4.2 to their counsel", not "follow up on contract".
- One owner, a person, never a team or "everyone".
- A real date. "Soon" and "ASAP" become a date or a flag.
- Dependencies named. "After finance confirms the budget (action 3)".
- A priority when the list is long. High, medium, low.

## Tracking afterwards

- High priority items. Check daily until done.
- Medium. Check at the next team sync or weekly review.
- Low. Check at the next scheduled meeting or monthly review.
- Overdue. Raise with the owner, then their manager if needed, and bring it up at the next relevant meeting.
- Mark done items with the date and a one-line result instead of deleting them. The history is the record.
- The next meeting opens with the open list from this one.

## Checks

- Every decision and action traces to a line or timestamp in the source.
- Every missing owner or date is flagged, and the counts add up.
- No action was invented from a wish, a joke or sarcasm.
- Names match the attendee list and numbers match the source.
- Relative dates were converted from the meeting date.

## Related

- [transcripts-and-transcription.md](transcripts-and-transcription.md) - transcript. Check the transcript before extracting from it.
- [notes-and-follow-ups.md](notes-and-follow-ups.md) - action items, follow-up. Where the extracted items go.
- [decision-logs.md](decision-logs.md) - decisions. Recording decisions so they are not reopened.
- [running-the-meeting.md](running-the-meeting.md) - actions recap. Getting owners and dates said out loud in the meeting.
- [../write-plan/task-breakdown-and-sizing.md](../write-plan/task-breakdown-and-sizing.md) - action items, tasks. Turning actions into a sized plan.
