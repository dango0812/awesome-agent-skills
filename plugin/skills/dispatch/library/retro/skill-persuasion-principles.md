# Skill persuasion principles

Which persuasion principles make agents follow a skill under pressure, which to avoid, and how to use them honestly.

Keywords: persuasion principles, authority, commitment, scarcity, social proof, unity, reciprocity, liking, compliance, implementation intention, bright-line rule, firm wording, sycophancy, skill wording, 설득 원칙, 권위, 일관성, 희소성, 사회적 증거, 준수율, 문구 강도

## Why this matters

Language models learned from human text, so they respond to the same social cues people do. A rule framed with authority, a prior commitment or a sense of urgency is followed more often than the same rule framed as a suggestion. The point is not to manipulate the agent. It is to make sure a practice that protects the user survives time pressure and sunk cost.

The evidence most often cited is a 2025 study by Meincke, Shapiro, Duckworth, E. Mollick, L. Mollick and Cialdini, "Call Me a Jerk", which ran 28,000 conversations with GPT-4o-mini and found that the seven principles raised compliance with objectionable requests from about 33 percent to about 72 percent (checked against the authors' summary on 2026-12-08). It measured compliance with requests the model would normally refuse, on one small model, so treat it as evidence that the cues move behaviour, not as a measure of skill compliance. The principles themselves come from Cialdini's Influence (new and expanded edition, 2021).

## The seven principles

| Principle | What it is | In a skill | Use for | Example that works | Weak version |
|---|---|---|---|---|---|
| Authority | deference to expertise or an official source | imperative wording, "no exceptions", one clear rule | discipline rules, safety, settled practice | "Wrote code before the test? Delete it and start over. No exceptions." | "Consider writing tests first when you can." |
| Commitment | staying consistent with what one has said or done | make the agent announce the skill it uses, choose A, B or C explicitly, track a checklist | making sure a skill is actually followed, multi-step work | "When you use a skill, say which one first." | "You might mention which skill you use." |
| Scarcity | urgency from a time limit | "before going on", "right after X" | checks that must happen now, stopping "later" | "After each task, request review before starting the next." | "Review when convenient." |
| Social proof | what everyone does, what counts as normal | "every time", "X without Y fails" | universal practice, known failure modes | "A checklist without tracking gets steps skipped. Every time." | "Some find a todo list helpful." |
| Unity | shared identity, being on the same side | "our codebase", "we both want this right" | collaboration, honest feedback | "We are colleagues. I need your honest technical judgment." | "Tell me if I am wrong, I guess." |
| Reciprocity | returning a favour | rarely useful | almost never | none | none |
| Liking | going along with someone you like | do not use for compliance | never for discipline, since it breeds flattery and kills honest pushback | none | none |

## Which to combine, by kind of skill

| Kind of skill | Use | Avoid |
|---|---|---|
| Discipline | authority, commitment, social proof | liking, reciprocity |
| Technique or guidance | moderate authority, unity | heavy authority |
| Collaborative | unity, commitment | authority, liking |
| Reference | plain clarity only | all persuasion |

Do not stack all seven. Two or three that fit the kind of skill are enough.

## Why it works

- Bright lines cut bargaining. A firm rule removes the "is this an exception?" question that pressure feeds on.
- Explicit counters close specific loopholes the agent would otherwise find.
- Implementation intentions become habits. "When X happens, do Y" is followed far more reliably than "generally do Y", and it costs the agent less thought.
- The training text is full of these sequences. Authority wording precedes compliance, a stated commitment precedes the matching action, and norms are set by "everyone does this".

## Limits

- Persuasion is for discipline failures. For a shape problem, the same firm bans make things worse. See [skill-body-patterns.md](skill-body-patterns.md).
- Default to explaining why. Capable models generalise better from reasons than from capital letters, and heavy-handed wording in every line dilutes the few rules that need it.
- Test the wording against a no-guidance control before trusting it. See [skill-testing-with-subagents.md](skill-testing-with-subagents.md).

## Using it honestly

Fair uses are making sure a critical practice is followed, writing documentation that works, and preventing predictable failures. Unfair uses are pushing the agent for someone's private gain, inventing urgency that is not real, and compliance through guilt.

The test is whether the technique would serve the user's real interests if they understood exactly what it does.

## Quick check while writing

1. What kind of skill is it, discipline, guidance, collaborative or reference?
2. Which behaviour must change?
3. Which one to three principles fit that kind?
4. Am I using too many?
5. Would the user approve of this if they saw it plainly?

## Related

- [skill-bulletproofing.md](skill-bulletproofing.md), firm rules, rationalization table. Where authority and commitment get applied.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), pressure types. The pressures these principles counter.
- [skill-body-patterns.md](skill-body-patterns.md), explain why, wording strength. When firm wording is the wrong form.
- [../retro.md](../retro.md), absolute wording. The card's rule to save absolutes for tested discipline failures.
- [writing-for-agents.md](writing-for-agents.md), leading words, positive phrasing. How word choice steers an agent.
