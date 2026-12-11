# Prospecting playbooks for SaaS, B2B and local businesses

Branch-specific prospecting detail: the profile signals and decay signals that matter, discovery sources by tier, qualification checklists, output columns and how to pick the top outreach targets for SaaS sellers, general B2B sellers and sellers to local small businesses, plus developer prospecting from code repositories and website-status scoring.

Keywords: saas prospecting, b2b prospecting, local business prospecting, technographic signals, firmographic signals, decay signals, website status, developer prospecting, trigger events, qualification checklist, top outreach targets, SaaS 잠재고객 발굴, B2B 잠재고객, 지역 소상공인 영업, 기술 스택 신호, 기업 정보 신호, 웹사이트 상태, 개발자 영업

The shared five phases and guardrails are in [outbound-prospecting.md](outbound-prospecting.md); sources and enrichment are in [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md); early demand-signal discovery is in [outbound-signals.md](outbound-signals.md).

## SaaS sellers

Profile signals beyond firmographics:

- Technographic: complementary tools (an integration target) or competing ones (a switch chance); recent stack changes (active evaluation); custom-built tooling (a buyer who would benefit from a product); a free plan of a competitor (ready to upgrade).
- Growth: a round in the last six months (budget, hires, tool needs); headcount up 10% or more last quarter; openings for your buyer's role (hiring a head of revops is a signal for revops tooling); product velocity (frequent releases, posts).
- Decay, which lowers the score: layoffs in the target department; a last round over two years ago; no releases in six months; a team page of founders only (possibly no budget).

Discovery, combining two or more sources: a company and contact database for large first lists, an enrichment platform for smaller high-quality lists, an enterprise database for intent at mid-market and up, LinkedIn's search tool by hand for decision makers; tech lookups, funding databases, launch sites and technical launch threads for technographic and growth signals; job boards, visitor identification, repository activity on competitor or adjacent projects, blogs and changelogs, and review-site mentions of competitor switches for buying signals.

Developer tools: code hosting is one of the best discovery channels.

1. Pick three to five anchor repositories: direct competitors, the category leader, complementary tools your buyer uses.
2. Pull stargazers, or forks for stronger intent, through the platform's API within its terms.
3. Keep users with a company set; they are easiest to enrich.
4. Look up work email by name and company, then verify.

Only about 5% to 20% of users expose an email directly; the value is signal quality, since someone who starred a niche tool last week is in market in a way firmographics cannot show.

Checklist: industry matches; headcount in range; the stack includes or notably lacks a target technology; funding stage matches buyer maturity; a growth signal in the last 90 days; the decision-maker role exists; email verifiable; no disqualifier (closed, acquired and paused, layoffs, off-profile).

Columns: `score,company,domain,industry,size_band,country,funding_stage,last_round_date,tech_stack_match,signal,signal_date,contact_name,contact_title,contact_email,email_status,linkedin_url,source_urls,why_prospect,confidence,verified_date,notes`

Top targets: the most recent signal (funding 30 days ago beats nine months), the strongest stack match (a known integration partner beats inferred fit), a named decision maker with a verified email, agreement across sources. Example rationale: "Raised Series B 30 days ago; hiring head of revops; verified VP operations email."

Mistakes: importing database lists wholesale without re-verifying; trusting tech-lookup data as complete; targeting late-stage companies when you are an early-stage seller (procurement hoops) or pre-seed companies for products that need real budget; ignoring intent data when you have it.

## General B2B sellers

For services, agencies, manufacturers, professional firms, mid-market and enterprise.

Profile signals:

- Firmographic: industry (standard classification codes when precision matters), headcount or revenue band, location count, geography (time zones, regulation, on-site needs), business model, ownership (independent, private-equity backed, public, family-owned), which changes the buying motion.
- Buying: trigger events (a new executive, an acquisition or divestiture, an IPO or funding, a new location, a rebrand, an expansion), vendor signals (public RFPs, switching costs in a quarterly report, renewal windows), operations (layoffs mean cost pressure, rapid hiring means capacity pressure), news of a new initiative, market or forcing regulation.
- Decay: repeated bankruptcies or stripped operations, shrinking growth with cost-cutting headlines, stagnant ownership with no growth incentive, buyer churn (three or more marketing directors in two years).

Discovery: tier 1, the general B2B database, an enterprise database with intent, LinkedIn's search tool, an enrichment platform for custom waterfalls; tier 2, funding databases, traditional business information databases, state and national business registries, industry association member rosters, trade show exhibitor lists, vertical procurement databases; tier 3, news alerts on trigger words ("acquired", "hires", "expansion", "raises"), press release wires, public company filings, state filings for new or dissolved entities.

