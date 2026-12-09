# Writing documents for agents

How to write anything an agent reads, such as an instruction file, a skill, a prompt or a doc reached by a pointer, so that every run takes the same path through it.

Keywords: writing for agents, prompt writing, instruction file, agents.md, claude.md, steering file, context pointer, progressive disclosure, information hierarchy, completion criteria, leading words, negation, positive phrasing, no-op, sediment, single source of truth, context load, router, invocation, 에이전트용 글쓰기, 프롬프트 작성, 지침 파일, 점진적 공개, 완료 기준, 긍정형 지시, 컨텍스트 부담

The packaging differs between a skill, an instruction file and a doc, but the writing does not. The goal is not the same output every run. It is the same process every run. Skill-specific authoring and testing live in the `skill-` files listed in `index.md`. The skill branch of this file is the section on invocation near the end.

## Context pointers

A context pointer is a line held in the agent's context that names some material outside it and says when to reach for it. A skill's description is one. A line in `AGENTS.md` naming a doc is the same thing.

- The pointer's wording, not its target, decides when and how reliably the agent reaches the material. A must-have target behind a weakly worded pointer makes runs differ. Sharpen the wording first, and pull the material inline only if sharpening fails.
- A pointer does two jobs. It says what the material is, and it lists the branches that should send the agent there. A branch is a distinct case the material handles.
- Put the leading word first, where it does the triggering.
- One trigger per branch. Synonyms that rename one branch are the same branch written twice, so keep one.
- Cut identity the body already carries.
- Every word of an always-loaded pointer is paid on every turn, so prune it harder than the body.

## Two budgets

Every document and pointer spends one of two budgets.

- Context load is what always-loaded material costs the agent's window. An instruction file line, a skill description, anything that sits in context every turn, spending tokens and attention whether it fires or not.
- Cognitive load is what it costs the person, who has to remember which documents exist and when to use each. This is the price of human control. Spend it where human judgment matters and remove it where it does not.

Material behind a pointer costs only the pointer's line in context. Material with no pointer at all rides entirely on the person remembering it.

## The information ladder

A document holds steps (the ordered actions) and reference (definitions, rules and facts consulted on demand), in any mix. The main decision is where each piece sits on a ladder ranked by how soon the agent needs it.

1. In-file steps. What the agent does, in order. The top rung.
2. In-file reference. Consulted on demand. A flat set of peers, such as every rule of a review on one rung, is a fine shape.
3. Disclosed reference. Moved to another file behind a pointer, loaded only when the pointer fires. From a sibling file in the same folder to a doc anywhere that any document can point at.

Push too little down and the top bloats. Push too much and the agent misses what it needs.

- Progressive disclosure is moving material down the ladder so the top stays readable. Its real purpose is protecting the order, not saving tokens. The test is branching. Inline what every branch needs. Disclose what only some branches reach. Reference that should have been disclosed, sitting among steps, buries the steps and makes following them a coin toss.
- Keep disclosed references one level deep. Agents skim files that are reached through other references.
- Co-location. Once a piece has its rung, keep a concept's definition, rules and caveats under one heading, so reading one part brings its neighbors. Scattered material fragments one meaning across many places, which is different from duplication, where one meaning repeats.
- Sprawl is a document simply too long, even when every line is live and unique. Attention thins. The cure is the ladder, plus splitting by branch or sequence so each path carries only what it needs.

## Steps and their done condition

Every step ends on a completion criterion, the condition that tells the agent the step is done. It has two properties.

- Clarity. Can the agent tell done from not done? A vague bound such as "once you understand it" invites stopping early, because the visible later steps pull attention toward being finished. Defend in order. First sharpen the bound, which is cheap and local. Only if it stays fuzzy and you actually see the rush, hide the later steps by splitting the sequence. Hiding works only across a real context boundary, such as a handoff or a subagent. An inline call leaves the later steps in view.
- Demand. How much it asks. "Every changed caller accounted for" drives thorough work where "produce a change list" does not. Demand drives the digging the agent does without a step for it, and it binds reference too. "Every rule applied" gives a flat list of rules the same bar that "every step done" gives a sequence.

The strongest criteria are both checkable and exhaustive.

## When to split a document

A split spends one of the two budgets, so split only when it earns it.

- By sequence. Split a run of steps where the later steps tempt the agent to rush the current one. Out of view, they stop pulling. The reverse holds too. Merging two sequences exposes each step to what follows and invites stopping early.
- By invocation, for skills. See the last section.

## Leading words

A leading word is a compact idea the model already knows that it can think with while running the document, such as lesson, fog of war or tracer bullets. Repeated as a single word, never re-explained as a sentence, it gathers meaning across the document and anchors a whole region of behavior in very few tokens.

