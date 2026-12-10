# Launch day, review platforms and community

How to run a Product Hunt launch, decide on Show HN, collect the first reviews on business software review sites, build the pages that directory traffic should land on, keep distribution going in communities, and make all of it visible to AI answers.

Keywords: product hunt launch, show hn, launch day, g2 reviews, capterra reviews, trustradius, review collection, review incentives, destination pages, alternative pages, template gallery, reddit marketing, indie hackers, build in public, ai citations, 프로덕트 헌트, 런칭 데이, 리뷰 수집, 리뷰 사이트, 커뮤니티 마케팅, 레딧, 대안 페이지

## When to open this file

Around a software launch, and when review-site listings sit empty. Directory selection and submission are in [directory-submissions.md](directory-submissions.md). The wider launch plan and channels live in the `marketing-copy` card ([social strategy](../marketing-copy/social-strategy.md), [content distribution](../marketing-copy/content-distribution.md)).

## Defaults when nobody can be asked

- No warm audience yet: do not launch on Product Hunt; build the waitlist and community first.
- Never ask for upvotes or message strangers; ask for feedback.
- Reviews: ask real users only, with a direct link; incentives only where the platform allows them and with disclosure.
- All posts and messages are drafts for the owner to send.

## Product Hunt

Product Hunt is the highest-leverage single listing and the easiest to waste. Reports say its ranking now weighs genuine comments over raw upvotes, and that most failed launches had no warm audience or asked for upvotes instead of feedback (practitioner reports, unverified).

Three-week preparation:

| When | Do |
|---|---|
| Days 21 to 14 before | Use the maker account for real: thoughtful comments on a few launches a day, follow active makers, so the account has history. |
| Day 14 | Create the upcoming page and send people to it to collect launch notifications. |
| Day 10 | Optionally ask a known hunter; trade help, not cash. It helps a little, it is not required. |
| Day 7 | Draft the gallery images (1270 by 760), the tagline, the description (about 260 characters), your first comment, and a first comment from a customer. |
| Day 3 | Tell your email list the date and ask who wants a reminder. |
| Day 1 | Test the product in a private window, check the video plays, the call to action reaches sign-up, and the listing preview looks right. |

Launch day:

- Launch at 12:01 a.m. Pacific time on a Tuesday, Wednesday or Thursday to use the whole 24-hour window; weekends draw far less traffic.
- The first two hours decide distribution; have supporters ready (reports cite around 50 early supporters).
- Post the first comment yourself: why you built it, what is different, what to try first.
- Reply to every comment quickly (within about 30 minutes).
- Share with your own audiences: a thread on X, a LinkedIn post, your Slack and Discord communities, your email list, Indie Hackers, direct notes to power users.
- Ask for honest feedback, never upvotes. Do not message strangers; the community flags it and moderators hide posts.

