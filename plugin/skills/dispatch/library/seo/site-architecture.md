# Site architecture

How to plan or restructure a site's page hierarchy so people and crawlers find every important page quickly, with templates per site type, diagram formats and the deliverables of an architecture plan.

Keywords: site architecture, information architecture, site structure, page hierarchy, click depth, flat structure, silo, topic cluster, sitemap diagram, visual sitemap, mermaid, url map, site type template, reverse proxy, subfolder vs subdomain, 사이트 구조, 정보 구조, 사이트 아키텍처, 페이지 계층, 사이트맵 설계, 서브폴더, 서브도메인

## Gather context first

Ask, or read from any context file the owner keeps. With nobody to ask, assume the most common case for the site type, and state the assumptions in the plan.

1. Business. What the company sells, the main audiences, and the top three goals of the site (sign-ups, sales, leads, search traffic, education, support).
2. Current state. New site or restructure? If restructuring, what is broken (people cannot find things, pages do not rank, duplicate sections)? Which URLs must be kept or redirected? Which platform, and is a platform change on the table?
3. Site type. SaaS marketing, content or blog, ecommerce, documentation, hybrid SaaS and content, small business or local.
4. Inventory. How many pages exist or are planned, which matter most by traffic, conversions or business value, and which sections are coming.
5. Constraints. Can the CMS change URLs? Does it generate structures by itself (tag pages, date archives)? Can the team manage bulk redirects? How much development time exists?

## Starting points by site type

| Site type | Typical depth | Key sections | URL pattern |
|---|---|---|---|
| SaaS marketing | 2 to 3 levels | Home, features, pricing, customers, blog, docs, integrations, compare | `/features/{name}`, `/blog/{slug}` |
| Content or blog | 2 to 3 levels | Home, blog, categories, guides, about | `/blog/{slug}` or `/{category}/{slug}` |
| Ecommerce | 3 to 4 levels | Home, categories, subcategories, products, collections, help | `/{category}/{subcategory}/`, `/products/{slug}` |
| Documentation | 3 to 4 levels | Getting started, guides, API reference, examples, changelog | `/docs/{section}/{page}` |
| Hybrid SaaS and content | 3 to 4 levels | Product, solutions, pricing, blog, resources, docs | `/product/{feature}`, `/solutions/{use-case}` |
| Small business or local | 1 to 2 levels | Home, services, about, testimonials, contact | `/services/{name}` |

### Full hierarchies

SaaS marketing site.

```
Homepage (/)
├── Features (/features)
│   └── [Feature] (/features/{slug})
├── Pricing (/pricing)
├── Customers (/customers)
│   └── [Case study] (/customers/{company})
├── Resources (/resources)
│   ├── Blog (/blog) with [Posts] (/blog/{slug})
│   ├── Templates (/resources/templates/{slug})
│   └── Guides (/resources/guides/{slug})
├── Integrations (/integrations)
│   └── [Integration] (/integrations/{tool})
├── Docs (/docs): getting started, guides, API reference
├── Compare (/compare)
│   └── [Competitor] (/compare/{competitor})
├── About (/about), Careers (/about/careers), Contact (/contact)
└── Privacy (/privacy), Terms (/terms)
```

Header for SaaS, six items and a button: Features, Pricing, Customers, Resources, Integrations, Docs, then the main call to action. Footer columns: Product (features, pricing, integrations, changelog, security), Resources (blog, templates, guides, case studies), Company (about, careers, contact, press), Legal (privacy, terms). Comparison pages usually sit in the footer and are high priority for search.

Content site. Home, blog with category pages and posts, newsletter, resources (guides, tools), about, contact, legal. Header with four items and a subscribe button; a sidebar on the blog with categories, popular posts and signup.

Ecommerce.

```
Homepage (/)
├── Shop (/shop)
│   ├── Category (/shop/{category})
│   │   ├── Subcategory (/shop/{category}/{subcategory})
│   │   └── [Product] (product URL, see url-design.md)
├── Collections (/collections/{slug})
├── Sale (/sale)
├── Blog (/blog/{slug})
├── Help (/help): FAQ, shipping, returns, contact
├── Cart (/cart), Account (/account)
└── About, Privacy, Terms
```

Header with a shop mega menu (category columns, featured products), collections, sale, blog, help, then cart and account icons. Category depth and product URL choices are in [ecommerce.md](ecommerce.md).

Documentation. A docs home with getting started (installation, quick start, configuration), guides, API reference (authentication, endpoints, webhooks), examples, changelog and FAQ. A persistent left sidebar with collapsible sections and previous and next links at the bottom of each page.

Hybrid SaaS and content. Product (features), solutions by use case and by industry, pricing, blog with categories, resources (guides, templates, webinars, case studies), docs, integrations, compare, about. Mega menus for product, solutions and resources.

