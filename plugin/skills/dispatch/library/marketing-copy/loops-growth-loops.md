# Marketing loops, recurring jobs an agent runs

Set up repeatable marketing work an agent runs on a cadence or trigger, each with a trigger, bounded steps, a self-check, memory and an explicit stop, so a task you would otherwise forget becomes a disciplined system with checkpoints.

Keywords: marketing loops, recurring marketing task, agent loop, scheduled check, cadence rule, acts when, self check, idempotency, stop condition, loop template, when not to automate, marketing automation, 마케팅 루프, 반복 업무, 에이전트 자동화, 주기 점검, 정지 조건, 루프 템플릿

## What a loop is

Ideas say what to try once ([ideas-library.md](ideas-library.md)). Loops say what to keep doing on a schedule, wiring other topics together to do it (the weekly search opportunity scan, the ad fatigue refresh, the churn watch). Product growth loops, where one customer's output becomes the next customer's input (invites, shared content), are a different idea covered in [positioning-growth-models.md](positioning-growth-models.md).

## How to set one up

1. Read the context file if one exists ([positioning-context-doc.md](positioning-context-doc.md)) and ask only for what is missing.
2. Clarify the job. Which outcome should the loop protect or grow (rankings, ad efficiency, activation, retention, revenue, referrals)?
3. Pick the closest loop from the catalog ([loops-catalog-1.md](loops-catalog-1.md), [loops-catalog-2.md](loops-catalog-2.md), [loops-catalog-3.md](loops-catalog-3.md)) or adapt one.
4. Tune the cadence to how fast the signal changes.
5. Decide what runs alone and what waits for a person before publishing or spending ([loops-operating.md](loops-operating.md)).
6. Schedule it.

Building several loops or a whole operating system? Read the rollout order in [loops-operating.md](loops-operating.md) first, and start with tracking and a weekly review, never everything at once.

## The nine parts

Fill all of them. A loop missing its stop, self-check or memory is a liability.

| Part | What it defines |
|---|---|
| Check cadence | How often it looks (weekly, daily, on trigger), matched to signal speed |
| Acts when | What must be true to do something rather than check and skip. Most runs of a good loop find nothing to do |
| Purpose | The one outcome it moves |
| Topics used | Which marketing topics each run draws on |
| Loop body | The ordered steps each run |
| Self-check | Verification before acting, so it does not act on noise, seasonality or a tracking bug |
| Memory | What it remembers between runs (last-run marker, dedupe key, cooldown, handled set), so it never double-acts or re-nags people. Non-negotiable for anything scheduled |
| Stop | When it skips, halts, escalates or disables itself, and what it does on error. Even a heartbeat loop needs a manual off switch and an error path |
| Output | Where results go (a file, a change request, a staged draft, a notification, a report) |

Keep check and act apart. A churn loop may check daily but only act when an account crosses a risk line and has not been contacted inside the cooldown. Merging the two makes loops that either miss the window or spam.

## The cadence rule

Match cadence to how fast the signal really changes, not how often you would like an update.

| Signal | Cadence | Why |
|---|---|---|
| Rankings, links, domain authority | Weekly | They move slowly, daily is noise |
| Ad fatigue, acquisition cost drift | Every 2 to 3 days | Ad platform feedback takes days |
| Activation and onboarding | Weekly | Needs enough sign-ups to mean anything |
| Churn signals | Daily or on trigger | The intervention window is short |
| Content decay | Monthly | Erosion is gradual |
| Competitor changes | Weekly | Infrequent but important |
| Social mentions | Daily | Engagement windows close fast |

Over-frequent loops are the most common failure. They create busywork, burn budget and teach everyone to ignore the output.

## When not to loop

- Strategy or creative direction is the real work. Loops maintain and optimize, they do not set positioning or invent campaigns.
- The action publishes or spends without review. Drafting automatically is fine, publishing or moving budget automatically needs a person unless the owner explicitly authorized it with caps and an allowlist.
- The signal is too sparse. A weekly conversion loop on 40 visitors a week measures noise.
- Nobody acts on the output. A loop that emails a dashboard nobody reads is worse than nothing, so delete it.

## Scheduling

The loop body works with any agent. Scheduling depends on the environment.

