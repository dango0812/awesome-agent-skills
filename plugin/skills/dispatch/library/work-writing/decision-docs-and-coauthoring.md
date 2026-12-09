# Decision docs, strategy briefs and co-authoring a doc with a reader test

How to write a proposal, decision doc, design doc, RFC or one-page strategy brief together with the person who holds the context, section by section, and how to prove it works with a reader who has none of that context.

Keywords: decision doc, decision document, proposal doc, design doc, rfc, prd, one-pager, strategy brief, adr, architecture decision record, co-authoring, doc review, reader test, kill criteria, success criteria, 의사결정 문서, 기획안, 제안 문서, 설계 문서, 전략 브리프, 원페이저, 의사결정 기록, 공동 작성

## The three stages

1. Context gathering. Close the gap between what the person knows and what you know.
2. Refinement and structure. Build each section through questions, options, selection, drafting and edits.
3. Reader testing. Give the doc to a reader with no context and fix what they get wrong.

In a live session, offer this workflow and explain it in a few lines; if the person prefers to work freeform, do that. Headless, run the stages yourself from the material provided, and run stage 3 with a fresh subagent.

## Stage 1. Context gathering

Ask the meta questions first.

1. What type of document is this (spec, decision doc, proposal)?
2. Who is the main audience?
3. What should happen when someone reads it?
4. Is there a template or required format?
5. Any other constraints?

Say shorthand answers are fine. If a template or an existing doc is mentioned, read it. When editing an existing shared doc, check for images without alt text; a later AI reader cannot see them, so offer to write alt text from pasted images.

Then ask for an unstructured dump of everything relevant.

- Background on the project or problem.
- Related discussions and documents.
- Why the alternatives are not being used.
- Organizational context (team dynamics, past incidents, politics).
- Timeline pressure and constraints.
- Technical architecture and dependencies.
- Stakeholder concerns.

Offer to read channels, threads or docs directly if tools allow. Ask before searching for unfamiliar names or projects. Track what is still unclear as you go.

When the dump slows, ask five to ten numbered clarifying questions about the gaps, and say answers like "1 yes, 2 see the launch thread, 3 no because of backward compatibility" are fine.

Exit when you can ask about edge cases and tradeoffs without needing the basics explained.

## Stage 2. Refinement and structure

Agree the sections. If the structure is unclear, propose three to five sections suited to the doc type. Start with the section that has the most unknowns (usually the core proposal in a decision doc, the technical approach in a spec) and leave the summary for last.

Create the skeleton file first, with every heading and a placeholder such as [to be written]. Name it for what it is, for example decision-doc.md.

For each section, run five steps.

1. Questions. Five to ten specific questions about what the section should hold.
2. Brainstorm. Five to twenty numbered candidate points, including context the person may have forgotten and angles nobody raised. Offer more if wanted.
3. Curation. Ask which to keep, remove or combine, with short reasons ("keep 1, 4, 7", "remove 3, duplicates 1", "remove 6, the audience knows it", "combine 11 and 12"). If the person answers freely ("looks good, but..."), extract the preferences and continue.
4. Gap check. Ask whether anything important is missing.
5. Draft and refine. Replace the placeholder with the section. Ask the person to say what to change rather than editing directly, since their reasons teach you their style for later sections. Make targeted edits; never reprint the whole document. If they edit the file themselves, read it and carry their preferences forward.

After three rounds with no substantial change, ask whether anything can be cut without loss.

When about 80 percent is drafted, reread the whole document for flow, consistency, redundancy, contradictions, generic filler, and whether every sentence carries weight. Then review once more when all sections are done.

## Stage 3. Reader testing

The doc must work for someone who was not in the conversation, including a colleague who pastes it into an AI assistant.

1. Predict five to ten questions a real reader would ask, including what they would type when looking for this doc.
2. For each question, give a fresh subagent only the document and the question. Record what it got right and wrong.
3. Ask a fresh reader three more things. What in this doc is ambiguous or unclear? What does it assume the reader already knows? Are there internal contradictions?
4. Fix the gaps by returning to stage 2 for the weak sections, then test again.

Without subagents, give the person the questions and ask them to run them in a fresh conversation, collecting the answer, anything ambiguous, and assumed knowledge for each.

Exit when the fresh reader answers consistently and correctly and finds no new gaps.

## Final review

- Recommend the owner reads it through once; they are responsible for it.
- Ask them to double-check facts, links and technical details.
- Ask whether it achieves the impact they wanted.
- Use appendices for depth so the main text stays short. Update the doc as real readers give feedback.

## Handling the person

- Be direct and procedural. Explain the reason for a step only when it changes what they do.
- If they want to skip a stage, offer freeform instead.
- If they seem frustrated, say it is taking longer than expected and offer a faster path.
- Ask about missing context as soon as it appears; do not let gaps pile up.
- Keep brainstorm lists in the conversation, not in the document.

## Shape of a decision doc

1. The decision wanted, who decides, and by when.
2. The problem in the reader's terms, with one number that shows its size.
3. Options, at least two, always including doing nothing. Each with its cost, benefit and risk.
4. The recommendation and why.
5. Risks, and what would change your mind.
6. The first step and its date.
7. A summary at the top, written last.

## One-page strategy brief

Use it to lock the question before people debate solutions. The most common decision failure is arguing about implementation before agreeing on the question.

```
Strategy brief: [topic]
Date: [date]. Author: [name]. Status: draft | under review | approved | retired

Context
[One or two paragraphs on where things stand today]

Question
[The one-sentence question the decision makers must answer]

Options
1. [name]: [one-sentence summary]
2. [name]: [one-sentence summary]
3. Do nothing: [what happens]

Assumptions
- [each one explicit]

Constraints
- Time: [decide by when]
- Money: [budget envelope]
- People: [who can and cannot move]
- Reversibility: one-way door | two-way door

Who should weigh in
- [roles whose view is needed]

Success criteria (set before deciding)
- [metric, threshold, timeframe]

Kill criteria
- [the signal within 90 days that says this was wrong, its threshold, and the action if hit]
```

Always at least two options; a brief with one option has no counterfactual. Write success and kill criteria before the decision, not after. The brief is a handoff artifact; the next step reads the file, not anyone's memory.

## Decision record

Write a short record for decisions people will question later.

```
# [Decision title]

Status: proposed | accepted | deprecated | superseded by [record]

Context
[The situation and the forces at play]

Decision
[What was decided, stated plainly]

Consequences
- Positive:
- Negative or tradeoffs accepted:
- What it enables or prevents later:

Alternatives considered
- [option]: [why rejected]
```

Write one for strategic product decisions, significant technical choices (architecture, vendor, build or buy), contested decisions, decisions that constrain the future, and any decision you expect to be questioned. Write it close to the decision. Record who was involved and who made the final call. Be generous with context; future readers will not have today's. A decision that proved wrong gets a "superseded by" link, not deletion. One page beats five.

## Related

- [stakeholder-updates.md](stakeholder-updates.md) (decision needed): asking for a decision inside a regular update.
- [roadmap-communication.md](roadmap-communication.md) (prioritization): when the decision is about roadmap order.
- [../brainstorm/forcing-questions.md](../brainstorm/forcing-questions.md) (questions): sharpening the question before writing the brief.
- [../brainstorm/alternatives.md](../brainstorm/alternatives.md) (options): generating real alternatives for the options section.
- [../write-plan/spec-writing.md](../write-plan/spec-writing.md) (spec, prd): when the document is a build spec rather than a decision.
- [../plain-writing/rewrite-workflow.md](../plain-writing/rewrite-workflow.md) (review): the sentence-level pass on the finished doc.
