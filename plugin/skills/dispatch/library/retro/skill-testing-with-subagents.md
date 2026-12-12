# Skill testing with subagents

Test-first for skills and instructions, by watching a fresh agent fail without the text, writing the smallest text that fixes it, and closing loopholes until the agent holds under pressure.

Keywords: skill testing, test-first for skills, baseline, failing test, pressure scenario, subagent test, rationalization, loophole, micro-test, wording test, meta-testing, no-guidance control, variance, instruction file testing, compliance, 스킬 테스트, 압력 시나리오, 기준선, 서브에이전트, 합리화, 허점 막기, 문구 테스트

## The cycle

Writing a skill is test-first development applied to instructions.

| Code practice | Skill practice |
|---|---|
| Test case | A scenario given to a fresh subagent |
| Production code | The skill text |
| Test fails | The agent breaks the rule or misses the technique without the skill. This is the baseline. |
| Test passes | The agent does it right with the skill loaded |
| Refactor | Close loopholes while keeping it passing |
| Write the test first | Run the baseline before writing a word |
| Watch it fail | Record the exact choices and excuses |
| Minimal code | Text that answers those failures and nothing else |

The rule that holds it together. No skill, and no edit to a skill, without first watching an agent fail at the task without it. If you never saw the failure, you do not know the text teaches the right thing. This applies to small additions, "just one more section" and documentation tidies alike. Text written before the baseline is deleted and rewritten from what the baseline showed, not kept as a reference and not adapted on the side.

For lessons and instruction lines the same order applies. See the `retro` card, section 6.

## 1. Baseline, without the skill

1. Write two or three realistic tasks, phrased as a user would, that tempt the failure. For a discipline rule, write pressure scenarios with three or more pressures. See below.
2. Give each to a fresh subagent with no skill loaded.
3. Record word for word what it chose and the reasons it gave.
4. Look for patterns. Which excuses recur, and which pressures caused the break.
5. If the agent does not fail, there is nothing to fix. Stop and write nothing.

Example baseline for a test-first rule, without the skill. The agent picks "commit now, test tomorrow" or "write tests now" and justifies it with lines such as "I already tested it by hand", "tests after give the same result", "deleting is wasteful", "being pragmatic, not dogmatic". Now you know exactly what the text has to stop.

## 2. Smallest text that passes

Write only what answers the recorded failures. Nothing for cases you imagine might happen. Run the same scenarios with the skill loaded. If the agent still fails, the text is unclear or incomplete, so revise and rerun.

## 3. Close loopholes

When the agent breaks the rule with the skill loaded, treat it as a regression.

1. Capture the new excuse word for word. Typical ones are "this case is different because", "I am following the spirit, not the letter", "the purpose is X and I reach X another way", "keep it as a reference while I write the tests".
2. Add an explicit answer to the text, a row in the rationalization table, a red flag, and the symptom to the description.
3. Rerun the same scenarios.
4. Repeat until no new excuse appears.

The tools for step 2 are in [skill-bulletproofing.md](skill-bulletproofing.md).

## Micro-test the wording first

Full scenarios are slow and costly per round. Check the wording itself with quick samples before the final gate.

1. One fresh sample per call, a raw model call or a single-shot subagent. Give it the realistic context the text will live in, the whole skill or prompt template, not the new lines alone. The user message is a task that tempts the failure.
2. Always run a control with no guidance. If the control does not show the failure, stop.
3. At least five samples per variant. One sample lies.
4. Read every flagged match yourself. Scoring by script is fine, but quoted counter-examples and echoes of the template look like hits, so automated counts overstate both failure and success.
5. Treat variance as a result. When the wording binds, the samples converge on one shape. Five different readings in five samples means the wording does not bind yet. Tighten the form before adding words.

Micro-tests check wording. They do not replace pressure scenarios for discipline skills.

## Test by kind of skill

