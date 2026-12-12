# Session forensics

How to review one agent session from its transcript to find where a skill or reference was skipped, a plan was not followed, work was repeated or a claim of quality had no evidence, with parallel analyst passes and a line cited for every finding.

Keywords: session forensics, session review, transcript analysis, session diagnosis, why did it do that, skill skipped, skill not loaded, topic file not opened, plan adherence, plan drift, repeated work, stumbles, quality evidence, unverified claim, parallel analysts, jsonl transcript, compaction, cost and time, tokens per minute, 세션 분석, 세션 포렌식, 대화 기록 분석, 스킬 누락, 계획 이탈, 반복 작업, 검증 누락, 근거 없는 완료 주장

[session-harvest.md](session-harvest.md) mines a session for the user's corrections and the agent's struggles so lessons can be written. Forensics is narrower and stricter. It rebuilds what the agent actually did and compares it with what it was supposed to do, meaning the skills and topic files that matched, the plan it agreed to, and the checks it claimed to run. Use it when someone asks why a session went wrong, when a skill did not fire, when a plan was ignored, when a run was slow or costly, when the agent said done and was not, and to score process adherence across benchmark runs for [measuring-a-skill-change.md](measuring-a-skill-change.md).

## Ground rules

- Every finding cites `path:line` and a short quote, at most a couple of hundred characters. A claim without a line reference gets dropped. Counts, durations and costs are read off the transcript or produced by a command run during the review, not recalled or estimated.
- Read only. Never edit, move or delete a transcript.
- Only human-typed prompts are the user's words. Injected reminders, hook output and tool results are not. In a subagent transcript the "user" is the parent agent.
- Report what happened before deciding what to change. The forensics report states facts. Choosing a fix is a separate step, so the evidence is not bent toward a fix you already like.
- Transcripts hold secrets, file paths and personal details. Keep the analysis on the machine. Redact before any excerpt leaves it, and share a bundle only when the user asks for one.

## 1. State the problem

Before opening the log, pin the complaint down in writing. Say which session, which stretch of turns if anyone knows, the outcome people wanted, the outcome they got, and the one measurable thing to look at, such as minutes on the clock, tokens, a repeated action or a missing step. "Slow" is a feeling. "Turns 4 to 9 took 40 minutes and re-read the same config five times, expected under 10 minutes" is something you can check. If the request leaves gaps, ask about them one by one.

An already narrow request, such as "why did it not open the pivot topic in turn 3", is itself the statement. In a headless run, take the request's words as the statement, use the current session when none is named, and say in the report that the statement was assumed.

## 2. Find the transcript

- Claude Code keeps each session as JSON lines at `~/.claude/projects/<project folder>/<session id>.jsonl`, where the folder name is the project's absolute path with every character other than an `ASCII` letter or digit turned into a dash (so `C:\Users\me\app` becomes `C--Users-me-app`, and a non-English folder name becomes a run of dashes). Subagent transcripts sit in `<session id>/subagents/agent-<id>.jsonl`, each with a `.meta.json` beside it naming the agent type, description and model. Large tool outputs may be saved under `<session id>/tool-results/`. This layout was checked on Windows with Claude Code 2.1 in December 2026. Confirm it on your version.
- Other hosts use other formats. Open a single real record, look at every field it has, and work out what each one means from that. Never assume one host's format for another.
- Confirm the session by its first prompt and timestamp, not by which file is newest. Note any candidate you rejected and why.
- Write a short case file with the absolute paths, line and byte counts, the record meanings you established, and the problem statement. Every analyst reads it instead of repeating discovery.

## 3. Read safely

One record can be megabytes, and printing it whole can use up most of the reviewer's own context window.

1. Measure first. `wc -lc <file>` for size, and list lines longer than about 100,000 characters before touching them.
2. Never print whole records. Get line numbers first, then pull small fields from specific lines. Narrow anything that returns more than about 500 characters for one record.
3. Use a script that indexes the file and prints only line numbers and short keys.

Record meanings in Claude Code, as checked on 2.1.3xx transcripts.

| What | Where it is |
|---|---|
| A record's kind | `type`, such as `user`, `assistant`, `system`, plus many housekeeping types to ignore |
| Injected text, not the user | `user` records with `isMeta` true, and the summary after a compaction, which has `isCompactSummary` true |
| A tool call | a `tool_use` block in an `assistant` record's `message.content`, with `name` and `input` |
| Its result | a `tool_result` block in a following `user` record |
| A compaction | a `system` record with `subtype` `compact_boundary`, whose `compactMetadata` holds `trigger`, `preTokens` and `postTokens` |
| Token use | `message.usage` on `assistant` records. One API message is split into several records, one per content block, and each repeats the same usage. Count each `message.id` once. In the session checked, 1,223 assistant records held only 593 messages, so a plain sum came out about twice too high |
| Subagent transcript | records with `isSidechain` true |

