# On-page SEO

How to write and audit the parts of a single page that search engines and searchers read first: title, meta description, headings, URL, body keyword use, links, images, social tags and the head basics, with a full single-page checklist.

Keywords: on-page seo, title tag, meta title, meta description, h1, headings, heading hierarchy, keyword placement, open graph, twitter card, single page audit, landing page seo, ctr, click-through rate, title rewrite, docs site seo, 온페이지 SEO, 타이틀 태그, 메타 디스크립션, 메타 설명, 제목 태그, 헤딩 구조, 키워드 배치, 클릭률

## Start from the results page

Before writing or judging a page, search its target query and read what ranks.

- The format that wins: list, guide, tool, product page, comparison, video. A how-to page cannot win where every result is a tool.
- The words searchers expect: modifiers like "best", "free", "template", "vs", a year, a number.
- The gap: what every result promises and none delivers.

Match the format, use the expected words, and differentiate on the gap. Intent analysis in depth is in [search-intent-and-sxo.md](search-intent-and-sxo.md).

## Title tag

The title is the strongest on-page relevance signal you control and the first thing a searcher reads. It has to match the query and win the click.

### Default shape

```text
[Primary query] [what makes this result worth clicking] | [Brand, if it helps]
```

- Query first, in the first few words.
- Then the reason to click: a number, a specific outcome, a scope ("for Shopify stores"), freshness, or a format ("free template").
- Brand last, and only where it earns the space. A known brand adds clicks; an unknown one mostly adds truncation.
- Length. Google publishes no limit and truncates by pixel width (roughly 600 px on desktop). About 50 to 60 characters usually fits; keep the important words in the first 50. Under about 30 characters usually wastes space. Report long titles as "may be truncated", never "too long for Google".
- Unique on every page. Duplicates split relevance and usually mean a template fills one string everywhere.

### Patterns by page type

| Page type | When | Pattern |
|---|---|---|
| Product or feature | Commercial query for what you sell | `[Category] for [Audience] \| [Brand]` |
| Pricing | "[brand] pricing", "[category] cost" | `[Brand] Pricing: Plans and Costs` |
| Comparison | "X vs Y" | `[A] vs [B]: [the deciding difference]` |
| Alternatives | "[competitor] alternatives" | `[N] Best [Competitor] Alternatives ([Year])` |
| Listicle | "best [things]" | `[N] Best [Things] for [Audience] in [Year]` |
| How-to | Task query | `How to [Task]` or `How to [Task] Without [Obstacle]` |
| Definition | "what is [term]" | `What Is [Term]? [Short payoff]` |
| Guide or pillar | Broad topic | `[Topic]: A Complete Guide for [Audience]` |
| Template or tool | "[thing] template", "[thing] calculator" | `Free [Thing] Template ([Format])` |
| Troubleshooting | Error or problem query | `How to Fix [Problem]` or `[Error]: What It Means and How to Fix It` |
| Local service | "[service] [city]" | `[Service] in [City] \| [Business name]` |

Pick the page type first. Do not blend two patterns unless the results page does. Use "free", a year or a number only when the page delivers it; a "2026" title on a page last updated in 2024 is a broken promise.

### Google rewrites titles

Google replaces the title with its own text in a meaningful share of results, often taking the H1 or anchor text. It does so most when the title is much longer than the display width, stuffed or full of repeated boilerplate ("| Brand | Brand Blog | Home"), out of line with the H1, or generic ("Home", "Products", "Untitled"). If Search Console or a live search shows a different title, tighten yours and align it with the H1.

### Common fixes

| Problem | Before | After |
|---|---|---|
| Says nothing | `Home` | `Invoicing Software for Freelancers \| Acme` |
| Bloated | `The Ultimate Complete Guide to Everything About Email Deliverability` | `Email Deliverability: 12 Fixes for Inbox Placement` |
| Wrong page type | `Plans That Grow With You` | `Acme Pricing: Plans and Costs` |
| Unknown brand first | `Acme \| Project Management for Agencies` | `Project Management for Agencies \| Acme` |
| Broken promise | `Free CRM Templates` (one paid template) | `CRM Template for Small Teams (Google Sheets)` |

## Meta description

- Not a ranking factor, but it shapes the snippet and the click. Google rewrites it often, especially when the query matches another passage better.
- Unique per page. Say what the page gives and why to click, with the main term where natural.
- Length. No official limit; snippets usually show about 150 to 160 characters on desktop, less on mobile. About 120 to 160 characters is a working range.
- Not a restatement of the title. A description that opens by repeating its own title and ends on a stock line ("Try it free now.") is templated metadata. When many pages share one generated shape, it is a quality problem across the site however original the body is.
- For local pages, include the area served and a concrete reason to call or visit.

## Low click-through

