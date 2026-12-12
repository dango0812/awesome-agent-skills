I found one problem that blocks launch. Line 5 has `<meta name="robots" content="noindex, nofollow">`, which tells search engines to leave the page out of results and not follow its links. If you launch as it is, the page won't appear in search at all. The other problems are on-page issues.

**Fix now**

1. **The page is set to stay out of search** (`page.html:5`). This is probably left over from staging. Delete the tag, or change it to `index, follow`.
2. **The title is only "Home"** (`page.html:6`). It's what shows as the headline in search results, and it says nothing about what you sell. Use something like `Handmade Oak Desks, Built to Order in Leeds | <Brand>`, about 50–60 characters, with the main term first.
3. **There's no meta description.** Search engines will write their own snippet from whatever text they pick. Add one of up to about 155 characters, for example: `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, see lead times and prices.">`
4. **The page has two H1s** (`page.html:9-10`). "Welcome" is the weaker one and is the first heading on the page. Remove it or make it a smaller heading, and keep "Handmade oak desks" as the only H1.

**Fix soon**

5. **The images have no alt text** (`page.html:12-13`). Search engines and screen readers can't tell what they show. Add short descriptions, such as `alt="Solid oak writing desk with two drawers"`.
6. **The images have no width and height set**, so the page will jump around as they load, which hurts the page-speed score search engines use. Set both sizes. Also compress the images, and lazy-load them if they sit below the first screen.
7. **The link text is "click here"** (`page.html:14`). It doesn't say where the link goes. Change it to something like `<a href="/shop">Browse our oak desks</a>`.
8. **There's no viewport meta tag.** Without it the page shows zoomed out on phones, and search engines rank sites by how they work on mobile. Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.
9. **There's no canonical tag.** Add `<link rel="canonical" href="https://<your-domain>/">` so that versions of the URL with tracking parameters or a trailing slash count as one page.

**Nice to have**

10. **The page is very thin.** One sentence won't do well against other desk makers. Add what people want to know before buying: sizes, finishes, price range, lead time, delivery area, and how a desk is made. Questions as headings, each with a two-sentence answer, also give AI search tools something to quote.
11. **There's no structured data.** Add `LocalBusiness` or `Organization` markup with your name, Leeds address and contact details, plus `Product` markup on the shop pages. It must match what's visible on the page.
12. **There's no Open Graph markup** (`og:title`, `og:description`, `og:image`). Adding it gives the page a proper preview card when someone shares it.

**What I couldn't check**

I only checked the HTML file itself; there are no scripts, so it's what visitors and search engines get. I couldn't check `robots.txt`, the sitemap, redirects, real loading speed, the image file sizes, or whether `/shop` works. Those need the live site or a staging URL, plus Search Console access.
