# AI visibility measurement

How to choose, run, log and report prompt checks across AI answer engines without inventing numbers, from a five-prompt snapshot to a tracked portfolio.

Keywords: AI visibility, AI visibility audit, prompt tracking, prompt portfolio, share of voice, share of AI voice, citation rate, mention rate, recommendation rate, LLM monitoring, brand mentions in AI, visibility snapshot, multi-turn prompts, buyer journey prompts, AI search report, AI 가시성, 프롬프트 추적, AI 노출 측정, 브랜드 언급, 점유율, AI 검색 모니터링

## When to open this file

Open it for any "do we show up in ChatGPT / AI Overviews / Perplexity" question, for building a tracking program, or for the AI section of an SEO audit. Linking AI exposure to visits and revenue is in [ai-referral-attribution.md](ai-referral-attribution.md). Checking whether answers are true is in [ai-answer-accuracy.md](ai-answer-accuracy.md). Google's own reports are in [google-ai-features-guidance.md](google-ai-features-guidance.md).

## Honesty rules (apply to every check)

- **Never invent a numeric visibility score** such as "ChatGPT 68/100". Print a number only when a measurement tool produced it, and name the tool and date. Otherwise report qualitative readiness and the logged prompt results.
- **Label the data source.** A check run through an ordinary web search tool is a search proxy check; it shows what the search layer returns, not what an assistant answered. Call it that. Reserve "live assistant snapshot" for results captured from the assistant itself, by hand in its interface or by a tool that queries it.
- **State that answers vary.** Every report says that AI answers are non-deterministic and change with model, session, location, language and date, and that a small check is directional evidence, not a ranking.
- **Record dates.** The test date, and a recheck date about 30 days later.
- **Rerun the identical prompts** for the recheck, on the same engines and settings, after fixes have been crawled.
- **Any readiness score you compute is a heuristic checklist, never a predicted citation rate.**

## Start with the decision

Write down the decision the numbers will drive before picking a single prompt. "Are we on the shortlist for mid-market [category] buyers in the US?" needs a different prompt set from "Did the docs rewrite fix how Claude describes our API limits?" A set stuffed with glossary questions will report healthy visibility while the brand loses every shortlist.

## Level 1, a quick snapshot (inside an SEO audit)

Use this when time is short or there is no tracking tool.

1. Pick five to ten real prompts. Default mix: one or two brand prompts (the exact name, "[brand] review", "who is [brand]"), two or three category or commercial prompts ("best [category] tool", "[service] in [city]"), and two or three use-case prompts ("how to [solve problem] with [category]", a comparison the site wants to win).
2. Run each in the engines in scope. Default to Google (AI Overview and AI Mode), ChatGPT with search, Perplexity and Copilot.
3. Log each run in the table below, word for word. Never round away a miss.
4. Add the point-in-time disclaimer and a recheck date 30 days out.

| Field | Rule |
|---|---|
| prompt | The exact text run |
| prompt type | Brand, category, use-case (or the intent family below) |
| engine and surface | For example ChatGPT search on, Google AI Mode, Perplexity, plus model if shown |
| locale and date | Country, language, logged-in or not, ISO date |
| run | Run number when repeated |
| appeared | Yes or no. Was the brand named in the answer or its cited results? |
| domain cited | Yes or no. Was the brand's own domain linked, not just a third-party profile? |
| sources cited | The exact domains or URLs the answer cited |
| framing | Recommended, neutral, hedged, negative, or recommended against |
| factual errors | Each wrong statement copied word for word (wrong role, old price, confused namesake, stale count), or "none observed" |

## Level 2, a full audit

### Step 1, choose 10 to 20 prompts that matter to revenue

Spread them across buyer awareness, written the way people type into a chat box:

- Problem aware. "How do I [problem the product solves]?"
- Solution aware. "What is [category]?" "Best [category] for [use case]."
- Product aware. "[Brand] vs [rival]." "Is [brand] good for [use case]?"
- Most aware. "[Brand] pricing." "Does [brand] integrate with [tool]?"

