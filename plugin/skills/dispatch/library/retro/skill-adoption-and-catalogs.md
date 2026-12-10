# Skill adoption and catalogs

How to roll a set of skills out in a new or an established project, how to load them, and how to keep a catalog of skills honest with layered checks and contribution rules.

Keywords: adopt skills, rollout, greenfield, brownfield, legacy codebase, load skills by phase, skill catalog, skill library, router, meta skill, catalog evals, structural check, routing collision, contribution, characterization tests, ratchet, 스킬 도입, 레거시, 신규 프로젝트, 스킬 카탈로그, 단계별 로딩, 점진적 도입, 특성 테스트

## Loading skills

- Load skills for the work at hand, not all of them. Loading everything wastes context and blurs the ones that matter. Working on UI, load the UI skill. Debugging, load the debugging skill.
- When the host discovers skills from their descriptions, install the skills and let it choose. Do not also put a routing skill in the always-on instructions, or two routers compete for every request.
- When the host does not route, either load one routing skill that maps task types to skills, paste a skill into the session or the project's rules file, or name the skill in the request, such as "follow the test-first process for this change".
- Mixing collections works skill by skill. Running two collections' routers at once does not, since they clash on command names and pull different ways.
- An existing project needs no migration to use skills. Install them and keep working. Do not copy a skill repository's own root instruction files into the project. Those configure work on that repository. Add only the skills and your project's own instructions.

## Pick the path by the codebase

| Signal | New project | Established codebase |
|---|---|---|
| Age | days to weeks | months to years |
| Tests | yours to shape from the start | uneven, some areas untested |
| Conventions | forming | set, often unwritten |
| Cost of a bad agent change | small | can break things nobody remembers how to fix |
| Strategy | full workflow from the first commit | step by step, protection first |

A young project that already ships to users starts on the established path and moves faster through it. Both end in the same place.

## New project, full workflow from day one

1. Install the skills. If the host has no router, load the routing skill.
2. Write a short project instruction file with the stack, the build and test commands, and the boundaries. See `retro` for what belongs there.
3. Run the whole sequence on the first real feature. Spec, plan, build in thin slices test-first, review before each merge, ship with checks. See `write-plan`, `test-first`, `code-review`, `ship-it`.
4. Treat a few skills as always on from the start, because they are cheap now and expensive to retrofit. Test-first, small commits, security basics (auth, input checks, secrets), and recording architecture decisions while the reasons are fresh.
5. Add skills as the need appears, such as interface design at the first public boundary, UI and browser testing at the first screen, CI at the first pipeline, observability and launch checks at the first production deploy, and performance when a requirement appears.

Mistakes on this path.

- Skipping the spec because it is "only a prototype". Prototypes become products.
- Loading every skill into every session.
- Leaving logging and metrics until there is "something to observe", which builds the legacy problem on purpose.

## Established codebase, protection first

The danger flips. It is less building the wrong thing and more changing something whose behaviour nobody wrote down. Start with skills that read and protect, and only later the ones that change code.

1. Read-only first. Write the instruction file from the conventions actually in the code, not the wiki, with commands, what each folder means, and the known traps ("do not touch the old billing module, it has no tests"). Use review on incoming changes, which carries no risk. Use structured debugging on bugs being fixed anyway, where its final guard step starts the regression suite. Use an adversarial fresh-context check on the agent's claims about how the old system works, to catch confident mistakes. See `code-review` and `root-cause`.
2. Tests before change. Add tests where change is planned, not everywhere. For untested old behaviour, write characterization tests that pin what the code does now, right or wrong, before touching it. If something depends on a behaviour, a test should hold it. Simplify the worst spots only with those tests in place, and find out why odd code exists before removing it. Keep commits small, since a small commit to old code can be bisected and a huge "modernisation" cannot. See `test-first` and `lean-code`.
3. New work gets the full workflow, old code stays under steps 1 and 2. A new feature's spec says which old surfaces it may touch. Design new-to-old boundaries contract-first, since in an old system somebody depends on every visible behaviour, bugs included. Run a security pass once across the existing surface, file the findings, then enforce it on new changes.
4. Pay down and observe. Shrink the old surface with planned deprecations and removal of dead code rather than wrapping it forever. Add structured logs and rate, error and duration metrics along the paths you actually debug. Optimise only what measurement shows is slow.

Mistakes on this path.

- Big-bang adoption, which produces specs for code that already exists and refactors without safety nets.
- Letting the agent refactor untested code. No characterization tests, no refactor.
- Skipping the instruction file because "the code is the documentation". The agent will copy the conventions of the worst file it happens to read.
- Treating the old behaviour as wrong by default. A strange retry loop may be holding something up.
- Ratcheting nothing. Each phase should add a gate that stays. If after a month you cannot name something now enforced that was not before, the rollout has stalled.

Both paths settle into the same routine. The full sequence for new work, test-first and small commits always, review before merge, and skills loaded by phase. A new project gets there in days, an old one in about a quarter, running two speeds in between.

## Keeping a catalog honest

A collection of skills is software. Check it in layers.

| Layer | Checks | Cost | When |
|---|---|---|---|
| Structure | frontmatter fields and limits, naming, required sections, size budget, links to references resolve | free, deterministic | every change, in CI |
| Triggering and routing | each skill's description carries the words users say, and no two skills collide on the same requests | cheap if lexical, costly if live | every change to a description |
| Behaviour | an agent's real run graded against expectations for the skill | costs tokens | on demand, and before release |

- A lexical routing check ranks descriptions against sample prompts with simple text similarity. It approximates the host's choice. When it fails, fix the description first. See [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md).
- Write the sample prompts in users' own words. Copying the description into them games the check.
- Behaviour checks follow [skill-eval-loop.md](skill-eval-loop.md). Keeping the eval file format compatible with a common skill eval schema lets one set of tools read it.
- If the catalog ships the same commands for several hosts, check they stay in step.
- Run the checks on every operating system the catalog supports, since paths and line endings differ.
- Keep one source for each document. Translated or duplicated copies drift. If copies are needed, generate them and check them in CI.

## Contributing to a catalog

- Fixing or improving an existing skill is the common, safe contribution. Keep it focused and keep the skill's structure and tone. If you change the description, rerun the triggering check.
- A new skill has a higher bar. Search the catalog and open proposals first, show the gap in the proposal, and prefer an edit to an overlapping skill. A new skill arrives as a set, the skill folder plus its eval cases, plus scripts only if it ships runnable helpers.
- Run the checks a reviewer will run before asking for review, so the review is about content rather than mechanics.
- Keep the change small. The same change-size guidance as for code applies.

## Related

- [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md), router, trigger check. Loading the right skill and catching collisions.
- [skill-eval-loop.md](skill-eval-loop.md), behaviour eval. The costly layer of catalog checks.
- [skill-anatomy.md](skill-anatomy.md), layers, shared references. Skills next to personas, commands and checklists.
- [../test-first.md](../test-first.md), characterization tests. Pinning old behaviour before change.
- [../code-review.md](../code-review.md), review gate. The zero-risk first step in an old codebase.
- [../write-plan.md](../write-plan.md), spec, plan. The front of the full workflow.
- [../ship-it.md](../ship-it.md), launch checks. The end of the full workflow.
- [../retro.md](../retro.md), instruction file. What the project rules file should hold.
- [writing-for-agents.md](writing-for-agents.md), instruction file, router. Writing the project rules file the rollout starts with.
- [fix-levels.md](fix-levels.md), checks, ratchet. Turning repeated mistakes into gates that stay.
