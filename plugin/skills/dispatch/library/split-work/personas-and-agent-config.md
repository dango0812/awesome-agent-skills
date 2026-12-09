# Personas and per-agent configuration

How to define specialist agents as single-role personas, how they relate to skills and commands, and where runtime settings such as model, tools and turn limits belong so shared skill files stay portable.

Keywords: persona, specialist agent, agent definition, subagent definition, frontmatter, model routing, tool allowlist, disallowed tools, max turns, turn limit, least privilege, context fork, portable skill, metadata, adapter file, 페르소나, 전문 에이전트, 에이전트 정의, 도구 제한, 모델 라우팅, 최소 권한, 설정

## Three layers

| Layer | What it is | Example | Job |
| --- | --- | --- | --- |
| Skill | a workflow with steps and exit criteria | a code review procedure | the how, used inside a persona or a command |
| Persona | a role with one viewpoint and one output format | a code reviewer | the who, produces one report |
| Command | an entry point the user calls | review, ship | the when, composes personas and skills |

The user or a command orchestrates. Personas never call other personas. A persona may use skills.

## Typical personas

| Persona | Viewpoint | Good for |
| --- | --- | --- |
| Code reviewer | senior engineer | a review across correctness, readability, design, tests and risk before merge |
| Security auditor | security engineer | finding vulnerabilities, an audit against a common weakness list |
| Test engineer | quality engineer | test strategy, coverage gaps, proving a claim with a test |
| Web performance auditor | performance engineer | loading, rendering and network analysis, Core Web Vitals |
| Accessibility auditor | accessibility engineer | a WCAG 2.2 AA audit, keyboard and screen reader review, contrast |

Call one directly when you want one viewpoint on the current change. Wrap one in a command when the same setup repeats. Fan several out in parallel only when their investigations are independent and one agent merges the reports. See [orchestration-patterns.md](orchestration-patterns.md).

## Rules for a persona

1. One role and one output format. A second role means a second persona.
2. It does not start other personas. It recommends a follow-up in its report instead.
3. It may use skills.
4. Its file ends with a short composition block. Call it directly when, call it through which command, and never from another persona.

To add one, write the role, its scope, its output format and its rules, add the composition block, list it wherever the project lists personas, and document any new orchestration it enables in the project's pattern catalog rather than inside the persona.

## One definition, two modes

A persona file can serve as a subagent that reports back and as a teammate in a team that talks among itself. The definition is the same and only the spawning context changes. On Claude Code, as of December 2026, a teammate takes the definition's tools and model, and the body is added to its instructions, but the definition's skills list does not apply to teammates. Teammates load skills from the project and user settings like a normal session. If a persona depends on a skill or a tool server, configure it at the session level so it is there in both modes.

## Keep shared skill files portable

A skill file meant for many hosts should carry only the fields the open skill format defines in its top-level frontmatter. For Claude's packaging and upload paths those are `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools`, and any other top-level key fails packaging with an error (checked against the Claude Code docs, December 2026). Some readers silently drop unknown keys and some reject them, so you cannot count on either.

| Field type | Example | Home |
| --- | --- | --- |
| Format fields | name, description, license, compatibility | top-level frontmatter |
| Vendor hints | model hint, routing tag | under `metadata` |
| Runtime orchestration | subagent definitions, turn limits, tool lists | a separate per-host adapter file |

Runtime controls are opt-in. A user adds them for their own host and workflow. They are not a default baked into every shared skill.

## Runtime controls that matter

- Model routing. Send formatting, documentation and git chores to a fast model, and keep the strong model for debugging, security audits and interface design.
- Tool restrictions. Give each agent only the tools its role needs. Least privilege also trims unused tool descriptions from the prompt. Review and audit agents get read-only tools.
- Turn limits. Cap the number of turns so a correction loop cannot run away.
- Isolation. Run an editing agent in its own worktree when the host supports it. See [worktree-isolation.md](worktree-isolation.md).

## Claude Code specifics

Checked against the Claude Code docs in December 2026. Re-check before relying on them.

- `context: fork` in a skill or command runs it in a separate subagent context that gets the skill text as its prompt but not your conversation, so only the result comes back. The `agent` field picks the agent type for the fork and defaults to the general-purpose agent.
- `allowed-tools` pre-approves tools for the turn that invokes the skill. It does not restrict anything. Unlisted tools stay available under the normal permission settings.
- `disallowed-tools` is the field that removes tools while the skill is active, which is what least privilege needs for a review or audit stage. It is a Claude Code extension, so keep it in local copies or adapter files, not in a skill you publish to other hosts.
- Agent definitions accept fields such as `tools`, `disallowedTools`, `model`, `maxTurns`, `effort`, `isolation` and `background`. Agents loaded from a plugin ignore `hooks`, `mcpServers` and `permissionMode`, so a persona that needs those must be copied into the project or user agents folder.
- With no `model` set, a defined agent runs on the model of the conversation that started it.

## Other hosts

Some hosts keep subagent definitions in their own folder with their own schema, for example a file per agent with name, description, a local or remote kind, model, tools and a turn limit. That is a subagent schema, not a skill schema, so do not merge the two into one file. Model-specific advice changes fast. One vendor advised against setting temperature on its newest models and to use a reasoning-level setting in the model configuration instead. Check the vendor's current guidance before setting either.

## Generate config instead of hand-editing

Per-agent settings repeated by hand across many skills drift and break. Keep one source of truth, a map of which model, tools, turn limit and isolation each skill gets on each host, and generate from it. Put metadata-style values under `metadata` in each skill, and emit the separate adapter files for orchestration values. A generator can also check meaning, not just shape. A model name must be a known model, a tool name must be a real tool, a turn limit must be a positive integer, and a number must parse fully. In JavaScript, `parseInt("1.5")` returns 1 and `parseFloat("0.2oops")` returns 0.2, so a shape-only check lets both bad values through. Use `Number()` and test for an integer or a finite value instead.

## Related

- [orchestration-patterns.md](orchestration-patterns.md), fan out, for how personas are composed.
- [agent-roles-and-contracts.md](agent-roles-and-contracts.md), worker role, for small worker presets with fixed returns.
- [cost-and-models.md](cost-and-models.md), model tier, for which model each role needs.
- [../code-review.md](../code-review.md), code reviewer persona, for the review method.
- [../retro.md](../retro.md), writing a skill, when a repeated lesson becomes a persona or a skill.
- [../retro/skill-testing-with-subagents.md](../retro/skill-testing-with-subagents.md), subagent test, for testing a persona's text on a fresh agent.
