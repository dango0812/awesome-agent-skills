I wouldn't launch `page.html` as it is. As written, search engines would leave it out of results entirely. I read the whole file (16 lines). It's a saved file with no live URL, so this is a check of the source only.

### Must fix before launch

1. **The page tells search engines to stay away** (`page.html:5`). `<meta name="robots" content="noindex, nofollow">` keeps it out of results and stops them following the `/shop` link. This looks like a leftover from staging. Delete the line, or change it to `index, follow`.
2. **No canonical link.** Without one, versions like http/https, www/non-www or `?utm=` links can be counted as separate pages. Add `<link rel="canonical" href="https://<your-domain>/">`.
3. **The title is just "Home"** (`page.html:6`). It says nothing about the business, and Google often replaces titles like this with its own text. Suggested: `Handmade Oak Desks, Built to Order in Leeds | <Brand>` (about 50 characters plus the brand).

### Should fix

4. **No meta description.** Without one, Google writes its own snippet from the page text. Suggested (about 140 characters): `Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, and get a desk built to fit your space.` Only use claims that are true for the business.
5. **Two H1 headings** (`page.html:9-10`). "Welcome" is generic and comes first. Make "Handmade oak desks" the only H1, and drop "Welcome" or turn it into body text.
6. **Images have no alt text, width or height** (`page.html:12-13`). Add alt text that describes each desk, for example `alt="Solid oak writing desk with two drawers"`, plus `width` and `height` so the layout doesn't jump while images load. Leave the first image without `loading="lazy"`.
7. **The link text is "click here"** (`page.html:14`). Use descriptive text such as `<a href="/shop">Shop oak desks</a>`.
8. **No viewport meta tag.** Without it, phones show the page as a shrunken desktop page, and Google ranks on the mobile version. Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.
9. **Very little content.** The body is one 8-word sentence. That's too thin to rank for "oak desks Leeds" or similar searches. Add what you make, sizes and finishes, prices or how to get a quote, delivery area, how long it takes, and who makes the desks.

### Nice to have

10. **No social sharing tags.** Add Open Graph tags (`og:title`, `og:description`, `og:image` at 1200×630, `og:url` matching the canonical, `og:type`) and `twitter:card` so links shared on social media show a proper preview.
11. **No structured data.** Add `LocalBusiness` or `Organization` JSON-LD with the Leeds address. Add `Product` markup only on pages that show real prices.
12. **Image file names** `desk-1.jpg` and `desk-2.jpg` say nothing. Something like `oak-desk-two-drawers.jpg` is better. They're also JPEGs, so consider serving WebP or AVIF.

### Passed
Doctype, `lang="en"`, UTF-8 charset, no placeholder text, no hidden or AI-directed text, no http links, and a small file (326 bytes).

### Not checked
These need the live site, which I don't have:
- Server response headers, including any `X-Robots-Tag`
- `robots.txt` and the sitemap
- The final URL, HTTPS and redirects
- Whether `/shop` loads
- Image file sizes and the format actually served (the image files aren't in this folder)
- Core Web Vitals
- What already ranks for your target searches

Rerun this check on the deployed URL before launch.
