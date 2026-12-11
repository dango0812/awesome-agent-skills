# AI search platforms

How each AI answer engine finds and picks its sources, what to check per engine, and where to start.

Keywords: ChatGPT search, OAI-SearchBot, Perplexity, PerplexityBot, Microsoft Copilot, Bing Webmaster Tools, Claude, Brave Search, Claude-SearchBot, Gemini, Google AI Overviews, AI Mode, Meta AI, Muse, IndexNow, AI platform differences, citation sources per engine, 챗GPT 검색, 퍼플렉시티, 코파일럿, 제미나이, 클로드, 빙 웹마스터 도구, 플랫폼별 AI 최적화

## When to open this file

Open it when a question names an engine ("why does Perplexity cite our rival", "are we in ChatGPT search") or when choosing where to spend effort first. The common mechanics are in [ai-search-fundamentals.md](ai-search-fundamentals.md). Google's own rules are in [google-ai-features-guidance.md](google-ai-features-guidance.md). Every number here is a dated third-party snapshot of a moving system. Re-check before quoting it to a client.

## Three requirements every engine shares

1. **In its index.** Each engine uses a different search backend (Google, Bing, Brave, or its own). Not indexed means not citable.
2. **Crawlable for discovery.** The engine's search crawler is allowed through robots.txt and through WAF and CDN rules. Training controls are separate. See [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md).
3. **Extractable.** Answers are built from passages. Clear structure and self-contained paragraphs win. See [ai-search-content-patterns.md](ai-search-content-patterns.md).

## Overview

| Engine | Where its results come from | How it tends to pick | Check you are in it |
|---|---|---|---|
| Google AI Overviews | Google's index | Follows classic rankings closely | Search Console, URL Inspection |
| Google AI Mode | Google's index, wider pool via fan-out | Looser tie to position; freshness and entity authority matter more (third-party reading) | Search Console |
| Gemini app | Google's index plus the Knowledge Graph | Leans heavily on company-owned sites in vendor data | Search Console |
| ChatGPT search | OpenAI's own crawler (OAI-SearchBot) plus partner indexes, publicly reported to include Bing | Draws wider than the top results; link authority, freshness and answer fit correlate with citation | Bing Webmaster Tools, and OAI-SearchBot allowed |
| Perplexity | Its own index (PerplexityBot) combined with others | Always cites with links; favors fresh, authoritative, well-structured pages | PerplexityBot allowed; test prompts |
| Microsoft Copilot | Bing's index | Bing ranking plus authoritative sources | Bing Webmaster Tools |
| Claude | Reported to use Brave Search, plus Anthropic's own search crawler (Claude-SearchBot) | Very selective; rewards factual density and precision (practitioner reading) | Search at search.brave.com |
| Meta AI and Muse | Not documented | Unknown; shopping draws on commerce catalogs | Test prompts in the Meta AI app |

Third-party data says the engines rarely agree. One analysis reported that only about 11% of domains were cited by both ChatGPT and Google AI Overviews for the same query (source date not given). Plan per engine, and never let a blended average hide opposite behavior.

## Google AI Overviews

- Pulls from Google's own index, so classic SEO signals (links, page quality, topical relevance) already apply. The quality systems that E-E-A-T describes carry the same weight as in classic search.
- Third-party studies report that pages with named, sourced citations, quotations and statistics are used more (see the academic study in [ai-search-fundamentals.md](ai-search-fundamentals.md)). Individual examples in that paper show much larger jumps, but they are not typical and do not add up.
- AI Overviews do not simply recycle the top ten. Overlap figures range from about 15% to about 92% depending on the study, date and query set. Pages beyond page one can be cited with a clear, extractable answer. Better rankings still mean better visibility, so the low-overlap figure is never a reason to skip SEO.
- A third-party tracker found AI Overviews on about 48% of its tracked queries in February 2026, most often on B2B technology and health queries and least on shopping queries.
- What to do. Build topic clusters with strong internal links. Cite named sources inside the content. Give authors real bios and credentials. Get the brand into the Knowledge Graph where possible (an accurate Wikipedia and Wikidata presence helps). Target "how to" and "what is" questions, which trigger AI Overviews most often. Add Article, Product and Organization markup as context, not as a lever (Google says no special markup is needed, and FAQ rich results are limited to government and health sites).

