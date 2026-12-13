I audited `page.html`. It has one problem that will stop the launch and several smaller ones.

## Launch blocker
**`page.html:5`: `<meta name="robots" content="noindex, nofollow">`.** This tells search engines not to index the page and not to follow its links, so the page won't appear in search results at all. It's probably left over from staging. Remove it, or change it to `index, follow`.

## High priority
- **`page.html:6`: the title is just "Home".** It doesn't say what the business is or where it is, and the title is the strongest on-page ranking signal. Try something like `<title>Handmade Oak Desks, Built to Order in Leeds | [Brand]</title>`.
- **There's no meta description.** Without one, Google picks its own snippet. Add one of about 150–160 characters, e.g. `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish…">`.
- **`page.html:9-10`: there are two `<h1>` tags, and the first one ("Welcome") says nothing useful.** Keep one H1 that names the topic ("Handmade oak desks"), and drop "Welcome" or make it a smaller heading.

## Medium priority
- **`page.html:12-13`: the images have no `alt` text.** Search engines and screen readers get nothing from them, so add something like `alt="Solid oak writing desk with two drawers"`. The filenames `desk-1.jpg` and `desk-2.jpg` are also generic; a name like `handmade-oak-desk-leeds.jpg` helps a little. Adding `width`/`height` would stop the layout jumping as images load (a Core Web Vitals issue), and `loading="lazy"` would help any images further down the page.
- **`page.html:14`: the link text is "click here".** It tells search engines nothing about the page it points to. Use something like `<a href="/shop">Browse our oak desks</a>`.
- **There's no viewport meta tag.** Google ranks the mobile version of a page, and without `<meta name="viewport" content="width=device-width, initial-scale=1">` the page won't display properly on phones.

## Lower priority
- **There's very little text.** One sentence is unlikely to rank. Add a few paragraphs on materials, sizes, lead times, prices and the Leeds workshop.
- **There's no canonical tag.** Add `<link rel="canonical" href="https://yourdomain/">`.
- **There's no structured data.** JSON-LD for `LocalBusiness` (with the Leeds address) and/or `Product` would make the page eligible for local and rich results.
- **There are no social sharing tags** (`og:title`, `og:description`, `og:image`), so shared links will look plain.
- **There are no landmark elements** like `<header>`, `<main>` or `<footer>`, and no favicon. Neither is a big deal.

Before launch, also confirm that `robots.txt` doesn't block the site and that a `sitemap.xml` exists. Neither file is in this folder, so I couldn't check them.

I haven't changed the file. I can apply these fixes if you give me the brand name, domain and business address.
