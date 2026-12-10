# Navigation and internal links

How to design menus, footers, sidebars and breadcrumbs, and how to plan, audit and fix internal links so authority and topic signals reach the pages that should rank.

Keywords: internal linking, internal links, anchor text, navigation, header menu, mega menu, footer links, sidebar, breadcrumbs, breadcrumblist, orphan pages, link equity, pagerank, related posts, contextual links, 내부 링크, 내부 링크 구조, 앵커 텍스트, 내비게이션, 메뉴 구조, 빵부스러기 내비게이션, 고아 페이지

## What internal links do

1. Discovery. Crawlers find pages by following links. A page with no internal links is an orphan and gets treated as unimportant.
2. Authority flow. Links pass ranking signals. Pages close to the homepage and pages many others link to get more.
3. Topic signals. Anchor text and the words around a link tell search engines what the target is about.

Internal links are free, fully under the owner's control, and often the fastest lever after indexing fixes.

## Navigation zones

| Zone | Purpose | Search role |
|---|---|---|
| Header | Core sections, always visible | Sitewide links to top-level pages; put the most important pages here |
| Dropdown or mega menu | Sub-pages under a parent | Passes authority within a section; the parent must still be a clickable link |
| Secondary nav | Pages within a section | Strengthens a section |
| Breadcrumbs | Current location in the hierarchy | Upward links from deep pages to hubs, plus breadcrumb markup |
| Contextual links | Links inside the body copy | The strongest topic signal |
| Sidebar | Related content, categories | Medium value, best for docs and blogs |
| Footer | Utility, legal, selected key pages | Sitewide but weighted less; use for comparison or location hubs, not for every post |

### Header rules

- About four to seven items, at most eight. More items make choice harder and break on small screens.
- The logo, on the left, links to the homepage. The main call to action sits rightmost as a distinct button.
- Order by priority. Mark the active section.
- Each item links to a real page you want to rank. A "Resources" label with no resources page wastes a slot.
- Primary nav goes to money and content pages, not to contact or privacy.
- Mega menus have two to four columns, grouped by feature area, use case or audience, with a "see all" link and short descriptions when labels are unclear. No dropdowns inside mega menus.
- Split navigation for products with logins: page links on the left, login and sign-up on the right.

### Footer patterns

- Column footer for most sites, three to five themed columns: product, resources, company, legal.
- Minimal footer for simple sites and landing pages: logo, copyright, privacy, terms, contact.
- Expanded footer when the footer carries search hubs: compare pages, use cases, integrations, popular guides. Keep it to high-value pages, roughly 10 to 15 links per group at most. A footer with 50 or more unorganized links is a dump.

### Sidebars

- Docs. A persistent left sidebar with collapsible sections (the active section expanded), search at the top, the current page highlighted, sticky on scroll, and previous and next links at the bottom of the content.
- Blog. Categories with counts, popular posts, newsletter signup.

### Breadcrumbs

- On every page except the homepage: `Home > Section > Subsection > Current page`.
- Every segment except the current page is a real, crawlable link. The current page is plain text.
- One separator style across the site.
- The trail mirrors the URL path. A breadcrumb that says "Products > Widget" on `/shop/widget-pro` confuses people and crawlers.
- Mark up with `BreadcrumbList` in JSON-LD. Google shows breadcrumbs in desktop results only since January 2025; the markup is still worth adding. See [structured-data.md](structured-data.md).

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
    { "@type": "ListItem", "position": 2, "name": "Features", "item": "https://example.com/features" },
    { "@type": "ListItem", "position": 3, "name": "Analytics" }
  ]
}
```

The last item may omit `item` because it is the current page.

### Mobile navigation

- A menu icon opens a full-screen or slide-out panel with accordions for nested items. Search is reachable inside it.
- The main call to action stays visible without opening the menu.
- Bottom tab bars (for app-like sites) hold three to five items with icons and text labels.
- The mobile menu contains the same important links as desktop, as real links in the HTML. Mobile-first indexing means links missing on mobile are missing for Google.

### Navigation anti-patterns

- Eight or more header items. Dropdowns nested several levels.
- Icons without labels.
- Primary navigation hidden behind a menu icon on desktop.
- Different navigation on different pages (apart from app versus marketing areas).
- Navigation built only with JavaScript click handlers. Links must be `<a href>` elements in the HTML. See [javascript-rendering.md](javascript-rendering.md).

| Problem | Fix |
|---|---|
| Too many items | Group into dropdowns or a mega menu |
| Users cannot find pages | Add search, clearer labels, test with card sorting |
| Search pages not linked anywhere | Add them to a hub, the footer or resources |
| Mobile menu broken | Test on real devices |

## Internal linking strategy

### Link types

| Type | Example |
|---|---|
| Navigational | Header, footer, sidebar |
| Contextual | "See our analytics features" inside a paragraph, linked on "analytics features" to `/features/analytics` |
| Hub and spoke | Cluster posts linking to their pillar and back |
| Cross-section | Feature page to the related case study, blog post to the feature |

Strength, most to least: in-content contextual links, links from hub pages, navigation links (strong but diluted by being everywhere), footer links, sidebar links.

### Linking patterns

1. Hub and spoke. The hub links to every spoke; each spoke links back to the hub; spokes link to neighbors only when relevant; deep pages link to their spoke and the hub. Detail in [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md).
2. Linear sequence for courses, multi-part guides and docs. Each page links to the next and the previous; an index page links to all parts.
3. Conversion path. Blog posts link to at least one relevant feature or product page; case studies link to the feature and to pricing; feature pages link to case studies and pricing; pricing links to FAQ and to the trial or demo. Most sites starve their money pages, which get links only from the menu.
4. Authority from the homepage. The homepage links to five to eight priority hubs, which pass authority down to their children.

### Anchor text

| Type | Example | Use |
|---|---|---|
| Descriptive partial match | "writing effective cold emails" | Most internal links |
| Exact match | "cold email templates" | Some, where natural |
| Page title or branded | "our template library" | Fine |
| Generic | "click here", "read more" | Avoid; it says nothing |
| Bare URL | `https://example.com/guide` | Never for internal links |

