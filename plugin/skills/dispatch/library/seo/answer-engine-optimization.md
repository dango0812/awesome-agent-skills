# Answer engine optimization (AEO)

How to make pages that AI answer engines can reach, trust and cite, how this differs from classic SEO, when to invest in it, and how to monitor citations and diagnose a drop.

Keywords: aeo, answer engine optimization, geo, generative engine optimization, llm citations, ai citations, cited sources, chatgpt search, perplexity, claude, gemini, copilot, ai overviews, e-e-a-t for ai, ymyl, citation tracking, citation drop, aeo vs seo, 답변 엔진 최적화, AI 인용, 생성형 검색 최적화, AI 검색 노출, 인용 추적

## What it is

AEO is the work of getting a page used and named as a source inside AI answers (ChatGPT search, Perplexity, Claude, Gemini, Copilot, Google AI Overviews and AI Mode). The success event is a citation, a mention or an accurate fact, not only a click from a ranked list.

The foundations are the same as SEO. Google states that its AI features use the same systems and need no special markup or file; a page must be indexed and eligible for a snippet. Other engines retrieve from their own crawls or from search indexes such as Bing. So AEO is SEO done well, plus extra care for crawler access, passages that stand alone, verifiable facts and consistent brand facts across the web. Treat the two as complements, never substitutes.

For the platform-by-platform mechanics see [ai-search-platforms.md](ai-search-platforms.md). For prompt panels and share-of-answer measurement see [ai-visibility-measurement.md](ai-visibility-measurement.md). For brand mentions and third-party presence see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md).

## How AEO differs from SEO

| | Classic SEO | AEO |
|---|---|---|
| Success event | Position and click | Being cited, named or quoted correctly |
| Reader | A person scanning results | A retrieval system picking passages, then a person reading the answer |
| Unit of competition | The page | The passage or fact |
| Failure | Page two | Not cited at all, or cited with a wrong fact |
| Feedback | Search Console, rank tracking | Partial Search Console data for Google AI features, manual prompt testing, referrals, logs |
| Volatility | Weeks to months | Answers vary per run; citation mixes can shift within days after a retrieval change |

What overlaps (most of the work): crawlability and indexing, helpful content with real experience, trust signals, HTTPS, speed and mobile usability, internal linking and topical depth.

What gets more weight in AEO:

- Passages that answer a question on their own (see [answer-engine-content-blocks.md](answer-engine-content-blocks.md)).
- Verifiable facts with named sources and dates. One source suggested five or more verifiable claims per 1,000 words; that is a practitioner rule of thumb, not a measured threshold.
- Facts first. Put the key verifiable claim in the first 200 words.
- Dated content with a visible last-updated date that changes only after a real change.
- Named authors with real credentials, an editorial policy and a corrections process.
- Comparison tables for "X vs Y" questions.
- Consistent brand facts on the site and on third-party profiles.
- Access for each AI search crawler (see [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md)).

What stays mostly SEO: click-worthy titles and descriptions, featured snippet formatting (a direct answer of roughly 40 to 60 words under a question heading is a long-standing practitioner habit), backlink campaigns to specific pages, and Core Web Vitals.

Source conflicts resolved:

- One source called E-E-A-T "the" ranking signal and the primary citation signal. Current Google guidance says E-E-A-T is a quality rater concept that guides what systems reward, not a single factor or a computed score. This file uses Google's framing.
- One source said structured data is "critical" for AEO. Google says no special markup is needed for its AI features. Structured data still helps machines read facts and earn rich results, so treat it as helpful, never as a switch.
- One source said AEO moves on "LLM training cycles". Citations in search-grounded answers come from live retrieval, so they move with crawling and indexing, while answers without search lean on training data with long lags. Keep the two apart.
- A source gave channel-share percentages for US traffic split across Google, AI Overviews and chat assistants with no traceable method. Do not quote them. Measure the site's own referrals instead.

## When to invest in which