- It anchors twice. In the body, the agent reaches for the same behavior each time the word appears, and inside a flat list of rules it points attention at a class of thing to look for. In a pointer, when the same word also lives in your prompts, docs and code, the agent links that shared language to the material and reaches it more reliably.
- A coined word works if you define it, but it recruits no prior knowledge, so you pay in definitions what a known word gives free. Try an existing word first.
- Hunt for chances to use them. A triad written out at three places, or a pointer spending a sentence on one idea, wants to collapse into one word. "Fast, deterministic and low overhead" becomes tight, as in a tight loop. "A loop you believe in" becomes red, which turns a fuzzy gate into something observable. The loop goes red on the bug or it does not.
- A leading word too weak to beat the default is a no-op. If the agent is already fairly thorough, "be thorough" changes nothing. The fix is a stronger word, such as relentless, not a different technique.

## Say what to do, not what to avoid

Steering by prohibition brings the forbidden behavior into context and makes it more available. The "not" is a weak modifier that the strongly activated idea overruns, so a ban half reads as an instruction to do the thing. State the target behavior instead, such as "write one-line comments", so the banned one is never named. Keep a prohibition only as a hard guardrail you cannot phrase positively, and even then pair it with the positive target.

## Pruning

- One meaning, one place. Each meaning lives in a single authoritative spot, so changing the behavior is a one-place edit. Duplication costs tokens and upkeep, and it inflates a meaning's weight beyond its real rank. A leading word is the deliberate opposite, repeating a word, never a meaning.
- The environment is a source of truth too. Scripts in `package.json`, config files, the folder layout and `--help` output already say what they say. A document that restates them is a cache, worth its load only when the lookup is expensive. Write down what no lookup reveals, such as the unwritten convention, the reason behind a choice, or the trap no config admits.
- Relevance. Does each line still bear on what the document does? A line loses relevance by never bearing on the task (exposition, or a branch that should be disclosed) or by going stale as the world changes. Shorter documents are easier to keep relevant. Without a pruning habit, sediment builds.
- No-ops. Test each sentence by asking whether it changes behavior compared with no sentence. The test depends on the model, not the reader. Settle disagreements by running the document, not by debate. When a sentence fails, delete the whole sentence.

## Choosing the form for the failure

Match the shape of the text to the failure you saw.

| Failure | Form |
|---|---|
| The agent knows the rule but skips it under pressure | A firm rule plus a list of the excuses it gives and the answer to each |
| Output in the wrong shape | A positive recipe with its parts in order |
| A missing element | A slot for it in a template |
| Behavior that should depend on a condition | A condition the agent can observe |
| A nuance clause such as "unless it matters" | A real exception written as its own condition |

Explain why by default, since a reason lets the agent handle cases the rule did not name. Save absolute wording for discipline failures that tests have shown. Set the degree of freedom to the task. Prose for open judgment, a template for a preferred pattern, an exact command for steps that are fragile or must run in order. Give one default with a way out, not a menu of options. Use one term for each concept everywhere.

## When the document is a skill, invocation

A skill can be reached two ways, and the choice trades the two budgets.

- Model-invoked. The skill keeps a description, so the agent can fire it by itself and other skills can reach it. The user can still call it by name. The description is the skill's top pointer and stays loaded all the time, a permanent context cost paid for discoverability. A model-invoked skill that is all reference is also a good home for reference several skills share, since any of them can invoke it. Write its description with the trigger branches, following the pointer rules above.
- User-invoked. The description is hidden from the agent, so only a person typing its name can start it, and no other skill can reach it. Zero context load, but the person must remember it exists. In Claude Code this is `disable-model-invocation: true` in the front matter, and the description becomes a one-line summary for people, with trigger lists removed.

Choose model-invoked only when the agent must reach the skill on its own or another skill must. If it is only ever started by hand, make it user-invoked and pay no context load.

- Shared reference that two user-invoked skills both need cannot live in either one, since neither can fire the other. Put it in a plain file outside the skill system that both point at.
- Split off a new model-invoked skill only when it has its own leading word that should trigger it, a word you actually use in prompts, or when another skill must reach it. The new description is a new permanent cost, so the independent reach must be worth it.
- Router. When user-invoked skills multiply past what a person can remember, write one user-invoked skill that names the others and when to reach for each. The person remembers one name instead of many. A router can only point, never fire them, because user-invoked skills have no description the agent can act on.

## Related

- [fix-levels.md](fix-levels.md), shares instruction file and context pointer. Decides whether a lesson becomes text at all.
- [lesson-pruning.md](lesson-pruning.md), shares no-op and sediment. The cleanup pass on existing documents.
- [lesson-writing.md](lesson-writing.md), shares positive rule. Wording a single lesson.
- [context-cost.md](context-cost.md), shares context load. Measuring what always-loaded text costs.
- [../plain-writing.md](../plain-writing.md), shares plain English. Sentence-level clarity for any reader.
- [../write-plan.md](../write-plan.md), shares completion criteria. Done conditions for the steps of a plan.
- [../handoff.md](../handoff.md), shares context boundary. Splitting work across sessions or agents.
- [../handoff/context-loading.md](../handoff/context-loading.md), shares context pointer and layers. What to load in front of an agent and in what order.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md), shares completion criteria. Writing criteria that can actually fail.
- [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md), shares invocation and description. Writing a skill description that triggers right.
- [skill-body-patterns.md](skill-body-patterns.md), shares form for the failure. Patterns for the body of a skill.
