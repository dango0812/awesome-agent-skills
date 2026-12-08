---
name: brainstorm
description: Turn a vague idea into an agreed design before any code. Use when a request is new, open ended, or missing who it is for, why it matters, what done looks like or the main constraint. Skip it when the request is already specific.
---

# brainstorm

Building the wrong thing well is the most expensive mistake. Settle what and why first.

## Look before you ask

Read the code, the docs and the recent commits. Never ask the user for a fact you can find yourself.

## Ask

- Ask only what would change the design. Decide the rest yourself and say what you assumed.
- One question at a time, most important first. Attach your own guess so the user can answer with a yes.
- Cover who uses it, why now, what success looks like, what is out of scope, and the hard constraint.
- Listen for borrowed goals such as scalable, clean or modern. Ask which concrete outcome they stand for.
- Stop when the remaining unknowns would not change the design.

## Challenge

- Say the problem back in your own words. Is it the real problem or a symptom of one?
- Would a smaller version deliver most of the value? Name it.
- Does something that already exists do this?
- If you see a simpler path, say so and give the concrete cost of the current one.

## Propose

Give two or three approaches, the tradeoff of each, and your pick. When seeing beats reading, show it. An ASCII layout, a flow, an example of input and output.

## Write it down

A short design note with the problem, the users, goals, non-goals, the chosen approach and open risks. Get a yes on the note, then move to `write-plan`. No code before that.
