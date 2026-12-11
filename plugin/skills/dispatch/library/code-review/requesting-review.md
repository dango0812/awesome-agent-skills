# Requesting review

When to ask for a code review, how to prepare the change, what to hand the reviewer and in what shape, a reviewer brief you can fill in, and what to do with the answer.

Keywords: request review, ask for review, code review request, reviewer brief, review prompt, reviewer subagent, review before merge, base sha, head sha, review context, verification story, review turnaround, second model review, two-axis review, 리뷰 요청, 코드 리뷰 요청, 리뷰어 브리프, 리뷰 프롬프트, 리뷰어 에이전트, 머지 전 리뷰, 리뷰 맥락

## When to ask

Ask early and often. A problem caught after one task costs a line, the same problem caught after ten tasks costs a rewrite.

Always.

- After each task when work is split into tasks or units. See [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md).
- After a major feature is complete.
- Before merging into the main branch.
- Before shipping anything that touches auth, money or stored data.

Worth it.

- When you are stuck and need fresh eyes.
- Before a refactor, to get a baseline view of the code.
- After fixing a hard bug, to review both the fix and its regression test.
- When another agent or model wrote the code. Generated code needs more checking, not less.

Never skip a review because the change looks simple. Simple-looking changes are where unread callers break.

## Prepare the change first

A reviewer's time is the scarce part. Hand over something worth reading.

1. Run the project's checks yourself and make CI green. A red run is yours to fix before asking.
2. Review your own full diff once. Remove debug prints, commented-out code and stray files. See [review-procedure.md](review-procedure.md).
3. Keep it small. About 100 changed lines reads in one sitting, about 300 is fine for one logical change, near 1000 should be split. Keep a refactor and a feature in separate changes. See [../ship-it/pull-requests.md](../ship-it/pull-requests.md).
4. Write a description that stands alone in history. A short imperative first line ("Delete the unused export endpoint", not "Fix bug" or "Phase 1"), then what changes and why, the decisions and tradeoffs the code does not show, and links to the issue, a benchmark or a design doc. Admit known shortcomings. Message conventions are in [../ship-it/commits-and-messages.md](../ship-it/commits-and-messages.md).
5. Write the verification story. Which tests ran with their counts, whether the build passed, what was tried by hand, and screenshots or a before and after for UI changes.

## What to hand the reviewer

Give precisely chosen context. Never your session history, your reasoning trail or your own verdict, since those pull the reviewer toward agreeing with you and use up its context.

| Hand over | Why |
|---|---|
| A two or three line description of what you built | So it knows what to look for |
| The plan, spec or requirements (a path, the task text or the issue) | So it can check conformance |
| The base and head commits | So it reviews exactly this change |
| The diff commands and the list of untracked files | So nothing new is missed |
| The project's standards files | So it judges against this repo's rules |
| The expected load | So it can judge scale |
| The verification story | So it can check what was proven |
| What is out of scope | So it does not review the whole repo |

Get the commits like this.

```bash
BASE_SHA=$(git merge-base origin/main HEAD)   # or the commit before this task, such as HEAD~1
HEAD_SHA=$(git rev-parse HEAD)
git diff --stat "$BASE_SHA" "$HEAD_SHA"
git ls-files --others --exclude-standard        # commit these, or list them for the reviewer
```

A reviewer reading a commit range sees only committed work. Commit or list anything untracked.

## Reviewer brief template

Fill in the parts in angle brackets. It works for a subagent, a second model or a human colleague. General rules for any brief are in [../split-work/writing-briefs.md](../split-work/writing-briefs.md), and more fill-in reviewer prompts are in [../split-work/prompt-templates.md](../split-work/prompt-templates.md).

```text
You are reviewing a finished change before it goes further. Find the problems
that matter, prove each one, and give a clear verdict.

What was built
<two or three lines>

Requirements
<plan path, task text or issue, or "no spec, judge against the description">

Range
Base <BASE_SHA>, head <HEAD_SHA>.
  git diff --stat <BASE_SHA>..<HEAD_SHA>
  git diff <BASE_SHA>..<HEAD_SHA>
Untracked files to read: <list or none>
Project standards: <paths>
Expected load: <one user running a script, or many users at once>
Verification so far: <tests and counts, build, manual checks>

The spec is a floor
Where the spec is silent, what a reasonable user would expect is still a
requirement. Grade those findings by their effect on that user.

Declined to judge
Before the verdict, list every behavior you considered and set aside as outside
the spec, one line each with the reason. The requester rules on each. An empty
list means you set nothing aside.

Read only
Do not change the working tree, the index, HEAD or any branch. Use git show,
git diff and git log. For another revision, use a separate worktree
(git worktree add <temp-dir> <sha>), never move HEAD here.

Do it yourself
Do not start other reviewers or subagents. If the diff is too big for one pass,
review it in several passes yourself and say so.

What to check
- Plan alignment. Does it match the requirements? Are deviations improvements or
  problems? Is everything planned present? Is the plan itself wrong anywhere?
- Code quality. Separation of concerns, error handling, type safety, duplication
  without premature abstraction, edge cases.
- Architecture. Sound design, scale and performance at the expected load,
  security, clean fit with the surrounding code.
- Tests. They check real behavior, not mocks. Edge cases and integration where
  it matters. All passing. No test weakened to get green.
- Production readiness. A migration plan if the schema changed, backward
  compatibility, docs, no obvious bugs.

Rules
- Every issue has file:line, what is wrong, why it matters and the fix.
- Prove each issue from the code. Drop what you cannot prove.
- Rate by real severity. Not everything is critical. No nits marked critical.
- Flag significant deviations from the plan specifically, so the requester can
  say whether they were intended.
- Never say "looks good" without having read it, and never comment on code you
  did not read.

Reply in this shape
Strengths (specific, with file references)
Issues: Critical (must fix), Important (should fix), Minor (nice to have)
Declined to judge
Recommendations
Assessment: ready to merge? Yes, No or With fixes. Reasoning in one or two sentences.
```

