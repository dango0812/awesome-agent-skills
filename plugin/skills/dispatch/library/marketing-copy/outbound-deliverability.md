# Cold email deliverability

Make cold email reach the inbox: mailbox provider rules, secondary sending domains, authentication, mailbox and volume math, warmup, how the email itself affects filtering, list verification, monitoring, stop-loss rules, reputation checks, and moving off retiring sending setups.

Keywords: email deliverability, cold email deliverability, sending domain, spf, dkim, dmarc, domain warmup, inbox placement, bounce rate, spam complaint rate, blocklist, postmaster tools, 이메일 전달률, 발송 도메인, 도메인 워밍업, 인박스 도달률, 반송률, 스팸 신고율, 블랙리스트, 발신 평판

Copy is in [outbound-cold-email.md](outbound-cold-email.md); the legal side in [outbound-compliance.md](outbound-compliance.md). Most numbers here come from sending-infrastructure vendors and the mailbox providers' own guidance, and providers change enforcement without notice. Treat volumes as starting points and let your own placement tests decide.

## Mailbox provider rules

| Provider | Requires | Enforcement |
|---|---|---|
| Gmail | SPF and DKIM for everyone. Bulk senders (about 5,000 or more messages a day to personal Gmail addresses) also need `DMARC`, alignment, one-click unsubscribe on marketing mail and spam complaints under 0.3% | Since November 2025 non-compliant mail gets permanent rejections instead of temporary deferrals. Bulk status, once reached, is permanent |
| Yahoo | Matches Google's requirements | Since 2024 |
| Microsoft consumer mail (Outlook.com, Hotmail, Live) | SPF, DKIM and `DMARC` for senders above 5,000 a day | Since May 2025 non-compliant mail is rejected with a `550 5.7.515` error |

Google's bulk rules apply to mail sent to personal Gmail, not to Workspace business addresses, and a cold program under 5,000 a day is not technically bulk. Follow the rules anyway; they describe what every filter rewards. Keep complaints under 0.1% and never near 0.3%; practitioners report Workspace sending degrading well before 0.3%.

## Sending setup

Never send cold email from your primary domain. One bad campaign can damage the domain your customers, invoices and password resets rely on.

1. Buy secondary domains that are clearly yours (`getacme.com`, `acmehq.com`, `tryacme.com`) and redirect each to the main site.
2. Authenticate each: SPF, DKIM and `DMARC` (start at `p=none` with reporting), aligned to the From domain. Add a custom tracking domain only if you track clicks.
3. Create two or three mailboxes per domain, each a real-looking person with name, photo and signature. Never use aliases of one mailbox; both Google and Microsoft treat that as abuse.
4. Buy mailboxes only from properly licensed tenants. In late 2025 Google reportedly suspended many resold Workspace mailboxes built on education, nonprofit or legacy accounts; cheap reseller inboxes are disposable at best.
5. Match the mailbox provider to the prospects where you can: Google-hosted mailboxes for audiences on Google Workspace (most startups and SaaS), Microsoft-hosted for enterprises on Microsoft 365. Vendors report better placement when they match; check a prospect's mail host from its MX record.

### Volume math

| Setting | Starting point |
|---|---|
| Cold sends per mailbox per day | 20 to 30 on Google-hosted mailboxes; test lower on Microsoft-hosted, where 2026 operator reports range from single digits to a few dozen |
| Mailboxes per domain | 2 to 3 |
| Daily volume | Mailboxes times sends per mailbox |

Example: 500 sends a day needs about 20 mailboxes at 25 each, which at two or three per domain is 7 to 10 domains. Follow-ups count toward daily volume. Keep 10% to 20% extra domains warmed and idle, so a burned one can be swapped out without stopping the program.

Provider caps are not safe cold volumes. A Workspace user can technically send about 2,000 messages a day (less on trial accounts) and Microsoft 365 allows far more; cold volume per mailbox should stay a small fraction of that. Some guides quote per-domain ramps to 200 a day; the per-mailbox figures above are the safer default.

## Warmup

New mailboxes need three to four weeks before full cold volume:

- Weeks 1 and 2: warmup only, plus a handful of real emails to people likely to reply.
- Weeks 3 and 4: cold sends at 5 to 10 a day per mailbox, rising gradually.
- After that: keep light warmup running in the background.

Warmup networks help new mailboxes, but a mailbox whose only engagement is warmup traffic is a recognizable pattern. Real replies are the strongest reputation signal, one more reason to write emails people answer. Signs warmup is failing: bounces above 2% to 3%, complaints near 0.1%, placement tests landing in spam or promotions.

