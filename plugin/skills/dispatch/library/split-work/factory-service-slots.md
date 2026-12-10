# Factory service slots

How to choose a product for each slot of an agent factory, ticket tracker, git host, runner and observability, by type and by the questions that decide the slot.

Keywords: ticket tracker, git host, runner, sandbox, microVM, CI runner, observability, tracing, OpenTelemetry, webhooks, bot identity, rate limits, GITHUB_TOKEN, disposable runner, vendor comparison, 티켓 트래커, 깃 호스트, 러너, 샌드박스, 관측성, 트레이싱, 웹훅

The product lists behind this page were surveyed in October 2026 and go stale fast. Use the types and questions here to get oriented, then research current options in primary sources, the API and webhook reference, the limits and pricing pages, the security docs and the changelog. Prefer those over blog posts and comparison sites. Type traits change slowly; numbers, prices and beta labels change fast.

## Ticket trackers

| Type | Pick it when | Notes |
| --- | --- | --- |
| Built into the git host | the factory is small, the team lives on the git host, or the repository is public | labels are the dependable router; non-developers need an account, so a feedback button files through the API |
| Agent-ready dev tracker | product, support or design staff schedule work, or the team already lives there | statuses are first class, so "moved to ready" is a clean trigger; agents appear as app users |
| Open-source dev tracker | data must stay in-house, or the user wants to patch the tracker | routing by states, labels and fields; native agent features are younger |
| General work tool | a non-engineering team lives there, or tickets are content, ops or research | strong forms; every factory invents its own schema; webhooks may arrive batched and late |
| Tickets as files in the repository | one developer drives agents locally, or as a run's working memory beside a real tracker | a push is the only trigger, so the orchestrator diffs files; outside filing is weak |
| Build your own | the tracker is the product | every trait becomes code to maintain |

Questions that decide it.

- Triggers. Which changes, created, labelled, moved, assigned, commented, mentioned, emit an event the orchestrator can turn into a run, and how fast?
- Routing. Which labels, statuses or fields tell a run its kind?
- Thread. Can a human answer an agent in comments, and does that reply trigger the next run?
- Identity. Is there an API and a bot identity, so runs act as themselves and humans can tell agent from colleague? Does the bot cost a seat?
- Native agents. Can a ticket be assigned to an agent directly, on which plan, metered how, and does it read the whole thread or only the ticket at assignment?
- Outside filing. Forms, email, chat or API, and which plan unlocks it?
- Hosting. Hosted only, or self-hosted, under which licence?

## Git hosts

| Type | Pick it when |
| --- | --- |
| All-in-one platform with tracker, CI and runners | the factory starts small, the code already lives there, one bill and one login. Richest trigger catalogue |
| A git host inside a wider suite with a sibling tracker | the organization already runs the suite. The orchestrator joins two event streams |
| Self-hosted | code must stay on-premises or air-gapped, no per-seat cost, or hosted API limits throttle the factory. The user owns upgrades, backups and uptime |
| Review-first or federated | the team already reviews per commit with votes, or values federation. Expect more glue, since most tooling assumes pull requests |
| Built for agents | many concurrent runs against one large repository where clone time or API limits dominate. Early; pilot on a mirror and keep a fallback |
| Headless git storage | runs need cheap scratch repositories or forks; the pull request still lands on a full git host |

Questions that decide it.

1. Triggers. Which events reach the orchestrator as webhooks, and are deliveries signed?
2. Identity. Can a run act as a dedicated bot or app? That keeps runs attributable, lets an automated review approve a pull request another identity wrote, and decides whether a run's own pushes trigger the next run.
3. Gates. Are required checks, required approvals and branch protection on the user's plan and visibility, and can a bot sit on a bypass list?
4. Rate limits. What API budget do all runs share, per what unit, and how does it scale?
5. Slots filled. Which other slots does the same product cover?

Durable gotchas, each to verify before the design relies on it.

