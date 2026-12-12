## SEO audit of page.html: not ready to launch

The page has a launch blocker. Line 5 tells search engines not to index it. Most of the other problems are quick fixes in the `<head>` and on the content.

### Critical: fix before launch

| # | Issue | Where | Fix |
|---|---|---|---|
| 1 | `<meta name="robots" content="noindex, nofollow">` will keep the page out of search results and stop crawlers from following its links. It looks like a leftover from staging. | line 5 | Delete the tag, or change it to `index, follow`. |
| 2 | The title is just "Home". It says nothing about the business, and Google tends to rewrite generic titles like this. | line 6 | Something like `Handmade Oak Desks, Made to Order in Leeds \| [Brand]` (about 50–60 characters, main term first). |
| 3 | There's no meta description, so Google will build a snippet from whatever text it finds. | head | Add 120–160 characters about what you make, the area you serve and a reason to get in touch. |

### High

| # | Issue | Where | Fix |
|---|---|---|---|
| 4 | There are two H1s, and the first one ("Welcome") has no keywords. | lines 9–10 | Keep one H1: "Handmade oak desks, made to order in Leeds". Drop "Welcome" or turn it into body text. |
| 5 | Neither image has `alt` text, `width` or `height`. Missing alt text is also an accessibility failure, and missing dimensions cause layout shift (CLS). | lines 12–13 | Add descriptive alt text (e.g. `alt="Solid oak writing desk with two drawers"`) and set the image dimensions. |
| 6 | The page has almost no content: one sentence. That's very little for a homepage or landing page to rank on. | body | Cover the products, materials, sizes and prices or a quote process, lead times, delivery area, examples or reviews, and contact details. |
| 7 | There's no canonical tag. | head | Add `<link rel="canonical" href="https://yourdomain/...">` pointing to the page's own final HTTPS URL. |
| 8 | There's no viewport meta tag, so the page won't scale properly on phones. Google indexes the mobile version. | head | Add `<meta name="viewport" content="width=device-width, initial-scale=1">`. |

### Medium

| # | Issue | Fix |
|---|---|---|
| 9 | The link text is "click here" (line 14), which gives no clue to where the link goes. | Use descriptive text such as `Browse our oak desks`. |
| 10 | There are no Open Graph or Twitter card tags, so shared links will show no preview. | Add `og:title`, `og:description`, `og:image` (1200×630), `og:url` (same as the canonical) and `og:type`. |
| 11 | There's no structured data. This is a local maker, so markup helps. | Add Organization or LocalBusiness JSON-LD with your real name, address and phone. Add Product markup only where the page shows real prices. |
| 12 | The image file names `desk-1.jpg` and `desk-2.jpg` don't describe anything. | Rename them to something like `oak-writing-desk.jpg` and serve WebP or AVIF where you can. |

### Local SEO (you mention Leeds)
Use exactly the same business name, address and phone on the page, in the structured data and on your Google Business Profile. Put "Leeds" in the title, H1 and description.

### Passed
The doctype, `charset="utf-8"` and `lang="en"` are all present.

### Couldn't check from this file
I only had page.html, so none of these were tested:
- `desk-1.jpg`, `desk-2.jpg` and `/shop` aren't in the folder. Check that they load on the live server, because broken images or a 404 on `/shop` would be a further issue.
- robots.txt, the sitemap, HTTPS and redirects, the final URL and slug, and server headers (for example an `X-Robots-Tag: noindex` left over from staging).
- Core Web Vitals, image file sizes, how the page looks on a real phone, and the backlink profile.

I haven't edited the file. I can apply fixes 1–5 and 7–10 now if you send the brand name, domain and the real alt text for each photo.
