# brainstorm

Settles what to build and why before any code.

## Core

- No code until what and why are settled and the user said yes to a short design note.
- Read the code and the docs first. Never ask for a fact you can find yourself.
- Ask one question at a time, only the ones that would change the design, each with your own guess attached.
- Offer two or three approaches with the tradeoff of each and your pick.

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
