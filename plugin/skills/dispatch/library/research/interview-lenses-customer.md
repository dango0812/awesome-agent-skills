# Interview lenses for customers, users and experts

Codebooks for coding one interview with a customer, user, visitor or expert. Each lens lists the fact cells, the judgment cells and the questions that pull out good evidence.

Keywords: interview codebook, coding frame, customer discovery, problem interview, jobs to be done, jtbd, switch interview, forces of progress, win loss interview, win/loss analysis, usability think aloud, intercept interview, visitor experience, brand perception, naming research, expert interview, contextual inquiry, ethnography, 인터뷰 코딩, 고객 발견, 잡투비던, 윈로스 분석, 사용성 인터뷰, 전문가 인터뷰, 브랜드 인식 조사, 맥락 조사

## How to use a lens

- Pick the lens with the routing table in [interview-craft.md](interview-craft.md).
- Fill Layer 1 first, in one pass. Each cell holds a short conclusion, a verbatim quote and the transcript line number. If the topic never came up, write "not mentioned". If there is no exact quote, write "no quote" and never paraphrase something as if it were a quote.
- Fill Layer 2 next. Each cell holds a label (written in capitals in your working notes if that helps you scan, or as a plain word), a one-line conclusion and the quote it rests on.
- Cells marked unstable are judgments that independent re-runs often disagree on. Run them through the reliability check in [interview-coding-and-reliability.md](interview-coding-and-reliability.md) before relying on them.
- The forcing questions are for the interviewer during the session, and for you when you spot a gap in the transcript.

Cell format, for any lens.

```markdown
**C4 | Cost of the problem**
About 6 hours a month reconciling shifts by hand, plus one payroll error that cost a staff member two shifts of pay.
> "I spend most of a Sunday every month going through the chat" (L41)
```

## Discovery (problem interview)

Use it to check that a need is real before building anything. The goal is to separate facts from polite answers. The unit is a fact about past behavior with a quote. Treat opinions and compliments as weak evidence and keep them apart.

Layer 1, facts.

- C1 Problem or task. The problem in their own concrete words and how it shows up.
- C2 Real episodes. Specific past cases (when, what they did), not "usually I".
- C3 Current solution or workaround. How they cope now, including hacks such as spreadsheets, manual work or asking a colleague.
- C4 Cost of the problem. What it has already cost in time, money, stress or missed chances. Numbers where possible.
- C5 Who else is involved. Who suffers, who decides, who pays.
- C6 Tried and dropped. Which solutions they used before and why they gave up.

Layer 2, judgments.

- A1 Fact or opinion. Which statements are backed by behavior and which are only claims or compliments. Unstable.
- A2 Strength of pain. Burning, nagging or imagined. The marker is whether they already spent money, time or effort on it. Unstable.
- A3 Readiness signals. Did they search for a fix, spend money, or pull in others? Real commitments only.
- A4 Hypothesis result. Which hypothesis the interview supports or refutes, and with what evidence.
- A5 False positive risk. Where answers may have been politeness, and what to re-check.
- A6 Key insight. One sentence: problem X is real or doubtful, because of behavioral evidence Y, so do Z.

Forcing questions. When did this last happen? What did you do? What happened next? How much did it cost? What did you try to fix it? Why did that not work? Avoid "would you buy" and "do you like the idea".

## Jobs to be done

Use it to understand the job a person hires a product for, and the context of the choice. Not for interviews about how an organization works. The unit is a statement about situation, motivation or outcome, backed by a quote about past behavior.

Layer 1, facts.

- J1 Main job. Written as "when [situation], I want [motivation], so that [outcome]". Verb, object and context.
- J2 Trigger or struggling moment. What made them start looking right then: an event, a deadline, a breakdown.
- J3 Job map. The steps of getting the job done (define, locate, prepare, confirm, execute, monitor, adjust, conclude) and where it stalls.
- J4 Current solution and workarounds. What they use now, what they hired before, what they dropped and why.
- J5 Desired outcomes. Measurable success criteria in their words, such as "do X faster" or "fewer errors in Y".
- J6 Related and emotional jobs. What else gets solved along the way, and the social or emotional layer, such as "so I do not look incompetent".

Layer 2, judgments.

