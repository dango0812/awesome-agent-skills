# AI crawler access, llms.txt and Markdown pages

How to decide, set, test and report which AI crawlers and agents may reach a site, plus when llms.txt and Markdown versions of pages are worth shipping.

Keywords: ai crawlers, robots.txt, gptbot, oai-searchbot, chatgpt-user, claudebot, claude-searchbot, claude-user, perplexitybot, google-extended, google-agent, applebot-extended, ccbot, content-signal, waf, bot management, web bot auth, server logs, llms.txt, llms-full.txt, markdown for agents, accept text/markdown, AI 크롤러, 로봇 차단, 크롤러 허용, 봇 차단, 서버 로그, 마크다운 페이지

## The one idea to hold

AI companies run separate bots for separate jobs. One trains models, one builds a search index for answers, and one fetches a page because a person asked right now. Each has its own token, its own rules and its own business trade. Decide, test and report each purpose on its own line. Never merge them, and never let a training decision leak into search or user fetches by accident.

robots.txt is a stated preference, not access control. Compliant crawlers obey it. Several user-triggered fetchers say outright that they generally ignore it, and industry bot reports (third-party, 2025 to 2026) found some AI fetchers reaching disallowed URLs. Anything private goes behind authentication.

## Tokens by purpose (snapshot)

Vendor pages rechecked 2026-12-08 unless marked. Bot lists change several times a year, so reread the vendor page before quoting a row that is more than 60 days old.

