# Prospect data sourcing, enrichment and verification

Get contacts legitimately and keep them clean: sourcing without scraping LinkedIn, source types by goal, the enrichment waterfall with acceptance rules and cost caps, a provider bake-off, exact cache keys, verification and catch-all policy, one suppression list across channels, provenance, and the free fallback stack.

Keywords: data enrichment, waterfall enrichment, contact data, email verification, catch-all domain, suppression list, data provenance, lead data provider, email finder, data decay, cache reuse, provider bake-off, 데이터 보강, 연락처 데이터, 이메일 검증, 캐치올 도메인, 수신 거부 목록, 데이터 출처, 리드 데이터, 데이터 노후화

The list workflow is in [outbound-prospecting.md](outbound-prospecting.md) and the law in [outbound-compliance.md](outbound-compliance.md). Vendor figures below (find rates, decay, catch-all shares) are vendor estimates from 2025 and 2026; run your own tests.

## Sourcing without scraping LinkedIn

LinkedIn is where the people are, and scraping it is where the lawsuits are.

1. Define the audience in LinkedIn's own search tool: titles, seniority, size, industry, geography, recent job changes, growth. That is research, which is fine.
2. Pull the contacts from a licensed database with the same filters; licensed providers carry the provenance.
3. Use LinkedIn by hand for tier 1 accounts: confirm the person still holds the role, read recent posts, decide whether to connect.

Other sources:

| Source | Good for | Notes |
|---|---|---|
| Job-post data | Companies hiring in your function | Also reveals their tools |
| Directories and marketplaces | Niche lists: app developers, agency directories, partner listings, software review categories | Check each site's terms; prefer official APIs or exports |
| Competitor customer pages | Logos and case studies | Use them as accounts, never as the pitch ("I see you use X") |
| The official places API | Local and small-business lists | The compliant programmatic route |
| Code hosting activity | Developer tools | See [outbound-segment-playbooks.md](outbound-segment-playbooks.md) |
| Podcast guests, conference speakers | Leaders who speak publicly | Ready-made research too |
| AI list builders | Niche lists from a plain-language description ("Series A fintechs that added a pricing page this year") | Precise but incomplete: in one 2026 evaluation the best tool found about a fifth of possible matches. Use for depth, not coverage |
| Structured extraction from sites without an API | Public sites whose terms allow it | Never LinkedIn |
| Lookalike search | "More companies like our best customers" | Similar-company search or seed-based search in your database |

Source types by goal: a broad company and contact database for the first firmographic list (an enterprise database adds intent data); LinkedIn's search tool for decision-maker mapping; tech lookups and subprocessor pages for stack fit; funding databases for funding signals; email finders for pattern discovery, always followed by a separate verifier; visitor identification for warm intent (check your privacy notice, and know person-level identification raises more concern than company-level); intent feeds for pre-warmed signals at mid-market prices and up; news alerts for trigger events (free options are enough for most); map listings by hand for local businesses. An older well-known enrichment API was absorbed into a CRM suite and is no longer generally available on its own; use the CRM's enrichment if you are on it.

The extraction line: pointing a crawler at one business's own website that you found by hand is fine; pointing it at map listings, LinkedIn search results, review listings or any platform whose terms forbid bulk extraction is not. Discover on platforms by hand; extract only from individual business sites.

## Enrichment waterfall

No single provider finds everyone, and the ones that find the most also return more wrong data. Query providers one at a time and stop at the first confident result.

1. Define success first, per missing field: required input, acceptable output, freshness, maximum cost. A non-empty answer is not enough; a guessed address, a wrong-company match or an old title fails. Do not fall back to personal emails because work-email lookups found nothing.
2. Order providers by accuracy for your profile, then coverage, cost and latency. There is no universal order; independent 2025 and 2026 comparisons put the same tools anywhere from 25% to 87% find rates, and the biggest finders sometimes had four times the false positives.
3. Per row: normalize inputs and check existing verified CRM fields; read the cache for the first lookup; call the provider only if no reusable entry exists and within budget; validate identity and field and record source and time; stop when the acceptance rule is met, otherwise move to the next provider; if nothing passes, keep the row unresolved with a reason. Never fill blanks with invented values.
4. Set a cost cap per contact and log which provider filled each field.
5. Mobile numbers for tier 1 only: the most expensive field, and many are personal phones. For EU and UK numbers, providers with human-verified European data tend to do better.
6. Keep results in your own data, not only the sending tool, so you can re-verify and answer deletion requests.

| Lookup outcome | Next action |
|---|---|
| Fresh, accepted result | Reuse it; stop this field |
| Genuine no-match | Move on; optionally cache the no-match briefly |
| Wrong entity or invalid output | Record the rejection; move on if another source can resolve it |
| Authentication or permission error | Fix the connection; do not mark the contact nonexistent |
| Rate limit, timeout, outage | Follow the provider's retry guidance within budget; defer or use another authorized source |
| Missing required input | Resolve identity first; repeating an empty-input call will not help |