- Vary anchors to the same page. Repeating one exact phrase everywhere looks forced and covers fewer related searches.
- Over-optimized internal anchors are a minor risk compared with external link spam, but forced anchors read badly. Write for the reader.
- A source suggests a mix of about half descriptive partial match, a tenth to a sixth exact match, a fifth to a quarter title or branded, and almost no generic. Treat that as a rough guide, not a rule.

### Density and counts

There is no correct number. As a rough guide, a few contextual links per thousand words is normal (sources range from three to ten). Link when it helps the reader take the next step. Pages with many hundreds of links dilute each one.

### Finding opportunities

- When publishing a new page, search the site for pages that mention its topic and do not link to it yet, for example `site:example.com "cold email"` or the site's own search, and add contextual links from them. Then update old posts to point to the new one.
- From a crawl export of internal links: pages with zero inbound links are orphans, one or two are at risk, pages with many outbound but few inbound links are givers that should also receive.
- In each cluster, confirm the hub links to every spoke.
- Pages with the most external backlinks should link to the pages you most want to rank.

### Orphan pages

1. Build three URL lists: pages found by crawling from the homepage, pages in the sitemaps, pages with traffic or impressions in analytics or Search Console.
2. Anything in the second or third list but not the first is an orphan.
3. Classify and act.

| Orphan type | Action |
|---|---|
| Valuable content | Link from relevant pages and its hub |
| Paid or event landing pages | Intended; make sure they are `noindex` if they should not rank |
| Duplicate or thin | Merge, canonicalize or `noindex` |
| Outdated | Redirect to the current version or return 410 |

Fix in this order: orphans with external backlinks first, then orphans with good content and search demand, then thin orphans after their content is fixed.

## Audit checklist

Run it quarterly and after big publishing pushes.

- Every key page within three clicks of the homepage.
- No orphans; every page has at least one inbound internal link.
- Hubs link to all spokes; spokes link back.
- Homepage links to the priority hubs only.
- Footer limited to high-value pages.
- New pages from the last 30 days have at least three contextual inbound links.
- No internal links to 404s or through redirects; update them to the final URL.
- No internal links to tracking or parameter URLs.
- Anchor text descriptive, not generic.
- Breadcrumbs on all deep pages, matching URLs, with valid markup.
- Related content blocks exist on posts, but are not the only internal links; automated "related posts" widgets supplement, they do not replace, deliberate links.
- Important pages have the most inbound internal links.

## Report lines

Name the page, the inbound internal link count, click depth, the issue, the evidence (crawl data), and the specific links to add with anchor text. Orphaned or deeply buried money pages are High.

## Related

- [site-architecture.md](site-architecture.md) shares "site structure". Hierarchy and site type templates.
- [url-design.md](url-design.md) shares "breadcrumbs". URL paths the breadcrumbs mirror.
- [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md) shares "pillar page". Cluster link plans.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "orphan pages". Finding orphans with logs and crawls.
- [javascript-rendering.md](javascript-rendering.md) shares "crawlable links". Link markup crawlers can follow.
- [structured-data.md](structured-data.md) shares "breadcrumblist". Validating breadcrumb markup.
- [rankings-push.md](rankings-push.md) shares "internal links". Moving page-two pages up with internal links.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "link equity". External links versus internal ones.
