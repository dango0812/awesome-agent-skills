# Audit synthesis and prioritization

How to turn raw audit findings into validated, ranked recommendations, and how to score a site without pretending the score is more than a heuristic.

Keywords: synthesis, prioritization, prioritize fixes, impact effort, impact vs effort matrix, severity, critical high medium low, health score, seo score, scoring weights, quick wins, dependencies, falsifiability, validation, recommendations, action order, 우선순위, 개선 우선순위, 영향도, 난이도, 심각도, SEO 점수, 건강 점수, 빠른 개선

A finding says what is wrong. A recommendation says what to do, why, in what order, and how you will know it worked. A finding becomes a recommendation only after it has gone through the four phases below. The severity labels come out of that work; they are not a shortcut around it.

## The four phases in ten steps

Full audits and single page deep audits walk all ten steps before writing the action plan. A narrow check (structured data only, images only) may skip most of them, but every recommendation still passes step 4 (does it rest on a sound first principle) and step 8 (is the way it could fail stated).

### Perceive

1. Collect the outside signals without judging them yet. Raw and rendered HTML, the structured data actually present, rankings and results pages for the site's topics, backlinks and brand mentions, field Core Web Vitals, how AI answers cite the site, and competitor pages on the main queries. Do not score and do not classify at this stage.
2. Check your own assumptions. For each big recommendation, ask what it rests on. Common traps:
   - The homepage stands for the site. Often category, programmatic or blog pages carry the traffic.
   - Low traffic means low value. A small, intent-matched query can convert better than a big informational one.
   - The brand wants what you call best practice. It may have a voice, legal or trade-off constraint you cannot see.
   - A CMS limit cannot be fixed. Often it can.
   - Advice that held a year ago still holds. Search engine changes move the ground.
   If an assumption surprises you, write it in the report so the owner can reject it.
3. Listen to what the evidence says, not what you expect.
   - Read the page's copy before proposing a rewrite. The brand voice is data.
   - Read the results page for the target query before choosing a page type. It shows what the engine prefers for that intent.
   - Read reviews, forums and community threads for what customers really ask.
   - Read prior notes and decisions if any exist. The owner may already have ruled something out.
   If a recommendation contradicts the results page for the same intent, the results page wins unless you can explain why this site is the exception.

### Analyze

4. Reduce each finding to first principles.
   - What is the page type (informational, commercial investigation, transactional, navigational, local), and does the layout serve that intent?
   - Is the page past the eligibility floor? It must be indexed and allowed a snippet before any AI feature can use it. If it is not indexed, no AI work matters yet.
   - What single constraint binds the site now? Often one technical defect (a noindex, a slow LCP, a broken canonical) gates everything else.
   - What does the search engine's own documentation say? When community claims and primary guidance disagree, follow the primary guidance.
   The binding constraint goes first in the plan, even when growth ideas are more interesting.
5. Connect findings across areas. The best recommendations often join findings no single check would pair.
   - Thin content on several pages plus results-page overlap among them. Merge the weak pages into one strong hub.
   - Missing Product markup plus other machine-readable commerce gaps. Treat them as one buying-data gap and fix together.
   - Few AI citations plus few brand mentions. Shift effort toward earning mentions (PR, communities, video). One third-party study claimed brand mentions matter about three times more than backlinks for AI citations (unverified, treat as a correlation).
   - A script-rendered app plus "missing main content". The rendering is the cause; the content finding is the symptom.
   Be suspicious of any finding that survives this step unchanged. It may be a symptom.
6. Wire the plan as a dependency graph, not a list.
   - Which fix unblocks the most others? Do it first.
   - Which fixes depend on each other? Sequence them.
   - Which can run in parallel? Say so, so the owner can hand them to different people.
   - Which need a tool or access that is missing? Flag the gap.
   If two fixes can be done in either order, say that too.

### Validate

7. Test each recommendation against people.
   - Would it make the page worse for a reader? (Adding FAQ markup for a feature the engine no longer shows is a classic.)
   - Does it clash with the brand voice? (Forcing answer-first copy onto a luxury brand that uses suspense on purpose.)
   - Can this team ship it? (Thirty new location pages for a two-person agency.)
   - When the data is ambiguous, lean on known patterns from similar sites in the same field, and say that you did.
   If you cannot name the human cost of a recommendation, it is not validated.
