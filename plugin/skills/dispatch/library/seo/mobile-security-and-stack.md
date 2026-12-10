# Mobile, security and server stack checks

How to check mobile parity and usability, HTTPS and security headers, spam-policy risks such as back button hijacking, and read-only exposure of the server stack, as part of an SEO audit.

Keywords: mobile-first indexing, mobile friendly, responsive design, viewport, tap targets, intrusive interstitials, content parity, https, ssl certificate, tls, hsts, mixed content, security headers, back button hijacking, hacked site, malware, cve, 모바일 최적화, 모바일 우선 색인, 반응형, 보안 헤더, HTTPS 전환, 인증서, 해킹

## Mobile-first indexing

Google crawls and indexes with the smartphone crawler for all sites; the rollout finished in 2024. The mobile version of a page is the one that counts. A site that works poorly on mobile can still be indexed, but anything missing from the mobile version is missing from Google's view.

### Parity check (the most valuable mobile check)

Compare the mobile and desktop versions of each template. Use a smartphone user agent with curl and a desktop one, or a browser's device emulation.

| Item | Must match |
|---|---|
| Main content | Same text, headings and media, not a trimmed mobile version |
| Robots meta and X-Robots-Tag | Same directives |
| Title and meta description | Same |
| Canonical and hreflang | Same targets |
| Structured data | Same types and values, pointing at the same URLs |
| Internal links | Same important links (a mobile menu may be shorter, but key links must exist somewhere) |
| Images | Same images with alt text, crawlable URLs |
| Lazy-loaded content | Loads without user interaction |

Separate mobile hosts (`m.example.com`) need `rel="alternate"` on desktop pointing to mobile, `rel="canonical"` on mobile pointing to desktop, and matching content. Recommend moving to responsive design.

### Usability checks

- A viewport meta tag, `<meta name="viewport" content="width=device-width, initial-scale=1">`, and no disabled zoom.
- No horizontal scrolling at common widths (360 to 430 px phones, 768 px tablets).
- Readable text without zoom. A 16 px base font is common practice, not a Google rule.
- Tap targets with room. WCAG 2.2 level AA asks for at least 24 by 24 CSS px (success criterion 2.5.8); about 48 by 48 px with spacing is the comfortable guideline. Neither is a Google ranking rule.
- Key content visible on load, not hidden behind tabs or accordions for the most important parts. Do not hijack scrolling on load, and keep URL fragments working so "read more" deep links from search land on the right passage.
- No intrusive interstitials: full-screen pop-ups that cover the content on arrival from search, standalone consent pages before content, persistent dialogs that block reading, or a high density of distracting ads. Acceptable: legally required notices and age gates, login walls for private content, and small banners that use a reasonable share of the screen.

Search Console's Mobile Usability report and the Mobile-Friendly Test were retired in late 2023. The URL Inspection API's mobile usability field is deprecated; do not report it as a check. Use Lighthouse, device emulation and real devices.

### Visual checks

Screenshot key templates at desktop (1920 by 1080), laptop (1366 by 768), tablet (768 by 1024) and phone (375 by 812). For each, check that the H1 and main call to action are visible without scrolling, nothing overlaps or is cut off, images scale, navigation is reachable, and nothing shifts as the page loads. Record the element and viewport for each issue. Design depth is `ui-quality`.

## HTTPS and certificates

HTTPS is a confirmed but light ranking signal. It matters more for trust, for browser warnings and for referral data.

- Every page serves over HTTPS with a valid certificate: not expired, covering both the bare and `www` hosts and any subdomain in use, issued by a trusted authority. Flag a certificate that expires within about 30 days.
- HTTP redirects to HTTPS in one hop with a 301 or 308, and the host variants fold into the same hop. See [crawl-and-index.md](crawl-and-index.md).
- No mixed content: no images, scripts, styles or iframes loaded over `http://` on an HTTPS page. Browsers block active mixed content.
- Canonicals, hreflang, sitemaps and internal links all use the HTTPS URLs.
- The HTTPS report in Search Console lists URLs Google could not serve over HTTPS.

```bash
# Certificate dates and names
echo | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | openssl x509 -noout -dates -subject -ext subjectAltName
# Redirect from http
curl -sI http://example.com/ | grep -i -E "^HTTP|^location"
```

## Security headers

Security headers protect users. They are not a confirmed ranking signal, so rank them below indexing and content issues in an SEO report.

