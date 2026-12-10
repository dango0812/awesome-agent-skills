# Skill anatomy

What a skill is, when one is worth writing, and how its folder, frontmatter, sections and loading levels fit together.

Keywords: skill anatomy, SKILL.md, frontmatter, skill folder, skill structure, progressive disclosure, references folder, scripts folder, assets folder, skill name, agent skills specification, when to create a skill, skill types, section layout, 500 lines, 스킬 구조, 스킬 작성, 스킬 만들기, 프런트매터, 점진적 공개, 스킬 폴더

## What a skill is

A skill is a folder that teaches an agent a reusable way of working. It holds procedure the model does not already have, such as a workflow, a domain's schemas, a house template, or a script that does a fragile step the same way every time. Think of it as an onboarding guide for one kind of task.

A skill is not a story about how a problem was solved once. If the text only makes sense with that one incident in mind, it belongs in a commit message or a lesson, not a skill. See `retro` for where lessons go.

## When to write one, and when not to

Write a skill when all of these hold.

- The technique was not obvious. A fresh agent gets it wrong or slow without help.
- It will be used again across projects or many sessions.
- It applies broadly, not to one repo's naming quirk.

Do not write a skill for these.

- A one-off fix.
- Practice that is well documented elsewhere and that agents already follow.
- A project convention. That goes in the project's instruction file or the reviewer's standards.
- A mechanical rule a regex, lint rule, type or test could enforce. Automate it and keep prose for judgment calls.

Before proposing a new skill in a shared catalog, search the catalog and any open proposals for the same idea. When the idea overlaps an existing skill, a focused edit to that skill beats a new folder. The burden of proof is on the gap.

No skill is written or edited until an agent has been seen failing the task without it. See [skill-testing-with-subagents.md](skill-testing-with-subagents.md).

## Kinds of skill

The kind decides how the skill is tested and how firm its wording is.

| Kind | What it gives | Example | Tested by |
|---|---|---|---|
| Technique | Concrete steps to follow | waiting on a condition instead of a sleep, tracing a bug to its root | applying it to a new case and to edge cases |
| Pattern | A way of thinking about a class of problems | flattening nested data with flags | recognising when it applies and when it does not |
| Reference | Facts to look up, such as an API, schema or syntax | a file format's structure | finding the right entry and using it correctly |
| Discipline | A rule the agent knows but skips under pressure | write the failing test first | pressure scenarios that tempt the shortcut |

A skill can mix kinds, but name the main one. Discipline skills get firm rules and rationalization tables. Reference skills get clarity and nothing else. See [skill-bulletproofing.md](skill-bulletproofing.md).

## The folder

```
skill-name/
  SKILL.md          required, frontmatter plus instructions
  scripts/          optional, code the agent runs
  references/       optional, docs the agent reads when a step calls for them
  assets/           optional, files copied into the output, such as templates, fonts, icons
```

- Only `SKILL.md` is required. Create a sub folder only when it holds something. An empty `scripts/` folder made to mirror other skills is noise.
- A single supporting doc can sit loose next to `SKILL.md`. When several travel together, group them in `references/`.
- Name supporting files by content, such as `form-validation-rules.md`, never `doc2.md`. Group by domain or feature, such as `references/finance.md` and `references/sales.md`.
- Use forward slashes in every path, even on Windows. Backslashes break on other systems.
- Name the folder exactly as the skill's `name`.

Leave out files that serve humans rather than the agent at work. A README, install guide, changelog or quick reference copy adds clutter and a second place to drift. History and motivation go in the commit message.

For scripts and assets in detail, see [skill-scripts-and-resources.md](skill-scripts-and-resources.md).

## Frontmatter

The open Agent Skills specification (agentskills.io, checked 2026-12-08) sets these fields.

| Field | Required | Rule |
|---|---|---|
| `name` | yes | 1 to 64 characters. Lower case letters, digits and hyphens. No leading or trailing hyphen, no double hyphen. Must match the folder name. |
| `description` | yes | 1 to 1024 characters, not empty. Says what the skill does and when to use it. |
| `license` | no | A license name or the name of a bundled license file. |
| `compatibility` | no | Up to 500 characters. Environment needs, such as required packages or network access. Most skills leave it out. |
| `metadata` | no | A map of string keys to string values for anything else. Pick key names unlikely to clash. |
| `allowed-tools` | no | A space separated list of pre-approved tools. Experimental, and support varies by host. |

```yaml
---
name: pdf-processing
description: Extracts text and tables from PDFs, fills forms and merges files. Use when the user mentions a PDF, a form to fill, or pulling data out of a document.
---
```

- Host or vendor controls, such as a model choice, turn limits, UI display names, icons or tool dependency lists, go under `metadata` or in a separate host config file the harness reads, not as new top level keys. Keep the agent-facing instructions free of them. When you keep such a file, regenerate or check it whenever `SKILL.md` changes, so the two cannot disagree.
- If the host shows a short human blurb, keep it short enough to scan, roughly 25 to 64 characters, and separate from the description, which is written for the agent.
- If the host supports a starter prompt for the skill, make it one sentence that names the skill and a realistic task.
- A published skill name is an identifier other skills and users depend on. Renaming it breaks them. Keep the original name when you update a skill, and only rename with an alias or a migration note.
- Do not add a third person "When to use this skill" section to the body and leave the description thin. The body loads only after the skill is chosen, so trigger information in the body never helps the choice. It belongs in the description.

How to write the description is its own topic. See [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md).

Sources disagree on name style. One older guide suggests title case gerunds such as "Processing PDFs". The specification requires lower case with hyphens, so use `processing-pdfs` or `pdf-processing`. A verb-led or gerund hyphen name reads best for processes.

