# Research before planning

How to gather the facts a plan depends on, from the code, its history and primary sources, and how to hand reading work to a background agent.

Keywords: research, investigate, primary sources, read the code first, prior art, codebase exploration, recent history, git log, background research, research notes, docs lookup, api facts, 사전 조사, 리서치, 코드 조사, 1차 자료, 공식 문서 확인, 선행 사례, 조사 노트

## Why first

A plan built on a wrong fact fails in every task that leans on it. Ten minutes of reading before planning is cheaper than one wrong assumption found in task six. The rule is simple. Never ask a person, and never plan around, a fact you could have looked up.

## What to read in the repo

1. The code the plan touches, its tests, and one existing example of each pattern you will copy. Follow what is there.
2. The house rules. Instruction files such as `CLAUDE.md` and `AGENTS.md`, the contributing guide, recorded architecture decisions, a domain glossary if there is one. Use its words in the plan.
3. Recent history on those paths, including reverts. A revert tells you an approach already failed.
4. The base branch. Check that nobody already fixed or built this.
5. The dependency files, for exact versions. See `source-driven-development.md`.
6. The commands. Run the help of every command, flag and endpoint the plan will rely on, on the target machine, so you know it exists there.

```bash
git log --oneline -15 -- src/billing/          # recent changes on the paths you will touch
git log --oneline --grep=revert -i -- src/billing/
git fetch origin && git log --oneline HEAD..origin/main -- src/billing/   # work on main you do not have yet
```

## Questions to answer for anything new

For each new pattern, piece of infrastructure or concurrency approach, answer three questions before you plan it.

1. Does the platform or the framework already have this built in?
2. What is current practice for it, according to the official docs for the installed version?
3. What are the known pitfalls?

Prefer the built-in. If the plan departs from it, say why in one line.

## Primary sources only

Investigate against the sources that own the fact, not a write-up about them.

- Official documentation for the installed version, the changelog and migration guides, the source code, the specification, the first-party API.
- Follow every claim back to the source that owns it. A blog post or a forum answer is a pointer to where to look, never the source.
- Your own memory of an API is a pointer too. Confidence is not evidence.
- When the docs and the code disagree, show both options, the current documented pattern and consistency with the codebase, and do not pick silently.
- When no doc covers a claim, label it unverified, from memory.

## Hand reading to a background agent

When the reading is large or would block other work, start a background agent with a fresh context to do it, and keep working.

Its brief.

1. The question, and the decision it feeds.
2. Investigate against primary sources only, and follow each claim to its owner.
3. Write the findings to one Markdown file, with a source on every claim.
4. Save it where the repo already keeps such notes, matching the convention. If there is none, pick a sensible place outside the shipped code and say where.

Several research questions can run as parallel agents. For a long effort, keep each one's notes on a throwaway branch or in a shared notes folder outside the repo, and point to them from the plan instead of copying them in. See `wayfinding-large-work.md`.

When the notes come back, read them as claims. Spot-check the citations that the plan depends on most.

## Write down what you found

Put a short evidence section at the top of the plan or spec.

```text
Evidence
- package.json pins react 19.1.0 and vite 6.2.0.
- src/auth/ has 8 files. Sessions are read in src/auth/session.ts (getSession).
- docs/auth-architecture.md exists and was last updated in March.
- git log shows a revert of a token refresh change two weeks ago (commit abc1234).
- Unverified, from memory: the rate limiter library supports sliding windows.
```

## Cases to cover

- The installed version is older than the docs you found. Fetch the docs for that version.
- The base branch already has the change. Stop and report it.
- A revert in the history. Find out why before planning the same approach.
- Two official sources disagree, such as a migration guide and the API reference. Surface it and test which one works on the installed version.
- A command in the plan does not exist on this machine. Find the equivalent or mark it.
- The research is still running when planning starts. Plan the parts that do not depend on it, and mark the rest as waiting.

## Related

- [source-driven-development.md](source-driven-development.md), official docs, the detect, fetch, implement and cite procedure.
- [spec-writing.md](spec-writing.md), read the code first, the technical questions that this research answers.
- [wayfinding-large-work.md](wayfinding-large-work.md), research tickets, research as one ticket type in a large effort.
- [../research.md](../research.md), primary sources, the full research card for questions beyond code.
- [../brainstorm.md](../brainstorm.md), read before asking, the same rule at the idea stage.
- [../root-cause.md](../root-cause.md), recent history, checking what changed when something broke.
- [../research/source-evaluation.md](../research/source-evaluation.md), primary sources, weighing each source and tracing claims to their origin.
- [../research/evidence-review-and-code-exploration.md](../research/evidence-review-and-code-exploration.md), codebase exploration, finding where something lives before planning.
- [../retro/learning-loop.md](../retro/learning-loop.md), prior lessons, searching the project's solved problems before the plan is written.
