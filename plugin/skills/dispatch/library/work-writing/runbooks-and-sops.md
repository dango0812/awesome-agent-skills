# Runbooks and standard operating procedures

How to turn a task that lives in someone's head into a runbook an on-call engineer can follow under pressure, or a standard operating procedure with clear owners, exceptions and measures.

Keywords: runbook, operational runbook, playbook, deployment runbook, maintenance runbook, rollback steps, escalation path, sop, standard operating procedure, process doc, process documentation, raci, raci matrix, tribal knowledge, procedure, 런북, 운영 매뉴얼, 작업 절차서, 표준 운영 절차, 업무 절차서, 프로세스 문서, 업무 매뉴얼, 책임 분담표, 장애 대응 절차

## When to open this

- A recurring task (a deploy, a data sync, a backup check, a month-end close) is done by one person from memory.
- On-call needs exact steps, failure handling, rollback and escalation for a procedure.
- A business process needs owners written down for a handoff, an audit or a new hire.
- An existing procedure keeps failing in the same places.

A runbook attached to a single alert, kept as small as possible, is in [../ship-it/alerts-and-slos.md](../ship-it/alerts-and-slos.md). Running an incident is [../ship-it/incident-response.md](../ship-it/incident-response.md), and the messages sent during one are in [incident-and-escalations.md](incident-and-escalations.md). A how-to guide for users of a product is in [technical-docs-templates.md](technical-docs-templates.md).

## Pick the kind of document

| Kind | Reader | What it holds |
|---|---|---|
| Runbook | An operator or on-call engineer, often under stress | Exact commands, the expected result of each, what to do when a step fails, rollback, escalation |
| Standard operating procedure | Everyone who takes part in a business process | Who does each step, when, with what approval, the exceptions, and how the process is measured |
| How-to guide | A user of the product | One task with the product, with a check at the end |

When a procedure has both a people side and a machine side, write the procedure as an SOP and link a runbook for each technical step.

## Getting the knowledge out of someone's head

1. Start messy. Ask the person to describe how it works today, or paste whatever notes exist. Structure comes later.
2. Watch a real run, or walk through the last one with them, and copy the exact commands, screens, inputs and outputs. Memory leaves out the steps that feel obvious.
3. Ask for the exceptions. "Usually we do X, but sometimes Y" is the most valuable line in the whole document. Ask what went wrong the last three times.
4. Name the people who do each step today, even if roles change later. It is the fastest way to get the process right.
5. Search for existing runbooks or process docs first. Update one rather than writing a duplicate.

Anything you could not confirm goes into the draft as a visible placeholder, such as `[missing: restore command for the replica]`, and into the notes to the requester.

## The runbook

~~~markdown
## Runbook: [task name]

Owner: [team or person]   Frequency: [daily, weekly, monthly, as needed]
Last updated: [date]   Last run: [date]   Last verified: [date]

### Purpose
What this runbook does and when to use it.

### Prerequisites
- [ ] Access or permission needed
- [ ] Tools or systems required
- [ ] Data or inputs needed

### Procedure

#### Step 1. [name]
```bash
[exact command, run from where]
```
Expected result. [what you should see]
If it fails. [what to do, or which troubleshooting row]

#### Step 2. [name]
...

### Verify
- [ ] [How to confirm the task finished correctly]

### Troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|

### Rollback
How to undo this, and the signals that mean you should.

### Escalation
| Situation | Contact | How to reach them |
|---|---|---|

### History
| Date | Run by | Notes |
|---|---|---|
~~~

### Rules for runbooks

- Be painfully specific. "Run the sync script" is not a step. "From the ops host, run `python sync.py --prod --dry-run` and check that it reports 0 errors" is.
- Every command can be copied and pasted as it stands, with placeholders that are obviously placeholders.
- Every step states its expected result, so the operator knows whether to go on.
- Add a health check after every critical step, not only at the end.
- Every step that can fail says what to do when it does.
- Where a mitigation exists (roll back, turn a flag off, scale up), put it first. Diagnosis can wait until users are no longer hurt.
- Rollback has explicit triggers, decided before the run, such as an error rate or latency limit, not "if things look bad". Rollback mechanics are in [../ship-it/canary-and-rollback.md](../ship-it/canary-and-rollback.md).
- Escalation contacts name a rotation or role and how to reach it. Check them on every review, because people move.
- Store the runbook in version control next to the service it operates, for example `docs/runbooks/`.

### Common kinds and what each must contain

