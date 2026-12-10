# Growth stages and working prompts

An evidence-first loop for deciding which part of search growth is blocking the next business result (finding demand, building off-site proof, improving owned pages, or turning visits into revenue), with the working prompts for each stage and the measured numbers worth quoting.

Keywords: seo workflow, growth loop, evidence-led seo, find demand, off-site evidence, optimize pages, bottom of funnel, bofu, conversion audit, lead quality, scorecard, prompt library, seo prompts, measurement plan, verification checklist, 성장 단계, SEO 프롬프트, 전환 감사, 하단 퍼널, 리드 품질, 측정 계획, 근거 기반 SEO

## The loop in one paragraph

Search is no longer one results page and one click path. A useful plan has to hold up across classic results, AI answers, local packs, business profiles, community threads and the sales conversation. Do not chase every surface equally. Decide which surface can change the next business result, gather the evidence for it, and build there. The four stages:

| Stage | Question it answers | Go here when |
|---|---|---|
| Find demand | What do buyers search and ask, in their words? | Demand language is unclear or the keyword set is guessed |
| Build off-site proof | Do other sites, profiles and people corroborate the brand? | The brand is not mentioned or linked elsewhere, or facts differ across the web |
| Improve owned pages | Can a reader, a search engine and an AI system extract and trust the page? | Pages are hard to parse, thin on proof, or mismatched with intent |
| Turn visits into results | Do visits become qualified leads or sales? | Traffic exists but business impact is weak |

## Working order

1. Name the business result before choosing tactics. A page meant to produce a qualified call is not judged by impressions alone, and a business profile meant to reconcile facts is not judged by how often it posts.
2. Name the surface the work targets: organic result, AI answer, local pack, community discussion, paid landing page, or a page used in sales.
3. Inventory the evidence you already have: customer language, query data, profile details, reviews, analytics, call notes, sales objections, and public sources that can support a claim. Separate what you observed from what you assume.
4. Pick the stage that blocks progress with the table above.
5. Rebuild or rewrite only after the evidence is organised. Strong pages come from a clear table of sources, not a blank-page brainstorm. Write from buyer language first, then add entity clarity, internal links, proof and the next step.
6. Review the result against three readers: the buyer, the search engine, and an AI system that may later summarise or compare the business. For that last reader, use clear headings, direct answers, short tables, labelled sources, and nothing that depends on private context.

Default when nobody says which stage: if there is no keyword or query data, start at finding demand; if pages get impressions but few clicks or citations, improve owned pages; if pages get visits but few leads, go to turning visits into results.

## Measurement

Keep a balanced scorecard. Visibility measures (rankings, impressions, local pack presence, links and mentions, AI answer mentions) sit next to business measures (qualified leads, calls, form completions, sales opportunities, assisted conversions, recurring objections). Add the measurement event before judging a page. Set-up is in [search-console-and-analytics.md](search-console-and-analytics.md) and [ai-referral-attribution.md](ai-referral-attribution.md).

## Failure modes

- Publishing a statistic because it sounds familiar, not because the source was opened and dated.
- Treating AI visibility as a formatting trick while ignoring brand evidence, entity consistency and off-site corroboration.
- Writing pages around company preferences instead of buyer questions and decision risk.
- Chasing traffic without defining the next qualified action.
- Reusing old or private examples when a fresh, generic one would be cleaner.

## The general working prompt

Most stage tasks use one shape. Fill the brackets and give the stage.

Inputs to supply: business or site name; the target page, profile, query set or campaign; audience and geography; evidence on hand (analytics, results pages, calls, reviews, profile facts, source notes); constraints, exclusions and required sources.

```text
Act as a senior SEO strategist working stage by stage.
Task: produce a [stage] working document for [business or asset].
Use only the supplied inputs and label every assumption. Do not invent statistics.
Do not reuse private examples. Build the answer around:
1. Searcher or buyer intent.
2. Evidence available now.
3. Gaps that block trust, extraction or conversion.
4. Recommended changes in priority order.
5. Measurement events and review cadence.
6. Claims that need a source before publication.
Return a short working document the team can act on.
```

