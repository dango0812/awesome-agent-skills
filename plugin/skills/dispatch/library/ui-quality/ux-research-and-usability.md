# UX research and usability for interface work

How to bring evidence from real users into a screen you design, build or review, from choosing the cheapest method that answers the question to turning findings into component changes and checking the fix.

Keywords: ux research, user research, usability test, usability testing, user testing, five second test, first click test, card sorting, tree testing, heuristic evaluation, cognitive walkthrough, journey map, persona, moments of truth, rice score, research plan, 사용자 조사, 사용성 테스트, 사용성 평가, 휴리스틱 평가, 카드 소팅, 트리 테스트, 고객 여정, 페르소나

## When to open this

Open it when a design choice needs user evidence, when a review turns into a debate of opinions, when a flow has a drop the team cannot explain, or when someone asks for personas, a journey map or a usability test for a product screen. This file is the interface side. The full research methods live in the `research` card, so this file points there instead of repeating them.

| You need | Open |
| --- | --- |
| Choosing a method, sizing a study, recruiting, a plan template | [../research/user-research-planning.md](../research/user-research-planning.md) |
| Running and reporting a usability test, with metrics and the SUS score | [../research/usability-testing.md](../research/usability-testing.md) |
| Personas and journey maps with validity checks and templates | [../research/personas-and-journey-maps.md](../research/personas-and-journey-maps.md) |
| Interview guides and moderation | [../research/interview-craft.md](../research/interview-craft.md) |
| Turning notes into themes and findings | [../research/qualitative-synthesis.md](../research/qualitative-synthesis.md) |
| Surveys and their sample sizes | [../research/survey-design-and-sample-size.md](../research/survey-design-and-sample-size.md) |
| A controlled experiment on live traffic | [../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md) |
| Where users drop out of a flow, from analytics | [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md) |

## Step 1. Decide whether you need research, and how much

Write four lines before you pick a method.

1. The decision this will inform, such as "keep the three step signup or merge it into one".
2. What is already known, from analytics, support tickets, sales notes, earlier studies or reviews.
3. The assumption that, if wrong, would change the decision.
4. The three to five questions you need answered, at most.

Then match the kind of question to the kind of study.

| Kind | When | Examples |
| --- | --- | --- |
| Exploratory | You are still learning the problem | Interviews, watching people work in their own setting |
| Generative | You look for new opportunities or a structure | Diary studies, open card sorting |
| Evaluative | You have a design and want to know if it works | Usability tests, tree tests, first click tests, A/B tests |
| Quantitative | You need scale or significance | Analytics, surveys, experiments |

Choose the smallest study that can change the decision. If no result would change it, skip the study and say so.

## Methods that fit interface work

| Method | Answers | Minimum setup |
| --- | --- | --- |
| Usability test, moderated | Can people do the main tasks, and where do they struggle? | Five to eight people who match the users, realistic tasks, think aloud, a prototype or staging build |
| Usability test, unmoderated | The same at larger scale, with less depth | A testing tool, very clear written tasks, a pilot run first |
| Five second test | Does the screen say what it is and what to do? | Show the screen for five seconds, hide it, ask what it was for and what they remember |
| First click test | Do people start a task in the right place? | A static screen and a task. Record where the first click lands |
| Open card sort | How do users group and name the content? | Content written on cards. People sort and name piles |
| Closed card sort | Do users put content where your categories expect? | The same cards with your category names fixed |
| Tree test | Can people find things in the menu structure, without the visual design? | The navigation as a plain text tree and find tasks |
| Preference test | Which of two looks people say they like | Weak evidence. Liking is not success. Pair it with a task |
| Analytics and session replay | Where do people drop out, hesitate or repeat? | Event tracking on the flow. Respect consent and privacy rules |
| Support tickets and reviews | What breaks often enough that people complain? | Tag a sample of recent tickets by screen and problem |

How card sorts and tree tests feed menus and labels is in [navigation-and-information-architecture.md](navigation-and-information-architecture.md).

## When there are no users to ask

In a headless run, or when nobody can recruit in time, you cannot do user research. Do not invent participants, quotes or numbers. Use expert methods instead, label every result a hypothesis, and add a short study plan that would confirm the riskiest ones.

### Heuristic evaluation

Walk the screen against a fixed set of rules and note each breach with where it is and how bad it is. The ten usability heuristics most teams use, in short.

1. Show system status. The user always knows what is happening, through timely feedback.
2. Match the real world. Use the users' words and familiar order, not internal terms.
3. User control and freedom. Clear exits, undo and cancel.
4. Consistency and standards. Same words and actions mean the same thing, and platform conventions hold.
5. Error prevention. Design out likely mistakes, and confirm before destructive actions.
6. Recognition over recall. Options and needed information are visible, not remembered.
7. Flexibility and efficiency. Shortcuts for experts that do not get in the way of beginners.
8. Aesthetic and minimal design. Nothing on the screen competes with what matters.
9. Help users recover from errors. Plain messages that say what went wrong and how to fix it.
10. Help and documentation. Easy to find, focused on the task, short.

Two or three evaluators working alone, then merging their lists, find far more than one. If you are alone, do two passes, one for the flow and one for each screen.

### Cognitive walkthrough

For each step of a task, as a first-time user, ask four questions. Will the user try to do the right thing here? Will they notice that the right control is available? Will they connect that control with what they want to do? After they act, will they see that they made progress? Any "no" is a likely failure point. It suits new or rarely used flows such as onboarding.

## Plan a study for a screen

