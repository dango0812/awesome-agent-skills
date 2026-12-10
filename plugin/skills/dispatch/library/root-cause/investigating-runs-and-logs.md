# Investigating a run, a transcript or a large log

How to find out with evidence why a run went wrong, such as an agent session, a batch job or a long pipeline, by scoping the question, locating the right records, reading huge files safely, citing every finding by path and line, and sharing a redacted report.

Keywords: run investigation, session diagnosis, transcript analysis, log analysis, jsonl, evidence, citation, path and line, case file, timeline, repeated work, stumbles, plan adherence, claims without evidence, redaction, scrubbing, bug report bundle, similar runs, 실행 기록 분석, 세션 진단, 대화 기록 분석, 로그 분석, 근거 인용, 비식별화, 마스킹, 사례 파일, 타임라인

## When to use it

Use it when someone asks why a run behaved badly, rather than why code is broken. "Why did the agent redo that work?", "why did the nightly job take three hours?", "why did it ignore the plan?", "what is it doing right now?", "why was it so expensive?". The evidence is a transcript, a job log or an event stream on disk, often very large.

The core rule. Every finding cites the file and line it rests on. No citation, no finding. Every number comes from the records or from a command you ran, never from memory or a typical value.

When the request is to report, report. Do not diagnose the tool or product behind the run, and do not propose a change to it, unless the task asks for that. Whoever reads the report decides.

## 1. Turn the complaint into a problem statement

"It took too long" is a complaint, not a problem statement. Ask one question at a time until you can write one paragraph that names these.

- Which run or runs, by id or path.
- The range, if known (which turns, which time window, which job step).
- What was expected.
- What happened.
- The observable that matters. Wall clock time, tokens or cost, repeated actions, one specific unexpected action.
- Whether the goal is a bug report for someone else.

An already scoped request (one specific event, what is running now, a named analysis) is its own problem statement. Answer it, then ask about anything wider.

Do not reconstruct the statement yourself and treat it as the person's answer. If nobody can answer, write the questions into the report, limit the analysis to what the request names explicitly, and label that as your reading.

## 2. Locate the records

- Resolve each run to full absolute paths, with home folder shorthand and variables expanded. Use the tool's own session or run listing if it has one, its documentation, or a bounded file search.
- Confirm identity with the run id, working directory, timestamps and matching content, such as quoting the first prompt and its time. Recency alone is not confirmation.
- Tell the requested run apart from its child runs (subagents, retries, worker jobs) and from unrelated candidates. List every candidate you rejected with the reason, or write none.
- Work out what each kind of record means from the records themselves or the documentation. Which records are the person's own words, and which are injected text, tool output or a parent agent's instructions (in a subagent transcript, the "user" is the parent agent). How tool calls match their results. Whether usage counters are per event or running totals. What the timestamps mark. Do not assume a format from another tool, and never turn a missing field into a zero.
- If records are missing, unreadable or ambiguous, name the exact gap and ask for the path, an export or the identifying detail.

## 3. Read huge files safely

One record in a transcript can be a megabyte. Printing it whole can flood your own context.

1. Measure before reading.

```bash
wc -lc "$F"                                                     # lines and bytes
awk '{ if (length($0) > 100000) print NR, length($0) }' "$F"    # line numbers of very long lines
```

2. Never print whole records to look for content. Get line numbers and counts first, then small fields from specific lines.

```bash
grep -n '"type": "assistant"' "$F" | cut -d: -f1                 # where the records are
sed -n 3p "$F" | cut -c1-500                                     # a bounded slice of one line
python -c "import json,sys,collections; print(collections.Counter(json.loads(l)['type'] for l in open(sys.argv[1])))" "$F"
```

3. Narrow anything over about 500 characters per record by choosing a smaller field or slice.
4. Never modify, move or delete the original records. Work on copies.

The commands above were run in Git Bash with Python 3.12 on a small sample with a 150 KB line. `jq` is a common alternative for the field extraction but was not installed here.

## 4. Open a case file

Write a case file in a working folder and tell the person its path. Everyone who reads the records, including helper agents, works from it instead of repeating discovery.