- A1 Forces of progress. Push (pain of the current way), pull (draw of the new), habit, anxiety. A quote for each. Unstable.
- A2 Key unmet outcome. Where the gap between importance and satisfaction is largest.
- A3 Hiring and firing criterion. What actually decided the choice, as opposed to what they say decided it.
- A4 Job-based segment. Which job and context group they belong to, not their demographics.
- A5 Adoption barrier. What stops them switching now.
- A6 Key insight. One sentence: they hire X for job Y, but force or barrier Z, so the product should do W.

Forcing questions. Tell me about the last time you ran into this. What did you do? What did you try before that? What happened on the day you decided to look for something new? How much time or money have you spent on it? Who else does this bother?

## Win or loss

Use it after the purchase decision is made (bought from us, bought from a named competitor, bought nothing, or postponed). Discovery checks whether a problem exists; win or loss looks at what tipped a decision already made. The unit is a moment of comparing options, tied to the option it concerns. Keep an explicit axis of us, alternative X, and doing nothing in every cell. Do not let the respondent generalize. Ask for a specific comparison episode.

Layer 1, facts.

- W1 Outcome. Bought from us, from a named competitor, from nobody, or postponed.
- W2 Options considered. Who and what else they compared, including doing nothing.
- W3 Comparison criteria. Price, features, support, reputation, referral, in their words.
- W4 Decisive moment. The episode, conversation or demo that tipped it.
- W5 Roles in the decision. Decision maker, users, procurement, and whose view won.
- W6 Sales process. How working with us compared with the alternative. Who responded faster, who understood the need.
- W7 Price gap. How far apart prices were, and what they would pay more or save for.

Layer 2, judgments.

- A1 Key differentiator. What really decided it, not the first polite reason named. Unstable.
- A2 Reason category. Product, price, relationship and trust, timing, or the buyer's internal politics.
- A3 Weak spot in the sales process. Where points were won or lost in the process, apart from the product.
- A4 Reversibility. If lost, whether and under what condition the buyer could come back. If won, the risk of later switching.
- A5 Credibility of the explanation. How much the stated reason looks like the real motive rather than a polite one. Unstable.
- A6 Key insight. One sentence: outcome X was decided by factor Y at moment Z, which means W for sales or product.

Forcing questions. Who else did you consider? What happened at the moment you leaned one way? If we or they had offered Y, would the decision have changed? Who had the final say? What could change it now?

## Usability think-aloud

Use it when a person performs set tasks in an interface while talking out loud. Unlike discovery or jobs interviews, the unit is a specific action at a specific step. Record what they did (clicks, pauses, re-reading) apart from how they explain it, since the two can differ.

Layer 1, facts.

- U1 Task and expected path. The task given and the path considered correct before the session.
- U2 First action. Where they went first, and whether it matches the expected path.
- U3 Stall points. Steps where they stopped, re-read, clicked the wrong thing or asked "where is".
- U4 Spoken mental model. What they say will happen when they act.
- U5 Errors and recovery. What went wrong, whether they noticed, and how they recovered or did not.
- U6 Completion. Done or not, alone or with a hint, and in how many attempts.
- U7 Spontaneous reactions. Irritation, relief or surprise said aloud at the moment.

Layer 2, judgments.

- A1 Problem type, for each stall point. Findability (could not find it), clarity (found it, did not understand), trust (understood, not confident), or system error.
- A2 Severity. Blocking (task not completed), slowing (completed with difficulty), or cosmetic. Unstable.
- A3 Expectation gap. Where the spoken mental model differs from what the system actually does.
- A4 One person or systemic. Unstable, and needs at least 3 sessions to judge.
- A5 Fix priority. Effect on task completion times how often people stall there.
- A6 Key insight. One sentence: at step X the user stalled or succeeded because of gap Y, severity Z.

Forcing questions, asked by the moderator. What are you trying to do right now? What did you expect after that click? What is unclear here? Say it out loud. If this hint were not here, what would you do? How sure are you that it worked?

The full test method is in [usability-testing.md](usability-testing.md).

## Intercept

Use it for a short talk right at the point of contact (a booth, a store, an event, a checkout) just after one small episode, usually with no preparation. A visitor experience interview recalls a whole visit afterwards. An intercept captures a fresh reaction before memory turns it into a story. Sessions run 2 to 5 minutes. Being rushed or disengaged is data about the contact, not noise.

