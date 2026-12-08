# Sources

Ten skill sets and one loop were read on 2026-12-08. All 214 skill names and descriptions were listed to find the themes, and 68 of the skills were opened to pull out their rules. A theme became a skill here when at least two of the sets cover it. Every skill in this repository is written from scratch. The ideas belong to the projects below.

| Set | Skills | License |
| --- | --- | --- |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 74 | MIT |
| [obra/superpowers](https://github.com/obra/superpowers) | 15 | MIT |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 6 | MIT |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 22 | Apache-2.0 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | 40 | MIT |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 26 | MIT |
| [anthropics/skills](https://github.com/anthropics/skills) | 20 | per skill |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 9 | no license file at the root |
| [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills) | 1 | no license file at the root |
| [blader/humanizer](https://github.com/blader/humanizer) | 1 | MIT |
| [karpathy/autoresearch](https://github.com/karpathy/autoresearch) | the loop in program.md | MIT |

## What each skill merges

| Skill here | Same theme in |
| --- | --- |
| `dispatch` | superpowers dispatching-parallel-agents, subagent-driven-development, using-superpowers. gstack router, captain. caveman cavecrew. mattpocock chief-of-staff, ask-matt. addyosmani using-agent-skills |
| `brainstorm` | superpowers brainstorming. gstack office-hours, plan-ceo-review. mattpocock grilling, grill-me. addyosmani interview-me, idea-refine. karpathy guidelines |
| `write-plan` | superpowers writing-plans. gstack plan-eng-review, spec, autoplan. mattpocock to-spec, to-tickets, research. addyosmani spec-driven-development, planning-and-task-breakdown, source-driven-development |
| `lean-code` | ponytail. karpathy guidelines. caveman lean-build, surgical-patch, safe-refactor. addyosmani incremental-implementation, code-simplification |
| `test-first` | superpowers test-driven-development. mattpocock tdd. addyosmani test-driven-development. gstack test-audit |
| `root-cause` | superpowers systematic-debugging. mattpocock diagnosing-bugs. addyosmani debugging-and-error-recovery. caveman investigate-first |
| `code-review` | gstack review. ponytail-review. caveman-review. mattpocock code-review. addyosmani code-review-and-quality, doubt-driven-development, security-and-hardening. superpowers requesting-code-review, receiving-code-review |
| `verify-work` | superpowers verification-before-completion. caveman verify-and-stop. gstack qa, browse. addyosmani browser-testing-with-devtools. anthropics webapp-testing |
| `ui-quality` | anthropics frontend-design. vercel web-design-guidelines, react-best-practices. gstack design-review. addyosmani frontend-ui-engineering, accessibility-engineering |
| `ship-it` | gstack ship, document-release, careful. superpowers finishing-a-development-branch. mattpocock pr, git-guardrails-claude-code. addyosmani git-workflow-and-versioning, shipping-and-launch. caveman-commit |
| `plain-writing` | humanizer. caveman. ponytail. vercel writing-guidelines. mattpocock writing-shape. anthropics doc-coauthoring |
| `experiment-loop` | karpathy autoresearch. gstack benchmark, eval-plan. addyosmani performance-optimization |
| `retro` | gstack retro, learn, write-skill. mattpocock retro, writing-for-agents. superpowers writing-skills. anthropics skill-creator |
| `handoff` | gstack context-save, context-restore. mattpocock handoff. addyosmani context-engineering. caveman-compress |

## Not merged

Skills tied to one product or one file format stay in their own sets. Examples are the Vercel deploy skills, the iOS skills in gstack, and the docx, pdf, pptx and xlsx skills from Anthropic.
