# Ecommerce SEO

How to audit and improve online stores: product and category pages, product markup and merchant listings, variants, facets and pagination, catalog-wide copy fixes in safe batches, shopping-results research, and readiness for agent-led checkout.

Keywords: ecommerce seo, online store seo, product page seo, category page seo, product schema, merchant listings, google merchant center, product feed, product variants, faceted navigation, pagination, catalog refresh, product descriptions, google shopping, agentic commerce, universal commerce protocol, 이커머스 SEO, 쇼핑몰 SEO, 상품 페이지, 카테고리 페이지, 상품 상세, 상품 구조화 데이터, 머천트 센터, 상품 피드

## When to open this file

For any store or product page. Store structure and the strategy template are in [strategy-and-planning.md](strategy-and-planning.md#online-stores); product markup properties in [structured-data-types.md](structured-data-types.md#product-offer-and-merchant-details); Shopify specifics in [shopify.md](shopify.md); product images in [images-and-video.md](images-and-video.md).

## Defaults when nobody can be asked

- Page is not a product page. Run the store-level checks (structure, categories, facets, feeds, agent checkout) and ask for one product URL per template.
- Catalog edits are proposals. Back up current values, show three before-and-after samples, then apply in batches of 20 to 25 with a yes for each batch. Never touch price, stock, variants or publish status.
- Paid marketplace data: estimate the cost and ask first; without approval, do the on-page work only and say so.
- Product facts (sizes, materials, compatibility, certifications, origin) come only from the product data or the owner. When missing, write around them and flag them.

## Product page checklist

| Area | Check |
|---|---|
| Title tag | Product name, the deciding attribute, brand: `[Product] [key attribute] \| [Brand]`. Unique per product; variants do not repeat the parent's title. Length guidance in [on-page.md](on-page.md). |
| Description meta | Product, main benefit, and a reason to click (price from, free shipping, stock), written per product, not templated across the catalog. |
| Headings | One H1 with the product name; H2s for features, specifications, reviews, related products. |
| Copy | Unique, not the maker's text. First sentence says what it is and who it is for, then specifics: dimensions, compatibility, what is in the box, how long it lasts, then what genuinely sets it apart. A short floor (a few real sentences, roughly 200 words for considered purchases) is a guide, not a rule. A specs table, not only prose. |
| Images | Several angles (hero, detail, in use), descriptive alt text naming the product and its distinguishing feature, descriptive file names, modern served formats, at least 50,000 pixels (width times height) for merchant listings and larger in practice. See [images-and-video.md](images-and-video.md). |
| Reviews | Real customer reviews shown on the page, with answers to recurring questions. |
| Links | Breadcrumbs home to category to subcategory to product, related and complementary products, a link back to the category. |
| Technical | Self-canonical (variants handled as below), indexable, fast hero image (it is usually the `LCP` element), works on mobile, product markup in the server HTML. |

Scoring if wanted (our heuristic): markup completeness 25, images 20, content 20, title and description 15, internal links 10, technical 10.

## Category pages

Categories usually carry the broad, high-volume queries. Give each a short unique introduction (often above the grid) and, where useful, a buying-guide section below it, featured products, and links to subcategories. Keep filters usable without creating endless indexable URLs (below). Mark up with `CollectionPage` or `ItemList` and `BreadcrumbList`, never `Product` rich-result markup for a list. Template copy that swaps only the category name is thin.

## Product markup and merchant listings

Google's merchant listing feature needs `name`, `image` and `offers` (an `Offer`, not `AggregateOffer`), with `price` and `priceCurrency`. One source reports merchant listings require a price above zero (unverified); free items fit product snippets instead. Recommended: `availability`, `itemCondition`, `brand`, `sku`, `gtin` or `mpn`, variant attributes (`color`, `size`, `material`), `shippingDetails`, `hasMerchantReturnPolicy`, `aggregateRating` and `review` from real visible reviews. Shipping and return policies can also be set once at organization level or in Search Console without a Merchant Center account.

Validation rules: price as a number without symbols, availability as the full enumeration URL, currency as an ISO 4217 code, a non-empty brand name, sale windows with `validFrom` plus `validThrough` or `priceValidUntil`, and no fake or undisclosed incentivised reviews.

Completeness ladder for reporting: required fields 50, plus rating 65, plus identifiers (`sku`, `gtin`, `mpn`) 75, plus shipping 85, plus returns 90, plus several real reviews 100.

Store platforms usually emit product markup already. Check the rendered page before adding a second, conflicting block. Many headless and app-based stores inject it with scripts; Google says script-built product markup is crawled less reliably for fast-changing price and stock, so prefer the server HTML. Full examples in [structured-data-examples.md](structured-data-examples.md#product-page-with-shipping-and-returns).

Free listings. Products can appear in Google's shopping surfaces without ads through Merchant Center (feed) or through markup on crawlable product pages. The Merchant API is the current integration route (the older Content API for Shopping has been retired; exact dates reported as 2026, unverified). Keep feed, markup and page in agreement on price and stock; mismatches cause disapprovals.

AI-generated product content. Merchant Center requires AI-generated product images to carry the IPTC `DigitalSourceType` value `trainedAlgorithmicMedia`, and AI-generated titles and descriptions to be identified in the feed. See [images-and-video.md](images-and-video.md#ai-generated-images).

## Variants

Choose one approach and apply it consistently:

- One URL per variant (for example a `?variant=` or `?color=` parameter or a path), each with its own price, stock, image and self-canonical, grouped with `ProductGroup` and `hasVariant`. Best when people search for specific variants ("black trail shoe size 270").
- One page with a selector, the parent as canonical, and variant offers listed. Simpler when variants differ only trivially.

Never let variant URLs carry duplicate titles and descriptions with no canonical decision. Close variants that are out of stock should stay live with availability updated rather than return 404s while they may return.

## Facets, filters and pagination

- Decide which filter combinations deserve their own indexable page (those with real search demand, such as brand plus category or a popular colour), and give those clean URLs, unique titles and copy. Keep the rest out of the index and, on large sites, out of the crawl (see [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md)).
- Paginated category pages each get a self-referencing canonical, not a canonical to page one. Google ignores `rel="next"` and `rel="prev"`. Make sure every product is reachable through plain links, not only through infinite scroll or a "load more" button that never creates URLs.
- Sorting and view parameters are never indexable.

## Out-of-stock and discontinued products

- Temporarily out of stock: keep the page, mark `availability` as `OutOfStock` or `BackOrder`, show alternatives and a back-in-stock option.
- Permanently discontinued with a clear successor: 301 to the successor or the closest category.
- Discontinued with nothing close and no links or traffic: 410 or 404. If it still earns links or searches, keep an informational page with alternatives.

## Catalog-wide copy fixes

For stores with hundreds of products, fix the catalog in a controlled pass.

1. Score every product on four fields, pass or fail with a reason: title (says what it is in plain words, not a bare SKU or keyword pile, under about 70 characters), description (what it is, what it fits, what is included, what is different, in real sentences), image alt text (present on every image, describing the image, not the title pasted in), and search title and description (present, unique, within length, different from the product title). Also flag clusters of duplicate descriptions.
2. Show the size of the problem before writing anything, for example: "412 products: 318 missing search descriptions, 287 missing or duplicate alt text, 201 descriptions under 40 words, 94 duplicate descriptions in 11 clusters, 38 titles that are bare SKUs, 41 complete."
3. Order fixes by revenue or units sold over the last 90 days, not by score, and say so.
4. Agree the pattern on three full before-and-after examples.
5. Save the original values to a backup file before the first write.
6. Apply in batches of 20 to 25, each approved, each listing what changes, what is untouched (prices, stock, variants, collections, publish status) and how to reverse it.
7. Stop at the first surprise (a failed write, or a value that comes back different) and report.
8. Report per batch: applied, skipped, failed, by product name.

Without platform access, work from the product export and return a corrected file for import; ask the owner to check the first few rows before importing everything.

Example rewrite:

```text
Bad title:   HVAC-FLT-2025-B
Bad title:   Best Premium High Quality Air Filter Furnace AC HVAC MERV 13 Cheap
Good title:  MERV 13 Pleated Furnace Filter, 20x25x1, 6-Pack
Good alt:    White pleated furnace filter, front view, showing the 20x25x1 size
             printed on the cardboard frame
```

## Shopping results research

With a shopping or marketplace data source (paid; estimate the cost and ask first):

- Pricing: minimum, maximum, median and quartiles for a query, outliers beyond two standard deviations, and whether price tracks rating.
- Sellers: top sellers by listing count, merchant ratings, free-shipping share, new against established sellers.
- Listing quality: title patterns in the leading listings, typical rating and review count, image count, availability mix.
- Cross-marketplace view (search engine shopping against a large marketplace): average price, median rating, review counts, top seller share, free shipping.

Organic and shopping gaps:

| Gap | Meaning | Action |
|---|---|---|
| Organic only | Ranks organically, absent from shopping results | Set up or fix the Merchant Center feed |
| Shopping only | Visible in shopping, weak organically | Build category copy, buying guides, comparisons |
| Both | Visible in both | Keep price and data consistent, enrich markup |
| Neither | Not visible | Low priority unless demand is high |

## Agent-led checkout

AI assistants are starting to browse and buy for users. Three layers matter: clean product data (feed and markup), an agent-usable site (see [agent-readiness.md](agent-readiness.md)), and, optionally, a commerce protocol.

- The Universal Commerce Protocol is an open standard Google started with large retailers, platforms and payment companies, letting agents discover a merchant's capabilities and check out without custom integrations; the merchant stays merchant of record. A store declares a profile at `/.well-known/ucp` listing services and capabilities (for example checkout, fulfilment, discounts) with date-based spec versions, not "1.0". Google runs a reference implementation for buying in AI Mode and uses a waitlist (details as of 2026, unverified; check the current spec and Google's merchant guide before advising).
- Agent payment protocols and competing checkout protocols (from OpenAI with Stripe, and others) exist; Shopify stores largely get support through the platform. See [agent-standards-and-discovery.md](agent-standards-and-discovery.md#agentic-commerce-pointer).
- Audit posture: for stores already on Merchant Center, a missing profile is an opportunity, not a failure; stores without Merchant Center should fix feeds first; informational sites can ignore it. Check that a declared profile resolves to valid JSON, lists real capabilities, uses a date version and points to working HTTPS endpoints.

## Report shape

```text
Ecommerce review: [URL or store]
Overall score and the six product-page scores
Product markup status, with a corrected block built from verified facts
Category, facet and pagination findings
Variant handling
Catalog scan summary and the batch plan, if requested
Shopping research, if data was available (source and date)
Agent checkout readiness
Top fixes, Critical to Low
Not checked, and why
```

## Related

- [strategy-and-planning.md](strategy-and-planning.md) shares "ecommerce seo". The store strategy template.
- [shopify.md](shopify.md) shares "shopify". Platform specifics and full-store crawls.
- [structured-data-types.md](structured-data-types.md) shares "product schema". Product and offer properties.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "faceted navigation". Controlling filter URLs.
- [images-and-video.md](images-and-video.md) shares "product images". Image rules and AI image labels.
- [agent-readiness.md](agent-readiness.md) shares "agentic commerce". Making the store usable by agents.
- [commerce and consumer brands](../marketing-copy/industry-commerce-and-consumer.md) shares "online store". Marketing for stores.
