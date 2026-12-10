# Developer experience hall of fame

Gold standards and anti-patterns for each pass of the developer experience review, the measurement frameworks for pass 8, and a checklist for agent skills and tools.

Keywords: dx examples, developer experience examples, gold standard, best practices, anti-patterns, onboarding examples, api design examples, idempotency key, api versioning, codemod, deprecation, space framework, devex framework, dx metrics, agent skill checklist, mcp server, 개발자 경험 사례, 모범 사례, 안티 패턴, 온보딩 사례, API 설계 사례, 멱등성 키, 버전 관리, 개발자 경험 측정

## How to use it

Read only the section for the pass you are scoring, see [review-eng-devex-passes.md](review-eng-devex-passes.md). The examples are lenses for judging a plan, not features to copy. In polish mode, an example never authorizes adding a capability the plan did not have. Product details below are as the source describes them and as widely reported. They can change, so confirm a detail on the vendor's current docs before citing it as fact in a plan.

Figures marked "reported" come from the source's citations and were not checked here. Use them as color, never as evidence for a specific decision.

## Pass 1. Getting started

**Gold standards.**

- **Stripe.** A handful of lines of code charge a test card. When you are signed in, the docs fill your own test keys into the examples, and a shell inside the docs runs commands with no local install.
- **Vercel.** A `git push` gives a live site with HTTPS on a global CDN, every pull request gets a preview URL, and one CLI command deploys.
- **Clerk.** Drop-in sign-in, sign-up and user button components give working auth with email, social login and MFA.
- **Supabase.** Creating a Postgres table gives you a REST API, realtime updates and generated docs for it.
- **Firebase.** A single listener such as `onSnapshot()` syncs data in real time across clients, with offline support.
- **Twilio.** A virtual phone in the console sends and receives SMS with no number to buy and no card. The source reports a 62 percent improvement in activation from it (reported).

**Anti-patterns.**

- Email verification before any value.
- A credit card before the sandbox.
- Several "choose your own adventure" paths. One golden path wins over decision fatigue.
- API keys hidden in settings instead of filled into the examples.
- Static examples with no language switch.
- Docs on a separate site from the dashboard, forcing context switches.

## Pass 2. API, CLI and SDK design

**Gold standards.**

- **Stripe prefixed IDs.** `ch_` for charges, `cus_` for customers. The ID documents itself, and passing the wrong kind is easy to catch.
- **Stripe expandable objects.** Responses return IDs by default, and `expand[]` inlines the full objects, nested up to four levels.
- **Stripe idempotency keys.** An `Idempotency-Key` header on a mutation makes retries safe, with no fear of a double charge.
- **Stripe API versioning.** An account is pinned to the version current at its first call, and the `Stripe-Version` header tries a newer version per request.
- **GitHub CLI.** Detects a terminal or a pipe. Readable tables in a terminal, tab-separated output when piped. Completion lists every action, as in `gh pr <tab>`.
- **SwiftUI progressive disclosure.** `Button("Save") { save() }` grows into full customization with the same API at every level.
- **htmx.** HTML attributes replace JavaScript, for example `hx-get="/search" hx-trigger="keyup changed delay:300ms"`, with no build step and a small library (about 14 KB, reported).
- **shadcn/ui.** Components are copied into your project as source. You own every line, with no package version to conflict.

**Anti-patterns.**

- A chatty API that needs five calls for one visible action.
- Inconsistent naming, such as `/users` plural beside `/user/123` singular beside `/create-order` with a verb in the path.
- Implicit failure, an HTTP 200 with the error inside the body.
- A god endpoint with dozens of parameter combinations that behave differently.
- An API you cannot call before reading several pages of docs.

## Pass 3. Error messages and debugging

The full contract, calibration examples and standards mapping are in [review-eng-agent-ready-errors.md](review-eng-agent-ready-errors.md). In short, Elm shows what and fix, Rust shows a stable code with an explain command, and Stripe shows a code with a doc link in a structured body. The anti-patterns are a fix buried mid-chain, a failure with exit code 0, a prompt that hangs without a terminal, and a trace that prints a token.

## Pass 4. Documentation and learning

- **Stripe docs.** Three columns (navigation, content, live code), keys filled in when signed in, a language choice that persists on every page, hover to highlight the matching code, and a shell for real calls from the page. Stripe built and open-sourced Markdoc for its docs. The source says features do not ship until their docs are done, and that docs work counts in performance reviews (reported).
- **Docs as product.** The docs ship with the feature, or the feature does not ship.
- Reported figures. About half of developers say lack of documentation blocks them (52 percent, attributed to a 2023 Postman survey). Companies with excellent docs see much higher adoption (2.5 times, source not given). Neither checked here.

