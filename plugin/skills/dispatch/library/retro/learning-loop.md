# Closing the learning loop

How to store each solved problem's lesson in a short fixed schema and have planning, review and debugging read it back before the next piece of work, so the same mistake is not paid for twice.

Keywords: learning loop, compound learning, closed loop, lessons learned, solved problem, lesson record, lesson schema, front matter, docs/lessons, docs/solutions, prior lessons, read back, planning research, review context, recurrence, repeat mistake, stale lesson, retire_when, confidence, 학습 루프, 교훈 기록, 해결 사례, 재발 방지, 사전 교훈, 계획 단계 참고, 리뷰 단계 참고, 지식 축적

A store that nobody reads is a diary. The loop has four parts, and it fails if any one is missing. Capture when a problem is solved. Write the lesson in a small fixed shape that can be searched. Read it back at fixed points, before planning, before review and at the start of debugging. Then check that it was read and that it stopped the repeat.

How this fits with the other files. [learnings-store.md](learnings-store.md) keeps one-line insights as JSON lines. This file keeps solved problems, with symptoms, cause and fix, and defines the read-back that serves both. [fix-levels.md](fix-levels.md) decides when a lesson should become a check instead of a note.

## 1. When to capture

Capture when finished, checked work showed that something you believed was false. Typical moments are an approach that failed before the one that worked, a genuine bug that review turned up, an assumption or a document that proved wrong, an environment quirk that cost time, and a correction the user made (found with [session-harvest.md](session-harvest.md)). A task that ran smoothly from the start teaches little, so it gets no record.

Ask one question before writing. Picture a later agent that has only today's code and none of this session. Would it fall into the same trap or spend the same hours digging? If the code, a test, a comment or a doc already makes it plain, write nothing and say where it already lives. A long struggle or a big diff is not by itself a reason to keep a lesson.

- Record only problems that are solved and verified. A guess goes in as an open question, not a lesson.
- One lesson per capture. A session with three lessons makes three records.
- When an existing lesson turned out wrong or incomplete, update it. A second record on the same problem splits the next search.

## 2. Choose the lightest form that prevents a second time

Go down this list and stop at the first option that would really prevent it.

1. A single path. Sometimes the slip happened only because the code offers two routes to the same result. Collapsing them to one is the true fix. That is a product code change, so hand it to the code's owner as a proposal.
2. A check. A test, lint rule or type that catches the defect. Trust it only once you have watched it go green on the code as it stands and red on a scratch copy where you planted the old mistake.
3. A reviewer standard. One line in the coding standards the reviewer reads, for a slip the author has to avoid and that shows up when someone reads the diff.
4. A lesson record. For knowledge no test or standard can hold, such as numbers you measured, options you ruled out and the reason the obvious fix does not work.

Once a check or standard exists, run the section 1 question again. Record a lesson only for the part the check or standard does not already protect, and point to that check or standard from the lesson. [fix-levels.md](fix-levels.md) has the wider ladder, with tools, pointers, skills and instruction lines among these steps.

## 3. The lesson record

One Markdown file per lesson. Find the folder the project already uses first (search for `docs/solutions`, `docs/lessons` or `learnings`). With none, use `docs/lessons/<area>/<date>-<short-name>.md`. The front matter is the part that gets searched and read back, so keep it short and in the words people will type.

| Field | Needed | What goes in it |
|---|---|---|
| `title` | always | The problem or the guidance in one line, in the words someone would search for |
| `date` | always | `YYYY-MM-DD` |
| `area` | always | The module or area. Reuse the spelling existing lessons use for it rather than coining a synonym |
| `kind` | always | `bug` for a defect diagnosed and fixed, `practice` for a pattern, decision, convention or workflow |
| `symptoms` | bug | One to five things you can observe, with error text verbatim |
| `root_cause` | bug | The cause in one line |
| `fix` | bug | What changed and where |
| `applies_when` | practice | One to five situations phrased as tasks, such as writing a migration or adding a test file |
| `tags` | always | Up to eight lower-case, hyphenated search words, in every language the team searches in |
| `evidence` | always | The commit, pull request, test or transcript line that proves it |
| `confidence` | always | 1 to 10, scored as in [learnings-store.md](learnings-store.md). A user-stated preference is 10, verified in code 8 or 9, an inference 4 or 5 |
| `source` | always | `observed`, `user-stated` or `inferred` |
| `retire_when` | rarely | Only when the lesson holds because of something outside the repo, such as an open upstream bug or a tool version, with how to check it |
| `status` | when stale | `stale` with a `stale_reason`, written when a later recheck failed to show that the lesson is still true |

