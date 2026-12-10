# Search intent and search experience

How to read one results page backwards to learn what the engine rewards for a query, spot a page-type mismatch, and score whether a page serves the people searching (search experience optimization, `SXO`).

Keywords: search intent, search experience optimization, sxo, serp analysis, page type, page type mismatch, intent mismatch, people also ask, paa, featured snippet, user story, persona, persona scoring, wireframe, above the fold, serp features, search journey, ux, 검색 의도, 검색 경험 최적화, 페이지 유형, 검색 결과 분석, 페르소나, 사용자 스토리, 와이어프레임

## Why this comes before page polish

A page can pass every technical check and still never rank because it is the wrong kind of page for the query. If eight of the top ten results are product pages and two are comparisons, a blog post will not break through however well it is tuned. So the first question for any page that "should rank but does not" is whether its type matches what the results page shows.

Keep this score apart from the technical health score. A page can be technically near perfect and strategically misaligned at the same time; report both side by side when you have both.

Classifying keyword lists by intent and clustering them lives in [keyword-research-and-clustering.md](keyword-research-and-clustering.md). This file is the deep read of one query and one page.

## Defaults when nobody can be asked

- No keyword given. Take the words shared by the page's title and H1 as the primary query and say so in the report.
- Fewer than five results could be read. Proceed with what you have and mark the sample as small.
- The results page shows only ads and shopping units. Call it a highly commercial page and analyse the ad copy.
- The page is built by JavaScript and the raw HTML is a shell. Judge the rendered page, since that is what people see (see [javascript-rendering.md](javascript-rendering.md)), or note the limit.
- No live results access at all. Say the analysis rests on stated assumptions and do not invent results.

## Procedure

1. Fetch the target page once and record its title, H1, meta description, heading outline, word count, structured data, calls to action and media.
2. Search the query and read the top ten organic results.
3. Classify each result and the target with the page-type list below.
4. Record the results-page features and work out the consensus.
5. Compare the target's type with the consensus and rate any mismatch.
6. Derive three to five user stories from the signals.
7. Score the gap on seven dimensions.
8. Derive four to seven personas and score the page for each.
9. If asked, draw a current and a target wireframe.
10. Report, leading with the mismatch if there is one.

## Reading the results page

For each of the top ten results record:

- the URL and a rough authority tier (known brand, niche authority, unknown);
- the page type;
- the format (long guide, list, how-to, comparison, tool, video);
- an estimate of depth;
- structured data types that still earn display (do not count FAQ or HowTo, see [structured-data.md](structured-data.md));
- media (video carousel, image pack, thumbnails).

Then record the page's features:

| Feature | What to capture | What it tells you |
|---|---|---|
| Featured snippet | Paragraph, list, table or video | The answer shape people expect |
| People also ask | Every visible question | Knowledge gaps and worries |
| Ads, top and bottom | Count and the themes of the copy | Commercial triggers and objections that convert |
| Related searches | All of them | What comes before and after in the journey |
| Knowledge panel, local pack, shopping units | Presence | Entity, local or buying intent |
| AI overview | Presence and the kinds of sources cited | What the engine treats as the definitive answer |
| Discussions and forums | Presence | Searchers want first-hand opinions |

When search snippets hide the live question boxes, run one or two question-mining searches (the topic plus how, what, vs, review) and label those questions as a fallback, not as the live boxes.

Consensus. Share of the top ten held by the most common type:

| Share | Reading |
|---|---|
| Over 60 percent | Strong consensus. Match it. |
| 40 to 60 percent | Mixed. The leading type is safest; a hybrid can work. |
| Under 40 percent | Fragmented. No single winning type, so there is room to stand out. |

Also note the depth norm (typical length band), the structured data most results carry, and whether video or images look required.

## Page types

Classify every page, the target and each result, as exactly one of these eight.

