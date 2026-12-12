I found eight SEO problems in `page.html`. The first one alone would keep the page out of search results.

## Must fix before launch

1. **The page tells search engines to stay away** (`page.html:5`). `<meta name="robots" content="noindex, nofollow">` keeps the page out of search results and stops crawlers following its links. It's probably left over from staging. Remove it, or change it to `index, follow`.

2. **The title is just "Home"** (`page.html:6`). It doesn't say what you sell or where. Something like `<title>Handmade Oak Desks, Built to Order in Leeds | [Brand]</title>` would work, kept to about 60 characters.

3. **There's no meta description.** Without one, Google picks its own snippet. Add one of about 150 characters, for example: `<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. ...">`

4. **There's no viewport meta tag.** Without it the page renders as desktop-width on phones, and Google judges sites on their mobile version. Add `<meta name="viewport" content="width=device-width, initial-scale=1">`.

## Should fix

5. **There are two `<h1>` headings** (`page.html:9-10`). "Welcome" says nothing about the page. Remove it, or make it a small tagline, and keep "Handmade oak desks" as the only `<h1>`.

6. **The images have no `alt` text** (`page.html:12-13`). Search engines can't tell what they show, and screen readers can't describe them. Use descriptive text, such as `alt="Solid oak writing desk with two drawers"`. Also add `width` and `height` so the layout doesn't shift while images load (a Core Web Vitals score), and `loading="lazy"` on images below the fold. Better file names than `desk-1.jpg` would help a little too.

7. **The link text is "click here"** (`page.html:14`). It tells search engines nothing about the page it points to. Use something like `<a href="/shop">Browse our oak desks</a>`.

8. **There's very little content.** One sentence gives Google little to rank. Add a few paragraphs on materials, the build process, lead times, pricing and delivery area.

## Nice to have

- A canonical tag (`<link rel="canonical" href="https://yourdomain/">`) to stop duplicate-URL problems.
- Open Graph and Twitter tags (`og:title`, `og:description`, `og:image`) so links look good when shared.
- `LocalBusiness` structured data (JSON-LD) with your Leeds address, which helps in local search.
- A footer with your business name, address and phone number, matching your Google Business Profile.

I can apply these fixes to the file if you want. You'll need to give me the real domain and brand name for the title, canonical and structured data.
