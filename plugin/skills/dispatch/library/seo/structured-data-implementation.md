# Structured data implementation

How to place, connect and ship JSON-LD: where the script goes, one block or `@graph`, stable `@id` values, site-wide against per-page markup, server against script injection, and the routes for common frameworks and CMSs.

Keywords: json-ld implementation, @graph, @id, entity linking, schema placement, server-side rendering, google tag manager schema, next.js json-ld, nuxt, wordpress schema plugin, shopify schema, webflow schema, schema at scale, schema conflicts, 구조화 데이터 구현, 스키마 삽입, 서버 사이드 렌더링, 태그 매니저, 워드프레스 플러그인, 엔티티 연결

## Defaults when nobody can be asked

- Format: JSON-LD. Google supports JSON-LD, Microdata and RDFa and recommends JSON-LD. Keep Microdata only where a long forum thread would otherwise repeat big text blocks.
- Placement: a `<script type="application/ld+json">` in the `<head>` of the server HTML. The end of `<body>` also works.
- Shape: one block per page with a `@graph` holding every entity, each with an `@id`.
- Access: assume template access. If the team can only use a plugin or tag manager, give that route and its limits.

## One block or several

Several `<script>` blocks on a page are fine, and so is one block with `@graph`. Pick `@graph` when entities refer to each other (an article, its author, its publisher, its breadcrumbs), because references by `@id` keep one copy of each entity. Separate blocks suit independent pieces injected by different systems, as long as they do not describe the same thing twice.

A `@graph` container is not an entity. It needs no `@type`, and the entities inside inherit the document's `@context`.

## Stable @id values

An `@id` is a URL-shaped name for an entity, not a page that must exist. Use the canonical URL plus a fragment, and keep it identical everywhere:

| Entity | `@id` |
|---|---|
| The organization | `https://example.com/#organization` |
| The website | `https://example.com/#website` |
| A page | `https://example.com/blog/post/#webpage` |
| An article | `https://example.com/blog/post/#article` |
| An author | `https://example.com/authors/jane/#person` |
| Breadcrumbs | `https://example.com/blog/post/#breadcrumb` |
| A location | `https://example.com/locations/seoul/#localbusiness` |

Then reference: `"publisher": {"@id": "https://example.com/#organization"}`. Describe the organization fully on the home page (and optionally on about and contact); elsewhere a reference is enough. When `LocalBusiness` and `Organization` describe one company, give both the same `@id` or make the local business a `parentOrganization` reference, never two unrelated entities.

## Site-wide and per-page

| Scope | What | Where |
|---|---|---|
| Site-wide | `Organization` (full on home, referenced elsewhere) | Layout template |
| Home page | `WebSite` for the site name | Home template |
| Per page | The main entity: `BlogPosting`, `Product`, `Event`, `JobPosting`, `ProfilePage` | Page template, filled from the page's own fields |
| Per page | `BreadcrumbList` matching visible breadcrumbs | Every non-home page that shows them |

Never emit page-level types site-wide: a `Product` or `Review` in the global header puts the wrong entity on every page.

## Server HTML or scripts

Google renders JavaScript and reads JSON-LD added by scripts, including through a tag manager. Limits:

- Rendering is a second pass that can lag, so changes appear later.
- For `Product` and `Offer`, Google says script-built markup makes Shopping crawls less frequent and less reliable for fast-changing price and stock. Put them in the server HTML.
- Other parsers (Bing, social cards, AI crawlers, feed readers) often do not run scripts and miss injected markup.
- Tag manager injection is a last resort: it fires late, depends on consent settings, and is invisible to anyone reading the template.

So: server-render where possible; if markup must come from a script, check the rendered HTML with URL Inspection or the Rich Results Test. Rendering in general is in [javascript-rendering.md](javascript-rendering.md).

## Generating the JSON safely

- Build an object and serialize it (`JSON.stringify`, `json.dumps`). Never concatenate strings; one unescaped quote breaks the whole block.
- Escape `<` in the output (`<`) so a value containing `</script>` cannot close the tag. This also stops markup injection from user content.
- Fill values from the same fields the page renders, so markup cannot drift from the visible content.
- Leave a property out when its value is empty or unknown. Never ship `""`, `"N/A"`, brackets or sample values.
- Dates from the CMS in ISO 8601 with time zone; prices as plain numbers; enumerations as full URLs.

## Framework routes

Next.js (App Router). Render the script in the page or layout component. It is server-rendered by default.

```tsx
// app/products/[slug]/page.tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: product.currency,
      availability: `https://schema.org/${product.inStock ? "InStock" : "OutOfStock"}`,
      url: `https://example.com/products/${slug}`,
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* page content */}
    </>
  );
}
```

`params` is a promise in recent Next.js versions; in older ones it is a plain object. In the Pages Router, put the same script inside `next/head` or the page body.

Other stacks:

| Stack | Route |
|---|---|
| Nuxt | `useHead({ script: [{ type: "application/ld+json", innerHTML: JSON.stringify(data) }] })`, server-rendered |
| Astro, SvelteKit, Remix | Render the script tag in the page or layout; all render on the server by default |
| React single-page app | Server-render or prerender the pages that need markup; a head manager alone only adds it after scripts run |
| Static sites (Hugo, Jekyll, Eleventy) | A partial or include that reads front matter and outputs JSON-LD |
| Custom CMS | A server template that pulls real field values |

CMS routes:

| CMS | What happens | Watch for |
|---|---|---|
| WordPress | SEO plugins (Yoast, Rank Math, others) emit `Organization`, `WebSite`, `Article` and breadcrumbs in one graph; custom types through their schema blocks or code | Theme or a second plugin emitting the same types; turn the duplicates off |
| Shopify | Themes emit `Product` (often with offers) and sometimes `Organization` | Apps adding a second `Product`; check variants and that price matches; see [shopify.md](shopify.md) |
| Webflow | Custom code per page, or CMS fields bound into an embed | Static embeds that never update with the CMS item |
| Wix, Squarespace | Built-in basics plus a custom markup field | Limited control; check the rendered output |

## Scale and maintenance

- For templates with thousands of pages, generate markup from the data source, validate a sample of every template with the Rich Results Test, and watch the Search Console enhancement reports after release (see [programmatic-pages.md](programmatic-pages.md)).
- Run a JSON parse and a required-property check in the build or CI for each template's output.
- When content changes (price, stock, event date, job closed), the markup must change in the same deploy.
- Recheck after theme, plugin or framework upgrades; duplicates often appear then.
- After deploy, inspect a few live URLs, request indexing for key ones, and expect reports to move over days to weeks.

## Common mistakes

- Two systems emitting the same `Product` or `Organization` with different values.
- Markup added through a tag manager for prices that change daily.
- Hard-coded JSON in a template that stops matching the page after an edit.
- `@id` values that change between pages, so entities never join up.
- Relative URLs in `@id`, `url`, `image` or `item`.

## Related

- [structured-data.md](structured-data.md) shares "json-ld". Picking types, auditing and validating.
- [structured-data-types.md](structured-data-types.md) shares "required properties". What each type needs.
- [structured-data-examples.md](structured-data-examples.md) shares "@graph". Complete examples to adapt.
- [javascript-rendering.md](javascript-rendering.md) shares "server-side rendering". How rendering affects what Google sees.
- [programmatic-pages.md](programmatic-pages.md) shares "schema at scale". Templates over many pages.
- [shopify.md](shopify.md) shares "shopify schema". Theme and app markup on Shopify.
