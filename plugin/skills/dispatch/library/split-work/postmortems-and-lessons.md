# Postmortems and lessons

After a merged change from an agent is reverted or needs an urgent fix, find out why the agent and every reviewer believed it was right, and turn each lesson into a check or a rule.

Keywords: postmortem, incident review, revert, root cause, blameless, believers table, timeline, lesson learned, shelved attempt, rule change, effectiveness check, retro on agents, 포스트모템, 사후 분석, 장애 회고, 교훈, 재발 방지, 원인 분석, 롤백

## When to write one

Start one after any revert, or after any severe fix to a change an agent merged. Start it when the fix's brief goes out, and at the latest when the fix's ready signal arrives. The coordinator or a lane it names writes it to a fixed path, such as `reports/postmortem-<n>.md`, and the fixing change links to it by that path.

A revert records what was wrong with the code. A postmortem records why everyone who passed it believed it was right. Write it from the record, not from memory and not from the diff alone. When the reading is long, split it across read-only agents. Keep each section to a table or one short paragraph.

## The template

```text
# Postmortem: #<n> <one-line title>

## What broke
<what the merged change did wrong in two or three sentences, the smallest input
that shows it, the merge commit and the version that shipped it>

## How it was found
<who or what noticed, when, while doing what; whether any gate, check or reviewer
caught it, or a person or another lane found it by chance>

## Impact
<who was exposed and for how long, from merge to fix merge and the versions in
between; what is known to have gone wrong; what may have gone wrong and was not
checked, said so>

## Timeline
| Time (UTC) | Event | Source |
| <time> | brief, plan, each review pass, ready signal, merge, discovery, fix, fix merge | <change, lane, log line or run id> |

## Why did the lane and every reviewer believe it was right?
| Believer | What it was asked | What it checked | What it did not check | Why it passed | Source |
| the coordinator's brief | <the request> | ... | ... | ... | <message> |
| the lane | <the brief> | <its proof and tests> | <the direction it never tested> | <the assumption it held> | <log line> |
| each review pass | <its question> | ... | ... | <its words, quoted> | <output> |
| tests, CI, paid gate | <what selected them> | ... | <the fixture that did not exist> | ... | <run id> |
<one paragraph: the belief they shared, where it was written down or seen and set
aside, and whether the knowledge that would have caught it already existed
somewhere the lane did not read>

## What caught it and what should have
<what caught it; then the earliest points that should have, cheapest first: a
test, a review question, a required replay, a brief citing an earlier ruling;
name the test that now fails if the change comes back, with its link>

## Rule or skill change
| Change | Where it lives | Owner | Status | How we will know it works |
<"none" with the reason when no rule would have caught it>

## Links
merged change, revert or fix, issues, lanes and log lines
```

Before filling the believers table, read the change description and its ship receipt, every review pass and outside reviewer output, the lane's decision log and its ready signal including the unverified line, the coordinator's brief and approvals, and earlier changes or issues that met the same problem. Mark anything that no longer exists as not retained. Quote a believer's recorded reason, and label anything else as inferred. A missing record is a finding in its own right. Say what it would have shown.

The postmortem is done when every row in the change table is merged or has an owner. A change kept only in one crew's private notes is a gap. Put it where every crew reads it.

## Shelved attempts

Work that closes as failed, shelved, cut, null or not now gets a short write-up before it closes. What was tried, what was learned, what would make it worth trying again. The report, the issue and the change all link to it, so the next agent does not repeat it blind.

## Lessons from every lane

- Every lane report ends with one lesson for the next lane. The coordinator reads reports before chat and turns each lesson into a rule, a standing-rules line, or a filed fix to a tool.
- Run a retro on about one in five subagent sessions, choosing first the ones where something went wrong. Decide yourself which proposed changes are worth making, then make them. See `retro`.
- After friction, such as a workaround, a retry or a blocked step, ask what would have made it easier. The changes that pay most are narrow interfaces, lint rules that force correctness, standards a reviewer can enforce, better data sources such as logs, a test database or a browser for screenshots, and fixing a broken convention instead of working around it again. Offer each change to the owner before making it. See [delegation-wiki.md](delegation-wiki.md).

## Related

- [crew-lanes-and-digest.md](crew-lanes-and-digest.md), lane report, where each lesson starts.
- [spend-ceilings-and-audits.md](spend-ceilings-and-audits.md), self-audit, for reviewing the crew's own rules.
- [delegation-wiki.md](delegation-wiki.md), after friction, for recording what each delegation taught.
- [../retro.md](../retro.md), lessons, for writing a lesson where the next session reads it.
- [../root-cause.md](../root-cause.md), root cause, for the code side of the incident.
- [../work-writing/incident-and-escalations.md](../work-writing/incident-and-escalations.md), postmortem, for the blameless incident document for people.
