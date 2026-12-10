# International SEO and hreflang

How to set up and audit sites that serve several languages or countries: URL structure, hreflang codes and placement, canonical alignment, international sitemaps, translation quality, content parity between versions, and local formats and culture.

Keywords: international seo, hreflang, x-default, multilingual seo, multiregional, language codes, region codes, cctld, subdirectory, subdomain, locale, localization, translation, machine translation, content parity, locale formats, cultural adaptation, geotargeting, 다국어 SEO, 해외 SEO, 국제 SEO, 언어 코드, 현지화, 번역, 기계 번역, 지역 타기팅, 다국어 사이트

## When to open this file

Only when the site serves more than one language or country, or plans to. Migrations that move language versions are in [migrations-and-redesigns.md](migrations-and-redesigns.md); market-entry strategy beyond search lives in the `marketing-copy` card ([international go-to-market](../marketing-copy/positioning-international-gtm.md)).

## Defaults when nobody can be asked

- Structure: subdirectories on one domain (`/ko/`, `/en-gb/`).
- Annotation: hreflang in the HTML head for small sites, in the XML sitemap from about 20 locales or tens of thousands of pages.
- Fallback: `x-default` on the root or the language selector when one exists.
- Translation: machine drafts are acceptable only after a fluent human review; until then, do not publish the version.
- Scope: annotate every page that has a real equivalent; do not invent equivalents.

## URL structure

| Option | Example | For | Against |
|---|---|---|---|
| Country domain | `example.de` | Strongest country signal, local trust | Separate authority per domain, cost, legal and registration rules |
| Subdirectory | `example.com/de/` | One domain's authority, easy to run | Weaker country signal than a country domain |
| Subdomain | `de.example.com` | Separate hosting possible | Treated much like a subdirectory by Google, more set-up |
| Parameter | `example.com?lang=de` | None worth having | Google advises against it |

Google treats subdomains and subdirectories much the same. Whatever you pick, every language version needs its own URL. Do not serve different languages at one URL by IP or browser language (locale-adaptive pages): Googlebot mostly crawls from the United States without an `Accept-Language` header, so it would see one version only. Do not force-redirect visitors by IP either; offer a banner or selector instead.

