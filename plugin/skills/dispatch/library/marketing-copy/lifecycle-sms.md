# Text message marketing

Plan, write and run a compliant text message program that earns its interruptions, covering when texts beat email, consent and carrier rules by country, number types, message length and cost, flows with timed copy, segmentation and frequency, measurement and common mistakes.

Keywords: sms marketing, mms, text message marketing, tcpa, a2p 10dlc, short code, toll free number, opt in, stop keyword, quiet hours, abandoned cart text, sms segments, casl, sms compliance, 문자 마케팅, 문자 메시지, 수신 동의, 수신 거부, 야간 발송 제한, 장바구니 이탈 문자, 080 수신거부

WhatsApp, the better channel in most markets outside North America, is in [lifecycle-whatsapp.md](lifecycle-whatsapp.md). Email, which almost always runs alongside, is in [lifecycle-email-strategy.md](lifecycle-email-strategy.md). Phone number capture popups are in [cro-popups.md](cro-popups.md).

## First understand

Read the product marketing context doc. Ask: business type (consumer store, app, business software, services, finance), list size or order volume (economics depend on scale), country mix (rules differ sharply), any current program (platform, list size, opt-in and opt-out rates, revenue per send), the email program (texts work as a layer on top), the number type, whether US carrier registration is complete, how opt-in is captured, whether the privacy policy and terms cover texts, and the goal (revenue, activation or transactional).

Headless default: flag compliance blockers first, then rank the flows by return for the business model (for a store, abandoned cart, welcome and post-purchase), give each a trigger, delay, copy with character count, call to action and segment, and mark all benchmarks as unverified.

## When texts beat email

Text when immediacy genuinely helps; if it could wait a day, email it.

| Use | Channel | Why |
|---|---|---|
| Abandoned cart | Text first | Read within minutes (the commonly quoted figure is 98 percent of texts opened, unverified) |
| Order and shipping updates | Text | Wanted now, on the phone |
| Flash sale or limited drop | Text | Urgency, immediate read |
| Login codes | Text or app | Must arrive in seconds |
| Welcome | Email primary, text layer | Email carries the detail |
| Education, nurture, newsletter | Email | Too long and too costly by text |
| Win-back | Both | Text nudges, email explains the offer |
| Post-purchase cross-sell | Text | Rides purchase momentum |

## Compliance comes first

Operational guidance, not legal advice; larger programs should get a review by a lawyer who knows these rules. Class actions under the US law on telemarketing texts routinely reach millions, with statutory damages of 500 dollars per message, up to 1,500 if willful.

United States (`TCPA`):

- Marketing texts need prior express written consent: a clear agreement to receive marketing texts from your brand, a statement that consent is not a condition of purchase, a disclosure of program name, frequency ("up to 4 messages a month" or "frequency varies"), "message and data rates may apply", `STOP` and `HELP` instructions and links to terms and privacy, all recorded electronically with a timestamp. Transactional texts for something the user started (delivery, account alerts) need only ordinary consent, given when the number was provided for that purpose. An existing business relationship is not enough for marketing.
- Place the disclosure right beside the phone field and submit button, not in a footer. Example: "By signing up you agree to receive recurring automated marketing texts (such as cart reminders) from the brand at this number. Consent is not a condition of purchase. Reply `HELP` for help and `STOP` to cancel. Message frequency varies. Message and data rates may apply. Terms, Privacy."
- Opt-out: honor `STOP`, `END`, `CANCEL`, `UNSUBSCRIBE`, `QUIT`, `STOPALL` and `OPTOUT` within seconds, every time, without a login or website visit. Since 2025 the regulator also expects revocation by any reasonable means, so treat "please stop texting me" as an opt-out too. Send one confirmation ("You are unsubscribed from the brand's alerts and will get no more messages. Reply `HELP` for help.") and nothing after.
- `HELP` and `INFO` get the brand, a support link or email, the rates notice and the `STOP` instruction. Help replies are not marketing and are not bound by quiet hours.
- Quiet hours: federal law allows 8am to 9pm recipient time; several states are stricter (Florida, Oklahoma and Washington are commonly cited as 8am to 8pm, check current state law); carriers recommend 9am to 8pm. Default to 9am to 8pm recipient-local. Area codes do not always match where people live, so check that the platform handles time zones.
- Footers: the opt-in confirmation must carry `HELP`, `STOP` and the rates notice; recurring promotional texts need "Reply `STOP` to opt out" at least periodically (one source says quarterly) and carriers recommend it on every promotional text; include it on transactional texts too.
- Keep consent records (timestamp, source page, IP address, the exact disclosure shown) for at least four years in the US, longer where required.