Keep prompts that would change revenue. A citation for a glossary question ("what is gross profit") rarely sells anything. Collapse wording variants of one intent ("I'm looking for the best X", "what is the best X", "find me the best X" usually return the same brands) into one core prompt, and spend the budget on repeat runs.

### Step 2, run with statistical care

- Run each prompt three to five times per engine, in a fresh session each time.
- Track the rate, never one yes or no. Write "cited in 3 of 5 runs (n=5)".
- Report the sample size with every number.
- Compare rates over time, not single runs. A fall from 4 of 5 to 3 of 5 is noise. A fall from 4 of 5 to 0 of 5 held across a month is signal.

| Prompt | Google AI Overview | Google AI Mode | ChatGPT | Perplexity | Copilot | Brand cited (rate) | Rivals cited |
|---|---|---|---|---|---|---|---|
| [prompt 1] | 2/3 | 1/3 | 0/5 | 3/5 | 1/3 | 7 of 19 | [names] |

### Step 3, study the citation pattern

Where rivals are cited and the brand is not, compare:

- Structure. Is their content easier to lift?
- Authority. Do they have more sources, statistics and real expert quotes?
- Freshness. Were their facts updated more recently?
- Markup. Do they carry structured data the brand lacks?
- Third-party presence. Are they cited through Wikipedia, Reddit, review sites, LinkedIn or YouTube?

Turn findings into work. If an assistant states something wrong or vague about the brand, the page that should own that fact does not say it plainly; fix that page first. If the brand is absent, the sources cited for that prompt are the target list for PR, review sites and directories (see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md)).

### Step 4, check the page layer

Run the citability checklist in [ai-search-content-patterns.md](ai-search-content-patterns.md) on each priority page, and the gates in [ai-search-fundamentals.md](ai-search-fundamentals.md) (indexed per engine, crawler access, server HTML).

### Readiness review without a score

When asked for "AI readiness", review five areas and list findings under each, with evidence. Do not weight them into a number unless the owner asks, and then call it a heuristic.

1. Citability. Direct answers, self-contained passages, sourced facts, definitions, unique data.
2. Structure. Heading order, question headings, short paragraphs, tables and lists, FAQ.
3. Media. Useful images, video, charts with text, tools, media markup.
4. Authority and brand. Bylines and credentials, honest dates, primary sources, organization credentials, Wikipedia and Wikidata presence, mentions on YouTube, Reddit and LinkedIn, consistent profiles.
5. Technical access. Server-rendered content, purpose-specific crawler rules, llms.txt presence noted with no weight (see [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md)), and machine-readable licensing terms if the owner uses them.

## Level 3, a tracked prompt portfolio

### Build from real demand

In order of preference:

1. Prompts buyers report themselves (a "What did you ask the AI?" follow-up on the how-did-you-hear field, sales call notes).
2. Prompt demand data from a tracking tool.
3. Customer research, support tickets, community threads and sales objections.
4. Search terms rewritten the way someone would ask an assistant.

Do not turn a keyword list into questions mechanically. "crm small business" and "What CRM should a five-person agency that lives in Gmail use?" retrieve different sources. Google's Insights report in Search Console and Bing's grounding queries also show how engines phrase the searches behind answers.

### Cover the intent families

| Family | Example shape |
|---|---|
| Category discovery | "What tools do teams use for [job]?" |
| Problem and solution research | "How do I stop [problem]?" |
| Comparisons and alternatives | "[Brand] vs [rival]", "alternatives to [rival]" |
| Recommendations and best-for | "Best [category] for [segment or constraint]" |
| Trust, risk and validation | "Is [brand] legit?", "Does [brand] have SOC 2?" |
| Price, availability, compatibility, limits | "[Brand] pricing", "Does [brand] work with [tool]?" |
| Implementation and troubleshooting | "How do I set up [brand] with [stack]?" |
| Local, shopping or regulated | Only when they apply to the business |

Weight families by business value.

### Three cohorts

