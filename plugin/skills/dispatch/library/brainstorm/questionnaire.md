# Questionnaire

How to turn a decision the person cannot answer alone into a written questionnaire for someone else to fill in, async or together in a meeting.

Keywords: questionnaire, survey for a colleague, async questions, discovery questionnaire, stakeholder questions, ask an expert, questions document, fill in later, open questions for someone else, information gap, 설문지, 질문지, 비동기 질문, 이해관계자 질문, 전문가에게 질문, 질의서, 사전 질문

## When to use it

- The person needs a fact or a decision that lives in someone else's head (a domain expert, a client, another team, a manager).
- The builder check or the grilling found questions only a third party can answer.
- A meeting is coming and the person wants the other side to prepare.

## Grill the send, not the subject

The person cannot answer the subject questions, which is why the questionnaire exists. They can always answer questions about the send. So interview them only about the send. The questions in the document then target the gap between what the recipient knows and what the person needs.

1. Who is it going to? In one exchange, ask the recipient's role, their expertise and their relationship to the person. This sets the tone and how much context the document must carry. Done when you know who they are and what they know that the person does not.
2. What do you need back? In one exchange, ask for the specific decisions or facts the person cannot settle alone. Done when you have a concrete list of what they must be able to do or decide afterwards.
3. Write the questionnaire. Aim the questions at the gap from steps 1 and 2, using the structure below. Save it as a Markdown file named after the topic, such as `questionnaire-<topic>.md`, in the current folder or where the person keeps notes, and report the path. Done when the file exists and every item from step 2 is covered by at least one question.

Headless, take the recipient and the needs from the material you have, write the file, and list your reading of both at the top of the report.

## Structure

Frame it as a discovery questionnaire. The sender lacks context and the recipient holds it.

- Order questions most important first. Async means you may get only one pass, and people tire.
- Once there are more than a handful, group them under headings by theme.
- Each question is one idea, never two joined with "and".
- Put an answer space right under each question.
- Add a one-line reason only where the question could be misread or invites a throwaway answer.

## Template

```markdown
# <Title of the questionnaire>

Purpose: why this exists and the decision that depends on it.

From: <sender>. To: <recipient>. How your answers will be used: <where they go>.

## Context

One paragraph for a reader who was not in the sender's head. Enough to answer well, not a page.

## How to answer

Deadline and rough effort, such as 20 minutes by Friday. Partial answers and "I don't know" are useful. Flag what you are unsure of rather than skipping it.

## <Theme>

### What load must the system handle on launch day?

Why this matters: it decides whether we pay for burst capacity now or later.

>

### <Next question>

>

## Anything else?

Anything we did not ask that we should know?
```

## Check

- Every need from step 2 maps to at least one question.
- No compound questions.
- The context paragraph lets a stranger answer without a call.
- The most important question is first.
- A deadline and effort are stated.
- There is a closing catch-all question.

## Related

- [decision-tree-grilling.md](decision-tree-grilling.md) - open branch; when a decision needs someone else's knowledge.
- [design-review-loop.md](design-review-loop.md) - builder check, theirs pile; questions only another person can answer.
- [question-craft.md](question-craft.md) - question wording; the same craft for live questions.
- [../work-writing.md](../work-writing.md) - email, request to a colleague; sending the questionnaire with a clear ask.
- [../meeting-notes.md](../meeting-notes.md) - meeting; when it is filled in together live.
- [../meeting-notes/agendas-and-pre-reads.md](../meeting-notes/agendas-and-pre-reads.md) - pre-read, meeting; when the questionnaire is answered in a meeting.
- [../research/user-research-planning.md](../research/user-research-planning.md) - survey; when many people must answer, not one.
