# AI search content types and formats

Which page types answer engines cite, how that changed in 2026, and what to optimize on product, blog, comparison, segment, docs, local and shop pages.

Keywords: content types, page types, listicle, best of list, comparison page, alternatives page, product page, documentation, industry page, segment page, format volatility, ChatGPT 5.6, fan-out extraction, site: search, official sources, original research, 콘텐츠 유형, 리스티클, 비교 페이지, 대안 페이지, 제품 페이지, 문서 페이지, 포맷 변동

## When to open this file

Open it before recommending listicles, comparison pages or "best X" content for AI visibility, when choosing which page type to improve first, or when a format that used to be cited stops being cited. Block templates are in [ai-search-content-patterns.md](ai-search-content-patterns.md).

## What gets cited, and how fast it changes

Long-standing third-party baselines put comparison articles (about a third of citations) and listicles (about a tenth) among the top citation earners (source and date not given). That changed for ChatGPT in August 2026.

- **Lasting winners across engines.** Original research and data, definitive guides, and owned "official" pages (product, docs, pricing) with clear, extractable structure.
- **Underperformers.** Generic unstructured posts. Thin, gated or PDF-only content (Perplexity is a partial exception for public PDFs). Anything undated or without an author.

### The ChatGPT 5.6 format shift (August 2026)

Data from an AI visibility tracker, shared publicly in August 2026, compared ChatGPT's retrieval before and after the 5.6 release. Third-party, one engine, one moment.

- In ChatGPT's background searches, the modifiers that fell most were "vs", "comparison", "top", "best" and "reviews". At the same time `site:` searches and words such as "official" rose sharply.
- Share of ChatGPT citations by page type:

| Page type | Before 5.6 | After 5.6 | Change |
|---|---:|---:|---:|
| Listicles ("top 10 X", "8 best Y") | 15.77% | 7.80% | about -50.5% |
| Comparison pages ("X vs Y", alternatives) | 9.08% | 6.17% | about -32.1% |

The usual reading, which fits the search-modifier data: these are the two formats companies had scaled for AI visibility over the previous 18 months, and ChatGPT adjusted retrieval to resist the spam. The `site:` and "official" rise points the same way, toward primary sources and owned domains and away from aggregator formats.

### What this does and does not change

It does not mean "stop making comparison pages". They still convert human buyers (their original job), still get cited by Google AI Overviews (which follow core rankings, not ChatGPT's retrieval), still feed Gemini and Perplexity (no demotion reported there), and still answer real mid-funnel questions.

It does mean:

1. Stop justifying scaled listicle or comparison production with "it wins AI citations". On ChatGPT that reason lost about half its force in one release.
2. Owned primary pages rise. Product pages, docs, pricing and original research, which only you can publish, are the class engines now favor. Gemini already cites company-owned sites most.
3. Format strategy is per engine. Check which engines matter for the category before choosing formats.
4. Every number here is a dated snapshot. Verify against your own monitoring before moving budget.

| Format | ChatGPT (after 5.6) | Google AI Overviews | Gemini | Perplexity |
|---|---|---|---|---|
| Listicles, best-of | Demoted | Depends on rankings | No demotion reported | No demotion reported |
| Comparison, vs pages | Demoted | Depends on rankings | No demotion reported | No demotion reported |
| Original research and data | Strong | Strong | Strong | Strong |
| Product, docs, pricing (owned, "official") | Rising | Strong | Dominant | Strong |
| How-to guides | Steady | Strong | No change reported | Strong |

"No demotion reported" means nobody measured a drop, not that stability was measured. Any engine can ship its own shift.

## Seeing ChatGPT's real background searches

A method that circulated publicly in August 2026 shows the literal searches ChatGPT ran for a prompt. ChatGPT's interface can change and break it.

1. Run an important category prompt in ChatGPT with search on.
2. Open the browser's developer tools, go to the Network tab and reload the conversation (the ID after `/c/` in the address).
3. Find the conversation's response payload and search it for `queries`.
4. The values are the background searches ChatGPT fanned out to.

Use it to build the prompt and coverage list from real behavior, to see whether your category's searches still use "best" and "vs" or have moved to `site:` and "official", and to find sub-topics your pages miss. Then work back from the domains. If the fan-out runs `site:` searches on review and analyst sites (G2, Capterra, Gartner) for your category, those profiles are the priority, often ahead of a new page on your own site (see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md)).

Never use it to generate and publish one article per fan-out search. That is the scaled pattern 5.6 demoted and Google's scaled content abuse policy names. It is for coverage planning only.

## Optimizing by page type

### SaaS product pages

The realistic goal is to be cited for "what is [category]" and "best [category]" prompts. Being recommended depends on outside consensus (see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md)).

