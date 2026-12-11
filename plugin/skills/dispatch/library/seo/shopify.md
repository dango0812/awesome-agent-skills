# Shopify SEO

What Shopify decides for you and what you can still control: URL patterns and duplicate product paths, canonicals, the generated sitemap and editable robots rules, theme and app markup, redirects, international markets, and how to crawl a whole store without hitting rate limits.

Keywords: shopify seo, shopify store, shopify theme, collections, product urls, robots.txt.liquid, shopify sitemap, shopify apps, shopify markets, url redirects, crawler access, signed crawl, web bot auth, store audit, 쇼피파이 SEO, 쇼피파이, 쇼핑몰 크롤링, 테마, 컬렉션, 상품 URL, 앱

## When to open this file

For audits and fixes on a Shopify storefront. General store rules (products, categories, variants, facets, catalog fixes) are in [ecommerce.md](ecommerce.md). Platform behaviour changes; check Shopify's current help pages before promising a fix that depends on it.

## What the platform fixes

| Area | Shopify behaviour | What to do |
|---|---|---|
| URL structure | Fixed prefixes: `/products/`, `/collections/`, `/pages/`, `/blogs/<blog>/`. They cannot be removed. | Work with them; control the handle (slug) after the prefix. |
| Duplicate product paths | Products are also reachable at `/collections/<collection>/products/<handle>`. Themes canonicalise these to `/products/<handle>`. | Check the canonical, and make theme links (grids, related products) point to `/products/<handle>` directly so crawlers do not chase duplicates. |
| Tag and filter pages | Tag filters (`/collections/<x>/<tag>`) and filter parameters create many thin URLs. | Keep them out of the index unless a combination has real demand and its own copy; see [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md). |
| Sitemap | Generated automatically at `/sitemap.xml`, an index of product, collection, page and blog sitemaps. Not editable directly. | Submit it in Search Console and Bing; keep unwanted pages out by unpublishing or `noindex`. |
| robots.txt | Default rules block cart, checkout, internal search and some parameters. Editable through a `robots.txt.liquid` theme template. | Edit only with a clear reason, keep the defaults, and test after changes. |
| Redirects | Built-in URL redirects; changing a handle offers to create a redirect automatically. | Keep that option on; bulk-import redirects for migrations (see [migrations-and-redesigns.md](migrations-and-redesigns.md)). |
| Title and description | Per product, collection, page and post in the search listing preview fields; themes fill defaults otherwise. | Write them for priority pages; avoid templated descriptions across the catalog. |
| Structured data | Most themes emit `Product` with offers, often `Organization` and `BreadcrumbList`. | Check the rendered output; remove duplicates added by apps; see [structured-data-implementation.md](structured-data-implementation.md). |
| Speed | Hosting and CDN are managed; apps and theme scripts are the usual drag. | Audit installed apps, remove unused ones and their leftover code, compress images, check the slowest templates (see [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md)). |
| International | Markets can serve languages and regions on subfolders or domains and add hreflang. | Check the generated hreflang sets and canonicals; see [international-and-hreflang.md](international-and-hreflang.md). |
| Agent checkout | Commerce protocol support is largely handled by the platform for its stores. | See [ecommerce.md](ecommerce.md#agent-led-checkout). |

Common findings on Shopify stores: collection grids linking to the collection-path product URLs, duplicate `Product` blocks from a theme plus a reviews or SEO app, thin tag pages indexed, bare-SKU product titles, maker descriptions copied across products, alt text missing on most product images, apps injecting large scripts on every page, and blog posts with no internal links to products.

## Crawling a whole store

Shopify rate-limits storefront crawling, and generic audit crawls are usually capped (a few hundred pages), so a large store is only sampled.

Defaults:

- Stores you do not administer (competitors, prospects): crawl unsigned, gently (low concurrency, about one second between requests), with a page cap, and say the audit is a sample.
- Respect robots.txt and any crawl delay. Back off on `429`, `430` and `503` responses, and stop after repeated rate limiting rather than retrying in a loop; resume later.
- Use the sitemap as the URL list. It is complete for products, collections, pages and posts, so there is no need to guess a cap or follow every link.
- Sample by template for content review (a few pages each of product, collection, page, blog post); compute site-wide counts (status codes, missing or duplicate titles, description lengths, missing canonicals, `noindex`, H1 problems, thin pages, images without alt, markup coverage, response times) with a script over the full crawl rather than reading every page.
- Record redirects rather than following them; a store that sends the bare domain to `www` should be crawled on the host it redirects to.

Signed crawling for stores the user administers. Shopify lets a merchant issue a crawler access signature in the admin (Online Store, Preferences, Crawler access), following the HTTP message signatures standard (RFC 9421) with the `web-bot-auth` tag. A signed crawler sends three headers (`Signature-Agent`, `Signature-Input`, `Signature`) and is treated as authorised, which allows a full-sitemap crawl at higher speed. Rules, as reported by the sources (unverified against Shopify's current documentation):

- The signature covers the host (`@authority`), so it works for exactly one host: `shop.example`, `www.shop.example` and the `myshopify.com` address are different.
- It expires after about 90 days and cannot be extended; the merchant issues a new one.
- Checkout is excluded.
- Rate-limit errors on a signed crawl mean the signature is invalid; reissue it.
- A signature authorises the crawler; it does not override robots.txt.

Handle the signature as a credential: keep it in a local file outside version control, never print it in reports or pass it to other tools or agents, send it only over HTTPS to the host it was issued for, and do not follow redirects to other hosts with it. Report the real number of pages crawled, whether the crawl was signed and complete, and any part left out.

## Catalog fixes on Shopify

The batch method in [ecommerce.md](ecommerce.md#catalog-wide-copy-fixes) applies directly through the Admin API or a product CSV export and import: back up first, three samples, batches of 20 to 25 with approval, never touch prices, stock, variants or publish status, stop on the first surprise.

## Related

- [ecommerce.md](ecommerce.md) shares "ecommerce seo". Store-wide product, category and variant rules.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "rate limits". Crawl planning and faceted URLs.
- [structured-data-implementation.md](structured-data-implementation.md) shares "shopify schema". Theme and app markup conflicts.
- [audit-procedure.md](audit-procedure.md) shares "store audit". Where a full crawl fits in an audit.
- [agent-standards-and-discovery.md](agent-standards-and-discovery.md) shares "web bot auth". Signed bot identity standards.
