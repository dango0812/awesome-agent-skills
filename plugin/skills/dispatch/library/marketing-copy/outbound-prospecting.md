# Prospecting and lead list building

Turn an ideal customer profile into a verified, scored, ready-to-contact lead list: pick the motion (SaaS, general B2B, local small business, or early demand signals), define the profile, build and qualify candidates with evidence, score and tier them, output the lead sheet, and stay inside the data and platform rules.

Keywords: prospecting, lead list, lead generation, ideal customer profile, icp, lead qualification, lead scoring, account tier, lead sheet, b2b leads, local business leads, data sourcing, 잠재 고객 발굴, 리드 리스트, 리드 발굴, 이상적 고객 프로필, 리드 검증, 리드 점수, 계정 등급, 영업 리스트

Next steps: writing to the list ([outbound-cold-email.md](outbound-cold-email.md)), signals and tiers ([outbound-signals.md](outbound-signals.md)), sources and enrichment ([outbound-data-and-enrichment.md](outbound-data-and-enrichment.md)), account research ([outbound-personalization.md](outbound-personalization.md)), motion-specific detail ([outbound-segment-playbooks.md](outbound-segment-playbooks.md)) and the law ([outbound-compliance.md](outbound-compliance.md)). Competitor research is in [competitors-profiling.md](competitors-profiling.md).

## Pick the motion

Read the product context first, then pick one branch by who you sell to.

| Branch | Sell to | Qualified looks like | Main sources |
|---|---|---|---|
| SaaS | Software and digital businesses | Profile fit, a tech stack match, growth signals (funding, hiring, product velocity) | Company data providers, tech-stack lookups, funding databases, launch sites, LinkedIn for mapping |
| B2B | Services, manufacturers, mid-market and enterprise | Industry, size and region fit plus buying signals (trigger events, vendor changes) | Licensed B2B databases, enrichment tools, industry directories |
| Local small business | Shops, gyms, restaurants, clinics, salons, trades | An active business, website status, proximity, a reachable decision maker | Map listings, review sites, local directories, the business's own website and social pages |
| Demand signal | Your first customers, design partners or beta users | Evidence of the exact pain, need or timing in a cited public source, not just fit | Forums, communities, reviews, code issue trackers, job posts, launch announcements |

For a hybrid, pick the dominant branch and borrow signals from the other. Early stage, needing the first customers rather than coverage: the demand-signal branch.

## The five phases

### 1. Define the ideal customer profile

