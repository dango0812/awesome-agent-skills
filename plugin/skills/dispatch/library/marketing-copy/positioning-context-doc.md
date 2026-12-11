# Product Marketing Context Document

How to create, score, version and maintain the one shared file that holds a product's audience, positioning, customer words, voice, proof and learnings, so no task starts from zero.

Keywords: product marketing context, marketing context, context doc, positioning doc, brand brief, company brief, icp, personas, jobs to be done, jtbd, four forces, customer language, voice of customer, proof points, learnings log, changelog, 마케팅 컨텍스트, 제품 마케팅 문서, 포지셔닝 문서, 브랜드 브리프, 고객 언어, 고객의 목소리, 증거 포인트, 학습 기록, 변경 이력

## When to open this

- At the start of any marketing project, before writing copy, ads, emails or a plan.
- When the audience, positioning or pricing changed and older drafts now say the wrong thing.
- When someone asks "is our ICP or positioning clear enough?"
- When a test, campaign or postmortem produced a learning worth keeping.

## Where the file lives

Look for an existing file first. Common locations are `.agents/product-marketing.md`, `.claude/product-marketing.md`, `.claude/product-marketing-context.md`, `product-marketing-context.md` and `marketing-context.md` at the project root. If more than one exists, read all, tell the owner, and suggest merging into one. If none exists, create `.agents/product-marketing.md` unless the owner or project uses another path. (Sources disagree on the path. A tool-neutral folder is the safer default; any path works if every task reads the same one.)

## Three ways to build it

1. Draft from what exists (recommended, fastest). Read the README, landing pages, site copy, about page, meta descriptions, package or app store descriptions, pitch decks, docs, reviews and support macros. Draft every section, mark each line as found (with the source) or inferred, then ask the owner "What is wrong? What is missing?"
2. Guided interview. One section at a time, never a wall of questions. For each section, explain in one line what you are capturing, ask, play back a summary, confirm, move on.
3. Update. Read the current file, summarize it with its version and the last few changelog lines, ask which sections to change, and touch only those.

In a headless run, use mode 1, fill what the sources support, leave the rest as visible gaps (`[missing: three customer quotes about the problem]`), and say so in the report.

### Interview habits that get usable answers

- Ask for the specific. "What is the number one frustration that brings people to you?" beats "What problem do you solve?"
- Ask for an example. "Can you give me one from last month?"
- Push for verbatim customer words. Exact phrases from calls, reviews and tickets beat polished descriptions, because copy written in the customer's words lands.
- Confirm as you go.
- Skip what does not apply (personas for most B2C, paid ads if they run none).

## Sections

1. Product overview. One-line description. What it does in two or three sentences. The category, meaning the shelf a buyer would look on and the words they search with. Product type (software, marketplace, store, service). Business model and price range.
2. Target audience. Company type (industry, size, stage) or consumer segment. Decision makers by role. The primary use case. Two or three jobs to be done (what customers hire the product to do). Specific scenarios.
3. Personas (B2B, when several people buy). For user, champion, decision maker, financial buyer and technical influencer, what each cares about, their challenge and the value promised to them.
4. Problems and pain. The core challenge before they found you. Why current options fall short. What it costs (time, money, missed chances). The emotional tension (stress, fear, doubt).
5. Competitive landscape. Direct competitors (same solution, same problem). Secondary (different solution, same problem, such as a general tool with a scheduling feature against a scheduling app). Indirect (a different approach, such as hiring an assistant). How each falls short for customers.
6. Differentiation. What alternatives lack, how you solve it differently, why that is better for the customer, why customers say they chose you.
7. Objections and anti-personas. The top three objections from sales with the answer to each. Who is not a good fit.
8. Switching dynamics, the four forces from jobs-to-be-done research. Push (frustration with the current way). Pull (what attracts them to you). Habit (what keeps them where they are). Anxiety (what worries them about switching). Copy must strengthen push and pull and reduce habit and anxiety.
9. Customer language. How customers describe the problem, verbatim. How they describe you, verbatim. Words to use. Words to avoid. A glossary of product terms.
10. Brand voice. Three to five voice attributes, each with what it means, what it does not mean and a real line from existing copy. Tone by context (support, launch, errors, sales, social). Terms you own and words you never use, each with its reason. (One source asks only for tone adjectives and do and do-not lists. The attribute table is kept because adjectives alone do not change a draft.) Full method in `brand-voice-discovery.md` and `brand-guidelines.md`.
11. Style guide. Grammar and mechanics choices, capitalization, formatting, preferred terms. See `brand-review.md` for the full list of choices to record.
12. Proof points. Metrics you may cite (with source, sample and date), notable customers you may name, testimonial snippets (verbatim, attributed, approved), main value themes with the evidence for each.
13. Content and search context. Target keywords by topic cluster, key internal pages with suggested anchor text, three to five pieces of writing that show the voice at its best. Search work itself belongs to `seo`.
14. Goals. The main business goal, the key conversion action, current metrics if known.
15. Paid ads (only if they run ads). Margin reality (the target CPA or ROAS that keeps the business profitable, and the hard floor that should trigger an immediate flag). Monthly budget and acceptable daily variance. Which conversion actions count and what each is worth, known tracking weaknesses (delay, double counting, offline gaps), and what separates a good lead from a form fill. Campaign naming and what each campaign is for. What an agent may do (read, compare, flag, draft, recommend) and may not do without approval (change budgets or bids, pause or launch, edit tracking, publish ads).
16. Learnings. Starts empty. See the learnings log below.