- First paragraph says what the product does and who it is for.
- A feature table against the category, not only against rivals.
- Specific metrics instead of adjectives, and customer counts or results with numbers.
- Visible pricing in HTML text. Engines and buying agents cite and compare pages whose prices they can read. A plain-text or Markdown pricing file is an option for agents; see [agent-readiness.md](agent-readiness.md).
- An FAQ that answers the real buyer questions (security, integrations, limits, migration).
- Proof as text. Testimonials, ratings and named customers in the HTML, not baked into images or loaded by a widget. Date facts that change ("4.7 on G2 as of October 2026").

### Blog content

- One clear target question per post, with the heading matching it.
- A definition in the first paragraph for "what is" posts.
- Original data, research or real expert quotes.
- Visible last-updated date that reflects real edits, and an author bio with relevant credentials.
- Internal links to the related product and feature pages.

### Comparison and alternatives pages

- Structured comparison tables, not only prose.
- Fair and balanced, with the criteria stated. Name the category leader honestly where it wins.
- Specific criteria, with ratings only where you have a stated method.
- Current, dated prices and features.
- Building them in full is covered in [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).

### Industry and segment pages

Goal: be recommended when a prompt names an industry or company size ("email marketing software for ecommerce", "RFP software for government", "enterprise [category]"). Engines sort brands into enterprise, mid-market and small-business and match them to industries, so a generic page can lose to a rival's segment page.

- One page per core industry or segment you really serve, with that segment's workflows, integrations, compliance needs and customer proof.
- Start with the core segments. Many pages are fine when each adds real segment-specific value. Templated pages that only swap the industry name are what the scaled content policy targets (see [programmatic-pages.md](programmatic-pages.md)).
- Use the same segment words as your third-party profiles.

### Documentation and help content

Goal: be cited for "how to [task] with [product]".

- Numbered steps, prerequisites and the expected result.
- Code examples where relevant, as text.
- Screenshots with descriptive alt text, and the key instruction in text as well.
- Product name, version and date stated.
- HowTo rich results were removed from Google in 2023, so HowTo markup gives no Google display. Other systems may read it; promise nothing.

### Local businesses and shops

Google's AI features draw on product feeds and business profiles for local and shopping queries.

- Merchant Center feeds kept current with accurate inventory, prices and attributes.
- A complete Google Business Profile with hours, services, photos, posts and answered questions.
- Recent reviews in good volume, with replies.
- Service area and LocalBusiness markup that matches the profile.
- See [local-seo.md](local-seo.md), [ecommerce.md](ecommerce.md) and [ai-search-multilingual-and-commerce.md](ai-search-multilingual-and-commerce.md).

## Related

- [ai-search-content-patterns.md](ai-search-content-patterns.md) shares "comparison table". The block templates for each page type.
- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "listicle". Why self-ranked lists can help rivals.
- [ai-search-platforms.md](ai-search-platforms.md) shares "ChatGPT search". Per-engine source habits.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "alternatives page". Full build guide.
- [programmatic-pages.md](programmatic-pages.md) shares "scaled content". Limits on templated segment pages.
- [agent-readiness.md](agent-readiness.md) shares "pricing page". Making prices readable to agents.
- [ecommerce.md](ecommerce.md) shares "Merchant Center". Shop feeds and product pages.