| Cohort | Purpose | Rules |
|---|---|---|
| Stable core | Trend measurement | Changes rarely and only through versioning. This is the set you report on. |
| Exploratory | New demand, segments and rivals | Rotates freely. Promote prompts into the core when they prove valuable. |
| Diagnostic controls | Detect measurement drift | Prompts where the brand should always appear (its own name) and never appear (an unrelated category). If these move, the tool or the engine changed, not your work. |

Keep engines, markets, languages and personas as separate configurations. A US English ChatGPT run and a German Gemini run are different measurements (see [ai-search-multilingual-and-commerce.md](ai-search-multilingual-and-commerce.md)). Add paraphrase variants only where you need to measure wording sensitivity.

### How often to run

- **Broad portfolio (hundreds of prompts).** Once a day is usually enough. A vendor comparison of 753 prompts across seven platforms over two weeks (July 2026) found once-daily visibility estimates within about two percentage points of running each prompt ten times a day. Extra runs helped citation share more than visibility and could not remove day-to-day platform drift. What prompts you chose mattered more than how often you ran them.
- **Small set (10 to 20 prompts), short experiments or citation-share precision.** Three to five runs per prompt per engine, reported as a rate with its sample size. With few prompts, one run each is mostly noise.
- **Without tools.** Monthly at minimum. Top 20 prompts through ChatGPT, Perplexity and Google, logged in a spreadsheet and compared month over month.

### Version the portfolio

- Give it a version number. Log every addition, removal and weight change with a date and reason.
- Never compare two periods that used materially different portfolios. Recalculate on the prompts both share.
- Freeze the core during an experiment.

### Read by topic, then fix before you create

Score by buying topic, not prompt by prompt. "Best auth API", "SSO provider for SaaS" and "SAML authentication tools" are one topic. Count how often the brand and each rival appear across that topic's prompts and runs. A rival in 18 of 25 runs while the brand is in 4 is where to start, not one prompt where both showed up once.

For each losing topic:

1. Open the sources the engine cited when rivals won. Record page, domain, page type and which rival it mentions. After 20 to 30 prompts the same pages and domains repeat.
2. Check whether the brand already has a page that should win. If so, find out why it is not surfacing (wrong intent, outdated, answer buried, missing the proof or comparison the winning page has) before writing a new one. Two weak pages on one topic are worse than one fixed page.
3. Rule out the technical layer (indexing, crawler access, internal links) before rewriting.
4. Decide the fix. A new page, a better existing page, updated facts, or third-party sources the brand is absent from.
5. Rerun the identical portfolio once changes are crawled, and compare per topic.

### Multi-turn buying conversations

Buyers rarely stop at one prompt. In vendor-sampled ChatGPT data (August 2026, modeled estimates), commercial conversations were less likely to end after one turn than informational ones, and commercial intent rose from about 13.9% to 19.2% of sampled conversations in a year. Earlier vendor research (late 2025 data) found web citations concentrate in the opening turns. So the opening prompt decides which sources are pulled, and later turns decide who stays on the shortlist. The same vendor found commercial-intent share varied about tenfold between industries, so first decide whether AI buying conversations matter in the category at all.

Map the journey and write one opening prompt plus two or three realistic follow-ups per stage:

| Stage | Typical follow-up |
|---|---|
| Define the need | "What should I look for in a [category]?" |
| Build a shortlist | "Which of these work for [constraint]?" |
| Compare | "How does [A] compare to [B] on [criterion]?" |
| Validate | "What do users complain about with [A]?" |
| Resolve risk | "Can I move from [incumbent] without losing [data]?" |
| Choose | "Which would you pick for a team like mine?" |

Run the conversation in one session. Per turn, record whether the brand was mentioned, recommended, cited or dropped, and the framing. The turn where it falls off the shortlist is the content or evidence gap to fix.

## What to track