Give the root a role. Either make `/` the `x-default` selector or redirect it, and put every language under its own prefix. Without that, `/` looks like a separate page competing with the others. In frameworks, keep the locale in the URL (for example next-intl's `localePrefix: "always"`); a "never" mode hides the locale and drops alternates.

Signals Google uses for a page's audience: hreflang, the country domain, local addresses and phone numbers, local language and currency, links from local sites, and the business profile. The Search Console International Targeting report and manual country setting were removed in 2022, so there is nothing to set there. Google ignores `<meta name="geo...">` tags and HTML `lang` for choosing the language; it reads the visible content. Bing treats hreflang as a weak signal and leans on the `content-language` meta or header, `<html lang>`, the domain and server location, so set `<html lang>` correctly on every version and consider the `content-language` meta for Bing.

## Hreflang rules

1. Each version lists every version in the set, itself included.
2. Links are reciprocal. If page A names page B, B must name A, or Google may ignore the pair.
3. Use only canonical URLs. A page whose canonical points elsewhere has its hreflang ignored, and every URL in the set must be the exact canonical form (protocol, host, trailing slash).
4. Codes: language in ISO 639-1 (`en`, `ko`, `ja`), optionally a script in ISO 15924 (`zh-Hant`, `zh-Hans`), optionally a region in ISO 3166-1 alpha-2 (`en-GB`, `pt-BR`). Format `language-Script-REGION`; case does not matter to Google but this form is conventional.
5. A region alone is invalid (`be` is the Belarusian language, not Belgium).
6. `x-default` is optional. Use it for a fallback page (selector or default version) when one is useful. Its absence is a recommendation, not a broken set. One per set, included on every version.
7. All three placements (HTML, HTTP header, sitemap) are equivalent. Using two is allowed but adds nothing; if they disagree on a language-region pair, Google drops that pair.
8. Hreflang is a hint. It helps Google swap in the right version; it does not force each version to be indexed.

Common errors and their weight:

| Error | Severity | Fix |
|---|---|---|
| No return link | Critical | Add the reciprocal entry on every version |
| Version missing itself | High | Add the self-reference |
| Hreflang URL not the canonical, or canonical pointing to another language | High | Self-canonical per language; list only canonicals |
| `en-UK` (should be `en-GB`), `jp` (should be `ja`), `eng` (three-letter code), `es-LA`, `EU` as a region | High | Valid ISO codes |
| `es-419` | Medium | Not supported by Google's hreflang; list the countries |
| Links to redirected, 404 or `noindex` URLs | High | Point to live, indexable canonicals |
| Mixed http and https, or slash and no slash | Medium | One exact form everywhere |
| No `x-default` where a selector exists | Low | Add it |
| HTML and sitemap both present and inconsistent | Medium | Pick one source of truth |

Focus. On very large sites, annotation everywhere can be hard to maintain. Google's advice has been to prioritise pages where people land on the wrong language version, such as home and top category pages, then extend.

## Placement

HTML head, for each version:

```html
<link rel="alternate" hreflang="ko" href="https://example.com/ko/pricing/" />
<link rel="alternate" hreflang="en-US" href="https://example.com/en-us/pricing/" />
<link rel="alternate" hreflang="en-GB" href="https://example.com/en-gb/pricing/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/pricing/" />
```

HTTP header, for PDFs and other non-HTML files:

```text
Link: <https://example.com/ko/guide.pdf>; rel="alternate"; hreflang="ko",
      <https://example.com/en/guide.pdf>; rel="alternate"; hreflang="en"
```

XML sitemap, the scalable route and the easiest for cross-domain sets:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://example.com/ko/pricing/</loc>
    <xhtml:link rel="alternate" hreflang="ko" href="https://example.com/ko/pricing/"/>
    <xhtml:link rel="alternate" hreflang="en-US" href="https://example.com/en-us/pricing/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/pricing/"/>
  </url>
  <url>
    <loc>https://example.com/en-us/pricing/</loc>
    <xhtml:link rel="alternate" hreflang="ko" href="https://example.com/ko/pricing/"/>
    <xhtml:link rel="alternate" hreflang="en-US" href="https://example.com/en-us/pricing/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/pricing/"/>
  </url>
</urlset>
```

Sitemap notes:

- Declare the `xhtml` namespace. Every version gets its own `<url>` with the full set.
- Limits are 50,000 `<loc>` URLs or 50 MB uncompressed per file; the alternates do not count toward the URL limit but do count toward size. With about 20 alternates per entry, plan roughly 2,000 to 5,000 URLs per file.
- Split files by content type, not by locale, so each file holds complete sets.
- Submit the sitemap index in Search Console and list it in robots.txt. Cross-domain sets need each domain verified, or a sitemap hosted under a verified property.
- Some framework sitemap helpers omit the self-reference (Next.js `alternates.languages` needs the page's own language listed explicitly).

More on sitemaps in [sitemaps.md](sitemaps.md).

## Canonicals across languages

- Each translated page is canonical to itself. Never canonical one language to another to hide thin translations.
- Same-language regional pages that are identical or nearly so (`example.de/` and `example.com/de/`, or `en-US` and `en-GB` with no real difference) may be folded: pick a preferred canonical inside the hreflang set and keep annotations consistent. Google may fold near-identical versions itself and show one. If they must rank separately, make real differences (prices, currency, shipping, legal text, examples).
- Paginated pages in every locale keep their own self-canonicals; `rel="next"` and `rel="prev"` have been ignored since 2019.

## Translation quality

- Google's spam policies count automated transformation, including translation, used to mass-produce low-value pages as scaled content abuse. Google removed its old advice to block auto-translated pages in 2025 and now judges translated content on its value to users, AI-translated included. Quality and intent decide, not the method.
- Acceptable: machine translation reviewed and corrected by a fluent speaker; pages honestly labelled as machine-translated where that serves users.
- Translate the whole page. Translating only the navigation and boilerplate while the body stays in one language is a poor experience, and Google treats localized pages as duplicates only when the main content is untranslated.
- Low-value locale pages can weigh on the whole site through helpfulness signals. The best fix is not to publish a version you cannot make useful. For versions already live, improve them, or remove them from the hreflang set and keep them out of the index. Sources disagree on `noindex` here: it keeps pages out of the index but still costs crawling, so prefer not publishing or removing; use `noindex` as a stopgap.

Signals of unreviewed machine translation to report:

| Signal | Severity |
|---|---|
| Versions whose body is identical apart from the chrome (the body was never translated) | Critical |
| `<html lang>` that does not match the body language, or `lang` missing | High |
| Untrimmed translated descriptions far over normal length | Medium |
| `inLanguage` in structured data missing or wrong | Medium |
| Untranslated product names, wrong grammatical agreement, invented terms | Low, needs a fluent reviewer |
| A third-party translate widget providing the only "translation" | High; it produces no indexable translated page |

Do not flag clearly labelled machine-translated fallbacks or interface strings.

## Content parity between versions

For each page that exists in several languages, compare:

| Dimension | Acceptable variance | Severity if failing |
|---|---|---|
| Page exists in every declared language | None missing | High |
| Section count (H2 and H3) | Within one | Medium |
| Question items | Within two | Medium |
| Images, with localized alt text | Same | Medium |
| Charts and diagrams | Same | Low |
| Length, against the expected ratio | Within about 30 percent | Low |
| Structured data present and localized | Same types and key properties | High |
| Title localized with the local-language keyword | Localized | High |
| Description localized and sensible length | Localized | Medium |

Typical length against English (rough working ratios, not rules): German about 1.25 to 1.35 times, French and Spanish 1.15 to 1.25, Italian and Portuguese 1.15 to 1.25, Dutch 1.1 to 1.2, Japanese 0.75 to 0.9, Korean 0.8 to 0.9, Chinese 0.7 to 0.8. A German page shorter than the English is probably missing content; a much longer Japanese page is probably padded.

Freshness: compare modified dates or content hashes against the source. Within a week of the source update is fresh, 8 to 30 days aging (low priority), 31 to 90 stale (medium), over 90 outdated (high).

An optional parity score out of 100: page existence 30, title, description and markup 30, structure (sections, images, questions) 25, freshness 15. Read 90 and above as excellent, 70 to 89 good, 50 to 69 significant gaps, under 50 major failures. Present it as a page-by-language matrix.

Keyword research must be done per market in the local language; a translated keyword list misses how people actually search there (see [keyword-research-and-clustering.md](keyword-research-and-clustering.md)).

## Local formats

| Locale | Number | Date | Currency |
|---|---|---|---|
| en-US | 1,234.56 | 04/14/2026 | $1,234.56 |
| en-GB | 1,234.56 | 14/04/2026 | £1,234.56 |
| de-DE, de-AT | 1.234,56 | 14.04.2026 | 1.234,56 € |
| de-CH | 1'234.56 | 14.04.2026 | CHF 1'234.56 |
| fr-FR, fr-CA | 1 234,56 | 14/04/2026 | 1 234,56 € (CAD in Canada) |
| es-ES | 1.234,56 | 14/04/2026 | 1.234,56 € |
| es-MX | 1,234.56 | 14/04/2026 | $1,234.56 (MXN) |
| pt-BR | 1.234,56 | 14/04/2026 | R$ 1.234,56 |
| it-IT, nl-NL | 1.234,56 | 14/04/2026 (it), 14-04-2026 (nl) | 1.234,56 € (it), € 1.234,56 (nl) |
| ja-JP | 1,234 | 2026/04/14 or 2026年4月14日 | ¥1,234 (no decimals) |
| ko-KR | 1,234 | 2026. 4. 14. or 2026년 4월 14일 | ₩1,234 or 1,234원 |
| zh-CN | 1,234.56 | 2026年4月14日 | ¥1,234.56 |

Addresses follow local order (United States: street, city, state, ZIP; United Kingdom: street, city, postcode; Germany: street and number, postcode then city; Japan and Korea: postal code, then region down to street). Phone numbers in international form with the country code (+82, +81, +49). For locales not listed, take formats from the Unicode CLDR data. Check prices, statistics, dates in posts and footers, and phone numbers on every version; a US-format price on a German page signals poor localization.

## Culture

Beyond words, check that calls to action, trust signals and legal pages fit each market. Flag mismatches at Medium.

| Market | Tone and calls to action | Trust and legal |
|---|---|---|
| German-speaking (DE, AT, CH) | Formal "Sie"; restrained, indirect calls to action ("Jetzt entdecken" over a hard "buy now"); little wordplay | Certifications (TÜV, ISO), clear privacy; an Impressum is legally required; GDPR (`DSGVO` in German); right of withdrawal |
| French-speaking (FR, BE, CA, CH) | "Vous" by default; polished phrasing | Legal notices page (mentions légales), CNIL data rules, terms of sale (CGV); "made in France" and press mentions carry weight |
| Spanish-speaking | Formality varies by country; warmer, personal tone | Spain's data protection law; each Latin American country has its own rules; community proof works well |
| Japanese | Very polite register (keigo) in business; soft calls to action such as inviting an inquiry | Company history, certifications, institutional endorsements; the personal information act (APPI) and the specified commercial transactions act disclosures |
| Korean | Polite endings (합니다 or 해요체 by brand); clear, benefit-led calls to action | Business registration details in the footer are expected for online sellers; personal information protection law; local review platforms and portals |

For any other market: check formality levels, text direction (Arabic, Hebrew, Persian and Urdu run right to left), CLDR formats, privacy and consumer law, expansion or contraction of text in buttons and headings, local payment methods, and colour associations. Replace references that do not travel: foreign retailers as examples, foreign statistics, the wrong jurisdiction's law (a US privacy act cited on a German page), and imperial units on metric pages.

## Region-specific search features

Google documents search units that exist only in some regions (for example aggregator and supplier units in the European Economic Area under its digital markets rules, and some units in Türkiye and South Africa). One source reports these docs were expanded in late 2026 (unverified). If the site serves those markets, note whether it is an aggregator or a direct supplier and point to Google's regional documentation, so the owner expects a different results layout there. These are eligibility programs, not ranking signals.

## Audit procedure

1. List the versions: structure, languages, regions, and how the site picks a version for a visitor.
2. Crawl each version; collect canonicals, hreflang from HTML, headers and sitemaps, and `<html lang>`.
3. Check every set for self-reference, return links, codes, canonical match, live indexable targets and one consistent URL form.
4. Check the root and `x-default`, and any IP or browser-language redirects.
5. Run the parity matrix on the main templates and the top pages.
6. Check translation quality signals and local formats; have a fluent speaker sample each language.
7. In Search Console, compare clicks by country and language, and look for the wrong version ranking in a market.
8. Report per language: the set status table (language, URL, self-reference, return links, `x-default`, status), parity scores, fixes in priority order, and generated corrected tags or sitemap entries.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "canonical". Canonical rules the hreflang set relies on.
- [sitemaps.md](sitemaps.md) shares "hreflang sitemap". Building and splitting sitemaps.
- [url-design.md](url-design.md) shares "subdirectory". URL patterns for locales.
- [ai-writing-and-readability.md](ai-writing-and-readability.md) shares "machine translation". Scaled content risks.
- [ai-search-multilingual-and-commerce.md](ai-search-multilingual-and-commerce.md) shares "multilingual". Language versions in AI answers.
- [migrations-and-redesigns.md](migrations-and-redesigns.md) shares "hreflang". Updating alternates during a move.
- [multilingual editing](../plain-writing/multilingual-editing.md) shares "translation". Editing translated prose.