| Type | Primary signals | Results-page hints | Expected structure |
|---|---|---|---|
| Landing page | Hero with one value proposition, prominent sign-up or demo button, pricing link, testimonials, trimmed navigation | Branded queries, many ads on top, sitelinks to pricing or features | Hero, proof, three to five features, how it works, pricing, repeated call to action, questions |
| Blog post | Byline, date, long article body, share buttons, `/blog/` in the breadcrumb, related posts | Paragraph or list snippets, four or more questions, many different domains, dates in snippets, few ads | Title, author and date, intro, H2 sections, examples, conclusion, author bio |
| Product page | Price, add-to-cart or buy button, several images, specs, star reviews, identifiers | Shopping units, rich results with price and stock, merchant names, "buy" in titles | Title, images, price and button, description, specs, reviews, related products |
| Hybrid (service plus content) | Teaching sections mixed with sign-up buttons, "learn more" next to "get started", common for software | Mix of branded and informational results, moderate ads | Problem, solution, how it works, feature detail, proof, call to action, questions |
| Service page | Method or process, case studies, team credentials, consultation form | Local pack, "near me" related searches, agency sites, questions about cost and process | Overview, benefits, process, cases, team, packages, contact |
| Comparison page | "vs" in title or URL, feature matrix, pros and cons, "best X for Y" | "vs" related searches, review sites, "10 best" titles, affiliate disclosures | Intro, criteria, matrix, short reviews, verdict, questions |
| Local page | Address, map, name address phone, service area, directions | Local pack, "near me", business profile cards, city in titles, directories | Name and place, services here, map, hours, reviews, local content, contact |
| Tool or interactive | Inputs, calculator or generator, results area, little marketing copy | Calculator and checker results, tool-first sites, few questions | Tool above the fold, short instructions, output, supporting text, related tools |

When a page shows several types, take the first that fits: working tool, then address plus map (local), then matrix plus "vs" (comparison), then price plus buy button (product), then call-to-action-heavy with little navigation (landing), then process plus case studies (service), then teaching plus calls to action (hybrid), else blog post.

Structured data each type usually carries: landing `WebSite` or `SoftwareApplication`; blog `Article` or `BlogPosting` with author and dates; product `Product` with offers and reviews; service `Service` or `ProfessionalService`; comparison `ItemList`; local the right `LocalBusiness` subtype with hours and geo; tool `WebApplication` or `SoftwareApplication`. Type details live in [structured-data-types.md](structured-data-types.md).

## Mismatch severity

| Target is | Results expect | Severity | Fix |
|---|---|---|---|
| Blog post | Product pages | Critical | Build a dedicated product page |
| Blog post | Tool | Critical | Build the tool, keep the article below it |
| Blog post | Local pages ("service in city") | Critical | Build a location page |
| Landing page | How-to guides | Critical | Write the guide and link it to the landing page |
| Blog post | Comparison | High | Restructure as a comparison with a matrix |
| Product page | Informational | High | Add a teaching layer or a separate guide |
| Landing page | Tool | High | Add a working interactive part |
| Service page | Local results | Medium | Add location signals and local markup |
| Comparison | Product (people ready to buy) | Medium | Lead with the recommended product and a buy path |
| Same type | Same type | Aligned | Work on depth and experience |

A mismatch is the headline finding when present. On a fragmented page, note the chance to differentiate instead.

## User stories from the signals

Every story must cite the signal that produced it. No invented needs.

```text
As a [persona from a signal cluster],
I want to [goal from the query's intent],
because [driver from ad copy or question tone],
but I am blocked by [barrier from questions or related searches].
```

How signals map:

- Questions. Group them as definition ("what is"), procedure ("how to"), evaluation ("is X worth it"), comparison ("X vs Y") and risk ("is X safe"). Definition questions mean awareness, evaluation means consideration, comparison means decision.
- Ad copy. Free-trial emphasis means fear of commitment, "trusted by N" means a trust barrier, price anchors mean cost worry, speed claims mean time pressure. No ads at all means low commercial intent.
- Related searches. An added qualifier ("for beginners", "pricing") is narrowing, a removed one is broadening, "alternatives" signals dissatisfaction, "vs" signals active comparison, "reviews" signals trust-seeking before purchase.
- Snippet format. Paragraph wants a short definition, list wants steps or a ranking, table wants structured comparison, video wants a demonstration, no snippet means the format is open.
- AI overview. The cited sources show who is trusted; the answer shape shows the preferred format. A page that is not cited does not match how the engine sums up the topic.

