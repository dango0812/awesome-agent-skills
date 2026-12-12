I found one problem that blocks launch and several smaller ones in `page.html`. The page tells search engines not to index it, so as written it won't appear in search results.

## Blocker: fix before launch

**1. The robots meta tag blocks indexing** (`page.html:5`)
`<meta name="robots" content="noindex, nofollow">` keeps the page out of search results and stops crawlers from following its links. This is common on staging copies and easy to ship by mistake. **Fix:** delete the line. Pages are indexable by default.

## High priority

**2. The title is just "Home"** (`page.html:6`)
It doesn't say what the business sells or where it is. Google often replaces vague titles like this with its own text. **Fix:** something like `Handmade Oak Desks, Built to Order in Leeds | [Brand]` (about 50 characters before the brand).

**3. There's no meta description**
Without one, Google builds the search snippet from whatever text it finds. **Fix:** add about 120–160 characters, for example: `Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, and we'll build it for you.` Only state things you actually offer.

**4. There are two H1 headings, and the first says nothing** (`page.html:9-10`)
`<h1>Welcome</h1>` comes before the real heading. **Fix:** remove "Welcome" or make it plain text, and keep `<h1>Handmade oak desks</h1>` as the only H1.

**5. The page is too thin to rank**
The body is one sentence (7 words). It doesn't cover materials, sizes, prices, lead times, delivery area, or who makes the desks. **Fix:** add real content that answers what a buyer wants to know, with "handmade oak desks" and "Leeds" used naturally in the first paragraph.

## Medium priority

**6. Images have no alt text or size** (`page.html:12-13`)
Search engines can't tell what the photos show, and screen readers can't describe them. The missing width and height let the layout jump as images load. The file names `desk-1.jpg` and `desk-2.jpg` also don't describe anything. **Fix:** add `alt="Solid oak writing desk with two drawers"` (describing each actual photo), `width`/`height`, and descriptive file names like `oak-writing-desk.jpg`.

**7. The only link says "click here"** (`page.html:14`)
Link text helps search engines understand the page being linked to. **Fix:** use something like `<a href="/shop">Browse our oak desks</a>`.

**8. The viewport tag is missing**
Without it, phones show a shrunk desktop layout, and Google indexes the mobile version of pages. **Fix:** add `<meta name="viewport" content="width=device-width, initial-scale=1">`.

**9. There's no canonical tag**
**Fix:** add `<link rel="canonical" href="https://yourdomain/...">` with the final launch URL.

## Lower priority

**10. There are no social sharing tags.** Links shared on social media will show no image or summary. Add `og:title`, `og:description`, `og:image` (1200×630), `og:url` (same as the canonical), `og:type` and `twitter:card`.

**11. There's no structured data.** A `LocalBusiness` or `Organization` block with your name, Leeds address and contact details would help. If you list desks with real prices, add `Product` data for those.

**What passed:** the doctype, `charset="utf-8"`, `lang="en"`, no placeholder text and no hidden text.

I only read the saved file. I didn't check server headers, HTTPS, redirects, robots.txt, the sitemap, image sizes or formats (the image files aren't in the folder), page speed, rendered JavaScript, or whether `/shop` exists. None of these changes will guarantee rankings. They remove the obstacles to ranking, starting with the noindex tag.
