# Images and video for search

How to audit and fix images for search and speed (alt text, file names, served formats, sizes, responsive markup, lazy loading, dimensions, metadata, licensing and AI-image labels), produce social and hero images to spec, and make video findable with watch pages, key moments and research data.

Keywords: image seo, alt text, image optimization, webp, avif, responsive images, srcset, lazy loading, fetchpriority, image file size, iptc metadata, digitalsourcetype, ai generated images, og image, video seo, videoobject, key moments, youtube seo, video thumbnail, 이미지 SEO, 대체 텍스트, 이미지 최적화, 이미지 용량, 지연 로딩, 동영상 SEO, 유튜브 SEO, 썸네일, 오픈그래프 이미지

## When to open this file

For image audits, image-heavy templates (products, galleries, recipes), social preview images, and video pages. The speed side of the hero image is in [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md); image and video markup properties in [structured-data-types.md](structured-data-types.md); YouTube as a source for AI answers in [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md).

## Defaults when nobody can be asked

- Judge the format and size actually served to a browser, not the file extension.
- Do not change images the owner has not approved; produce a prioritised list with estimated savings.
- Never suggest a replacement image URL without confirming it returns HTTP 200.
- Do not add metadata or labels to images the owner does not own or control.

## What matters for image search

| Factor | Weight | Where |
|---|---|---|
| Alt text | High: the main text describing the image | `alt` attribute |
| Surrounding content, captions, headings, page title | High: Google uses the page context | The page |
| File name | A light signal | The file path |
| Image quality, size, placement high on the page | Medium | The image and layout |
| Speed and layout stability | Indirect, through page experience | Compression, dimensions |
| Structured data (product, recipe, video) | Enables image-rich features | JSON-LD |
| IPTC creator, credit, copyright | Display in image results, not ranking | File metadata |
| Image sitemaps | Helps discovery of images not found otherwise | Sitemap (see [sitemaps.md](sitemaps.md)) |
| EXIF camera data, IPTC keywords | None | |

Google also finds images through visual understanding (Lens, AI Mode, circle to search), so clear, relevant, original images help beyond their text. Use real `<img>` elements for content images; CSS background images are not indexed as images.

## Alt text

- Every meaningful image has alt text that describes what it shows, for someone who cannot see it. Accessibility first, search second. See the `ui-quality` card ([accessibility](../ui-quality/accessibility-wcag-22.md)).
- Decorative images get an empty `alt=""` (not a missing attribute); `role="presentation"` also marks them. Do not flag those.
- Mention the subject and the distinguishing detail. Use a keyword only when the image actually shows it.
- Length: there is no official limit. About 10 to 125 characters is a common working range; long descriptions belong in a caption or the text.
- Images that are links: the alt text describes the destination.

| Good | Bad |
|---|---|
| Plumber repairing a kitchen sink faucet | image.jpg |
| Red 2024 sedan, front three-quarter view | plumber plumbing plumber services |
| White pleated furnace filter showing the 20x25x1 size on the frame | MERV 13 filter buy online best price |

## Files, formats and sizes

