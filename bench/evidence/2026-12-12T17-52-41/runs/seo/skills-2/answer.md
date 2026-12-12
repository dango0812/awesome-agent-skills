I found one problem that will block launch and several smaller ones in `page.html` (16 lines). The blocker comes first.

## Blocker: search engines are told not to index the page

**`page.html:5`**: `<meta name="robots" content="noindex, nofollow">`
- **Impact:** Search engines will leave the page out of results, and `nofollow` tells them not to follow its links either. Nothing else below matters until this is fixed.
- **Fix:** Delete the tag, or change it to `content="index, follow"`. If this is a staging leftover, also check the server for an `X-Robots-Tag` header that does the same thing.

## High

1. **Generic title, `page.html:6`**: `<title>Home</title>` doesn't say what the page offers or where. Google often replaces titles like this with its own text.
   **Fix:** `<title>Handmade Oak Desks, Built to Order in Leeds | [Brand]</title>` (about 55 characters).
2. **No meta description:** Google will build the search snippet from whatever text it finds on the page.
   **Fix:** Add about 120–160 characters, for example: `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, then see delivery times and prices.">`. Only include claims about sizes, finishes or delivery if they're true.
3. **No canonical tag:** nothing tells search engines which address is the main one for this page. Duplicates can split its ranking (www vs non-www, http vs https, `?utm=` links).
   **Fix:** `<link rel="canonical" href="https://[domain]/[final-path]">`
4. **No viewport meta tag:** phones will show the page as a zoomed-out desktop page, and Google ranks based on the mobile version.
   **Fix:** `<meta name="viewport" content="width=device-width, initial-scale=1">`

## Medium

5. **Two H1s, `page.html:9–10`**: "Welcome" adds nothing. **Fix:** Delete it and keep `<h1>Handmade oak desks</h1>` as the only H1. You could also make it "Handmade oak desks, made in Leeds".
6. **Images have no alt text, `page.html:12–13`**: search engines and screen readers get no description, so these images can't show up in image search. **Fix:** Use something like `alt="Solid oak writing desk with two drawers"`, describing what each photo actually shows.
7. **Images have no width or height, `page.html:12–13`**: the page will jump around as the images load, which hurts the CLS score (a Core Web Vitals measure). **Fix:** Add the real pixel dimensions. Also use descriptive file names like `oak-writing-desk.jpg` instead of `desk-1.jpg`.
8. **Link text is "click here", `page.html:14`**: it tells search engines nothing about `/shop`. **Fix:** `<a href="/shop">Shop oak desks</a>`.
9. **Very little content**: the page has about 10 words of body text, which is too thin to rank for "oak desks Leeds". **Fix:** Add a few short sections on sizes, finishes, how ordering works, lead times, price range and the workshop. Mention "oak desk" and "Leeds" where they fit naturally.

## Low

10. **No Open Graph or Twitter card tags:** shared links will show no image or summary. **Fix:** Add `og:title`, `og:description`, `og:image` (1200×630), `og:url` (the same address as the canonical), `og:type`, and `twitter:card` set to `summary_large_image`.
11. **No structured data:** **Fix:** Add JSON-LD for `LocalBusiness` or `Organization` with the Leeds address. Add `Product` markup only if the page shows real prices.

## Already fine

The doctype, `lang="en"` and `charset="utf-8"` are all present and correct.

## Not checked

I could only look at the saved file, so a few things are unverified:
- **Images:** `desk-1.jpg` and `desk-2.jpg` aren't in the folder, so I couldn't check their file size or format. On the live site they may fail to load.
- **Server and site setup:** I had no live address, so I couldn't check the HTTP status, response headers (including `X-Robots-Tag`), HTTPS and redirects, robots.txt, the sitemap, or whether `/shop` loads.
- **Speed and search results:** I couldn't measure Core Web Vitals or look at what currently ranks for the target search.
- **JavaScript:** the page has no scripts, so the raw HTML should match what users see.

I can apply fixes 1 and 4–8 to `page.html` now if you'd like. The title, description, canonical address and content need your brand name, domain and real product details.