## The email itself

- Plain text: no images, HTML templates or attachments.
- No link in the first email, at most one later, never a link shortener.
- Turn off open tracking. Apple Mail Privacy Protection makes opens meaningless and the pixel is a spam signal; one large sender dataset found reply rates roughly doubled with it off. Measure replies.
- Turn off click tracking unless you need it, and then use a custom tracking domain.
- Under about 80 words for the first email.
- Vary the copy. Identical bodies across thousands of sends look like bulk mail; segment-specific copy and real personalization fix it. Spintax is a last resort.
- Avoid spam-trigger phrasing (free, guarantee, act now, excessive capitals and exclamation marks).
- A plain-text opt-out line ("If this isn't relevant, reply 'no' and I won't follow up") and a postal address in the signature ([outbound-compliance.md](outbound-compliance.md)).

## Verify before you send

Bounces are the fastest way to damage a domain. Keep them under 2% per campaign, under 1% at best; a single day with several percent bounces can trigger a review at Google.

- Verify every list before upload and re-verify anything older than about a week.
- Handle catch-all domains with an explicit policy ([outbound-data-and-enrichment.md](outbound-data-and-enrichment.md)).
- Remove role addresses unless the play targets them, and remove unsubscribes and past bounces.
- Pause any campaign automatically when its bounce rate passes 2%.

## Monitoring

| Check | How | When |
|---|---|---|
| Inbox placement | Seed tests with a placement tool or the sending tool's built-in test | Before every new campaign and weekly |
| Domain reputation | Google Postmaster Tools, Microsoft SNDS | Weekly |
| Bounce rate | Per campaign and per mailbox in the sending tool | Daily |
| Spam complaints | Postmaster Tools, replies containing "spam" or "stop" | Weekly |
| Blocklists | A blocklist checker per sending domain | Weekly |
| Authentication | `DMARC` aggregate reports | Monthly |
| Content and authentication score | A mail tester that scores a sample message | When something changes |

## Stop-loss rules

Decide before launch and automate where the tool allows:

| Trigger | Action |
|---|---|
| Bounce rate above 2% on a campaign | Pause it and re-verify the list |
| Inbox placement below about 70% on a mailbox or domain | Pull it from rotation, return it to warmup, investigate |
| Spam complaints approaching 0.1% | Pause, cut volume, review targeting and copy |
| Domain on a major blocklist | Stop sending from it; follow the list's delisting process or retire the domain |
| Reply rate under about 1% after 300 or more sends | Stop the campaign; the targeting or offer is wrong, and more volume makes it worse |

## Moving off retiring sending setups

Check sending paths whenever a provider changes its rules. Google's help center states that Gmail is ending third-party "Send as" from personal Gmail accounts in January 2027 (checked by the source in December 2026; confirm the current status). Inventory senders that use a personal Gmail account to send as a non-Google address. Google-hosted Gmail-to-Gmail identities and Workspace "Send as" remain supported.

Move affected sending to the provider's own interface, or to a mail client or outbound tool connected directly to that provider's supported SMTP or API with its approved OAuth or SMTP credentials, or deliberately migrate the domain to a Workspace mailbox. Setting external SMTP inside the retiring feature is not a durable fix. Before resuming, test From, Reply-To, replies and SPF, DKIM and `DMARC` alignment on the new path; keep suppression lists, unsubscribe handling, reply stops and approved limits. Reconnecting a mailbox is not permission to raise volume. Read bounce codes and provider logs after the move rather than treating every 550 the same.

## Common mistakes

- Sending from the primary domain.
- Buying the cheapest reseller mailboxes and losing them all at once.
- Skipping verification "because the data provider verified it".
- Leaving open tracking on and optimizing for a number that is not real.
- Raising volume to fix a low reply rate.
- Full warmup and cold volume from day one.

## Tool categories

Sending and mailbox rotation platforms, domain and mailbox provisioning services, placement testers, the providers' reputation dashboards, `DMARC` monitoring services and list verifiers. Pick by your volume and the providers your prospects use, and name an alternative whenever you recommend one.

## Related

- [outbound-cold-email.md](outbound-cold-email.md), copy that filters reward.
- [outbound-compliance.md](outbound-compliance.md), opt-out, address, consent by country.
- [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md), verification and catch-all policy.
- [outbound-sequences-and-cadence.md](outbound-sequences-and-cadence.md), volume across follow-ups.
- [lifecycle-email-strategy.md](lifecycle-email-strategy.md), sending setup for opted-in email.
