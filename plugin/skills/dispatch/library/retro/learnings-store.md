# Keeping a learnings store

How to record discoveries that should outlive the session, what each record holds, how confidence is scored, how to search and apply old learnings, and how to prune stale or conflicting ones.

Keywords: learnings, project learnings, memory, knowledge base, lessons store, jsonl, insight, confidence score, source, pattern, pitfall, preference, architecture, staleness, prune learnings, cross-project, show learnings, what have we learned, 학습 기록, 프로젝트 학습, 메모리, 지식 저장소, 신뢰도, 교훈 저장, 오래된 기록 정리

A learnings store is different from an instruction file. Instructions load every session and steer behavior. Learnings are looked up when relevant and inform judgment. A learning that proves to be a rule moves up the ladder in `fix-levels.md`.

## What earns a record

Record only real discoveries. The test is whether it would save time in a future session. Do not record the obvious, or what the user already knows. Good candidates are a pattern that was not obvious, a trap you fell into, a preference the user stated, a structural decision, a quirk of a library, or how this project's environment, tools or workflow behave.

## The record

One JSON object per line in a file per project, appended, never edited in place. JSON lines make appends safe and each line readable alone.

```json
{"ts":"2026-11-20","skill":"review","type":"pitfall","key":"db-pool-size","insight":"A pool size above 10 exhausts the test database, so tests share one pool","confidence":9,"source":"observed","files":["src/db.ts"]}
```

| Field | What goes in it |
|---|---|
| `ts` | The date it was recorded |
| `skill` | The kind of work that found it, such as review, retro, ship |
| `type` | pattern (an approach worth reusing), pitfall (what not to do, phrased with what to do instead), preference (the user stated it), architecture (a structural decision), tool (a library or framework insight), operational (the project's environment, commands or workflow) |
| `key` | A short kebab-case name. The same key and type later replaces the earlier entry |
| `insight` | One sentence, with the reason |
| `confidence` | 1 to 10, see below |
| `source` | observed (you found it in the code), user-stated (the user said it), inferred (your deduction), cross-model (two different models reached it on their own) |
| `files` | The paths it talks about. These make staleness checks possible, since a learning about a deleted file is suspect |

## Confidence

Be honest. A preference the user stated is 10. A pattern you observed and verified in the code is 8 or 9. Agreement between two independent models is strong but still checkable. An inference you are unsure of is 4 or 5, and stays marked inferred until confirmed.

Confidence is as of the date recorded. When the files a learning names have changed a lot since then, re-check it before leaning on it, and log a fresh entry with the result. Age alone is a reason to re-check, not to delete.

## Modes

| Request | Do |
|---|---|
| Show, the default | List the latest entries, about 20, grouped by type. If there are none, say so and that learnings are recorded as other work happens |
| Search | Match the user's words against keys and insights, about 20 results |
| Other projects | Include learnings from other projects on this machine, but only user-stated ones, since a preference travels and a code fact does not |
| Stats | Counts per type, source and confidence band, as a table |
| Export | A `## Project Learnings` section with a `### <Type>s` heading per type and lines `- **key**: insight (confidence: N/10)`. Show it. Write it into the instruction file only if the user asks |
| Add | Ask only for what is missing. Type, key, one-sentence insight, confidence, files. Source is user-stated |
| Prune | See below |

Managing learnings changes no code, even when a learning names a fix.

### Searching other projects

The first time, ask whether to search learnings from the user's other projects. Searching stays on the machine. Recommend yes for a solo developer, and no for someone who works on several client codebases, where one client's details must not leak into another's work. Remember the answer. In a headless run, keep to this project.

## Applying learnings

At the start of a retro, review or other work that has a store, search it for the area at hand. When an old learning shapes a finding, say so in the output, such as "Prior learning applied: db-pool-size (confidence 9/10, from 2026-11-20)." Showing it lets the user see the store pay off, and lets them catch a learning that has gone wrong.

## Prune

Flag each entry that is one of these.

- Stale. A path in its `files` no longer exists.
- Conflicting. The same key appears under two types with opposite insights. Within one type, the newest entry already wins.

For each flagged entry, ask whether to remove, keep or update it. Only a request that already names the action, such as "remove the stale ones without asking", counts as an answer. Never infer approval.

- Remove deletes that key and type's lines from the file and leaves every other line as it is.
- Update appends a corrected entry with the same key and type. The newest wins.

This script lists the latest entry per key and type and flags stale and possibly conflicting ones. It ran on Node 24 against a sample file.

```js
// node learnings.mjs <learnings.jsonl> [repo root]
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const [file, root = '.'] = process.argv.slice(2);
const latest = new Map(); // the newest entry per key and type wins
for (const line of readFileSync(file, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  try { const e = JSON.parse(line); latest.set(`${e.key}|${e.type}`, e); } catch { /* skip a broken line */ }
}
const byKey = {};
for (const e of latest.values()) (byKey[e.key] ??= []).push(e);
for (const e of latest.values()) {
  const flags = [];
  if ((e.files || []).some((f) => !existsSync(join(root, f)))) flags.push('stale');
  if (byKey[e.key].length > 1) flags.push('check for conflict');
  console.log(`${e.type} ${e.key} (${e.confidence}/10, ${e.source}, ${e.ts}) ${e.insight}` +
    (flags.length ? `  [${flags.join(', ')}]` : ''));
}
```

## Recording at the end of work

Any skill that discovers something real during its work, a retro included, ends by recording it here with the fields above. One genuine entry is worth more than five obvious ones.

## Related

- [lesson-writing.md](lesson-writing.md), shares confidence and source. Rules written to files are recorded here too.
- [design-taste.md](design-taste.md), shares preference. Taste rules are logged as preferences.
- [lesson-pruning.md](lesson-pruning.md), shares prune and stale. Pruning instruction files and memory the same way.
- [retro-history-compare.md](retro-history-compare.md), shares history. The other store a retro writes.
- [../handoff.md](../handoff.md), shares memory. What to carry to the next session when the work is unfinished.
- [../research/knowledge-capture.md](../research/knowledge-capture.md), shares knowledge base. Turning findings into pages people can find later.
- [learning-loop.md](learning-loop.md), shares lessons and read back. Solved-problem records and the search that planning and review run.
