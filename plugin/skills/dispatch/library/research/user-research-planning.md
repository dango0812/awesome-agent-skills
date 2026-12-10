# User research planning

How to pick the right research method for the goal, size the study honestly, recruit the right people and write a plan before anyone talks to a user.

Keywords: user research, ux research, research plan, study design, research method, method selection, generative research, evaluative research, discovery research, validation, sample size, saturation, how many interviews, how many users, participant criteria, screener, recruitment, incentive, diary study, card sorting, concept test, 사용자 조사, 사용자 리서치, 리서치 계획, 조사 설계, 인터뷰 몇 명, 표본 크기, 참가자 모집, 스크리너

## When to open this

- Someone asks "how should we research this", "how many users should we talk to", or "write a research plan".
- A study is about to start and nobody has said whether it is meant to discover problems or test a solution.
- You need to judge someone else's plan before it goes to the field.

Transcript coding is in [interview-coding-and-reliability.md](interview-coding-and-reliability.md). Turning coded notes into insights is in [atomic-insights-and-repository.md](atomic-insights-and-repository.md). Surveys are in [survey-design-and-sample-size.md](survey-design-and-sample-size.md). Usability sessions are in [usability-testing.md](usability-testing.md).

## Step 1. Name the goal before the method

The goal decides everything. Write it in one line before choosing anything else, plus the product decision the study feeds.

| Goal | What you do not know yet | Methods that fit | What comes out |
| --- | --- | --- | --- |
| Generative (discovery) | The problem itself | Semi-structured interviews, contextual inquiry, diary studies | Themes, unmet needs, jobs people are trying to get done |
| Evaluative | Whether a solution works | Moderated or unmoderated usability tests, concept tests | Task success, problems rated by severity |
| Validation | Whether there is demand at scale | Surveys, preference tests, fake-door tests, live A/B tests | Counts, shares, effect sizes |

The most common and most expensive mistake is using an evaluative method for a generative goal, such as trying to usability-test your way to a product strategy. A usability test cannot find unmet needs, and an interview cannot measure task success.

Methods also sort on two axes. Attitudinal methods capture what people say. Behavioral methods capture what they do. Qualitative methods answer why and how. Quantitative methods answer how many. Strong studies combine them. Qualitative work surfaces a hypothesis, and quantitative work sizes it.

### Which method for which question

| Question | Best method | Typical sample |
| --- | --- | --- |
| What do users do? | Analytics, observation | 100 or more events or sessions |
| Why do they do it? | Interviews | 8 to 15 people |
| How well can they do it? | Usability test | 5 to 8 per user group |
| What do they prefer? | Survey, preference test, A/B test | 50 or more for a preference test, sized by formula for a survey |
| What do they feel over time? | Diary study, repeated interviews | 10 to 15 people |
| How should content be grouped? | Card sorting | 15 to 30 people |

Typical calendar time from plan to report: interviews 2 to 4 weeks, usability tests 1 to 2 weeks, surveys 1 to 2 weeks, card sorts about 1 week, diary studies 2 to 8 weeks, live A/B tests 1 to 4 weeks. A live product experiment belongs to `data-analysis`, which covers hypothesis, sample size and readout.

### Which lane is this, if the request is broad

| The request sounds like | Lane |
| --- | --- |
| "How many users do we interview, and how do we synthesize?" | Product and user research, this file and its siblings |
| "How big is the market, and how do we survey it?" | [market-sizing-and-segmentation.md](market-sizing-and-segmentation.md) and [survey-design-and-sample-size.md](survey-design-and-sample-size.md) |
| "What are people saying online right now?" | [social-listening-pulse.md](social-listening-pulse.md) |
| "Prep me on this company or person" | [entity-dossier.md](entity-dossier.md) |
| A clinical trial design, R&D budget, literature review, patent or grant search | The specialized research topics listed in `research/index.md` |

Look at the workspace before asking. A file named like an interview guide, a protocol or a market model usually settles the lane. If it is still unclear in a live session, ask one question that names the two candidate lanes and recommends one. In a headless run, pick the lane the request words point to most strongly, and state the choice in the report. If a request crosses two lanes, do the stronger one first and say the second is next. Do not quietly run both.

## Step 2. Write research questions that can be answered

List three to five questions. One is primary. The rest are secondary or exploratory.