8. State how each could fail.
   - What measurable result would prove the hypothesis wrong? Write it as the verify or falsify check.
   - If the owner already tried this and it did not work, say so and do not recommend it again unchanged.
   - If a constraint cannot move (legal, brand, technical), change the recommendation instead of pushing it.
   - If an earlier recommendation is stale because guidance changed, retract it in plain words.
   Every recommendation gets a "how would we know this failed" line. No hidden bets.

### Act

9. Produce the artifact. The report, the ranked plan with dependencies and measurable outcomes, paste-ready markup, titles and descriptions, a content brief. Ship the smallest working version of the top fix rather than a grand plan nobody starts.
10. Build the feedback loop. The audit is a snapshot, not a verdict.
   - Capture a baseline so the next audit can show what changed (see [monitoring-and-drift.md](monitoring-and-drift.md)).
   - Name one or two leading indicators the owner can watch without a new audit: the field Core Web Vitals trend, Search Console impressions for a target cluster, brand mentions on the communities that matter.
   - Set a re-audit pace that fits how fast the site changes. Weekly for a busy store, quarterly for a steady B2B site.
   - List what the audit could not measure (offline conversions, brand lift, customer interviews) so a person closes those loops.
   The last paragraph of every audit says what the next audit should look for.

### When to bring the owner in

Raise it with the owner (or, headless, state it plainly in the report as an open decision) when a recommendation rests on an assumption you would rather not own, when validation found a brand, capacity or hard constraint you cannot resolve, and when the audit found no binding constraint and the remaining ideas may be premature.

### What each recommendation carries

1. The first-principle observation it rests on, with evidence.
2. What it unblocks and what it depends on.
3. The check that would show it failed.
4. A leading indicator to watch.
5. Severity, effort, and the surface where the change happens (code or CMS, off-site accounts such as profiles and listings, or hosting and DNS).

## Validate before you act

- Reproduce each finding from its URL and the method you used. If you cannot, drop it or mark it unconfirmed.
- Refetch at least three findings, comparing raw and rendered versions, before the report goes out.
- Confirm anything a single tool reported with a second method (a crawler flag with a manual fetch, a lab result with field data, a `site:` count with Search Console).
- State outside studies as correlations, with who published them and when.
- Check advice against current primary guidance. Deprecated features (FID, HowTo and FAQ rich results, rel=next and rel=prev for indexing, the sitemap ping endpoint) never appear as fixes.

## Severity levels

| Severity | Meaning | When to fix |
|---|---|---|
| Critical | Blocks indexing or risks a penalty or manual action | Now |
| High | Hurts rankings or traffic now | Within a week |
| Medium | A real optimization, a best practice broken with moderate impact | Within a month |
| Low | Minor, nice to have | Backlog |
| Info | Worth knowing, no action needed now (for example existing FAQPage markup) | No deadline |

A sitewide noindex is critical. A missing canonical on one template is usually high. A long title on a few pages is medium or low. Severity follows the affected traffic, not the number of URLs: one broken template on the pages that earn revenue outranks a thousand thin tag pages nobody visits.

## Impact against effort

Rate impact (high, medium, low) from the traffic or revenue the affected pages carry and how directly the fix addresses the binding constraint. Rate effort from the work involved.

| Effort | Rough size |
|---|---|
| Low (quick win) | Under about two hours, one person, no deploy risk. Titles, descriptions, alt text, a broken link, a robots.txt line |
| Medium | About half a day to a few days, may need a developer |
| High (substantial) | Several days or more, several people, or a structural change. A site restructure, a topic cluster, a link campaign |

Place each item on a two by two grid.

| | Low effort | High effort |
|---|---|---|
| High impact | Quick wins. Do this week | Strategic investments. Plan and schedule |
| Low impact | Fill-ins. Batch them when convenient | Avoid unless something else depends on them |

## Ordering rules

