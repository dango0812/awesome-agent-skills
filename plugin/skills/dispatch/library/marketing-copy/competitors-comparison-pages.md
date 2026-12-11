# Comparison and alternative pages

Plan, write and maintain "versus" and "alternative" pages that help buyers decide, survive the competitor reading them, and stay accurate from one shared data file.

Keywords: comparison page, vs page, alternative page, alternatives page, competitor comparison, switch from competitor, migration page, competitor data file, comparison table, competitive claims audit, 비교 페이지, 경쟁사 비교, 대안 페이지, 경쟁사 대안, 비교표, 전환 페이지

## When to open this

- Someone asks for a page comparing the product with a named competitor, or a list of alternatives.
- Sales hears prospects compare the product with a specific tool.
- Competitor-name searches have no page from you.
- Existing comparison pages, battlecards or deck tables may hold stale or risky claims.

Never guess the competitor. If the request and the context file do not name one, ask and stop (in a headless run, report that the competitor is missing instead of writing around the likeliest one). The search side (keyword volume, structured data, internal linking at scale, template pages) belongs to `seo`.

## Inputs

- Your product. Value, differentiators, ideal customer, pricing model, real strengths and honest weaknesses.
- The landscape. Direct and indirect competitors, how each positions, search volume for their names.
- Goals. Search traffic, sales support, winning competitor users, positioning.
- Questions only the team can answer. Why do people switch to you? Do you have switcher quotes (approved)? How do prices compare? Do you offer migration help?

## Principles

1. Be honest. Name the competitor's real strengths and your real limits. Readers are comparing and will check.
2. Go deeper than a checklist. Explain why each difference matters and for whom, with scenarios.
3. Help them decide. Say who each option is best for, including when it is the competitor.
4. Keep one data file per competitor so every page updates together.
5. Hold evidence discipline, because these are public claims about another company.

### Evidence discipline

- Not observed is not absent. A pricing page that does not list single sign-on is evidence about the page, not the product. Write "not listed on their pricing page (as of March 2026)" or drop the row. Write "not available" only when their docs or a hands-on trial confirm it.
- Date every competitor fact. Put an "as of" date on pricing tables and in the data file, and re-verify before republishing.
- One look is a snapshot. A single visit cannot support "they have not changed pricing in years". That needs dated history (changelog, archived pages).
- State what changed, not why. "They moved single sign-on to the enterprise tier" is a fact. "Because they are moving upmarket" is a guess. Leave motive out unless they said it publicly.
- Keep three layers apart. What their site says, what you think it means for the buyer, and what you recommend.
- Comparative advertising law in many countries requires comparisons to be truthful, verifiable and not misleading. Route any claim that names a competitor through review (see `marketing-copy` red flags).

## Four page formats

| Format | Search intent | URL pattern | Target phrases |
|---|---|---|---|
| Competitor alternative (singular) | Wants to leave one competitor | `/alternatives/[competitor]` or `/[competitor]-alternative` | "[competitor] alternative", "switch from [competitor]" |
| Competitor alternatives (plural) | Researching options, earlier | `/alternatives/[competitor]-alternatives` | "[competitor] alternatives", "tools like [competitor]" |
| You versus competitor | Comparing you head to head | `/vs/[competitor]` or `/compare/[you]-vs-[competitor]` | "[you] vs [competitor]" both orders |
| Competitor A versus competitor B | Comparing two others | `/compare/[a]-vs-[b]` | "[a] vs [b]" both orders |

Section order for each.

- Singular alternative. Why people leave (validate the pain). You as the alternative in brief. Detailed comparison (features, service, price). Who should switch and who should not. Migration path. Proof from switchers. Call to action.
- Plural alternatives. Why people look. What to look for (criteria). The list, you first but with four to seven real options. Summary table. A breakdown of each. Recommendation by use case. Call to action. Being genuinely useful builds trust and tends to rank better. AI answer engines often cite such lists, but whether they recommend you depends on outside consensus (reviews, forums, analysts), so a new brand may earn the citation while a competitor gets the recommendation. Publish anyway for intent and framing, and set expectations (see `seo`).
- You versus competitor. A two or three sentence summary of the key differences. A table at a glance. Comparison by category (features, price, support, ease of use, integrations). Who you are best for. Who they are best for, honestly. What switchers say. Migration help. Call to action.
- A versus B. Overview of both. Comparison by category. Who each fits. The third option (you). A three-way table. Call to action. It captures competitor-name searches and shows you know the space.

## Section templates

Summary for scanners, at the top of every page.

```markdown
In short: [Competitor] is strong at [strength] but [weakness].
[Product] is built for [focus], with [key difference].
Pick [Competitor] if [their best use case]. Pick [Product] if [yours].
```

A paragraph per dimension, not only a table.

```markdown
## Reporting

[Competitor] handles reporting through [approach]. It works well for [use case],
though [limitation] gets in the way for [user type].

[Product] takes a different route with [approach]. That gives [benefit],
with the tradeoff that [honest tradeoff]. Teams that [need] usually prefer it.
```

Feature section.

```markdown
### [Feature category]

[Competitor]. [Two or three sentences on how they handle it.]
Strengths [specific]. Limits [specific].

[Product]. [Two or three sentences.]
Strengths [specific]. Limits [specific].

Bottom line. Pick [Competitor] if [scenario]. Pick [Product] if [scenario].
```

Price section. A tier by tier table (free tier, starting price, business tier, enterprise), what each plan includes, hidden costs and add-ons (implementation, overage, paid support), and the total yearly cost for a sample team (for example ten people), with the "as of" date.

Service and support. Documentation, response times (published commitments only), channels, onboarding, and the tier at which a dedicated success manager appears. Support quality from review themes, quoted or summarized with the source.

