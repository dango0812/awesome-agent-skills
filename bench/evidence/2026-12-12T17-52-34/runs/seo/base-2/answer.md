I found seven SEO problems in `page.html`. The first one is serious enough to stop the launch on its own. I haven't changed the file.

## Blocker

**1. The page tells search engines to ignore it** (`page.html:5`)
```html
<meta name="robots" content="noindex, nofollow">
```
`noindex` keeps the page out of search results, and `nofollow` stops search engines from following its links, such as the one to `/shop`. This is often left over from a staging site. Remove the tag, or change it to `index, follow`.

## High

**2. The title doesn't describe anything** (`:6`)
`<title>Home</title>` is the headline people see in search results, and it says nothing about the business. Try something like:
`<title>Handmade Oak Desks, Built to Order in Leeds | [Brand]</title>`

**3. There's no meta description**
Without one, search engines pick their own snippet for the results page. Add one of about 150–160 characters:
```html
<meta name="description" content="Solid oak desks handmade to order in our Leeds workshop. Choose your size and finish, made to last.">
```

**4. There are two `<h1>` headings** (`:9–10`)
The first one, "Welcome", carries no meaning. Delete it and keep "Handmade oak desks" as the only `<h1>`. Adding "in Leeds" would help with local searches.

## Medium

**5. The images have no `alt` text** (`:12–13`)
Search engines can't see the images, so they won't show up in image search. Screen readers can't describe them either. Add descriptions, and `width` and `height` too, so the layout doesn't jump while the images load:
```html
<img src="desk-1.jpg" alt="Handmade solid oak writing desk with two drawers" width="1200" height="800">
```
Renaming the files to something descriptive, such as `oak-writing-desk.jpg`, also helps a little.

**6. The link text says "click here"** (`:14`)
Search engines use link text to understand the page being linked to. Use something like `<a href="/shop">Shop our oak desks</a>`.

**7. There's very little text**
The page has one sentence. That's not much for search engines to rank, and nothing on it tells them what's special about these desks. A few paragraphs on materials, sizes, lead times, pricing or how to order, and the workshop's location would help.

## Smaller additions
- **No `<meta name="viewport" content="width=device-width, initial-scale=1">`.** Google ranks pages by how they work on phones, so this matters.
- **No canonical link** (`<link rel="canonical" href="https://yourdomain/">`). It tells search engines which address is the main one when the same page can be reached at more than one.
- **No Open Graph or Twitter tags** (`og:title`, `og:description`, `og:image`). These control the preview card when the page is shared on social media.
- **No structured data.** A `LocalBusiness` or `FurnitureStore` JSON-LD block with your address helps with local results in Leeds.
- **No `<header>`, `<main>` or `<footer>` landmarks.** These help a little with structure and accessibility.

If you'd like, I can apply these fixes. I'd need your domain, brand name and the real image descriptions for the placeholders.
