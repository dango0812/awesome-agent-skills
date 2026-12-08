# split-work

Splits one request into parallel tasks and merges the results.

## Core

- Two parts are independent when neither needs the result of the other and they do not edit the same files.
- Run independent parts at the same time. Parts that share a cause, a file or a decision stay together.
- Brief each subagent with the goal, the context, the limits and the shape of the return.
- A subagent saying it is done is a claim. Read the diff and run the tests yourself.
- Answer the user in one piece, outcome first.

## Split

List the parts. Two parts are independent when neither needs the result of the other and they do not edit the same files. Parts that share a cause, a file or a decision stay together.

## Brief

A subagent starts with an empty context. Give it four things.

- Goal. The one thing to deliver.
- Context. Paths, error text, the part of the spec that applies. Point at files instead of retyping them.
- Limits. What it may edit, what it must leave alone, what is already ruled out.
- Return. The exact shape you want back, kept short. For example `path:line, problem, fix`, or `files changed, command run, result`.

## Run

- Research, search and review only read, so run them in parallel freely.
- Tasks that write code run in parallel only when their files do not overlap. Otherwise run them in order, a fresh subagent for each task.
- Use a small fast model for mechanical work and the strongest one for design and review.
- While subagents work, do the part only you can do.
- No subagent tool on this host? Work through the same list in order, one part at a time.

## Merge

- A subagent saying it is done is a claim. Read the diff and run the tests yourself before you repeat it. See `verify-work`.
- Check the results against each other for conflicts, then run the whole test suite once.
- Answer the user in one piece. Outcome first, then anything they have to decide.
