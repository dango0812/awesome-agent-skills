# Teardown signals, voices, content patterns and landscape

The evidence most teardowns skip (infrastructure, archives, paid promotion, counters), what the team says in public, what the winning posts share, and how to compare a whole category before picking one company to study.

Keywords: hidden signals, dns records, spf, certificate transparency, subdomains, wayback, headline history, sitemap growth, job posts, founder interviews, content teardown, top third, contact sheet, landscape, category comparison, table stakes, 숨은 신호, 경쟁사 채용공고, 콘텐츠 분석, 경쟁 구도, 카테고리 비교, 서브도메인

## Hidden signals (stage 5)

Infrastructure, archives and third-party footprints show moves the company never announced, often with exact dates, and most of it is free.

### Infrastructure

| Signal | Where to look | What it shows |
|---|---|---|
| DNS records | `TXT`, `MX` and `CNAME` lookups (any DNS lookup tool or `nslookup -type=TXT domain`) | Email senders named in `SPF` and `MX`, domain verifications for connected tools (ad platforms, payment, AI vendors), and the platforms behind `go.`, `help.`, `docs.`, `community.` subdomains |
| Certificate logs | A certificate transparency search such as crt.sh | Every subdomain with the date its first certificate was issued, usually days before launch (free tools, showcases, creator programs, campaigns, enterprise pages, new products) |
| Page scripts | Page source today and in archived copies | Ad pixels, analytics, testing, affiliate and lifecycle tools, dated by their first archived appearance |
| `UTM` parameters | Links in their posts, ads, emails and partner pages | How they name campaigns and which partners they track |
| `robots.txt` and `llms.txt` | `/robots.txt`, `/llms.txt` | Which AI crawlers they allow and whether they publish an AI-readable summary (see `seo`) |

Each new subdomain, verification or mail tool is a candidate move. Date it, label it Inferred, and confirm with a second source where you can. A new `creators.` subdomain plus a creator program page is Observed.

### Archives

| Signal | Source | What it shows |
|---|---|---|
| Headline history | Archived homepages month by month | Every change to the main headline, title and meta description, dated against the curve. A switch from a vague promise to a search phrase ("Build anything" to "AI app builder") means search began driving positioning |
| Pricing history | Archived pricing pages | When prices and plans changed |
| Sitemap growth | Archived sitemaps | Sitemap size by month and when each page family first appeared |
| Logo wall | Archived homepages | Who they landed and when. Startup logos giving way to enterprise logos dates a move upmarket |
| Case studies | Archived `/customers` | How the ideal customer changed (industry, size, use case) |
| Old landing pages | The archive's URL index for `/lp/`, `/go/`, `/try/` | Retired campaign pages and their offers |

### Paid promotion outside ad libraries

| Signal | How to find it |
|---|---|
| Newsletter sponsorships | Search "sponsored by [company]", "presented by [company]" on newsletter platforms and in the category's big newsletter archives |
| Podcast ads | Transcripts and show notes with "brought to you by [company]" and vanity URLs like `company.com/show` |
| YouTube sponsorships | Descriptions with the company's link and sponsored or partner wording |
| Affiliates | The company's domain with `?via=`, `?ref=`, `?aff=`, `?fpr=` or `/go/` links, and affiliate pages on review sites |
| Coupon and deal sites | "[company] coupon", "promo code", lifetime-deal listings. Heavy presence means discount-led acquisition |
| Events | Sponsor pages of the category's main events and the company's own events page |
| Creator programs | `creators.`, `ambassadors.` or `/partners` pages |

For each, record the date, placement, offer or code, and landing page. Repeated vanity URLs and codes show which placements they kept buying.

### Growth counters off the website

| Counter | Where |
|---|---|
| Review count and velocity | App stores and review sites. A sudden spike usually means a review campaign, which is a move |
| App store rank and ratings | Store history (see [aso-strategy.md](aso-strategy.md)) |
| Developer adoption | Monthly package downloads, repository stars, container pulls, contributors |
| Browser extensions | Extension store user counts (archives hold old counts) |
| Community size | Member counts on invite pages, subreddit subscribers |
| Marketplace listings | Integration marketplaces, when each listing appeared and install counts |
| Open metrics | Public revenue or traffic dashboards. These are Observed, not estimates |
| AI referral traffic | Referrals from assistant domains in a traffic tool |
| AI visibility over time | The prompt tracker, as share of voice by month |

A counter with dates goes on the timeline. Complaints inside reviews feed [competitors-weak-spots.md](competitors-weak-spots.md).