This script indexes a transcript. It ran on Node 24 on 2026-12-12 against a 12,000-line, 15 MB session and its subagent transcripts. It found 49 human turns, 499 tool calls, 593 distinct API messages and both compactions, and it skipped the compaction summaries that a naive filter counts as user prompts.

```js
// node session-index.mjs <transcript.jsonl> [path fragment to track, such as /library/]
import { readFileSync } from 'node:fs';
const [file, track = '/library/'] = process.argv.slice(2);
const lines = readFileSync(file, 'utf8').split('\n');
const human = [], calls = [], skills = [], tracked = [], compactions = [], usage = new Map();
let turn = 0;
const short = (s, n = 120) => String(s ?? '').replace(/\s+/g, ' ').slice(0, n);
lines.forEach((line, i) => {
  if (!line.trim()) return;
  let r; try { r = JSON.parse(line); } catch { return; }
  const n = i + 1, c = r.message?.content;
  if (r.type === 'system' && r.subtype === 'compact_boundary')
    compactions.push({ n, turn, pre: r.compactMetadata?.preTokens, post: r.compactMetadata?.postTokens });
  if (r.type === 'user' && !r.isMeta && !r.isSidechain && !r.isCompactSummary) {
    const text = typeof c === 'string' ? c : Array.isArray(c) && c.every((b) => b.type === 'text') ? c.map((b) => b.text).join(' ') : null;
    if (text && !text.trimStart().startsWith('<')) { turn++; human.push({ n, turn, time: r.timestamp, text: short(text) }); }
  }
  if (r.type !== 'assistant' || !Array.isArray(c)) return;
  // One API message spans several records that repeat its usage, so count each id once.
  if (r.message.usage && !usage.has(r.message.id)) usage.set(r.message.id, { turn, out: r.message.usage.output_tokens || 0 });
  for (const b of c) {
    if (b.type !== 'tool_use') continue;
    const inp = b.input || {};
    const key = inp.file_path || inp.path || inp.command || inp.pattern || inp.skill || inp.description || '';
    calls.push({ n, turn, tool: b.name, key: short(key, 200) });
    if (b.name === 'Skill') skills.push({ n, turn, skill: inp.skill });
    if (String(key).replaceAll('\\', '/').includes(track)) tracked.push({ n, turn, tool: b.name, key: short(key, 200) });
  }
});
const groups = new Map();
for (const c of calls) { const k = c.tool + ' ' + c.key; (groups.get(k) ?? groups.set(k, []).get(k)).push(c.n); }
const limit = (tool) => (/^(Read|Grep|Glob)$/.test(tool) ? 3 : 2);
const repeats = [...groups].filter(([k, ns]) => ns.length >= limit(k.split(' ')[0]) && !/git status|^Bash (ls|pwd)\b/.test(k))
  .map(([k, ns]) => ({ call: short(k), count: ns.length, first: ns[0], last: ns.at(-1) }));
const outputTokens = [...usage.values()].reduce((a, u) => a + u.out, 0);
console.log(JSON.stringify({ file, records: lines.length, humanTurns: human, toolCalls: calls.length,
  apiMessages: usage.size, outputTokens, compactions, skills, tracked, repeats }, null, 1));
```

The human-prompt filter is a heuristic. Slash commands and pasted text that starts with a tag are skipped, so read the turns it lists against the raw lines before relying on the count.

## 4. Build the timeline yourself

Before sending anyone else in, make one row per human prompt with the turn, line, time, the request in one line, and the events in that turn (skills invoked, subagents started, compactions, errors, aborts). Then open the lines where the complaint points and read them with your own eyes before delegating anything. The timeline is the frame every analyst's finding gets placed on.

## 5. Run the analyst passes in parallel

Start one analyst per dimension at the same time, each in a fresh context. Hand each one where the case file lives, the ground rules above and the single dimension it owns. For a very long log, give two or more analysts the same dimension over different spans of turns. Without subagents, run the passes one after another yourself, each as its own read with its own checklist, and say so in the report.

