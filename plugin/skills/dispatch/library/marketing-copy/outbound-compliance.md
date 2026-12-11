# Outbound and prospecting compliance

The legal and platform limits on building prospect lists and contacting them: US email rules, GDPR lawful bases and the countries that need consent for B2B email, UK PECR, Canada, Australia, LinkedIn, map and data provider terms, US calling and texting rules including AI voice, anti-patterns and an audit checklist.

Keywords: cold email law, can-spam, gdpr legitimate interest, pecr, casl, spam act, b2b consent, do not call, tcpa, ai voice calls, linkedin scraping, data provenance, 콜드메일 법규, 개인정보 보호, 정당한 이익, 수신 동의, 전화 권유 금지, 스크래핑 금지, 데이터 출처, 수신 거부

This is operational guidance, not legal advice, compiled from regulators' guidance and court decisions up to late 2026. Rules change; for high-volume programs or anything touching EU or UK residents, have a privacy lawyer review the setup. Opted-in marketing email and SMS consent are covered in [lifecycle-email-strategy.md](lifecycle-email-strategy.md) and [lifecycle-sms.md](lifecycle-sms.md).

## United States email (CAN-SPAM)

It governs the send, not the list build, but the list build matters:

- You must be able to say where every address came from if challenged, and you may not misrepresent how you got it.
- Every commercial email needs a working opt-out and the sender's valid physical postal address; plan both before the first send.
- Honor opt-outs within 10 business days and track them.
- No misleading subject lines or From names.

Keep the source URL and date for every contact. The law does not demand it outright, but defending your practices does.

## EU and UK, GDPR

The strictest framework. It applies when the prospect is in the EU or UK and you process personal data, which includes a business email tied to a named person.

Lawful bases for cold B2B outreach:

1. Legitimate interest, the usual one. The contact holds a business role likely to care, the data came from a public business-context source, you give a clear opt-out, and you can write down the balancing test (a legitimate interests assessment).
2. Consent, rarely possible before first contact.
3. An existing customer relationship, which covers customers, not prospects.

Duties: record source, date and lawful basis for every contact; handle access, correction and deletion requests; include a privacy notice or opt-out in the first message; keep data no longer than the interest requires.

EU specifics:

- A purely commercial interest can be a legitimate interest; the EU Court of Justice confirmed it in October 2024. The written balancing test is still required.
- Tell people where you got their data when it did not come from them (Article 14), within a month and at the latest in the first message. One line works: "I found your email on [source]; reply 'remove' and I'll delete it."
- Germany requires prior consent for advertising email, B2B included, under its unfair competition law, and competitors enforce it by lawsuit. Exclude German contacts from cold email; use LinkedIn or phone (B2B calls need presumed consent, a concrete reason to think they would welcome the call).
- Italy requires prior consent for unsolicited commercial email under its privacy code, and its data protection authority applies this to companies too, enforcing with fines. Treat Italian contacts like German ones.
- Austria's telecommunications law bans direct-marketing email without prior consent for businesses as well as consumers; the existing-customer exception never covers cold outreach. Exclude Austrian contacts from cold email.
- National ePrivacy rules sit on top of GDPR in several countries; when a campaign leans on one country, check its rules.

What disqualifies a list: bulk-scraped LinkedIn data, addresses bought from a broker without provenance, and guessed addresses sent without verification.

## UK, PECR

- Corporate subscribers (limited companies, LLPs, public bodies) may be cold-emailed at their work address without consent, if you identify yourself and offer an opt-out.
- Sole traders and partnerships count as individuals and need consent. Many small agencies and consultancies are in this group; check the entity type before sending.
- The Data (Use and Access) Act 2025 raised the maximum PECR fine from £500,000 to £17.5 million or 4% of global turnover, and wrote into UK GDPR that direct marketing may be a legitimate interest. It is an example, not one of the new "recognised legitimate interests", so the balancing test still applies.

## Canada, CASL

Stricter than the US. Cold B2B email needs express consent (rarely present) or implied consent: an existing business relationship within 24 months, or an address conspicuously published on the company's own site without a statement refusing such messages, where the message relates to the person's role. The published-address route is the most defensible basis for cold prospecting. Every message needs sender identification, a mailing address and an unsubscribe mechanism.

## Australia, Spam Act

Consent-based. Inferred consent can come from a conspicuously published business address with no "no unsolicited messages" notice, where the message relates to the person's role. Address-harvesting software is banned outright. Every message needs sender identification and a working unsubscribe.

