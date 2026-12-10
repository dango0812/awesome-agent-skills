# URL design

How to choose readable, stable URL patterns per site type and page type, and what to do when URLs must change.

Keywords: url structure, url design, slug, permalink, clean urls, hyphens, lowercase, trailing slash, url length, dates in urls, url parameters, keyword in url, vanity url, url redirect map, URL 구조, URL 설계, 슬러그, 퍼머링크, 주소 구조, 깔끔한 URL, 트레일링 슬래시

## Rules that apply everywhere

1. Readable by people. A URL should tell someone where they will land before they click. `/features/analytics`, not `/f/a123`.
2. Lowercase. `/About` and `/about` are different URLs; redirect uppercase to lowercase.
3. Hyphens between words. Google treats hyphens as word separators; underscores join words.
4. No spaces, special characters or encoded symbols in the path. Non-`ASCII` slugs work but are percent-encoded when shared; pick one form per language and keep it.
5. One trailing slash policy, enforced with redirects. `/page` and `/page/` are different URLs.
6. Short but descriptive. Under about 75 characters is a comfortable target; flag paths over 100. `/blog/landing-page-conversions` beats a 12-word slug.
7. No dates in evergreen URLs. `/blog/2024/03/15/post` ages badly and makes moving the post harder. News sites may keep dates.
8. No IDs or query strings for content. `/blog/post-title`, not `/blog?id=123`.
9. Mirror the hierarchy, but do not over-nest. A directory exists only if its index page is a real page.
10. One parent per page type. Do not mix `/features/analytics` with `/product/automation`.
11. Stop words are fine when they help reading (`/how-to-write-cold-emails`).
12. One primary keyword where natural. The keyword in the URL is a minor signal; never stuff several (`/guides/technical-seo-audit`, not `/guides/technical-seo-audit-checklist-how-to-complete-step-by-step`).
13. No redundant suffixes (`/pricing`, not `/pricing-page`).
14. Never change a working URL to chase a year or a keyword. Change the title instead.

## Patterns by page type

| Page type | Pattern | Example |
|---|---|---|
| Homepage | `/` | `example.com` |
| Feature | `/features/{name}` | `/features/analytics` |
| Pricing | `/pricing` | `/pricing` |
| Solution by use case or industry | `/solutions/{slug}` | `/solutions/sales-teams` |
| Blog post | `/blog/{slug}` | `/blog/seo-guide` |
| Blog category | `/blog/category/{slug}` or `/{category}` | `/blog/category/seo` |
| Case study | `/customers/{company}` | `/customers/acme-corp` |
| Docs | `/docs/{section}/{page}` | `/docs/api/authentication` |
| Integration | `/integrations/{tool}` | `/integrations/slack` |
| Template | `/templates/{slug}` | `/templates/marketing-plan` |
| Comparison | `/compare/{competitor}` or `/{a}-vs-{b}` | `/compare/competitor-name` |
| Glossary | `/glossary/{term}` | `/glossary/canonical-url` |
| Landing page | `/{slug}` or `/lp/{slug}` | `/free-trial` |
| Legal | `/{page}` | `/privacy`, `/terms` |
| Author | `/author/{name}` | `/author/jane-doe` |

### SaaS notes

- Feature and solution pages are real landing pages that can rank, not just menu entries.
- Use case pages catch bottom-of-funnel searches ("email tool for sales teams").
- Integration pages each deserve a real page with setup detail.
- Pick one home for posts (`/blog/`) instead of scattering them across `/resources/`, `/learn/` and `/content/`.
- Docs can live in a subfolder or `docs.` subdomain; a subfolder shares links with less work.

### Content site notes

- Flat `/{slug}` or `/blog/{slug}` works below a few hundred posts; category buckets (`/{category}/{slug}`) help organization above that. Changing later means redirects, so decide early.
- Tag pages tend to be thin duplicates at scale. Give them real content or `noindex` them.
- Author pages are worth building as real pages with bios; they support trust signals.

### Ecommerce notes

- Products at a short stable path (`/products/{slug}`) survive category changes better than paths nested under categories.
- Categories at `/collections/{category}` or `/shop/{category}/{subcategory}`, two levels at most where possible.
- Variants (color, size) should not create indexable duplicates unless each has its own search demand. Canonical to the main product URL, or give demanded variants their own clean URLs. Filter and sort parameters are handled in [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md).
- Discontinued products are covered in [ecommerce.md](ecommerce.md).

### Local business notes

- Single location: `/services/{service}`, and optionally `/areas-served/{city}` with real local content.
- Multi-location: `/locations/{city}` and `/locations/{city}/{service}`, plus general `/services/{service}` pages.
- Subfolders per city suit most businesses; separate subdomains make sense only for independent franchises.
- Location pages must be genuinely different; see [local-seo.md](local-seo.md).

## Changing URLs

Every changed URL needs a permanent redirect to its closest new equivalent. Without it, links and bookmarks break and signals are lost.

1. Export all URLs: crawl, sitemap, Search Console pages with impressions, analytics landing pages, and pages with external backlinks (from Search Console's Links report or a backlink tool).
2. Map each old URL to one new URL. Never send everything to the homepage.
3. Prioritize. Tier 1 is pages with external backlinks, tier 2 pages with organic traffic, tier 3 everything else, which still gets a redirect.
4. Implement 301 or 308 server-side. Not JavaScript, not meta refresh.
5. One hop only. Update old redirects so `/old` goes straight to `/new`, not through `/temp`.
6. Update internal links, canonicals, sitemaps and hreflang to the new URLs. Do not rely on redirects for your own links.
7. Watch Search Console for 404s and drops.

Full migration steps are in [migrations-and-redesigns.md](migrations-and-redesigns.md). Canonical and status code rules are in [crawl-and-index.md](crawl-and-index.md).

### Source conflicts corrected here

One source said a 302 does not pass ranking signals, that paginated pages should canonical to page one or use `rel=next` and `rel=prev`, and that URL parameters can be configured in Search Console. Current Google guidance differs: temporary redirects do pass signals but are a weak canonical hint, so use 301 or 308 for permanent moves; paginated pages keep self-canonicals and Google ignores `rel=next` and `rel=prev`; and the URL Parameters tool was retired in 2022. A 410 may drop a page slightly faster than a 404, but the difference is small.

## Report lines

For each URL pattern problem, give the pattern, sample URLs, the count affected, why it matters (duplicates, unreadable, unstable), and the fix. Do not recommend changing working URLs only for cosmetic reasons; the redirect cost often outweighs the gain. Say so when you decide to leave a pattern alone.

## Related

- [site-architecture.md](site-architecture.md) shares "hierarchy". Where each section lives.
- [crawl-and-index.md](crawl-and-index.md) shares "trailing slash". Canonical variants and redirects.
- [migrations-and-redesigns.md](migrations-and-redesigns.md) shares "redirect map". Moving many URLs safely.
- [navigation-and-internal-links.md](navigation-and-internal-links.md) shares "breadcrumbs". Breadcrumbs that mirror URLs.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "url parameters". Parameters and facets.
- [on-page.md](on-page.md) shares "slug". Keeping title, H1 and URL in line.
- [international-and-hreflang.md](international-and-hreflang.md) shares "subfolder". URL structures for languages and countries.