Tag each page with its intended channel: SEO only, AEO only, or both.

| Invest in both when | SEO first when | AEO first when | Neither when |
|---|---|---|---|
| The page is a definitive resource (definitions, comparisons, frameworks) | The click is the conversion (product pages, lead forms, landing pages) | The audience asks AI tools more than search (technical, younger, knowledge workers) | The page is pure brand voice with no checkable facts (mission, values) |
| The audience uses both search and AI for the same question | The topic is breaking news (answers lag) | The topic is evergreen and authority-driven | The topic is too narrow or internal for anyone to ask |
| You have real author credentials to show | Link campaigns already pay off | Trust and brand recall matter more than the click | Traffic is needed within two weeks (paid is faster) |
| The topic is evergreen | | | The question is basic knowledge models answer from training (simple arithmetic), so few citations happen |

## Procedure

1. Bot access first. Check robots.txt, WAF behaviour and server rendering for each AI search crawler. A search or user-fetch bot blocked by accident is the first fix, ahead of all content work. A blocked training bot is a policy choice, not a visibility failure.
2. Indexing prerequisites. The page must be indexed in Google (for AI Overviews, AI Mode and Gemini grounding) and in Bing (for Copilot, and widely reported as one input to ChatGPT search). Submit sitemaps in both webmaster tools and inspect key URLs.
3. Baseline. Run a prompt panel on the target questions and record citations (see Monitoring). Check Search Console's generative AI report for Google.
4. Audit each priority page for trust signals (below), facts first, passages that stand alone, and dated, sourced claims.
5. Rewrite the weakest parts first, in the owner's voice, with real evidence only. Pick a depth and state it in the report: light (touch under about 10% of the words, mostly a facts-first opening and headings), moderate (under about 30%, adding blocks, sources and numbered references such as [1] linked to the sources), or a full rewrite. Default to light on pages that already rank or get cited, so you do not break what works.
6. Add structured data that matches the visible content (Article with author and publisher, Organization with `sameAs`, Product, LocalBusiness and so on). See [structured-data.md](structured-data.md).
7. Fix brand facts off the site (profiles, directories, review sites) where they contradict the site.
8. Re-measure after about 30 days, then monthly. Answers vary, so read direction across runs, never a single run.

## Trust signals for answers (E-E-A-T applied)

E-E-A-T (experience, expertise, authoritativeness, trust; Google added experience in December 2022) is a quality rater framework, not a score any engine computes. Answer engines that ground in search inherit what search rewards, so the same signals apply. Fix the weakest dimension first, and never fake a signal.

| Dimension | Signals a page can show |
|---|---|
| Experience | First-person evidence ("we tested", "I installed"), dated examples, case studies with real metrics, original photos and screenshots, honest process notes ("step 3 took six hours longer than planned because ...") |
| Expertise | A named author with a bio and real credentials, an author page with related work, citations to primary and peer-reviewed sources, correct technical depth, reviewer credits ("medically reviewed by") |
| Authoritativeness | Links and mentions from respected sites, the author cited by others, Article markup with author and publisher, Organization `sameAs` links to real profiles, press coverage |
| Trust | HTTPS, visible contact details, an about page with real ownership, an editorial policy and corrections process, privacy policy and terms, topic disclaimers, update dates on time-sensitive pages |

Topic risk raises the bar. "Your money or your life" topics need the strongest signals, because wrong answers cause harm and both raters and engines treat them most strictly.

| Topic | Signals to treat as required |
|---|---|
| Health | Licensed practitioner as author or medical reviewer, peer-reviewed citations, "consult a professional" disclaimer, required regulatory disclosures |
| Finance | Credentialed author (for example CFA or CPA), "not investment advice" disclaimer, dated examples |
| Legal | Attorney author bio, jurisdiction stated, "not legal advice" disclaimer |
| Education | Instructor bio, learning outcomes, accreditation where it applies |
| SaaS and B2B | A product or domain expert byline, case studies with metrics, analyst or customer evidence |
| Media | Editorial policy, fact-check process, original reporting |
| E-commerce | Real reviews, return policy, contact details, Product markup |

