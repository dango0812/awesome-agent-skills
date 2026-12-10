# Audit checklist

Every audit check from the sources merged into one list, grouped in the order to run them, with the topic file that holds the detail of each group.

Keywords: seo checklist, audit checklist, technical seo checklist, on-page checklist, site health check, crawlability, indexation, canonicalization, core web vitals, mobile friendly, https, title tag, meta description, heading structure, e-e-a-t, thin content, common seo issues, back button hijacking, SEO 체크리스트, 점검 항목, 기술 SEO 체크리스트, 온페이지 체크리스트, 사이트 점검표

Run the groups in this order. Each line is a check. Record a pass, a fail with evidence, or "not checked" with the reason. A check you could not run is never a pass. Thresholds here are the working numbers; the linked topic file explains each one and how to test it.

## 1. Crawlability

Detail in [crawl-and-index.md](crawl-and-index.md), [sitemaps.md](sitemaps.md) and [site-architecture.md](site-architecture.md).

- robots.txt returns 200 and has no accidental blocks. Pages that should rank are allowed, and so are the CSS and scripts they need to render.
- robots.txt names the sitemap.
- A sitemap exists, loads, is valid XML, and is submitted in Search Console and Bing Webmaster Tools.
- The sitemap lists only canonical, indexable URLs that return 200. Nothing redirects, errors or carries noindex.
- The sitemap is kept current, with lastmod only where it is accurate. Each file stays within 50,000 URLs and 50 MB uncompressed.
- Important pages sit within about three clicks of the homepage, in a logical hierarchy.
- Every page that should rank has internal links pointing to it. No orphans.
- Large sites only. Parameter URLs are under control, faceted navigation does not create endless combinations, infinite scroll has a paginated fallback with real links, and session IDs never appear in URLs.

## 2. Indexation

Detail in [crawl-and-index.md](crawl-and-index.md) and [search-console-and-analytics.md](search-console-and-analytics.md).

- Indexed count compared with the expected count, from the Search Console page indexing report. Without access, a `site:` search gives only a rough sign, labeled as such.
- No noindex on pages that should rank. No leftover noindex from staging, and no staging site in the index.
- Canonicals point the right way (not to the homepage, not to another language, not to a redirect, an error or a noindexed page).
- No redirect chains or loops. Permanent moves use permanent redirects to the final URL in one hop.
- No soft 404s. Missing pages return a real 404 or 410.
- Duplicate content has a canonical or is merged.
- Main content and links exist in the rendered HTML. See [javascript-rendering.md](javascript-rendering.md).

## 3. Canonicalization

- Every indexable page has a canonical tag, self-referencing on unique pages.
- HTTP redirects to HTTPS and canonicals use HTTPS.
- One host version (www or bare domain) everywhere.
- Trailing slash and letter case consistent across links, canonicals, sitemaps and hreflang.
- Paginated pages each canonical to themselves, never all to page one.

## 4. Speed and Core Web Vitals

Detail in [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md).

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP | 2.5 s or less | over 2.5 s up to 4 s | over 4 s |
| INP | 200 ms or less | over 200 ms up to 500 ms | over 500 ms |
| CLS | 0.1 or less | over 0.1 up to 0.25 | over 0.25 |

- Judge on field data at the 75th percentile (Search Console Core Web Vitals report, PageSpeed Insights field section, CrUX). Lab tools (Lighthouse, WebPageTest, Chrome DevTools) diagnose but do not judge. INP replaced FID in March 2024; one source still lists FID, which no longer counts.
- Server response time (TTFB), image weight and format, JavaScript execution, CSS delivery, caching headers, CDN use, font loading.
- Check the slowest template, not only the homepage.

## 5. Mobile

Detail in [mobile-security-and-stack.md](mobile-security-and-stack.md).

- Responsive design preferred over a separate m. site.
- Viewport meta tag set, readable font sizes, tap targets with room, no sideways scroll.
- The same main content, links and structured data as desktop, since Google indexes the mobile version for all sites.
- No pop-up that covers the content on arrival.
- Google retired its Mobile-Friendly Test and the Search Console mobile usability report in December 2023. One source still lists the test. Use Lighthouse and a real phone instead.

## 6. Security and HTTPS

