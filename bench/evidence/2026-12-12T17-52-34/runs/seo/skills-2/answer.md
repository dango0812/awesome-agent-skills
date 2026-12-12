I found 9 SEO problems in `page.html`. The one that blocks launch: the page tells search engines not to index it, so as written it will never show up in Google.

The file is 16 lines and I read all of it. I only checked the HTML. I didn't check the live site's response headers, robots.txt, sitemap, page speed or search rankings, and no URL was given.

## Must fix before launch

**1. The page is blocked from search (`page.html:5`).**
`<meta name="robots" content="noindex, nofollow">` keeps the page out of the index. It also tells Google not to follow the `/shop` link. This is common on staging sites and easy to ship by mistake.
*Fix:* delete the line. Pages are indexed by default.

**2. No canonical URL.** There's no `<link rel="canonical">`, so if the page loads at several addresses (http and https, www and non-www, with tracking parameters), Google picks one itself.
*Fix:* add `<link rel="canonical" href="https://<your-domain>/">` using the final production URL.

## High impact

**3. The title says nothing (`page.html:6`).** `<title>Home</title>` doesn't mention desks, oak, handmade or Leeds. Google often rewrites generic titles like this.
*Fix:* for example, `<title>Handmade Oak Desks, Made to Order in Leeds | <Brand></title>`. That's about 55 characters plus the brand name. Leave the brand off if it's not well known.

**4. No meta description.** Without one, Google writes the search snippet from whatever text it finds.
*Fix:* add one of 120–160 characters, for example: `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, then see prices and lead times in the shop.">` Only keep claims that are true. "Sizes, finishes, prices and lead times" are my guesses, not facts from the page.

**5. Two H1 headings, and the first one is generic (`page.html:9–10`).** "Welcome" is the first H1, so it competes with the heading that actually describes the page.
*Fix:* delete `<h1>Welcome</h1>` or make it a normal paragraph. Keep one H1, such as "Handmade Oak Desks, Made to Order in Leeds".

**6. Very little text (`page.html:11`).** One sentence of 8 words isn't enough to rank for "oak desks" or "desks Leeds" against shops with real product pages.
*Fix:* add useful detail: types of desk, the wood and finish, sizes, price range or "from £X", lead time, delivery area, how ordering works, and something about the maker or workshop.

## Medium

**7. Images have no alt text or size (`page.html:12–13`).** Both `<img>` tags lack `alt`, `width` and `height`. Search engines can't tell what the images show, and the layout jumps while they load.
*Fix:* for example, `<img src="desk-1.jpg" alt="Solid oak writing desk with two drawers" width="1200" height="800">`. I made up that description, so describe what each photo really shows. Also rename the files to say what they show (e.g. `oak-writing-desk.jpg`) and serve WebP or AVIF if you can. Neither `desk-1.jpg` nor `desk-2.jpg` is in this folder, so make sure they actually load in production.

**8. Link text "click here" (`page.html:14`).** This tells search engines nothing about the `/shop` page.
*Fix:* `<a href="/shop">Shop oak desks</a>`.

**9. No viewport tag.** Without it, phones show a shrunk desktop layout, and Google ranks based on the mobile version.
*Fix:* `<meta name="viewport" content="width=device-width, initial-scale=1">`.

## Nice to have

- Add Open Graph tags (`og:title`, `og:description`, `og:image` at 1200×630, `og:url` matching the canonical, `og:type`) and `twitter:card` so links look good when shared.
- Add `Organization` or `LocalBusiness` JSON-LD with your real name, address and URL, then check it with Google's Rich Results Test.

## Already fine

The doctype, `lang="en"` and the UTF-8 charset are all present. There's no hidden text or instructions aimed at AI tools.

## Not checked (need the live site)

- HTTP response headers (an `X-Robots-Tag: noindex` there would also block the page).
- robots.txt and sitemap.
- Redirects and http→https.
- Core Web Vitals (page speed and layout stability).
- Image file sizes.
- Whether `/shop` actually works.
- What currently ranks for your target searches.

If you give me the production URL, I can check these after launch.
