# WhatsApp marketing and messaging

Run marketing and service flows on the WhatsApp business platform, covering when it beats texts, app against platform, the 24-hour service window, template categories, opt-in and opt-out, quality ratings and messaging limits, warming a number, message formats, per-message pricing, click-to-chat ads and four playbooks.

Keywords: whatsapp business, whatsapp marketing, whatsapp template, 24 hour window, utility template, marketing template, quality rating, messaging limit, click to whatsapp ads, conversational commerce, per message pricing, business solution provider, 왓츠앱 마케팅, 왓츠앱 비즈니스, 메시지 템플릿, 24시간 창, 품질 등급, 대화형 커머스

Platform facts here were reported as of October 2026 from the platform's developer documentation; the platform changes pricing and limits often, so check the current rate card and docs before quoting costs. Text messages are in [lifecycle-sms.md](lifecycle-sms.md).

## When it fits

WhatsApp is the default messaging app in most of Latin America, Europe, Africa, the Middle East and South and Southeast Asia; in the US and Canada texts reach more people.

| Situation | Better fit | Why |
|---|---|---|
| Customers mostly in those regions | WhatsApp | Conversations already happen there |
| Customers mostly in the US | Texts | Marketing templates are currently not delivered to US numbers |
| Rich product messages | WhatsApp | Images, buttons and lists with no multimedia surcharge |
| Two-way sales or support | WhatsApp | Threaded chat, reply buttons, human handoff |
| Paid social drives acquisition | WhatsApp | Click-to-chat ads open a free window |
| Simple alerts and codes on a US-heavy list | Texts | Simpler setup |
| Several countries | Both | WhatsApp where adoption is high, texts as fallback |

Ask where customers are first. If more than half are in the US, WhatsApp is at best a support or transactional layer until the US marketing restriction lifts.

## App against platform

The free business app is manual, on one phone or a few linked devices, fine for a solo operator, not for automation or large broadcasts. The business platform (cloud programming interface) supports programmatic sending, templates, webhooks and automation, used directly or through a solution provider (messaging interface companies, WhatsApp-focused tools, chat automation tools, lifecycle platforms that added WhatsApp). Pick by existing stack, markets and whether you need a no-code flow builder. All pass through the platform's per-message fees and most add a markup.

## The 24-hour service window

The window opens when the customer messages you and lasts 24 hours from their latest message; each new message resets it. Inside it you can send free-form messages (text, media, buttons, lists) without approval. Outside it you can only send a pre-approved template; free-form sends fail. A cart reminder an hour after abandonment is almost always outside a window, so it must be a template.

## Template categories

| Category | Qualifies | Examples |
|---|---|---|
| Marketing | Anything promotional, awareness or retargeting | Offers, launches, back in stock, cart reminders, re-engagement |
| Utility | Non-promotional and specific to the user's request or account, or critical to them | Order confirmation, shipping, appointment reminder, billing notice |
| Authentication | One-time passcodes only, in the platform's preset formats | Login and verification codes |

Traps: cart reminders are marketing even when the user asked to be reminded; mixing content makes it marketing (an order update with a promo code, a survey with a discount); since April 2025 a template submitted as utility that the platform judges to be marketing is approved as marketing, and approved templates get re-reviewed and recategorized, usually with a day's notice; appeals are possible within 60 days of creation or a category change; authentication templates cannot contain links, media or emojis.

Anatomy: an optional header (text, image, video or document), a body with numbered variables, an optional footer (often the opt-out line) and optional buttons (quick reply, link, call, copy code). Submit realistic sample values for every variable; vague samples are a common rejection cause.

## Opt-in and opt-out

Opt-in is required before messaging and must tell the person they will get messages from your business, complying with local law (data protection rules in Europe, Brazil and India, US telemarketing law). A general business opt-in is allowed, but naming WhatsApp is safer and often effectively expected. Collect it by website form, checkout checkbox, text, phone menu, in person or in chat. Separate opt-ins (or one that names both) for order updates and offers. Sample, unticked by default: "Send me order updates and offers from the brand on WhatsApp. You can opt out anytime."

Add a "Stop promotions" quick reply or a "Reply `STOP` to opt out" footer to every marketing template. On opt-out, flag the contact at once, stop all marketing, send one confirmation ("You are unsubscribed from the brand's offers. Reply `START` to rejoin.") and keep sending utility messages they opted in to separately. If blocking is the only way out, people block, and blocks lower your quality rating.

## Quality and limits

Each number has a quality rating from the past seven days of recipient responses (blocks, reports and reasons such as "did not sign up", "spam", "no longer needed"): high (green), medium (yellow, a warning), low (red, the number is flagged). A flagged number that recovers within seven days is unaffected; otherwise its messaging limit drops one level. Templates have ratings too: new or low-quality ones are paced (part of a send held to gather feedback) and bad feedback pauses them, failing the held messages.

