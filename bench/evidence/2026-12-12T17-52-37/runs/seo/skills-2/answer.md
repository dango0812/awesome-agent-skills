I audited `page.html` and it isn't ready to launch. **Line 5 tells search engines to keep the page out of search results**, and that matters more than everything else here put together. Once that's fixed, the page still has a generic title and very little content for search engines to work with.

## Findings, in priority order

| # | Severity | Issue | Evidence | Fix |
|---|---|---|---|---|
| 1 | **Critical** | Search engines are told not to list the page or follow its links | `page.html:5` `<meta name="robots" content="noindex, nofollow">`. This is probably left over from staging. | Delete the line, or use `index, follow`. Also check that the server doesn't send an `X-Robots-Tag: noindex` header. |
| 2 | High | The title says nothing about the business | `page.html:6` `<title>Home</title>`. It's 4 characters, and Google tends to replace generic titles like this with its own text. | Use something like `Handmade Oak Desks, Built to Order in Leeds \| [Brand]` (about 50–60 characters). |
| 3 | High | No meta description | It's missing from `<head>` | Write 120–160 characters saying what you offer, e.g. *"Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish…"* Only include claims that are true. |
| 4 | High | Thin content | The body has one sentence (about 8 words), so there's little for Google or AI answers to rank or quote | Add the real details: sizes, wood and finish options, lead time, price range, delivery area, how ordering works, and who makes the desks. |
| 5 | Medium | No canonical URL | It's missing | Add `<link rel="canonical" href="https://[domain]/">` with the final https URL. |
| 6 | Medium | Two H1 headings, and the first one is generic | `page.html:9–10` have "Welcome" and "Handmade oak desks" | Keep one H1 that names what you sell, e.g. "Handmade oak desks, built to order in Leeds", and delete "Welcome". |
| 7 | Medium | Images have no alt text, width or height | `page.html:12–13` | Add something like `alt="Solid oak writing desk with two drawers"` (describe what each photo really shows) and set `width`/`height`. Missing dimensions make the layout shift as the page loads. Also see the note below about the image files. |
| 8 | Medium | The link text doesn't describe the link | `page.html:14` `<a href="/shop">click here</a>` | Change it to `<a href="/shop">Browse our oak desks</a>`. |
| 9 | Medium | No viewport tag | It's missing, so the page won't display properly on phones | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| 10 | Medium | No local business markup | The page says it's a business in Leeds but has no `LocalBusiness` structured data | Add JSON-LD with the name, address and phone exactly as they appear on your Google Business Profile, and put that address in the visible page as well. |
| 11 | Low | No social sharing tags | No `og:title`, `og:description`, `og:image` or `og:url`, and no `twitter:card` | Add them so links shared on social media and chat apps show a proper preview. |

What already works: the doctype, the `lang="en"` attribute and the UTF-8 charset are fine. Consider `lang="en-GB"` since the business is in the UK.

## Paste-ready `<head>`
Anything in `[brackets]` is a placeholder I couldn't confirm.

```html
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Handmade Oak Desks, Built to Order in Leeds | [Brand]</title>
<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. [Sizes/finishes], [lead time], [delivery area]. Browse the range and order yours.">
<link rel="canonical" href="https://[domain]/">
<meta property="og:title" content="Handmade Oak Desks, Built to Order in Leeds">
<meta property="og:description" content="[same idea as the meta description]">
<meta property="og:image" content="https://[domain]/[image-1200x630].jpg">
<meta property="og:url" content="https://[domain]/">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
</head>
```

## What I couldn't check
I only had the HTML file, so I couldn't check:
- robots.txt, the sitemap or the server's response headers.
- HTTPS and redirects.
- Core Web Vitals (loading speed and layout stability).
- Whether `/shop` loads.
- Image file sizes or formats. `desk-1.jpg` and `desk-2.jpg` aren't in this folder. If they won't be at that path on the live server, the images will show as broken.
- Rankings or search results for queries like "oak desks Leeds".

Once the site is live, run the URL through Google's URL Inspection tool and the Rich Results Test. That confirms the noindex is gone and the structured data is valid.