Quote a list item in double quotes when it starts with a character YAML treats as special, such as `@`, a backtick or `*`, or when it contains a colon followed by a space. Checked with PyYAML 6 on 2026-12-12, the first kind makes the parser reject the file, and the second is worse, because `[TypeError: x is undefined]` loads quietly as a key and value instead of the error text.

The body, kept under about 60 lines, has five short parts. The problem, what did not work and why, what worked, why it works, and the prevention (the check or standard written, or the one proposed).

An example, from this skill set's own benchmark.

```markdown
---
title: Benchmark tasks that every arm passes prove nothing about a skill
date: 2026-12-11
area: evaluation
kind: practice
applies_when: ["measuring a skill or prompt change", "choosing benchmark tasks", "reading a with and without result"]
tags: [benchmark, eval, ceiling, headroom, discriminating-checks, 벤치마크]
evidence: bench/results/2026-12-11T14-39-28.json, 15 checks, 0 discriminating
confidence: 9
source: observed
---
Problem. Two code tasks chosen as hard gave full marks to all three arms.
What did not work. Reading the tie as "skills are harmless and help".
What worked. Running the bare arm first and keeping only tasks it fails.
Why. A check every arm passes adds the same to each side and hides the gap.
Prevention. A headroom step and a discrimination filter before any comparison.
```

## 4. Read it back at fixed points

| Moment | Search with | Use the matches as |
|---|---|---|
| Before writing a plan | The plan's areas, concepts, the decisions under consideration, the approach | Constraints and known traps in the plan, each cited |
| Before reviewing a diff | The areas of the changed paths and the kinds of change | Review context, meaning known risks, regression traps and missing-test patterns. A past risk becomes a finding only when the diff itself shows it |
| At the start of debugging | The symptoms and the exact error text | Prior causes to test first |
| During a retro | The areas where things went wrong | Evidence of a repeat, see section 5 |

Search front matter first, then bodies.

1. Pull keywords from the task. Module and area names, technical terms, error words, concepts, decisions being weighed, and synonyms people use for them.
2. Search the front matter fields case-insensitively, several searches at once, for `title`, `tags`, `applies_when`, `area` and `symptoms`. Collect the matching files. Over about 25, narrow with more specific words. Under 3, search the bodies too.
3. Read only the front matter of the candidates, about the first 30 lines. Rank an area match plus a tag or `applies_when` match as strong, a symptom match as strong for a bug, and a title-only match as weak. Show stale lessons with their reason rather than hiding them.
4. Read the full body of the strong matches only.
5. Write the result into the plan or review. "Prior lesson applied: <title> (<path>, <date>, confidence N), changed step 3 to use the shared test pool." When nothing matched, write "no prior lessons matched <keywords>", so the reader can see the search ran.

This script does steps 2 and 3 over a lessons folder. It ran on Node 24 on 2026-12-12 against three sample lessons. A search for `benchmark eval skill` ranked the benchmark lesson first, a search for `database "integration tests" cache` ranked the database lesson first and showed the cache lesson marked stale, and `kubernetes` printed no matching lessons.