The messaging limit is how many unique users you can reach with templates outside a service window in a rolling 24 hours, now shared across the whole business portfolio rather than per number. Tiers: 250 by default, 2,000 after business verification or after delivering 2,000 high-quality templates to unique users within 30 days, then 10,000, 100,000 and unlimited. Above 2,000, upgrades come automatically, typically within about six hours, once you have used at least half the current limit in the last seven days with high quality. Replies within a window do not count.

The platform also caps how many marketing templates one person receives from all businesses, based on their recent read rate; blocked sends return an error, and you should wait at least 24 hours before retrying. Marketing sent inside an open window does not count toward that cap.

Warming a new number: complete business verification first (it makes you eligible, but the increase is still reviewed, so check the actual limit before scheduling), send first to recent high-intent opt-ins (buyers from the last 30 days, people who messaged you), scale over one to two weeks while the rating stays high, spread big sends over hours, and read block reasons after every campaign.

## Formats and copy

| Format | Limits | Best for |
|---|---|---|
| Reply buttons | Up to 3, 20 characters each | Yes or no, choosing a path, opt-out |
| List message | Up to 10 rows across up to 10 sections, titles 24 characters | Categories, booking slots, qualification |
| Link or call buttons in templates | Open a page or start a call | Checkout, tracking, support |
| Media header | Image, video or document | Product shots, drops, receipts |
| Catalog and product messages | From a commerce catalog | Browsing and buying in chat |

Keep each bubble to one to three short sentences (under about 60 words), use buttons instead of raw links, use the app's bold and italic formatting and line breaks, allow one or two emojis (they do not change cost here), and name the brand in the first line since many users will not have the number saved.

## Pricing

Since July 2025 the platform charges per delivered message, by category and the recipient's country code.

| Message | Charging |
|---|---|
| Marketing template | Every delivery, inside or outside a window |
| Utility template | Outside a window; inside a window free from July 2025 until October 2026, charged since |
| Authentication template | Per delivery; check in-window treatment per market |
| Service message (free-form reply) | Free from November 2024; since October 2026 each number gets 1,000 free a month, no rollover, then charged at the utility rate for that market |
| The platform's own AI agent | Per token from August 2026 (about 2 dollars per million tokens), never free |
| Anything in a free entry-point window | Free |

Utility and authentication rates fall with monthly volume across the portfolio per market and reset monthly; marketing has no volume tiers, though its marketing interface lets you set a maximum price per delivery. Marketing is the most expensive category in every market, often several times the utility rate. Model cost per recovered order from current rate cards (or the provider's, with markup) before launching. If an old business case assumed replies were free, redo it.

## Click-to-chat ads

Ads on the platform's social apps can open a WhatsApp chat. If you reply within 24 hours to someone who arrived from such an ad or a page button, a free entry-point window opens from your reply, reportedly for up to seven days; inside it marketing, utility, authentication and service messages are free (the AI agent still charges). Check the actual expiry in delivery data. Hook the ad on a reason to chat (a quiz, sizing help, a quote, a code), prefill the first message ("Hi, I would like my 15% welcome code"), reply fast with two or three qualifying reply buttons, convert or hand off while the window is open, and ask for marketing opt-in in the chat.

## Playbooks

Abandoned cart: 45 to 60 minutes after abandonment, only for contacts with WhatsApp marketing opt-in, as a marketing template; exit on purchase, opt-out or 48 hours; an optional second touch at 24 hours only if the first was not read or clicked, holding any discount until then. Template: product image header; "Hi name, it is the brand. You left the item in your cart. We are holding it for you." (claim limited stock only if true); footer "Reply `STOP` to opt out"; buttons "Finish checkout" and "I have a question", which opens a window and routes to support.

Welcome after opt-in or an ad: free-form if they just messaged, otherwise a marketing template. "Hi name, welcome! Here is your code: WELCOME15. What are you shopping for today?" with category buttons that each lead to two or three picks and a checkout link. Ask for marketing opt-in here if they came from an ad.

Re-engagement: opted-in customers with no purchase in 60 to 90 days, one or two marketing sends a month at most (more brings blocks and per-user limit errors). "Hi name, it is the brand. Your item usually runs out around now. Want us to set aside a refill?" with "Yes, reorder", "Not now" (suppress 30 days) and "Stop promotions".

Support handoff: on a help button, a keyword such as "agent" or two failed bot matches. Service messages are charged beyond the free allowance, so resolve in few messages. "Connecting you with someone from our team. Typical reply time is under 10 minutes between 9am and 6pm." Pass cart or order context to the agent; outside staffed hours say when a person will reply and offer an answer list; replies after 24 hours need a utility template.

## Related

- [lifecycle-sms.md](lifecycle-sms.md), text messages, the US alternative.
- [lifecycle-winback.md](lifecycle-winback.md), re-engagement, lapsed customers.
- [ads-meta.md](ads-meta.md), click to chat ads, social ad setup.
- [lifecycle-email-strategy.md](lifecycle-email-strategy.md), lifecycle messaging, channel mix.