- An agent with built-in scheduling or self-pacing (a recurring task, a wake-up that reacts to state, or a fixed cron entry).
- Any agent plus cron. Wrap the body as a scheduled prompt or script (for example `0 9 * * 1` for Mondays at 9).
- A manual cadence. For judgment-heavy loops, "run this every Monday" is a perfectly good loop, since the value is the repeatable body.

Default to time-of-day schedules for review loops (weekly review, ranking watch) and dynamic pacing for monitor-until-threshold loops (churn watch, launch day).

## Writing a new loop

Check first that it should be a loop at all (recurring, signal-driven, not needing fresh strategic judgment each run).

```markdown
### The <name> loop
- Check cadence: <how often it looks, matched to signal speed>
- Acts when: <the condition to do something; most runs should skip>
- Purpose: <the one outcome>
- Topics used: <topic files>
- Loop body:
  1. <pull data and diff against last run>
  2. <find what crossed the condition>
  3. <draft or stage the response>
- Self-check: <is the signal real, not noise, seasonality, a tracking bug or a tiny sample?>
- Memory: <last-run marker, dedupe key, cooldown, handled set>
- Stop: <when it skips, halts, escalates or disables, and what it does on error; a person before anything that spends or publishes>
- Output: <file, change request, staged draft, notification or report>
```

Answer these in order. What outcome does it protect or grow (purpose)? How fast does that signal change (cadence)? What must be true before acting (acts when)? What does it read and produce (body and output)? What would make it act on a false signal (self-check)? What must it remember to avoid repeating itself (memory)? When should it stop, skip or hand off (stop)? If the last three have no concrete answer, it is not ready.

### Worked example

A freemium developer tool wants fewer sign-ups who never make their first successful call.

```markdown
### The first-call activation loop
- Check cadence: Daily
- Acts when: A user who signed up about 48 hours ago has no successful call and is not already in this nudge sequence.
- Purpose: Raise the share of sign-ups reaching first value.
- Topics used: cro-onboarding, lifecycle-email-sequences, analytics
- Loop body:
  1. Pull sign-ups from about 48 hours ago and their first-call status.
  2. Keep those with zero successful calls and no active nudge.
  3. Draft a "get your first call working" email (docs link, the common blocker, an offer to help).
- Self-check: Is "no call" a real gap or a logging gap? Confirm against server logs before emailing.
- Memory: Who entered the sequence; suppress anyone who has since made a call; one nudge per user per stage.
- Stop: After two nudges with no call, stop and hand to the wider re-engagement loop. Skip the whole run if the event pipeline looks stale.
- Output: A staged email per qualifying user and a daily count of new activations.
```

It is safe because the self-check stops a logging bug from emailing active users, memory stops re-nagging, and the stop caps attempts and hands off instead of looping forever.

### Ship checklist

- All nine parts filled, especially self-check, memory and stop.
- Cadence matches signal speed.
- Designed so most runs do nothing.
- Anything that spends or publishes has a person in the loop, unless caps and an allowlist were explicitly authorized.
- Memory prevents double-acting and re-nagging.
- An error path (stale data is reported as stale, never as invented movement) and a manual off switch.

After a few cycles, ask whether anyone acts on the output. If not, delete it.

## Mistakes to avoid

- No stop condition, which means runaway spend or endless messaging.
- One cadence for every loop, so most run too often and get ignored.
- No self-check, so it acts on noise, seasonality or a tracking bug.
- No person before spend or publish.
- Building ten loops at once. Start with one, prove it earns its keep, then add the next.

Describe loops honestly. Avoid phrases like "set it and forget it", "fully autonomous marketing" or "on autopilot". Loops are disciplined systems with checkpoints.

## Related

- [loops-operating.md](loops-operating.md), loop guardrails, safety, memory, rollout order and channel operators.
- [loops-catalog-1.md](loops-catalog-1.md), loop catalog, ready loops for search, content and paid.
- [loops-catalog-3.md](loops-catalog-3.md), loop catalog, retention, revenue and operations loops.
- [positioning-growth-models.md](positioning-growth-models.md), growth loops, product loops where output becomes new input.
- [../experiment-loop.md](../experiment-loop.md), experiment loop, the test cycle as its own loop.