Layer 1, facts.

- I1 Context. Where, and at what point in their chain of actions (before, during, right after the episode).
- I2 The episode. What just happened from their point of view.
- I3 Immediate reaction. The first feeling or judgment before reflection, verbatim.
- I4 Readiness to talk. Rushed, stayed willingly, or answered formally. This limits how deep later answers can be.
- I5 Prior knowledge. Knew the brand or place before, or met it for the first time.
- I6 Immediate intent. What they plan to do next, as said in the moment.

Layer 2, judgments.

- A1 Reaction valence. Positive, neutral, negative or mixed, based on the first reaction, not later rationalizing.
- A2 Answer reliability. Low readiness means trust the fact of contact, not deep conclusions.
- A3 Segment by prior knowledge. Knew before or discovered by chance. They need different conclusions.
- A4 Point of effect. The specific element of the episode that caused the reaction.
- A5 Key insight. One sentence: at point X, segment Y reacts with valence Z to element W, and the reliability is high or low.

Forcing questions. What just happened? What did you feel in the first second? Did you know about this before? What will you do next? Keep it short and let them go when they want.

Limit. Shallow by design. Good for coverage across many touchpoints, poor for motivation. Back it up with a deeper lens when the decision matters.

## Visitor or service experience

Use it for a visit or service experience from arrival to exit: emotions, barriers and value. The unit is a quote, what it reveals, and a recommendation. Ask about the past visit, not hypotheticals.

Layer 1, facts.

- V1 Visit context. Who, with whom, the occasion, first or repeat visit.
- V2 Path to the visit. How they heard of it, expectations, barriers at entry such as tickets, finding the way or timing.
- V3 Delight points. What hooked them, emotional peaks, specific places or moments.
- V4 Friction points. Wayfinding, queues, payment, facilities, seating, noise, crowds.
- V5 Understanding. What they did and did not understand, and the role of guides, labels and media.
- V6 Social layer. Who they came with, children, photos, discussion, sharing.
- V7 Unmet demand. What they looked for and did not find (food, a shop, online tickets, a program).
- V8 Value and intent. Why they came, what they take away, whether they will return, what they will tell friends.

Layer 2, judgments.

- A1 Promoter score. Promoter, neutral or detractor, plus what would move them up. Unstable.
- A2 Emotional arc. The peak and the dip across arrival, main experience and exit.
- A3 Moment of truth. The one point that set the overall impression.
- A4 Key barrier. Structural (the building, the location, hard to change) or operational (payment, signs, solvable).
- A5 Metaphor. How they describe the experience in images, and what it says about their view.
- A6 Key insight. One sentence: segment X came for value Y, but barrier or peak Z, so do W.

Forcing questions. When were you last there? What did you do, step by step? What surprised you, good or bad? Where did you get confused? What did you look for and not find? Who did you tell, and what? Will you come back, and why?

## Brand, naming and positioning

Use it with anyone (expert, employee, customer, visitor) when the focus is a name, a brand, positioning or a rebrand. The unit is a quote, what it reveals, and a recommendation. Separate a reaction to the word (the name) from a reaction to the meaning (the positioning). Note who is speaking, since experts and customers value different things.

Layer 1, facts.

- P1 Associations with the current brand. What the current name or image is compared with, and the tone (neutral, ironic, negative).
- P2 What the name conveys and hides. Whether the essence reads through, what gets lost, how clunky or memorable it is.
- P3 Name options. Specific suggestions, what they like or reject, and why.
- P4 References. Which brands or organizations they look to, and what they value in them.
- P5 Identity and visuals. Logo, style, signs, website, social media.
- P6 Recognition and audience. The recognition problem, the target audience, and the gap between who we are and how we are seen.
- P7 Renaming process. How a change should happen (experts, then staff, then public), and its risks.

Layer 2, judgments.

- A1 Semantic core. What must survive any change. The essence, not the word. Unstable.
- A2 Positioning gap. Where people want to move from the current position, and why.
- A3 Renaming risk. High, medium or low (loss of recognition, resistance from long-time users, legal or political context).
- A4 Fault line. Where experts, staff and customers disagree. A tension worth keeping for synthesis.
- A5 Key insight. One sentence: the brand is seen as X, but gap or risk Y, so recommend Z on naming or positioning.