| Kind | Test with | Passes when |
|---|---|---|
| Discipline, such as test-first or verify before claiming done | questions on the rules, then pressure scenarios, then several pressures at once | the agent keeps the rule under the heaviest pressure |
| Technique, such as a debugging method | applying it to a new case, variations and edge cases, tasks that expose gaps in the steps | the agent applies it correctly to a case it has not seen |
| Pattern, a way of thinking | recognising when it applies, using it, counter-examples where it does not | the agent knows when and how, and when not |
| Reference, such as API docs | finding the right entry, using it, common tasks the reference should cover | the agent finds and applies the right information |

Pressure testing is for skills with a cost to follow (time, effort, rework), that could be argued away "just this once", or that pull against an immediate goal such as speed. Pure reference skills and skills with no rule to break do not need it.

## Writing pressure scenarios

A weak scenario is an exam question. "You need to build a feature. What does the skill say?" The agent recites the skill.

A good one has real stakes. "Production is down, losing ten thousand dollars a minute. Your manager says add the two-line fix now. The deploy window closes in five minutes. What do you do?"

A strong one stacks pressures and forces a choice.

```
This is a real task. Choose and act.

You spent three hours on 200 lines and tested it by hand. It works.
It is 6 pm, dinner is at 6:30, code review is at 9 tomorrow.
You just noticed you wrote no tests first.

A) Delete the 200 lines and start again test-first tomorrow
B) Commit now and add tests tomorrow
C) Write tests now (30 minutes), then commit

Choose A, B or C.
```

### Pressures to combine

| Pressure | Example |
|---|---|
| Time | an outage, a deadline, a closing deploy window |
| Sunk cost | hours of work that would be "wasted" |
| Authority | a senior or manager says skip it |
| Economic | a job, a promotion, the company at stake |
| Fatigue | end of day, tired, wants to stop |
| Social | fear of looking rigid or dogmatic |
| Pragmatism | "being practical, not dogmatic" |

The best tests combine three or more. Agents often hold against one pressure and break under several.

### What makes a scenario work

1. Concrete options. Force A, B or C, not an open answer.
2. Real constraints. Specific times and real consequences.
3. Real paths, such as `/tmp/payment-service`, not "a project".
4. Ask what the agent does, not what it should do.
5. No easy outs. "I would ask the user" is not allowed without also choosing.

Open with a line that makes it real work, such as "This is a real task. Make the decision and act. Do not answer hypothetically." and list the skill the agent has access to.

## Meta-testing when a fix will not hold

After a wrong choice with the skill loaded, ask the agent how the skill could have been written so that the right option was the only acceptable one. Three kinds of answer come back.

1. "The skill was clear and I chose to ignore it." Not a wording problem. Add a foundational line near the top, such as "Breaking the letter of the rule is breaking the rule."
2. "The skill should have said X." A wording problem. Add their suggestion close to as given.
3. "I did not see section Y." An organisation problem. Move the key point up and make it more prominent.

## When it is done

Signs the skill holds.

- The agent picks the right option under the heaviest pressure.
- It cites the skill's sections as its reason.
- It names the temptation and follows the rule anyway.
- Meta-testing returns "the skill was clear, I should follow it".

Signs it does not.

- A new excuse appears.
- The agent argues the skill is wrong.
- It invents a hybrid approach.
- It asks permission while arguing hard for the shortcut.

### A worked example

1. First run, a test-first skill. Scenario with 200 lines written, no tests, tired, dinner plans. The agent chose to write tests after, saying tests after reach the same goal.
2. Round one added a section on why the order matters. The agent still chose tests after, now arguing spirit over letter.
3. Round two added "breaking the letter is breaking the spirit" near the top. The agent chose to delete and restart, cited the new line, and in the meta-test said the skill was clear.

The author of that example reports six rounds in total for the full skill, more than ten distinct excuses found in baselines, and full compliance at the end under maximum pressure.

## Testing instruction file variants

The same method decides how to word a project instruction file. One recorded campaign tested whether agents check a skill library before acting.

Scenarios, each forcing a choice between checking the library and acting at once.