Small business. Home, services with one page per service, about, testimonials, blog, contact. Keep it flat, one or two levels, every page reachable from the header. Local service area and location pages are in [local-seo.md](local-seo.md).

## Hierarchy rules

- Important pages within about three clicks of the homepage. Not absolute, but critical pages four or more levels deep mean something is wrong.
- As flat as possible while navigation stays clean. If one menu holds 20 or more items, add a level.
- A directory level exists only if its index page is a real page worth ranking. If `/blog/email-marketing/` would be an empty listing, keep posts at `/blog/{slug}`.
- Levels. L0 is the homepage, L1 the primary sections, L2 the section pages, L3 and below the detail pages.
- Hub and category pages carry real content, not just a grid of links. Thin hubs rank poorly.
- The homepage links to the five to eight priority sections, not to every post.
- Topic clusters (one pillar page per core topic with supporting pages that link to it) build coverage of a topic. Search engines reward pages that fully serve a topic; a silo by itself is not a ranking factor. Cluster planning is in [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md).

| Approach | Best for | Trade-off |
|---|---|---|
| Flat, two levels | Small sites | Simple, does not scale |
| Moderate, three levels | Most SaaS and content sites | Balance of depth and findability |
| Deep, four or more | Large stores, large docs | Scales, risks burying content |

## Diagrams

Use an indented tree for quick drafts and text-only contexts. Use Mermaid `graph TD` for presentations, navigation zones, linking patterns, and before and after views.

Hierarchy with navigation zones.

```mermaid
graph TD
    subgraph "Header nav"
        HOME["Homepage<br/>/"]
        FEAT["Features<br/>/features"]
        PRICE["Pricing<br/>/pricing"]
        BLOG["Blog<br/>/blog"]
    end
    subgraph "Footer nav"
        ABOUT["About"]
        CONTACT["Contact"]
        PRIVACY["Privacy"]
    end
    HOME --> FEAT
    HOME --> PRICE
    HOME --> BLOG
    HOME --> ABOUT
    FEAT --> F1["Analytics<br/>/features/analytics"]
    FEAT --> F2["Automation<br/>/features/automation"]
```

Hub and spoke, solid lines from hub to spokes, dashed lines between spokes.

```mermaid
graph TD
    HUB["SEO guide (hub)"] --> S1["Keyword research"]
    HUB --> S2["On-page SEO"]
    HUB --> S3["Technical SEO"]
    S1 -.-> S2
    S2 -.-> S3
```

Linking flow between sections. Use `graph LR` with one subgraph per section (marketing, content, product docs) and arrows for the links that should exist, for example blog to features, case studies to pricing, guides to docs.

Before and after a restructure. Two subgraphs side by side, the old flat list of pages under the homepage and the new grouped sections.

Status colors, with a legend in the plan. Green for unchanged pages, blue for new pages, red for pages to remove or redirect, yellow for pages to move or restructure, purple for priority or conversion pages.

```mermaid
graph TD
    HOME["Homepage"] --> NEW["New section"]
    HOME --> OLD["Deprecated page"]
    style HOME fill:#4CAF50,color:#fff
    style NEW fill:#2196F3,color:#fff
    style OLD fill:#f44336,color:#fff
```

## Adding a section to an existing site

Often the job is a new blog, resource library or set of landing pages on a site that already exists. Where it lives is mostly an operational choice. Google has said it has no inherent ranking preference between subfolders and subdomains, but a subfolder shares the main site's structure, sitemap and internal links with less work.

| Approach | How it works | Search effect | When |
|---|---|---|---|
| Same platform | Build it in the existing CMS | Best: shares authority and internal links | The platform can handle the page type and volume |
| Subfolder through a reverse proxy | Serve `example.com/blog` from another system through an edge router or proxy rules | Behaves like same-platform pages if fully rendered, canonical to the main domain and linked from it | Another tool suits the section better |
| Subdomain | `blog.example.com` on another system | Needs its own internal links, sitemap and Search Console coverage | Campaign pages, pages you do not want indexed, or when a proxy is not worth it |
| Separate domain | A new domain | Starts from zero | Only for a truly separate brand |

Reverse proxy checklist.

- Proxied pages declare the main domain in canonicals, sitemaps and Open Graph URLs, never the origin host.
- CSS, scripts, images and fonts route through the proxy too.
- The origin host (for example `origin.example.com`) is not indexable on its own. Protect it by hostname with a password, an IP allowlist or an `X-Robots-Tag: noindex` header set only on the origin hostname. Then confirm the proxied production responses carry no `noindex`, because an origin-wide `noindex` can pass straight through and deindex production. robots.txt alone does not prevent indexing.
- Analytics and consent run on both systems for one domain.
- Test on staging before switching production routing.