## Pass 5. Upgrade and migration

- **Next.js.** `npx @next/codemod upgrade major` upgrades Next.js and React together and runs the matching codemods. The command accepts patch, minor, major, a dist tag or an exact version, and defaults to minor (checked against `@next/codemod` 16.5.1).
- **AG Grid.** Ships a codemod with its releases from version 31 on (reported).
- **Stripe API versioning.** One codebase inside, a pinned version per account outside, so breaking changes never arrive by surprise.
- **Small composable codemods.** Build a migration as a pipeline of small, testable transformations rather than one huge script.
- Reported figure. About a fifth of breaking changes in Maven Central libraries were undocumented (21.9 percent, attributed to Ochoa and others, 2021). Not checked here.

## Pass 6. Environment and tooling

- **Bun.** Treats speed as the developer experience, with large reported speedups over npm installs and the Node.js runtime (vendor claims, reported).
- Reported figures on flow and interruptions. Dozens of interruptions a day with long recovery times, and only a few hours of coding a day. Each point gained on a developer experience index saving minutes per developer per week. An AI pair programmer making a task about 56 percent faster in a controlled study (55.8 percent, attributed to a 2023 GitHub Copilot experiment). None checked here.

## Pass 7. Community and ecosystem

- Developer tools are said to need many exposures before a purchase (about 14, attributed to a Netlify co-founder), which does not fit quarterly goal cycles (reported).
- Teams with strong developer experience are said to perform several times better (four to five times, attributed to the DevEx framework authors) (reported).

## Pass 8. Measurement

Three research frameworks give the vocabulary.

| Framework | Origin | Dimensions | How to use it |
|---|---|---|---|
| SPACE | Forsgren and others, 2021 (Microsoft Research and GitHub, published in ACM Queue) | Satisfaction and well-being, performance, activity, communication and collaboration, efficiency and flow | Measure at least three dimensions, never one alone |
| DevEx | Noda, Storey, Forsgren and Greiler, ACM Queue, 2023 | Feedback loops, cognitive load, flow state | Combine what developers report with workflow data |
| Developer experience as a concept | Fagerholm and Münch, 2012 (an IEEE-published conference paper) | Cognition, affect, conation (the "trilogy of mind") | Ask how developers think about, feel about and intend to use the tool |

## Agent skill and tool checklist

For plans that build agent skills, MCP servers or other tools an agent drives. It is a checklist, not a scored pass.

- [ ] **Questions to the person.** One issue per question. Restate the context (project, branch, task) every time. Hand off to a browser when visual feedback is needed.
- [ ] **State storage.** Decide what is global (in the user's home folder), per project and per session. Use append-only line-delimited JSON for audit trails.
- [ ] **Progressive consent.** Ask once, remember the answer in a marker file, never ask again, and make it reversible.
- [ ] **Upgrades.** A version check that is cached and backs off when snoozed, migration scripts, and an upgrade offered inline.
- [ ] **Composition.** Skills that build on each other, reviews that chain to the next review, and one skill run inline inside another with its duplicate setup sections skipped.
- [ ] **Error recovery.** Resume after a failure, keep partial results, and checkpoint safely.
- [ ] **Agent-readable errors.** Every error meets the agent-ready contract. A safe fix, a recovery class, a code, context, and a result line with the code.
- [ ] **Session continuity.** A timeline of events, recovery after context compaction, and lessons carried across sessions.
- [ ] **Bounded autonomy.** Clear limits on what it may do alone, mandatory escalation before destructive actions, and an audit trail.

## Related

- [review-eng-devex-passes.md](review-eng-devex-passes.md), dx passes. The passes these examples calibrate.
- [review-eng-devex-investigation.md](review-eng-devex-investigation.md), magical moment. Choosing the first moment of value.
- [review-eng-agent-ready-errors.md](review-eng-agent-ready-errors.md), error messages. The full pass 3 reference.
- [../document.md](../document.md), documentation. Docs that ship with the feature.
- [../handoff.md](../handoff.md), session continuity. Carrying state across sessions and compaction.
- [../experiment-loop.md](../experiment-loop.md), measurement. Measuring a developer metric before and after.
- [../retro/skill-anatomy.md](../retro/skill-anatomy.md), agent skill checklist. How a skill's folder and sections fit together.
- [../handoff/agent-first-clis.md](../handoff/agent-first-clis.md), agent tools. Small, stable, honest CLI output for agents.
