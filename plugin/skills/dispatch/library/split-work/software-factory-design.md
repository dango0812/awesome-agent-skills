# Software factory design

A shared vocabulary and a design method for a system of agents that turns tickets, pull requests and schedules into merged code, with the brakes that keep it from producing junk.

Keywords: software factory, agent pipeline, automation, task, trigger, run, runner, orchestrator, ticket tracker, ticket source, git host, observability, automated review, ratchet, rework loop, throttle, 소프트웨어 팩토리, 에이전트 파이프라인, 자동화, 트리거, 러너, 오케스트레이터, 자동 리뷰

## Terms

Use these words and only these when designing a factory. When someone reaches for a word in the avoid column, name the term.

| Term | Meaning | Avoid |
| --- | --- | --- |
| Task | a kind of work the factory performs, defined once, run many times, such as review, explore, implement or ratchet. It may act on a ticket, a pull request or the whole codebase | job, workflow, action. A CI workflow file is where a task is wired up, not the task |
| Trigger | the event that starts a run, a change in the tracker or git host, a clock in the orchestrator, or another run | |
| Run | one execution of a task on one runner, from trigger to finish, treated as a black box. A run never waits for a human. It ends, and the human's later change starts a new run | session |
| Runner | the disposable machine a run executes on. Nothing on it survives the run. A run's only memory of earlier runs is the tracker, the git host and the orchestrator | server, box, sandbox |
| Ticket tracker | where tickets live, and the factory's human interface. Humans file tickets, talk to agents in comments, and their changes trigger runs | issue tracker, project board |
| Ticket source | anything outside that creates tickets, a feedback button, a monitor, an error tracker, an inbox | data source, intake |
| Git host | where branches, pull requests and reviews live | forge, repo |
| Orchestrator | receives triggers, starts runs on runners, records what is queued, in flight or finished | dispatcher, scheduler, control plane |
| Observability platform | where runners send logs, traces and status so a human can see inside each run. Optional. A run never acts on it until something writes into the tracker or git host | monitoring, dashboard |

## Start from the problem

Start from the user's problem, not the factory. Untriaged tickets, pull requests waiting for review, a stricter check to migrate to, bug reports nobody reads. Then pick the tasks that solve it from the examples below and grow by chaining the next one.

## Start slow, with brakes

Every trigger is an accelerator, and accelerators without brakes produce a flood of bad changes. There are three brakes.

1. Automated checks. Deterministic gates every run must pass. Types, lint, tests.
2. Automated review. A separate run reads the diff cold against the codebase's standards and the ticket.
3. Human review. A person reads the pull request before it merges. What they catch becomes new checks and sharper automated review.

Add one automated trigger at a time, throttled at first, for example one bug report in ten or a clock once a day, with human review on every pull request. Open the throttle as the brakes earn trust. Cap every loop of runs at a few tries before a human.

## Fill every slot

Each service is a slot. One product can fill several slots, and one server can host several services.

| Slot | All on one git platform | A separate tracker | Own tracker |
| --- | --- | --- | --- |
| Ticket tracker | the git host's issues | a dedicated tracker | own app |
| Ticket source | feedback button | feedback button, monitor | feedback button, monitor |
| Git host | the git host | the git host | the git host |
| Orchestrator | the git host's CI | own server and database | own app |
| Runner | CI runners | CI, a microVM API or a rented server | own app or sandboxes |
| Observability | none, the CI run pages suffice | an agent tracing platform | own app |

Buy the services and build the tasks. The tasks carry the user's design; the services are generic. Favor an off-the-shelf tracker, since it is robust, people know it, and outside users are easy to let in. How to choose a product for each slot is in [factory-service-slots.md](factory-service-slots.md).

## Question every task

For each task, answer five questions.

1. What triggers it?
2. What does it do, and which services does it read and write?
3. What does it trigger next?
4. Where does a human come back in?
5. What stops two runs doing the same work?

For each ticket source, answer what stops it filing the same ticket twice.

A design is finished when every slot names a product, or for observability a deliberate none, and every task and ticket source has an answer to every question.

## Example tasks by problem

| Problem | Task | Trigger | Does | Triggers next |
| --- | --- | --- | --- | --- |
| Untriaged tickets pile up | explore | ticket created, or labelled by a human | checks the ticket's claims against the code, reproduces where it can, sorts it as easy, needs a human or not a bug, leaves findings on the ticket. Never pushes | an implementer run for easy ones. Otherwise it labels the ticket as waiting for a human |
| Ready tickets wait for a builder | implementer | ticket labelled ready by a human or an explore run | builds until the automated checks pass, opens a draft pull request | an automated review |
| Pull requests wait for review | automated review | a pull request opens with no automated review, or is labelled | reviews the diff against the standards and its ticket | a rework run on a fail. On a pass it ends and a human reviews and merges |
| Failed reviews sit unfixed | rework | an automated review fails | fixes only what the review named and pushes | an automated review. After a set number of fails, it labels the pull request for a human |
| Specs are too big for one run | decompose | a spec ticket is labelled | splits the spec into tickets, each listing the tickets it depends on | an implementer run that picks the next ticket whose dependencies are closed and triggers itself until none is left |
| Migrating to a stricter check | ratchet | a daily clock | takes one file off the exception list, fixes it until the stricter check passes, opens a pull request | an automated review. When the list is empty, the migration is done |
| Users report bugs nobody reads | none new | a feedback button files each report already labelled for explore | | the explore run |
| Production problems are found late | none new | a monitor files a ticket per problem, comments on the open ticket when it sees it again, and reopens it if the problem persists after a fix | | the explore run |
| The factory's own runs fail | fix | the orchestrator reports a failed run | files the log as a ticket and tries a fix as a pull request when it can | an automated review. A failing fix run triggers nothing, so fixes never chain. Since it changes the factory, it always gets human review |
| The codebase drifts | architecture | a nightly clock | scans recent changes for refactoring candidates, files them as one ticket | nothing. A human picks one and labels it |
| The same mistakes keep coming back | retro | a merge, throttled to one in ten | reads the pull request, ticket, reviews and run logs, proposes changes to the factory's own instructions as a pull request | an automated review |

The ratchet keeps human review cheap with one small change a day, and the check only ever gets stricter.

## Related

- [factory-service-slots.md](factory-service-slots.md), slots, for choosing trackers, git hosts, runners and observability.
- [orchestration-patterns.md](orchestration-patterns.md), pipeline, for why humans stay at the checkpoints.
- [unit-review-and-fix-loop.md](unit-review-and-fix-loop.md), round cap, for capping rework loops.
- [issue-intake.md](issue-intake.md), triage, for the human version of the explore task.
- [../retro.md](../retro.md), retro task, for turning repeated mistakes into instructions.
- [../ship-it.md](../ship-it.md), pull request, for what a good factory pull request carries.
- [../write-plan/tickets-and-vertical-slices.md](../write-plan/tickets-and-vertical-slices.md), blocking edges, for the decompose task's tickets.
