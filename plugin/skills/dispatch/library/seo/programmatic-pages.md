# Programmatic pages at scale

How to plan, build, gate and audit pages generated from templates and data (integrations, locations, comparisons, glossaries, directories) so each page earns its place and the set does not become doorway pages or scaled content abuse.

Keywords: programmatic seo, pseo, pages at scale, template pages, data-driven pages, doorway pages, scaled content abuse, thin content, location pages, integration pages, glossary pages, directory pages, unique content percentage, index bloat, 프로그래매틱 SEO, 대량 페이지 생성, 템플릿 페이지, 도어웨이 페이지, 얇은 콘텐츠, 지역 페이지

## Gather context first

1. Business: the product, the audience, the conversion each page should drive.
2. Opportunity: the repeating search pattern, the number of possible pages, and how search demand spreads across them (a few heads, a long tail, or nothing).
3. Competition: who ranks for these searches now, what their pages offer, and whether this site can compete given its authority.
4. Data: what you have or can get, how fresh it is, who maintains it.
5. Stack: the CMS or framework, page limits, and who will operate it.

With nobody to ask, start from the owner's own data and the smallest playbook it supports, and state that choice.

## Principles

- Every page must be worth publishing even if no similar page existed. Swapping a city or product name into identical text is not a page.
- Data decides defensibility. From strongest to weakest: proprietary data you created, product-derived data from your users, user-generated content, licensed exclusive data, public data anyone can use. Public or scraped data alone makes thin pages; add analysis, curation or first-hand testing.
- Match the intent of the pattern. A "[x] to [y]" conversion search wants a working tool, not an article.
- Fewer strong pages beat many thin ones. One hundred useful pages beat ten thousand empty ones.
- No doorway pages, no keyword stuffing, no duplicate pages.
- Prefer a subfolder of the main domain. Google says it does not rank subfolders above subdomains, but a subfolder inherits the site's structure and internal links; a subdomain needs its own. See [site-architecture.md](site-architecture.md).

## The twelve playbooks

| Playbook | Search pattern | Value it needs | URL shape |
|---|---|---|---|
| Templates | "[type] template" | Usable templates, several variations, easy download, quality near paid options | `/templates/{type}/` |
| Curation | "best [category]" | Real evaluation criteria, real testing, visible update date, not just affiliate order | `/best/{category}/` |
| Conversions | "[x] to [y]", "100 kg to lbs" | Accurate, current data, a fast working tool, related conversions, mobile friendly | `/convert/{from}-to-{to}/` |
| Comparisons | "[x] vs [y]", "[x] alternatives" | Honest analysis, real feature data, a verdict by use case, updated when products change | `/compare/{x}-vs-{y}/` |
| Examples | "[type] examples" | Real examples with screenshots, categories, analysis of why they work | `/examples/{type}/` |
| Locations | "[service] in [city]" | Real local data, local providers, local prices or rules, maps | `/{service}/{city}/` |
| Personas | "[product] for [audience]" | Segment-specific use cases, features and testimonials | `/for/{persona}/` or `/solutions/{industry}/` |
| Integrations | "[product] [other product] integration" | Real setup steps, use cases, screenshots, a working integration | `/integrations/{tool}/` |
| Glossary | "what is [term]" | Accurate definitions with examples and context, related terms linked, more than a dictionary | `/glossary/{term}/` |
| Translations | The same content in other languages | Quality translation, cultural adaptation, hreflang, native review | `/{lang}/{page}/` |
| Directory | "[category] tools" | Broad coverage, filters, detail per listing, regular updates | `/directory/{category}/` |
| Profiles | "[company or person]" | Accurate sourced facts, updates, unique aggregation, not a copy of an encyclopedia | `/companies/{name}/` |

Choose by the assets you have.

| You have | Consider |
|---|---|
| Proprietary data | Directory, profiles, curation |
| A product with integrations | Integrations |
| A design or creative product | Templates, examples |
| Several audience segments | Personas |
| Local presence | Locations |
| A tool or utility | Conversions |
| Expertise and content | Glossary, curation |
| International markets | Translations (see [international-and-hreflang.md](international-and-hreflang.md)) |
| A crowded competitor field | Comparisons (see [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md)) |