US carrier registration (`A2P 10DLC`): business texts from ordinary ten-digit numbers must be registered through the industry campaign registry, usually via the platform. Unregistered traffic is throttled, filtered or blocked, sometimes still showing "delivered". Registration covers brand verification (legal name, tax number, type; a trust score sets throughput), one campaign per use case (marketing, account notifications, customer care, two-factor codes, delivery and so on) with sample messages that must match what you actually send, the opt-in flow with a screenshot, opt-out and help wording, and volume. Common rejections: samples that do not match sends, opt-in screenshots missing the disclosure, restricted content (sex, hate, alcohol, firearms, tobacco) without the right use case, vague descriptions. Allow one to seven business days. Throughput figures quoted (verified brand around 75 to 100 or more messages a second, standard 4 to 10, unregistered near zero) vary by carrier and are unverified.

European Union and UK: explicit opt-in by clear affirmative action (no pre-ticked boxes), specific to marketing texts and separate from general terms, informed and freely given; sender identity and an easy opt-out in every message; withdrawal as easy as giving consent; access and deletion rights apply to text records; the electronic privacy rules sit on top of data protection law. Fines reach 20 million euros or 4 percent of global turnover.

Canada (`CASL`): express consent, or implied consent from an existing business relationship within roughly two years of a purchase (limited and expiring); every message carries sender identification, a mailing address, a contact method and an unsubscribe that takes effect within 10 business days. Penalties reach 10 million Canadian dollars per violation.

Australia: express or narrowly inferred consent, sender identification and a working unsubscribe. South Korea: prior consent for advertising texts, an "(광고)" label at the start, a free opt-out number, no advertising texts at night (9pm to 8am) without separate consent, and periodic reconfirmation of consent (check current rules).

Across several countries, apply the strictest standard, record the consent jurisdiction for each subscriber and put all required identifiers in every message.

Audit checklist: registration done where needed; disclosures beside the phone field and matching registered samples; opt-in events stored with timestamp, IP, page and exact text; all `STOP` and `HELP` variants work; quiet hours enforced by the platform in recipient time; privacy policy and terms have a texting section; records retained; a process for access requests and revocations; sender identity in every message; compliance footer as above; a quarterly test of `STOP` and `HELP` from a real phone.

## Number types (US)

| Type | Throughput | Rough cost | Use | Trust |
|---|---|---|---|---|
| Short code (5 or 6 digits) | 100 or more a second | 500 to 1,000 a month plus setup | High-volume marketing | Highest, carrier-vetted |
| Toll-free | About 3 a second | 10 to 30 a month | Mid volume, consumer support | Medium-high, verified |
| Registered long code | 1 to 250 a second | 2 to 10 a month | Small business, conversational, transactional | Medium, needs registration |

Rule of thumb: under 10,000 subscribers use a long code, 10,000 to 100,000 toll-free, above 100,000 a short code. Prices are approximate and change.

## Principles

1. Every send costs money: at roughly 0.0075 to 0.04 per message plus carrier fees, 100,000 sends cost 750 to 4,000. That forces relevance; segment hard.
2. Opt-in quality is the asset. Typically 5 to 25 percent of email subscribers opt in to texts (unverified); 10,000 engaged numbers beat 100,000 indifferent ones.
3. Each message must pass "would I be glad I got this?".
4. Mind segments: 160 standard characters is one segment and 161 to 306 is two, billed as two. One emoji, accented letter or curly quote switches the whole message to a 70-character segment. Multimedia messages (an image plus up to 1,600 characters) cost about three to five times as much; save them for big moments.
5. One call to action, one short link (a branded short domain), tagged for analytics.
6. Name the sender at the start of every message ("From Acme:"), even in automated flows; recipients cannot see a "from" line.

## Copy

Structure: sender name, a hook in the first five words, the specific value, one call to action with a short link, the compliance footer where needed. Write like a person texting, conversational, no subject line, no formatting, no corporate phrasing. One emoji at most and only if worth the cost. Capital letters shout; keep them for codes. A first-name token reportedly lifts clicks about 20 percent (unverified); use browsing and location where relevant; do not fake intimacy ("Hey friend!").

## Flows

Copy assumes standard characters; counts are approximate.

Welcome, immediately after opt-in: "From the brand: Welcome! Here is your 10% off code: WELCOME10. Shop now: link. Reply `STOP` to opt out, `HELP` for help. Msg and data rates may apply." (about 155 characters, one segment, footer required). Optional after 24 hours: "Do not forget your code WELCOME10, it expires in 48 hours. Top picks: link." Optional after 7 days if no purchase: a last-chance reminder.