## Template

```markdown
# Product Marketing Context

Document version: v1
Last updated: YYYY-MM-DD

## Product overview
One-liner:
What it does:
Category:
Product type:
Business model and pricing:

## Target audience
Target companies or segment:
Decision makers:
Primary use case:
Jobs to be done:
-
Scenarios:
-

## Personas
| Persona | Role | Cares about | Challenge | Value we promise |
|---|---|---|---|---|

## Problems and pain
Core problem:
Why alternatives fall short:
-
What it costs them:
Emotional tension:

## Competitive landscape
| Alternative | Type (direct, secondary, indirect) | How it falls short |
|---|---|---|

## Differentiation
Key differentiators:
-
How we do it differently:
Why that is better:
Why customers choose us:

## Objections
| Objection | Response |
|---|---|
Anti-persona:

## Switching dynamics
Push:
Pull:
Habit:
Anxiety:

## Customer language
How they describe the problem:
- "verbatim"
How they describe us:
- "verbatim"
Words to use:
Words to avoid:
| Term | Meaning |
|---|---|

## Brand voice
| Attribute | Means | Does not mean | Example line |
|---|---|---|---|
Tone by context:
- Support:
- Launch:
- Errors:
- Sales:
- Social:
Terms we own:
Never use (and why):

## Style guide
Grammar and mechanics:
Capitalization:
Formatting:
Preferred terms:

## Proof points
Metrics (source, sample, date):
Customers we may name:
Testimonials (verbatim, name, title, company, approval):
| Value theme | Proof |
|---|---|

## Content and search context
| Cluster | Main keyword | Related keywords | Intent |
|---|---|---|---|
| Page | URL | Use for | Anchor text |
|---|---|---|---|
Writing examples:

## Goals
Business goal:
Conversion action:
Current metrics:

## Paid ads (optional)
Target CPA or ROAS:
Hard floor:
Monthly budget and daily variance:
| Action | Means | Value | Used for bidding? |
|---|---|---|---|
Known tracking weaknesses:
Good lead vs form fill:
Campaigns (name, purpose):
Agent may: read, compare, flag, draft, recommend
Agent may not without approval: change budgets or bids, pause or launch, edit tracking, publish ads

## Learnings
Newest first. Keep about 20 active rows.
| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|

## Changelog
Newest first. One line per revision, what changed and why.
- v1 (YYYY-MM-DD) Initial context.
```

## Score completeness before calling it done

A thin context file makes every later draft generic without any visible error. Score it after each write or update. (The original scoring script is not available; this is the method restored as a rule.)

- Required sections, 8 points each when filled with real, specific content: product overview, target audience, problems and pain, competitive landscape, differentiation, customer language (at least three verbatim quotes), brand voice, proof points, goals. Total 72.
- Optional sections, 4 points each: personas, objections, switching dynamics, style guide, content and search context, paid ads (or marked not applicable, which counts), learnings (an empty table counts on v1). Total 28.
- A section filled only with placeholders, adjectives or "TBD" scores zero.