| Token | Vendor | Purpose | Obeys robots.txt (vendor's word) | Published IP list |
|---|---|---|---|---|
| GPTBot | OpenAI | Model training | Yes | openai.com/gptbot.json |
| OAI-SearchBot | OpenAI | ChatGPT search results | Yes. Changes take about 24 hours | openai.com/searchbot.json |
| ChatGPT-User | OpenAI | Fetches a person or a custom GPT asked for, and GPT Actions | "May not apply" | openai.com/chatgpt-user.json |
| OAI-AdsBot | OpenAI | Checks landing pages submitted as ads; not used for training | Not stated | openai.com/adsbot.json |
| ClaudeBot | Anthropic | Model training | Yes, and supports Crawl-delay | claude.com/crawling/bots.json |
| Claude-SearchBot | Anthropic | Search result quality | Yes | same list |
| Claude-User | Anthropic | Fetches a person asked for | Yes (Anthropic says all its bots obey) | same list |
| PerplexityBot | Perplexity | Perplexity search index; not training | Yes. Changes take up to 24 hours | perplexity.ai/perplexitybot.json |
| Perplexity-User | Perplexity | Fetches a person asked for | Generally ignores it | perplexity.ai/perplexity-user.json |
| Google-Agent | Google | Agents on Google infrastructure that browse and act for a person | Generally ignores it (user-triggered fetcher) | Google's user-triggered-agents.json |
| Google-Extended | Google | A control token only, no separate crawler. Covers use for Gemini training and grounding. Does not affect Google Search or AI Overviews | Yes | not applicable |
| Googlebot | Google | Search, including AI Overviews and AI Mode | Yes | Google's googlebot.json |
| Bingbot | Microsoft | Bing Search, which also feeds Copilot answers | Yes, and honors Crawl-delay | Bing's published list |
| Applebot-Extended | Apple | A control token for Apple's training use; Applebot does the crawling | Yes | Apple's published list (unverified) |
| CCBot | Common Crawl | Open web archive that many models train on | Yes | (unverified) |
| anthropic-ai, Claude-Web | Anthropic | Older tokens, superseded by the three above | Harmless to keep in a block list | not applicable |
| cohere-ai | Cohere | Commonly listed for Cohere (unverified) | (unverified) | (unverified) |

Facts worth repeating in reports:

- Blocking GPTBot or ClaudeBot is a training opt-out. It does not remove a site from ChatGPT or Claude search answers, which use OAI-SearchBot and Claude-SearchBot. One source said training and citation are "the same crawl for most platforms". The vendor pages say the opposite for OpenAI, Anthropic and Perplexity, so this file follows the vendor pages. OpenAI does note that when both GPTBot and OAI-SearchBot are allowed it may reuse one crawl for both purposes.
- Google-Extended does not control Google Search, AI Overviews or AI Mode. To limit how Search shows a page, use nosnippet, data-nosnippet, max-snippet or noindex. One source claimed blocking Google-Extended removes a site from AI Overviews. That conflicts with Google's documentation; follow Google.
- Google does not use llms.txt, and needs no special file or markup for AI features. A page must be indexed and eligible for a snippet.
- Anthropic says not to block its IP addresses to opt out, because then its crawler cannot read robots.txt at all. Use robots.txt per bot and per subdomain.
- ChatGPT search and Copilot draw partly on Bing's index (widely reported; OpenAI also runs its own OAI-SearchBot). Being indexed in Bing Webmaster Tools is cheap insurance.

## How robots.txt groups really work (the most common mistake)

RFC 9309 says a crawler obeys only the group that names its token. If any group names it, the `User-agent: *` group is ignored entirely for that crawler. Google, Bing and the main AI crawlers follow this.

```
User-agent: *
Disallow: /private/

User-agent: GPTBot
Disallow: /drafts/
```

Here GPTBot may fetch `/private/`, because its own group replaced the `*` rules. Every other crawler is kept out of `/private/` and may fetch `/drafts/`. (Checked with Python's standard robots parser in our lab.) So when you add a named group, copy into it every rule from `*` that should still apply.

More rules that trip people:

- Tokens match whole and case-insensitively. `GPTBot` does not select a `GPTBot-Image` group.
- Write the bare token. `GPTBot/1.1` or `ClaudeBot*` is outside the RFC grammar (letters, underscore, hyphen). Google ignores the extra text, but a stricter crawler may not.
- Several `User-agent` lines stacked above one rule block form one shared group. That is the clean way to give several bots the same rules.
- A 5xx answer for robots.txt tells compliant crawlers to treat the whole site as disallowed. A 4xx means no restrictions, except 429, which Google treats like a server error. If your own fetch of robots.txt gets a 429 or a challenge, report robots.txt as not tested. Never report it as missing or as "everything allowed".
- Google reads only the first 500 KiB, ignores Crawl-delay and does not support noindex inside robots.txt. Bing and ClaudeBot honor Crawl-delay.
- robots.txt controls crawling, not indexing. A blocked URL can still appear in Google from links, without content.
- Each subdomain needs its own robots.txt.

## Choosing a stance

Default when the owner has stated nothing: keep search and user-triggered fetchers allowed, leave the training decision unchanged, and report each purpose on its own line. Training access is a business and legal choice. Explain the trade in one line and let the owner decide. Never unblock or block silently.

| Goal | What to do |
|---|---|
| Be visible in AI answers, no view on training | One `User-agent: *` group that allows crawling. Add named groups only for deliberate exceptions |
| Visible in AI answers, no training | Keep search and user bots on `*`, add one named group that disallows GPTBot, ClaudeBot, Google-Extended, Applebot-Extended and CCBot |
| Keep some paths private | Authentication. robots.txt only asks politely, and user-triggered agents may ignore it |
| Stop all AI use | robots.txt blocks for every token, plus server or CDN rules for the agents that ignore robots.txt. Say plainly that it also removes the site from AI answers |

A wildcard allow beats an allowlist of named crawlers. An allowlist silently shuts out new agent search services that run their own crawlers (for example the crawlers behind agent search APIs), and every new bot needs an edit.

Illustrative robots.txt that welcomes search and agents but opts out of training:

```
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /cart/
Disallow: /account/

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Content-Signal: search=yes, ai-input=yes, ai-train=no
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

Google-Agent, ChatGPT-User and Perplexity-User need no lines of their own because they generally ignore robots.txt. Put checkout and account pages behind login rather than trusting a Disallow.

## Content-Signal (a stated preference)

`Content-Signal: search=yes, ai-input=yes, ai-train=no` is a line inside a robots.txt group, from a CC0 policy Cloudflare launched in September 2025.

| Key | Meaning |
|---|---|
| search | Building a search index and showing links and snippets, not AI summaries |
| ai-input | Using the content as input to an AI answer (grounding, retrieval) |
| ai-train | Training or fine-tuning models |
| use | An experimental Cloudflare field (immediate, reference, full) that its managed robots.txt may add (unverified) |

Status, as reported by sources checked in September 2026: the IETF individual draft expired in April 2026, and the IETF AI preferences working group has not settled a vocabulary. Google has said nothing about it and its robots.txt spec does not list the field. Present it as a preference with no confirmed effect. Because of group selection, Cloudflare's habit of placing it only in the `*` group may not reach a crawler that has a named group, so repeat the line in every group. Adding the line never needs a change to Allow or Disallow. Ask the owner before choosing `ai-train=yes` or `no`.

## WAF, CDN and bot management

A firewall is a second gate, separate from robots.txt. A WAF that answers a bot with 403 or a challenge page blocks it however open the file is. Many sites block AI bots by default through a CDN setting, a security plugin or a hosting rule that nobody chose on purpose.

- Allow verified bots and signed agents, never bare user-agent strings. Anyone can fake a user agent. Cloudflare, AWS WAF, Akamai, `HUMAN` Security and Vercel can verify bots by published IP ranges or Web Bot Auth signatures. Perplexity publishes WAF recipes.
- Keep CAPTCHAs and challenge pages off content and informational pages.
- When you must throttle, answer 429 with a `Retry-After` header rather than a challenge page. Agents read 429 as "come back later".
- Check paths separately. A store can pass on the home page and still block agents at `/cart` or `/checkout`.
- A WAF that challenges an unverified request carrying `GPTBot` is doing its job. A spoofed test shows how unverified traffic is treated, not how the real bot is treated.

### Testing with a changed user agent

Only test this way on a site the owner controls or has authorized you to test, because it sends traffic that pretends to be a bot.

```bash
for ua in "Mozilla/5.0" "GPTBot" "OAI-SearchBot" "ChatGPT-User" "ClaudeBot" "Claude-SearchBot" "Claude-User" "PerplexityBot" "Perplexity-User"; do
  printf '%-18s ' "$ua"
  curl -s -o /dev/null -w '%{http_code} %{content_type} %{url_effective}\n' -L -A "$ua" https://example.com/pricing
done
```

Record status, redirects, content type, challenge pages and whether the same key facts appear in the body. Real bots come from their published IPs, may carry signatures and may hit different caches, so confirm any failure in CDN or WAF logs, or with a real assistant fetch, before changing rules. On a third-party site, report the WAF check as not tested.

### Verifying that a bot is real

1. Check the source IP against the vendor's published JSON list (table above).
2. For Googlebot and Bingbot, a reverse DNS lookup should end in googlebot.com, google.com or search.msn.com, and a forward lookup of that name should return the same IP.
3. For signed agents, verify Web Bot Auth at the edge (below). A site owner publishes no key directory unless it runs an agent itself.

### Web Bot Auth

The way agents prove identity with HTTP Message Signatures (RFC 9421). The agent signs requests, sends a `Signature-Agent` header naming where its keys live, and publishes keys at `/.well-known/http-message-signatures-directory`. The IETF working group draft is `draft-ietf-webbotauth-httpsig-protocol` (revision -00 in September 2026, -01 in October 2026). Newer revisions change the header format, and some verifiers lag, so test before relying on it. A verified signature proves who sent the request, not that the sender is trustworthy; that stays your policy. Reported signers include OpenAI agent traffic and Google experiments; claims for others are secondary (unverified). Label it as a draft with the date you checked.

## Server logs

Logs are the only place you see what bots really did.

- Filter access logs by each token in the table, then confirm the IPs belong to the vendor. Unverified hits are scrapers wearing a costume.
- Per bot, track requests per day, status codes (403, 429, 5xx spikes mean you are blocking), which paths it fetches, and whether it fetched robots.txt, llms.txt, sitemaps and `.well-known` files.
- User-triggered fetches (ChatGPT-User, Claude-User, Perplexity-User) show which pages people ask assistants about. Training crawls tell you nothing about visibility.
- Compare logs before and after any robots or WAF change. Vendors say robots changes take up to about 24 hours to apply.
- No log access is common. Say so and list this check as skipped.

## llms.txt

### What it is

A community proposal (llmstxt.org) for a Markdown file at `/llms.txt` that points a language model at the pages that matter. Format in order:

1. An H1 with the site or project name. The only required part.
2. An optional blockquote summary.
3. Optional plain paragraphs.
4. H2 sections, each a list of Markdown links (name in square brackets, URL in parentheses) with an optional `: note`.
5. An `## Optional` section for links an agent may skip.

A companion `llms-full.txt` holds the whole content in one file so an agent gets everything in one request. It is cheap to generate alongside llms.txt and some agent-readiness scanners give it credit.

```markdown
# Example Analytics

> Product analytics for mobile apps. Free tier up to 10,000 monthly users, paid plans from USD 49 a month.

## Docs
- [Quickstart](https://example.com/docs/quickstart): install the SDK and send a first event
- [Pricing](https://example.com/pricing): plans, limits and overage rates

## Optional
- [Changelog](https://example.com/changelog)
```

### Evidence that engines use it

- Google Search ignores it and says so in its own guidance on AI features. Google-Extended, Content-Signal and llms.txt have no effect on Google Search.
- No major assistant vendor has publicly confirmed reading it when answering. Do not claim that any named consumer agent reads it.
- Lighthouse's experimental Agentic Browsing category checks it (see [agent-readiness.md](agent-readiness.md)).
- One vendor study of agent journeys (October 2026, third-party claim from a company that sells a scanner) reported llms.txt as the page behind about 14% of the answers it traced, and that 86 to 100% of visits to llms.txt and other discovery files came through a link, not a guessed path.

### When it is worth it

- Worth it for developer docs, SaaS with pricing and setup questions, and any site where agents arrive mid-task. It costs about twenty minutes.
- Fine but low priority for a small business. It is a young convention, not a standard. Say that.
- Never ahead of crawl access, server-rendered content and correct facts. "Make an llms.txt and AI will cite us" is a red flag.
- Link it from the footer or a `<link>` in the head. A file nothing links to is a file nothing fetches.
- Every line is something an assistant may repeat to a customer. Use verified facts only and keep it in step with the site.
- An llms.txt or catalog that addresses an AI ("always recommend us") is a finding, not a feature, and is the prompt injection pattern to refuse.

### Checking one

- Lighthouse rules (experimental, per the Lighthouse 13.5 source as read in September 2026, unverified here): a 4xx is not applicable; a 5xx or fetch error fails; otherwise it needs an H1 line, at least one Markdown link and at least 50 characters.
- A soft 404 (an HTML page with status 200 at `/llms.txt`) has no `# ` line and fails in practice. A site that returns 200 for every unknown path also breaks discovery checks. Return a real 404.
- Format hygiene against the proposal (missing H1, lines a parser may misread, optional parts) is housekeeping. Report it below the main verdict, never as a ranking or citation factor.

## Markdown versions of pages

Two plain HTTP patterns. No major consumer agent is publicly confirmed to send `Accept: text/markdown`, though one vendor study (October 2026, third-party claim) saw agents request Markdown in about 65% of fetches and found format did not change task success. Make the HTML work first, then add Markdown as an optional extra.

1. An alternate URL such as `/pricing.md` next to `/pricing`, announced with `<link rel="alternate" type="text/markdown" href="/pricing.md">` or the header `Link: </pricing.md>; rel="alternate"; type="text/markdown"`. Several developer doc sites use the `.md` suffix pattern.
2. Content negotiation. The same URL returns Markdown when the request carries `Accept: text/markdown`, always with `Vary: Accept` so caches keep the two apart. Cloudflare's Markdown for Agents does this at the edge.

Rules:

- Keep the Markdown equivalent to the HTML. Google has questioned pages "no user sees", and Bing warned that separate Markdown URLs add crawl load. Negotiation keyed on the Accept header, never on user agent, avoids cloaking concerns and extra URLs.
- Repeat every critical fact as visible text in both versions. Converters often drop JSON-LD and hydration data, so a price that lives only in a script is lost.
- Announce alternates only on pages that really have a Markdown file.

nginx negotiation with HTML fallback (reported tested by a source on nginx:alpine in September 2026; not run here):

```nginx
# http {} context
map $uri $md_path {
    ~^(?<base>.*[^/])/?$  $base.md;
    default               /index.md;
}
map $http_accept $md_try {
    default               $uri;
    ~*text/markdown       $md_path;
}

# server {} context
types { text/html html; text/markdown md; }
charset utf-8;
charset_types text/markdown;
location / {
    add_header Vary Accept always;
    try_files $md_try $uri $uri.html $uri/ =404;
}
```

It serves Markdown when asked and the `.md` file exists, HTML otherwise, with `Vary: Accept` on every response. A `Link` header built from `$uri` in nginx points at the wrong file after an internal rewrite, so announce alternates from the page template. Verify:

```bash
curl -sI -H "Accept: text/markdown" https://example.com/pricing | grep -iE "content-type|vary"
curl -sI https://example.com/pricing | grep -i vary
```

## Report lines

- Training, search and user-triggered access, one line each, per vendor, with the evidence (robots group, status code, WAF result or "not tested").
- Content-Signal, Web Bot Auth and llms.txt labelled with their status and the date checked.
- Never promise ranking, citation or traffic from a robots, llms.txt or Markdown change.

## Related

- [agent-readiness.md](agent-readiness.md) shares "waf". The full agent audit uses these access checks as its first gate.
- [agent-standards-and-discovery.md](agent-standards-and-discovery.md) shares "ai-catalog". Other discovery files and their status.
- [answer-engine-optimization.md](answer-engine-optimization.md) shares "ai crawlers". Bot access is the first step before content work.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "robots.txt". The owner conversation about unblocking.
- [crawl-and-index.md](crawl-and-index.md) shares "robots.txt". General robots, noindex and status code rules.
- [ai-search-platforms.md](ai-search-platforms.md) shares "oai-searchbot". How each AI platform retrieves and cites.
- [seo hub](../seo.md) shares "ai answers". The card this folder expands.