Who it is for. Four bullets each for the competitor and for you (use case, team type or size, workflow, budget or priority), plus a one or two sentence ideal customer for each.

Migration. What transfers and how easily, what must be set up again and the effort, the help you offer (import tool, guided migration, docs, timeline, support during the switch), and an approved switcher quote.

Proof. Quotes from people who switched, and results after switching, only real and approved.

Comparison tables. Describe instead of ticking boxes.

| Feature | Product | Competitor |
|---|---|---|
| Recurring tasks | Any schedule, with skip and pause | Daily and weekly only |
| Time tracking | Built in, exports to payroll | Not available (confirmed in their help center, March 2026) |
| Client portal | Included in every plan | Not listed on their pricing page (as of March 2026) |

Group rows into categories (core function, collaboration, integrations, security and compliance, support). Ratings per category with a note can help (ease of use, depth). Use words or numbers, not star symbols.

## One data file per competitor

Keep a single file per competitor that every page reads from. Update the price once and every page changes.

```yaml
name: Brightdesk
website: brightdesk.example
tagline: "Help desk for growing teams"
last_verified: 2026-03-14
sources:
  pricing: brightdesk.example/pricing
  features: help center plus a hands-on trial
positioning:
  primary_use_case: shared inbox and ticketing
  target_audience: support teams of 5 to 50
  market_position: mid-priced, feature-rich
pricing:
  model: per seat
  free_tier: true
  free_tier_limits: 2 agents
  starter: 15 per agent per month
  business: 39 per agent per month
  enterprise: custom
features:            # 1 to 5, or a short description
  ticketing: 5
  live_chat: 3
  automations: 4
  reporting: 3
  api: 4
strengths: [fast setup, clean interface, large integration library]
weaknesses: [reporting needs an add-on, limited phone support]
best_for: [teams moving off shared email]
not_ideal_for: [regulated industries needing data residency]
common_complaints:   # from reviews, with source and date in your notes
  - "reports cost extra"
migration_from:
  difficulty: medium
  data_export: CSV and API
  transfers: tickets, contacts
  does_not_transfer: automations, macros
  time_estimate: 1 to 3 days for a small team
```

Keep the same file for your own product, with honest weaknesses and "not ideal for". Each page then pulls from the files it needs. Singular alternative uses the competitor and you. Plural alternatives uses the competitor, you and the other options. You versus them uses both. A versus B uses both competitors plus you.

## Hub pages and site links

- An alternatives hub (`/alternatives`). Headline, why people switch to you, each alternative page with a one-line difference and a link, aggregated switching reasons, call to action.
- A comparisons hub (`/vs` or `/compare`). Your head-to-head pages, then the A versus B pages, a short note on how you compare, call to action.
- Keep hubs current, show a last-updated date and the number of comparisons, and offer sorting by popularity, name, category or date when there are many.
- Link between related comparison pages, from feature pages to relevant comparisons, and from each page back to its hub.
- Footer. At minimum link the two hubs. Better, one footer column per format you have built, up to about eight top competitors each plus "view all". Only add columns for formats that exist. Order by priority because columns stack on phones.
- Frequently asked questions such as "what is the best alternative to [competitor]" can carry structured data (see `seo`).

## Research and upkeep

For each competitor, sign up and use it, record current pricing and hidden costs, mine reviews for praise and complaint themes (see [research-sources.md](research-sources.md)), talk to people who switched in both directions, and read their positioning, their own comparison pages and their changelog. Full profiles are in [competitors-profiling.md](competitors-profiling.md).

Refresh pricing and major features quarterly, whenever a customer mentions a change, and fully once a year.

## Auditing existing competitive claims

When asked to check competitive content, audit every asset that makes claims about competitors: comparison and alternative pages, battlecards, talk tracks, objection docs and deck tables.

1. List each claim with its asset and line.
2. Re-verify each against the competitor's current site, docs or changelog, and record the check date. If you cannot browse, mark claims unchecked and list what to verify. Never mark a claim current without a check date.
3. Mark each one. Current (still true, source and date updated). Changed (now wrong, with what is true now). Unverifiable (once sourced, nothing current confirms or rules it out, so soften to "not listed (as of date)" or remove). Overclaimed (stated as fact with no source, such as an unconfirmed "not available", a guessed motive, or a "why we win" with no evidence, so rewrite to what the evidence supports or remove).
4. Fix public pages first, then anything reps say on calls, then internal docs.
5. Report assets audited, claims checked, counts by status, and a fix list with replacement wording. Fix repeated facts in the data file so the fix spreads.

## When to offer these pages without being asked

- A competitor is named and no comparison page exists.
- Sales says prospects keep comparing you with one tool.
- Competitor-name searches have no page from you.
- A switcher testimonial arrives, which suits a migration-led alternative page.
- During a pricing page review, note that competitor price tables belong on comparison pages, not on your pricing page.

## What to deliver

- The competitor data file(s).
- Per page, the URL, title and description, full copy by section, tables and calls to action.
- A page set plan ranked by search volume and sales need.
- For an audit, the report described above.

## Related

- [competitors-profiling.md](competitors-profiling.md), competitor profile, the research behind the data file.
- [competitors-battlecards.md](competitors-battlecards.md), battlecard, the internal sales version of the same facts.
- [copy-page-types.md](copy-page-types.md), page sections, writing each section well.
- [research-sources.md](research-sources.md), competitor reviews, mining praise and complaints.
- [../research/competitive-analysis.md](../research/competitive-analysis.md), competitive analysis, the wider competitor brief.
- [../seo/keyword-research-and-clustering.md](../seo/keyword-research-and-clustering.md), competitor keywords, sizing and targeting the search terms.
