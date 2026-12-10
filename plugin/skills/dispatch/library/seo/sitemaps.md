# Sitemaps, IndexNow and indexing notifications

How to audit or build XML sitemaps (standard, index, image, video, news), and when to use IndexNow, URL Inspection or the Indexing API to get URLs found.

Keywords: xml sitemap, sitemap index, sitemap.xml, lastmod, changefreq, priority, image sitemap, video sitemap, news sitemap, indexnow, indexing api, request indexing, url submission, bing, 사이트맵, XML 사이트맵, 사이트맵 인덱스, 색인 요청, 인덱스나우, 이미지 사이트맵, 뉴스 사이트맵

## What a sitemap does

A sitemap lists the URLs you want crawled and indexed. It helps discovery, especially for large, new or poorly linked sites, and it is one canonical signal among several. It does not force indexing and it does not raise rankings. Every URL in it should be one you would be happy to see in search results.

## Find every sitemap before calling it missing

1. Read every `Sitemap:` line in robots.txt. Fetch each one. A declared sitemap that returns 404, redirects to an error or is not XML is its own finding, kept separate from whether a working sitemap exists.
2. Try the common locations even when robots.txt declares something: `/sitemap.xml`, `/sitemap_index.xml`, `/sitemap-index.xml`, `/wp-sitemap.xml` (WordPress core), `/sitemap.xml.gz`.
3. Check the Sitemaps report in Search Console when available. It shows what was submitted, when it was last read, and errors.
4. Report "no sitemap found" only after all of these fail.
5. Gzipped sitemaps (`.xml.gz`) are fine. Inflate them before counting.
6. Follow a sitemap index one level down to its child sitemaps and read each one. An index that lists another index is not allowed and is not followed.

If you cannot fetch every child (rate limits, a large site), say how many were read and treat counts as lower bounds.

## Format rules

- UTF-8, XML, the sitemaps.org namespace `http://www.sitemaps.org/schemas/sitemap/0.9`.
- At most 50,000 URLs and 50 MB uncompressed per file. Split at whichever comes first and list the files in a sitemap index. An index may list up to 50,000 sitemaps.
- Absolute URLs, properly escaped (`&` becomes `&amp;`).
- URLs belong to the same host as the sitemap, unless the sitemap is declared in the other host's robots.txt or both hosts are verified in Search Console by the same owner.
- `<lastmod>` in W3C Datetime format, for example `2026-11-30` or `2026-11-30T14:05:00+00:00`.
- Google ignores `<priority>` and `<changefreq>`. They do no harm; flag them only as Info.
- Google uses `<lastmod>` only when it is consistently and verifiably accurate. It must reflect the last significant change of the main content, structured data or links, not a footer year or a rebuild timestamp.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.example.com/guides/choose-running-shoes/</loc>
    <lastmod>2026-11-02</lastmod>
  </url>
</urlset>
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://www.example.com/sitemap-pages.xml</loc>
    <lastmod>2026-11-02</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://www.example.com/sitemap-products-1.xml.gz</loc>
    <lastmod>2026-11-30</lastmod>
  </sitemap>
</sitemapindex>
```

## Audit checklist

Per file, record whether it loads, whether it parses, its URL count, its uncompressed size, and how many URLs carry `<lastmod>`.

| Check | Severity when it fails | Fix |
|---|---|---|
| File loads with 200 and parses as XML | Critical | Fix syntax or the server path |
| Over 50,000 URLs or over 50 MB uncompressed | Critical | Split behind an index |
| Index lists another index | High | Flatten to one level |
| Listed URLs return non-200 | High | Remove or fix them |
| Listed URLs carry `noindex` | High | Remove them, or remove the `noindex` if they should rank |
| Listed URLs redirect | Medium | List the final URL |
| Listed URLs are not their own canonical | Medium | List only canonical URLs |
| HTTP URLs on an HTTPS site, or the wrong host variant | Medium | List the canonical protocol and host |
| Duplicate URLs within or across files | Low | De-duplicate |
| Session IDs or tokens in listed URLs | Medium | Remove; never expose tokens |
| `<lastmod>` missing or invalid format | Low | Emit real dates |
| `<lastmod>` the same on nearly every URL, or newer than the real content change | Low | Emit real modification dates |
| `<priority>` or `<changefreq>` present | Info | Optional to remove |
| Stale `Sitemap:` line in robots.txt | Medium | Point it at the working file |

Spot-check a sample of URLs from each file for status code, canonical and robots tags. Do not status-check URLs whose values you redacted.

### Coverage comparison

Compare the sitemap URL set with the crawl and with analytics.

- In the crawl and indexable, but not in the sitemap. Missing pages; add them.
- In the sitemap, but not reachable by crawling. Orphans; link them. See [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md).
- In the sitemap, but 404, redirected or `noindex`. Stale entries; remove them.

Search Console's sitemap report gives submitted counts. Whether a given URL is indexed comes from URL Inspection or the Page indexing report filtered by sitemap, not from the submitted count.

## Organizing sitemaps

- Split by content type (pages, posts, products, categories, images, videos) so the Page indexing report filtered by sitemap shows which type has problems.
- Generate sitemaps from the same source as the canonical URLs, so they stay in step after URL changes.
- Regenerate on publish, update and delete. A sitemap that lags weeks behind defeats its purpose.
- Programmatic and location pages listed in bulk are still subject to quality rules. Thin pages swapped only by city name are doorway risk; see [programmatic-pages.md](programmatic-pages.md) and [content-quality-and-eeat.md](content-quality-and-eeat.md). Before listing many generated pages, check each type is safe at scale: integration pages with real setup docs, glossary entries with substantial definitions, product pages with unique specs, and real user profiles are usually fine. City-swap pages, "best tool for each industry" pages without industry-specific value, and competitor alternative pages without real comparison data are not.
- Hreflang can live in the sitemap with `xhtml:link` entries. See [international-and-hreflang.md](international-and-hreflang.md).

## Image, video and news sitemaps

Google documents three extensions, each with its own namespace and rules.

### Image

Namespace `http://www.google.com/schemas/sitemap-image/1.1`. Only `<image:image>` and `<image:loc>` remain in use, up to 1,000 images per `<url>`. Google deprecated `<image:caption>`, `<image:title>`, `<image:geo_location>` and `<image:license>` in 2022; flag them as Info. Use image sitemaps for images that crawlers would not find in the HTML, such as images loaded by script. More in [images-and-video.md](images-and-video.md).