## Google AI Mode

- A separate citation surface from AI Overviews. See [google-ai-features-guidance.md](google-ai-features-guidance.md) for the overlap figures, the joined follow-up flow and the travel features.
- Because fan-out is wider, cover sub-questions and adjacent facts, keep facts fresh, and build entity authority (consistent profiles, Knowledge Graph presence).
- Score AI Overviews and AI Mode separately in every check.

## Gemini

- Uses Google's index and the Knowledge Graph.
- Vendor data shows Gemini citing company-owned sites more than any other engine (about 69% of citations in one July 2026 dataset). Product, docs, pricing and research pages on your own domain matter most here.
- Gemini almost never cites LinkedIn (near zero in three separate 2026 datasets). Visibility built on LinkedIn will not carry to Gemini.

## ChatGPT search

- OpenAI's search crawler is OAI-SearchBot. Allow it to be citable in ChatGPT search. GPTBot is the training crawler and says nothing about search citability. Use OAI-SearchBot, not ChatGPT-User, to manage search inclusion. OpenAI says robots.txt rules may not apply to ChatGPT-User, since those fetches are user-requested.
- Public reporting ties ChatGPT search to a Bing-based index, so submit the site to Bing Webmaster Tools.
- **Link authority correlates strongly.** A study of 129,000 domains (SEO tool vendor, November 2025) found referring domains were the strongest single predictor of ChatGPT citations. Sites with up to 2,500 referring domains averaged about 1.6 to 1.8 citations; sites with more than 350,000 averaged about 8.4; citations nearly doubled past about 32,000 referring domains. Big brands have both links and everything else, so this is correlation.
- **Freshness.** Several vendor studies report that recently updated pages earn several times more ChatGPT citations. The multipliers differ and none is well documented. Treat freshness as a strong lean, not a forecast. Refresh competitive pages when facts change; review them about monthly.
- **Answer fit.** A vendor model trained on more than 400,000 URLs across 10,000 queries (undated) found that how closely a page's substance and structure match ChatGPT's own answer was the strongest page-level predictor, well ahead of domain authority. Write the direct answer the question deserves.
- **Sources beyond your site.** In vendor data from August 2024 to June 2025 (680 million citations), Wikipedia took about 7.8% of ChatGPT citations, Reddit about 1.8% and Forbes about 1.1%. Another vendor cut from June 2025 reported Wikipedia at 47.9% and Reddit at 11.3% of ChatGPT's top ten cited domains. The two figures measure different things (share of all citations versus share among the top ten domains); quote the measure with the number. In August 2026 a ChatGPT retrieval change nearly removed Reddit and cut LinkedIn citations by about a third (vendor reports). Company sites took about 47% of ChatGPT citations in a July 2026 dataset.
- **The August 2026 format shift.** After the ChatGPT 5.6 release, listicle and comparison-page citations fell sharply while `site:` and "official" searches rose. See [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md).
- You can see ChatGPT's literal background searches for a prompt. The method is in [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md).
- What to do. Earn links and mentions. Keep competitive pages current. Structure pages the way a good answer reads (direct, conversational, well organized). Include verifiable statistics with named sources. Use a clean H1, H2, H3 order with descriptive headings.

## Perplexity

