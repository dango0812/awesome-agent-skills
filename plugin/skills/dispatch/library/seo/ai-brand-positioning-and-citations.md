# AI brand positioning, citations and recommendations

How AI answers come to associate a brand with a category and segment, the difference between being cited and being recommended, why self-ranked "best" lists can help competitors, how to read which sources engines cite, keeping every profile consistent, handling the weaknesses others repeat, and what a recommendation is worth.

Keywords: ai citations, ai recommendations, brand positioning, web consensus, visibility ladder, citation mix, self-promotional listicle, best of lists, review profiles, entity consistency, repositioning, rebrand, recommended against, share of voice, branded search lift, ai 인용, AI 추천, 브랜드 포지셔닝, 브랜드 일관성, 리뷰 프로필, 인용 출처, 비교 목록, 리브랜딩

## When to open this file

When the question is "why do assistants cite us but not recommend us", "why do they describe us wrongly", "should we publish a best-tools list", or how to plan off-site work for AI visibility. Basics are in [ai-search-fundamentals.md](ai-search-fundamentals.md); tracking in [ai-visibility-measurement.md](ai-visibility-measurement.md); factual errors in [ai-answer-accuracy.md](ai-answer-accuracy.md).

Most of what follows rests on practitioner experience and vendor studies rather than controlled experiments. Claims are labelled; treat anecdotes as hypotheses to test with your own tracking.

## The visibility ladder

| Rung | Meaning | What governs it | How to see it |
|---|---|---|---|
| Retrieved | The model read your page while answering, without citing it | Crawl access, parseable structure, relevance | Mostly invisible; bot logs hint at it |
| Cited | Your page is listed as a source | Usefulness: structure, facts, clarity, freshness | Prompt tracking, AI Overview source lists |
| Mentioned | Your brand is named in the answer | Entity recognition and how the web describes you | Prompt tracking |
| Recommended | You are on the shortlist the buyer considers | Consensus across the web: reviews, forums, analysts, press, video | Prompt tracking plus the framing of the mention |

Below the bottom rung sits "recommended against": on detailed, requirement-heavy prompts, models increasingly name products to avoid for a use case, with sources. So track the framing of each mention (favourable, neutral, hedged, negative), not only the count.

Citation is about whether your content is useful to consult. Recommendation mostly reflects what everyone else says about you, whether or not you published a guide. A rising citation count with a flat recommendation rate is a specific gap: the web does not yet corroborate your content.

## The self-ranked list problem

The common tactic is to publish "best [category] software", rank yourself first, and hope it shapes search and AI answers. An agency study of 100 business software "best" queries in spring 2026 found self-promotional lists earned 323 AI Overview citations, and in 224 of them (69 percent) the answer left the publisher out of its recommendations and pointed to competitors (unverified).

Why: the model treats your guide as a source about the category. It extracts the competitor names, comparisons and criteria you compiled, then recommends from web-wide consensus, where established players dominate. For an emerging brand the guide can work as a vote for competitors.

By stage:

- Category leaders get both: their guides are cited and they are recommended, because analysts, review sites and forums already back them. A definitive guide lets them shape how the whole category is described.
- Emerging brands may win the citation and shape the category's criteria, which is real positioning work, but not the shortlist spot the tactic promises.

What to do: keep genuinely useful buyer's guides at any stage, set honest expectations, and shift effort toward the off-site signals below. A middle path that reads as fair: name the category leader first, say honestly what it does well, then show the specific cases where your product goes further (practitioner pattern). See [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).

## What earns recommendations

| Channel | Why it moves recommendations |
|---|---|
| Review platforms (G2, Capterra, TrustRadius, app stores) | Third-party validation that models treat as evidence |
| Analyst coverage (Gartner, Forrester, industry reports) | Authoritative category framing that answers echo |
| Communities (Reddit, Hacker News, Slack and Discord groups, niche forums) | Unprompted practitioner talk, heavily retrieved and hard to fake |
| Earned media and PR | Independent sources repeating your positioning |
| Video and podcasts | Transcripts carry brand and category associations (see [ai-cited-sources-linkedin-youtube.md](ai-cited-sources-linkedin-youtube.md)) |

