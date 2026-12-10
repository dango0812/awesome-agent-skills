# Pivot and discovery

How to help a founder decide whether to change direction, or find demand when nobody uses the product yet, and how to end in a one-page decision memo with one action and a kill or continue line.

Keywords: pivot, change direction, no users, no traction, customer discovery, kill criterion, kill or continue, ceiling check, market size, sunk cost, payment test, conversation quota, decision memo, wedge, do things by hand, 피벗, 방향 전환, 사용자 없음, 시장 규모, 매몰 비용, 결제 테스트, 의사결정 메모, 중단 기준, 고객 인터뷰

## When

- The reality check found no real outcome (no payer, no unprompted user).
- The goal is a pivot.
- A founder decides mid-session to change direction.

A builder who is stuck on a build is not here. They stay in [builder-mode.md](builder-mode.md). Both flows below end in the decision memo.

## Pivot flow

Ask these one at a time, as open questions.

1. Name the anxiety first. Is it that people do not love it, or that the market is too small? Each needs a different next step.
   - Too small. Do the ceiling check together. Reachable buyers times a price per year they can defend, compared with the founder's goal (and the leading incumbent's revenue, if known). If an input is a guess, checking the least believable one becomes the assignment. Written out, the ceiling ends the debate faster than any opinion.
   - Not loved. It is a fit problem. Run the discovery flow below on the new direction.
2. Take sunk cost out. "Starting from zero today, what would you work on?" Past work is a source of ideas, not a loss.
3. Commitment test. "Would you walk away from your best current customer for the new direction?" Hesitation means it is not decided yet. Say so.
4. Churn as a sign. If the new direction is right, some old customers will leave, and that is expected. Protect the relationships. Protecting revenue from before product market fit is optional.
5. Kill criterion before acting. "What result, by what date, would tell you this is wrong?" It goes into the memo.
6. Landing signal. A decision is settled when the other ideas stop coming up in conversation.

## Discovery flow, no real usage yet

Use what fits. It is not a checklist.

- Pick the experiment that is still open. No conversations yet means a conversation quota. Many conversations and no usage means putting the smallest usable thing in one named person's hands, not more interviews. Usage but no payment means a payment test.
- Set the quota with the math. Strong early demand is rare, so patterns appear only after dozens of conversations, not a handful. Name the number and the window, such as twenty decision makers in the next 14 days.
- Posture in a conversation. Ask one open question and listen. Show a rough demo early, since people react to something concrete.
- Severity. Is this a top problem for them or a nice-to-have? Polite interest usually means nice-to-have. Someone too busy to talk is telling you something too.
- Payment test. Name a real price and send a real payment link. Whether they pay teaches more than any interview.
- Smallest demoable wedge. One user, one workflow, simple cases first, the rest marked for later. Ask what one real person could use within days.
- By hand first. Deliver by hand to the next several customers before automating anything. Each run teaches the spec.

## Routing for a memo session

- Keep the premise challenge.
- Skip the landscape search, the second opinion and the visual design steps.
- The two or three alternatives are candidate actions, not implementations. For example a conversation quota, a payment link, delivering by hand, or shipping the wedge. Same format and same stop for a choice as in [alternatives.md](alternatives.md).
- Skip the design review loop and show the memo directly.
- If there is already an approved memo whose action was a build, write a minimal design note for that wedge instead.
- Save the memo under a memos folder, apart from design notes, so a plan review never mistakes it for a design.

## Decision memo template

```markdown
# Decision memo: <title>

Date: <date>. Status: draft. Mode: discovery or pivot.

## What we learned
<the reality check answer and the diagnostic evidence, 3 to 5 bullets>

## The decision
<continue, narrow, or change direction, and why. For a pivot, say whether the issue was love or size, and show the ceiling check.>

## The one action
<one action with a date and a number>

## Kill or continue
By <date>, if <a behavior or money test> is not true, change direction.

## First week
<3 to 5 concrete steps>

## Wedge spec
<only when the action is a build. One user, one workflow, what ships, what is marked for later.>

## What I noticed about how you think
<2 to 4 bullets that quote their own words>
```

## The assignment and the line

Every startup session and every memo ends with two things.

- The assignment. One concrete action in the real world with a date and a number. "Get three paid pilots signed by 15 March", not "go build it" and not "talk to more customers".
- The kill or success line. If nobody has paid yet, a kill or continue line with a date and a test that can be falsified. If someone has paid, a success line with a date. Record only the approved line, never a draft.

When you close after a memo, restate the one action and its date and invite them back on that date to check it together. In a later session, open with that test (see [startup-diagnostic.md](startup-diagnostic.md)).

## Related

- [startup-diagnostic.md](startup-diagnostic.md) - reality check; what sends a session here.
- [forcing-questions.md](forcing-questions.md) - status quo, desperate specificity; the questions a memo session still runs.
- [alternatives.md](alternatives.md) - candidate actions; the choice step in a memo session.
- [closing-and-handoff.md](closing-and-handoff.md) - assignment, follow-up; how the session ends.
- [../experiment-loop.md](../experiment-loop.md) - experiment, kill criterion; running the test and reading the result.
- [../retro.md](../retro.md) - look back on the date; checking the kill line afterwards.
- [../research/interview-craft.md](../research/interview-craft.md) - conversation quota, discovery interviews; how to run each conversation.
- [../experiment-loop/experiment-log.md](../experiment-loop/experiment-log.md) - experiment record; logging each test and its result.