- File names: descriptive, lowercase, hyphenated (`blue-running-shoes.webp`, not `IMG_1234.jpg`).
- Formats: AVIF and WebP for photos (both supported by roughly 95 percent or more of browsers; recheck caniuse before quoting), JPEG as fallback, PNG for graphics needing transparency, SVG for icons and logos. JPEG XL is not yet enabled by default in major browsers; do not rely on it.
- Served format: many sites serve WebP or AVIF from a `.jpg` URL through a plugin or image CDN when the browser asks for it (the response then carries `Vary: Accept`). Fetch each image with a browser `Accept` header and read the real format from the response. A `.jpg` URL that serves WebP is already optimised. If an image cannot be fetched, report its format as unverified.
- Size targets (working thresholds, not Google's):

| Image | Target | Warning | Critical |
|---|---|---|---|
| Thumbnails | Under 50 KB | Over 100 KB | Over 200 KB |
| Content images | Under 100 KB | Over 200 KB | Over 500 KB |
| Hero and banner | Under 200 KB | Over 300 KB | Over 700 KB |

- Serve images from a CDN with long cache lifetimes on image-heavy sites.

Check what is served (Node 18 or newer; pass image URLs as arguments):

```js
// node served.mjs https://example.com/a.jpg https://example.com/b.png
const sniff = (b) =>
  b[0] === 0xff && b[1] === 0xd8 ? "jpeg" :
  b[0] === 0x89 && b[1] === 0x50 ? "png" :
  b.slice(8, 12).toString() === "WEBP" ? "webp" :
  b.slice(4, 12).toString().startsWith("ftypavi") ? "avif" :
  b.slice(0, 3).toString() === "GIF" ? "gif" :
  b.slice(0, 5).toString().includes("<svg") || b.slice(0, 5).toString() === "<?xml" ? "svg" : null;
for (const url of process.argv.slice(2)) {
  try {
    const res = await fetch(url, { headers: { Accept: "image/avif,image/webp,image/*,*/*;q=0.8" } });
    const buf = Buffer.from(await res.arrayBuffer());
    console.log(url, res.status, sniff(buf) ?? "unknown", `${Math.round(buf.length / 1024)} KB`,
      res.headers.get("vary")?.toLowerCase().includes("accept") ? "negotiated" : "");
  } catch (e) {
    console.log(url, "unverified:", e.message);
  }
}
```

## Responsive images, loading and layout

```html
<picture>
  <source srcset="/img/hero-800.avif 800w, /img/hero-1600.avif 1600w" type="image/avif">
  <source srcset="/img/hero-800.webp 800w, /img/hero-1600.webp 1600w" type="image/webp">
  <img src="/img/hero-1600.jpg"
       srcset="/img/hero-800.jpg 800w, /img/hero-1600.jpg 1600w"
       sizes="(max-width: 800px) 100vw, 1600px"
       width="1600" height="900" alt="Describe the hero image"
       fetchpriority="high">
</picture>
```

- `srcset` with width descriptors and `sizes` matching the layout, so phones do not download desktop images.
- The hero or likely `LCP` image: never lazy-loaded, `fetchpriority="high"`, in the HTML rather than injected by script or CSS.
- Below-the-fold images: `loading="lazy"` and `decoding="async"`. Script-based lazy loaders (attributes such as `data-src`, `data-lazy-src`, `data-srcset`, or plugin-specific ones) intentionally omit `loading="lazy"`; report the method rather than calling it missing. Make sure lazy images still appear in the rendered HTML Google sees.
- Always set `width` and `height` (or a CSS `aspect-ratio`) to prevent layout shift.

## Metadata, licensing and provenance

- IPTC or XMP creator, credit line and copyright can show in image results. They are not ranking factors. WebP carries XMP and EXIF but not IPTC natively; tools such as exiftool write the XMP equivalents.
- Licensable badge: provide either `ImageObject` markup with `license` and `acquireLicensePage`, or IPTC fields for the licensor URL and web statement of rights.
- Provenance: Google reads content credentials (C2PA) and its own SynthID watermark for "about this image" information; coverage changes, so verify before promising display.

```bash
# Read metadata
exiftool -IPTC:all -XMP:all image.jpg
# Add creator and copyright
exiftool -overwrite_original -IPTC:By-line="Example Studio" -IPTC:Credit="Example Co" \
  -IPTC:CopyrightNotice="Copyright 2026 Example Co" -XMP:Creator="Example Studio" image.jpg
# Convert to WebP keeping metadata, and make responsive widths
cwebp -q 82 -metadata all image.jpg -o image.webp
magick image.jpg -resize 800x -quality 82 image-800.webp
```

### AI-generated images

Merchant Center requires product images made with generative AI to carry the IPTC `DigitalSourceType` value `trainedAlgorithmicMedia`; unlabelled images can be disapproved. AI-generated product titles and descriptions must also be identified in the feed. Values Google reads: `trainedAlgorithmicMedia` (fully generated), `compositeSynthetic` (mix of captured and generated), `algorithmicMedia` (made by an algorithm without training data), `compositeWithTrainedAlgorithmicMedia` (for example AI inpainting on a real photo); `digitalCapture` marks a real photograph.

```bash
exiftool -XMP-iptcExt:DigitalSourceType="https://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia" product.jpg
# Find images missing the label
exiftool -if 'not $XMP-iptcExt:DigitalSourceType' -filename *.jpg *.webp *.png
```

Ask the owner which images are AI-made before labelling; never guess.

## Social and hero images to spec

| Use | Shape | Size and notes |
|---|---|---|
| Open Graph and social preview | About 1.91 to 1 | 1200 by 630 px, under about 300 KB, text minimal and away from edges; set `og:image`, `og:image:width`, `og:image:height`, `og:image:alt` |
| Blog hero | 16 to 9 | At least 1200 px wide for large previews in Discover (with `max-image-preview:large`); compressed under about 200 KB |
| Product photo | 4 to 3 or 1 to 1 | Clean background, several angles, at least 50,000 pixels for merchant listings |
| Square social | 1 to 1 | 1080 by 1080 px |
| Tall pin or infographic | 2 to 3 | Clear text hierarchy; large text renders badly in generated images, so add text afterwards |
| Favicon and touch icon | 1 to 1 | 48 px multiples for the search favicon, 180 by 180 for the Apple touch icon |
| Video thumbnail | 16 to 9 | 1280 by 720 px |

Resize and crop with ImageMagick:

```bash
magick input.png -resize 1200x630^ -gravity center -extent 1200x630 og.webp
magick input.png -resize 1280x720^ -gravity center -extent 1280x720 video-thumb.jpg
magick input.png -fuzz 5% -transparent white product-transparent.png
magick input.png -resize 48x48 favicon-48.png
```

When generating images with an AI tool: describe the subject, action, setting, composition, lighting and style in plain sentences (not tag lists), set the aspect ratio first, keep any text under about 25 characters, put critical details early, refine with follow-up edits, and estimate the cost before batches. After generating: write alt text, rename descriptively, convert to WebP, compress to the targets above, add `ImageObject` markup where useful, and label the file as AI-generated where required.

Auditing social images across a site: share of pages with `og:image`, share at the right size, `ImageObject` usage in markup, modern format adoption, average image size; then a plan of pages missing images, ordered by traffic.

## Video

- Give each important video its own watch page where the video is the main content, with a title, description, transcript and the player high on the page. Google rarely shows video results for pages where the video is secondary.
- Make the video file or player discoverable: `VideoObject` markup with `name`, `thumbnailUrl`, `uploadDate`, plus `contentUrl` or `embedUrl` and `duration`; a video sitemap for large libraries. Players that load only after interaction may hide the video from Google.
- Key moments: `Clip` markup with your own timestamps, or `SeekToAction` so Google can find them; on YouTube, timestamps in the description do the same.
- Thumbnails must load for Google (not blocked by robots.txt), be at least 60 by 30 px (larger in practice), and stay stable.
- Live streams: `BroadcastEvent` with `isLiveBroadcast` for the live badge, and the Indexing API is allowed for livestream pages.
- Hosting choice: YouTube brings its own audience and appears in Google's video results, but the views stay on YouTube; self-hosting or a video platform keeps visitors on the site. Many brands do both: the main video on the site page and a version on YouTube linking back.
- YouTube optimisation: a clear title with the main term early, a full description with links and chapters, captions (uploaded, not only automatic), a custom thumbnail, playlists by topic, and pinned comments answering common questions.

Research data. The YouTube Data API v3 gives public video, channel and comment data with an API key: `search.list` costs 100 quota units per call, `videos.list`, `channels.list` and `commentThreads.list` cost 1 each, against a default of 10,000 units a day. Use it to see which videos rank for a topic, their titles, lengths, views and comments, and what questions viewers ask.

## Audit output

```text
Image audit: [URL or site]
Totals: images, missing alt, oversized, legacy format served, no dimensions,
        lazy-loaded hero, hero not prioritised
Largest savings first: image, current size, served format, issues, estimated saving
Fixes: convert N images, add alt to N, add dimensions to N, lazy-load N below the fold,
       compress N, label N AI-generated product images
Video: watch pages, markup, key moments, thumbnails, sitemap
Not checked: images that could not be fetched (format unverified)
```

## Related

- [speed-and-core-web-vitals.md](speed-and-core-web-vitals.md) shares "lcp image". The hero image and page speed.
- [structured-data-types.md](structured-data-types.md) shares "videoobject". Video and image markup properties.
- [ecommerce.md](ecommerce.md) shares "product images". Product photo rules and feeds.
- [on-page.md](on-page.md) shares "open graph". Social tags on the page.
- [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md) shares "youtube". YouTube as a source for AI answers.
- [frontend performance](../experiment-loop/frontend-performance.md) shares "image optimization". Performance work in the build.