1. Firmographic fit: industry, size, revenue band, geography, business model.
2. Technographic fit (SaaS): tools they use and lack (tag lookups, job posts, the company's own subprocessor page).
3. Buying signal: why now (a trigger event, funding, hiring, a new initiative, unhappiness with a vendor, a move or expansion).
4. Decision maker: role, seniority, what they care about.
5. Disqualifiers: what makes a prospect a clear skip.

Write it as one paragraph plus a pass and fail checklist. Do not start discovery without it.

### 2. Build the candidate list

Source two to three times more candidates than the final list needs; qualification cuts hard.

- SaaS and B2B: combine two or three sources to cross-check (a firmographic database, an enrichment waterfall, a decision-maker map).
- Local small business: browser-assisted research starting from map listings for the category and area, cross-checked with review sites, the website, social pages and public directories.
- For LinkedIn audiences, define filters in LinkedIn's own search tool and pull contacts from a licensed database; never scrape LinkedIn.

If the quality bar is high, smaller is better: 25 verified leads beat 250 mostly junk ones.

### 3. Qualify each candidate

Score each against the checklist and attach evidence, a source URL or two, for every qualification. Never assert without backing.

| Confidence | Means |
|---|---|
| High | Confirmed by at least two independent sources or an official business page |
| Medium | One credible source plus consistent search evidence |
| Low | Incomplete or ambiguous; say what is uncertain |

Verify every email before it enters the final list, and again within seven days of sending if the list sat. Catch-all domains need a set policy ([outbound-data-and-enrichment.md](outbound-data-and-enrichment.md)). Never ship invalid or risky emails.

### 4. Score and tier

For SaaS, B2B and local branches (the demand-signal branch scores 0 to 100 on demand fit instead, see [outbound-signals.md](outbound-signals.md)):

| Score | Definition |
|---|---|
| Hot | Strong fit, clear buying signal, decision maker reachable, verified contact |
| Warm | Fit, a softer or older signal, contact verifiable |
| Cold | Loose fit, or no clear signal, or contact unverified |
| Skip | A disqualifier hit (out of profile, closed, duplicate, irrelevant, low confidence) |

A typical spread is about 20% hot and 30% warm, the rest cold or skip. Then assign a tier, which sets research depth and channels: tier 1 (one to one, the top 25 to 50), tier 2 (one to few, segments of 20 to 200 sharing one pain), tier 3 (one to many). Tier 1 accounts get a sourced research brief before any outreach ([outbound-personalization.md](outbound-personalization.md)).

### 5. Output the lead sheet

Default to a table in chat; switch to CSV above 25 rows or when a file is asked for. Every sheet carries score, company, contact where applicable, why it is a prospect, sources, confidence and last verified date.

SaaS and B2B table:

```
| Score | Company | Industry | Size | Signal | Contact | Email status | Source | Confidence |
```

CSV columns: `score,company,domain,industry,size_band,country,signal,contact_name,contact_title,contact_email,email_status,linkedin,source_urls,why_prospect,confidence,verified_date,notes`

Local table:

```
| Score | Business | Category | Area | Website status | Website or social | Phone | Why it's a prospect | Confidence |
```

CSV columns: `score,business,category,area,distance_km,website_status,website_url,social_urls,phone,email,source_urls,why_prospect,confidence,verified_date,notes`

After the table always add: top outreach targets (the top three to five hot leads with one sentence each on why first), the search parameters (branch, profile, area or radius, count, date), and open questions you could not verify. The demand-signal branch ships an evidence report instead.

## Guardrails, every engagement

1. No bulk scraping of LinkedIn, map listings, paywalled sites or rate-limited APIs. The browser is a research aid, not a scraper.
2. No bypassing captchas, login walls or bot protection; work with what is public.
3. Public business contact channels only: generic addresses and named-role addresses (founder, owner) published on the business's own site. Personal addresses need a lawful basis.
4. Keep the source URL and date for every contact; downstream outreach compliance depends on that lineage.
5. Do not resell data extracted from platforms whose terms forbid it. Building a list for your own outreach is fine; selling it is not.
6. Rate-limit yourself even on public sources.
7. No breached, leaked or unprovenanced data, and no list brokers without source lineage. Licensed B2B data providers used within their terms and with a lawful basis are fine.
8. Never target or infer sensitive traits (health, financial hardship, politics, sexuality, religion), even when a public post reveals them.

## Inputs to collect

Ask once, then infer defaults and continue: the branch; the profile (from product context if present); target count (default 25 for SaaS and B2B, 15 for local); geography (essential for local); tools available (default to free sources plus a browser); output format; and which buying signals matter most.

## Tool choice by job

A company and contact database for firmographics and discovery; an enrichment platform or waterfall service for multi-source email and phone lookups; job-post data for hiring and stack signals; an enterprise database for intent data; an email finder and a separate verifier; LinkedIn's search tool for manual decision-maker mapping; tech-stack lookups and funding databases for SaaS; code-hosting activity on competitor or adjacent repositories for developer tools; map listings plus a browser for local businesses; and single-site extraction tools only on a prospect's own website, never on platforms. With no tools, use browser research on public sources: slower but it works. Details in [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md).

## Quality checks

- Duplicates removed (by domain for SaaS and B2B, by business and address for local).
- Every hot lead has a verified contact and at least one source URL.
- No email that failed verification; failures go in a separate invalid bucket, flagged.
- No hot lead without a clear buying signal.
- Confidence honest: high needs two independent sources, not two of your own searches.
- Nothing from prohibited scraping.
- Source URL and date for every contact.
- The count matches the request, or the shortfall is explained.

## Common mistakes

1. Starting discovery without a profile.
2. Treating data providers as authoritative; their records go stale, so cross-check before scoring hot.
3. Adding contacts without verification; bounces damage sending reputation fast.
4. Bulk scraping LinkedIn or map listings: suspension and terms violations.
5. Mixing branches, such as applying local website-status scoring to a SaaS prospect.
6. Hot labels without signals; fit alone is not timing.
7. No source URLs.
8. Ignoring quiet hours and time zones when handing over to outreach.
9. Not keeping consent and lineage records, needed for access requests and audits.

## Related

- [outbound-signals.md](outbound-signals.md), signals, tiers, demand-signal scoring.
- [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md), sources, waterfalls, verification.
- [outbound-segment-playbooks.md](outbound-segment-playbooks.md), SaaS, B2B and local detail.
- [outbound-personalization.md](outbound-personalization.md), account research briefs.
- [outbound-compliance.md](outbound-compliance.md), data and outreach law.
- [outbound-cold-email.md](outbound-cold-email.md), writing to the list.
- [research-personas.md](research-personas.md), the profile behind the list.
