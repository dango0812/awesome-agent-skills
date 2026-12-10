# Usability testing

How to plan, moderate, analyze and report a usability test so it finds the real problems in a design and rates them honestly.

Keywords: usability test, usability testing, user testing, think aloud, moderated test, unmoderated test, guerrilla testing, task design, task success rate, time on task, error rate, sus, system usability scale, severity rating, moderator guide, prototype test, 사용성 테스트, 사용성 평가, 사용자 테스트, 씽크 얼라우드, 과제 성공률, 과업 설계, 심각도

## When to open this

- Someone wants to know if a design, prototype or live flow works.
- You must write tasks, a moderator guide or a test report.
- You must rate and rank usability problems.

Coding a think-aloud transcript cell by cell uses the usability lens in [interview-lenses-customer.md](interview-lenses-customer.md). The visual quality of an interface itself is the `ui-quality` card.

## Choose the format

| Format | Use it when | People | Session | Output |
| --- | --- | --- | --- | --- |
| Moderated remote | Complex flows, you need the why | 5 to 8 | 45 to 60 min | Rich qualitative |
| Unmoderated remote | Simple tasks, quick check | 10 to 20 | 15 to 20 min | Metrics plus video |
| In person | Physical products, context matters | 5 to 10 | 60 to 90 min | Very rich qualitative |
| Guerrilla | Fast feedback in public spaces | 3 to 5 | 5 to 10 min | Rapid signals |
| A/B test | Comparing two live designs on behavior | 100 or more | Varies | Statistical comparison |

How many people. Five users in one group find most problems (the classic model gives about 84 percent with a per-user discovery rate of 0.31; guides often quote 75 to 85 percent). Use about 5 per distinct user group, 3 to confirm one fix, 8 to 10 per design to compare designs, and 20 or more when you need task metrics with confidence. The math and caveats are in [user-research-planning.md](user-research-planning.md). A small test finds problems. It never measures how common they are.

## Plan

Turn vague goals into testable questions: "Can users complete checkout in under 3 minutes?" rather than "Is it easy?"; "Which of A or B do users choose for this task?" rather than "Do they like it?"; "Can users find settings without hints?" rather than "Does it make sense?"

```text
Project:            Date:           Researcher:
Research questions: 1. ... 2. ... 3. ...
Participants:       target user type, count, recruitment source, incentive
Method:             moderated or unmoderated, remote or in person, minutes, tool
Tasks:              each with its success criterion
Metrics:            completion target, time target, error target, satisfaction target
Schedule:           pilot date, session dates, analysis date, report date
```

Pilot first, always. One or two sessions with colleagues to check that tasks are understood without help, the session fits the slot, the recording captures screen and audio, and the follow-up questions make sense.

## Write tasks

A task is a scenario, a goal and a success criterion.

```text
Scenario: You are planning a trip to Paris next month.
Goal:     Book a hotel for 3 nights within your budget.
Success:  You reach the confirmation page.
```

| Bad task | Problem | Better task |
| --- | --- | --- |
| "Find the settings" | Gives away the answer | "Change your notification preferences" |
| "Use the dashboard" | Vague | "Find how many sales you made last month" |
| "Click the blue button" | Prescribes the path | "Submit your order" |
| "Do you like this?" | Asks for opinion | "Rate how easy that was, 1 to 5" |

Do not use the words on the interface in the task, or you test word matching. Write the expected path before the session.

Task kinds: exploration ("look around and tell me what this does"), specific (core flow), comparison (which of two menus), stress (what if payment fails). Order them warm-up (easy), core flow, secondary flow, edge case, then free exploration.

## Moderate

Think-aloud instruction, in your own words: "As you work, please think out loud. Tell me what you are looking at, what you are thinking and what you are trying to do. There are no wrong answers. We are testing the design, not you."

Prompts when they go quiet: "What are you thinking right now?" "What do you expect to happen?" "What are you looking for?" "Tell me more about that."

| Situation | Say |
| --- | --- |
| They ask for help | "What would you do if I were not here?" |
| They are stuck | "What are your options?" Wait about 30 seconds before any hint, and record that a hint was given |
| They apologize | "You are doing fine. We are testing the design." |
| They wander off task | "Interesting. Let us come back to the task." |
| They criticize | "Tell me more about that." Never defend the design |

| Leading | Neutral |
| --- | --- |
| "Did you find that confusing?" | "How was that?" |
| "The search is over here." | "What do you think you should do?" |
| "Don't you think X is easier?" | "Which do you prefer, and why?" |
| "Did you notice the tooltip?" | "What happened there?" |