The test before another self-ranked guide: if a model ignored everything on our domain, would the rest of the web still put us on the shortlist? If not, that gap comes first. Earning a recommendation is harder to game than a ranking ever was; the durable route is to be the best fit for a clear set of buyers and give them reasons to talk about you in public. Channel work lives in [link-building-and-digital-pr.md](link-building-and-digital-pr.md) and [directory-launch-and-reviews.md](directory-launch-and-reviews.md).

## Read the citation mix before choosing channels

"Do more PR" or "post on Reddit" are guesses until you know what engines cite for your prompts. The mix differs by engine and industry: one vendor's analysis of billions of citations across eight models and 29 industries found most went to company sites overall (about 57 percent; lower for ChatGPT, higher for Gemini), with brand sites ahead of earned and social sources in most industries (vendor research, unverified).

Classify every cited source across a stable prompt sample, split by engine and prompt group:

| Class | Examples | Roll-up |
|---|---|---|
| Your own site | Product, docs, pricing, blog | Owned |
| Competitor or adjacent company site | A rival's comparison page, a partner's docs | Owned, someone else's |
| Earned editorial | Trade press, independent reviews, newsletters | Earned |
| Institutional authority | Standards bodies, government, universities, analysts | Earned |
| Press release wire | Distribution services | Earned |
| Social and user-generated | Reddit, YouTube, LinkedIn, forums | Community |
| Marketplace, directory, review site | G2, Capterra, app stores, Amazon | Community |
| Unknown | Not yet classified | Unclassified |

Diagnose with the detailed classes and report the three roll-ups. Separate sources that cite you from sources that only shape the surrounding answer. Then follow the mix:

- Engines cite company sites and yours lacks the facts: fix owned content first; state specific, current facts on the page that should own them.
- Editorial or institutional sources dominate: pursue coverage and analyst inclusion; turn the cited pages into a prospect list.
- Communities matter: take part honestly, in your own name; skip communities the engines do not cite.
- Competitor pages are cited: read them for the facts and framing you lack; do not copy them.
- Engines disagree: plan per engine; an average can hide opposite behaviour.

Re-measure on the same prompts over time; mixes shift with retrieval updates.

## Work backwards from the background searches

Assistants run background searches (fan-out queries) for a prompt. Capture them for your key prompts (methods in [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md)) and note which domains they target. If an assistant's first round searches review or analyst sites for your category, those profiles come before another page on your own site. The mix varies by category and time, so check your own prompts. One practitioner moved review effort from one review site to an analyst site after seeing it rise in finance-software fan-outs (anecdote).

## Make every profile say the same thing

Models look for consensus. Review sites, analyst listings, Crunchbase, LinkedIn, partner directories and your about page should describe the same category, segment and differentiators. If you target enterprise, the profiles say enterprise.

- Complete free profiles fully (what you do, for whom, which industries) even where you pay nothing.
- Review text matters as much as profile text; models read what customers write.
- It is one of the cheapest fixes: an afternoon of edits on profiles you already have.

## Segment and industry pages

Answers are increasingly segment-aware, placing brands into enterprise, mid-market or small business and matching them to industries. Build pages for the segments and industries you really serve ("email marketing for online stores"), each with real specifics. Pages that only swap the industry name are the scaled content pattern Google's policy targets (see [programmatic-pages.md](programmatic-pages.md)).

## Positioning moves slowly

A brand known for one segment for years does not become known for another because its pages change.

- Repositioning: a mid-market brand that rewrites its site for enterprise can lose mid-market answers before it earns enterprise ones (anecdote).
- Mergers and rebrands: an acquired brand often stops appearing for prompts it owned once its pages fold into the parent (practitioner observation).
- Many categories already have the models' chosen winners; new entrants start behind (opinion).