Another source says the whole frontmatter may hold at most 1024 characters. The specification puts that limit on the description alone. Follow the specification.

## Loading levels

A host loads a skill in stages, and each fact should sit on the lowest level that still reaches the agent before it needs the fact.

| Level | Holds | Loaded |
|---|---|---|
| Description | one trigger line per case the skill serves | every session, for every installed skill, about 100 tokens each |
| SKILL.md body | what every use of the skill needs | when the skill is chosen |
| A reference file | what some uses need, behind a line that says when to read it | only in that case |
| A tool's help text | flags, values and examples | when the agent picks the command |
| A tool's errors, replies and tests | the right name, the fix, the next step | when a guess is wrong |

Rules that follow from the levels.

- Keep the `SKILL.md` body under 500 lines. The specification also suggests under about 5,000 tokens. Past that, add a layer of references with clear pointers.
- Point to every reference file from `SKILL.md`, with a line saying when to read it, such as "For tracked changes, read references/redlining.md". A file nobody is told about is never read.
- Keep references one level deep. Agents tend to preview a file that is linked from another linked file, for example with a partial read of the first hundred lines, and miss the rest. Link every reference straight from `SKILL.md`.
- Give any reference over about 100 lines a short contents list at the top, so a partial read still shows the whole scope. One source sets the bar at 300 lines. Use 100, because a contents list is cheap.
- For a very large reference, over roughly 10,000 words, put search patterns in `SKILL.md`, such as which word to grep for in which file.
- A fact lives in one place. Either the body or a reference holds it, never both. Detailed schemas, long examples and variant specific steps go to references. Core procedure stays in the body.
- When a skill covers several variants, such as three cloud providers or four business domains, keep the shared workflow and the choice in the body and give each variant its own reference file. The agent then reads only the one it needs.

Three layouts cover most skills.

1. Overview with references. The body has a quick start and links to a forms guide, an API reference and an examples file.
2. By domain or variant. The body is a map, and `references/finance.md`, `references/sales.md` and so on each hold one domain.
3. Basic in the body, advanced behind a condition. The body covers the common path, and a line such as "for tracked changes, read the redlining reference" gates the rest.

## Sections of the body

The body has no required format, but a recurring layout works well. Use equivalent headings when they read better.

```markdown
# Skill title

## Overview
What it does and why, in one or two sentences, with the core principle.

## When to use
Symptoms and task types that call for it. Cases that do not.

## Process
Numbered steps. Specific and checkable, such as "run the test command and confirm every test passes", never "make sure tests work".

## Techniques
Detail for particular situations, with one strong example each.

## Quick reference
A table or short list to scan during work.

## Common rationalizations
| Excuse | Reality |

## Red flags
Signs the skill is being skipped or bent.

## Verification
Exit checklist. Every item names the evidence, such as test output or a build result.
```

- The rationalization table and red flags matter most in discipline skills. See [skill-bulletproofing.md](skill-bulletproofing.md).
- Add a common mistakes section with what goes wrong and the fix.
- Keep principles, concepts and code patterns under about 50 lines inline. Move material over about 100 lines, reusable tools and long checklists to their own files.
- An optional "impact" section with measured results is fine. A narrative of the session that produced the skill is not.

## Skills among the other parts of a set

A larger skill set often has more than skills. Keep each part to its job.

| Part | Job |
|---|---|
| Skill | how to do a kind of work, with its checks |
| Persona or role file | who is looking, with a viewpoint and an output format |
| Command or entry point | when to start a workflow, the orchestration layer |
| Shared checklist | what to check, pulled in by several skills |
| Eval case | proof that the skill loads and behaves |

- The user or a command orchestrates. A persona never calls another persona. The one multi-persona pattern that works is a parallel fan-out with a merge step. See `split-work`.
- Do not copy content between skills. Name the other skill and let the agent open it.
- A checklist used by several skills lives in one shared place. If each skill must also be installable alone, generate its copy from the shared original with a script, never edit the copies by hand, and have a check fail when a copy is missing or stale. Symlinks avoid the copies but often check out as plain text files on Windows.
- Instruction files at the root of a skill repository configure agents that work on that repository. They are not part of the skills, and a guide must never tell users to copy them into their own projects.

## Common mistakes

- A skill written for a single incident, full of dates and session details.
- Trigger information in the body instead of the description.
- References chained two deep, so the agent reads half of the second one.
- The same fact in the body and in a reference, now disagreeing.
- Extra folders and human docs nobody reads during work.
- A host specific key added at the top level of the frontmatter, which a validator rejects.

## Related

- [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md), description, triggers. The description is the part every session loads.
- [skill-body-patterns.md](skill-body-patterns.md), skill body, writing. How to write the sections listed here.
- [skill-scripts-and-resources.md](skill-scripts-and-resources.md), scripts, references, assets. The optional folders in depth.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), baseline test. No skill before a watched failure.
- [skill-editing-and-diet.md](skill-editing-and-diet.md), skill size, levels. Moving facts to the right level when a skill grows.
- [../retro.md](../retro.md), skill, instruction file. Choosing between a check, a pointer, a skill and an instruction line.
- [../split-work.md](../split-work.md), personas, fan-out. Parallel roles with a merge step.
- [writing-for-agents.md](writing-for-agents.md), progressive disclosure, context pointers. The writing rules shared by skills, instruction files and docs.
- [fix-levels.md](fix-levels.md), skill or instruction line. Deciding a lesson deserves a skill.
- [../split-work/agent-roles-and-contracts.md](../split-work/agent-roles-and-contracts.md), roles, return shapes. Persona and worker files next to skills.