```markdown
# Case: <run id>

## Problem statement
<the agreed paragraph>
Goal is a bug report for someone else: yes or no

## Runs
| Role | Run id | Absolute path | Lines | Bytes | Longest line | First prompt (120 chars) | First timestamp |
Rejected candidates: <id, path, why>, or none
Still running when read: yes or no (modified time, line count)

## Environment
OS, tool name and version, models seen and where, versions of plugins or configs involved.
Label each fact as historical evidence, an unverified snapshot, a current observation, or unknown, with where it was seen.
Today's version of a file does not prove what was used at the time.

## Sources and record meanings
Sources consulted, extraction commands, identity evidence, associated runs,
record shapes for the person's messages, injected text, tool calls and results,
usage counters (per event or running total, units), timing fields, unresolved gaps.
```

## 5. Analyze by dimension

Read the region around the reported problem yourself first. Then go through the dimensions below. For a long run, split a dimension by range, and helper agents can each take one dimension with the case file path. Discard any finding that comes back without a path and line.

Lead with the dimensions that match the complaint. Too slow, start with cost and time and with stumbles. Extra work, start with repeated work and plan adherence. Ignored the plan, plan adherence, looking first at points where context was compacted or the run resumed.

| Dimension | What to find |
|---|---|
| Timeline | One row per request from the person, with the line, time, the request in one line, and events (tools or skills used, helpers started, compactions, errors, resumes, aborts) |
| Plan adherence | The agreed plan (a plan the person approved, a plan file written in the run, a todo list, a numbered checklist). Map each step to what happened. Steps skipped, done out of order, silently changed, or invented. Drift right after a compaction, resume or abort is its own finding |
| Repeated work | Group tool calls by tool and target. Report groups at or over the thresholds below, and say what changed between repeats. A reread after an edit is fine. A reread after a compaction is attributed to the compaction. A reread with nothing in between is a finding. Also decisions reached twice |
| Stumbles | Error results, non-zero exits, command not found, retries of the same call, reverted edits, backtracking in the text ("actually", "that was wrong"), corrections from the person, permission denials, rate limits, aborted turns. For each, what happened next (recovered at once, recovered later at line N, never) |
| Claims and evidence | Every claim of done, fixed, passing or verified. Look back in the same turn for a result that supports it. Report claims with no support. Commits whose message claims work no tool call did. Review points acknowledged but not acted on. Acceptance criteria met, not met, or not checked |
| Request conflicts | Two instructions that cannot both be followed, an instruction that conflicts with a project instruction file, instructions to skip a rule, clarifications that changed scope. Report the conflict and what the run did, without judging who was right |
| Cost and time | Using only the established counter meanings, the five most expensive turns, the five longest, gaps over ten minutes between events, the ten largest tool results, compactions and what was happening when each fired, usage of each child run. Do not speculate beyond the records |
| Tools and extensions used | Every plugin, skill, extension or outside service used, with where. When a request matches the trigger of an available skill or tool that was not used, report the match and the absence. The reader decides whether it was wrong |

Thresholds for repeated work.

| Kind | Report at | Exempt |
|---|---|---|
| Reads and searches of the same target | 3 | |
| Edits of the same file | 2 | |
| The same shell command | 2 | Status checks and test runs |
| Helpers started with the same description | 2 | |

Each finding uses one shape.

```text
- finding: <one sentence on what happened>
  evidence: <absolute path>:<line>, "<quote, at most 200 characters>"
  range: <first turn or step> to <last>
  confidence: high, medium or low
```

A dimension with nothing to report says none found and what was checked.

## 6. Write the report

Fill every section in order, write it to the working folder, show it, and give the path.

1. Problem statement, copied from the case file.
2. Verdict. What the evidence shows happened, in prose with a citation after every claim. Confidence, and what would raise it.
3. Environment, with the provenance label of each fact.
4. Runs examined, with paths, sizes and rejected candidates.
5. Timeline.
6. Findings by dimension.
7. Involvement of the tool or product in question, as not indicated, possible or likely, with the evidence lines. No defect named and no change proposed unless asked.
8. Coverage notes. What was not read and why, features that were unavailable, whether the run was still going, and what the person should double check.

Before finishing, check what each citation actually proves. A path and line that exist are not enough. The quoted text must support the claim.

## Redaction before anything leaves the machine

Records contain names, paths, hosts and secrets. Build a shareable copy only when asked, and ask which level is wanted.

