# Google AI features guidance

What Google itself says about AI Overviews and AI Mode, how a site becomes eligible or opts out, and how to read Google's own reports for them.

Keywords: AI Overviews, AI Mode, Google AI features, generative AI search, Search generative AI control, Search Console generative AI report, Google-Extended, nosnippet, data-nosnippet, max-snippet, query fan-out, grounding, favorites, preferred sources, aggregator feature, UCP, 구글 AI 개요, AI 모드, 서치 콘솔 생성형 AI, 구글 AI 최적화 가이드, AI 기능 제외

## When to open this file

Open it whenever the question is about Google's AI surfaces: why a page is or is not in an AI Overview, whether to opt out, what Search Console shows, or whether a community tactic is something Google endorses. Facts here were checked against Google's live documentation in December 2026. Items marked (unverified) come from a source and could not be confirmed on a Google page.

## Google's position in plain terms

Google publishes a guide named "Optimizing your website for generative AI features on Google Search" in Search Central, with an earlier page "AI features and your website". A source dates the guide's announcement to May 2026 (unverified). The guide says:

- AI Overviews and AI Mode are built on Google's core ranking and quality systems. Optimizing for them is optimizing for search, so it is still SEO. Google treats AEO and GEO as other names for the same work and points readers to its guidance on judging third-party SEO advice.
- Two AI techniques sit on top of ranking. Retrieval augmented generation, which Google also calls grounding, pulls current pages from the index and writes an answer with links to them. Query fan-out issues several related searches at once and gathers more results before answering.
- There is no separate AI index. A page reaches these features through ordinary crawling and indexing.

### Eligibility

A page can appear as a link in AI Overviews or AI Mode only when all of these hold:

1. It is indexed and eligible to be shown in Google Search with a snippet.
2. It meets Google Search's technical requirements.
3. The site is included in Search generative AI features in Search Console (include is the default; see below).

Meeting them does not guarantee that Google crawls, indexes or shows the page.

### What Google says you do not need

Google lists these as myths. Use the list to screen any AI-SEO recommendation before it reaches a report.

| Claim Google rejects | What the guide says, in short |
|---|---|
| Make llms.txt, AI text files, special markup or Markdown copies | Not needed for Search or its AI features. Google Search ignores these files, so they neither help nor hurt there. They may serve other systems. |
| Chunk content into small pieces for AI | Not required. Write normal headings and paragraphs. |
| Rewrite for AI with special phrasing or long-tail variants | Not needed. There is no special way to write for generative AI search. |
| Seek mentions across blogs, forums and videos | Inauthentic mentions are less helpful than they seem. |
| Invest in structured data for AI features | Not required for generative AI search, though still recommended for rich results. |

When a community recommendation contradicts this list, follow Google for Google surfaces and note the contradiction in the report. The same tactic may still matter for other engines; say which engine it is for.

### What Google says does matter

- Unique, non-commodity content built on first-hand experience. Google contrasts a generic tips list for first-time home buyers with a first-person account of one specific decision and what it cost or saved. The second has something no other page has.
- The helpful content self-check, often summarized as Who, How and Why. Who made the content (bylines where readers expect them, author background for topics that affect health, money or safety). How it was made (say so where readers would reasonably ask, including use of AI). Why it exists (to help people, not to attract search clicks).
- Google's warning signs to audit against. Writing to a target word count (there is none). Entering a topic with no expertise just for traffic. Faking freshness by changing dates. Churning content to look fresh.
- AI-generated content is fine when it meets Search Essentials. It becomes spam when used to produce many low-value pages (scaled content abuse). See [content-quality-and-eeat.md](content-quality-and-eeat.md).

## Controls

