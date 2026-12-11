# SEO strategy and planning

How to turn discovery, competitor study and site goals into a search strategy: architecture, content plan, technical baseline, a phased roadmap with targets, and starting templates for software, local service, online store, publisher, agency and general business sites.

Keywords: seo strategy, seo plan, seo roadmap, content strategy, content calendar, competitive analysis, kpi, seo goals, industry template, saas seo, local service seo, ecommerce seo, publisher seo, agency seo, implementation roadmap, prioritization, topical authority, SEO 전략, SEO 계획, 로드맵, 콘텐츠 전략, 콘텐츠 캘린더, 경쟁사 분석, 핵심 성과 지표, 업종별 템플릿

## When to open this file

Open it for "build an SEO strategy", "SEO plan for a new site", "what should we do this year", or when an audit's findings need to become a longer plan. Keyword lists and clustering live in [keyword-research-and-clustering.md](keyword-research-and-clustering.md), the pillar and spoke layout in [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md), the site tree and navigation in [site-architecture.md](site-architecture.md). The wider marketing plan and channel mix live in the `marketing-copy` card ([marketing plan](../marketing-copy/strategy-marketing-plan.md)).

## Defaults when nobody can be asked

- Business type does not fit a template. Use the general business template and say so.
- No website yet. Plan a new site: skip the current-site assessment and any gap analysis that needs a live URL.
- No budget or team size given. Plan for one part-time person and say what more capacity would add.
- No goals given. Use qualified leads or revenue from organic search as the goal, with traffic and visibility as leading indicators.
- No market given. Use the country and language of the site, and state it.

## Procedure

1. Discovery. Business type, audience, competitors, goals, budget, timeline, and the measures of success. For an existing site, the current state: traffic, indexed pages, known issues, recent changes.
2. Competitor study. Pick the top five competitors that actually rank for the target queries (not only business rivals). For each: content strategy and formats, structured data, technical setup, trust signals, and a rough authority tier. Find their keyword and content gaps. Method in [research](../research/competitive-analysis.md) and [keyword-research-and-clustering.md](keyword-research-and-clustering.md).
3. Architecture. Start from the industry template below. Set the URL hierarchy, content pillars, internal link plan, sitemap with quality gates, and the paths people take to buy.
4. Content strategy. Gaps against competitors, page types and rough counts, blog or resource topics and cadence, the trust-building plan (author bios, credentials, first-hand evidence), and a calendar ordered by priority.
5. Technical baseline. Hosting and speed needs, structured data per page type, Core Web Vitals targets (good is `LCP` up to 2.5 s, `INP` up to 200 ms, `CLS` up to 0.1 at the 75th percentile, see [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md)), mobile, and readiness for AI answers.
6. Roadmap in four phases with owners, dependencies and risks.
7. Targets at baseline, three, six and twelve months.

## Four-phase roadmap

| Phase | When | Work |
|---|---|---|
| Foundation | Weeks 1 to 4 | Technical setup, core pages (home, about, contact, main services or products), essential structured data, analytics and Search Console |
| Expansion | Weeks 5 to 12 | Primary page content, blog launch with first posts (two to four a month is a common start), internal links, local setup if relevant |
| Scale | Weeks 13 to 24 | Deeper content, link earning and outreach, AI answer readiness, performance work |
| Authority | Months 7 to 12 | Thought leadership, original research, press and mentions, richer structured data, continuous improvement |

Adjust the phases to the business model (B2B or B2C), reach (local, national, international), content weight, competition and resources. State each phase's measurable goal, the resources needed, dependencies, and the main risk with its mitigation.

## Targets

| Measure | Baseline | 3 months | 6 months | 12 months |
|---|---|---|---|---|
| Organic sessions | | | | |
| Organic conversions (leads, sales) | | | | |
| Queries in the top 10, branded and not | | | | |
| Indexed pages that should be indexed | | | | |
| Pages passing Core Web Vitals | | | | |
| Referring domains | | | | |
| Mentions or citations in AI answers | | | | |

Third-party authority scores are vendor estimates, not Google measures; track them only as a rough trend. Tie every visibility measure to a business one (qualified leads, calls, sales). If a page cannot be measured, add the measurement before judging it. Tracking set-up is in [search-console-and-analytics.md](search-console-and-analytics.md).

## Deliverables

A strategy document, a competitor analysis, a content calendar, a phased roadmap, and a site structure. Default to one document with those five sections unless the owner wants separate files.

## Industry templates

Each gives the shape of the site, what to build first, structured data by page type and what to measure. Trees are starting points; full navigation rules are in [site-architecture.md](site-architecture.md).

### Software products