After each task: "How difficult was that, 1 to 5?" "What, if anything, was confusing?" "What would you improve?" After all tasks: "What stood out?" "What was the best and worst part?" "Would you use this? Why or why not?"

Record behavior (where they clicked, where they paused, what they re-read) separately from what they say. The two can disagree.

Session checklist. Before: plan final, tasks piloted, recording tested, consent form, prototype reachable, note template. During: consent, think-aloud explained, recording on, one task at a time, ratings collected, debrief questions, thanks and incentive. After: notes organized, recording saved, first impressions written, issues logged.

## Analyze

Severity scale.

| Severity | Meaning | Action |
| --- | --- | --- |
| 4 Critical | The user cannot complete the task | Fix now |
| 3 Major | Real difficulty, considers giving up | Fix before release |
| 2 Minor | Hesitation, recovers alone | Fix when possible |
| 1 Cosmetic | Noticed, no effect on the task | Low priority |

The usability interview lens uses three labels (blocking, slowing, cosmetic). Blocking equals 4, slowing covers 3 and 2, cosmetic equals 1. Use the four-level scale in reports.

Problem type helps choose the fix: findability (could not find it), clarity (found it, did not understand it), trust (understood it, not sure it worked), system error.

Issue record.

```text
Issue ID:       Severity 1 to 4:    Frequency: x of y participants
Task:           Timestamp:
Observation:    what happened, as fact
Quote:          "..."
Hypothesis:     why it might happen
Recommendation: the proposed change
Affected users: which persona or segment
```

Signals to act on. Completion under 80 percent, time on task over twice the expected time, error rate over 20 percent, satisfaction under 3 of 5, the same confusion in 3 or more sessions, repeated frustration said aloud, workaround attempts, feature requests in the middle of a task.

Priority equals frequency times severity. For example, "cannot find X" in 4 of 5 sessions at critical is high; a confusing label in 3 of 5 at major is high; slow loading in 2 of 5 at minor is medium; a typo in 1 of 5 is low.

## Metrics

| Metric | How | Usual target |
| --- | --- | --- |
| Completion rate | Successes divided by attempts | Over 80 percent |
| Time on task | Average or median seconds | Under twice the expected |
| Error rate | Errors divided by attempts | Under 15 percent |
| Task satisfaction | Average post-task rating | Over 4 of 5 |
| System Usability Scale | Standard 10-item questionnaire, scored 0 to 100 | 68 is about average |
| Net promoter score | Percent promoters minus percent detractors | Above 0 |

System Usability Scale scoring: for odd items subtract 1 from the answer, for even items subtract the answer from 5, sum the ten results and multiply by 2.5. A score is not a percentage.

With 5 to 8 people, report metrics as counts ("4 of 5 completed"), not percentages, and never as population rates.

## Report

```text
Usability test report: <project>, <date>

Overview
- Participants: <n> matching <persona>
- Method: <format>
- Tasks: <n> covering <scope>

Key findings
1. <most critical problem and its effect>
2. ...
3. ...

Task results
- Task 1 <name>: completed 4 of 5, median time 2:15 (target 2:00), errors 1.2 per attempt, rating 4.2 of 5
- Task 2 <name>: completed 3 of 5, median 4:30 (target 3:00), errors 3.1, rating 3.1, below target

Top recommendations
1. <highest priority fix>
2. ...
3. ...
```

Each finding gets a title, severity, frequency, affected tasks, what happened, evidence (participant quotes and video timestamps), effect on users and business, and a recommendation with its reason. Add before and after mockups if helpful.

## Mistakes to avoid

- Tasks that name the button or give away the path.
- Helping too early, then counting the task as a success.
- Reporting "60 percent struggled" from five people.
- Mixing what users said they would do with what they did.
- No pilot, so the first real participant debugs the setup.
- Testing with colleagues or power users only, when the design is for newcomers.

## Related

- [interview-lenses-customer.md](interview-lenses-customer.md) - think aloud; the usability lens for coding transcripts.
- [user-research-planning.md](user-research-planning.md) - sample size; how many participants and why.
- [personas-and-journey-maps.md](personas-and-journey-maps.md) - pain points; where usability problems sit in a journey.
- [atomic-insights-and-repository.md](atomic-insights-and-repository.md) - prioritization; ranking findings by frequency and severity.
- [qualitative-synthesis.md](qualitative-synthesis.md) - usability notes; synthesizing findings across studies.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md) - a/b test; comparing designs statistically.