Expected output: a summary, a priority table, the recommended copy, structure or audit findings, evidence still needed, a measurement plan and a verification checklist. Example: a local service page with weak proof and inconsistent profile details gives a ranked rewrite brief, facts to reconcile, internal links to add, and the conversion event to measure.

Long-context models handle the whole prompt at once. With a smaller model, give narrower inputs and ask for one output section at a time.

## Tasks by stage

The same prompt shape serves each task; the task name tells the model what to produce. Where a fuller method exists in this folder, use it.

| Stage | Tasks | Fuller method |
|---|---|---|
| Find demand | Keyword research; keyword variations for topical relevance; content planning for topical relevance; content prioritisation; audience profile | [keyword-research-and-clustering.md](keyword-research-and-clustering.md), [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md) |
| Build off-site proof | Backlink gap against competitors | [link-building-and-digital-pr.md](link-building-and-digital-pr.md), [backlink-audit.md](backlink-audit.md) |
| Improve owned pages | General page review; blog outline; blog draft; supporting-page rewrite; follow-up checks after an AI-text review; click-through audit; rewording question boxes into headings; core content audit of the top pages; content and authority audit; mining community threads for questions; structured data draft; technical audit; AI visibility check and its follow-up; a two-step discovery prompt that asks an assistant what it knows about the brand, then qualifies the answer | [on-page.md](on-page.md), [content-quality-and-eeat.md](content-quality-and-eeat.md), [ai-writing-and-readability.md](ai-writing-and-readability.md), [rankings-push.md](rankings-push.md), [structured-data.md](structured-data.md), [audit-procedure.md](audit-procedure.md), [ai-visibility-measurement.md](ai-visibility-measurement.md) |
| Turn visits into results | Bottom-of-funnel page brief; conversion audit; two-surface content scorecard | Below |
| Local | Homepage rewrite; deep research on the local market; profile categories; three profile description drafts; profile services; title tag; meta description; rewriting an existing homepage; rewriting an existing service page | [local-seo.md](local-seo.md), [google-business-profile-and-maps.md](google-business-profile-and-maps.md), [on-page.md](on-page.md) |

Choosing among the many page-improvement tasks: pick two or three, never all, and say why. Select by industry first (software leans to on-page and technical; local to citations and the business profile; publishers to trust and freshness), then by findings already made (crawl issues point to the technical audit, trust gaps to the content audit), then by page type (product pages to conversion, blog posts to freshness and authority). Apply at most five prompts in one pass. If the URL cannot be fetched, report it and list the prompts you would have applied.

Report each pass as: the stage; the prompts applied, each with a one-line reason; findings per prompt; and the evidence that would confirm or strengthen each finding.

## Turning visits into results: three prompts

### Bottom-of-funnel page brief

For a service, product, location, comparison, pricing, demo or lead-capture page. Inputs: the offer, audience and segment, buying stage, known objections, customer language from calls, chats, reviews or surveys, the conversion goal, required proof, and any existing page text.

```text
Create a bottom-funnel page brief for [offer] aimed at [audience].
Use only the inputs provided. Build the brief around what this audience needs to decide.
Analyse:
1. The immediate problem the visitor is trying to solve.
2. The decision factors they need before converting.
3. Objections, hesitation points and missing clarity.
4. Customer phrases that should appear naturally.
5. Proof needed for trust.
6. The call-to-action angle and the sections that reduce friction.
Return: page goal, search and conversion intent, primary audience, buyer questions,
objections, recommended H1, section outline, proof points, call-to-action plan,
question topics, and tracking notes for form, call, chat and qualified-lead
measurement. Flag missing inputs.
```

Example: a commercial repair page for facility managers who worry about response time, weekend cover and pricing clarity gives a brief built on urgency, coverage, decision criteria, proof, questions, and call and form tracking. Page shapes are in [content-briefs.md](content-briefs.md) and the `marketing-copy` card ([landing pages](../marketing-copy/copy-landing-pages.md)).

