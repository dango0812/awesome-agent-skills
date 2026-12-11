# Ads in AI assistant answers

Decide whether to test ads placed in AI assistant conversations (currently ChatGPT's ad program), how targeting hints and formats work, how to run a bounded first test, and how to read its reporting without overclaiming.

Keywords: chatgpt ads, ai assistant ads, conversational ads, context hints, sponsored agent, new ad channel, ad test, attribution window, conversion measurement, answer engine advertising, 챗GPT 광고, AI 어시스턴트 광고, 대화형 광고, 신규 광고 채널, 광고 테스트, 전환 측정

Everything here comes from a source checked on 6 December 2026 and is not verified in this repository. The program was in beta with access varying by account and market. Recheck the official help pages and the real account before recommending any control or format, record unavailable evidence as missing, and never invent benchmarks.

## When it fits

Consider a bounded test when buyers research, compare or choose products in a conversation and your offer meets a concrete need, with a useful landing page and a measurable qualified outcome. A new placement is not a reason to expand spend before tracking and the offer work.

Ads are separate from organic answers; paying does not influence what the assistant recommends. The source describes ads shown below responses and not delivered to some paid plan tiers or to identified under-18 accounts, so not every user is reachable. Getting recommended organically is a different discipline (answer engine optimization), outside this card.

## Targeting and formats

- Delivery controls. Verify supported countries, platform selections and any audience controls in campaign setup. Some new self-serve accounts start eligible only in their home country, and selecting more countries does not override that. Use explicit included locations and exclusions; a hint cannot enforce them.
- Context hints. Ad-group hints describe real product details, needs and situations. They are not exact-match keywords, guaranteed audience targeting or placement instructions. Group related use cases and update facts when the offer changes.
- Standard creative. Single-image and multi-image formats share one headline, description and landing page; reported limits were 50 headline characters and 100 description characters, with carousels of four to six square images. Product-feed ads are a separate catalog format. Check the current format guide before building.
- Sponsored business agents. Eligible advertisers can attach a published conversational agent to a conversion campaign with agent chats enabled, so people can chat or visit the site. Publishing the agent alone does not start delivery. Test product facts, availability, policies and unsupported questions, and keep private data out of the agent's business information.

## First test

1. Confirm the right business account, your role, market access, billing, an approved budget cap and a stop condition. Review the full setup before activation, since first-campaign onboarding can make ads eligible after review; do not publish just to reveal scheduling controls.
2. Pick one genuine use case, one destination and a few creative variants. Hold geography, offer and conversion definition steady while testing the message ([ads-copy-templates.md](ads-copy-templates.md)).
3. Define a business outcome such as a qualified lead or a purchase. Verify the available objective and optimization event first. Set up pixel and server-side events ([tracking-conversion-setup.md](tracking-conversion-setup.md)) and preserve the platform's click reference through redirects where available; never fabricate identifiers or conversions.
4. Track tagged visits, backend or database outcomes and platform-attributed results separately. Use the same event ID for browser and server copies of one action, and follow consent rules.
5. Compare completed observation windows with the approved cost or payback target ([ads-payback-and-budget.md](ads-payback-and-budget.md)). Keep delivery, clicks, qualified outcomes and revenue distinct. Stop or investigate at the agreed condition; never scale on click rate or agent chat counts alone.

Headless default: produce the test plan (use case, budget cap, stop rule, outcome, tracking checks) as a draft for approval; do not create campaigns.

## Reporting and limits

Reporting covers delivery and spend plus attributed conversions when configured. Sales and return columns reportedly use only attributed order-created events; check selected columns and exports before calling a metric unavailable.

- Reported refresh times were about 15 minutes for impressions and clicks, 7 to 8 hours for spend, and 24 to 48 hours for attributed conversions. Use the account's reporting cutoff and expect revisions.
- Conversions are dated by the credited ad interaction by default. Match date basis, time zone, event and click or view windows before comparing with the database. Reported options were 7, 14 or 30-day click windows and 0 or 1-day view windows; these change reporting, not bidding.
- A received event is not proof of attribution or incremental sales. Platform totals can include modeled conversions and differ from your backend. Reconcile rather than sum competing claims ([../data-analysis/attribution-models.md](../data-analysis/attribution-models.md)).

A management plugin for assistants reportedly offered narrower access than the full interface: no conversion values (so no revenue or return), raw event diagnostics limited to the latest 50 events in the previous 15 minutes, billing and identity left to the main interface, and no agent ad creation. Treat recurring reviews through it as read-only and any write as a separate proposal confirming the account, change, spend and public assets.

## Related

- [ads-strategy.md](ads-strategy.md), new ad channel, where a test fits the paid plan.
- [ads-payback-and-budget.md](ads-payback-and-budget.md), ad test, the affordability gate.
- [tracking-conversion-setup.md](tracking-conversion-setup.md), conversion measurement, events and deduplication.
- [../data-analysis/attribution-models.md](../data-analysis/attribution-models.md), attribution window, reconciling platform claims.