- Always cites with clickable links, so it is the easiest engine to inspect.
- It combines its own index with others and reranks in several passes: relevance retrieval, classic ranking factors, then a machine-learned quality check that can discard a whole result set (third-party analyses, 2025, not confirmed by Perplexity). The same analyses report boosts for a curated list of authoritative domains (for example Amazon, GitHub and major academic sites) and a time-decay factor that gives fresh content a real chance (unverified).
- Reported preferences (third-party, unverified). Pages with FAQPage markup cited more often. Public PDFs (whitepapers, research reports) used readily, so if an authoritative PDF sits behind a form, consider a public version. Publishing pace matters more than keyword targeting. Atomic, self-contained paragraphs.
- PerplexityBot is its search crawler; Perplexity says it is not used to crawl for foundation-model training. Perplexity-User handles user-requested fetches and Perplexity says it generally ignores robots.txt.
- In vendor data from June 2025, Reddit took 46.7% of Perplexity's top ten cited domains. Perplexity also had the largest raw count of LinkedIn citations in two 2026 samples, mostly company pages.
- What to do. Allow PerplexityBot. Add Article markup with published and modified dates. Host research and guides publicly. Write self-contained paragraphs. Build deep authority in one niche. Add FAQ content where real questions exist.

## Microsoft Copilot

- Relies on Bing's index. If Bing has not indexed a page, Copilot cannot cite it. Many sites only ever submitted to Google.
- Submit the site to Bing Webmaster Tools and make sure Bingbot has full access. Use IndexNow (supported by Bing and others, not by Google) to get new and changed URLs picked up faster.
- **AI Performance report in Bing Webmaster Tools** (public preview since February 2026). It shows how often the site's pages are cited in Copilot, AI answers in Bing and some partner products, with total citations, cited pages, page-level citation activity and trends. It lists grounding queries, which are the searches Bing's AI ran to retrieve content, not what the user typed, so they show what the engine is really looking for. Later 2026 updates added a many-to-many mapping between grounding queries and pages, and views for intents, topics, citation share and compare (per Microsoft and trade press). It gives no clicks and no traffic. Data takes about a day to appear, and sites can be imported from Search Console.
- Copilot cites LinkedIn heavily and increasingly. Its LinkedIn citations more than doubled from May to October 2026 and ran about 6.5 times its Reddit citations (SEO tool vendor data, October 2026). GitHub suits technical brands.
- A source claims Copilot weights page speed with a clear threshold under two seconds (unverified). Fast pages help everywhere; judge speed with Core Web Vitals field data, not a load-time number. See [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md).
- What to do. Bing Webmaster Tools and IndexNow. Read the AI Performance report. Write explicit, extractable definitions. Build LinkedIn (articles, posts, a complete company page) and GitHub where relevant (see [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md)).

## Claude

- Press reports (March 2025) said Brave Search was added to Anthropic's subprocessor list for web search, and independent tests matched Claude's citations to Brave results. Anthropic does not document Brave as the only source, and it runs its own search crawler. Treat Brave visibility as a strong signal to check, not the whole picture.
- Anthropic documents three bots, all of which honor robots.txt. Claude-SearchBot crawls to improve search results; blocking it can reduce visibility in them. Claude-User fetches pages when a user's question needs it; blocking it can reduce visibility for user-directed search. ClaudeBot collects content that may be used for training. Anthropic also supports the non-standard Crawl-delay directive. Decide each separately.
- Check Brave. Search the brand and key terms at search.brave.com. If pages are missing, request a crawl at search.brave.com/submit-url. That only alerts Brave's crawler; there is no webmaster console or sitemap submission, so watch for referrals from search.brave.com in analytics to see whether it worked.
- Practitioner reading. Claude cites few sources and prefers the most factually precise, well-sourced page. Data-rich content with specific numbers, named sources and dates does better than general content. In a live test (September 2026), Claude noted that "best [category]" results were dominated by vendors ranking themselves first and leaned on juried awards and practitioner reputation instead. Self-ranked lists are weak here.
- What to do. Confirm Brave coverage. Maximize factual density. Use clear headings. Cite authoritative sources. Aim to be the most accurate page on the topic.

## Meta AI and Muse

