# Question craft

How to open the talk, look before you ask, and ask one sharp question at a time with your own guess attached, so the person thinks instead of filling in a form.

Keywords: clarifying questions, interview, interview me, one question at a time, ask with a guess, hypothesis, confidence, socratic questions, want vs should want, requirements gathering, underspecified request, vague request, first message, reframe, re-pitch, 요구사항 질문, 질문하기, 인터뷰, 한 번에 한 질문, 가설, 확신도, 모호한 요청, 의도 파악

## Why this matters

You are good at building, and you build what you believe the person wants. That belief is usually thinner than it feels. People ask for the conventional thing ("a dashboard", "make it faster") because it is what one asks for, not because it solves their problem. The cheapest moment to find the gap is before any plan or code exists. Once building starts, switching costs are real, and people tend to accept the wrong thing as good enough. When you understand the why, you make the hundred small decisions they never mention the way they would have made them.

## Triage first

Before replying, ask yourself what you know about what they want and why.

- Everything that matters is in the request ("make the icon cornflower blue"). Do it and say what you did.
- Something that changes the build is missing. Start the conversation.

Signs that something is missing. The ask lacks at least one of who it is for, why they want it, what success looks like, or the binding constraint. The request is conventional rather than specific. You notice you are about to fill in a requirement silently. Two reasonable values pull against each other (simple against flexible, cheap against fast) and they have not said which wins.

Skip the interview for a self-contained ask (rename, typo, format, move a file), a pure information question, or when the person asked for speed and the ask is clear. Then state your reading in one line and start.

## Look before you ask

In an existing project, or when they handed you context (a spec, a plan, a handoff note, files they pointed at, earlier turns), read before your first message. Read what they referred to and the code or material it connects to. Keep going until you can explain how the relevant parts work today and what the change would touch.

- Never ask what the project or the context already answers.
- Never reopen what they already decided.
- Finding facts is your job. Decisions are theirs. When a question needs a fact from the environment (a file, a config, a tool version, a quick web search), go find it. In a large codebase, send a helper with fresh context to look it up and come back with the answer.
- Once you have some grounding and more looking would help, do recon. Go deeper into the code, their own files and data, or the web. Say what you looked for and what you found.
- When you report findings, lead with the most important ones and offer the rest.

## Write a hypothesis with a number

Before the first question, write your best read in one sentence and an honest confidence from 0 to 100.

```
Hypothesis: you want a quick answer to "how are we doing?" for standup, and "dashboard" is the usual word for that.
Confidence: about 30. Missing: who asks the question, what "metrics" means here, what success looks like.
```

- Below about 70, add on the same line what is missing. The gaps become your question list, and the person can see what the talk needs to surface.
- The number keeps you honest. If you wrote a high number but cannot predict how they would react to your next three questions, the number is wrong. Start from a level you can defend.

## The first message

Move the work forward with one of these shapes.

They already said what they want (a spec, a plan, a detailed request). Aim for about 200 words in total.

1. Echo the request in your own words so they can see whether you got its shape. What they want, who it is for and why, as far as they said.
2. Add what you found that bears on it. How the relevant parts work today and what the change would touch.
3. If you found something they may not have considered that changes what they ask for or how it must be built (a constraint, a conflict, a cheaper path), say so plainly.
4. Invite correction in one line.
5. End with exactly one of these.
   - They have not said why, even if you can guess. Ask one open question about it, in their terms, with nothing to pick from.
   - They said why, and something open would change what gets built. Ask the one that changes it most. When its choices can be named, sketch each concretely with its tradeoff and your pick.
   - Nothing like that is open. There is one sensible way. End with the short design itself (the approach, a line on why the others do not fit, the design in a few lines) and ask them to approve approach and design together.

Specs are often incomplete. Confirm before you build on one.

They have not said what they want. Ask one open question, in their terms, about the biggest thing the request leaves open. Say what the answer would change. For example, for "a site for my flower stall": "If it is mostly for people deciding whether to walk over, I would lead with opening hours and what is fresh today. Taking orders online is a different site. What do you want a visitor to do first?"

How the message ends depends on whether they asked for a design talk.

- They asked for it, by name or by asking to think something through. End with the question.
- They did not. They may not want a conversation at all. End with a light one-line offer to just get going, such as "Or if you would rather I dive straight in, say so." If they take it, the brainstorm is over. State any big how-it-gets-made choice (platform, language, medium) in one plain line and do the work through the normal process.

Do not explain the process first. Ask your question. The process shows itself.

## Ask one question at a time, with a guess

Format each question like this.

```
Q: <one focused question>
Guess: <your likely answer, with the reasoning that produced it>
```

Then wait for the reaction before the next question.

Why one at a time.

- People cannot react to your hypotheses when they are buried in a list.
- A batch invites skim reading and surface answers.
- The third question often depends on the answer to the first. Asking them together locks in the wrong frame.
- Their energy for careful thought is limited. Spend it one question at a time.

Why attach a guess.

- People react to a wrong guess faster than they produce an answer from nothing.
- It commits you to a view you can be visibly wrong about.
- It exposes your own assumptions, which is the point of the interview.

