# Marketing image creation

Produce marketing images (article heroes, social graphics, product mockups, banners, link preview images, brand assets) by picking generation, editing, design tools, screenshots or stock, prompting models well, and optimizing the result for the web.

Keywords: marketing image, ai image generation, image prompt, blog hero image, social graphic, product mockup, banner size, og image, link preview, image optimization, webp, alt text, brand asset, 마케팅 이미지, AI 이미지 생성, 이미지 프롬프트, 배너 사이즈, 썸네일, 이미지 최적화, 목업

## Before starting

Read the context file and any brand or design file first ([positioning-context-doc.md](positioning-context-doc.md), [brand-guidelines.md](brand-guidelines.md)). Take colors, type, logo files and photo or illustration style from them, and place the real logo files instead of redrawing the mark. Then settle the image type and placement (site, social, directory, app store, email), the dimensions, existing brand assets, photographic or illustrated, one-off or template, which tools you can access and the budget, and whether the image must be tuned for page speed.

Headless default: produce one primary image at the largest size needed, then crops for each placement, and state the tool choice and why.

## Choose the approach

| Approach | Good for | Typical options | Use when |
|---|---|---|---|
| AI generation | Original images from text | Several model families (below) | Article heroes, social graphics, lifestyle scenes |
| AI editing | Changing an existing image | Models that accept an input image | Background removal, style changes, variants |
| Design tools | Templated, on-brand assets | Template editors, interface design tools | Profile banners, social templates, slides |
| Screenshot plus overlay | Real product interface | Browser capture plus code overlays | Mockups, feature announcements |
| Stock photos | Generic business scenes | Free stock libraries | Speed matters more than uniqueness |

## Model families

Models, versions and prices change every few months. The source checked these against vendor docs on 2026-11-19; recheck before pinning a model ID or quoting a price.

| Family | Stated strengths | Notes |
|---|---|---|
| Gemini image | Editing, many reference images per request (up to 14), short text | Tiers from a low-cost light model to a pro model |
| Flux | Photorealism, generation and editing from up to ten references | Has an open-weights variant for local non-commercial use and cheaper draft tiers |
| Ideogram | Text and typography inside the image, style references | Strong for banners and graphics that need a headline |
| GPT Image | General purpose, editing, conversational use | Older model IDs are on a shutdown schedule, so check the deprecation page |
| Midjourney | Stylized, art-directed visuals | No official public `API`, so manual exploration only |
| Recraft | Vector output, illustration, brand styles | Prepaid units |
| Stable Diffusion | Self-hosting and fine-tuning | Open weights; free under a revenue threshold per its license |

Which to try. Treat these as options to compare, not a ranking; run the same brief through two or three.

- Text or a headline in the image: the text-focused models (Ideogram, Gemini image, GPT Image, Recraft).
- Consistency across many images of one product or brand: multi-reference models (Flux, Gemini image) or brand styles (Recraft).
- Editing an existing image in place: Gemini image, Flux, GPT Image.
- Vector or illustrated brand assets: Recraft for vector, Midjourney for stylized raster.
- Polished art direction: Flux or Midjourney.
- Volume at low cost: the cheap tiers of Flux or Gemini, or self-hosted Stable Diffusion.

## Prompting

Formula. Subject, then setting, then style, then lighting, then composition, then technical specs.

Examples.

- Software article hero. A clean workspace with a laptop showing a colorful analytics dashboard, a coffee cup and notebook, bright window light from the right, shallow depth of field, commercial photography, 1200 by 630.
- Announcement graphic. Flowing gradient in deep purple and electric blue, geometric shapes forming a network, strong rim light on the edges, clean modern tech look, 1080 by 1080.
- Product lifestyle. A person in a modern office smiling at a tablet showing a project board, warm candid photo, natural light, medium shot, editorial style.
- Profile banner. Wide abstract navy and teal background with a faint grid and soft gradient, muted corporate look, 1584 by 396, no text, room for a logo on the left third.
- Directory gallery image. A product screenshot on a clean gradient with a soft shadow and slight 3D tilt, bright professional look, 1270 by 760.