Playbooks can be layered, for example locations with personas ("marketing agencies for startups in Austin") or integrations with personas ("Slack for sales teams"). Each layer multiplies pages, so the data must support every combination.

## Build procedure

### 1. Keyword pattern research

Find the repeating structure and its variables, count the combinations, and validate demand: total volume, how it spreads between head and tail, and the trend. Volumes must come from a measured tool or be labeled estimates. See [keyword-research-and-clustering.md](keyword-research-and-clustering.md).

### 2. Data audit

- Rows or records, completeness of each field, how often it updates, where it comes from (first-party, licensed, public, scraped) and whether you may use it.
- Each record needs enough unique attributes to produce a distinct page.
- Flag near-duplicate records (for example more than 80 percent of fields identical) and merge them.
- Stale data produces stale, wrong pages. Plan the refresh.

### 3. Expand the URL space before building

Generate every URL from the pattern and the variable lists, count them, and check slugs: lowercase, hyphenated, unique, no parameters, under about 100 characters, the site's trailing slash rule. If the expansion yields more pages than you have unique data for, cut variables.

```js
// Node: expand a URL pattern and check the result
const pattern = '/compare/{tool}-vs-{competitor}/';
const vars = { tool: ['Acme CRM'], competitor: ['HubSpot', 'Pipedrive', 'Zoho CRM'] };
const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let combos = [{}];
for (const k of Object.keys(vars)) combos = combos.flatMap((c) => vars[k].map((v) => ({ ...c, [k]: v })));
const urls = combos.map((c) => pattern.replace(/\{(\w+)\}/g, (_, k) => slug(c[k])));
console.log(urls.length, 'pages', urls.filter((u, i) => urls.indexOf(u) !== i).length, 'duplicates');
```

### 4. Template design

- Variable slots: title, H1, description, body sections, structured data.
- Static blocks shared by all pages and dynamic blocks unique to each. Keep shared boilerplate small.
- Conditional sections that appear only when data exists. Never print an empty section or "N/A" rows.
- A unique intro written from the data, data-driven sections (specs, prices, local facts, statistics, charts), supplementary value (tips, related items, user content), internal links and a call to action that fits the intent.
- Titles and descriptions generated per page from real attributes, not one sentence with a name swapped in. Check the whole set's metadata for one repeated shape; templated metadata across thousands of URLs is a quality problem even when bodies differ. See [on-page.md](on-page.md).

### 5. Internal linking

- Hub pages per category link to every programmatic page in it.
- Each page links to three to five related pages sharing an attribute (same category, same city, same feature), with varied descriptive anchors.
- Breadcrumbs with markup from the URL hierarchy.
- Every page reachable by links from the main site, not only from the sitemap.

### 6. Indexation

- Every page self-canonical. If a programmatic page overlaps a hand-written page, the hand-written one is canonical.
- Parameter variants (sort, filter) canonical to the base page, or blocked when they waste crawl.
- Pages that fail the quality gates get `noindex` (and stay out of the sitemap) or are merged into an aggregate page.
- Separate sitemaps per page type, split at 50,000 URLs or 50 MB, with `<lastmod>` from the data update time, not the build time. See [sitemaps.md](sitemaps.md).
- On large sets, watch crawl stats and the indexed count against the intended count monthly. See [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md).

### 7. Platform

The platform must hold the page count you will reach in a year, refresh data without a full rebuild, render HTML on the server or at build time, branch templates on data, control `noindex`, canonicals and sitemaps per page, query related items for links, and publish without regenerating everything.

| Option | Fits | Watch for |
|---|---|---|
| Visual builder CMS (Webflow, Framer) | Hundreds to a few thousand pages on designer-owned sites, data by CSV, API or a sync tool | Item limits per plan, limited conditional logic |
| WordPress with custom post types and fields | Large counts on hosting you control | Plugin and database performance, theme quality |
| Static or hybrid frameworks (Next.js, Astro) | Tens of thousands of pages, complex logic | Engineers own it; use incremental builds |
| Headless CMS plus a framework | Editorial teams that also run data sets | Two systems |
| AI-native site platforms with a built-in database | Teams already on them | Young products, export limits, vendor-tied hosting |

Start with the site's existing CMS if it can do the job. Check current plan limits; they change.