| Control | What it does | What it does not do |
|---|---|---|
| Search Console setting "Search generative AI" (Settings) | Include (default), Exclude, or Inherit from parent. Exclude removes the site's links and content from AI Overviews, AI Mode and generative AI features in Discover, and stops the content from grounding those answers. Google says the covered list may grow. | Not a ranking or inclusion signal for other parts of Search. Not a training control. Does not override Merchant Center or Google Ads choices. |
| `nosnippet`, `data-nosnippet`, `max-snippet` | Limit what text Google may show from a page, including in AI features. `data-nosnippet` works on a part of the page. | They also cut the ordinary search snippet, so they cannot separate AI features from regular results. |
| `noindex` | Removes the page from Search entirely, AI features included. | Not a selective AI control. |
| `Google-Extended` (robots.txt token) | Controls use of crawled content for Gemini and Vertex AI training and grounding. Google's Search Console help also points to it for limiting training of the models used in Search AI features. It has no separate crawler; it is a control token read against content Google's existing crawlers fetch. | Does not affect inclusion or ranking in Google Search, AI Overviews or AI Mode. Never cite a blocked Google-Extended as the reason a site is missing from Search. |

Facts about the Search Console setting, from Google's help page:

- It reached all websites worldwide as of 31 August 2026.
- Child properties inherit by default from their closest parent that has its own setting, or else from the top-level domain property. A child owner can override, and the domain owner is notified.
- Changes usually take effect in a few days. Most content drops out within one or two days of the change going live, some later because of caching.
- Similar content from other sites can still appear after you exclude yours.

Google's crawler documentation also says Google intends to support a shared AI training preference signal in robots.txt in early 2027. Watch for it; crawler detail lives in [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md).

### Before recommending an opt-out

Excluding a site gives up its AI impressions and traffic in exchange for control. Never change it on your own judgment.

1. Record the current setting for the domain property and each child property, and which ones inherit.
2. Agree the intended URL scope with the owner. A domain-level change reaches every child that inherits.
3. Record a baseline of AI impressions, clicks and downstream conversions from the Generative AI performance report and analytics.
4. Explain the trade-off in writing. Exclusion removes the content from grounding too. It does not stop training (that is Google-Extended) and does not change classic rankings.
5. Note side effects. Aggregator and supplier units in AI features, and favorite-source badges in AI features, require the site to be included.
6. After a change, confirm the effect over the following days and keep the baseline for comparison.

## Measuring in Search Console

- **Generative AI performance report.** Shows impressions, and since 1 December 2026 clicks and average CTR, for Search (AI Overviews and AI Mode) and for Discover. Toggle the metrics above the chart and slice by the available dimensions. A source lists page, country, device and date as the breakdowns (unverified).
- **Insights report.** Groups the queries that led to the site appearing in AI Overviews and AI Mode, including groups trending up. Individual AI queries are not shown, for privacy. Trending groups are a good source of content ideas.
- **Impression share.** How often AI answers for a query group linked to the site.
- **Platform properties.** Verified owners can add YouTube, Instagram, TikTok and X channels and see their AI feature performance.
- **Ways to use it.** Study high-CTR pages for what works. Use Compare mode and the Pages table to tell steady pages from spiky ones. Join with on-site conversions or revenue in analytics, which Search Console does not hold.
- **Limits.** A missing report can mean too few AI impressions or an Exclude setting. A source says the Search report leaves out Search Labs experiments and the Gemini app (unverified). It never measures ChatGPT, Claude, Perplexity or other outside assistants. Keep the standard Performance report as the baseline and use prompt checks or a visibility tool for other engines (see [ai-visibility-measurement.md](ai-visibility-measurement.md)).
- Google also says you can find Google Search traffic from AI features in your own analytics or server logs.

When AI Overview or AI Mode visibility changes, line it up first against Google's dated announcements of product changes and core updates (the Search Status Dashboard and the Search Central blog). A date overlap is a hypothesis, not proof. See [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md).

## AI Overviews and AI Mode are two citation surfaces

- AI Overviews follow classic rankings closely. Third-party studies report that most AI Overview citations come from pages in the top ten organic results (figures around 92%, source and date not recorded, unverified), with a large share from below position five. Other studies put the overlap with the top ten as low as about 15%. Figures swing by study, date and query set. Both camps agree that better rankings mean better AI Overview visibility.
- AI Mode draws from a broader pool. A large SEO tool vendor study of 540,000 query pairs (2025, date unverified) reported that AI Mode and AI Overviews reached the same conclusion about 86% of the time but cited the same URLs only about 13.7% of the time, and that AI Mode cites around nine domains per query. Freshness, entity authority and citable passages matter more there than raw position (third-party reading).
- Treat them as separate surfaces and check both. The user experience is being joined (a source reports that since Google I/O in May 2026 follow-up questions flow from an AI Overview into AI Mode, unverified), but the link sets remain distinct.
- Google changes the model behind AI Mode often. Never tie advice to a model version.
- A source reports AI Mode added travel features in August 2026 (flight price tracking, hotel booking through partners, fares in points or miles) (unverified). Travel and hospitality sites should check partner eligibility. None of this is a documented ranking change.

