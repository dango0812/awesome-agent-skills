# Headless defaults

What to do at each brainstorm step when nobody is there to answer, so the run still ends in a design note with every assumption visible and nothing the owner stated overridden.

Keywords: headless, non-interactive, autonomous run, no user to ask, scheduled run, CI run, default choices, assumptions, assumed not confirmed, stated reading, blocker, opted out, skip questions, 헤드리스, 비대화형, 자동 실행, 질문할 사람 없음, 기본값, 가정, 가정 명시, 차단 요인, 질문 생략

## The rule

Do not stop to ask. Find the facts yourself, choose the most reasonable reading of the what and the why, decide the how with a stated reason, and write every such choice under an "Assumed, not confirmed" heading in the note so reviewers can challenge it. Then run the builder check and the review yourself, go on to `write-plan`, and say in the report which reading you took.

Never override a constraint, non-goal or direction the owner stated, even when your pick looks better. Write the disagreement down instead.

Where sources differ. Some interview methods say not to run at all without a live person and to report the vague ask as a blocker. This library follows the rule above, because an empty-memory agent with a clear default and visible assumptions serves the owner better than a stopped run. The exception is a gap where a wrong guess would be costly or impossible to undo (spending money, deleting data, a public or legal commitment, a confidential idea). Stop there, report it as a blocker, and name the exact question.

## Defaults by step

| Step | Default |
|---|---|
| Triage | Write the goal sentence and confidence. Above about 90, state the reading and go on. |
| Look before you ask | Same as interactive, and go further, since nobody can fill gaps later. |
| Questions | Do not ask. Write each question you would have asked with your guess as the answer, marked assumed. |
| Mode | Infer from the words. A company, customers or revenue means startup. Fun, learning, a hackathon or open source means builder. Otherwise feature work. |
| Stage | Infer from evidence in the material. With none, treat it as pre-product. |
| Reality check | Look for evidence of one real user or payer in the material. If none, say so in the note and recommend the memo route. |
| Premises | Write them numbered, each with its evidence or marked assumed. |
| Landscape search | General category terms only, and only if the idea is not marked confidential. |
| Second opinion | Run it if a fresh helper is available. Otherwise skip and note that. |
| Approaches | Two or three, pick by the stated rules (coverage first, then the smaller diff), record the pick as your call. |
| Visual companion | Skip the offer. Put text sketches in the note. Save a wireframe file only if the UI is central. |
| Builder check | Run it. Settle minor questions as your calls. List the "theirs" pile as open questions. |
| Review loop | Run it with the normal stop rules. Report the result. |
| Questionnaire | If a gap needs a third party, write the questionnaire as part of the deliverable for the owner to send. |
| Approval | Not possible. Mark the note status as draft, assumptions listed, and continue to `write-plan` unless a costly gap blocks it. |
| Report | The reading you took, the assumptions, the open questions, and the status (done, done with concerns, blocked, needs context). |

## When the person opts out mid-talk

That is not headless, but it is close. If they say "just do it" or "skip the questions".

- Feature work. Ask the two most critical remaining questions. On a second push, proceed and record the gaps. Never ask a third time.
- Startup diagnostic. Same, using the stage routing table ([forcing-questions.md](forcing-questions.md)). The reality check is never skipped.
- They declined the brainstorm offer altogether. The brainstorm is done. State any big choice of platform, language or medium in one line and do the work.
- A fully formed plan with real evidence. Skip the questions, but still run the premise challenge and the approaches.

## Related

- [question-craft.md](question-craft.md) - questions; what you would have asked, recorded as assumptions.
- [design-note.md](design-note.md) - assumed, not confirmed; where the defaults are written.
- [design-review-loop.md](design-review-loop.md) - self-run review; the check that replaces the person's reading.
- [closing-and-handoff.md](closing-and-handoff.md) - status report; how the run ends.
- [../write-plan.md](../write-plan.md) - plan; where a headless run goes next.
- [../handoff/save-note.md](../handoff/save-note.md) - note for later; leaving assumptions where the owner will find them.
