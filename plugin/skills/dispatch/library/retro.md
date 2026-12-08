# retro

Turns mistakes into lasting improvements.

## Core

- A lesson that is not written where the next session reads it is lost.
- List the corrections the user gave, the wrong assumptions and the time sinks.
- Fix each at the strongest level that fits. A check, then a tool, then a skill, then a line in the instruction file.
- One lesson, one line, saying what to do and when.
- Show the user the proposed changes before writing to shared files.

## 1. Collect

Go through the session and list these.

- Corrections the user gave, in their words. Repeated ones first.
- Wrong assumptions, and where each came from.
- Time sinks. Files that were hard to find, commands that failed, work done twice.
- What worked and is worth repeating.

## 2. Find the fix at the right level

For each item, ask what would have prevented it. Prefer the strongest level that fits.

1. An automated check. A test, a lint rule, a type, a pre-commit hook.
2. A tool or a data source. A script, logs the agent can read, a test database.
3. A skill. A procedure that loads only when it applies.
4. A line in AGENTS.md or CLAUDE.md. The last resort, because every session pays for it.

## 3. Write it

- One lesson, one line. What to do and when. State the action to take instead of a list of things to avoid.
- Date it and point at the commit or file it came from.
- A preference of the user goes in exactly as they said it.
- Update or delete the old entry instead of adding a second one that disagrees.

## 4. Prune

Remove entries that point at files that no longer exist, that a check now enforces, or that never change behavior.

## Writing a skill

- The description decides whether the skill loads. Say what it does and when to use it, in the words a user would type.
- Keep the body short. Steps in order, each with a clear point where it is done. Move long reference material to a separate file and link it.
- Test it the way you test code. Run the task without the skill and watch it go wrong, add the skill, run again, close the gaps.

Show the user the proposed changes before writing to shared files.