## Platform terms

LinkedIn:

- Its own search tool is fine for research: define account and persona filters, then pull contacts from a licensed database. It has no native export and caps search results.
- Scraping LinkedIn at any scale breaks its terms and bans are permanent.
- LinkedIn acts against vendors as well as users: it has sued scraping vendors (one shut down under a permanent injunction in 2025) and removed several data and automation vendors' company pages. Any vendor that depends on LinkedIn can vanish overnight; keep an alternative.
- Courts have treated scraping public, logged-out pages differently from scraping behind a login or with fake accounts. Under GDPR, publicly visible is still not free to use: France's regulator fined a contact-data vendor €240,000 in December 2024 for collecting LinkedIn contact details users had chosen to hide.
- Messages, InMail and connection requests are still processing of personal data: lawful basis, opt-out on request and source records apply as for email. Third-party automation breaks the User Agreement ([linkedin-platform-rules.md](linkedin-platform-rules.md)).

Map listings:

- Their terms forbid bulk extraction or turning the data into a product; browser research as a discovery aid is fine.
- Place IDs may be stored to look a business up again; reviews, ratings, photos and bulk-copied listing details may not be cached beyond the terms or rebuilt into your own database.
- The official places API is the compliant programmatic route, within its terms.
- Use the map to find businesses, then take the data you keep from the business's own site.

Licensed data providers: contracts usually allow use for your own outreach but forbid reselling, downstream sharing and public extracts (a leaderboard, a public report). Read the contract, and verify where any LinkedIn-overlapping data comes from. Funding databases' free tiers are typically for personal, read-only use.

## US phone and text

- Scrub numbers against the National Do Not Call Registry and your internal list before calling. Business lines are lower risk, but mobile numbers from data providers are often personal phones, which the rules protect.
- AI-generated voices count as artificial voices under the TCPA since the FCC's February 2024 ruling. AI-voiced calls to mobiles need prior express consent, written consent for marketing; damages run $500 to $1,500 per call. Use AI voice only for inbound calls and requested callbacks.
- Since April 2025 people may revoke consent by any reasonable means (a "stop" reply, a spoken request), and you have 10 business days to honor it.
- Cold texts to US mobiles need consent plus carrier registration (10DLC). Text only people who have engaged.

## Anti-patterns

1. Bulk-scraping LinkedIn, map listings or review sites. Extraction tools are fine on an individual prospect's own website found by manual discovery, never on the platforms hosting prospects.
2. Buying lists without provenance; you inherit the seller's exposure.
3. Guessing emails and sending unverified: bounces above 2% wreck reputation, and you cannot claim legitimate interest for an address you made up.
4. Harvesting personal addresses (free webmail) from public profiles, which raises GDPR risk sharply.
5. Keeping data you do not need; set retention and delete.
6. Skipping lawful-basis records; if challenged, you must show your work.
7. Reselling or sharing prospect lists without the right to.
8. Bypassing captchas or login walls.
9. Targeting or inferring sensitive traits (health, finances, politics, sexuality, religion), even from public posts.

## Audit checklist before a list ships

- Every contact has a source URL and collection date.
- Nothing from scraped LinkedIn data; no bulk map content kept beyond the terms.
- Country gating applied: Germany, Italy and Austria excluded from cold email; UK sole traders and partnerships excluded without consent; Canadian and Australian requirements met.
- Phone numbers scrubbed against do-not-call lists; no AI-voice calls to mobiles without consent.
- Lawful basis documented (the legitimate interest test, or the alternative used).
- Emails verified before outreach.
- Personal addresses flagged or excluded.
- Provider contracts permit the use.
- A retention plan with a deletion date.
- The first message will carry an opt-out, a postal address and, for the EU and UK, where the data came from.

## Related

- [outbound-prospecting.md](outbound-prospecting.md), the guardrails in the list workflow.
- [outbound-data-and-enrichment.md](outbound-data-and-enrichment.md), suppression and provenance.
- [outbound-deliverability.md](outbound-deliverability.md), opt-out lines and sending rules.
- [outbound-linkedin.md](outbound-linkedin.md), LinkedIn as a channel.
- [lifecycle-sms.md](lifecycle-sms.md), consent for texts.
- [../work-writing/contracts-sow-nda.md](../work-writing/contracts-sow-nda.md), contract language.