The severity levels and report shapes behind this template are in [severity-and-reporting.md](severity-and-reporting.md).

### Two separate briefs for two axes

For a branch or PR, a strong pattern is two reviewers in parallel, each with a fresh context.

- Standards. Hand it the diff commands, the commit list (`git log --oneline <base>..HEAD`), the list of standards files and the smell baseline from [review-procedure.md](review-procedure.md) pasted in full, since it has no other access to it. Ask it to report each place the diff breaks a documented rule (cite the file and the rule) and each smell it sees (name it and quote the hunk). Documented breaches can be hard violations, smells are always judgement calls, and a documented rule overrides a smell. Skip what tooling enforces. Under 400 words.
- Spec. Hand it the same diff commands and commit list plus the spec text or path. Ask for requirements missing or partial, behavior nobody asked for, and requirements that look implemented but wrongly, quoting the spec line for each. Under 400 words. With no spec, skip this reviewer and say so.

Confirm the ref resolves and the diff is not empty before you start either one, so a bad ref fails once instead of inside two reviewers.

Present the two reports under separate headings, lightly cleaned, and do not merge or rerank them. End with one line giving the count per axis and the worst issue within each axis.

How to run many reviewers, an adversarial pass, and merge what they return is in [independent-reviewers.md](independent-reviewers.md).

### A short prompt for a second model

When a different model reviews what one model wrote, a short brief still needs the spec and the expected behavior.

```text
Review this change for correctness, security and fit with our project conventions.
The spec says <X>. The change should <Y>. Prove each issue from the code, and label
each one must fix, should fix, nit or question.
```

Different models miss different things. The writer then addresses the feedback, and a person makes the final call. When to seek an outside voice is in [second-opinion-and-doubt.md](second-opinion-and-doubt.md).

## Act on the answer

1. Fix critical issues at once.
2. Fix important issues before you go on to the next task.
3. Note minor issues for later, as follow-ups with an owner.
4. Check each point against the code before you change anything. If the reviewer is wrong, push back with the technical reason and the code or test that proves it, or ask for clarification. Never argue with valid feedback.
5. Rule on every line in the reviewer's declined-to-judge list.

The full method for handling review feedback is in [receiving-review.md](receiving-review.md).

### Example

```text
[Task 2 done: added verifyIndex() and repairIndex() with 4 issue types]

BASE_SHA=a7981ec   (the commit that closed task 1)
HEAD_SHA=3df7661

Reviewer brief: description as above, requirements are task 2 of
docs/plans/deployment-plan.md, range a7981ec..3df7661.

Reviewer returns
  Strengths: clean structure, real tests (18, edge cases included)
  Important: no progress output during long repairs (indexer.ts:130)
  Minor: magic number 100 for the report interval (indexer.ts:88)
  Assessment: with fixes

Requester: adds the progress output, files the minor item, moves to task 3.
```

## Reviewing for others, turnaround

When someone asks you for a review, respond quickly. One business day is the most, not the goal. A typical change should get through several rounds in a day. A fast first reply matters more than a fast final approval. For a very large change, ask the author to split it rather than reviewing it whole.

## Headless defaults

| Question | Default |
|---|---|
| Is a review needed | Yes, before any merge and after any multi-file task |
| Which base | The merge base with the default branch, or the commit before the task |
| No subagents available | Run the review yourself with [review-procedure.md](review-procedure.md), in separate passes per axis |
| Reviewer and you disagree | Keep your position only with evidence. Report the disagreement to the owner |

## Excuses to refuse

| Excuse | Reality |
|---|---|
| "It is simple, it does not need review" | Simple changes break unread callers |
| "I will review the diff myself instead of sending it out" | When you are coordinating, an inline review burns the context you need to keep driving. Send it out and get only the findings back |
| "The reviewer needs my whole session to understand it" | Hand over chosen context, not history. That keeps it on the work, not your reasoning |
| "I wrote it, so I know it is right" | Authors are blind to their own assumptions |
| "The tests pass, so the review is a formality" | Tests miss design, security and scale |
| "I will fix the important ones later" | Fix them before the next task, or they compound |

## Related

- [review-procedure.md](review-procedure.md) shares "code review". What the reviewer does with your brief.
- [severity-and-reporting.md](severity-and-reporting.md) shares "review report". The severity levels and report shapes the reviewer uses.
- [receiving-review.md](receiving-review.md) shares "review feedback". How to act on what comes back.
- [independent-reviewers.md](independent-reviewers.md) shares "reviewer subagent". Several fresh-context reviewers and merging their output.
- [second-opinion-and-doubt.md](second-opinion-and-doubt.md) shares "second model review". When an outside voice is worth it.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) shares "brief". General rules for any subagent brief.
- [../split-work/prompt-templates.md](../split-work/prompt-templates.md) shares "review prompt". More reviewer prompt templates.
- [../ship-it/pull-requests.md](../ship-it/pull-requests.md) shares "review before merge". The PR that carries the change to review.
