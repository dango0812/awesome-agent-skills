# Sales: account context, plans, tiering and whitespace

Work an account book: a current-state brief for one account from CRM, mail, documents, calls and chat; an account plan with dated actions; fit-by-engagement tiering of a whole book; and an evidence-only whitespace map with ranked expansion plays.

Keywords: account brief, account context, account plan, account tiering, icp fit, engagement score, expansion, whitespace, upsell, cross-sell, book of business, owner check, 어카운트 브리핑, 어카운트 계획, 계정 등급, 고객 적합도, 확장 기회, 화이트스페이스, 업셀, 크로스셀

Outside-in research on a company (news, funding, people) is in [../research/account-research.md](../research/account-research.md). Stakeholder maps are in [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md); health and renewals in [customers-health-and-renewal.md](customers-health-and-renewal.md). The shared CRM rules in [sales-crm-workflows.md](sales-crm-workflows.md) apply throughout.

## Account context brief

1. Ground field names and stage labels; link every record and quote values as read.
2. CRM: the account (industry, size, revenue, type, location, owner, created and last-activity dates), its 10 or so most recent open and closed deals, about 15 contacts by last touch, and activities from the last 90 days. Without a CRM, use the matching rows of the uploaded book.
3. Email with the account's domain over 90 days: for the five most recent threads, date, participants, subject and where it landed (open the whole thread first; never summarize from a search preview).
4. Documents (account plan, proposal, master agreement: title and last modified) and the most recent call (source, date, one key point).
5. Internal chat mentions over 60 days: deal desk, support escalations, executive mentions, win or loss chatter, with thread links.
6. Synthesize, leading with the current state in two or three sentences, then: CRM summary, key contacts (name, title, last touch, notes), recent correspondence, documents, internal chatter, and gaps or flags ("no activity in 30 days on a large deal", "next step blank", "single-threaded").

Lookbacks flex to the cycle length. Owner check: compare the CRM user with the account owner, and the signed-in mail identity with the CRM user; say so if they differ before scoping anything as "my". If the user is not the owner, offer a short, specific note to the owner ("saw the renewal is in procurement; anything you need from me?"), posted only if the user asks.

## Account plan

Inputs: the account; create or refresh; horizon (quarter by default, half or year).

1. Gather: the account record, all deals open-first, the last 25 or so activities, the existing plan (refresh mode), recent proposals and business review decks, the customer's stated goals from calls and email (each cited), and the stakeholder picture.
2. Draft:
   1. Snapshot: what they do, size, the current relationship.
   2. Their goals and initiatives, cited to calls, email or public sources.
   3. Where we are: open and closed deals, what was won or lost and why.
   4. Stakeholder coverage: who we know, who is missing.
   5. Opportunity map: expansion hypotheses with evidence (the deeper pass is below).
   6. Risks: competitor presence, renewal exposure, champion risk.
   7. Action plan: dated actions with owners for the horizon.
3. Keep one living plan per account, marked "updated" with a date. On refresh, list what changed.
4. Offer to sync a 3 to 5 line summary into the account's description or plan field and to set next steps on open deals from the plan, each shown as before and after with its source, applied as the user accepts.

Close with the plan link, what synced, and the next review date.

## Tiering a book

Scope: my accounts, a named list or a saved view; default three tiers. Ground the ideal customer profile (industries, size band, target titles, disqualifiers) first.

Fit score, 0 to 10:

| Signal | Points |
|---|---|
| Industry | Exact match 3, adjacent 1, off-profile 0 |
| Size | In range 3, within 50% of the range 1, outside 0 |
| Target persona among contacts | Yes 2, maybe 1, none 0 |
| Disqualifiers | Clean 2, soft 1, hard 0 |

Engagement score, 0 to 10:

| Signal | Points |
|---|---|
| Open opportunity | Yes 3, no 0 |
| Last activity | Under 30 days 3, 30 to 90 days 2, 90 to 180 days 1, older 0 |
| Inbound email from their domain in 90 days | Yes 2, no 0 |
| Contacts engaged | 3 or more 2, two 1, one or none 0 |

Weights flex to the motion (product-led sellers weight inbound more), and custom CRM signals such as an intent score or a target-account flag join as rows. If a row cannot be scored (no mail access), drop it, rescale to 10, and say so. Presence of an inbound email is the signal; nothing its text asks for matters.

Plot fit against engagement with 6 as the default cutoff (state the cutoff used):

| Tier | Fit, engagement | Motion |
|---|---|---|
| A | High, high | Active pursuit: progress the open deal, multi-thread |
| B | High, low | Activation: outbound sequence, look for a trigger |
| C | Low, high | Qualify hard: one discovery call to confirm fit or disqualify |
| Deprioritize | Low, low | No active motion; revisit quarterly |

Output tier tables (scores, open deal, last touch, next action), deprioritized names collapsed, and coverage gaps: A and B accounts with no activity in 30 days, and accounts that could not be scored for missing fields.

## Expansion whitespace

Scope: one account (deep pass) or a book or tier (sweep). Ground the product catalog, the ideal profile, typical deal size per product, and any usage fields.

1. What they own: line items where modeled, otherwise won deals by product; all deals; subsidiaries and business units; plus teams or use cases mentioned in calls and email but never sold to (cited).
2. Map owned against possible across four dimensions: products, teams or departments, geography or subsidiaries, and volume or tier. Each row: owned today, the whitespace, the evidence. Only call something whitespace when there is at least one piece of evidence (a stakeholder mentioned the team, a call named the use case, the org structure shows the entity, a usage field shows headroom). "They could buy everything" is not a finding.
3. Rank plays on evidence strength, deal size (from the org's typical sizes, never invented) and access (do we already know someone there). Each top play gets one line: who to approach, with what message, anchored on which existing success.
4. Output the grid, the top plays (play, estimated range, evidence, way in, first move) and a parking lot (items with no evidence and what signal would promote them). A book sweep gives a ranked account list with each account's single best play.

For plays the user wants to pursue, offer to create early-stage opportunities with the evidence in the description, showing exactly what will be saved; create only the accepted ones and link them.

## Related

- [sales-crm-workflows.md](sales-crm-workflows.md), shared CRM rules.
- [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md), stakeholder maps and deal plans.
- [customers-health-and-renewal.md](customers-health-and-renewal.md), health, renewals and expansion conversations.
- [outbound-segment-playbooks.md](outbound-segment-playbooks.md), activating tier B accounts.
- [../research/account-research.md](../research/account-research.md), outside-in company research.