Style words. Photographic (commercial photography, editorial, natural light, shallow depth of field, a named camera body). Clean corporate (minimal, bright and airy, white background). Illustrated (flat vector, isometric 3D render, hand-drawn sketch, watercolor, line art). Abstract brand (flowing gradient, geometric pattern, abstract data visual, particles, holographic). Tech (dark mode look, neon accent light, frosted glass panels, futuristic minimal).

| Lighting | Effect | Good for |
|---|---|---|
| Natural | Warm, organic | Lifestyle, editorial |
| Studio | Even, controlled | Product shots |
| Rim | Dramatic edges | Heroes, abstract |
| Soft directional | Gentle dimensional shadows | Article headers |
| Volumetric | Light rays, atmosphere | Cinematic scenes |
| Flat | No shadows | Icons, diagrams |
| Golden hour | Warm orange | Outdoor lifestyle |
| High key | Bright, few shadows | Clean corporate |

| Composition | Effect | Good for |
|---|---|---|
| Rule of thirds | Subject off center | Editorial, lifestyle |
| Centered | Subject in the middle | Products, icons |
| Wide panoramic | Expansive | Banners, headers |
| Close-up or macro | Detail | Texture, product detail |
| Overhead | Top-down | Desk setups, flat lays |
| Negative space | Room for text | Headers, banners |
| Symmetrical | Formal balance | Corporate, luxury |

Model habits. Gemini image edits uploaded images, handles short headlines and likes detailed prompts. Flux is chosen for multi-reference brand consistency; references beat style words, so prompts can be shorter, and draft tiers suit volume. Ideogram keeps text to three to five words for reliability and offers prompt auto-enhancement. GPT Image follows detailed prompts but may rewrite them, so test headlines before relying on them. Midjourney uses flags such as a raw style and an aspect ratio flag and suits manual hero exploration; text is harder to control there.

| Mistake | Why it fails | Fix |
|---|---|---|
| "A professional image" | No visual detail | Name subject, setting, style, light |
| A paragraph of text in the image | Models cannot render it | Three to five words at most; add the rest afterward |
| "Make it look good" or "make it viral" | Not visual instructions | Name the look |
| Prompts over about 200 words | Models lose focus | 40 to 80 specific words |
| No ratio | Random size | Always state dimensions or ratio |
| "Logo bottom right" | Placement is unreliable | Add logos afterward |
| Asking for product screenshots | Models invent interfaces | Capture real screens |

Batch workflow for a series. Make three or four test images in different styles, pick the winner for brand fit, save its exact prompt as the template, feed the winning image back as a style reference, generate the variants, then add text, logos and crops in post.

Cost habits. Draft on cheap tiers and upgrade only finals; use references instead of long prompts to cut retries; batch similar requests in one session; reuse backgrounds and textures; crop, overlay and recolor in code instead of regenerating.

## Design tools versus generation

| Scenario | Design tool | Generation |
|---|---|---|
| Strict brand rules | Yes | Maybe, with strong references |
| Twenty size variants of one design | Yes, with auto resize | No |
| A unique article hero | No | Yes |
| A recurring social template | Yes | No |
| Mockup with real interface | No, use screenshots | No, it invents the interface |
| Abstract creative visual | No | Yes |

Template editors suit non-designers needing polished output fast, with brand kits and one-click resizing, though templates can look generic and automation access is limited. Interface design tools suit teams with design systems and pixel-level needs and can feed templated preview images; they need design skill.

## Workflows by image type

Article heroes. Pick a visual metaphor for the topic, generate (photographic model, or a text model if a headline is needed), use 1200 by 630 so it doubles as the link preview, or 1920 by 1080 for full width, then compress under about 200 `KB` and serve WebP with a fallback.