- HTTPS on every page with a valid certificate. No mixed content.
- HTTP redirects to HTTPS.
- HSTS header (a bonus, not a ranking need).
- Back button. From a page you control, open key landing pages and ad destination URLs with typical campaign parameters. Press Back at once, and again after normal use. It must return to the previous page without extra history entries, redirects or a surprise interstitial. Test desktop and mobile with third-party tags running. If it fails, inspect the history and navigation handlers. Never click paid ads to test this. Normal route history inside a web app is fine; trapping the visitor is not. Google added back button hijacking to the malicious practices section of its spam policies in April 2026, with enforcement from 15 June 2026, and it applies even when a third-party ad script causes it.

## 7. URL structure

Detail in [url-design.md](url-design.md).

- Readable, descriptive, lowercase, hyphen-separated.
- Keywords where they fit naturally.
- One consistent pattern per section.
- No needless parameters.
- Never change a working URL to chase a year or a keyword.

## 8. International

Only when the site serves several languages or regions. Detail in [international-and-hreflang.md](international-and-hreflang.md).

- Hreflang self-references, is reciprocal, uses valid codes (en-GB, never en-UK), points only at canonical 200 pages, and the methods in use (HTML, headers, sitemap) agree.
- Each locale page canonicals to itself. Never canonical one language to another.
- Main content translated, not just the menu. No IP or Accept-Language redirect that hides versions from crawlers.
- An intentional fallback for unmatched users, usually x-default.

## 9. On-page, per template and per priority page

Detail in [on-page.md](on-page.md), [navigation-and-internal-links.md](navigation-and-internal-links.md) and [images-and-video.md](images-and-video.md).

Titles

- Present, unique, the main query near the front, a reason to click, brand at the end when it helps.
- About 50 to 60 characters as a working guide. Google truncates by pixel width (roughly 600 px on desktop), not characters, and rewrites titles often.
- Matches the H1 and the page type.
- Common faults are duplicates, truncation, too short to use the space, stuffing, missing, and titles Google keeps rewriting.

Meta descriptions

- Present and unique, saying what the page gives with a clear reason to click.
- About 150 to 160 characters as a working guide, with the main term used naturally.
- Common faults are duplicates, auto-generated filler, a description that just repeats the title and ends with the same stock call to action as every other page (a site-wide pattern, judge it across pages), and too long or too short.

Headings

- Exactly one H1, containing the main term, matching the intent.
- H2 and H3 in order with no skipped levels, describing the content, never used for styling.
- Common faults are several H1s, no H1, skipped levels, and styling headings.

Content on the page

- The main term in the first hundred words, related terms used naturally.
- Depth that fits the topic and the intent, compared with what ranks.
- Thin content flagged. Pages with little unique text, empty tag or category pages, doorway pages, near-duplicates.

Images

- Descriptive file names and alt text that describes the image. Empty alt for decoration.
- Compressed, modern formats (WebP, AVIF), responsive sizes, width and height set.
- Lazy loading only below the fold. Never on the LCP image.

Internal links

- Important pages well linked, with descriptive anchor text.
- Related pages linked both ways, no broken internal links, a sensible link count per page.
- Common faults are orphans, over-optimized exact-match anchors everywhere, buried key pages, and bloated footer or sidebar links.

Keyword targeting

- Each page has one clear primary target. Title, H1 and URL line up with it.
- The content satisfies the intent of that query.
- No two pages compete for the same query (cannibalization). Record any in a cannibalization map.
- Site-wide, a keyword map exists, coverage has no major gaps, and pages form topical clusters. See [keyword-research-and-clustering.md](keyword-research-and-clustering.md).

Keyword density targets (1 to 2 percent) appear in one source. Search engines do not use density, so do not set a target. Only flag obvious repetition as stuffing.

## 10. Content quality

Detail in [content-quality-and-eeat.md](content-quality-and-eeat.md) and [search-intent-and-sxo.md](search-intent-and-sxo.md).

- Experience. First-hand use shown, original data or insight, real examples and case studies.
- Expertise. Author named with visible credentials, accurate and detailed, claims sourced.
- Authority. Recognized in the field, cited by others, industry credentials.
- Trust. Accurate, transparent about the business, contact details, privacy policy and terms, HTTPS. Trust matters most of the four.
- Depth. Covers the topic and the follow-up questions, at least as well as the top results.
- Freshness. Facts and examples current. Pages untouched for 12 months or more on topics that change are refresh candidates. Change the visible update date and dateModified only after a real content change, keep datePublished, and keep visible and structured dates in agreement. A year swap, a typo fix or a redeploy is not an update.
- Engagement, read in context. Time on page, bounce or engagement rate, pages per session, return visits.
- Funnel coverage. Content for awareness, consideration and decision.
- Missing formats competitors use (guides, comparisons, glossaries, tools, templates).