Before a repositioning, rebrand or merger (a practitioner sequence, not a tested playbook):

1. Baseline both the old segment's prompts and the target segment's prompts.
2. Warn stakeholders a dip may come.
3. Move off-site signals first (profiles, reviews, press, analyst listings, partner pages), then stage the on-site rewrite.
4. Keep pages that still win old-segment prompts until tracking shows the new association.

## Weaknesses others repeat

Affiliates and review aggregators list a "con" for every product to look balanced. Find what they say about you.

- If a listed con reinforces a weakness models already repeat (say, long implementation), ask the publisher to use another con that is also true and less central. Never ask for removal of fair criticism or for anything false.
- Repair a repeated weakness in public, with specifics, from real people: one client reportedly changed how models described its implementation time over about two years with founder posts on the process, guides on real timelines and a concrete "4 to 8 weeks" on the implementation page (anecdote).
- For requirement-heavy prompts in your category, check whether models recommend against you and trace the sources they cite.

## Head terms where incumbents are already chosen

For prompts like "best email marketing software", incumbents are in the training data and on every list. Practitioner suggestions (untested):

- Run both a solution page and a buyer's guide for the term, since engines weight formats differently and the balance shifts (see [ai-search-content-types-and-formats.md](ai-search-content-types-and-formats.md)).
- Promote earned proof (review-site placements, analyst mentions), not just collect it.
- Occupy several places in results: your video, creator coverage, review profiles, press. Compare Google and Bing, which feed different engines.
- Rank the leader honestly in your own guide, as above.

## Old tactics under a new name

Much of what is sold as answer engine optimisation is ordinary SEO (keywords in URLs, question sections, descriptions, solution pages, lists, press releases). These still work because strong rankings remain one of the best predictors of AI visibility, especially in Google. The risk is overusing them without their known limits; ask whether a tactic "for AI" is an SEO tactic with a known failure mode, and be sceptical of undated, unsourced vendor statistics.

Do not copy: invented awards or brand-run "review" sites presented as independent (inauthentic, and fake or misleading reviews break the FTC's 2024 consumer review rule in the United States), or press release syndication tricks (check destination pages are indexed before paying).

## What a recommendation is worth

- A panel study linking AI conversations to later browsing found a genuine recommendation was followed by about twice as much searching, visiting and evaluating as a passing mention; for users new to the brand, a week later branded searches were up 182 percent, visits 117 percent and product views 185 percent (observational, vendor study, unverified).
- A clickstream study found brands ChatGPT recommended got about 2.5 times more new visitors the following week than competitors left off, but only about 9 percent of those visits showed up as AI referrals; most came as branded search or direct (vendor study, unverified).

So attribution undercounts AI influence. Measure with prompt tracking including framing, a "how did you hear about us" field with an AI option and a follow-up "what did you ask?", sales call notes, and branded search volume as a proxy. Details in [ai-referral-attribution.md](ai-referral-attribution.md).

## Applying this

- Established brand: publish the definitive guides and comparisons; shape the category's criteria.
- Emerging brand: publish genuinely useful guides, set expectations (citation and framing, not near-term recommendation), and weight investment toward reviews, communities, analysts and earned media.
- Reporting: report the ladder (retrieved, cited, mentioned, recommended) plus framing, not one "AI visibility" number.

## Related

- [ai-search-fundamentals.md](ai-search-fundamentals.md) shares "ai citations". How answer engines pick sources.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "share of voice". Prompt tracking and metrics.
- [ai-answer-accuracy.md](ai-answer-accuracy.md) shares "brand facts". Fixing wrong statements.
- [ai-referral-attribution.md](ai-referral-attribution.md) shares "branded search lift". Counting downstream effects.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "earned media". Earning third-party coverage.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "best of lists". Writing fair comparisons.
- [positioning and messaging](../marketing-copy/positioning-messaging.md) shares "positioning". Positioning work beyond search.