1. Follow the core order. Crawl and index first, then speed, mobile and security, then on-page, then content and intent, then authority. Indexing problems always come first.
2. Within that, the binding constraint and the fixes that unblock others go first.
3. Template fixes beat page fixes, because one change repairs every page on the template.
4. Rank by business value, not by volume. A position 11 query that drives demos beats a glossary term with three times the impressions.
5. Sort the final list by impact, never by page or by the order you found things.
6. Keep quick wins in their own group, separate from heavy work, so they actually get done.
7. Once the foundations are sound, the fastest wins are usually pages already ranking around positions 8 to 20. See [rankings-push.md](rankings-push.md).

## Scores are heuristics

A single number helps a reader see the overall state and compare one audit with the next. It is not something a search engine computes, and the weights below are this method's own choice, not published by any search engine. Always show the issues behind the number, and never let a score stand in for a finding.

### A weighted health score

| Category | Weight |
|---|---|
| Technical SEO | 22% |
| Content quality | 23% |
| On-page SEO | 20% |
| Structured data | 10% |
| Performance (Core Web Vitals) | 10% |
| AI search readiness | 10% |
| Images | 5% |

1. Score each category from 0 to 100 from its checks (for example the share of weighted checks passed, with critical failures capping the category low).
2. Multiply each category score by its weight and add them up.
3. Show the breakdown table: category, weight, raw score, weighted points, and the one takeaway for that category.
4. If a category could not be measured, write N/A for it. Either spread its weight over the measured categories and say so, or give no overall score. Never fill the gap with a guess.
5. If the crawl was blocked, give no score at all.

Worked example. Technical 60, content 70, on-page 80, structured data 50, performance 40, AI readiness 55, images 90 gives 13.2 + 16.1 + 16 + 5 + 4 + 5.5 + 4.5 = 64.3, reported as 64 out of 100 with the table beside it.

### Other scores you may meet

- Per-page on-page scores from 0 to 100 (some tools flag pages under 60). Useful to find weak pages; report the failing checks, not the number.
- E-E-A-T scorecards. Google publishes no numeric E-E-A-T weights, only that trust matters most. Any split (one source uses 20, 25, 25 and 30 percent with trust highest) is an internal model and must be labeled as one.
- Lighthouse category scores. Lab values for one run on one device profile. A newer Lighthouse category for agent browsing is described by one source as a fraction of audits passed (X of N), not a 0 to 100 score (unverified). See [agent-readiness.md](agent-readiness.md).
- Keyword opportunity rated high, medium or low from search demand, difficulty and relevance to the business. Qualitative by design when volumes are unmeasured.
- Backlink "authority" metrics (Domain Authority, Domain Rating and similar). Each vendor's own model, not a Google value.

When a reader says "the tool says 72 out of 100", answer with the issues behind the number and what fixing them will change.

## Honest numbers

- Every number is labeled measured or estimated, with its source and date.
- Search volume, keyword difficulty and ranking position are numbers only when they come from a measured source: Search Console, Google Ads Keyword Planner, Bing Webmaster Tools, GA4, or a keyword and backlink tool such as Ahrefs, Semrush, Moz, Majestic, Sistrix, SE Ranking or DataForSEO. From anything else, including your own manual searches, leave the numeric field empty and give a qualitative rating instead (difficulty low, medium or high, inferred from the results page).
- A manual ranking spot check is written as an observation, for example "Observed at 4 in a manual search on 2026-12-08, desktop, US" or "Not in the top 10 in a manual search", never as a bare "#4".
- Never promise a ranking or a traffic number. Say what the fix repairs and how you will measure it.

## Related

- [audit-procedure.md](audit-procedure.md) shares "seo audit". How the findings were gathered.
- [audit-report-and-deliverables.md](audit-report-and-deliverables.md) shares "prioritization". Where the ranked plan is written down.
- [audit-checklist.md](audit-checklist.md) shares "severity". The checks that produce the findings.
- [rankings-push.md](rankings-push.md) shares "quick wins". The usual next lever once the foundations hold.
- [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md) shares "validation". Hypotheses and how to test them when traffic falls.
- [monitoring-and-drift.md](monitoring-and-drift.md) shares "baseline". The feedback loop after the audit.
- [strategy-and-planning.md](strategy-and-planning.md) shares "prioritization". Longer-range planning beyond one audit.
- [seo hub](../seo.md) shares "health score". The red flag about trusting a tool's score.