### Conversion audit

For a page, campaign or funnel with traffic but weak leads, low conversion, unclear attribution or poor follow-up. Inputs: page or funnel copy, traffic sources, the conversion goal, analytics, samples of calls, chats or forms, known objections, the ad promise, and sales feedback if any.

```text
Audit this conversion path for lead quality, friction and measurement gaps.
Use the supplied page, campaign and first-party conversation data. Identify:
1. Where visitor expectations may not match the page or offer.
2. Common objections and hesitation points.
3. Missing decision information.
4. Language mismatches between customers and the page.
5. Call-to-action friction.
6. Tracking gaps across form, phone, chat and offline outcomes.
7. Whether reporting reaches qualified leads or sales, not only traffic.
Return a summary, top blockers, lead-quality risks, messaging fixes, page fixes,
tracking fixes, first-party data to collect next, and a ranked test backlog.
Do not recommend more spend until offer clarity and measurement gaps are assessed.
```

Example: a paid landing page with many calls but few booked appointments gives an audit of pricing clarity, qualification, phone attribution, repeated objections, call-to-action mismatch and test order. Testing method lives in the `experiment-loop` card.

### Two-surface content scorecard

Judges whether a page can perform in classic search and in AI-assisted answers while still converting. Inputs: page copy, target queries, the conversion goal, audience segment, first-party insights, performance data if any, and optional competing pages.

```text
Score this content for two discovery surfaces: classic search and AI-assisted answers.
Evaluate:
1. Original usefulness and specificity.
2. Fit with audience needs and decision stage.
3. Evidence, examples, data or first-hand insight.
4. Clear answers to buyer questions.
5. Conversion support: call to action, proof, objection handling, next step.
6. Need for a refresh.
7. Measurement readiness: traffic, engagement, qualified leads, sales, return.
Return a classic search score, an AI-answer score, a conversion-readiness score,
evidence strengths, gaps, risks, recommended updates and the three highest-impact
next actions. Use business-impact language, not traffic-only language.
```

Example: a service page with traffic but few form submissions shows whether it lacks buyer proof, direct answers, customer language, a clear next step or a measurable conversion path.

## Numbers worth quoting, with their sources

Quote a number only with its source and date. These were cited by the sources behind this card; recheck before publishing.

| Claim | Source | Status |
|---|---|---|
| Google users clicked a result link on 8 percent of visits when an AI summary appeared, against 15 percent without | Pew Research Center, July 2025 | Published study |
| Position-one click-through about 58 percent lower when an AI Overview is present (December 2025 data) | Ahrefs study | Unverified |
| About a quarter of the most-cited ChatGPT URLs had no Google organic visibility | seoClarity sample | Unverified |
| 42 percent of local-query searchers click inside the map pack | Backlinko user behaviour study | Unverified, older data |
| Bing about 5 percent of worldwide search and about 10 percent in the United States (March 2026) | StatCounter | Unverified |
| Shoppers are more likely to visit (70 percent) and to consider buying (50 percent) from businesses with a complete profile | Google Business Profile help page | Google's own claim |
| Google advertising was about 73 percent of Alphabet's 2025 revenue | Alphabet annual report | Unverified |
| 77.9 percent of surveyed SEO professionals worry about AI reducing clicks | Industry state-of-SEO survey 2026 | Unverified |

Exclude any statistic you cannot trace or that conflicts with a better source.

## Related

- [strategy-and-planning.md](strategy-and-planning.md) shares "prioritization". The longer plan these stages feed.
- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "find demand". The demand stage in full.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "off-site evidence". Earning corroboration elsewhere.
- [search-intent-and-sxo.md](search-intent-and-sxo.md) shares "bofu". Personas and page fit for buyers.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "scorecard". Measuring AI answer visibility.
- [landing pages](../marketing-copy/copy-landing-pages.md) shares "conversion". Writing the page that converts.