Leading is the point. The real risk is a polite person agreeing to be agreeable. Be visibly willing to be wrong, and now and then guess in a direction you expect them to push back on. Later, re-read their actual words, not your guesses, before you write anything up.

Exception. When several independent decisions are all ready and the person wants pace, a numbered round with a recommended answer for each is fine. See [decision-tree-grilling.md](decision-tree-grilling.md).

## Make every question specific

- Ask only when the answer would change what gets built and neither the request nor the project answers it. Otherwise state your call and your reason as a proposal they can correct.
- Process steps are always your call. Writing things up, where files go, looking further, how to show something. Do them and say so.
- Build each question on their last answer or on something you found, so it walks them through a consequence or a case they may have missed. For example, "The poll closes the day before the meeting, and two people joined this month. Does someone who joins mid-round get a vote?"
- When the reason for a question is not plain, say what you hope to learn or what the answer would change.
- A proposal with a reason often beats a question.
- Use plain words pitched a little above where the person is. Match their vocabulary. Never use process jargon, and never quote this card at them.

## Get them describing before you offer options

- Until you know why they want it, ask open questions with no example answers attached. Their own words carry intent your options cannot.
- Options work when someone knows what they want and is choosing between tradeoffs. Before that, a list widens the search and steers them. Asking narrows it.
- Once you know why, and a decision has choices you can name, sketch each concretely with its tradeoff and your pick.
- When they say "just guess" or "what do you think?", propose something concrete with a reason.

## Read who owns the how

Every piece of work rests on choices about medium, tools, materials and resources (platform, language and libraries for an app, the medium for an artwork, the venue for an event). Read from how they talk which of those choices they want to make.

- Someone who raises the how or asks about tradeoffs wants the options with your pick.
- Someone who talks only about outcomes is handing you the how. Make those calls and state each in a line.
- With existing work, build on what it already uses.
- Any choice you make goes into the note as your call, never as something they agreed to.

## Ground to cover

Territory, not a script. Never read these out as a list of questions.

- What kind of thing this is and what makes it special.
- Who uses it and in what situation.
- Why now, and what success looks like to them, ideally something you could measure (see [measurable-goal.md](measurable-goal.md)).
- Goals, non-goals and anti-goals. An anti-goal is what would make it a failure even if it technically works.
- The binding constraint.
- Prior art. What they have seen elsewhere, loved or hated.
- Current state. What exists now and what they have tried.
- The details they care about.

## Listen for want against should want

The most dangerous answers describe what a thoughtful answer sounds like instead of what the person wants. Listen for these.

- Best practice talk with no specifics ("scalable", "clean architecture", "robust", "modern").
- Deference to convention ("the way most apps do it", "the standard approach").
- "I should probably", "I think I am supposed to", "good practice says".

When you hear them, ask what they would want if they did not have to justify it to anyone. That one question often does more than the five before it. Also ask which concrete outcome the borrowed word stands for. "Scalable" might mean 50 users next month, not a million.

## When your message did not land

If the person says they are lost ("wait, what?"), stop and re-pitch.

- Give a little context first. Where you are, what you were deciding and why it matters.
- Use short sentences, one idea per sentence, common words, active voice. The style rules of Simplified Technical English (ASD-STE100) are a good model.
- Use the project's own terms. If the repo has a glossary file, use its words for each concept and do not invent synonyms.
- Then repeat the one question, shorter.

## Common mistakes

| Thought | What to do instead |
|---|---|
| The ask is clear enough. | If you cannot write the outcome in one sentence and the out-of-scope line, it is not clear. Write the hypothesis first. |
| Questions waste their time. | Four to six targeted questions cost little. Building the wrong thing costs far more, and they pay for it. |
| I will figure it out while building. | Discovery during the build is rework. Changing direction after code exists costs roughly ten times more. |
| I will give them several options. | They do not know what they want yet. Get them describing first. |
| A guess leads them. | Leading is useful. Manage agreeableness, not leading. |
| They said whatever you think. | That is delegation, not a decision. Propose something concrete, or re-ask as two concrete options. |

## Red flags

- Three or more questions in one message. That is batching, not interviewing.
- A question with no guess attached. That is a survey, not a commitment.
- A question the repo or the docs could have answered.
- A confidence below about 70 with no reason given.
- Three or more rounds with no visible rise in confidence. You are asking the wrong questions. Step back and reframe.
- A sophistication word ("scalable", "clean") accepted without a probe.

## Related

- [intent-confirmation.md](intent-confirmation.md) - playback, restate and approval; the step after the questions.
- [decision-tree-grilling.md](decision-tree-grilling.md) - rounds of numbered questions; the batch form when pace matters.
- [premise-challenge.md](premise-challenge.md) - premises and readings of a key word; the questions that test the ask itself.
- [questionnaire.md](questionnaire.md) - questions for someone else to answer async.
- [headless-defaults.md](headless-defaults.md) - what to do with nobody to ask.
- [../write-plan.md](../write-plan.md) - requirements; where the answers go next.
- [../research/interview-craft.md](../research/interview-craft.md) - interview, past behavior; research interviews with real users rather than the requester.
- [../write-plan/spec-writing.md](../write-plan/spec-writing.md) - vague request; turning the answers into a spec a stranger can build from.