Emotional states and barriers:

| Signal | State | Barrier the page must clear |
|---|---|---|
| "Is X safe", "legit", "scam" questions | Skeptical | Trust gap: proof, credentials, guarantees |
| Many "vs" and "best" searches | Overwhelmed by choice | Comparison fatigue: a clear recommendation |
| Basic how-to questions dominate | Confused | Technical confusion: steps, demo or tool |
| Many ads plus shopping units | Ready to buy | Friction: price and buy path up front |
| "X not working" questions | Frustrated with a current tool | Switching cost: migration help |
| Cost questions, free alternatives | Price-sensitive | Transparent pricing and value case |
| "Instant", "today" in ads | Time pressure | A quick win early in the page |

Write three to five stories, cover at least two journey stages, and make each barrier specific enough to point at a page change.

Example for "project management software". Questions about the cheapest tool and whether a small team needs one, ads with "free forever" and "set up in 5 minutes", related searches for small-business and head-to-head comparisons, and a list snippet give three stories: a small-business owner blocked by price, a team lead blocked by comparison fatigue, and a non-technical manager blocked by setup worries. Each one cites its signals.

## Gap score

Score the page against the results page, 100 in total. Give evidence for each line.

| Dimension | Compare | Points |
|---|---|---|
| Page type | Target type against the consensus | 0 to 15 |
| Content depth | Length band, heading depth, subtopics covered | 0 to 15 |
| Experience | Call-to-action clarity, what is above the fold, mobile layout | 0 to 15 |
| Structured data | Present against what results carry | 0 to 15 |
| Media | Images, video, interactive parts against the norm | 0 to 15 |
| Authority | Trust signals, proof, credentials (see [content-quality-and-eeat.md](content-quality-and-eeat.md)) | 0 to 15 |
| Freshness | Updated date, date signals, recency of facts | 0 to 10 |

Lower means a bigger gap.

## Persona scoring

Derive four to seven personas from signal clusters: question themes, ad audiences (budget against enterprise), related-search stages, result types (visual learners, data-minded readers) and snippet style (quick-answer seekers). Every persona must trace to a signal.

Persona card:

```text
[Name], one-line description
Role:            job or situation
Goal:            what they want done
Emotional state: from the table above
Stage:           awareness, consideration or decision
Key questions:   two or three
Evidence:        the signals that produced this persona
```

Score each persona on four dimensions, 25 points each:

| Dimension | Question | 21 to 25 | 11 to 15 | 0 to 5 |
|---|---|---|---|---|
| Relevance | Does the page meet this persona's need? | Directly, with specific content | Tangential, they must extrapolate | Irrelevant |
| Clarity | Can they find the answer within about ten seconds? | Visible in the first screen or scroll | Present but buried in dense text | Not clearly there, they leave |
| Trust | Are there trust signals for their worries? | Several, aimed at this persona | Some, with gaps | None, or signals that undermine trust |
| Action | Is there a next step for their stage? | Clear, fitting the stage, low friction | Present but hard to find | Dead end |

The bands between (16 to 20 and 6 to 10) sit between those descriptions. Read totals as 80 to 100 excellent, 60 to 79 good, 40 to 59 needs work, under 40 a critical mismatch for that persona.

Weight personas by their likely share of searches (mostly informational results weight learners, heavy ads weight buyers, a local pack weights local searchers). Then order fixes: the weakest persona with the most weight first, then the dimension that is low across all personas (a systemic issue), then any persona in critical mismatch.

Check before delivering: every persona traces to signals, every score cites page evidence, every fix names a section, text or placement, and there are four to seven personas.

## Wireframes, current and target

Only when asked. Draw the current page from its parsed structure, then the target page from the consensus type, the gap score and the weakest personas. Assume a phone first (about 375 px wide); the first screen must hold the most important element for the page type.