- On GitHub, events caused by the built-in `GITHUB_TOKEN` of Actions start no new workflow runs, except `workflow_dispatch` and `repository_dispatch`. A run that pushes, labels or comments with it silently ends the chain. Give runs an app identity from day one. Checked against the GitHub docs in December 2026.
- Gates such as rulesets on private repositories, approval rules or enforced merge checks often need a paid plan.
- Rate limits are per identity, and the kind of identity changes them. The survey listed 5,000 requests an hour for a GitHub App installation against 1,000 for `GITHUB_TOKEN`. Not verified here.
- A suite tracker means the orchestrator joins two event streams itself.

## Runners

A runner is disposable. Every run starts on a fresh machine and leaves nothing behind.

| Type | Agent loop | Machine | Also fills | Pick it when |
| --- | --- | --- | --- | --- |
| CI runner | yours, inside the CI job | the CI vendor's or yours | orchestrator, observability | the git host has CI and every trigger is a git event or a clock |
| MicroVM API | yours | the provider's | nothing | you run your own orchestrator and want many short parallel runs with no machines to manage |
| Bundled agent platform | the vendor's | the vendor's | part of orchestrator and observability | fewest moving parts and the vendor's agent is acceptable |
| Bring-your-own worker | the vendor's | yours | part of orchestrator and observability | a bundled agent that must reach a private network or keep data on your machines |
| Own server or containers | yours | yours | nothing | long, steady or heavy runs where cost per hour dominates |

Runner choice is per task. A cheap CI runner for review runs and a microVM for implementer runs is a normal design. Keep persistence features such as snapshots to caches; memory between runs lives in the tracker, git host and orchestrator. On your own machines, disposability comes from `docker run --rm`, a Kubernetes Job with `ttlSecondsAfterFinished: 0`, or destroying the machine, with every cache on a path the next run treats as optional. A CI concurrency group keeps two runs off one ticket.

Questions that decide it.

1. How does the orchestrator start one, and does that fit the orchestrator already chosen?
2. Maximum run length and concurrency cap, default and ceiling per plan, and what happens at the cap?
3. Cost shape. Per minute, per second of CPU and memory, active CPU only, per run, per seat or flat. Is time waiting on the model billed? Are model tokens included?
4. How is disposability achieved, and can persistence be kept to caches?
5. What can a run reach? Private network, outbound allowlist, how secrets arrive and who else can read them.
6. Which other slots does it fill?

## Observability

Pick by what the human needs to see inside a run. Its log, its agent trace with each model and tool call as a span, or that trace joined to the rest of the system.

| Type | Pick it when |
| --- | --- |
| None, the runner or orchestrator shows enough | few runs a day, one human watching, the question is "did it fail and what did it print?" Most factories start here |
| Agent tracing platform | the human asks why the agent did something across many runs, runs are compared, or spend needs a roll-up per run. Budget per run, since one tool call is one span |
| General monitoring backend with an agent view | the team already pays for one, or runs must join the app's own traces |
| Model gateway with request logs | per-run spend caps or one key vault for many runners. Sees model calls only, not tool calls inside the harness, so pair it with another type |

Ways runners send data. The agent harness exports OpenTelemetry itself, the model platform pushes traces, a wrapper call in the runner's code, a hook that ships the transcript when the agent stops, or a gateway in front of the model API. OpenTelemetry is the common wire, but its generative AI span names were still settling at the survey, so expect drift. To make the factory act on what monitoring sees, turn the monitor into a ticket source.

Questions that decide it.

1. Does the runner or orchestrator already show enough? Yes means a deliberate none.
2. Which export hooks does the harness support, and does the product accept one? Do tool calls arrive as spans, and do prompts and tool output need an opt-in?
3. Is it self-hostable, under which licence and tier?
4. Cost shape. The billing unit, the free tier, and an estimate per run times runs per day.
5. How long is retention, against how far back the human looks when a run goes wrong? Some sandboxes keep only days.

## Related

- [software-factory-design.md](software-factory-design.md), slots and tasks, for the design these choices serve.
- [worktree-isolation.md](worktree-isolation.md), isolation, for the local version of a disposable workspace.
- [spend-ceilings-and-audits.md](spend-ceilings-and-audits.md), cost per run, for tracking spend once runs scale.
- [../research.md](../research.md), primary sources, for researching current vendors.
- [../ship-it.md](../ship-it.md), branch protection, for the gates on the git host.
- [../research/source-evaluation.md](../research/source-evaluation.md), primary source, for judging vendor claims.