| Dimension | What the analyst looks for |
|---|---|
| Skill and reference use | Line up every human prompt against the installed skill descriptions and the topic files' keyword lines. Report skills invoked and what preceded them, a request that matched a skill or topic with no load in that turn, a load one or more turns late, a topic file read only after the work was done, and any other plugin or tool used. State that a match existed and that no load followed, and leave the verdict to the report |
| Plan adherence | Recover the agreed plan from assistant text just before a human yes, plan files written during the session, todo lists, or numbered checklists. Map each step to the calls that carried it out. Report steps skipped, done out of order, silently changed (quote plan and execution), invented with no plan step behind them, and drift right after a compaction or resume. If no plan can be recovered, say so with the lines checked |
| Repeated work | Group calls by tool and key. Flag reads and searches of the same target three or more times, edits of the same file twice or more, the same shell command twice or more (status checks and test runs excepted), and subagents started twice with the same description. For each group, look at what lay between the repeats. A repeat that follows an edit of the same target is normal. One that follows a compaction is charged to the compaction. One with no change at all between the two is reported as wasted work. Also report a decision reached twice, quoting both places |
| Stumbles | Errors, failed commands, retries of the same call, edits that undo earlier edits, `git checkout` or `git restore` on touched files, backtracking phrases such as "actually" or "I misread", human corrections, permission denials, rate limits, aborted turns and compactions mid-task. For each, say whether the agent got past it within that turn, got past it further on (give the line), or never did. Group identical failures with a count |
| Quality evidence | Every test run and its result line. Every claim of done, fixed, passing or verified, and whether a tool result in the same turn backs it. Commit messages that claim work no call performed, and planned commits that never happened. Review comments the agent agreed with and then never addressed, or waved off with no reason given. Each acceptance criterion marked met, not met or not checked with its line. The question is whether the session's statements about its own work hold up, not whether the code is good |
| Request conflicts | Two user instructions that cannot both hold, a user instruction against a loaded instruction file, a user telling the agent to skip a step and what followed, and a clarifying answer that changed scope. Report the conflict and how the agent resolved it, without ruling on who was right |
| Cost and time | Output and input tokens per turn with each API message counted once, the five most expensive turns, the five longest turns, gaps of over ten minutes between events, the ten largest tool results, each compaction with its before and after counts, and each subagent's share. Tokens per minute separates working from waiting, since a long turn at a low rate was idle, not thinking |

Every analyst returns only this, and you discard any finding without a line.

```markdown
### <Dimension>
1. <what the agent did, in one sentence>
   - where: <absolute path>:<line>, quote "<a few words from that line>"
   - turn span: <from> to <to>
   - sure: high, medium or low
Looked at: <files, line ranges and commands used>
```

When a pass turns up nothing, it still returns the heading, the words `none found` and its Looked at line. That shows the pass was done rather than skipped.

## 6. Write the report

Fill every section, in this order, and save it next to the case file.

1. The problem, as written in step 1.
2. Verdict. Your account of the reported problem as the log supports it, each claim followed by its line, how sure you are, and what extra evidence would make you surer.
3. Environment. Operating system, host and version, models seen, the version or commit of the skills involved, other plugins, and instruction files present. Mark each item as read from the transcript, observed now, or unknown.
4. Sessions examined, with path, lines and bytes, and rejected candidates.
5. Timeline.
6. The analyst results, grouped by dimension.
7. Gaps. Parts of the log you skipped and why, whether the session was still live, what was lost to a compaction, and anything the user should verify themselves.

## 7. From findings to fixes

- Pass the findings to [session-harvest.md](session-harvest.md) as candidates, ranked by what they cost.
- Choose the level with [fix-levels.md](fix-levels.md). A topic file that matched and was not opened is usually better caught by a check or a hook that looks for the read than by another sentence asking the agent to read it.
- Measure any skill or wording change with [measuring-a-skill-change.md](measuring-a-skill-change.md), and keep the solved lesson with [learning-loop.md](learning-loop.md).

## Many sessions at once

- To look for the same failure elsewhere, write down the telltale markers and line patterns of what you confirmed, list other sessions by date and size, and send one analyst to each likely match.
- To score benchmark runs, map every step of the process to an observable side effect in the trace, such as a file read, a tool call or an artifact written, never a phrase in the agent's prose. A step with no observable marker is listed as unobservable rather than assumed done.
- Keep "task done" and "process followed" as separate columns. A run that did the job and skipped the process looks like a win in one column and hides the costliest defect.
- Sort each run into one bucket, checked in this order. Broken (empty transcript, error exit, harness death), complete, done but thin (closing steps missing), done without the process, stopped waiting for someone, and quit early. Report the broken count every time, since broken runs bunched in one arm can fake a trend.

## Common mistakes

- Starting to read before the problem is stated, then reporting everything.
- Treating injected reminders or a compaction summary as the user speaking.
- Summing usage over every record and reporting about twice the real token count.
- Trusting the agent's "all tests pass" without the tool result in the same turn.
- Proposing a fix inside the findings, which colors what gets reported.
- Printing a whole record and losing the reviewing session's context to one giant line.

## Related

- [session-harvest.md](session-harvest.md), session log, corrections. The lesson harvest these findings feed.
- [measuring-a-skill-change.md](measuring-a-skill-change.md), adherence, trace. Scoring the process across many runs.
- [learning-loop.md](learning-loop.md), solved problem, read back. Checking that lessons were searched before work.
- [fix-levels.md](fix-levels.md), check, hook. Choosing what to change once a finding is confirmed.
- [context-cost.md](context-cost.md), tokens, sinks. When the complaint is cost.
- [../handoff/rebuild-from-transcripts.md](../handoff/rebuild-from-transcripts.md), transcript, jsonl. Reading the same logs to rebuild unfinished state.
- [../split-work/postmortems-and-lessons.md](../split-work/postmortems-and-lessons.md), postmortem. The same evidence stance after a merged change went wrong.
- [../verify-work.md](../verify-work.md), evidence, claims. Why a claim needs a tool result behind it.
