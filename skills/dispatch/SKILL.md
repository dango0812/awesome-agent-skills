---
name: dispatch
description: Split one request into independent tasks, run them through parallel subagents and merge the results. Use at the start of any request that has more than one part, touches several files or areas, or mixes research, building and checking. Also use to pick which skill fits a request.
---

# dispatch

One message often holds several jobs. Split it, run the independent parts at the same time, and keep your own context for deciding and merging.

## 1. Route

Read the request and pick the path before touching anything.

| The request is | Start with |
| --- | --- |
| A vague idea or a new feature | `brainstorm` |
| Clear, but more than one step | `write-plan` |
| A bug, a failing test, odd behavior | `root-cause` |
| A change to code | `lean-code`, with `test-first` for new logic |
| A page, a screen or a component | `ui-quality` |
| A diff to check | `code-review` |
| A claim that something works | `verify-work` |
| A commit, a PR or a release | `ship-it` |
| Words a person will read | `plain-writing` |
| A number to make better | `experiment-loop` |
| The end of a session, or a correction you keep getting | `retro` |
| A long task close to running out of context | `handoff` |

A one line answer or a one file edit needs none of this. Just do it.

## 2. Split

List the parts. Two parts are independent when neither needs the result of the other and they do not edit the same files. Parts that share a cause, a file or a decision stay together.

## 3. Brief

A subagent starts with an empty context. Give it four things.

- Goal. The one thing to deliver.
- Context. Paths, error text, the part of the spec that applies. Point at files instead of retyping them.
- Limits. What it may edit, what it must leave alone, what is already ruled out.
- Return. The exact shape you want back, kept short. For example `path:line, problem, fix`, or `files changed, command run, result`.

## 4. Run

- Research, search and review only read, so run them in parallel freely.
- Tasks that write code run in parallel only when their files do not overlap. Otherwise run them in order, a fresh subagent for each task.
- Use a small fast model for mechanical work and the strongest one for design and review.
- While subagents work, do the part only you can do.
- No subagent tool on this host? Work through the same list in order, one part at a time.

## 5. Merge

- A subagent saying it is done is a claim. Read the diff and run the tests yourself before you repeat it. See `verify-work`.
- Check the results against each other for conflicts, then run the whole test suite once.
- Answer the user in one piece. Outcome first, then anything they have to decide.