Traits: long sales cycles, feature-led and comparison-heavy decisions, a long research phase, integrations matter.

Tree: product with features (one page each), integrations and security; solutions by industry and by use case; pricing; customers with case studies; resources (blog, guides, webinars, templates, glossary); docs and API; company pages; compare pages (`/compare/`, product vs competitor, competitor alternatives).

First: homepage, features overview, pricing, key integrations, top three to five use cases. Then single feature pages, industry pages, two or three detailed case studies, comparison pages. Content mix: bottom of funnel (comparisons, calculators), middle (how-to, best practices), top (trends, education).

| Page | Structured data |
|---|---|
| Home | `Organization`, `WebSite`, `SoftwareApplication` |
| Features, pricing | `SoftwareApplication` with `Offer` |
| Blog | `Article` or `BlogPosting` |
| Case study | `Article` |
| Docs | `TechArticle` |

Measure: organic traffic to pricing, demo or trial sign-ups from organic, blog-to-pricing moves, comparison page rankings, integration page performance. Comparison pages tend to convert far better than blog posts; one vendor survey put them at 4 to 7 percent against under 2 percent (unverified). Build them with [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md), and keep competitor facts accurate and current, never imply endorsement, and check trademark use where you sell.

For AI answers: structured feature comparisons, complete software markup with pricing, original benchmarks and ROI figures, clusters around product categories and use cases, quotable integration descriptions, pricing in tables.

### Local service businesses

Traits: searches tied to a place, high intent and quick decisions, reviews weigh heavily, calls are the main conversion, mostly on phones, some urgent needs.

Tree: services (one page each); locations with city pages and, where justified, service-in-city pages; about; reviews; gallery or portfolio; blog; contact; emergency page if relevant; questions.

First: homepage that states the service area, core service pages, the primary city page, contact with every location. Then service-in-city pages, questions, about and team, reviews. Blog ideas: seasonal maintenance, how to choose a provider, warning signs of a problem, do-it-yourself against hiring, local permits.