| Level | Tool result bodies |
|---|---|
| Skeleton | Replaced by a marker such as `[tool result, Bash, 2048 bytes, exit 1]` |
| Evidence | Kept only for cited events |
| Full | All kept |

Replace with stable numbered placeholders, the same original always mapping to the same placeholder in every file.

| Category | Placeholder | Catch |
|---|---|---|
| Email addresses | `<EMAIL-n>` | Anything shaped like an email |
| People | `<PERSON-n>` | Names, handles, git author names. Role words stay |
| Account and org ids | `<ORG-n>` | Ids labeled account, org, tenant, workspace, team |
| Secrets | `<SECRET-n>` | Keys, tokens, passwords, bearer strings, private keys, values of variables named like `*_KEY`, `*_TOKEN`, `*_SECRET` |
| Hosts and addresses | `<HOST-n>` | Internal hostnames, `IP` addresses, internal links |
| Home paths | `~` | The account name segment removed |
| Repositories | `<REPO-n>` | Names and remote links, unless the person said they are public |
| Proprietary terms | `<PROPRIETARY-n>` | Terms the person named |

Keep run ids, tool names, model ids, versions and line numbers. The copy is useless without them. Keep the original line markers so citations still resolve. Drop opaque encrypted payloads but keep their linkage. A private repository name does not make every command secret, so keep the structure needed to verify findings. If redaction removes a finding's support, record the limitation rather than keeping the sensitive value.

The process.

1. Scrub every file in the copy, building the placeholder map as you go and applying it everywhere.
2. Write a scrub log with each placeholder, its category and its count. Never the original value.
3. Have a separate reader audit every file for misses, reporting only file, line and category. Repeat scrub and audit until the audit is clean.
4. Check every exported finding against the scrubbed copy alone. Does the cited text still support it?
5. Show the scrub log, the file list, the privacy result and the evidence result, and wait for approval before archiving or sharing.
6. Say plainly that scrubbing can miss things and the person must review every file before sharing.

## Filing it as an issue

- Search open and closed issues for the symptoms first and suggest adding to the closest match. With the GitHub `CLI`, `gh search issues --repo OWNER/REPO "terms" --limit 10 --json number,state,title` (flags from the manual, not run here).
- If none match, write the issue to a file and show the exact text. Create it only after approval, never with a placeholder in the person's summary.
- Include a short summary in the person's own words, the environment with provenance, steps to reproduce, expected and actual behavior, and the evidence lines. Say whether the problem was confirmed to disappear without the suspected tool, and do not tick that box without a run that shows it.
- The GitHub `CLI` cannot attach files. Give the person the path of any bundle to attach in the browser.
- Labels are dropped silently for reporters without write access. A prefilled new issue link stops working past about 8,000 characters, so send the title only and paste the body from the file.

## Finding similar runs

Turn the confirmed findings into a signature of markers, such as an error string, a command repeated at least N times, a sequence of two tools within N turns, or a behavior right after a compaction. List candidate runs by date and size. For each, mark every marker as hit (with a path and line), miss (searched, not found) or unknown (the field needed is absent). A run matches when every marker hits, partially when some do.

## Red flags

| Thought | Reality |
|---|---|
| The problem is obvious, skip the questions | The statement scopes everything. Ask |
| They are away, I will reconstruct what they meant | You cannot. Write the questions and limit the scope |
| I will sweep everything and ask at the end | An unscoped sweep spends the budget on the wrong question |
| They want a bug report, so I will build the bundle now | The bundle is their data. Build it when asked |
| The price per token is well known | A number not computed from the records is invented. Cite it or drop it |
| A small edit would fix it | Not your call in a report-only task. Report the evidence |

## Related

- [../handoff/rebuild-from-transcripts.md](../handoff/rebuild-from-transcripts.md): session transcripts, finding and reading past sessions.
- [../retro/session-harvest.md](../retro/session-harvest.md): transcript, mining a session for corrections and struggles.
- [../research/evidence-review-and-code-exploration.md](../research/evidence-review-and-code-exploration.md): evidence review, explaining cost, latency or errors from logs.
- [../handoff/runaway-agents.md](../handoff/runaway-agents.md): token spend, agents that loop or burn budget.
- [logging-and-probes.md](logging-and-probes.md): redaction, keeping secrets out of logs.
- [triage-and-bug-reports.md](triage-and-bug-reports.md): bug report, writing a report others can verify.