Already verified contacts should not spend credits again. Dependent steps wait for the previous result; independent fields may run in parallel within provider limits. Enrichment platforms and aggregator APIs can orchestrate the waterfall; otherwise call each provider's API in sequence. Check how a platform separates publishing a setup from running it and spending credits.

### Provider bake-off

1. Take 200 contacts you know are correct (customers, recent conversations).
2. Strip emails and phones and run each candidate provider.
3. Score found, correct, wrong (a confident false answer) and cost per correct contact.
4. Order the waterfall by fewest wrong answers, then cost per correct contact.

Repeat each quarter; provider quality shifts.

### Cache keys

Use a structured key: `workspace or account + provider + endpoint and version + normalized inputs + requested fields and options`.

- Keep account scope separate even when two customers query the same domain.
- Normalize domains consistently (case, host, trailing dot); strip URL paths only for domain lookups. Keep distinctions the provider treats as meaningful (person against company, subdomain, country, filters). A fuzzy company-name match is not an exact hit.
- Store status, accepted fields, entity IDs, source, fetch time, expiry and validation outcome. Never put API keys in keys or logs; restrict access to contact data; honor deletion and retention.
- Fresh accepted hit: reuse with no charged call. Expired hit: refresh fields that need current evidence and label stale data. Miss: fetch (a cache endpoint's 404 may mean only "no cache entry", not "no company"). Negative hit: a separate, usually shorter expiry; changed inputs invalidate it. Errors stay distinct from no-match records.
- Merge accepted fields with provenance; never overwrite verified CRM data with nulls or weaker matches. Reuse one in-flight request for concurrent duplicates and guard the final write so a late, weaker result cannot replace a newer verified one.

Deliverable: a table per row with identity, missing field, provider order, acceptance rule, cache decision, source and date, result, verification status, cost and unresolved reason. Track cost per accepted field and per verified contact, cache reuse, no-match rate, invalid-match rate and sampled accuracy; report measured savings, not promised ones. Pilot on representative rows first (a fresh hit, an expired hit, a true no-match, an ambiguous company, a provider failure, a duplicate input) against a single-provider control with the same acceptance rule and budget.

## Verification

The cheapest protection for sender reputation.

When: at enrichment; again within seven days of sending for any list built earlier (B2B data decays steadily, vendor estimates around 2% a month and 20% to 30% a year); CRM contacts each quarter, and anything older than 30 to 60 days before use.

| Result | Action |
|---|---|
| Valid | Send |
| Invalid, disposable or spam trap | Suppress permanently |
| Role address (info@, sales@) | Exclude from personal sequences; fine only for local businesses that publish it as the main contact |
| Catch-all | The policy below |
| Unknown | Retry once later; do not send if still unknown |

Catch-all domains accept mail for any address, so a basic check cannot tell whether the person exists; vendors estimate 15% to 28% of B2B domains are catch-all. Handle them by policy:

1. Resolve them with a verifier that goes beyond the SMTP check; some only mark them risky.
2. Send resolved-valid catch-alls from separate, lower-volume inboxes so a bad batch cannot damage main sending.
3. Send unresolved catch-alls only for tier 1 accounts, and watch that inbox's bounces closely.

Keep bounces under 2% per campaign (under 1% at best) and pause automatically above that ([outbound-deliverability.md](outbound-deliverability.md)).

## Suppression list

One list, synced to every sending tool (email, LinkedIn, dialer, CRM) and checked before every send:

- unsubscribes and opt-outs from any channel;
- hard bounces and invalid addresses;
- current customers and open deals;
- competitors and partners;
- people who replied "not interested", for the cooldown you choose;
- do-not-contact and deletion requests.

Key it on email, LinkedIn URL and phone, so a person removed in one channel is removed in all.

## Provenance

Every contact carries its source (provider or URL), collection date, lawful basis for EU and UK contacts, and last verification date and result. That answers "where did you get my email?" and makes deletion possible.

## A typical stack, and the free fallback

Full stack: profile from product context; initial list from a company database; waterfall enrichment for stack, funding and triggers; decision makers mapped by hand in LinkedIn's search tool; email pattern discovery; verification before the final list; hand-off to outreach. Adapt to the tools the user has.

Free fallback: web search on business name plus city plus role; LinkedIn by hand; a funding database's free tier; a tech-lookup browser extension; subprocessor pages; an email finder's small free tier; map listings for local businesses; the business's own website and About page as the primary source for any claim; news alerts for triggers. Slower, but it produces high-quality small lists.

## Related

- [outbound-prospecting.md](outbound-prospecting.md), the list workflow.
- [outbound-compliance.md](outbound-compliance.md), provenance and lawful basis.
- [outbound-deliverability.md](outbound-deliverability.md), bounce limits.
- [outbound-signals.md](outbound-signals.md), signal sources.
- [revops-routing.md](revops-routing.md), enrichment for inbound leads.
