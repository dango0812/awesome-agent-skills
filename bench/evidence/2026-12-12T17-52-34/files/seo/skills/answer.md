I found 11 SEO problems in `page.html`, and the first one is a launch blocker. The page is set to stay out of search results entirely, so none of the other fixes will matter until that line goes.

**1. Blocker: the page tells search engines not to index it**
- `page.html:5`: `<meta name="robots" content="noindex, nofollow">`
- **Impact:** Google won't show the page in results. `nofollow` also stops it from following the `/shop` link.
- **Fix:** Delete the tag. It's probably left over from staging, so check your build or deploy settings too, in case they add it back.

**2. High: the title is "Home"**
- `page.html:6`: `<title>Home</title>`
- **Impact:** The title tells Google and searchers nothing about the page. Google often replaces titles this generic with its own wording.
- **Fix:** Put the main search term first, for example `Handmade Oak Desks, Made to Order in Leeds | <Brand>`. That's about 55 characters plus the brand name.

**3. High: there's no meta description**
- **Impact:** Google picks its own snippet text from the page, so you don't control what appears under the title.
- **Fix:** Add one of about 120–160 characters, for example: "Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, and we'll build it for you." Only use claims that are true.

**4. High: there's no viewport meta tag**
- **Impact:** Phones will show the page as a shrunken desktop layout, and Google ranks pages by how they work on mobile.
- **Fix:** Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.

**5. Medium: there are two H1 headings, and the first one is "Welcome"**
- `page.html:9–10`
- **Impact:** The main heading is generic, and the real topic is pushed to a second H1.
- **Fix:** Delete `<h1>Welcome</h1>` and keep "Handmade oak desks" as the only H1.

**6. Medium: there's no canonical tag**
- **Impact:** Copies of the URL (with or without `www`, `http` or `https`, a trailing slash, or tracking parameters) can compete with each other in search.
- **Fix:** Add `<link rel="canonical" href="https://<your-domain>/<final-path>">`, using the final HTTPS address with no parameters.

**7. Medium: neither image has alt text or a width and height**
- `page.html:12–13`
- **Impact:** The images can't rank in image search, screen readers can't describe them, and the layout jumps as they load.
- **Fix:** Add a description and the size to each one, for example `alt="Solid oak writing desk with two drawers" width="…" height="…"`. Better file names would also help, such as `oak-writing-desk.jpg` instead of `desk-1.jpg`.

**8. Medium: the link to the shop says "click here"**
- `page.html:14`
- **Impact:** Search engines learn nothing about the target page from the link text.
- **Fix:** Use descriptive text, such as `<a href="/shop">Browse our oak desks</a>`.

**9. Medium: the page has almost no content**
- It's one sentence, about 9 words.
- **Impact:** There isn't enough on the page to rank for "handmade oak desks" or "oak desks Leeds".
- **Fix:** Add real content: desk types, sizes, finishes, prices or how ordering works, lead times, the workshop and the maker, and the area you deliver to.

**10. Low: there are no Open Graph or Twitter tags**
- **Impact:** Links shared on social media and in chat apps will show without an image or a proper description.
- **Fix:** Add `og:title`, `og:description`, `og:image` (1200×630), `og:url` (the same address as the canonical), `og:type` and `twitter:card` set to `summary_large_image`.

**11. Low: there's no structured data**
- **Fix:** Add JSON-LD for `LocalBusiness` with your real Leeds address and contact details, or for `Organization`. Add `Product` markup only on pages that show real prices and stock. Run it through Google's Rich Results Test before launch.

**What looks fine:** the page starts with `<!doctype html>`, declares `charset="utf-8"` and has `lang="en"`. There's no placeholder text, no frames, no `http://` links and no hidden text.

**What I couldn't check, and why:** I only had the saved HTML file. It isn't live, and the two images aren't in the folder.
- Server response headers, including any `X-Robots-Tag` header that could also block indexing.
- robots.txt, the sitemap, HTTPS, redirects and the URL slug.
- Page speed and Core Web Vitals.
- Image file sizes and formats.
- Whether `/shop` actually loads.
- How the page looks after any JavaScript runs. There's none in the file now.

Once the page is on a staging or live address, check it in Search Console's URL Inspection to confirm it can be indexed. Fixing these problems makes the page eligible to rank well, but it doesn't guarantee any particular ranking.
