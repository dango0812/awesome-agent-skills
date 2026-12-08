# Sources

Seventeen skill sets and one loop were read on 2026-12-08. For the first ten sets, all 214 skill names and descriptions were listed to find the themes and 68 skills were opened to pull out their rules. Four more sets were read for the document and writing cards, with 17 skills opened. Three more were read for the SEO, marketing, research, meeting and data cards, with another 17 opened. A theme became a card here when at least two of the sets cover it. Every card in this repository is written from scratch. The ideas belong to the projects below.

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
| [iOfficeAI/OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | 12 | Apache-2.0 |
| [tivojn/Office](https://github.com/tivojn/Office) | 3 | no license file at the root |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 53 | MIT |
| [openai/skills](https://github.com/openai/skills) | 44 | per skill |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | 252 | Apache-2.0 |
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | 40 | MIT |
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | 502 | MIT |

## What each card merges

| Card here | Same theme in |
| --- | --- |
| `dispatch`, the entry skill | superpowers using-superpowers. addyosmani using-agent-skills. gstack router. mattpocock ask-matt |
| `brainstorm` | superpowers brainstorming. gstack office-hours, plan-ceo-review. mattpocock grilling, grill-me. addyosmani interview-me, idea-refine. karpathy guidelines |
| `split-work` | superpowers dispatching-parallel-agents, subagent-driven-development. gstack captain. caveman cavecrew. mattpocock chief-of-staff |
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
| `slides` | anthropics pptx. OfficeCLI officecli-pptx, officecli-pitch-deck. tivojn PowerPoint |
| `spreadsheet` | anthropics xlsx. OfficeCLI officecli-xlsx. tivojn Excel |
| `document` | anthropics docx, doc-coauthoring. OfficeCLI officecli-docx. tivojn Word |
| `pdf` | anthropics pdf. openai pdf. gstack make-pdf |
| `work-writing` | anthropics internal-comms, doc-coauthoring. marketingskills copywriting, copy-editing, emails |
| `marketing-copy` | marketingskills copywriting, copy-editing, social, ad-creative. knowledge-work-plugins content-creation, draft-content. alirezarezvani content-creator, copywriting |
| `seo` | marketingskills seo-audit, ai-seo. claude-seo seo-audit, seo-geo. knowledge-work-plugins seo-audit. alirezarezvani seo-audit |
| `research` | knowledge-work-plugins knowledge-synthesis, search-strategy. alirezarezvani research-summarizer. mattpocock research. openai notion-research-documentation |
| `meeting-notes` | alirezarezvani meetings, meeting-analyzer. openai notion-meeting-intelligence |
| `data-analysis` | knowledge-work-plugins analyze, explore-data, validate-data, data-visualization. alirezarezvani product-analytics, campaign-analytics. marketingskills analytics |

## How the cards are picked

Only `dispatch` is a skill, so only its description is loaded all the time. Its table lists every card with the roles it serves and what to pick it for. The agent matches the request against that table and opens only the cards that fit. The entry skill pattern comes from superpowers using-superpowers and addyosmani using-agent-skills. Keeping the cards out of the always loaded list is what this repository adds.

## Not merged

Skills tied to one product stay in their own sets. Examples are the Vercel deploy skills and the iOS skills in gstack. The document cards here carry the rules for a good result. The scripts and the library details stay in their own sets, such as the docx, pdf, pptx and xlsx skills from Anthropic and the OfficeCLI skills.