| Vague goal | Testable question |
| --- | --- |
| "Is it easy to use?" | "Can users complete checkout in under 3 minutes without help?" |
| "Do users like it?" | "Given the same task, which of design A and design B do users pick, and why?" |
| "Does it make sense?" | "Can users find notification settings without hints?" |
| "What do customers want?" | "What did customers do the last time payroll went wrong, and what did it cost them?" |

Also write what is already known (past studies, analytics, support tickets) and what is not known. A plan that skips the first part repeats old research.

Frame questions around the job people are trying to get done and their recent real behavior, never around reactions to a feature idea. "Tell me about the last time you" beats "would you use".

## Step 3. Decide who to talk to

- Define the target by the job and the situation first, then by role or firmographics. Screen for the job, not a job title.
- Write screening questions that check each criterion without revealing what the study is about. A screener that hints at the right answer recruits people who are good at screeners.
- Include at least one question that brings in a range of views, such as heavy and light users, or recent switchers and loyal users.
- Exclusions. Employees and their families, people who joined a study in the last six months, competitors, and anyone with a stake in the answer.
- Decide now whether results will be reported per segment. If yes, recruit enough people in each segment, because the sample rules below hold within a group, not across groups.

Recruitment plan per channel (customer database, user panel, social posts, support contacts) with a target count, dates and incentive. State the incentive amount, form (gift card, account credit, donation) and when it is paid, for example within 5 business days. Over-recruit by about 20 percent to cover no-shows.

## Step 4. Size the study honestly

Sample guidance depends on the method. It is not a power calculation.

**Usability tests.** The share of problems found with n users is 1 minus (1 minus p) to the power n, where p is the chance that one user hits a given problem. With the commonly used p of 0.31, that is about 31 percent with 1 user, 67 percent with 3, 84 percent with 5, 95 percent with 8 and 98 percent with 10. Hence "test with 5 users".

- It holds within one homogeneous group. Plan about 5 per distinct segment.
- Individual 5-person rounds vary a lot. One large study found single rounds catching anywhere from about 55 percent to 100 percent of problems. Run more when stakes or variety are high.
- A small test shows that a problem exists. It never shows how common the problem is. Never write "60 percent of users struggled" from 5 sessions.
- To confirm a single fix, 3 users is enough. To compare two designs, use 8 to 10 per design. To report task metrics with confidence intervals, use 20 or more.

**Interview studies.** A well-known saturation study found that new themes mostly stop appearing by about 12 interviews in a homogeneous group, with the basic themes present by about 6. Saturation is observed, not promised. Track the count of new themes per interview and stop when it flattens. Mixed populations need more, and saturation applies per group.

Sources differ on a default interview count (5 to 8 for a focused round, 8 to 15 for "why" questions, about 12 for saturation). Default to 12 per homogeneous segment for a discovery study, and 5 to 8 for a quick round on a narrow question, and say which you chose.

**Insight threshold.** Decide before fieldwork how many independent participants must show a pattern before it counts as an insight. The default is 3. Raise it for high-stakes decisions or very mixed populations. Anything below the threshold is an anecdote to probe later.

**Confidence label.** Attach one to the plan.

| Label | When |
| --- | --- |
| Low | Pilot, one segment under 5 people, or a single data source |
| Moderate | Method-matched sample in each segment, one data source |
| Moderate to high | Method-matched sample per segment, plus a second source such as analytics or tickets that agrees |

The failure is rarely the sample size itself. It is claiming more than the sample supports. State the method, the n per segment, and what the method can and cannot show.

## Step 5. Write the guide and the analysis plan

The session guide structure is in [interview-craft.md](interview-craft.md) for interviews and [usability-testing.md](usability-testing.md) for tasks. Pilot the guide with one or two people (a colleague is fine) to check timing, clarity and recording.

Decide the analysis approach now, not after the sessions.

- The coding scheme and tags. A simple default set is goal, pain, behavior, context and quote. Add the lens cells from [interview-lenses-customer.md](interview-lenses-customer.md) or [interview-lenses-people-and-groups.md](interview-lenses-people-and-groups.md) when a lens fits.
- How observations map back to each research question.
- The insight threshold and the tie-break rules.
- Where insights will be filed and how they are tagged, from [atomic-insights-and-repository.md](atomic-insights-and-repository.md).