### Video

Namespace `http://www.google.com/schemas/sitemap-video/1.1`. Each `<video:video>` needs `<video:thumbnail_loc>`, `<video:title>`, `<video:description>`, and either `<video:content_loc>` or `<video:player_loc>`. Google also accepts mRSS feeds. Several older tags (for example `<video:category>`, `<video:gallery_loc>`, `<video:price>`, `<video:tvshow>`) have been dropped from Google's docs; flag them as Info and recheck the current docs before giving a date.

### News

Namespace `http://www.google.com/schemas/sitemap-news/0.9`. List only articles published in the last two days. At most 1,000 `<news:news>` entries per file, on top of the general 50,000 URL and 50 MB limits. Each needs `<news:publication>` with `<news:name>` and `<news:language>`, plus `<news:publication_date>` and `<news:title>`. Submit through Search Console or robots.txt like any sitemap.

## Getting URLs discovered faster

| Tool | Engines | Use it for | Limits |
|---|---|---|---|
| Sitemap in robots.txt and Search Console | All major engines | Every site, the default | Google retired its sitemap ping endpoint in 2023, so submit or declare instead |
| URL Inspection, Request indexing | Google | A handful of important URLs after a fix | Small daily quota in the Search Console interface |
| Indexing API | Google | Only pages with `JobPosting`, or `BroadcastEvent` embedded in `VideoObject` | Default 200 publish requests a day per project. For other pages it gives no indexing benefit; never recommend it for ordinary pages |
| IndexNow | Bing, Yandex, Naver, Seznam, Yep and other participants (a source also lists Amazon; unverified) | Telling those engines about new, changed or deleted URLs at once | Not supported by Google |
| Bing Webmaster Tools URL submission | Bing | Manual or API submission | Quota per site set by Bing |

### IndexNow setup

1. Make a key of 8 to 128 characters using letters, digits and dashes, for example a 32-character hex string.
2. Host a text file whose body is exactly the key, at `https://www.example.com/<key>.txt`, or at another URL on the same host given as `keyLocation`. The most common setup error is a key file that does not match the key or is not reachable.
3. Submit one URL with a GET, or up to 10,000 URLs per POST, to `https://api.indexnow.org/indexnow` or to any participating engine's endpoint. Participants share submissions with each other.

```json
{
  "host": "www.example.com",
  "key": "4f8a2c1e9b7d4e3a8c6f1b2d5e7a9c0b",
  "keyLocation": "https://www.example.com/4f8a2c1e9b7d4e3a8c6f1b2d5e7a9c0b.txt",
  "urlList": [
    "https://www.example.com/products/blue-widget/",
    "https://www.example.com/products/red-widget/"
  ]
}
```

| Response | Meaning |
|---|---|
| 200 | Received |
| 202 | Received, key validation pending |
| 400 | Bad request format |
| 403 | Key not valid, or key file not found |
| 422 | URLs do not belong to the host, or key does not match the schema |
| 429 | Too many requests, slow down |

Submit only URLs that really changed. IndexNow speeds discovery; it does not guarantee indexing. Many CMS platforms and CDNs offer built-in IndexNow support.

Bing's index also feeds Microsoft Copilot answers, so Bing indexing matters for AI visibility there. See [ai-search-platforms.md](ai-search-platforms.md).

## Building a new sitemap

1. Decide the site's page types and which are indexable. Templates per site type are in [site-architecture.md](site-architecture.md).
2. List only canonical, indexable, 200 URLs of those types.
3. Split by type, and by count when a type passes 50,000 URLs or 50 MB.
4. Add real `<lastmod>` values from the content store.
5. Write the index, declare it in robots.txt, submit it in Search Console and Bing Webmaster Tools.
6. Document the structure for the owner: which file holds which type, how it is generated, and how often.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "indexing". Canonicals, status codes and robots rules the listed URLs must pass.
- [crawl-budget-facets-and-logs.md](crawl-budget-facets-and-logs.md) shares "orphan pages". Comparing sitemap, crawl and logs.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "sitemaps report". Reading Google's and Bing's reports.
- [images-and-video.md](images-and-video.md) shares "image sitemap". Image and video discovery.
- [international-and-hreflang.md](international-and-hreflang.md) shares "hreflang sitemap". Language alternates in sitemaps.
- [programmatic-pages.md](programmatic-pages.md) shares "pages at scale". Quality rules before listing generated pages.
- [ai-search-platforms.md](ai-search-platforms.md) shares "bing index". Why Bing indexing feeds Copilot.