## 11. Structured data

Detail in [structured-data.md](structured-data.md).

- Detected on the rendered page, never judged from raw HTML alone.
- JSON-LD, valid in the Rich Results Test and the Schema Markup Validator, with every required property.
- Matches visible content. No fake ratings or reviews, no expired events.
- No new FAQPage or HowTo markup for search features. Google stopped showing HowTo rich results in 2023 and ended FAQ rich results for all sites on 7 May 2026. Existing FAQPage markup is an informational note, not an error to remove.

## 12. Authority and links

Detail in [backlink-audit.md](backlink-audit.md) and [link-building-and-digital-pr.md](link-building-and-digital-pr.md).

- Referring domains, their quality and trend, compared with competitors.
- Anchor text mix (branded, exact, partial, bare URL).
- Toxic or spammy patterns and lost links.
- Link gap against competitors.

## 13. Local

Only for businesses that serve an area. Detail in [local-seo.md](local-seo.md), [google-business-profile-and-maps.md](google-business-profile-and-maps.md) and [local-reviews-and-citations.md](local-reviews-and-citations.md).

- Name, address and phone identical on the site and every listing.
- Google Business Profile complete, with the right primary category.
- LocalBusiness structured data, unique location pages, local content.

## 14. AI answer visibility

Detail in [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md), [ai-visibility-measurement.md](ai-visibility-measurement.md) and [agent-readiness.md](agent-readiness.md).

- Pages indexed and allowed a snippet. Key content in server HTML.
- Each AI crawler (search, training, user-triggered) checked in robots.txt and reported separately.
- Brand facts consistent on the site and on third-party profiles.
- A dated snapshot of five to ten real prompts.

## 15. Competitors

- Keyword overlap and where each side ranks higher.
- Keyword gaps: terms they rank for and you do not.
- Authority signals: referring domains, backlink profile, link-worthy content they made.
- Content depth: average length, topic breadth, publishing frequency.
- SERP feature ownership: featured snippets, People Also Ask, image packs, knowledge panels, AI answers.
- Technical edge: speed, mobile experience, structured data.

## Common issues by site type

Look for these first on each kind of site.

| Site type | Usual problems |
|---|---|
| SaaS and product | Thin product and feature pages, blog not linked to product pages, no comparison or alternative pages ([comparison-and-alternative-pages.md](comparison-and-alternative-pages.md)), no glossary or educational content |
| Ecommerce | Thin category pages, duplicate product descriptions, missing Product markup, faceted navigation creating duplicates, out-of-stock pages handled badly ([ecommerce.md](ecommerce.md)) |
| Content and blog | Outdated posts not refreshed, cannibalization, no topical clusters, weak internal linking, no author pages |
| Multilingual | Hreflang errors, canonicals that fight hreflang, thin locale pages, only boilerplate translated, no fallback for unmatched users, sitemaps missing alternates, IP redirects, a framework mode that hides the locale from URLs |
| Local business | Inconsistent name, address and phone, no LocalBusiness markup, profile not optimized, missing location pages, no local content |

Optional for news and blog sites. Google merged Preferred Sources and Discover follows into a feature called Favorites in December 2026. Readers who add a site see more of it in Top Stories, Discover and AI features. Check that the site shows up in Google's favorites tool, then offer an "Add to favorites" button or deeplink. Standard buttons update their wording on their own; custom ones with the old wording need new text. This personalizes results for those readers and is not a ranking boost, so a missing button is an opportunity, never a defect.

## Launching a new page

The launch checklist for a single new page is in [rankings-push.md](rankings-push.md).

## Related

- [audit-procedure.md](audit-procedure.md) shares "seo audit". The order and evidence rules around this list.
- [audit-synthesis-and-prioritization.md](audit-synthesis-and-prioritization.md) shares "audit checklist". Turning failed checks into ranked work.
- [audit-report-and-deliverables.md](audit-report-and-deliverables.md) shares "audit checklist". The pass, fail and warning table in the report.
- [on-page.md](on-page.md) shares "title tag". Full title, description and heading rules.
- [crawl-and-index.md](crawl-and-index.md) shares "crawlability". The crawl and index checks in depth.
- [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md) shares "core web vitals". Measuring and fixing speed.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "e-e-a-t". Judging content quality.
- [mobile-security-and-stack.md](mobile-security-and-stack.md) shares "back button hijacking". Mobile and security checks in depth.
- [seo hub](../seo.md) shares "seo checklist". The short version of these checks.
