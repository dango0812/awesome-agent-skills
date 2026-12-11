# Account-based advertising

Use ads against named accounts on LinkedIn and Meta to influence and speed pipeline, covering the go or no-go test, list mechanics, account pages, personalized creative, frequency control, acceleration campaigns, the channel split, cross-channel remarketing, sales follow-up and how to measure it honestly.

Keywords: abm, account based marketing, target account list, named accounts, matched audiences, account pages, pipeline acceleration, cross channel remarketing, account penetration, holdout test, buying committee, 어카운트 기반 마케팅, 타깃 어카운트, 계정 기반 광고, 파이프라인 가속, 구매 위원회, 홀드아웃 테스트

Account-based ads influence pipeline; they are not a lead generation motion, so measure them that way. Thresholds are practitioner starting points.

## Go or no-go

Run it when the target list is about 1,000 companies or more (or you accept one-to-one and one-to-few economics), deals are about 25,000 dollars or more, cycles run 60 days or more, sales and marketing actually agree on the list, and, for Meta, contact enrichment is available.

Skip it when the list is under about 500 with no enrichment, there is no first-party data, budget is under about 3,000 a month, or the sale is short and transactional; normal buyer-profile targeting will do better.

Headless default: if list size or deal size is missing, answer no-go provisionally and list the missing inputs.

## LinkedIn

Three motions by list size. One to one adds the company by name with fully personalized creative. One to few covers up to about 10 to 20 accounts per campaign with a shared pain or industry angle. One to many uses an uploaded list or native targeting with scaled creative.

List mechanics.
- At least 300 matched members to serve; aim for 1,000 or more rows (duplicate company names to pad is fine, since matching dedupes). Contact lists match best at scale (the platform suggests about 10,000 emails); company lists suit most teams better, being easier to source, better matched and less upkeep.
- Cold account audiences need about 15,000 members to deliver reliably.
- Split mixed lists into homogeneous bands (enterprise, mid-market, small business) with separate campaigns and budgets. Left as one, the platform overserves the biggest companies; accounts have sat at 15 percent list coverage because delivery parked on a few large names.
- List targeting usually buys reach more cheaply than native firmographic targeting, with stronger decision-maker engagement.
- Use the per-company engagement report to find underserved priority accounts and move them into their own campaign.

Account pages. For one-to-one and one-to-few, send clicks to a page built for that account or segment, not the homepage. Options are a personalization layer on the existing site that swaps headlines and proof by visiting company, a content management template filled one item per account from a list, a hand-coded dynamic route reading from your database or a sheet, or an AI site builder fed by an enrichment workflow. Whichever you use, keep these pages out of search indexes and the sitemap, use only public or first-party facts, and have a person review before publishing.

Personalized creative with the account's name or logo can lift click rate about five to ten times over generic ads (practitioner-reported). Do not run name- or logo-personalized ads into Germany, where privacy law rather than platform policy is the issue (check current legal advice).

Frequency. Target about three impressions per person per week in priority accounts. Build a company engagement audience of accounts that passed about 500 impressions in the last seven days and add it as an exclusion, so accounts rotate out as they cool. Tune to 300 if fatigue shows or 750 for more pressure.

## Meta

There is no native company targeting, so bring your own matched audience.

- Raw work-email exports match under about 5 percent. Identity-graph enrichment tools that resolve work identities to personal profiles raise matches to about 40 to 85 percent. Flow: firmographic criteria, identity match, upload as a custom audience, then target directly or seed a 1 percent lookalike.
- Sizes: account audiences about 1,000 companies (5,000 to 10,000 better), retargeting slices down to about 100 accounts, lookalike seeds 500 or more.
- Automated campaign types will not stay locked to your list, so run account campaigns manually, or hybrid with manual for the list and automated for a broad layer.
- Meta's role is cheap air cover and reaching the wider buying committee beyond your champion, while LinkedIn provides precision.

## Acceleration campaigns

Ads aimed at accounts already in pipeline, to speed deals rather than source them.

- Segment the database by stage (evaluation, proposal, negotiation), keep deals worth the spend, upload as an audience and refresh weekly.
- Use a reach or awareness objective, not conversions; you keep the vendor top of mind for the committee instead of asking them to book a demo they already booked.
- Match creative to stage with case studies, proof and objection handling. Scale budget to deal value; large open deals justify about 100 to 200 dollars a day of air cover and stalled ones get a maintenance dose.

The same idea applies to revival of closed-lost deals and expansion of customers ([ads-b2b-playbook.md](ads-b2b-playbook.md)).

## Channel split and cross-channel remarketing

A default split is about 60 percent LinkedIn, 30 percent Meta and 10 percent other. LinkedIn buys precision at about 40 to 70 dollars per thousand impressions; Meta buys presence and committee reach at about 10 to 25. Validate the audience on LinkedIn first, then extend to Meta. Multi-channel programs consistently beat single-channel ones because the channels compound.

Cross-channel remarketing is the cheapest high-quality audience you can build.

1. Tag all paid traffic with consistent parameters (source linkedin, or source google with medium cpc).
2. On Meta, build a website audience where the page address contains the LinkedIn source tag (or the search one).
3. Retarget that audience on Meta, getting LinkedIn-grade quality at Meta prices (typically 50 to 70 percent cheaper reach, practitioner-reported).

It works in reverse too; search clickers retargeted on LinkedIn need meaningful search volume, roughly 30,000 a month of search spend. You need enough source traffic to clear minimum audience sizes, and a consistent account and campaign token in the parameters keeps attribution intact.

## Sales follow-up

Account ads without sales follow-up are billboard spend.

- Send ad engagement to the database (company engagement exports or connectors that sync engagement per account) and treat a spike as a trigger for outreach within about 48 hours ([outbound-signals.md](outbound-signals.md)).
- Post new leads to a shared team channel where reps mark quality up or down per campaign, the cheapest quality feedback loop there is.
- Meet monthly with sales on the list itself (who engages, who is dark, who closed) and re-cut it.
- Expect about seven to ten cross-channel touches before a sales conversation at these deal sizes.

## Measuring it

Judge on account movement, not cost per lead.

- Account penetration, the share of the list reached, about 40 to 60 percent.
- Cost per engaged account, not per click, with about 100 to 300 dollars a workable band.
- Account to opportunity rate, about 10 to 20 percent.
- Pipeline influenced, aiming for three to five times spend, with better win rate and speed on engaged accounts.
- Incrementality. Hold out about 20 percent of the list from ads and compare pipeline formation after 21 days or more. It is the only honest answer to whether the ads did anything ([measure-ab-testing.md](measure-ab-testing.md)).

## Related

- [ads-linkedin-b2b.md](ads-linkedin-b2b.md), matched audiences, LinkedIn operating rules.
- [ads-meta.md](ads-meta.md), named accounts, frequency bands for small audiences.
- [ads-b2b-playbook.md](ads-b2b-playbook.md), pipeline acceleration, lifecycle stages beyond capture.
- [revops-routing.md](revops-routing.md), buying committee, routing engaged accounts to sales.
- [../research/account-research.md](../research/account-research.md), target account list, researching each account.