After: publish an honest recap with numbers and lessons on day two, and share it where self-promotion is allowed (Indie Hackers, the subreddit's promotion threads).

Show HN only with a real technical story (architecture, a novel approach, a language or tool you built). Use a plain title ("Show HN: Product, what it does") and no hype; generic launch posts get flagged. Links from Hacker News are nofollow.

## Business software review sites

Listings on G2, Capterra, GetApp, Software Advice and TrustRadius are near worthless without reviews. G2 needs about ten reviews before a product appears on its category grids. The sources report G2 agreed to buy Capterra, GetApp and Software Advice from Gartner in early 2026 (unverified); the three already share listings in some categories.

Ten reviews in thirty days:

1. The day after launch, pick 20 users who completed a meaningful action in the product.
2. Email each personally with the direct review link (no forms or landing pages in between).
3. Offer a modest thank-you only where the platform allows it (G2 and TrustRadius permit small disclosed incentives such as a gift card; Google does not allow incentives for its own reviews).
4. Follow up once after five days, never twice.
5. Expect about half to respond.

Timing and badges:

- G2 publishes seasonal reports with cut-off dates (reported as around late April for summer and late July for autumn); plan the drive to land before a cut-off or wait three months.
- A free G2 badge ("Users Love Us") is reported to need 20 reviews averaging 4.0 or more; grid, momentum and award badges need a paid plan. Skip paid review plans in year one.
- Never write, buy or gate reviews. See [local-reviews-and-citations.md](local-reviews-and-citations.md#earning-reviews) for the rules on asking.

## Where the traffic should land

Directory links and launch traffic are wasted on a generic homepage. Build these first:

1. Alternative pages, one per main competitor (`/alternatives/<competitor>`): an honest feature table, when to choose them, when to choose you, pricing side by side, use cases and questions. They convert far better than general content (sources cite several percent against under two; unverified). Overstating a competitor's weaknesses backfires with readers and with AI systems that cross-check. Method in [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).
2. Use-case and audience pages (`/for/<audience>`, `/use-cases/<use-case>`).
3. A template or asset gallery where the category suits it: one indexable page per template with a keyword H1, a real description, a screenshot, when to use it, a "use this template" button and related templates. One form builder's template library is widely cited as a major source of non-branded sign-ups. Scale rules in [programmatic-pages.md](programmatic-pages.md).
4. An honest roundup of your own category (`/blog/best-<category>-tools`), you plus the main competitors, fairly reviewed.
5. Integration pages (`/integrations/<partner>`) once integrations ship; large automation platforms get a big share of their search traffic this way.

## Community and ongoing distribution

Directories are one-off; community keeps going.

- Reddit. Keep promotion to about one contribution in ten; the rest is genuine help, or accounts get filtered. Friendlier places: r/SideProject, the promotion threads in r/SaaS, r/startups feedback threads, r/Entrepreneur promotion threads, r/nocode, r/IndieHackers, r/alphaandbetausers. Strict and technical only: r/webdev, r/artificial, r/LocalLLaMA. What works: real numbers, screenshots, "what I tried, what happened, what I would change". What fails: hype, vague claims, "check out my tool", asking for votes.
- LinkedIn for business products: three to five posts a week; personal stories with a business lesson, original data, considered contrarian views and document carousels tend to do best. Method in the `marketing-copy` card ([LinkedIn strategy](../marketing-copy/linkedin-strategy.md)).
- X: build-in-public threads on architecture, revenue and decisions.
- Indie Hackers: a launch-day thread, weekly honest updates, and far more comments than posts.
- Dev.to and Hashnode: cross-post technical articles with a canonical link to your own blog.

## Being found in AI answers

Assistants answering "best tool for X" lean on directories, review sites, comparison pages and community threads, so the same work feeds them. On your own pages:

1. One H1 and an ordered heading structure (sources report much higher citation rates for clean structure; unverified).
2. Dense, specific, sourced facts ("cuts setup from two days to two hours, measured across 40 customers") over vague claims.
3. Comparison tables and a plain "what it is" paragraph in the first 100 words.
4. Original research that others will cite.
5. Genuine mentions in Reddit and Hacker News discussions.
6. Claimed Crunchbase, LinkedIn company and Wikidata entries with consistent facts.
7. Listings where agents look: the official MCP Registry, well-graded MCP directories, plugin directories, and llms.txt directories once the file exists.

Check monthly by asking several assistants for the best tools in your category and logging where you appear. Method in [ai-visibility-measurement.md](ai-visibility-measurement.md) and [ai-search-content-patterns.md](ai-search-content-patterns.md).

## Related

- [directory-submissions.md](directory-submissions.md) shares "directory submissions". Readiness, tiers, copy and safe submission.
- [directory-list.md](directory-list.md) shares "launch sites". The catalog.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "alternative pages". Building the landing pages.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "review platforms". Reviews and lists in the link program.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "ai citations". Tracking AI mentions.
- [social strategy](../marketing-copy/social-strategy.md) shares "community". Social channel planning.
