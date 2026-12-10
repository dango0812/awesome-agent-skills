# Second opinion

How to get an independent cold read of the session from a reader who never saw the conversation, present it in full, and decide with the person whether a challenged premise should change.

Keywords: second opinion, outside view, cold read, independent review, steelman, fresh eyes, subagent review, another model, challenged premise, cross-check, devil's advocate, bias check, 제2의 의견, 외부 시각, 독립 검토, 스틸맨, 새로운 시각, 서브에이전트, 전제 반박, 교차 검증

## When

After the premise challenge and before the approaches. It is optional. Offer it in one question. A memo session skips it.

Tell the person what it is. An independent reader will see the problem statement, the key answers, the premises and any landscape findings, as a structured summary, without having seen the conversation, and it takes a few minutes. If they decline, skip it and remember it did not run, since the design note leaves out the perspective section and a defended premise cannot count as a signal.

Headless, run it if you can start a helper with fresh context, since it costs only time. Otherwise skip it and note that.

## Build the context block

- The mode, startup or builder.
- The problem statement.
- The key answers, one or two sentences per question, with the person's own words quoted.
- Landscape findings, if a search ran.
- The agreed premises.
- Project context. Its name, languages and recent activity.

Use roles or initials for customers, never names or deal amounts.

Write the whole prompt to a private file and pass the file, never paste the person's words into a shell command. Start the prompt by telling the reader what it may read. It should review the repository and the context, not your own instruction files, skill files or agent settings, and it should answer directly without running any installed skills or hooks.

## Prompts

Startup mode. The reader is an independent technical advisor reading a summary of a startup brainstorm. Ask for four things, briefly and directly, with no preamble.

1. The strongest version of what this person is trying to build, in two or three sentences.
2. The one thing in their answers that reveals most about what they should actually build. Quote it and say why.
3. One agreed premise the reader thinks is wrong, and what evidence would prove the reader right.
4. With 48 hours and one engineer, what prototype it would build. Specific stack, features, and what it would skip.

Builder mode. Same reader, for a builder brainstorm.

1. The coolest version of this they have not considered.
2. The one thing in their answers that shows what excites them most. Quote it.
3. The existing open source project or tool that gets them halfway, and the half they would still need to build.
4. With one weekend, what it would build first. Be specific.

## Which reader

- Best is a different model or a different tool, since it has different blind spots.
- Next is a helper agent with fresh context. It has no conversation bias, but it runs on the same system, so weigh its agreement with that in mind.
- Wait for the answer before going on. If it runs in the background, wait for its completion notice.
- Errors never block. On an authentication failure, a timeout of about five minutes, or an empty answer, fall back to the next reader. If every reader fails, say the second opinion was unavailable and go on.
- A refusal, an empty or malformed answer, or a timeout is missing coverage. Never report it as a clean result.

## Present it

Show the full answer verbatim under a heading that names the reader, for example "Second opinion (fresh helper)". Do not trim or summarize it.

Then give a synthesis of three to five bullets.

- Where you agree with it.
- Where you disagree, and why.
- Whether the challenged premise changes your recommendation.

## A challenged premise

If the reader challenged an agreed premise, ask the person in one question. Quote the premise and the reader's argument, then offer two choices. Revise the premise, or keep it and go on to the approaches.

- Revise. Change the premise and note the revision in the design note.
- Keep. Go on. If the person explains why they disagree, with real reasoning, note it. Defending a premise with reasoning is a strong signal about the person. Dismissing it without a reason does not count.

The 48-hour or weekend prototype it suggested can seed the lateral approach in [alternatives.md](alternatives.md).

## In the design note

If it ran, add a section with the cold read. The steelman (or coolest version), the key insight, the challenged premise and the prototype suggestion, verbatim or closely paraphrased. If it did not run, leave the section out entirely.

## Related

- [premise-challenge.md](premise-challenge.md) - premises; what the outside reader tests.
- [alternatives.md](alternatives.md) - lateral approach; where the prototype idea can go.
- [design-review-loop.md](design-review-loop.md) - fresh reader; the cold review of the written note.
- [design-exploration.md](design-exploration.md) - outside design voices; the same idea for visual direction.
- [../code-review.md](../code-review.md) - independent reviewer; fresh-context review of code.
- [../split-work/writing-briefs.md](../split-work/writing-briefs.md) - subagent brief; what a fresh reader needs in its prompt.
