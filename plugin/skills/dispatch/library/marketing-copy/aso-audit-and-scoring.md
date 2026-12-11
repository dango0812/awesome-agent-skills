# App store listing audit and scoring

Audit an App Store or Google Play listing the way an expert would, covering how to fetch it, the brand maturity tier that changes how you judge it, six weighted dimensions with rubrics, the common issues list, competitor comparison and the report with quick wins and limits.

Keywords: aso audit, app listing audit, listing score, app store audit, brand maturity tier, screenshot audit, title and subtitle, keyword density, ratings and reviews, competitor listing comparison, quick wins, 앱 리스팅 진단, 앱스토어 감사, 앱 점수, 스크린샷 진단, 경쟁 앱 비교, 개선 우선순위

Strategy and field-writing method are in [aso-strategy.md](aso-strategy.md); limits and benchmarks in [aso-platform-specs.md](aso-platform-specs.md).

## Phase 1, fetch the listing

Tell the store from the URL: apps.apple.com/{country}/app/{name}/id{digits} is Apple, play.google.com/store/apps/details?id={package} is Google. With only a name, search the store domain for it.

Fetch the page and pull every field you can.

- Apple: name, subtitle, description, promotional text, primary and secondary category, screenshots (count, order, caption text), preview video, rating and count, visible reviews, price and in-app purchases, developer, last update, version notes, age rating, size, languages, in-app events.
- Google: title, short description, full description, category and tags, feature graphic, screenshots, video, rating and count, visible reviews, price and in-app purchases, developer, last update, what's new, install range, content rating, data safety section, languages.

Store pages render partly in the browser, so a plain fetch often misses fields. Note the gaps and ask for the critical ones. A fetch cannot read screenshot images or caption text, so capture a full-page screenshot in a browser, or ask the user for one, and judge icon, screenshot count, captions, video and feature graphic from it. Apple's promotional text is hard to tell apart from the description in scraped HTML; if you cannot confirm it, say so and suggest checking App Store Connect.

For the owner's own app, console data beats the public page: every review by rating and country, rating breakdowns, review summaries, trends and the exact text per locale. Read it in read-only mode if a tool is connected, or ask for an export or screenshots. It covers only the owner's apps; competitors come from public pages.

## Phase 2, brand maturity tier

Classify before scoring, because a deliberate choice by a household name is not a mistake by an unknown app.

| Tier | Signals | Typical examples |
|---|---|---|
| Dominant | Household name, around a million or more ratings, top ten in category, people search the brand | The largest social, ride, music, messaging and streaming apps |
| Established | Well known in its category, around 100,000 or more ratings, strong organic installs | Leading fitness, language, notes and meditation apps |
| Challenger | Building awareness, under about 100,000 ratings, needs keyword discovery | Most apps, including most startups and indie apps |

Dominant apps: a brand-only title is valid (score 8 or more when the brand is the keyword), the description is judged on conversion only, lifestyle imagery can replace captioned UI, no video is fine if the product is hard to show in 30 seconds or awareness is universal, generic weekly release notes are fine, missing in-app events is no penalty for big utility apps, and localization is judged against the real market (a US-only finance app with English and Spanish is properly localized). Established apps: brand-first titles still need one or two keywords; give strategic choices the benefit of the doubt. Challenger apps: judge strictly, since every character, screenshot and keyword matters.

Before docking points ask: is this a mistake, or a choice by a team that has data I do not?

## Phase 3, score six dimensions

Score each 0 to 10 (0 means cannot assess). Final score is the weighted sum times 10.

| Dimension | Weight | Covers |
|---|---|---|
| Title and subtitle | 20 | Character use, keywords, clarity, brand and keyword balance |
| Description | 15 | First three lines, keyword density on Google, call to action, structure, promotional text |
| Visual assets | 25 | Screenshot count, quality and messaging, video, icon, feature graphic |
| Ratings and reviews | 20 | Average, volume, recency, developer replies |
| Metadata and freshness | 10 | Category, update recency, localizations, data safety |
| Conversion signals | 10 | Price clarity, in-app purchase clarity, social proof, install range |

Example: title 7, description 6, visuals 8, ratings 9, metadata 5, conversion 7 gives 1.4 plus 0.9 plus 2.0 plus 1.8 plus 0.5 plus 0.7, which is 7.3, so 73 out of 100 (lab-checked). Grades: 85 to 100 A (keep testing), 70 to 84 B (clear chances), 50 to 69 C (big gaps), 30 to 49 D (work across several dimensions), under 30 F (overhaul). Per dimension: 9 to 10 A, 7 to 8 B, 5 to 6 C, 3 to 4 D, 1 to 2 F.

### Rubrics for challenger apps