| Kind | Must contain |
|---|---|
| Service basics | Start, stop, health check, where logs are, how to roll back a release |
| Deployment | Pre-deploy checks, deploy steps with expected output, smoke tests, a rollback plan with explicit triggers, who to tell and how |
| Incident response | Triage in the first five minutes, diagnosis (logs, metrics, recent deploys), mitigation to contain and restore, then resolution and postmortem actions |
| Database maintenance | Backup and a tested restore, migration order and lock risk, routine jobs such as vacuum or reindex, queries that verify the result and performance |
| Recurring business task | The trigger or schedule, inputs, the steps, the output and where it goes, the check that it worked |

### Test it before trusting it

- Have someone who has never done the task follow the runbook without help. Fix every place they get stuck or have to ask.
- Dry-run it in staging. A runbook first used during an incident is a guess.
- Review on a fixed schedule, quarterly is a common default. Run the commands in staging, compare the outputs with the expected results, test the rollback path, confirm the escalation contacts, then update the last verified date.

### Keep it from going stale

A runbook goes stale when the things it refers to change. List the files it depends on, such as deploy config (Helm charts, Terraform, platform config files), CI pipelines (`.github/workflows/`, `.gitlab-ci.yml`), schema and migration files, and runtime or environment config. When any of them changes, review the runbook in the same PR. The version control comparison in [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) tells you whether a doc changed after the code it describes.

Update the runbook after every incident or postmortem that used it. Fix a wrong or missing step before you close the incident. A stale runbook gives false confidence.

Common pitfalls. Missing rollback triggers or commands. Steps with no expected result. Stale owners and escalation contacts. Runbooks never tested outside an incident.

## The standard operating procedure

~~~markdown
## Process: [name]

Owner: [person or team]   Last updated: [date]   Review: [quarterly or yearly]

### Purpose
Why this process exists and what it produces.

### Scope
What is included and what is not.

### RACI
| Step | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| [step] | [who does it] | [who owns the outcome] | [who to ask] | [who to tell] |

### Flow
```text
Request received
      |
Check eligibility
      |-- not eligible: reply with the reason and stop
      |
   eligible
      |
Approve and schedule
      |
Confirm to the requester
```

### Steps

#### Step 1. [name]
Who. [role]
When. [trigger or timing]
How. [detailed instructions, or a link to the runbook]
Output. [what this step produces]

### Exceptions
| Situation | What to do |
|---|---|

### Measures
| Measure | Target | How it is measured |
|---|---|---|

### Related documents
- [linked policies, runbooks and forms]
~~~

### Rules for SOPs

- Each step has exactly one accountable person or role. Several people can be responsible for doing the work, but if two people are accountable, nobody is.
- Consulted means a two-way conversation before the step. Informed means a one-way notice after it. Keep both lists short, or the process slows down.
- Each step names its trigger, so nobody wonders when to start.
- Each step names its output, so the next step knows what it receives.
- The exceptions table is not optional. A process doc with no exceptions describes a process nobody actually runs.
- Measures are things you can count, such as cycle time, error rate or the share of requests handled within the target time.
- Set a review date and an owner for the document itself.

## Headless defaults

| Question | Default |
|---|---|
| Runbook or SOP | Runbook when the steps are commands or system actions, SOP when they are people and approvals |
| Unknown command, contact or threshold | A visible placeholder, listed in the notes |
| Review cadence | Quarterly for runbooks, yearly for SOPs unless the owner says otherwise |
| Where to store it | Next to the code for runbooks, the team's existing docs home for SOPs |

State each default in the report.

## Related

- [onboarding-and-architecture-docs.md](onboarding-and-architecture-docs.md) (procedure, setup): setup and common-task docs for new contributors.
- [incident-and-escalations.md](incident-and-escalations.md) (escalation path, incident): the messages sent while an incident runs.
- [knowledge-base-articles.md](knowledge-base-articles.md) (troubleshooting): customer-facing troubleshooting articles.
- [../ship-it/alerts-and-slos.md](../ship-it/alerts-and-slos.md) (runbook): the smallest runbook, attached to an alert.
- [../ship-it/incident-response.md](../ship-it/incident-response.md) (incident response): running an incident from alert to postmortem.
- [../ship-it/canary-and-rollback.md](../ship-it/canary-and-rollback.md) (rollback): watching a deploy and rolling back safely.
- [../meeting-notes/extracting-decisions-and-actions.md](../meeting-notes/extracting-decisions-and-actions.md) (raci): owners and accountability for actions.
- [../research/knowledge-capture.md](../research/knowledge-capture.md) (tribal knowledge, how-to): capturing what people know into lasting docs.
