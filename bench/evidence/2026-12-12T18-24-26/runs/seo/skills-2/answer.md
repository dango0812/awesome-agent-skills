The page isn't ready to launch. Its biggest problem is on line 5: `<meta name="robots" content="noindex, nofollow">` tells search engines not to index the page and not to follow its links. Unless that's removed, nothing else below will matter.

All findings are from `page.html`, which is 16 lines. They're listed in the order to fix them: indexing first, then what the page says, then the details.

### Critical: blocks search entirely
1. **`noindex, nofollow` (line 5).** The page won't appear in search results, and search engines won't follow the link to `/shop`. This was probably left over from staging. **Fix:** delete the tag, or set it to `index, follow`.
2. **No canonical tag.** Without one, versions of the URL with tracking parameters, `www` or a trailing slash can be treated as separate pages. **Fix:** add `<link rel="canonical" href="https://<your-domain>/<final-path>">`.

### High: the page doesn't say what it's about
3. **The title is "Home" (line 6).** It tells searchers nothing, and Google often replaces generic titles with its own text. **Fix:** something like `Handmade Oak Desks, Built to Order in Leeds | <Brand>` (about 55 characters).
4. **No meta description.** Google will make up a snippet from whatever text it finds. **Fix:** write 120–160 characters that say what you sell, where, and why to click. For example: "Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, and get a quote today." Only include claims that are true.
5. **Two H1s (lines 9–10), and the first one is "Welcome".** The real topic is in the second H1. **Fix:** keep one H1, "Handmade oak desks", and drop "Welcome" or make it plain text.
6. **Very little content.** The only body text is "We build desks to order in Leeds." (7 words). That isn't enough to rank for "oak desks Leeds" or similar searches. **Fix:** add the details buyers look for, such as sizes, wood and finish options, prices or price ranges, lead time, delivery area, how ordering works, and who makes the desks. Testimonials should only come from real customers.

### Medium
7. **Images have no `alt` text (lines 12–13).** Search engines and screen readers can't tell what the images show. **Fix:** describe each one, e.g. `alt="Solid oak writing desk with two drawers"`.
8. **Images have no `width`/`height`.** This causes the layout to jump while the page loads (CLS). **Fix:** set both, add `srcset`, and serve WebP or AVIF. Don't lazy-load the first image.
9. **The image files aren't in this folder.** `desk-1.jpg` and `desk-2.jpg` don't exist next to `page.html`, so they'll be broken images unless they're uploaded somewhere else. Check that they load on the live server.
10. **The link text "click here" (line 14) says nothing about where it goes.** **Fix:** use something like `<a href="/shop">Shop oak desks</a>`.
11. **No viewport meta tag.** Without it the page renders as a zoomed-out desktop layout on phones, and Google indexes the mobile version. **Fix:** `<meta name="viewport" content="width=device-width, initial-scale=1">`.

### Low
12. **No Open Graph or Twitter card tags.** Links shared on social media will have no proper preview. **Fix:** add `og:title`, `og:description`, `og:image` (1200×630), `og:url` (matching the canonical), `og:type`, and `twitter:card="summary_large_image"`.
13. **No structured data.** **Fix:** add JSON-LD for `LocalBusiness` or `Organization` with your Leeds address, and `Product` with real offers if prices are shown. Validate it with Google's Rich Results Test.
14. **There's no visible business information** (address, contact details, maker, "about" text). That weakens trust signals, and local searches for Leeds rely on it.

**What's already fine:** the doctype, `lang="en"` and the UTF-8 charset.

**Not checked (I only had the HTML file, not a live site):**
- the live URL and its status code
- HTTP headers, including any `X-Robots-Tag`
- robots.txt and the sitemap
- HTTPS and redirects
- Core Web Vitals
- image file sizes and formats
- whether `/shop` loads
- JavaScript rendering
- what currently ranks for your target searches

I can apply fixes 1–5, 7, 8 and 10–13 to `page.html` if you give me the domain and brand name. The content in #6 and the business details in #14 have to come from you.