| Metric | What it measures | How to get it |
|---|---|---|
| AI Overview presence | Whether AI Overviews show for the target queries | Manual checks, rank trackers with AI Overview data, Search Console's Generative AI report for the site's own impressions |
| Mention rate | Share of runs naming the brand | Prompt tracking |
| Citation rate | Share of runs linking the brand's domain | Prompt tracking, AI Overview source lists, Bing's AI Performance report |
| Recommendation rate | Share of runs placing the brand on the shortlist | Prompt tracking plus framing (see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md)) |
| Share of voice | The brand's mentions or citations against rivals in the same prompts | Prompt tracking across a fixed rival set |
| Framing and sentiment | How the answer describes the brand | Manual review of answer text, tracker sentiment |
| Accuracy | Whether stated facts are right | The claim ledger in [ai-answer-accuracy.md](ai-answer-accuracy.md) |
| Cited pages | Which of the brand's pages are cited | Trackers, Bing AI Performance, Google Insights |
| Downstream effect | Visits, branded search and revenue after exposure | [ai-referral-attribution.md](ai-referral-attribution.md) |

Report the ladder (retrieved, cited, mentioned, recommended, plus framing), not one blended "AI visibility" number. Server logs that show AI search crawlers and user-triggered fetchers hitting a page are the only hint of the retrieved rung.

## Tools

The market moves fast. Check what each tool samples (engines, locations, logged-in state, runs per prompt) before comparing their numbers. Never mix two tools' figures in one trend.

| Need | Examples (verify current coverage) |
|---|---|
| Google's own first-party data | Search Console Generative AI performance and Insights reports |
| Bing and Copilot first-party data | Bing Webmaster Tools AI Performance report |
| Share of voice over time across several engines | Otterly, Peec AI, Profound |
| Mentions and sentiment | ZipTie, Otterly |
| Mapping existing SEO keywords to AI visibility | LLMrefs, Semrush, Ahrefs Brand Radar |
| Cited sources, answer text and prompt demand at scale | Ahrefs Brand Radar, Semrush AI toolkit, Profound |
| On-demand scraping of assistant answers through an API | Data APIs such as DataForSEO or SE Ranking |

Two ways tools sample, which suit different questions. Continuous daily polling suits trend questions (week-over-week drift, alerts on a change). On-demand sampling suits a one-off share-of-voice reading or a rival gap check. Use both when the budget allows.

A general method that works with any tracker's export:

- **Per-engine citation rate.** Group the brand's owned citations by engine for the period.
- **Trend.** The same metric by day.
- **Prompts that win and lose.** Sort the prompts by the brand's visibility, high to low, then low to high for the ones that fail to surface it.
- **Rivals.** Rank every brand in the category by share of voice for the same prompts, and mark the brand's own row.
- **A simple alert.** Compare the latest day's visibility and citation share with the mean of the seven days before it. Flag a large move, and label it as computed from the reports, not as a vendor alert. Before acting, check the diagnostic control prompts to rule out a tool or engine change.

Cite the tool and date on every number taken from it. For engines a tool does not cover, say so and fall back to manual runs.

## Report section

1. The point-in-time disclaimer, the engines, locales and dates covered, and the data source label (search proxy or live assistant).
2. The prompt table with rates and sample sizes, and the rival list.
3. Crawler access per bot, each with the capability it governs (training and search never on one line).
4. llms.txt present or missing, with no weight given.
5. Off-site entity consistency findings (see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md)).
6. Passage-level citability findings with the specific passages to rewrite.
7. Server rendering findings.
8. The top five changes by impact, each with effort and where it is done (the site or CMS, or off-site accounts).
9. Structured data recommendations, framed as context, not a lever.
10. The recheck date and the identical prompt set to rerun.

## Related

- [ai-referral-attribution.md](ai-referral-attribution.md) shares "AI traffic". Linking exposure to visits and revenue.
- [ai-answer-accuracy.md](ai-answer-accuracy.md) shares "factual errors". Auditing what answers say.
- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "share of voice". Citations versus recommendations.
- [ai-search-platforms.md](ai-search-platforms.md) shares "Bing AI Performance report". What each engine offers site owners.
- [google-ai-features-guidance.md](google-ai-features-guidance.md) shares "Search Console". Google's generative AI reports.
- [monitoring-and-drift.md](monitoring-and-drift.md) shares "monitoring". Scheduled checks and drift alerts.
- [audit-report-and-deliverables.md](audit-report-and-deliverables.md) shares "audit report". Where this section sits in a full report.