Location page limits: review closely from 30 pages and stop for justification at 50 (see [content-quality-and-eeat.md](content-quality-and-eeat.md#location-pages-at-scale)). Rough floors: primary location about 600 words with 60 percent unique, service area about 500 words with 40 percent unique, service page about 800 words. Unique means local landmarks and neighbourhoods, services at that location, the local team, testimonials from there, community work, local rules.

| Page | Structured data |
|---|---|
| Home | `LocalBusiness` subtype, `Organization` |
| Service | `Service` with `provider` |
| Location | `LocalBusiness` with address, geo and hours |
| Contact | `ContactPage` |

Measure: local pack positions, calls from organic and the profile, direction requests, profile insights, review count and rating. Profile, reviews and citations are in [local-seo.md](local-seo.md) and [google-business-profile-and-maps.md](google-business-profile-and-maps.md).

### Online stores

Traits: buying intent, comparison and price sensitivity, visual decisions, seasonal demand, marketplace competition.

Tree: categories and subcategories (collections), products, brands, sale, new arrivals, best sellers, gift guides, blog (buying guides, how-to, trends), about, contact, shipping, returns, questions.

First: top-level categories, best-selling products, homepage, buying guides for main categories. Then subcategories, brand pages, comparison content, seasonal pages. Product pages need unique descriptions (not maker copy), feature highlights, who it is for, a specs table, size or fit guides, care notes and reviews; category pages need an intro, a short buying guide, featured products and subcategory links.

| Page | Structured data |
|---|---|
| Product | `Product` with `Offer`, `AggregateRating` and `Review` where real, `ProductGroup` for variants |
| Category | `CollectionPage` or `ItemList`, `BreadcrumbList` |
| Brand | `Brand` or `Organization` |

Product markup belongs in the server-rendered HTML. Shipping and return details in markup or Merchant Center help eligibility for merchant listings. Corrections to older advice: Google has ignored `rel="next"` and `rel="prev"` since 2019, so do not rely on them; give each paginated page its own self-referencing canonical rather than pointing them all at page one; and handle facets by deciding which combinations deserve indexing (see [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md)). Full store rules in [ecommerce.md](ecommerce.md).

Measure: organic revenue, product and category rankings, rich result click-through, average order value from organic.

### Publishers and media

Traits: high volume, time-sensitive news, ad revenue tied to traffic, trust is critical, competition from social platforms and AI answers.

Tree: latest news, topic hubs, author pages, opinion, reviews, guides, video, podcasts, newsletter, about with editorial policy and corrections, article URLs (a dated path is common but not required).

First: breaking news, evergreen guides on core topics, author pages with credentials, topic hubs. Then opinion, video, interactive pieces, newsletter pages.

| Page | Structured data |
|---|---|
| Article | `NewsArticle` or `Article` with author `Person` (with `url`) and publisher |
| Author | `ProfilePage` with `Person` |
| Topic hub | `CollectionPage` |
| Video, podcast | `VideoObject`, `PodcastSeries` and `PodcastEpisode` |

Author pages carry name and photo, bio, credentials, areas covered, contact, profile links (`sameAs`) and past articles. Editorial standards are visible: corrections policy, editorial process, fact-checking, conflict-of-interest disclosures.

Notes: Google News inclusion is automatic; there is no application to submit (reported as the policy since 2025). Top Stories has not required AMP since 2021. Hosting third-party coupon, review or affiliate sections invites site reputation abuse action (see [ai-writing-and-readability.md](ai-writing-and-readability.md#spam-policies-that-touch-content)). For speed, reserve space for ads to protect `CLS`, lazy-load below-the-fold ads and images, and optimise the lead image for `LCP`. Paginated articles get self-canonicals or a view-all page, not a canonical to page one.

Measure: organic page views, engaged time, pages per visit, newsletter sign-ups from organic, News and Discover traffic, AI answer appearances. As answer boxes take clicks, many publishers weight subscriptions, sign-ups and revenue per visitor over raw sessions.

### Agencies and consultancies

Traits: high-value services, trust and proof decide, long consideration, case studies drive choice, niche focus helps.

Tree: services with sub-services, industries, work or case studies, about with team (a page per person), culture and careers, insights (articles, guides, webinars, podcasts), process, contact, questions.

First: detailed service pages, industry pages, three to five case studies, team pages. Then process, thought leadership, comparison content, questions. Service and industry pages run about 800 words or more with method, deliverables, relevant cases, the team who delivers, and a consultation call to action; case studies run about 1,000 words with summary, client background (named with permission), challenge, approach, implementation, measurable results, timeline and a testimonial.

| Page | Structured data |
|---|---|
| Home | `Organization` or `ProfessionalService` |
| Service | `Service` with `provider` |
| Team member | `ProfilePage` with `Person` and `sameAs` |
| Case study, blog | `Article` |

Measure: organic traffic to services, case study views, contact form submissions from organic, blog-to-service moves.

### General businesses

Tree: products or services, solutions if relevant, about (team, history, values), resources (blog, guides, questions, glossary), contact, support, legal.

Every page: a unique title and description, one H1 matching intent, logical headings, internal links to related pages, a clear next step. Structured data: `Organization` and `WebSite` on home, `AboutPage`, `ContactPage`, `Article` on posts, `Product` or `Service` on offers. Must-haves: HTTPS, mobile layout, robots.txt, XML sitemap submitted, Search Console verified, Core Web Vitals passing. Should-haves: structured data on key pages, an internal link plan, a helpful 404 page, no redirect chains, optimised images.

Do not plan `FAQPage` markup for Google display; FAQ rich results are gone (see [structured-data.md](structured-data.md)). An llms.txt file is optional and carries no weight in Google Search (see [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md)).

## Planning for AI answers in every template

Clear, quotable facts and figures with sources; structured data that matches visible content; clusters that show depth; original data; consistent entity facts (brand, people, products) across the web; clear headings, definitions and steps; tracking of citations in AI answers alongside rankings. Detail in [ai-search-fundamentals.md](ai-search-fundamentals.md).

## Paid data sources

When a plan uses paid keyword, backlink or results-page data, estimate the cost before each call, ask before expensive pulls (large keyword lists, full backlink crawls), prefer bulk requests, reuse results already fetched, respect a daily budget, and label the data source in the report. When a call returns nothing, say "no data" rather than guess.

## Common mistakes

- Copying a template's tree without checking what the business actually offers.
- Plans with no business measure, only traffic.
- A calendar of topics with no link to keyword clusters or page types.
- Promising ranking dates. Give ranges and leading indicators instead.
- Scaling location or programmatic pages before the first ones prove they work.

## Related

- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "content gap". The keyword work the plan rests on.
- [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md) shares "topical authority". Turning pillars into clusters.
- [site-architecture.md](site-architecture.md) shares "site structure". Trees and navigation in depth.
- [growth-stages-and-prompts.md](growth-stages-and-prompts.md) shares "prioritization". Choosing which stage blocks growth, with working prompts.
- [audit-synthesis-and-prioritization.md](audit-synthesis-and-prioritization.md) shares "roadmap". Turning audit findings into a plan.
- [competitive analysis](../research/competitive-analysis.md) shares "competitive analysis". Studying competitors in depth.
- [marketing plan](../marketing-copy/strategy-marketing-plan.md) shares "kpi". The wider marketing plan.