Below 70 means a required section is missing or empty. Go back to the sources or the interview and fill it before other tasks rely on the file.

## Gaps to raise without being asked

- No customer language. "Copy will sound generic without the customer's own words. Can you share three to five quotes where customers describe the problem?"
- No competitive landscape. "Who are the top three alternatives your customers consider, including doing nothing?"
- No brand voice. "Without voice rules every channel will sound different. Can I draft attributes from your best-performing copy?"
- No proof points. "Marketing without proof is opinion. Which metrics, customers or testimonials may we cite?"
- Last updated more than six months ago. "Positioning may have shifted since [date]. Want a freshness review?"

## Freshness review

Every six months, or after a pricing change, new segment, new competitor or rebrand:
1. Read every section against current reality (site, pricing page, recent wins and losses, support themes).
2. Mark each section current, stale or wrong.
3. Update the stale and wrong sections with sources.
4. Re-score completeness.
5. Version and log the change.

## Versioning and the changelog

Every other task reads this file, so a dated trail of what changed and why matters.

- New file. Set `Document version: v1` and one changelog line, `- v1 (YYYY-MM-DD) Initial context.`
- Every substantive change. Increase the version (v2, v3), set `Last updated` to today in ISO form, and add a new line at the top of the changelog. Never rewrite or reorder past lines.
- A good line names the sections and the reason. "v3 (2026-07-16) Repositioned from email tool to deliverability platform; added RevOps leads to the ICP." "v2 (2026-06-02) Rewrote the value proposition and objections after five customer interviews; added a new direct competitor." Not "updated the doc."
- A pure typo fix gets saved without a version bump or log line.
- A real repositioning gets said plainly in the report, since all later drafts will now follow the new context.

Show the finished file to the owner and ask what to adjust before saving, when an owner is present.

## The learnings log

The changelog records how the file changed. Learnings record what the team found out by shipping. Drafting work (copy, email, ads, social) reads learnings before writing so each brief starts from what is known.

Row format:
- Learning. One sentence specific enough to change a draft. "Price-anchored headlines beat outcome headlines on the pricing page" works. "Be clearer" does not.
- Evidence. The test, campaign or source, with the number and sample size. "Variant B plus 18 percent trial starts, 2,400 visitors per arm, three weeks."
- Applies to. Channels, segments or task types.
- Status. Active, watch (one data point, worth retesting) or retired.

What earns a row:
- A test that reached its planned sample, or the same pattern in two or more campaigns.
- A decision the owner made with a reason (positioning, pricing, cutting a channel) that later drafts must respect.
- A correction the owner gave more than once ("never call it a platform").

What does not. One-off anecdotes (log as watch or leave out), task notes, and anything that belongs in another section. A new objection goes in objections. A new customer phrase goes in customer language.

Retiring. When a later test contradicts a row, when the product or market changed under it (new pricing, new ICP), or when it has not mattered for two quarters, set the status to retired and add why. Do not delete, so nobody re-tests a settled question. Move retired rows to the bottom and archive them once active rows pass about 20.

Who adds rows. Any task that finishes a test, campaign or postmortem may propose a row. Show it to the owner and add it on approval, with a version bump and a changelog line. In a headless run, add it with status watch and report it.

## Related

- [positioning-product-marketing.md](positioning-product-marketing.md), icp, how to work out the positioning and ICP this file stores
- [positioning-messaging.md](positioning-messaging.md), proof points, the message hierarchy built from this file
- [brand-voice-discovery.md](brand-voice-discovery.md), brand voice, how to build the voice section from evidence
- [brand-guidelines.md](brand-guidelines.md), brand voice, the full voice guideline document
- [research-customers.md](research-customers.md), customer language, collecting verbatim customer words
- [strategy-current-state-audit.md](strategy-current-state-audit.md), context doc, auditing marketing before planning
- [loops-operating.md](loops-operating.md), learnings log, recurring loops that propose learnings at session end
- [measure-ab-testing.md](measure-ab-testing.md), learnings, when a test result is solid enough to log
- [../handoff.md](../handoff.md), shared context, keeping context for the next session