Checklist: industry match; size in range; geography fits; at least one trigger in the last 90 to 180 days; the decision-maker role exists; email verifiable (a named role beats a generic catch-all); source URLs for firmographic claims; no disqualifier.

Columns: `score,company,domain,industry,naics_code,size_band,revenue_band,country,city,trigger_event,trigger_date,contact_name,contact_title,contact_email,email_status,linkedin_url,source_urls,why_prospect,confidence,verified_date,notes`

Top targets: trigger recency (30 days beats six months), trigger specificity (a new executive in your buyer's role beats "in the news"), access (a named contact with verified email), precise vertical fit. Example: "Hired a new VP marketing 14 days ago; verified email; mid-market manufacturer in profile."

Mistakes: treating B2B like SaaS (funding matters less, private-equity ownership and acquisitions more); chasing precise private-company revenue (use bands); missing the real approver in enterprise procurement; cold-emailing executive assistants; no source lineage; relying on one source (database accuracy on small businesses can be poor, so cross-check with LinkedIn or the website).

## Sellers to local small businesses

Shops, gyms, restaurants, salons, clinics, trades, real estate, studios, practices.

Profile signals:

- Operating: an active listing with recent reviews and hours, owner-uploaded photos, owner replies to reviews, social posts, an active booking calendar.
- Online presence, the core axis:

| Website status | Definition | Usual score |
|---|---|---|
| No site found | No credible standalone site after a cross-checked search | Hot for web and marketing services |
| Social only | Only social pages, a messaging link, a link page, a booking portal or a marketplace page | Hot for web and marketing services |
| Weak site | Outdated, broken, thin, not mobile-friendly, or no clear contact or conversion path | Warm for a refresh or rebuild |
| Has site | A credible modern site | Low, unless other gaps apply (poor search visibility, weak conversion design) |

- Proximity: distance from the service area, clusters of similar businesses (neighborhood targeting), travel time when delivery is in person.
- Decay: permanently closed, reviews paused, no activity for over 12 months.

Discovery by hand: map listings for "category near location", review sites, other map providers with different small-business coverage, social page search (many businesses are social-only). Cross-check with the business's own site, vertical directories (health, dining, legal), chamber of commerce listings, state registries, and an exact-name plus city search.

Browser workflow:

1. Search the map for the category near the base location and build candidates from visible results, search results and directories.
2. Inspect public sources to fill the fields.
3. Search the exact business name plus city to check for a standalone site; "no site" on a map listing does not mean no site exists.
4. Classify website status and mark confidence (high with two or more sources).
5. Once you have a site URL found by hand, a crawler or headless browser may check whether it is live, modern, mobile-friendly and has a contact path; never point them at the map or review platforms.

Scoring: hot is no site or social only, with a phone, an active business and inside the radius; warm is a weak site, poor presentation or marketplace-only; cold is a good site already or low confidence; skip is closed, duplicate, outside the radius or off-category.

Table:

```
| Score | Business | Category | Area | Distance | Website status | Website or social | Phone | Why it's a prospect | Confidence |
```

Rules: keep "why" short and actionable; write "Not found" rather than leaving blanks; link sources sparingly; after the table add the best three first targets with one practical reason each; state exactly what is uncertain when confidence is low.

Top targets: no site or social only with a phone present; a high review count (an established business); owner-replied reviews (an engaged owner, more likely to evaluate a vendor); alignment with your specialty. Example: "No standalone website (cross-checked); 80 or more reviews with owner replies; 2 km from the target area."

Local compliance: this branch is the most scraping-sensitive. Browser visits are research, not data acquisition. Place IDs may be stored, but reviews, ratings, photos and bulk-copied listing details may not be cached beyond the map terms ([outbound-compliance.md](outbound-compliance.md)). Use published business channels only (phone, contact form, generic email), never employees' personal channels. An owner's name published on the business's own site is fine; one found only on LinkedIn should carry that source.

Mistakes: bulk-scraping maps; treating listings as truth (hours and status go stale); skipping the website cross-check; targeting only the largest businesses, which other providers already serve (two to five employee businesses are under-served); generic pitches, when naming the specific gap works better ("your menu isn't readable on mobile"); skipping chains and franchises automatically, when a franchisee may hold local marketing authority.

## Related

- [outbound-prospecting.md](outbound-prospecting.md), the shared workflow.
- [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md), sources and verification.
- [outbound-signals.md](outbound-signals.md), signals and tiers.
- [outbound-compliance.md](outbound-compliance.md), platform terms.
- [industry-local-and-professional.md](industry-local-and-professional.md), marketing to local businesses.