### How they see the market

- Which competitors they target. The names in their `/vs`, `/compare` and `/alternatives` pages and paid search ads.
- Which segments they pay for. Landing pages behind their ads, by audience or industry.
- What their chat bot and sales team say about competitors (from going inside).
- Which partners they co-market with. Integration pages, joint webinars, partner directories.

If they target the user directly, the plays should include the user's own comparison pages ([competitors-comparison-pages.md](competitors-comparison-pages.md)).

## Team voices (stage 4)

Interviews and talks are often the strongest evidence a teardown gets, because people say outright what worked, when and why. Job posts say what comes next.

### Who and where

Start with founders, the CEO and heads of growth, marketing, product, sales, partnerships, community and developer relations. Find them on team and press pages, blog bylines, social bios that name the company, podcast guest pages, speaker lists and funding announcements. Keep to people speaking publicly in a work capacity. Never profile private lives or contact anyone.

| Source | How to find it |
|---|---|
| Podcasts | "[name] podcast", "[company] founder interview", podcast app search |
| Video talks | "[name]" and "[company] [conference]", sorted by views |
| Conference talks | Event sites and slide-sharing sites |
| Threads | Their top posts and searches for "how we grew", "lessons", "ARR", "users" from their handle |
| Blogs and newsletters | Own blog, guest posts, investor blogs, growth newsletters that interviewed them |
| Founder AMAs | Reddit, Hacker News, Indie Hackers, launch-site maker comments |

Get the words from published transcripts or captions. Many podcast feeds carry a transcript tag, and many shows also post to video sites. Save each transcript with its source link.

### Extracting claims

Pull every growth claim into `voices.csv` with columns `said_on,person,role,source,claim,topic,dated_to,quote,link`.

- Topics are channel, tactic, number, mistake, hire, pricing, positioning, ICP, what's next.
- `dated_to` is when the thing happened ("our first thousand users came from Reddit in early 2024"), often different from when it was said.
- Quote the exact words, short. Label every claim reported.
- Each dated claim also becomes a row in the moves file (Inferred, reported).

Then look for claims the data backs (strong evidence), claims it does not back (founders remember the story, not always the order), things they say did not work (straight to plays to skip), and phrases repeated across interviews (their rehearsed positioning).

### Job posts as strategy documents

Read full current and past posts, not only titles. Public applicant-tracking boards list current roles. Archived careers pages and job boards hold old ones. Save a monthly jobs file so watch mode can spot new roles.

From each post take the mandate ("own our product-led motion", "scale template pages to ten thousand", "launch our partner program", "build our first outbound team"), the numbers (team size, targets, budgets), tools named, who the role reports to, and the first-seen date. Add each mandate as a move of kind hire.

## Content patterns (stage 6)

This covers what the company publishes. What others say about it belongs to the social and creators row of the funnel read.

### Sampling

- Only accounts linked from the target's site or whose bio links back. Founders' accounts count when the site or press links them.
- Up to 100 posts from the last 180 days per channel, saved with the pull date.
- Skip posts younger than 10 days, since their numbers are still moving.

| Channel | Score posts by |
|---|---|
| YouTube | Views (long videos and Shorts scored separately) |
| TikTok | Views, saves and shares as tiebreak |
| Instagram | Likes plus comments (views for reels when shown) |
| X | Views |
| LinkedIn | Reactions plus comments |
| Reddit | Score |

### Thirds

Rank posts within one channel with code and split them into thirds. Compare the top third with the bottom third and leave out the middle, which blurs the contrast. Never compare scores across channels. With fewer than 24 settled posts on a channel, list them with numbers and call no pattern.

### Reading images

