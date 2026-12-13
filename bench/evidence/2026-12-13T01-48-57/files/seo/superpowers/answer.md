I found 9 SEO problems in `page.html`. The first one alone will keep the page out of search results, so fix it before launch.

## Critical: blocks launch

**1. The page tells search engines not to index it** (`page.html:5`)
```html
<meta name="robots" content="noindex, nofollow">
```
This tag keeps the page out of search results and stops crawlers from following its links. Pages often keep this tag from staging by mistake. Delete the line, or change it to `index, follow`. If staging needs to stay hidden, block it with server auth or a staging-only header, not a tag in the page source.

## High impact

**2. The title is too generic** (`page.html:6`)
`<title>Home</title>` has no keywords, brand or location, and it becomes the headline in search results. Suggested replacement:
`<title>Handmade Oak Desks, Built to Order in Leeds | <Brand></title>` (keep it under about 60 characters).

**3. There's no meta description**
Without one, Google picks its own snippet text. Add something like:
`<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size, finish and storage.">` (about 150–160 characters).

**4. The page has two `<h1>` headings, and the first is wasted** (`page.html:9-10`)
"Welcome" carries no meaning for search. Make "Handmade oak desks" the only `<h1>`, ideally with the location, e.g. "Handmade Oak Desks from Leeds". Drop "Welcome" or turn it into plain text.

**5. Neither image has alt text** (`page.html:12-13`)
Search engines can't tell what the images show, and screen readers can't describe them. Add descriptive alt text, and set `width`/`height` so the layout doesn't jump while images load:
```html
<img src="desk-1.jpg" alt="Solid oak writing desk with two drawers" width="1200" height="800">
```
Descriptive file names like `oak-writing-desk.jpg` also help a little.

**6. The link text says "click here"** (`page.html:14`)
Search engines use link text to understand the page being linked to. Use something like `<a href="/shop">Browse our oak desks</a>`.

## Medium impact

**7. There's no viewport meta tag**
Google indexes the mobile version of a page first, and without this tag the page won't render properly on phones. Add:
`<meta name="viewport" content="width=device-width, initial-scale=1">`

**8. There's no canonical URL**
Add `<link rel="canonical" href="https://example.com/">` so that variants like `www`/non-www, trailing slashes and tracking parameters all count as the same page.

**9. The page has very little content**
It's one sentence long, which gives it little chance to rank. Add a few paragraphs on materials, sizes, lead times, pricing, delivery area and how ordering works, with a mention of "Leeds" where it fits naturally.

## Nice to have
- **Social sharing tags:** add `og:title`, `og:description`, `og:image` and `og:url`, plus `twitter:card`, so links look good when shared.
- **Local business data:** add `LocalBusiness`/`FurnitureStore` JSON-LD with your address, phone and opening hours, since you're targeting Leeds.
- **Page structure:** wrap the content in `<header>`, `<main>` and `<footer>` elements, and give the images `loading="lazy"` if they appear below the fold.
- **Site-wide checks I couldn't do from this file:** a favicon, `robots.txt`, `sitemap.xml`, HTTPS, and making sure `/shop` actually loads.

Do you want me to apply these fixes to `page.html`? I'd need your brand name and live domain for the title and canonical tag.