```text
Current: [URL]
  First screen
    [element]: "[actual content]"
  Main content
    [section]: "[summary]" (about N words)
  Supporting
    [element]
  Footer: [elements]
Missing compared with the results page
  [element]: [why it matters]
```

Target outlines by type, as section lists:

- Landing. Short nav with one button; hero with H1 on the value proposition, subhead, call to action and a trust line; logo strip and one key number; three feature blocks answering top questions; three-step how it works; one testimonial with photo, name and role; two or three pricing tiers; questions from the results page; final call to action.
- Blog post. H1, author with credentials, published and updated dates, reading time; table of contents; intro with a short summary; one H2 per question cluster, a table where the results use tables, a diagram; an expert quote; remaining questions; author bio, three related posts, newsletter sign-up.
- Product. H1 with product and benefit, four to six images, price and saving, add-to-cart in the first screen, stars and shipping; four to six feature bullets; specs table; reviews; a "why this one" table if the results show comparison intent; product questions; four related products.
- Comparison. H1 "A vs B" with a one-line verdict ("best for X"); matrix; an H2 per option with pros, cons, best for and price; "choose A if, choose B if"; comparison questions. See [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md).
- Service. H1 with service and place, consultation button; problem statement; numbered process; two or three case studies with before and after numbers; credentials; packages or "from" pricing; questions; contact form.
- Local. H1 "service in city" with business name, call and directions buttons, name address phone; map with landmark directions; services specific to this location; reviews; hours; local team and history.
- Tool. H1 "free tool name", inputs and the run button in the first screen, output area; three-step instructions; teaching text below; tool questions; three or four related tools.
- Hybrid. H1 joining the teaching and product terms with two buttons ("learn more", "try free"); teaching section for awareness questions; bridge to the product; three or four benefit-led features; proof; a call to action matching the stage; mixed questions.

Placeholders must be concrete:

| Vague | Concrete |
|---|---|
| Add a call to action | Add a "Start free trial" button below the hero linking to /signup |
| Include social proof | Add three review-site badges and "4.8 of 5 from 2,300 reviews" |
| Add questions | Add five questions taken from the results page: "Is X safe?", "How much does X cost?" |
| Improve trust | Add the security certification banner and the customer count |
| More content | Add a 400-word section under "How the feature works" with a diagram |

Question blocks still help readers and answer engines even though FAQ rich results no longer show (see [answer-engine-content-blocks.md](answer-engine-content-blocks.md)).

## Report shape

```text
Search experience review: [URL]
Target query: [query]
1. Results page: dominant type and share, features, depth norm, structured data norm
2. Page-type fit: your type, expected type, verdict (aligned or mismatch with severity), impact
3. User stories with their source signals
4. Gap score out of 100, seven-line table with evidence
5. Persona cards and scores
6. Fixes in order: mismatch first, then weakest persona, then systemic gaps
7. Limits: what could not be checked and why
```

Hand-offs: trust gaps go to [content-quality-and-eeat.md](content-quality-and-eeat.md), missing markup to [structured-data.md](structured-data.md), local intent to [local-seo.md](local-seo.md), depth and on-page gaps to [on-page.md](on-page.md), media gaps to [images-and-video.md](images-and-video.md), technical problems found while fetching to [crawl-and-index.md](crawl-and-index.md).

## Common mistakes

- Polishing a blog post for a query whose results are all tools or products.
- Inventing personas from imagination instead of signals.
- Treating question boxes from a fallback search as the live results page.
- Mixing the search experience score into the technical health score.
- Copying the top result's structure without adding what every result misses.
- Reading results from one country or device and assuming they hold elsewhere.

## Related

- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "search intent". Intent for whole keyword lists.
- [on-page.md](on-page.md) shares "serp analysis". Titles and headings once the type fits.
- [content-briefs.md](content-briefs.md) shares "page type". Turning the findings into a brief.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "trust". Authority and trust signals in depth.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "comparison page". Building the comparison type.
- [rankings-push.md](rankings-push.md) shares "page type mismatch". When a page stalls below the top results.
- [landing pages](../marketing-copy/copy-landing-pages.md) shares "above the fold". Writing the landing page itself.