Title and subtitle. 9 to 10: brand plus a high-value keyword in the title, different supporting keywords in the subtitle, no repeated words across fields, within three characters of the limit, purpose obvious. 7 to 8: good keywords, five or more characters unused, clear. 5 to 6: keywords placed poorly or repeated across fields. 3 to 4: brand-only or generic title, weak or missing subtitle. 1 to 2: no keyword strategy, purpose unclear. Also check for filler words (articles, prepositions) and risky claims.

Description on Apple. 9 to 10: the first three lines hook with a clear value, then features as benefits, proof and a call to action, promotional text in use, easy to scan. 5 to 6: a generic opening such as "Welcome to", missing proof or call to action. 3 to 4: a wall of text, no value above the fold, no promotional text.

Description on Google. 9 to 10: keywords in the first three sentences, 2 to 3 percent natural density, formatting and sections, strong call to action. 7 to 8: density a little off (1 to 2 or 3 to 4 percent). 5 to 6: sparse (under 1 percent) or stuffed (over 5 percent). Density is target keyword count over total words.

Visual assets. 9 to 10: the first three screenshots tell the core value story with captions, five or more in total each with one benefit, a video, a distinctive icon. 7 to 8: five or more captioned but the first three do not lead with the core value, or no video. 5 to 6: five or more with weak or no captions, UI dumps, basic icon. 3 to 4: three or four uncaptioned screenshots, generic icon. 1 to 2: fewer than three or raw unedited UI. Also check captions of five to seven words, no text in the icon, the feature graphic on Google, a coherent story across screenshots, localized visuals and caption keywords on Apple.

Ratings and reviews. 9 to 10: 4.5 plus with 10,000 plus ratings, positive recent reviews, replies to negatives, steady flow. 7 to 8: 4.0 to 4.4 with 1,000 plus, some replies. 5 to 6: 3.5 to 3.9 with 500 plus, mixed, no replies. 3 to 4: 3.0 to 3.4, under 500, negative themes. 1 to 2: below 3.0, few ratings, visible complaints. Note common complaint themes (bugs, crashes, pricing, UX) and the trend.

Metadata and freshness. 9 to 10: updated within a month, ten or more localizations, the best category, events or promotional content active, data safety complete. 7 to 8: within two months, five or more languages. 5 to 6: within three months, two to four languages. 3 to 4: three to six months, one or two languages, possibly the wrong category. 1 to 2: over six months, one language. Also judge whether a less crowded category fits, the age rating and the quality of release notes.

Conversion signals. 9 to 10: value is clear before install, pricing and purchases transparent, visible proof (press, awards, editor badges), install range that signals traction, credible developer. 5 to 6: weak value, unclear or purchase-heavy pricing. 1 to 2: no value shown, suspicious pricing, looks abandoned. Purchase names that explain value and a portfolio of related apps add trust.

## Common issues to flag

Every tier: rating below 4.0; no update in three months; a Google description with no keyword strategy (under 1 percent); no feature graphic on Google; likely repeated words in the Apple keyword field (inferred from title and subtitle); a category where the app would face less competition elsewhere; fewer than five screenshots.

Challenger and established only: brand-only title; subtitle or short description repeating title words; generic first three lines; no video; uncaptioned UI screenshots; only one or two languages (judge against the market); no events or promotional content.

Every tier with context: no replies to negative reviews (replying at ten million reviews differs from a thousand); generic release notes (fine at weekly cadence for big apps).

## Competitor comparison

With competitor URLs, or the top two or three apps for the main keyword, score them the same way and build a table of title keywords, rating, screenshot count, video, description keywords, last update and score. Name keyword gaps: terms competitors target that the app does not. More on keyword matrices in [aso-strategy.md](aso-strategy.md).

## The report

1. Header: app, store, URL, date, tier with a one-line reason, overall score and grade.
2. Score card: each dimension with score, grade and the key issue in one line.
3. Top three quick wins, each under an hour: current text, exact replacement with character count, impact, effort and why.
4. Findings per dimension, quoting current text with character counts and giving rewrites with counts.
5. Keyword suggestions: keyword, why it matters, which field, priority.
6. Visual recommendations: screenshot by screenshot.
7. Action plan: this week, this month, next quarter, ordered by impact.
8. Limits, always included: without paid tools you cannot see search volume and difficulty, ranking history, install and revenue estimates, the hidden Apple keyword field, conversion data (owner-only in the consoles) or past test results. Several commercial ASO tools provide estimates; their numbers are modeled, not official.

Every recommendation is specific ("change the subtitle from x to y, 28 of 30 characters"), notes Apple and Google differences, and explains why each keyword matters.

## Related

- [aso-strategy.md](aso-strategy.md), app keywords, the method behind each fix.
- [aso-platform-specs.md](aso-platform-specs.md), listing score, limits and benchmarks to judge against.
- [competitors-profiling.md](competitors-profiling.md), competitor listing comparison, wider competitor work.
- [lifecycle-reviews.md](lifecycle-reviews.md), ratings and reviews, review programs and replies.
