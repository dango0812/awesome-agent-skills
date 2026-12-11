# Ad audience targeting by platform

Choose and build audiences on each ad platform, covering search keywords and audience layering, display and video audiences, Meta core, custom and lookalike audiences, LinkedIn job and company targeting with proven combinations, X and TikTok options, size guidelines and the standing exclusion list.

Keywords: audience targeting, custom audience, lookalike audience, customer match, remarketing list, interest targeting, job title targeting, company size targeting, audience size, exclusions, retargeting audience, 오디언스 타게팅, 맞춤 타겟, 유사 타겟, 고객 매칭, 리마케팅 목록, 관심사 타게팅, 제외 타겟

Remember the current rule from [ads-strategy.md](ads-strategy.md): put audience knowledge into creative first and filters second, especially on Meta and TikTok.

## Google

Search keywords. Exact match is most precise with lower volume; phrase is moderate; broad has the most volume and belongs with automated bidding ([ads-google-search.md](ads-google-search.md)).

Audience layering on search. Add audiences in observation mode first, compare performance by audience, then switch the strong ones to targeting. Remarketing lists for search let you bid higher on past visitors searching your terms, show returning searchers different ads, and exclude converters from prospecting.

Display and video audiences.
- Custom intent audiences built from your converting keywords and recent searches; high intent, good for prospecting.
- In-market audiences of people actively researching, prebuilt by the platform; layer with demographics.
- Affinity audiences by interests and habits, better for awareness.
- Customer match from uploaded email lists, to reach customers.
- Lookalikes from customer lists. Note that Google retired its "similar audiences" feature in 2023, so check what expansion option currently replaces it (often optimized targeting) rather than following older checklists.

## Meta

Core audiences. Layer interests with AND logic for precision, research interests with the platform's insight tools, start broad and let delivery optimize, always exclude customers. Demographics cover age and gender when the product needs it, location down to postal code, language, and limited education and work data. Behaviors include purchase behavior, devices, travel and life events.

Custom audiences.
- Website visitors (up to 180 days), specific page visitors, time on site thresholds, visit frequency.
- Customer lists of emails or phone numbers. Match rates typically 30 to 70 percent; refresh regularly.
- Engagement audiences: video viewers at 25, 50, 75 and 95 percent, page and profile engagers, form openers, Instagram engagers.
- App activity: installers, in-app events, purchases.

Lookalikes. Source quality matters most: high lifetime value customers beat all customers, and purchasers beat leads, which beat visitors. Use at least 100 source users, ideally 1,000 or more. Sizes run 1 percent (most similar), 1 to 3 (balanced), 3 to 5 (scale), 5 to 10 (awareness). Early on, lookalike plus interest adds precision; test lookalike alone as you scale; exclude the source audience.

## LinkedIn

Job targeting. Titles should be specific (chief marketing officer rather than "marketing"); the platform normalizes titles but verify, stack related ones and exclude irrelevant ones. Functions are broader and pair with seniority for awareness. Seniority levels run entry, senior, manager, director, vice president, chief level and partner. Skills are self-reported and less reliable, useful for technical roles or as an expansion layer.

Company targeting. Size bands (1 to 10 up to 5,000 plus) are a key business filter. Industry follows company classification and can be broad. Company name lists for named accounts need about 300 or more companies, with variable match rates ([ads-abm.md](ads-abm.md)). Company growth rate signals budget and timing.

| Use | Combination |
|---|---|
| Enterprise sales | 1,000 plus employees, vice president or chief level, industry |
| Small and mid business sales | 11 to 200 employees, manager or director, function |
| Developer tools | Skills, function, company type |
| Named accounts | Company list plus decision-maker titles |
| Broad awareness | Industry, seniority, geography |

Operating rules on size, functions versus titles and splitting are in [ads-linkedin-b2b.md](ads-linkedin-b2b.md).

## X

Options include follower lookalikes (people similar to followers of given accounts), interest categories, keywords in posts, conversation topics, events and uploaded lists. Follower lookalikes of relevant accounts work well; keyword targeting catches live conversations. Costs per thousand run lower than LinkedIn or Meta, with less precision, so it suits awareness.

## TikTok

Options include demographics, interest categories, behaviors from video interactions, device and connection, custom audiences from the pixel or customer files, and lookalikes. The audience skews 18 to 34, interest targeting is broad, and creative matters more than targeting, so let delivery optimize broadly.

## Size guidelines

| Platform | Minimum | Ideal range |
|---|---|---|
| Google search | 1,000 or more searches a month | 5,000 to 50,000 |
| Google display | 100,000 or more | 500,000 to 5 million |
| Meta | 100,000 or more | 500,000 to 10 million |
| LinkedIn | 50,000 or more | 100,000 to 500,000 |
| X | 50,000 or more | 100,000 to 1 million |
| TikTok | 100,000 or more | 1 million or more |

Too narrow is expensive and learns slowly; too broad wastes spend and loses relevance. These are general guides; platform-specific operating rules may differ (LinkedIn cold campaigns can work from about 15,000).

## Exclusions to always set

- Existing customers, unless upselling.
- Converters from the last 7 to 14 days.
- Visitors who bounced in under 10 seconds.
- Employees, by company or email list.
- Visitors to irrelevant pages such as careers and support.
- Competitors, where identifiable.

Headless default: when asked for targeting, return per platform one prospecting audience, one retargeting audience and the exclusion list, and say which audience knowledge should go into creative instead.

## Related

- [ads-strategy.md](ads-strategy.md), audience targeting, creative first and filters second.
- [ads-abm.md](ads-abm.md), customer match, named-account lists and match rates.
- [ads-linkedin-b2b.md](ads-linkedin-b2b.md), job title targeting, LinkedIn operating rules.
- [ads-platform-setup.md](ads-platform-setup.md), retargeting audience, creating audiences before launch.
- [research-personas.md](research-personas.md), interest targeting, who the audience really is.