- Meta AI answers inside Facebook, Instagram, WhatsApp, Messenger and Meta's glasses. Muse, Meta's personal agent, launched in September 2026 and acts for the user. Press reports say it can search the full Shopify product catalog and check out through several payment and retail connectors, and that Meta expects a fee on transactions (press, September 2026, unverified). Early hands-on tests found it unreliable at shopping tasks (press, September 2026).
- Meta has not documented which index Meta AI uses or how it picks sources. Treat claims about "ranking in Muse" as unverified.
- Meta's crawler page lists meta-webindexer (crawls so Meta AI search can cite and link the content; robots.txt controls it), meta-externalagent (training or product indexing; robots.txt controls it), meta-externalfetcher (user-requested fetches, may bypass robots.txt) and facebookexternalhit (link previews when a URL is shared; may bypass robots.txt for security checks). Allow meta-webindexer for citations, decide on meta-externalagent separately, and leave facebookexternalhit allowed or shared links lose their title and image.
- What to do. For physical products, keep the Shopify or other commerce catalog complete and current (titles, attributes, variants, price, availability; see [ai-search-multilingual-and-commerce.md](ai-search-multilingual-and-commerce.md)). Apply the agent-readability basics in [agent-readiness.md](agent-readiness.md). Test real prompts in the Meta AI app and log them with dates; Meta offers no citation report.

## Brand signals that track AI visibility across engines

An SEO tool vendor's study of 75,000 brands (published December 2025) found that brand mentions across the web correlated about three times more strongly with AI visibility than backlinks did. Reported correlations, all third-party and correlational:

| Signal | Reported correlation with AI visibility |
|---|---|
| YouTube mentions | about 0.737, the strongest |
| Reddit mentions | high |
| Wikipedia presence | high |
| LinkedIn presence | moderate |
| Domain Rating (a backlink metric) | about 0.266, weak |

This does not show that adding mentions causes citations. It does show why off-site presence and consistency belong in the plan. See [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md).

## Where to start

Default order when the owner has not named engines. Say in the report which order you used and why.

1. **Google AI Overviews and AI Mode.** Largest reach, and most sites already have Google SEO foundations. Add cited sources inside content, strengthen authorship and first-hand evidence, and use normal structured data.
2. **ChatGPT.** The most used standalone assistant for business and technical audiences. Focus on freshness, authority and earned mentions, and on answering the question directly.
3. **Perplexity.** Valuable when the audience is researchers, early adopters or technical people. Self-contained paragraphs, public research, FAQ content.
4. **Copilot, Claude and Meta AI.** Raise them when the audience skews to enterprise and Microsoft (Copilot), developers and analysts (Claude), or consumer shopping on Meta's apps (Meta AI and Muse).

Actions that help on every engine:

1. Set a purpose-specific crawler policy. Allow search crawlers, decide training and user-triggered fetchers separately.
2. Submit to Bing Webmaster Tools as well as Search Console, and check Brave.
3. Put key content in server-rendered HTML.
4. Include statistics with named sources and dates.
5. Keep facts current and dates honest.
6. Use a clean heading structure and direct answers.
7. Add author bios with credentials, and Organization and Person markup.
8. Keep pages fast on real-user data.

## Related

- [ai-search-fundamentals.md](ai-search-fundamentals.md) shares "AI citations". The common mechanics behind every engine.
- [google-ai-features-guidance.md](google-ai-features-guidance.md) shares "AI Mode". Google's controls and reports in detail.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "OAI-SearchBot". Robots rules per crawler.
- [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md) shares "ChatGPT 5.6". Which formats each engine cites now.
- [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md) shares "LinkedIn". Third-party surfaces per engine.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "Bing AI Performance report". Tracking per engine.
- [sitemaps.md](sitemaps.md) shares "IndexNow". Getting new URLs into Bing faster.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "Bing Webmaster Tools". Setting up the webmaster consoles.