A page in the top five with CTR well below other pages at the same position has a title or description problem, not a content problem. Compare it with the results around it, then rewrite to state the specific outcome, add the qualifier searchers filter on (audience, platform, price, format), and cut filler words ("Ultimate", "Complete Guide to the Many"). Change one page at a time, record the baseline CTR, and wait three to four weeks before judging. More in [rankings-push.md](rankings-push.md).

## Headings

- One H1 that states the page's topic and matches the intent and the title. Several H1s rarely hurt on their own, but one clear H1 is the norm.
- H2 and H3 in order, used for structure, never for styling. Skipped levels (H2 then H4) in the main content are a minor finding.
- H2s phrased the way people ask help both readers and answer engines. See [ai-search-content-patterns.md](ai-search-content-patterns.md).
- Title, H1, URL slug and meta description describe the same topic. They need not match word for word, but a reader moving from result to page should never wonder if they landed right.

## Keyword use in the body

- The main term appears naturally in the first hundred words, in the H1, and in some H2s where it fits.
- Cover the related terms, entities and questions the topic needs. Google publishes no target keyword density. Tools that score "1 to 3 percent density" are using a heuristic; flag unnatural repetition as stuffing instead of chasing a percentage.
- Secondary terms go in H2s and body where they help the reader.

## Links on the page

- Internal links with descriptive anchors to related pages and the next step; no links to redirects or 404s; no generic "click here". See [navigation-and-internal-links.md](navigation-and-internal-links.md).
- External links to authoritative sources where they support claims. Paid or sponsored links carry `rel="sponsored"`, user content `rel="ugc"`.
- No internal links to HTTP URLs on an HTTPS site.

## Images

Descriptive alt text naming the subject (empty `alt=""` for decoration), descriptive hyphenated file names, served modern formats (judge the format actually served, not the file extension), width and height set, compressed files (a common audit flag is over 200 KB as a warning and over 500 KB as critical), and no lazy loading on the first, likely LCP, image. Lazy-loading libraries that swap `src` for `data-src` are intended; do not flag those images as "not lazy loaded". Full rules in [images-and-video.md](images-and-video.md).

## Social and head basics

- Open Graph: `og:title`, `og:description`, `og:image` (1200 by 630 px is the common size), `og:url` equal to the canonical, `og:type`.
- Twitter or X card: `twitter:card` (usually `summary_large_image`), plus title, description and image, which fall back to Open Graph when missing.
- `<!DOCTYPE html>`, a charset declaration that matches the server header, an `html lang` attribute, a viewport meta tag. No frames, no deprecated tags, no leftover placeholder text such as "Lorem ipsum".
- Canonical present and correct, robots allowing indexing unless intended, no meta refresh redirect, hreflang including itself on multilingual pages. See [crawl-and-index.md](crawl-and-index.md).
- HTML size well under Googlebot's fetch limit, and not an extremely deep or wide DOM. See [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md).
- Valid JSON-LD that matches the page. See [structured-data.md](structured-data.md).
- No hidden text or instructions aimed at AI systems. If found, report it as a finding.

## Single-page audit checklist

Work through each area and record a result for every check: passed, failed with evidence, or not checked with the reason (for example no response headers when auditing saved HTML, or no word count for languages without spaces). Never report an unchecked item as passed.

| Area | Checks |
|---|---|
| Title and description | Present, unique, length heuristic, matches intent, not duplicated tags, description not a title echo |
| Headings | H1 present, sensible count, no skipped levels in main content |
| Canonical and robots | Canonical present and correct, `og:url` agrees with it, no `noindex` or `nofollow` by accident in meta or header, no meta refresh, hreflang self-reference |
| Document basics | Doctype, charset, `lang`, viewport, no frames or deprecated tags, no placeholder text |
| Images | Alt text, dimensions, first image not lazy loaded, file size and served format |
| Links | No empty link text, no generic anchors, no HTTP links, no mixed content |
| URL | Length, parameters, uppercase, underscores, non-`ASCII`, double slashes |
| Size | HTML size, DOM depth and width |
| Social and markup | Open Graph present with image, JSON-LD parses |
| Content | Title and description topics reflected in the body, word count against the page type (see [content-quality-and-eeat.md](content-quality-and-eeat.md)), readability, author and dates, E-E-A-T signals |
| Speed hints | Huge hero images, render-blocking files, heavy scripts, missing dimensions (field numbers come from [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md)) |

Use judgment on every result. A `noindex` on a thank-you page is intended; a thin contact page is fine; two H1s rarely matter alone. Raise or lower severity when context justifies it and say why. If the page is rendered by JavaScript, audit the rendered HTML and say so.

## Landing page checklist before launch