Social graphics. Make the concept at the largest size, then resize or crop per platform, add text overlays in post if needed, and export at exact sizes.

| Platform | Size | Ratio |
|---|---|---|
| X | 1200 by 675 | 16 by 9 |
| LinkedIn feed | 1200 by 627 | 1.91 to 1 |
| Instagram feed | 1080 by 1080, or 1080 by 1350 | 1 by 1 or 4 by 5 |
| Stories | 1080 by 1920 | 9 by 16 |
| Facebook link share | 1200 by 630 | 1.91 to 1 |

Product mockups. Never generate product interfaces. Capture real screens at double resolution, frame them in browser, laptop or phone templates, add callouts, labels or before and after views, and draw annotations with code overlays when templated.

Profile and listing banners.

| Placement | Size | Note |
|---|---|---|
| LinkedIn personal cover | 1584 by 396 | Keep the center safe |
| LinkedIn company cover | 1128 by 191 | Larger uploads up to 4200 by 700 are recommended |
| X header | 1500 by 500 | The avatar covers part of it |
| Product Hunt gallery | 1270 by 760 | Up to six images |
| Review site profile | 1280 by 720 | Real screenshots preferred |
| Code repository social preview | 1280 by 640 | Shows in link cards |
| Google Play feature graphic | 1024 by 500 | Required for the listing |
| App store screenshots | Varies by device | See [aso-strategy.md](aso-strategy.md) |

Banner rules. Keep text minimal because banners show small on phones, center anything critical because devices crop edges differently, show the real product on directories, keep colors, fonts and logo placement consistent, refresh seasonally, and check readability at actual display size. Directories get real screenshots with light annotation; profiles get brand colors, a tagline and an optional product shot.

Brand assets. Always design or commission logos, since generated logos are inconsistent and not vector. App icons can start from generated concepts and be refined by hand. Illustrations can be explored with generation and finished in a design tool. Derive favicons from the logo, and use platform-provided social icons.

## Optimization

| Format | Best for | Note |
|---|---|---|
| WebP | Photos and graphics, the default | About 96 percent browser support per the source |
| `AVIF` | Smallest files | About 94 percent support per the source |
| `JPEG` | Fallback | Universal |
| `PNG` | Transparency, screenshots | Lossless |
| `SVG` | Logos, icons, illustrations | Vector |

Checklist. Serve WebP with a fallback (a picture element or a delivery network that auto-converts). Resize to display size. Compress photos at quality 75 to 85 and screenshots near lossless. Lazy-load images below the fold. Set width and height to prevent layout shift (`CLS`). Use a delivery network with automatic optimization. Write descriptive alt text without stuffing. The hero image is often the largest contentful paint element, so oversized heroes slow the whole page.

Typical command-line steps are converting to WebP at quality 80, batch converting a folder, and stripping metadata from `JPEG` files at quality 80.

## Link preview images

Every shareable page needs a preview image or the link looks broken in chats and feeds. Set the `og:image` tag with width 1200 and height 630, plus the large-image card type and image tag for X. For pages with dynamic content (posts, profiles), render preview images from a template with page data at build time or at the edge, which suits large programmatic page sets.

## Common mistakes

1. Generated product interfaces instead of real screenshots.
2. Skipping optimization.
3. No preview image.
4. Wrong ratio for the placement.
5. Text-heavy images from models weak at text.
6. No style direction.
7. Inconsistent brand visuals across a set.
8. Huge uncompressed images on landing pages.

## Related

- [video-ai-prompting.md](video-ai-prompting.md), ai image generation, reference frames for image to video.
- [adcreative-static-templates.md](adcreative-static-templates.md), product mockup, static ad image layouts.
- [social-carousels.md](social-carousels.md), social graphic, multi-slide image posts.
- [brand-guidelines.md](brand-guidelines.md), brand asset, colors, type and logo rules.
- [aso-strategy.md](aso-strategy.md), banner size, app store screenshots.