## Citation surfaces and badges in Google AI features

- **Favorites (formerly Preferred Sources).** A reader can add a domain or subdomain (not a subfolder) to their favorites. That makes its content more likely to appear for that reader in Top Stories, and eligible to appear with a favorite badge as a supporting link in AI Mode and AI Overviews. The AI part requires the site to be included in Search generative AI features. It is a per-user preference, not a documented general ranking signal. Publishers may add Google's button (a script in the head plus a `<div google-favorites-btn></div>` element) or a deeplink of the form `https://www.google.com/preferences/favorites?q=yourdomain`. Google asks sites to replace any "Preferred Sources" wording with "Add to favorites". Never promise a site-wide lift.
- **Other surfaces reported in 2026** (unverified on a Google page). "Highly cited" badges for original reporting that other articles cite. Community perspectives that surface forum and first-hand posts. Inline links, desktop hover link previews and link carousels.
- **Aggregator and supplier units in the EEA.** Google's aggregator feature shows results from approved vertical search services (online travel agencies, comparison shopping services, metasearch, directories). In the EEA it covers hotels, flights, long-distance trains and buses, products, local businesses and things to do; in South Africa only hotels and flights. For users in the EEA it can also appear inside AI Mode and AI Overviews, which requires the site to be included in Search generative AI features. Approved status, data feeds or real-time APIs, relevant content and policy compliance are required. A source says the companion supplier feature got the same EEA AI extension in December 2026 (unverified). Neither guarantees placement.

## Agents and commerce in Google's guide

- The guide looks ahead to browser agents that act for users. Such agents read pages by screenshot with a vision model, by inspecting the DOM, and through the accessibility tree. Google points to web.dev's guide on agent-friendly sites. The audit is in [agent-readiness.md](agent-readiness.md).
- The guide names the Universal Commerce Protocol (UCP) as emerging, to let Search agents do more, such as catalog discovery, pricing and checkout. Merchant data quality comes first; see [ecommerce.md](ecommerce.md).
- For shopping and local queries, Google's AI features draw on Merchant Center feeds and Google Business Profile. Keep feeds current (inventory, price, attributes) and profiles complete (hours, services, photos, posts, answered questions, recent reviews with replies). A source mentions a Google "Business Agent" for conversational customer contact where available, and background "information agents" announced in May 2026 for paid subscribers (both unverified). See [google-business-profile-and-maps.md](google-business-profile-and-maps.md).

## Scale figures, labeled

These were not re-verified. Quote them only with source and date, or leave them out.

| Figure | Source type and date |
|---|---|
| AI Mode at more than 1 billion monthly users | Google, I/O keynote, 19 May 2026 (per source) |
| AI Overviews reaching more than 2.5 billion monthly users in 200+ countries | Press coverage of I/O 2026, not confirmed on a Google page |
| AI Overviews on about half of queries | Third-party trackers; one reported about 48% of tracked queries in February 2026, varying by country and industry |
| Position-one desktop CTR about 58% lower when an AI Overview shows | SEO tool vendor study, December 2025 data |

## Related

- [ai-search-fundamentals.md](ai-search-fundamentals.md) shares "AI Overviews". The mechanics and evidence rules for all engines.
- [ai-search-platforms.md](ai-search-platforms.md) shares "AI Mode". How Google's surfaces compare with other engines.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "Search Console". Where Google's reports fit in a tracking program.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "Google-Extended". Crawler tokens and robots.txt.
- [crawl-and-index.md](crawl-and-index.md) shares "noindex". The indexing gate every AI feature depends on.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "Search Console". The wider reporting setup.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "helpful content". The people-first test Google applies.
- [agent-readiness.md](agent-readiness.md) shares "accessibility tree". Pages agents can use.
- [ecommerce.md](ecommerce.md) shares "Merchant Center". Feeds behind AI shopping answers.