## Plan template

```markdown
# Research plan: <study name>

Researcher: <name>  Stakeholders: <names and roles>
Status: planning | in field | analysis | complete
Dates: <start> to <end>
Product or feature: <name>  Stage: concept | prototype | beta | live

## Decision this informs
<the product decision, who makes it, and by when>

## Goal
generative | evaluative | validation

## Research questions
1. <primary question>
2. <secondary>
3. <secondary>
4. <exploratory>

## What we already know
<past research, analytics, tickets, assumptions to test>

## What we do not know
<gaps this study closes>

## Method
Method: <interviews | usability test | survey | diary study | card sort | concept test | contextual inquiry>
Why it fits the goal: <one or two lines>
Format: moderated | unmoderated, remote | in person
Session length: <minutes>
Tools: <recording, scheduling, prototype>

## Participants
| Criterion | Requirement |
| --- | --- |
| User type | <active, churned, prospect> |
| Job or situation | <the job they must be doing> |
| Experience | <for example, 1 year or more with a similar tool> |
| Company size or market | <if relevant> |
| Region and language | <if relevant> |

Screener questions: <3 to 5>
Exclusions: <employees, recent participants, competitors>
Report per segment: yes | no
Sample: <n per segment and total>, rationale: <method rule>, confidence: <label>

## Recruitment
| Channel | Target | Dates | Incentive |
| --- | --- | --- | --- |

## Guide outline
<intro and consent, warm-up, core topics or tasks, wrap-up>

## Analysis
Coding scheme: <tags or lens>
Insight threshold: <minimum distinct participants, default 3>
Mapping to questions: <how>

## Repository
Where insights go: <path or tool>
Evidence linked to each insight: required
Confidence field per insight: required

## Timeline
| Phase | Dates | Work |
| --- | --- | --- |
| Planning | week 1 | plan, guide, materials |
| Recruiting | weeks 1 to 2 | screen and schedule |
| Fieldwork | weeks 2 to 3 | sessions |
| Analysis | weeks 3 to 4 | coding and synthesis |
| Reporting | week 4 | report and readout |

## Deliverables
Findings report, readout deck, clip reel if recorded, prioritized recommendations, raw data stored under the data policy.

## What this study can and cannot support
<one paragraph>
```

## Questions to settle before fieldwork

Walk these in order. In a live session, ask one at a time with your recommended answer. In a headless run, answer each yourself with the default and list them in the report.

1. Is this study generative or evaluative? Default: name it first, then pick the method from the table.
2. What is the sample size per segment and the saturation rationale, at what confidence? Default: 5 per segment for usability, about 12 for thematic interviews.
3. How many independent participants must support a finding before it is called an insight? Default: 3.
4. Are the questions and tasks framed around the job and recent behavior, or around reactions to a feature? Default: the job and recent behavior.
5. Where will insights be filed and how are they tagged? Default: tag at synthesis time using the atomic scheme.

## Common mistakes

- Starting without a stated goal, then using whatever method the team likes.
- Reporting usability problems as percentages of the population.
- Promoting one memorable quote to a finding.
- Asking people to predict what they would do or pay.
- No consent plan for recordings and transcripts. See [research-ethics-and-privacy.md](research-ethics-and-privacy.md).
- Planning analysis after the sessions, so the data cannot answer the questions.
- No pilot session, so the first real participant debugs the guide.

## Related

- [interview-craft.md](interview-craft.md) - interview guide; how to run the sessions this plan calls for.
- [usability-testing.md](usability-testing.md) - usability test; the evaluative method in depth.
- [survey-design-and-sample-size.md](survey-design-and-sample-size.md) - survey sample size; the validation method and its math.
- [atomic-insights-and-repository.md](atomic-insights-and-repository.md) - insight threshold; what happens to the data afterwards.
- [research-ethics-and-privacy.md](research-ethics-and-privacy.md) - consent; what must be settled before recording.
- [market-sizing-and-segmentation.md](market-sizing-and-segmentation.md) - segment; when the question is the market, not the user.
- [qualitative-synthesis.md](qualitative-synthesis.md) - thematic analysis; the general synthesis method after fieldwork.
- [personas-and-journey-maps.md](personas-and-journey-maps.md) - personas and journeys; common outputs of a study.
