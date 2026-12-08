# Sources

## Skills

Only `dispatch` is installed. The skills below are applied as each request needs them.

| Skill | Role | Description | 설명 |
| --- | --- | --- | --- |
| [`brainstorm`](../plugin/skills/dispatch/library/brainstorm.md) | planner | Settles what to build and why before any code | 코드 작성 전에 무엇을 왜 만드는지 정리 |
| [`write-plan`](../plugin/skills/dispatch/library/write-plan.md) | planner, developer | Breaks work into small tasks that each end with a check | 작업을 확인 가능한 작은 단위로 분리 |
| [`split-work`](../plugin/skills/dispatch/library/split-work.md) | planner, developer | Splits one request into parallel tasks and merges the results | 요청 하나를 여러 작업으로 나눠 병렬 처리 후 결과 통합 |
| [`lean-code`](../plugin/skills/dispatch/library/lean-code.md) | developer | Solves the task with the least new code | 적은 코드로 작업 완료 |
| [`test-first`](../plugin/skills/dispatch/library/test-first.md) | developer | A failing test first, then just enough code | 실패하는 테스트를 먼저 쓰고 통과할 만큼만 구현 |
| [`root-cause`](../plugin/skills/dispatch/library/root-cause.md) | developer | Finds the cause of a bug before fixing it | 고치기 전에 버그 원인 파악 |
| [`code-review`](../plugin/skills/dispatch/library/code-review.md) | reviewer, developer | Finds real problems in a diff and handles feedback | 변경 사항의 실제 문제 발견과 리뷰 피드백 처리 |
| [`verify-work`](../plugin/skills/dispatch/library/verify-work.md) | reviewer, developer | Proves it works before saying it is done | 완료를 말하기 전에 동작 증명 |
| [`ui-quality`](../plugin/skills/dispatch/library/ui-quality.md) | designer, developer | Interfaces that look intentional and work for everyone | 의도가 보이고 누구나 쓸 수 있는 화면 제작 |
| [`ship-it`](../plugin/skills/dispatch/library/ship-it.md) | developer | Clean commits, pull requests and releases | 커밋, PR, 릴리스를 깔끔하게 처리 |
| [`experiment-loop`](../plugin/skills/dispatch/library/experiment-loop.md) | developer, analyst | Improves one number through experiments that are kept or reverted | 실험을 반복해 숫자 하나를 개선 |
| [`retro`](../plugin/skills/dispatch/library/retro.md) | developer, planner | Turns mistakes into lasting improvements | 실수를 다음에도 남는 개선으로 전환 |
| [`handoff`](../plugin/skills/dispatch/library/handoff.md) | developer, planner | Saves the state so the next session can continue | 다음 세션이 이어서 할 수 있게 상태 저장 |
| [`slides`](../plugin/skills/dispatch/library/slides.md) | presenter, designer | Decks with one message per slide that look designed | 슬라이드마다 메시지가 하나인 발표자료 제작 |
| [`spreadsheet`](../plugin/skills/dispatch/library/spreadsheet.md) | analyst | Workbooks that recalculate, read clearly and have no errors | 수식이 살아 있고 오류 없는 엑셀 파일 제작 |
| [`document`](../plugin/skills/dispatch/library/document.md) | writer | Word documents and reports with real structure that hold up when opened | 구조가 잡힌 워드 문서와 보고서 작성 |
| [`pdf`](../plugin/skills/dispatch/library/pdf.md) | writer, analyst | Reads, makes, fills and merges PDF files and checks the result by eye | PDF 읽기, 만들기, 채우기, 합치기와 눈으로 확인 |
| [`work-writing`](../plugin/skills/dispatch/library/work-writing.md) | writer, presenter | Emails, reports, updates and proposals a busy reader can act on | 바쁜 사람이 바로 움직일 수 있는 메일, 보고, 공지 작성 |
| [`plain-writing`](../plugin/skills/dispatch/library/plain-writing.md) | writer | Words that read like a person wrote them | 사람이 쓴 것처럼 읽히는 글 작성 |
| [`marketing-copy`](../plugin/skills/dispatch/library/marketing-copy.md) | marketer, writer | Landing pages, ads and social posts that say one clear thing to one reader | 한 사람에게 한 가지를 분명히 말하는 랜딩 페이지, 광고, SNS 문구 작성 |
| [`seo`](../plugin/skills/dispatch/library/seo.md) | marketer, writer | Pages that search engines and AI answers can find, read and cite | 검색 엔진과 AI 답변이 찾고 읽고 인용할 수 있는 페이지 제작 |
| [`research`](../plugin/skills/dispatch/library/research.md) | analyst, writer | Finds sources, checks them and writes up what they say with citations | 자료를 찾아 검증하고 출처와 함께 정리 |
| [`meeting-notes`](../plugin/skills/dispatch/library/meeting-notes.md) | writer, planner | Agendas before a meeting and notes after it, with decisions and owners | 회의 전 안건과 회의 후 결정 사항, 담당자 정리 |
| [`data-analysis`](../plugin/skills/dispatch/library/data-analysis.md) | analyst | Answers a question from data and checks the answer before sharing it | 데이터로 질문에 답하고 공유 전에 결과 검증 |

## Where they came from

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
