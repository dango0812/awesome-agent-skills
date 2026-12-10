# Writing a lesson down

How to turn an approved candidate into one clear rule with its reason, get the user's approval in a way that cannot be misread, and write it so a failed write leaves nothing half done.

Keywords: write a rule, lesson, rule wording, positive rule, reason, inferred reason, duplicate rule, conflicting rule, approval, consent, numbered list, choice id, decisions log, dated comment, atomic write, write all or none, 규칙 작성, 교훈 기록, 승인, 중복 규칙, 충돌 규칙, 결정 기록, 원자적 쓰기

## 1. Word the rule

1. Pick the narrowest class that would have prevented the next mistake. "Toolbar icon buttons use the outline icon set" is right. "Fix the share button" is too narrow, since it is one instance. "Use outline icons everywhere" is too wide, since the user never said that.
2. State the target behavior in the positive, under a short name. A ban alone pulls attention to the banned thing. Keep a ban only as a hard guardrail, and pair it with what to do instead.
3. Give the reason, in the user's words when they gave one. When they did not, write the reason you infer, mark it inferred, and ask them to confirm or correct it. A rule is never written with an unconfirmed inferred reason.
4. A preference the user stated goes in as they said it, with the date.
5. One lesson, one line. What to do, when, and why.
6. Make vague words concrete. "Keep spacing consistent" becomes a number.
7. Record the source and how sure you are. A preference the user stated is certain. Something you observed and verified is strong. An inference is weak and is marked as such. See `learnings-store.md` for the scale.

## 2. Check what already exists

Search the target file for a rule on the same subject before adding one.

- A duplicate is dropped, or it becomes a sharper rewrite of the old line in place.
- A conflict shows both rules and asks which wins. Never keep both.
- A later decision that contradicts an old rule means the old rule goes, with a note of the change.

## 3. Show the list and stop

Proposing and writing happen in separate turns. A request such as "write the rules into the file" asks for the process, not approval of rules nobody has seen yet. The turn that drafts the list ends with the list.

1. Make a choice id once per list, a short tag plus four random hex characters, such as `rules-7f3a`. It keeps replies to different lists from colliding.
2. Number every item from 1. For each show the rule, the reason, where it goes (file and section), the evidence (quote or diff), and any check that could enforce it instead or as well.
3. Then the skipped items, then the blind-spot line from `session-harvest.md`.
4. End with the reply line, choice id first.

   ```
   Reply: rules-7f3a: all | rules-7f3a: 1 3 4 | rules-7f3a: none
   To change a rule, reply with its number and your wording: rules-7f3a: 2 "<wording>"
   ```

5. A conflict item lists its own options, such as `5A` or `5B`. Mark one as recommended. "all" takes the recommended option.
6. When there are four items or fewer and the tool offers a multiple-choice question, that works too, with the same numbers and choice id.
7. Wait. Only an answer that names items approves them. Never infer approval, and never treat silence as approval. Approving an item confirms the reason shown with it, inferred or not.
8. Any instruction file line the rules need, such as a pointer telling agents to read a standards file, goes into the list as its own item, shown as the exact diff with the file, the position and the line.

In a headless run, there is nobody to approve. Write the list as a proposal in the report with a recommended choice, and write nothing to shared files.

## 4. Write all of it or none of it

Approved items are written together, and nothing lands until the new text passes its check.

1. Copy the target file to a private temporary folder and record a checksum of the original.
2. Edit only the copy. Add each rule to its section, creating the section if needed. Above each new or changed rule put a short dated comment with the user's words, such as `<!-- 2026-11-30: "too much padding on cards" -->`. If the file keeps a decisions log, add one row per rule with the date, the rule and the reason. A sharper rewrite, a merge or a removal edits the lines in place, with the same dated comment above what remains and a log row saying what changed. Leave every other line exactly as it was.
3. Check the copy. Run the file's format checker if the project has one, and confirm the copy is not empty.
4. Compare the original's checksum with the one you recorded. If someone changed the file meanwhile, stop, make a fresh copy and redo the edits on it.
5. Replace the original only when the check passed. Write the new text to a fresh file in the same folder, keeping the original's permissions, then rename it over the original. A rename within one folder is a single step, so a reader never sees half a file.
6. If the check fails, say which edit broke it, offer to fix the copy and rerun, and write nothing else.
7. Only after the main file is written, apply the approved instruction file diff exactly as shown, and record each rule in the learnings store. If recording fails, the file stays written. Name the rules that did not record and offer to retry.
8. Remove the temporary folder. Report what was written and where, plus any follow-up checks the user may want to add.

## 5. Where the story goes

The incident behind the rule belongs in the commit message, not in the rule. The rule stays one line. The commit says what happened, which moment in the record it came from, and why this level was chosen.

## Related

- [session-harvest.md](session-harvest.md), shares corrections and evidence. Where the candidates come from.
- [fix-levels.md](fix-levels.md), shares instruction file. Decides whether a rule is the right fix at all.
- [design-taste.md](design-taste.md), shares decisions log and dated comment. The same flow applied to a design rules file.
- [learnings-store.md](learnings-store.md), shares confidence and source. The record kept for each rule.
- [lesson-pruning.md](lesson-pruning.md), shares duplicate rule. Cleaning up the rules once they pile up.
- [writing-for-agents.md](writing-for-agents.md), shares positive rule. The wording rules for anything an agent reads.
- [../handoff/compress-notes.md](../handoff/compress-notes.md), shares instruction file. Shortening a file without losing a rule.