Abandoned cart, the top flow for stores. At 30 minutes: "From the brand: Hi first name, you left something behind. Your cart is here: link." At 4 hours if no purchase: a gentle urgency and social proof line, without claiming scarcity that is not real. At 24 hours if allowed by margin: "Still thinking? Here is 10% off: SAVE10." A discount in the first message trains people to abandon. Exclude low-value carts and repeat abandoners; stop on purchase, opt-out or after 48 hours.

Browse abandonment: one text an hour after a meaningful signal (three or more product views, or two minutes on a product page): "Still thinking about the product? Take another look: link." Skip it if they bought something else.

Post-purchase: order confirmation at once and shipping and delivery updates (transactional); two days after delivery, with marketing consent, "How are you liking it? Share a review for 15% off your next order" (check review platform rules on incentives, see [lifecycle-reviews.md](lifecycle-reviews.md)); 14 days after delivery a related item.

Win-back: 60 to 90 days after last purchase "We miss you, here are picks for you"; 14 days later 15 percent off with a seven-day expiry; 14 days after that a final 20 percent with "we will stop texting if you would rather, reply `STOP`". Then suppress for at least 90 days, and remove after two cycles with no response. Strategy in [lifecycle-winback.md](lifecycle-winback.md).

Cold subscribers (no engagement for 60 days or more): "Here is what is new", then "Want to keep hearing from us? Reply `YES` to stay, or `STOP` to opt out." No reply means suppress for 60 days, then remove.

Replenishment for consumables: a reorder link just before the supply should run out (day 28 of a 30-day supply), then a small discount seven days later.

Loyalty and early access: members may get more texts, but quiet hours and opt-out still apply.

Campaigns (flash sales, drops, holiday events): one or two texts per campaign, scheduled so they do not land the same day as the email.

Transactional texts (orders, shipping, codes, account alerts): need no separate marketing consent when tied to something the user did, but still need carrier registration. Codes: "Brand verification code: 123456. Expires in 10 minutes. Do not share it."

## Segmentation and frequency

Keep people in active flows out of campaign sends, suppress opt-outs everywhere, cap marketing at 4 to 6 texts a week (fewer for new subscribers), enforce quiet hours, and pause promotions for 14 days after a discount-driven purchase. Throttle bulk sends, because bursts trigger carrier filtering.

## Measurement

| Metric | Shows | Quoted healthy range for consumer stores (unverified) |
|---|---|---|
| Opt-in rate | List growth health | 5 to 25 percent of email subscribers |
| Click rate | Relevance | 8 to 15 percent (email around 3) |
| Conversion per send | Revenue impact | 1 to 5 percent for promotions |
| Revenue per send | Channel economics | 0.20 to 2.00 |
| Opt-out per send | Fatigue | Under 2 percent, under 0.5 for promotions |
| Cost per send | Cost discipline | 0.0075 to 0.04 |
| List growth | Momentum | 5 to 15 percent a month early, 1 to 3 steady |

Tag every link with the source and campaign, track text-driven sessions, last-click and assisted revenue, and compare lifetime value of text subscribers with email-only subscribers (often quoted at 1.5 to 3 times, unverified, and partly selection). Test send time, plain against image messages, discount size and timing, name personalization and the call to action, one at a time ([../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md)).

Choose a platform by existing stack (the one already running email and segmentation usually wins), store platform integration, whether texts are built into the product (a raw messaging programming interface), scale and the need for full service.

Deliverable: compliance check with blockers, ranked flows, sequence designs, platform recommendation, measurement plan and test queue, required disclosures with `STOP` and `HELP` replies.

## Mistakes

Sending before registration; treating texts like email with daily blasts; a discount in the first cart text; only a short code as identity; ignoring quiet hours; no `STOP` and `HELP` handling; emojis everywhere; registered samples that do not match real sends; no conversion tracking; unthrottled bulk sends.

## Related

- [lifecycle-whatsapp.md](lifecycle-whatsapp.md), messaging app, markets outside North America.
- [lifecycle-email-strategy.md](lifecycle-email-strategy.md), email program, the channel texts layer onto.
- [cro-popups.md](cro-popups.md), phone capture, opt-in forms.
- [lifecycle-winback.md](lifecycle-winback.md), win-back, lapsed customers.
- [../data-analysis/ab-test-design.md](../data-analysis/ab-test-design.md), test design, message tests.