### 8. Launch in batches

Launch the 20 to 50 strongest pages first (a source suggests batches of 50 to 100). Check that they index and start ranking over two to four weeks before adding more. Never publish hundreds of generated pages at once without a quality review.

## Quality gates

These are working heuristics from the sources, not Google rules. Say so when you apply them.

| Gate | Threshold | Action |
|---|---|---|
| Pages published without content review | 100 or more | Warning: audit content before publishing |
| Pages without a stated reason to exist | 500 or more | Stop: get explicit approval and a thin content audit |
| Unique body content between pages | Under 40 percent | Flag as thin; under 30 percent, stop |
| Word count | Under 300 | Review whether the page has enough value |
| Shared boilerplate | Over 60 percent of the body | Penalty risk |
| Human review sample | 5 to 10 percent of pages | Before each batch |
| Location pages | Warning at 30, stop at 50 without justification (see [content-quality-and-eeat.md](content-quality-and-eeat.md)) | Require local proof per page |

Uniqueness is measured on body copy against the other pages in the set: words unique to this page divided by total words on the page, excluding site header, footer and navigation, including template boilerplate. Score metadata separately.

Usually safe at scale: integration pages with real setup docs, template and tool pages with real downloads, glossary entries with substantial definitions and examples, product pages with unique specs and reviews, data pages with unique statistics and analysis per record, real user profiles.

Risky at scale: location pages with only the city swapped, "best [tool] for [industry]" pages without industry-specific value, "[competitor] alternative" pages without real comparison data, AI-generated pages without human review and added value.

## Google policy context

- Scaled content abuse (spam policy since March 2024) covers producing many pages mainly to manipulate rankings, however they are made, by templates, AI or people. Doorway pages (many similar pages funnelling to one destination or targeting near-identical searches) are a long-standing spam policy.
- Site reputation abuse covers third-party pages hosted on a strong site to exploit its signals. Google clarified it in November 2024. A source reports that from late August 2026 enforcement differs for users in the EEA, where third-party sections may be classified separately rather than receiving a manual action (unverified). Treat hosted third-party programmatic content as a policy risk.
- Third-party reports described waves of manual actions against mass AI-generated sites in 2025. Google itself said its March 2024 changes cut low-quality, unoriginal results by 45 percent (Google's figure as reported at the time). Use these as context, not as predictions.

## Pre-launch checklist

- Each page gives unique value and answers the intent of its search.
- Unique titles, descriptions and H1s; sensible heading structure; valid structured data that matches the page.
- Acceptable speed on mobile.
- Linked from hubs and related pages; no orphans; breadcrumbs.
- In the right sitemap, crawlable, no conflicting `noindex` or canonical.
- Data checked for errors and freshness.
- Monitoring set before launch: indexed count versus intended, impressions and clicks per page type, engagement, conversions, crawl errors, manual actions.

## Audit of an existing set

Score each area as pass, warning or fail with evidence, and report not measured where you could not check. Data quality. Template uniqueness. URL structure. Internal linking. Thin content risk. Index management. Then list Critical, High, Medium and Low fixes: data improvements, template changes, URL fixes, gate compliance (`noindex`, merge, or remove pages that fail). If no programmatic pattern is found, say so and check whether pages render client-side.

## Deliverables

- Opportunity analysis: pattern, estimated page count, demand (measured or estimated), data source and feasibility, difficulty.
- Playbook choice with the reason.
- Page template spec: URL pattern, title and description templates, content blocks with the unique value rules, structured data.
- Pre-launch checklist and post-launch monitoring plan with metrics, tools, thresholds and review cadence.

## Related

- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "comparison pages". The comparisons playbook in depth.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "thin content". Location page thresholds and duplicate content.
- [local-seo.md](local-seo.md) shares "location pages". Doing location pages properly.
- [sitemaps.md](sitemaps.md) shares "sitemap index". Sitemaps for large sets.
- [site-architecture.md](site-architecture.md) shares "subfolder". Where the set should live.
- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "search volume". Validating pattern demand.
- [international-and-hreflang.md](international-and-hreflang.md) shares "translations". Multilingual sets.
- [structured-data.md](structured-data.md) shares "schema". Markup in templates.