| Header | Good value, briefly |
|---|---|
| `Strict-Transport-Security` | `max-age` of at least one year, `includeSubDomains`; add `preload` only when every subdomain is HTTPS |
| `Content-Security-Policy` | A policy that limits script sources; start in report-only mode |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` or CSP `frame-ancestors` | `DENY` or `SAMEORIGIN` unless framing is needed |
| `Referrer-Policy` | `strict-origin-when-cross-origin` or stricter |
| `Permissions-Policy` | Disable features the site does not use |

Cookies set over HTTPS should carry `Secure`, and session cookies `HttpOnly` and a `SameSite` value. HSTS preload eligibility (header, certificate and redirect rules) is not the same as being on the preload list; say which you checked.

```bash
curl -sI https://example.com/ | grep -i -E "strict-transport|content-security|x-content-type|x-frame|referrer-policy|permissions-policy|set-cookie"
```

## Spam-policy and safety risks

- Back button hijacking. Pages that use `history.pushState` or `replaceState` to trap visitors, so the back button does not return them to search, often through a third-party ad or "recommended content" script. A source reports Google added this to its spam policies under malicious practices in April 2026, with enforcement through manual actions and demotions from June 2026 (unverified). Treat it as Critical when found. Test by arriving from a search result and pressing back.
- Hacked content and malware. Check Search Console's Security issues and Manual actions reports. Without access, the Safe Browsing site status page or the Web Risk API shows whether a URL is flagged for malware or social engineering, which can explain sudden drops and browser warnings.
- Hidden text, cloaked content or prompts aimed at AI crawlers. Report them as findings. Never add them.
- Outbound links to flagged sites from user content. Check a sample.

## Server stack exposure (read-only)

An audit can warn the owner when the site appears to run server software with a known critical vulnerability, so they can patch it. This is detection from normal responses only.

### Boundary

- Until the person confirms they own the site or have written permission, read only the normal response of the page you were asked to audit. Do not request login pages, admin paths or any probe path.
- Never fuzz, brute-force or send payloads meant to trigger a flaw.
- Report exposure and the patch path. Patching is the owner's or host's job.

### Signals

| Signal | Where | Reading |
|---|---|---|
| `X-Powered-By: PHP/<version>` | Header | PHP in use; compare the version with the fixed releases |
| `Server:` value | Header | Web server software, not proof of the language |
| `Set-Cookie: PHPSESSID=` | Header | PHP sessions |
| `Link: <.../wp-json/>; rel="https://api.w.org/"` or a WordPress generator meta tag | Header or HTML | WordPress, which runs on PHP |
| `_next/static`, `__NEXT_DATA__`, static host headers | HTML or headers | Node or static hosting, not PHP |

A 403 or 404 on a WordPress path proves nothing. A managed or static host with no PHP signal is not exposed by a PHP advisory.

### Reporting bands

| Situation | Severity | Advice |
|---|---|---|
| Runs PHP and the version string is below the fixed releases | High, "likely exposed, confirm with the host" | Linux distributions backport fixes without changing the version string, so ask the owner to confirm the build |
| Owner confirms an unpatched build | Critical | Patch to a fixed release or vendor backport, apply interim mitigations, consider taking the site offline until fixed |
| Runs PHP, version hidden | Info | Explain how to read the exact version and confirm it is patched |
| Shared or managed hosting | As above | Server PHP is the host's job; give the owner a short message to send to support |
| No PHP signal | Pass | Say it was an external read only, not proof of the whole estate |

A source describes a PHP remote code execution advisory dated 21 October 2026 (CVE-2026-109618 and CVE-2026-109619, fixed in PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35, with interim php.ini mitigations). I could not verify it. Check php.net and the national cyber security advisories for the current advisory before naming versions in a report.

## Report lines

- Mobile parity gaps that remove content, links, structured data or directives from the mobile version are High or Critical.
- A site without HTTPS, an expired certificate, or HTTP pages that do not redirect are Critical.
- Mixed content is Medium to High depending on what is blocked.
- Missing security headers are Low to Medium for SEO purposes; say they are a security matter.
- Back button hijacking, hacked content or a Safe Browsing flag are Critical.

## Related

- [crawl-and-index.md](crawl-and-index.md) shares "redirect". HTTP to HTTPS and host redirects.
- [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md) shares "page experience". Core Web Vitals and how much they weigh.
- [javascript-rendering.md](javascript-rendering.md) shares "lazy loading". Content that needs interaction to appear.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "security issues". Manual actions and security reports.
- [audit-checklist.md](audit-checklist.md) shares "security". Where these checks sit in a full audit.
- [accessibility for WCAG 2.2](../ui-quality/accessibility-wcag-22.md) shares "target size". Tap target and accessibility rules.
