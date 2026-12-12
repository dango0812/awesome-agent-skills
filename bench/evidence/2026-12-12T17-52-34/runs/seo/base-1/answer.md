I audited `page.html`. One problem blocks launch and the rest weaken ranking. I haven't changed the file.

## Launch blocker
**`page.html:5` has `<meta name="robots" content="noindex, nofollow">`.** This tells search engines not to index the page and not to follow its links, so the page won't appear in search results at all. Remove the tag, or change it to `index, follow`. It was probably left over from staging. Also check that the server isn't sending an `X-Robots-Tag: noindex` header and that `robots.txt` doesn't block the page.

## High impact
- **The title isn't descriptive (`:6`).** `Home` says nothing about the business and loses to other results. Use something like `Handmade Oak Desks, Built to Order in Leeds | <Brand>` (roughly 50–60 characters).
- **There's no meta description.** Add `<meta name="description" content="...">` (roughly 150–160 characters) describing the made-to-order oak desks in Leeds. Without it, Google writes its own snippet.
- **The page has two `<h1>` tags (`:9–10`).** `Welcome` is generic and pulls focus from the real topic. Keep one `<h1>`: "Handmade oak desks". Drop "Welcome" or make it a smaller element.
- **Images have no `alt` text (`:12–13`).** This hurts image search and accessibility. Add alt text that describes each image, for example `alt="Solid oak writing desk with two drawers"`.

## Medium impact
- **The link text is "click here" (`:14`).** Anchor text tells search engines what the target page is about. Use something like `<a href="/shop">Shop our oak desks</a>`.
- **There's no viewport meta tag.** Add `<meta name="viewport" content="width=device-width, initial-scale=1">`. Google indexes the mobile version first, and without this tag the page fails mobile-friendliness checks.
- **There's no canonical URL.** Add `<link rel="canonical" href="https://yourdomain/...">` so duplicates such as `www`/non-www, trailing-slash or query-string versions don't compete with each other.
- **The page has very little text.** One sentence is thin content. Add copy about materials, sizes, lead times, pricing and the Leeds workshop. These are the terms people will search for.

## Nice to have
- **Images have no `width`/`height`.** Without them the layout shifts as images load, which hurts the CLS score in Core Web Vitals. Also consider `loading="lazy"` for images below the fold and descriptive file names (e.g. `oak-desk-two-drawer.jpg` instead of `desk-1.jpg`).
- **There's no structured data.** JSON-LD for `LocalBusiness` (with a Leeds address) and/or `Product` can earn rich results and help local search.
- **There are no Open Graph or Twitter tags.** Adding `og:title`, `og:description` and `og:image` controls how the page looks when shared on social media.
- **There are no semantic landmarks.** Wrapping the content in `<header>`, `<main>` and `<footer>` helps search engines and screen readers understand the page.

Everything except removing the `noindex` tag improves ranking but doesn't stop the page from being indexed. I can apply these fixes to `page.html` if you give me the brand name and domain.