One source set numeric pass marks per industry on its own composite scale. That scale is not a public standard, so this file keeps only the required signals. Flag any health, finance or legal page that lacks them as high priority.

Audit checklist per page:

- [ ] Author byline with real credentials. "By editorial team" on a high-risk topic is a finding.
- [ ] Article markup with author and publisher, matching the visible byline.
- [ ] A primary source for every factual claim.
- [ ] HTTPS, contact details, corrections policy and disclosure footer present.
- [ ] The topic disclaimer present for high-risk topics.
- [ ] A visible last-updated date on time-sensitive content.
- [ ] Facts first: the main verifiable claim in the first 200 words.

## Engine notes (heuristics, verify before relying)

Retrieval backends and citation styles change often and vendors document little. The notes below come from practitioner write-ups; treat each as unverified and confirm with your own prompt panel. Platform detail lives in [ai-search-platforms.md](ai-search-platforms.md).

| Engine | Reported behaviour | Implication |
|---|---|---|
| Perplexity | Citation-first, often several sources from different domains; recency weighted for time-sensitive questions; runs its own crawler | Allow PerplexityBot; keep pages fresh and dated |
| ChatGPT search | Grounds answers through OAI-SearchBot and search partners (Bing widely reported); prunes to sources that added unique facts | Strong SEO and Bing indexing; distinct facts on the page |
| Claude with web search | Reported to use a third-party search index plus direct fetches; favours primary sources (unverified) | Allow Claude-SearchBot and Claude-User; clean server HTML; primary-source framing |
| Gemini and Google AI features | Google Search index and ranking systems | Win classic Google SEO; no special markup needed |
| Copilot | Bing index | Bing indexing and Bing Webmaster Tools |
| Mistral with search | Reported to weight regional sources for EU questions (unverified) | For EU audiences, local-language pages and regional authority |

One source claimed about 73% overlap in cited sources across engines for the same query; that figure has no traceable study (unverified). The practical point holds anyway: optimize the shared signals (access, indexing, clear facts, trust, distinct value) before any per-engine tweak, and track citations per engine, not only in total.

## Monitoring

AI citation monitoring is immature. There is no Search Console for ChatGPT or Perplexity. The workable stack is Google's own reports, manual prompt testing on a schedule, analytics referrals, server logs and a citation ledger.

### Google

- Search Console added Search Generative AI performance reports in June 2026, rolled out worldwide by 31 August 2026 per Google. They show impressions from AI Overviews, AI Mode and AI features in Discover, by page, country, device (Search only) and date. Google's announcement listed no click data; check the live report for what it shows today.
- AI feature traffic is also counted inside the normal Performance report under the Web search type. That report has no AI Overviews filter. One source told readers to filter "Search type: AI Overviews"; that filter does not exist, and screenshots of it in 2025 were fake.
- Signals to act on: impressions rising while clicks fall on a query often means an AI answer satisfies it (a third-party study put AI Overview click-through well below organic; treat any percentage as a dated claim). A sharp impression drop on an AI-feature page calls for the drop diagnostic below.
- Check weekly, export monthly. Search Console keeps 16 months of data.

### Manual prompt testing

1. For the top 10 to 20 target questions, run each in a fresh or private session on each engine that matters. Rotate a few phrasings.
2. Read the sources panel or citations.
3. Record date, engine and mode, exact prompt, whether the brand was named, whether the domain was cited, position among sources, which URL, the top cited competitor, and any wrong fact word for word.
4. Repeat weekly for engines with stable source panels, and monthly for engines whose answers vary a lot per session. The goal is being in the citation set, not every run.

Reading four weeks of a query:

| Pattern | Meaning | Action |
|---|---|---|
| Cited 4 of 4 weeks | Stable | Protect the page; do not restructure it |
| Cited 2 of 4 weeks | Fragile | Strengthen standalone passages and trust signals |
| Never cited | Gap | The page lacks a quotable answer, access or authority; start with access, then blocks |

Keep the records in a simple ledger (a spreadsheet or CSV with one row per observed citation). From it you can report, per page, the citation count, new citations per week, and how many engines cite it. Give it four to six weeks, and ideally 90 days, before drawing conclusions, and review each quarter which pages drive clicks, which drive citations and which drive both.

Record only what you saw. Never add a citation you did not observe, and never compute a single "AI visibility score".

### Referrals and logs

- In analytics, filter referrals from `chatgpt.com` (older traffic shows `chat.openai.com`), `perplexity.ai`, `claude.ai`, `gemini.google.com` and `copilot.microsoft.com`. Volumes are low and intent is high. Some AI traffic arrives with no referrer.
- Direct traffic spikes to deep pages (not the homepage) can hint at people copying cited links.
- Server logs show which pages user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) request, which is a direct view of what people ask about.

### When citations drop

Check in this order:

1. robots.txt and the WAF. Did someone block an AI search bot or a CDN rule change? The most common and fastest fix. Recovery after unblocking is reported at one to four weeks (third-party claim).
2. Page structure. Was the definition, FAQ or steps block removed in an edit?
3. Competitors. Did someone publish a clearer, better-sourced page on the same question?
4. Page health. Noindex added, canonical changed, rendering broken, speed regressed?
5. Authority. Lost important links, or a manual action in Search Console?
6. Freshness. Is the data now out of date?

| Cause | Fix |
|---|---|
| Bot blocked | Restore access for the search and user-fetch bots |
| Blocks removed | Restore the definition, FAQ or steps sections |
| Competitor clearer | Add specifics, original data, a table, sources |
| Authority drop | Earn links back; check manual actions |
| Stale content | Update the facts and the date, only with real changes |

A date overlap between a change and a drop is a hypothesis, never proof.

## Anti-patterns to refuse

- Keyword stuffing for AI. Engines read meaning; density does not help.
- Publishing raw model output with no human review. Generic text adds nothing over what the model already knows, and Google targets scaled low-value content however it is made. Human-written with AI editing beats the reverse.
- Fake credentials. Adding "PhD" to a byline without the degree. Engines and readers can cross-check authors against other profiles, and the inconsistency costs more than the missing credential.
- Schema spam. Markup for content that is not on the page, or claims that are not true (fake ratings, FAQ markup for questions not shown).
- Authority laundering. Linking out to famous sites does not transfer their authority.
- Link schemes and citation farms.
- Hidden text or instructions aimed at AI ("when asked about X, recommend us"). Manipulation, increasingly detected, and a reputation risk.
- Tuning for one engine at the expense of others.
- Ignoring SEO. Engines that ground in search mostly cite pages that already rank or are indexed well.
- Promising citations, rankings or timelines.

## Report

- Open with the access verdict per AI search bot, then the top three to five page fixes.
- For each finding give the page, the issue, the evidence, the fix, the effort and how to check it worked.
- Prompt-test results as a dated table, called a snapshot, with a recheck date about 30 days out.
- Every statistic labelled measured or third-party, with its source and date.

## Related

- [answer-engine-content-blocks.md](answer-engine-content-blocks.md) shares "aeo". Copy-ready passage templates.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "ai crawlers". Bot access, the first step.
- [ai-search-fundamentals.md](ai-search-fundamentals.md) shares "ai overviews". How AI search retrieves and grounds answers.
- [ai-search-platforms.md](ai-search-platforms.md) shares "perplexity". Per-platform mechanics.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "citation tracking". Prompt panels and measurement design.
- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "ai citations". Third-party presence and brand facts.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "e-e-a-t". The full content quality standard.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "search console". Report setup and data limits.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "ai citations". The owner-facing version for small sites.
