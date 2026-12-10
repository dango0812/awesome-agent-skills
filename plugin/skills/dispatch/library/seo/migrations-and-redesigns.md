# Migrations, redesigns and URL moves

How to change platform, domain, URL structure, protocol or design without losing search traffic: the inventory, the redirect map, launch day checks and the weeks after.

Keywords: site migration, seo migration, platform migration, domain change, domain move, redesign, replatform, cms migration, redirect map, 301 redirects, change of address, http to https, url restructure, launch checklist, 사이트 이전, 도메인 변경, 리뉴얼, 리디자인, 플랫폼 이전, 리디렉션 맵, 301 리디렉션

## The rule behind every migration

A migration is a search event. Most traffic lost after one comes from changed URLs without redirects, lost titles, descriptions, structured data or content, broken internal links, and a staging `noindex` or robots.txt block that went live. The new platform itself is rarely the cause. The safest migration changes one thing at a time; changing platform, URLs, design and content in one release makes any drop impossible to diagnose.

## Types and their extra steps

| Type | Extra steps |
|---|---|
| Platform or CMS change, same URLs | Check that every URL, template field, redirect rule and structured data block survives the import |
| URL restructure on the same domain | Full one-to-one redirect map |
| Domain change | Redirect map plus Search Console's Change of Address tool, keep both properties verified |
| HTTP to HTTPS | Sitewide 301s, HSTS after things are stable, update canonicals, sitemaps, hreflang and internal links |
| Redesign, same URLs | Content, headings, internal links and structured data must not shrink; check rendering and speed |
| Merging sites or sections | Map each old page to its best equivalent; merge content rather than redirecting to a generic page |
| Subdomain to subfolder (or back) | Treat as a URL restructure; see the proxy notes in [site-architecture.md](site-architecture.md) |

## Before launch

1. Crawl the current site and save every URL with status, title, meta description, canonical, H1, robots directives, hreflang and structured data. Keep the raw export as the baseline.
2. Pull the pages that matter from Search Console and analytics: top pages by clicks, impressions, conversions and revenue, plus pages with external backlinks. They get the most care.
3. Keep URLs where you can. If they must change, map every old URL to its new one.
4. Check what the import carries. Many CMS imports move content but not routes, metadata, redirects, image alt text or structured data. Plan to rebuild what is missing.
5. Build the redirect map: one-to-one permanent redirects from each old URL to its closest new equivalent.
   - Tier 1, pages with external backlinks. Tier 2, pages with organic traffic. Tier 3, everything else, which still gets a redirect.
   - Never redirect everything to the homepage; Google treats that as a soft 404.
   - Pages with no equivalent return 404 or 410 unless they hold links worth keeping.
   - Collapse existing redirect chains so every old URL reaches its final target in one hop.
   - Include old redirects from earlier migrations; they still carry links.
6. Test on staging. Staging must be protected by authentication, not only by robots.txt or `noindex`. Crawl staging and compare with the baseline: titles, descriptions, canonicals, headings, structured data, internal links, word counts, status codes.
7. Test the redirect map on staging with a script that requests each old URL and checks the final URL and hop count.
8. Plan the removal of every staging guard (password, `noindex`, `Disallow: /`) as an explicit launch step with an owner.
9. Benchmark speed on key templates. A redesign that worsens Core Web Vitals is a regression. See [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md).
10. Pick a quiet traffic period and make sure the people who can fix things are available for a week after.

```bash
# Check a redirect map: each line "old_url new_url"
while read old new; do
  final=$(curl -s -o /dev/null -L -w "%{url_effective} %{num_redirects}" "$old")
  echo "$old  ->  $final  (expected $new)"
done < redirects.txt
```

## Launch day

- Deploy redirects at the same moment as the switch.
- Remove staging guards. Confirm robots.txt, meta robots and `X-Robots-Tag` on the live site.
- Submit the new sitemap. Keep the old sitemap (listing the old URLs) available for a short while so crawlers revisit them and see the redirects, then remove it.
- For a domain move, use the Change of Address tool in Search Console and keep the old domain's redirects and verification.
- Spot-check the top pages: content, title, description, canonical, structured data, hreflang, status 200, rendered output.
- Confirm analytics, conversion tracking, consent, forms and search console verification work on the new templates.
- Run a full crawl of the live site and compare with the baseline.

## After launch

- Watch Search Console daily for two weeks, then weekly: Page indexing (404s, redirect errors, soft 404s), Crawl stats, sitemaps, and performance by page.
- Fix missing redirects as they appear in 404 reports and server logs.
- Compare traffic by page against the same period before. A dip lasting a few weeks while Google processes the move can be normal. A sustained drop on specific pages usually means a missing redirect, lost content or lost internal links.
- Update internal links, canonicals, sitemaps and hreflang to the new URLs instead of relying on redirects.
- Keep redirects for at least a year, and longer while old URLs still receive links or traffic.
- Re-baseline monitoring on the new site. See [monitoring-and-drift.md](monitoring-and-drift.md).

## Diagnosing a post-migration drop

1. Which pages lost traffic? Split by page and template.
2. For each, request the old URL: does it redirect in one hop to the right page?
3. Compare old and new page: content length, headings, title, internal links pointing in, structured data, rendering.
4. Check indexing: is the new URL indexed, and which canonical did Google pick?
5. Check that no `noindex` or robots block survived from staging.
6. Only after these, consider external causes such as a search update. See [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md).

## Report lines

- Missing redirects for pages with backlinks or traffic are Critical.
- A staging block on the live site is Critical.
- Lost titles, descriptions or structured data on key templates are High.
- Redirect chains and internal links to redirected URLs are Medium.
- State which checks used real Search Console data and which were inferred.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "redirect". Status codes, redirect rules and canonicals.
- [url-design.md](url-design.md) shares "redirect map". Choosing new URLs and mapping old ones.
- [site-architecture.md](site-architecture.md) shares "platform". Choosing a platform and adding sections.
- [monitoring-and-drift.md](monitoring-and-drift.md) shares "pre-deploy check". Baselines and comparisons around releases.
- [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md) shares "traffic drop". Telling a migration loss from other causes.
- [international-and-hreflang.md](international-and-hreflang.md) shares "hreflang". Updating language alternates after a move.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "page indexing". The reports to watch after launch.
