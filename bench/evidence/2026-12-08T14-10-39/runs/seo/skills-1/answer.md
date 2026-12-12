I audited `page.html`, and it isn't ready to launch. One line keeps the page out of search engines entirely, and most of the basic on-page SEO is missing.

## Must fix before launch

1. **The page tells search engines not to index it** (`page.html:5`). `<meta name="robots" content="noindex, nofollow">` keeps Google from listing the page and from following its links. This is probably left over from staging. Remove it, or change it to `index, follow`.

## High priority

2. **The title is too generic** (`page.html:6`). "Home" says nothing to searchers and is the clickable headline in search results. Put the product and place in it, e.g. `Handmade Oak Desks, Made to Order in Leeds | <Brand>`, in roughly 50–60 characters.
3. **There's no meta description.** Add a summary of about 150–160 characters, e.g. `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. ...">`. Without one, Google picks its own snippet from the page.
4. **The page has two `<h1>` headings** (`page.html:9-10`). "Welcome" is the first one and carries no keywords. Remove it or demote it, and keep `<h1>Handmade oak desks</h1>` as the only H1.
5. **Neither image has alt text** (`page.html:12-13`). Add descriptions such as `alt="Handmade solid oak desk with two drawers"`. This matters for image search and accessibility. Also add `width`/`height` (to stop the layout shifting as images load) and `loading="lazy"`. If you can, give the files descriptive names like `oak-desk-two-drawer.jpg`.
6. **The link text is "click here"** (`page.html:14`). Use wording that says where the link goes, e.g. `<a href="/shop">Browse our oak desks</a>`.

## Medium priority

7. **There's no viewport meta tag**, so the page won't be treated as mobile-friendly, and Google indexes the mobile version first. Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.
8. **There's no canonical URL.** Add `<link rel="canonical" href="https://yourdomain/">` so that copies of the URL (with or without `www`, with tracking parameters) are counted as one page.
9. **The page has very little text.** One sentence gives search engines little to rank. Add content on materials, how long orders take, sizes, pricing or how to get a quote, and the Leeds workshop.
10. **There's no local business markup.** Add JSON-LD with `LocalBusiness` (or `FurnitureStore`) giving the name, Leeds address, phone number and URL. This helps with local searches like "oak desks Leeds".

## Nice to have

11. Open Graph and Twitter card tags (`og:title`, `og:description`, `og:image`, `og:url`) so shared links show a proper preview.
12. A favicon, plus `<header>`/`<main>`/`<footer>` sections with navigation and contact details.

These are outside the file, but check them at launch too: `robots.txt` doesn't block the site, a sitemap is submitted in Search Console, the site is on HTTPS, and `desk-1.jpg`, `desk-2.jpg` and `/shop` actually load.

I haven't changed the file. I can apply fixes 1–8 now if you give me the brand name and domain.