## Choosing a platform

Plan the architecture first, then choose a platform that can carry it. Questions that narrow the field to two or three options.

1. Who edits the site after launch: a designer, a marketer, an engineer, an AI agent?
2. What must it do: marketing pages, a content library, pages generated from data, a store, logged-in app screens?
3. How many pages, from what data? Hundreds or thousands of templated pages need item limits to match. See [programmatic-pages.md](programmatic-pages.md).
4. What must connect: CRM, forms, analytics, scheduling, ad pixels, product login?
5. How much lock-in is acceptable? Can code and content be exported?
6. What does it cost at next year's size, with per-site, per-seat, per-item or usage pricing?

| Option | Good fit | Watch for |
|---|---|---|
| Visual builders with a CMS (Webflow, Framer) | Designer-owned marketing sites, CMS-driven content | CMS item limits by plan; check integrations |
| WordPress | Content-heavy sites, full ownership | Plugin sprawl, updates, security, hosting and theme speed |
| All-in-one builders (Wix Studio, Squarespace) | Small businesses wanting hosting, booking and commerce in one place | Less control over code and structure, harder to leave |
| Landing page tools (Unbounce, Instapage, Leadpages) | Paid traffic landing pages | Usually a subdomain or separate system |
| AI-native site platforms and AI app builders | Agent-built marketing pages, prototypes and tools | Young products, vendor-tied hosting, check export and SEO controls |
| Hand-coded frameworks (Next.js, Astro and similar) | Engineer-owned sites tied to the product | Every change needs an engineer unless a headless CMS is added |
| Headless CMS with a framework (Sanity, Contentful, Storyblok) | Large content operations with engineering support | Two systems to run |

There is rarely one right answer. Recommend a shortlist, say what would tip the choice, and keep the current platform in the running. If the site works and the problem is content or structure, moving platforms usually costs more than it fixes. Plans and limits change; check current vendor pages before committing. A platform move is a migration; see [migrations-and-redesigns.md](migrations-and-redesigns.md).

## Auditing an existing architecture

1. Get the URL list from the sitemap, a crawl and Search Console.
2. Measure click depth from the homepage for each URL and show the distribution.
3. Group URLs by pattern and look for inconsistent parents (`/features/x` next to `/product/y`), duplicate paths for one topic (`/blog/seo` and `/resources/seo`), dates and IDs in URLs, and deep nesting.
4. Find orphans and weakly linked pages. See [navigation-and-internal-links.md](navigation-and-internal-links.md).
5. Check that hub and category pages have content.
6. Rank problems by search impact and deliver quick wins plus structural changes.

Common problems and fixes.

| Problem | Fix |
|---|---|
| Pages more than three clicks deep | Add links from hubs and the homepage, flatten directories |
| Duplicate paths for one topic | Merge, redirect, or canonicalize |
| Empty category or hub pages | Add real intro and guidance content |
| Homepage links nowhere useful | Link to the priority hubs |
| Navigation that does not match how users think | Card sorting or tree testing with real users |
| Parameter URLs for content | Clean paths; see [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) |

## Deliverables of an architecture plan

1. Page hierarchy as an indented tree with the URL at each node.
2. Visual sitemap in Mermaid, with navigation zones when useful.
3. URL map table.

| Page | URL | Parent | Nav location | Priority |
|---|---|---|---|---|
| Homepage | `/` | none | Header logo | Critical |
| Pricing | `/pricing` | Homepage | Header and button | Critical |
| Analytics | `/features/analytics` | Features | Header dropdown | Medium |

4. Navigation spec: header items in order with the button, footer columns, sidebar, breadcrumb rules.
5. Internal linking plan: hubs and spokes, cross-section links, orphan fixes, recommended links per key page.
6. For a restructure: before and after URL table and the 301 redirect map.

## Related

- [navigation-and-internal-links.md](navigation-and-internal-links.md) shares "navigation". Menus, breadcrumbs and internal linking rules.
- [url-design.md](url-design.md) shares "url structure". URL patterns per page type.
- [topic-clusters-hub-and-spoke.md](topic-clusters-hub-and-spoke.md) shares "hub and spoke". Turning clusters into pillar and support pages.
- [migrations-and-redesigns.md](migrations-and-redesigns.md) shares "restructure". Redirect maps and launch checks.
- [programmatic-pages.md](programmatic-pages.md) shares "pages at scale". Platform needs for data-driven pages.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "click depth". Crawl depth and orphan detection.
- [ecommerce.md](ecommerce.md) shares "category pages". Store hierarchy.
- [local-seo.md](local-seo.md) shares "location pages". Local business structure.