- Title with the main term, description with a reason to act, self-canonical without UTM parameters, indexable unless it is a paid-only page that should be `noindex`.
- Open Graph and Twitter tags, viewport.
- Relevant structured data (Organization, Product with real offers, BreadcrumbList), validated. Review stars only from real reviews of that item. FAQ markup no longer earns a rich result.
- Core Web Vitals targets met on mobile (LCP 2.5 s, INP 200 ms, CLS 0.1). Older checklists still name FID; it was replaced by INP in 2024.
- Main term in the H1 and first paragraph, secondary terms in H2s, descriptive alt text, short hyphenated slug.
- Linked from the site's navigation, a hub or the sitemap; links out to product, pricing and supporting content with descriptive anchors.
- Images in modern formats, sized to display, `srcset` for viewports, lazy loading below the fold only.
- Mobile: content parity, no horizontal scroll, readable text, comfortable tap targets, form fields with the right input types and autocomplete.
- HTTPS, in the sitemap, not blocked in robots.txt, no redirect chains, hreflang if multilingual.
- Unique content that covers the topic, readable for its audience (a grade 6 to 8 reading level suits broad audiences), with real author or company trust signals.

Copy for the page belongs to `marketing-copy`; see [landing page copy](../marketing-copy/copy-landing-pages.md).

## Worked example

A 67-word draft titled "Marketing Tips" targeting "content marketing strategy" scored badly on a content tool: the term appeared nowhere, there was no meta description, sections were one-line paragraphs and there were no links. The fix was not to hit a density number. It was to retitle it ("Content Marketing Strategy: 10 Techniques for Business Growth"), answer the intent in the first paragraph, expand each section with examples and steps, add a description, two internal links and one authoritative source. Statistics added to such a rewrite must come from a named source with a date; never invent one.

## Prompt templates

Use these when drafting with a model. Give only real inputs and ask it to label assumptions.

Title tag.

```text
Write five title tag options for the page below.
Inputs: page URL and type, the main query, the intent, the audience and location, the facts the page really offers, the brand name, the titles currently ranking.
Rules: put the query near the start, give a concrete reason to click, keep the key words in the first 50 characters, no claims the page does not support, no invented numbers.
Return each option with its character count and one line on the angle it takes.
```

Meta description.

```text
Write three meta descriptions for the page below.
Inputs: page URL and type, the main query, what the page gives the reader, proof points that are true, the area served if local, the action you want.
Rules: about 120 to 160 characters, do not repeat the title, no stock call to action, no unverified claims.
Return each with its character count and mark any claim that needs checking.
```

For bulk work, return a table the owner can approve line by line: page, current title, proposed title, reason. Give two or three options only for the pages that matter most (top revenue pages, top-five rankings with weak CTR) and one for the long tail.

## Auditing a documentation site

Docs sites built from Markdown (MkDocs, Docusaurus, VitePress and similar) take their title and description from front matter. A safe audit in seven passes, changing only what is non-destructive and leaving well-ranking pages' content alone:

1. Inventory and baseline. List the Markdown pages and README files, mark index pages, generated pages, static pages and recently changed files (from git history), and record each page's `title`, `description`, H1, H2 and H3 headings, word count and link counts.
2. Front matter. Every page has a unique, non-empty `title` (about 50 to 60 characters with the main term, without repeating the site name the generator appends) and a unique `description` (about 120 to 160 characters, the main term used naturally, not opening with "This page"). Find duplicates with `grep -rh '^description:' docs | sort | uniq -d`.
3. Content. One H1, no skipped heading levels, no duplicate headings, paragraphs of five sentences or fewer, sentences averaging 15 to 20 words, lists for three or more items. Readability and passive-voice percentages are editing heuristics, not ranking rules. Clean up stock AI phrasing only on new or recently changed pages (see [ai-writing-and-readability.md](ai-writing-and-readability.md)).
4. Keywords. One main term per page in the title, description, H1, the first 100 words and at least one H2. Some guides set density targets (1 to 2 percent); Google publishes none, so treat repetition only as a stuffing check. Never change an existing URL to add a keyword.
5. Links. Every relative link and `#anchor` resolves; no two pages share an H1; every page is in the navigation config so it is not orphaned.
6. Build and sitemap. Rebuild, then check the generated sitemap lists every page once, with no broken URLs and no page deeper than about four levels (see [sitemaps.md](sitemaps.md)).
7. Report. Pages scanned, issues found, fixed automatically, needing review, and the pages deliberately left untouched.

## Related

- [search-intent-and-sxo.md](search-intent-and-sxo.md) shares "search intent". Reading the results page in depth.
- [rankings-push.md](rankings-push.md) shares "ctr". Fixing low click-through and page-two rankings.
- [url-design.md](url-design.md) shares "slug". URL rules.
- [images-and-video.md](images-and-video.md) shares "alt text". Image rules.
- [structured-data.md](structured-data.md) shares "json-ld". Markup on the page.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "thin content". Content depth and trust.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "vs title". Comparison page titles.
- [headlines and calls to action](../marketing-copy/copy-headlines-and-ctas.md) shares "headline". Writing the words themselves.