1. Write the decision, the questions and what is known, as in step 1.
2. Pick participants by behavior, such as people who exported a report last month, not by job title alone. Name the persona you recruit for, write the screening questions and the number, and justify it. Five people find most of the big problems in one test round. Test again after fixing. Say where you will find them and what you will pay or give them.
3. Choose the format. Moderated or unmoderated, remote or in person. Moderated gives depth on a new or risky flow, unmoderated gives reach on a settled one.
4. Prepare the materials. A script with an introduction, tasks and closing questions. Task scenarios that give a goal and never name the button ("You want last month's invoice for your accountant", not "Click Billing"). Success criteria per task, such as finished without help within a set time and the errors allowed. Consent for recording. A note template for observers. A simple coding scheme decided in advance, such as the tags you will use for problems, so the notes can be compared.
5. Run a pilot with one person and fix the tasks.
6. Align with the team. Share the plan with product and engineering leads, invite them to watch sessions, agree on dates and deliverables, and agree on how findings will become work.

A full plan template is in [../research/user-research-planning.md](../research/user-research-planning.md).

## Run and analyze a usability round

- Use the same script for everyone. Ask people to think aloud. Do not help or explain the interface. Note completion, errors, hesitation, quotes and visible frustration, and debrief briefly after each session.
- Per task, report the success rate and time on task, and list the problems with how many participants hit each.
- Rate each problem by impact.

| Severity | Meaning |
| --- | --- |
| Critical | Stops people from finishing the task |
| Major | Causes real difficulty, errors or long delays |
| Minor | Confuses, but people recover on their own |
| Cosmetic | Small friction or a visual flaw |

- Look for patterns across people. One person stuck is a lead to watch. Three of five stuck at the same place is a finding.
- Report in this order. Three to five key findings, results task by task with evidence, the problem list by severity, recommended changes, and short clips or quotes of the key moments.

## Journeys and moments of truth

A journey map follows one persona from a trigger to a goal. Set its scope first. Which persona, what starts it, what success looks like, and what time span it covers. Common stages for a product are discovering it, evaluating it, onboarding, regular use, growing use (inviting a team, upgrading) and recommending it. For each stage, note what the person does, where (which screen, email or channel), how they feel, what frustrates them and what could be better.

Mark the moments of truth, where trust is won or lost, and tie each to a screen.

| Moment | Screen to check |
| --- | --- |
| First use | Empty states, first run guidance, the first screen after signup |
| First success | The confirmation after the first real result. Is the success visible? |
| First problem | Error messages, help, the support path |
| Upgrade decision | Pricing, plan comparison, limit messages |
| Recommending it | Share and invite flows |

Templates, emotion curves and validity rules are in [../research/personas-and-journey-maps.md](../research/personas-and-journey-maps.md).

### Rank the improvements

A RICE score gives a rough order. Reach (people per period) times impact (3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal) times confidence as a fraction (anchored at 1.0 high, 0.8 medium and 0.5 low, with values between allowed) divided by effort (person-weeks or person-months, the same unit for all). This example was computed in Node 24.

| Improvement | Reach | Impact | Confidence | Effort | Score |
| --- | --- | --- | --- | --- | --- |
| Clear confirmation on first success | 800 | 2 | 0.7 | 1 | 1120 |
| Better onboarding wizard | 1000 | 3 | 0.9 | 3 | 900 |
| Help inside the screen | 600 | 2 | 0.8 | 2 | 480 |
| Reworked upgrade prompt | 400 | 3 | 0.6 | 2 | 360 |

The score orders a discussion. It does not replace it. Low confidence is a reason to test first.

## From personas to screens

A persona earns its place when it changes a design decision. For each screen, write which persona it serves first and what that person needs from it. Put that line in the design brief, the product spec and the review. A one-page card per persona, kept where the team works, and a map of which persona each product area serves keep them in use. Do not design for a made-up average user. Personas need real data behind them, and the rules for that are in the research card.

## From findings to changes

1. Turn each finding into one line. What happened, how many people, the severity, the screen and the component.
2. Map it to the component in the design system, so a fix to a shared component fixes every screen that uses it. See [components-and-states.md](components-and-states.md).
3. Write the change as a ticket with the evidence attached.
4. Fix the critical and major problems first, then test the same tasks again with new people. A fix is done when the retest shows it worked, not when it ships.

## How a team can tell research is working

Targets one source suggests, as rough signals rather than standards. Every study has a written plan. Most findings become backlog items or design changes. Stakeholders watch sessions. Critical and major problems get fixed within a couple of sprints. Task success rises after the redesign. Personas are reviewed at least twice a year.

## Mistakes to avoid

- Asking people what they would do or want instead of watching what they do.
- Tasks that name the button they should find.
- Helping a stuck participant, which hides the problem.
- Treating a preference vote as proof the design works.
- Reporting one participant's comment as a pattern.
- Calling an expert review user research.
- Running a study after the decision is already made.

## Related

- [../research/usability-testing.md](../research/usability-testing.md), usability test, the full method, metrics and report.
- [../research/user-research-planning.md](../research/user-research-planning.md), research plan, choosing and sizing a study.
- [../research/personas-and-journey-maps.md](../research/personas-and-journey-maps.md), persona, journey map, building both from evidence.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), card sorting, tree testing and menu structure.
- [design-critique.md](design-critique.md), heuristic evaluation, structured feedback on a design.
- [design-review-live-audit.md](design-review-live-audit.md), five second test, first impression and flow review of a live screen.
- [ux-copy.md](ux-copy.md), usability test, the words users stumble on.
- [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md), user research, where people drop out of a flow.