Forcing questions. What does the name make you think of? What does it not say about us? What options come to mind? Which brand would you want us to resemble? What would we lose if we renamed? Who would object?

## Expert

Use it with an expert or advisor to gather judgments, disagreements and recommendations about a field. The topic is their knowledge, not their own role. The unit is a claim with a quote, tagged as fact, assessment or forecast, with a note on confidence.

Layer 1, facts.

- E1 Expertise profile. What they know well, relevant experience, and the limits they admit.
- E2 Key claims. Each with a quote and its type (fact, assessment, forecast).
- E3 Recommendations. Specific actions and their priority.
- E4 Data and precedents. The numbers, cases and sources they rely on.
- E5 Constraints and risks. What they warn about.
- E6 Open questions. What they do not know and what needs checking.

Layer 2, judgments.

- A1 Claim confidence. High, medium or low per key claim, based on data versus opinion. Unstable.
- A2 Consensus points. Where they agree with the mainstream or other experts, if known.
- A3 Disagreement points. Where they differ, what exactly the dispute is, and whose case is better argued. Unstable.
- A4 Claims to verify. What cannot be taken on trust.
- A5 Value for the decision. How the claims change the decision or strategy.
- A6 Key insight. One sentence: the expert claims X with confidence Y, which means Z for the decision.

Forcing questions. Is that based on data or on experience? Where could you be wrong? Which colleague would disagree, and why? What would change your mind? What is contested here?

## Ethnographic and contextual inquiry

Use it when the interview happens alongside observation in the person's own setting ("show me how you usually do this"). Unlike a usability test, there is no assigned task. You watch their natural process. The unit is an observed action, the artifact they used, and the comment they make while doing it. Ask "what are you doing now, and why" as it happens. Keep what they say about their process in general apart from what they actually do in front of you.

Layer 1, facts.

- N1 Environment and artifacts. Physical and digital surroundings, tools, documents, home-made sheets.
- N2 Observed sequence. Step by step, what they actually did, not a retelling of "usually".
- N3 Workarounds. Unofficial tricks, sticky notes, personal spreadsheets they built on top of the formal process.
- N4 Running commentary. What they said during each step, tied to the step.
- N5 Says versus does. Where their general account differs from what happened in front of you.
- N6 Interruptions. Calls, colleagues, parallel tasks. Part of the real setting.
- N7 Social context. Who else is nearby and how they interact.

Layer 2, judgments.

- A1 Workaround type. A patch for a process gap, a personal habit, or excess caution. Unstable.
- A2 Meaning of the says versus does gap. Unaware, or hiding it to look good. Often impossible to tell, so mark it as a hypothesis.
- A3 Process fragility. How much the process depends on the workarounds, and what breaks if the person or the tool goes.
- A4 Design implication. Which official process or interface does not match real use.
- A5 Key insight. One sentence: in practice they do X instead of formal Y through workaround Z, because of W, with system effect V.

Forcing questions, asked in the moment. What are you doing right now? Why this way? Is it always like this, or is today different? What would you do without this sheet? Show me what you do when something goes wrong.

Limit. Being watched changes behavior. Read every fact cell with that in mind. One session cannot tell a normal day from an unusual one, so for high-stakes decisions observe several sessions or flag it as an open question.

## Related

- [interview-craft.md](interview-craft.md) - lens routing; picking a lens and running the session.
- [interview-lenses-people-and-groups.md](interview-lenses-people-and-groups.md) - interview lens; the employee, hiring, conflict and group lenses.
- [interview-coding-and-reliability.md](interview-coding-and-reliability.md) - layer 2 cells; checking unstable judgments.
- [usability-testing.md](usability-testing.md) - think aloud; the full usability method.
- [personas-and-journey-maps.md](personas-and-journey-maps.md) - visitor experience; the default output of an experience study.
- [atomic-insights-and-repository.md](atomic-insights-and-repository.md) - win loss and jtbd; combining many interviews into patterns.
- [battlecards-and-win-loss.md](battlecards-and-win-loss.md) - win/loss analysis; aggregating deal outcomes for sales.