```js
// node find-lessons.mjs <lessons folder> <word> [word ...]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const [root, ...words] = process.argv.slice(2);
const weights = { title: 3, tags: 3, applies_when: 3, area: 2, symptoms: 2, root_cause: 1 };
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : []; });
const hits = [];
for (const file of walk(root)) {
  const m = readFileSync(file, 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---/);
  if (!m) continue;
  const fields = Object.fromEntries(m[1].split('\n').map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2].toLowerCase()]));
  let score = 0;
  for (const [field, w] of Object.entries(weights))
    for (const word of words) if ((fields[field] || '').includes(word.toLowerCase())) score += w;
  if (score) hits.push({ score, file, title: fields.title, date: fields.date, status: fields.status || 'active' });
}
hits.sort((a, b) => b.score - a.score);
for (const h of hits.slice(0, 10)) console.log(`${h.score}  ${h.status === 'stale' ? '[stale] ' : ''}${h.date}  ${h.title}  ${h.file}`);
if (!hits.length) console.log('no matching lessons');
```

It reads one-line front matter fields only. A list written over several lines is missed, so keep `tags`, `symptoms` and `applies_when` on one line in brackets, as in the example.

## 5. Close the loop

- Watch for repeats. When a new problem strongly matches an existing lesson, the written note failed. Either nobody searched for it or nobody trusted it. Move it up the ladder. Try a check first, then a reviewer standard, and cut the lesson down to what the stronger form cannot hold. Count the repeats in the lesson's body.
- Move confidence with evidence. Raise it when the lesson was applied and held. Lower it when the user corrects it or new evidence contradicts it. Age alone is a reason to re-check, never to delete.
- Keep scope. A lesson about this codebase stays in this project. One that shows up in two or more projects, user-stated or verified in each, can move to the user's global notes. A code fact copied across clients' projects can leak one client's details into another's work.
- Refresh now and then, or when a search keeps surfacing doubtful hits. Check that the files a lesson names still exist, that the fix is still in the code, and whether its `retire_when` condition has passed. Mark a lesson stale with the reason when unsure, merge lessons that overlap, and delete only what is plainly wrong. The pruning steps are in [lesson-pruning.md](lesson-pruning.md).
- Check that the loop is read. In [session-forensics.md](session-forensics.md), look for a search over the lessons folder before the first edit of a planning or review session. A store that is never searched needs a step in the plan template or the review procedure, not a longer lesson.

## Headless runs

- Capture when the section 1 question says a later agent would repeat the mistake. Write the lesson file, since it is local and easy to undo, and do not commit it.
- Do not edit instruction files or shared standards. Propose those in the report with the evidence.
- At planning and review, always run the search and record the result line, matched or not.

## Common mistakes

- Writing a lesson for work that went to plan, which buries the real ones.
- A record with no symptoms or `applies_when`, which no search will ever reach.
- A new synonym for an area that already has a name, which splits the search.
- Treating a matched lesson as a finding against a diff that does not show the problem.
- Keeping a note after the same problem came back, instead of turning it into a check.
- Copying a long write-up into the record. The record holds what is needed to recognize and avoid the problem, with a link to the rest.

## Related

- [learnings-store.md](learnings-store.md), learnings, confidence, prune. One-line insights read back the same way.
- [fix-levels.md](fix-levels.md), check, reviewer standard. Choosing a stronger form than a note.
- [session-harvest.md](session-harvest.md), corrections, lessons learned. Where many lessons are first found.
- [session-forensics.md](session-forensics.md), trace, read back. Proving the store was searched.
- [measuring-a-skill-change.md](measuring-a-skill-change.md), benchmark, headroom. The source of the example lesson.
- [lesson-writing.md](lesson-writing.md), rule wording, duplicates. When a lesson becomes a written rule.
- [lesson-pruning.md](lesson-pruning.md), stale, prune. Keeping the store small and true.
- [../write-plan/research-before-planning.md](../write-plan/research-before-planning.md), planning research. Where the planning read-back happens.
- [../code-review/review-procedure.md](../code-review/review-procedure.md), review context. Where the review read-back happens.
- [../root-cause.md](../root-cause.md), debugging, symptoms. Searching prior causes before forming a hypothesis.
- [../research/knowledge-capture.md](../research/knowledge-capture.md), knowledge base. Turning findings into pages people can find.
