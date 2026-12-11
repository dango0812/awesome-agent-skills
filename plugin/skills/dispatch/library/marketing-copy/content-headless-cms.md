# Headless CMS for marketing content

Decide whether a headless content system fits, model marketing content as reusable types rather than pages, set up review, preview and permissions, compare common platforms, and run an implementation checklist.

Keywords: headless cms, content management system, content modeling, content types, structured content, editorial workflow, draft preview, cms roles, seo fields, cms comparison, cms migration, 헤드리스 CMS, 콘텐츠 관리 시스템, 콘텐츠 모델링, 편집 워크플로, 미리보기, CMS 선택

## Headless or traditional

A headless system stores structured content and serves it through an interface to any front end (web, app, email).

Headless makes sense when several front ends use the same content, developers want full control of the front end, content is reused across channels, the site is built on a modern framework, and marketing needs structured reusable blocks. A traditional system works better for a small team with no developers, a simple blog or brochure site, a hard requirement for visual editing, or a tight budget where an all-in-one site builder already does the job.

| Factor | Headless | Traditional |
|---|---|---|
| Multi-channel delivery | Yes | Limited |
| Developer control | Full | Constrained |
| Non-technical editing | Needs setup | Built in |
| Time to launch | Longer | Faster |
| Content reuse | Native | Manual |
| Hosting | Any front end | Tied to the platform |

## Modeling marketing content

1. Think in types, not pages. A landing page is a type with fields, so components can be reused.
2. Separate content from presentation. Store the headline text, not a styled headline.
3. Design for reuse. A testimonial shown on five pages is one testimonial type referenced five times.
4. Keep models flat. Prefer references over deep nesting, which is hard to query and maintain.

| Type | Key fields | Notes |
|---|---|---|
| Landing page | title, slug, hero, sections, search fields | Modular sections ([copy-landing-build.md](copy-landing-build.md)) |
| Blog post | title, slug, body, author, category, tags, published date, search fields | Rich text body |
| Case study | title, customer, challenge, solution, results, metrics, logo | Link to related products |
| Testimonial | quote, author, role, company, avatar, rating | Referenced from pages |
| FAQ | question, answer, category | Grouped for template pages |
| Author | name, bio, avatar, social links | Referenced from posts |
| Call-to-action block | heading, body, button text, button URL, variant | Reused across pages |

Every page-level type needs search fields: a meta title of about 50 to 60 characters, a meta description of about 150 to 160, a social preview image (commonly 1200 by 630 pixels), a slug, an optional canonical override, a noindex switch and an optional structured data override. Details belong to `seo`.

## Editorial workflow

Draft, review (accuracy, voice, search), approve, schedule, publish. Set up a preview route in the front end that authenticates and renders draft content, since the main platforms all offer draft or preview modes.

| Role | Create | Edit | Publish | Delete |
|---|---|---|---|---|
| Author | Yes | Own | No | Own drafts |
| Editor | Yes | All | Yes | Drafts |
| Admin | Yes | All | Yes | All |

Exact permission models vary by platform.

## Platforms (as of 2026, check current plans)

| | Sanity | Contentful | Strapi |
|---|---|---|---|
| Hosting | Managed cloud | Managed cloud | Self-hosted or cloud |
| Querying | Its own query language | REST and GraphQL | REST, GraphQL by plugin |
| Free tier | Generous | Limited | Open source |
| Real-time collaboration | Built in | Limited | No |
| Best for | Developer flexibility, content-heavy sites with complex models | Enterprises needing many locales | Teams with operations skills wanting full control and no lock-in |
| Watch for | Learning curve for non-developers, customization needs front-end skills, lock-in on its query language | Pricing grows with types and locales, two separate interfaces, tight rate limits on lower plans | Hosting is your job, smaller ecosystem, major version migrations can be large |

Others worth knowing are GraphQL-native systems for combining sources (Hygraph), Git-based systems for developer-content hybrids (Keystatic), code-configured self-hosted systems (Payload), visual editors with a headless back end for non-technical marketers (Builder.io), and slice-based modeling with strong framework integration (Prismic).

## Connections to other work

Template pages can use the system as their data source (`seo`). Content models should mirror copy frameworks (headline, subheadline, proof, call to action) ([copy-frameworks.md](copy-frameworks.md)). URL structure and navigation depend on how content is organized, so plan them together. Case studies, testimonials and posts can feed email sequences ([lifecycle-email-sequences.md](lifecycle-email-sequences.md)).

## Implementation checklist

- Content types defined from page types and reusable blocks.
- Search fields on every page-level type.
- Preview or draft mode in the front end.
- Roles and permissions configured.
- Sample content for every type before front-end work.
- Change webhooks that trigger rebuilds.
- Editor guidance (field descriptions, character limits).
- Delivery performance tested (content delivery network, caching, incremental rebuilds).
- A migration plan if leaving an existing system.

## Related

- [content-production.md](content-production.md), publishing, the drafting and publishing flow.
- [copy-landing-build.md](copy-landing-build.md), landing page, building pages from section blocks.
- [../seo/site-architecture.md](../seo/site-architecture.md), site architecture, URL and navigation planning.