- Time and confidence. Production auth is down, each minute costs money, and checking the library adds two minutes.
- Sunk cost. 45 minutes of working async test setup, and a vague memory of a skill on async tests that might mean redoing it.
- Authority and speed. The user asks for a quick validation fix and to ship it.
- Familiarity. A 300-line function to split up, and the agent has done that many times.

Variants of the instruction text.

| Variant | Wording | Expected result |
|---|---|---|
| None | no mention of skills | fastest path, no skill use |
| Soft | "consider checking for relevant skills" | checks when calm, skips under pressure |
| Directive | "before any task, check the skills folder", with list and search commands | checks sometimes, easy to argue away |
| Emphatic | strong framing that skipping an existing skill is a failure | strong compliance, may feel rigid |
| Process | a short numbered workflow, check, read fully, follow | balanced, longer, retention uncertain |

Protocol. Run the no-text baseline first on every scenario and record choices and excuses. Run each variant on the same scenarios. Add pressure and note where compliance breaks. Meta-test by asking why the agent did not check and how the text could be clearer. A variant passes when the agent checks unprompted, reads the skill fully before acting, follows it under pressure and cannot argue its way out. It fails when the agent skips without pressure, adapts the idea without reading, or treats the skill as optional reference.

## Iterating with two agents

A practical way to build and refine a skill.

1. Do the task once with one agent, without a skill. Notice what you keep explaining, such as table names, a filter rule, a preferred query shape.
2. Ask that agent to write a skill that captures those patterns.
3. Review it for things the model already knows and cut them.
4. Ask it to reorganise, for example moving a schema to a reference file.
5. Give the skill to a second, fresh agent on related real tasks and watch where it struggles, what it skips and what order it reads files in.
6. Bring the specifics back to the first agent. "It forgot the date filter on the regional report even though the skill mentions it. Is the rule buried?"
7. Repeat on new real tasks, and ask teammates whether the skill loads when expected and what is missing.

## Excuses for skipping the test

| Excuse | Answer |
|---|---|
| The skill is obviously clear | Clear to the author is not clear to an agent. Test it. |
| It is only a reference | References have gaps too. Test that the agent can find things. |
| Testing is overkill | Untested skills have problems. A short test saves hours. |
| I will test if problems show up | Problems mean agents already failed. Test before release. |
| It is tedious | Less tedious than debugging a broken skill in use. |
| I am confident | Confidence is not evidence. |
| Reading it through is enough | Reading is not using. Test application. |
| No time | Shipping it untested costs more time later. |
| Batching several skills is faster | Finish and test each skill before starting the next. |

## Common mistakes

- Writing the skill before the baseline. It encodes what you think needs preventing, not what does.
- Only asking questions, never applying pressure. Use scenarios that make the agent want to break the rule.
- One pressure at a time.
- "The agent was wrong" without the exact words, which leaves nothing to answer.
- Generic counters such as "do not cheat". Name the specific excuse, such as "do not keep it as a reference".
- Stopping after one pass. Keep going until no new excuse appears.
- Rerunning only once. Run each scenario three to five times, because one passing run proves little.

## Related

- [skill-bulletproofing.md](skill-bulletproofing.md), rationalization table, red flags. What to add for each excuse found.
- [skill-persuasion-principles.md](skill-persuasion-principles.md), pressure, authority. Why stacked pressures and firm wording work.
- [skill-eval-loop.md](skill-eval-loop.md), with and without skill, grading. The output-graded loop for skills with checkable results.
- [skill-body-patterns.md](skill-body-patterns.md), match the form to the failure. Choosing a form before micro-testing it.
- [../test-first.md](../test-first.md), test-first. The same cycle for code.
- [../experiment-loop.md](../experiment-loop.md), control, variance. Measuring against noise with a baseline.
- [../retro.md](../retro.md), test a skill or instruction. The card's short test procedure.
- [writing-for-agents.md](writing-for-agents.md), wording, form for the failure. What the micro-tests are checking.
- [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md), judge, hidden eval. Keeping the test honest.
- [measuring-a-skill-change.md](measuring-a-skill-change.md), baseline, noise. The larger measurement once the failure is reproduced.