Download the thumbnail, cover or first slide of every top-third post and as many bottom-third posts, in one batch (some platforms' media links expire within hours). Open each file before describing it. What the image shows is Observed, why it works is Inferred. A file that did not download is "not read". Never describe an image from its caption.

### What to note per channel

- YouTube. Title (word count, number or money figure, first person, question, brackets, the promise), thumbnail (face and expression, text and its word count, product or outcome, split or before and after, main color, logo), whether the thumbnail repeats the title or adds a second idea, format and length, series or one-offs.
- TikTok. Cover frame and its text, caption first line and on-screen text in the opening seconds, format (talking head, screen recording, slideshow, skit, green screen, duet or stitch), trending or original sound, length, hashtag count, rhythm.
- Instagram. Mix of reels, carousels and single images and which wins, cover headline size and word count, carousel slide count and what the last slide asks, the caption line shown before "more", grid colors, type, frames and logo position.
- X. The first line before "Show more", total length, thread or single, media type (none, screenshot, chart or metric card, video, meme), founder or brand account and which does better, whether winners share numbers.
- LinkedIn. The opening two lines before "see more", format (text, image, document carousel, video), people or product in visuals, company page or employee posts, whether employee posts echo their LinkedIn ads.
- Reddit. Title pattern (question, story, "I built"), subreddits, self or link posts, whether the account says who it works for.

### Write-up per channel

- What winners share. Three to five traits, each counted in both thirds ("7 of 10 top thumbnails show a face, 1 of 10 bottom ones"). Counts are Observed, reasons Inferred.
- House style. What holds across every post, with named colors and hex values read from the images, type, templates, logo placement, recurring series.
- Formulas. Two or three fill-in templates behind the top titles, covers or openings, each with one real example, for instance "[Number] [audience] use [product] to [outcome]. Here is how."
- What changed before and after the inflection, where dates allow.

Build one contact sheet per channel, top third in one row and the bottom sample below, each labeled with score and date (for example with a video tool's tile filter). It is the fastest way for someone to check a claimed pattern. Breaking down why one post spread is in [social-strategy.md](social-strategy.md).

## Landscape mode

Compare three to five competitors side by side before tearing one down. A single teardown shows one company. A landscape shows what the whole category does, which plays are table stakes, which are one company's bet, and where nobody plays. Run it when the user names several competitors, asks what everyone in the category is doing, needs to pick whom to study, or has no clear lead competitor. Fewer than three gives no pattern, more than six becomes noise.

### The free comparison

For each domain, collect homepage scripts (pixels, analytics, testing, referral, lifecycle tools), DNS (email platforms, account verifications, subdomain platforms), sitemap page families with 10 or more pages, and the marketing channels on its public job board. Build a matrix with one row per signal and one column per domain, then sort signals into these groups.

| Group | Meaning |
|---|---|
| Everyone | Every competitor shows it. Table stakes in the category |
| Most | At least half show it |
| Only one | One company shows it. A bet worth checking in a full teardown |
| User missing | At least half show it and the user does not |
| User unchecked | A source could not be read for the user's site. Unknown, not missing |
| User only | The user shows it and nobody else does |

### Reading the matrix

- Table stakes the user lacks are the first gaps to close, but only when they suit the user's stage. Everyone running a Meta pixel says the channel is normal here, not that the user must start tomorrow.
- One company's bet is the most interesting row. Check whether that company grows faster than the rest (one vendor for all, or adoption counters for developer tools). A bet plus faster growth is the teardown to run first.
- Nobody doing it is an open lane or a dead end. Check archives for a family that once existed and was removed, and check search volume, before calling it an opportunity.
- Hiring rows lead the rest. A competitor hiring for search or partnerships today shows those page families or programs in three to six months.
- Signals are Observed, strategy is Inferred. "Has a Meta pixel" is Observed. "Runs Meta ads" needs the ad library. "Meta ads drive their growth" needs a full teardown.

### Paid and hand-read columns

Add these, each with source and date. A traffic estimate and 12-month trend from one vendor for every company. Non-brand share and top page family from the same search tool. Active ads per network. AI answer share of voice with one prompt set for all. Entry price, free plan and trial, read on the same date. Review count and rating. Positioning, the headlines side by side.

### Pick who to tear down

Rank by growth rate (same vendor), number of only-one bets held, and closeness to the user's buyer. Recommend one company and say why in one line.

### Landscape deliverable

1. The field. One line per company with headline, traffic trend, open roles.
2. Table stakes, and which the user lacks.
3. Bets, each company's unique signals and whether it grows faster.
4. Open lanes, each checked against search demand and archives.
5. Where each is weak, the top complaint or gap per company ([competitors-weak-spots.md](competitors-weak-spots.md)).
6. Recommendation. The company to tear down first and the one gap to close this month, with the topic that runs it.

## Related

- [competitors-teardown.md](competitors-teardown.md), growth teardown, the nine stages these signals feed.
- [competitors-weak-spots.md](competitors-weak-spots.md), reviews and complaints, where counters and reviews turn into weak spots.
- [competitors-profiling.md](competitors-profiling.md), competitor profile, snapshot facts that sit next to the landscape.
- [social-strategy.md](social-strategy.md), content patterns, turning winning formulas into your own posting plan.
- [../research/social-listening-pulse.md](../research/social-listening-pulse.md), social listening, tracking what people say about a company over time.
