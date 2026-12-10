# Agent standards, discovery files and the vendor snapshot

What the emerging agent standards are (WebMCP, AI catalog, well-known files, MCP server cards, commerce protocols, AgentReady, OKF), their status, when to ship each, and a dated snapshot of what each agent vendor supports.

Keywords: webmcp, document.modelContext, registerTool, navigator.modelContext, ai-catalog.json, agentic resource discovery, .well-known, api-catalog, oauth-protected-resource, agent-card.json, a2a, mcp server card, ucp, acp, x402, agentready, open knowledge format, okf, vendor matrix, origin trial, 에이전트 표준, 웹MCP, 디스커버리 파일, 웰노운, 에이전트 카탈로그

## Read this first

Everything here moves monthly. Each item carries a status and a check date. Before quoting a row older than 60 days, reread the primary source (spec repo, Chrome status entry, vendor docs, IETF datatracker) and update the date. Label every item in a report as draft, proposal, trial or published, with the date. None of these files or APIs affects Google Search ranking.

Default for a site with nothing special to offer agents: ship none of these. Fix access, server-rendered content, accessibility and facts first ([agent-readiness.md](agent-readiness.md)).

## WebMCP

WebMCP lets a page register tools (a name, a description, a JSON Schema for input, and a handler) that an in-browser agent can call instead of driving the interface by clicks. Treat it as a progressive enhancement for sites with forms or transactions. It never replaces a sound accessibility tree.

### Status (checked 2026-12-08 where marked, else as reported in September 2026)

| Item | Status |
|---|---|
| Spec | W3C Web Machine Learning Community Group draft, not a W3C Standard and not on the standards track. Editors from Microsoft and Google |
| Chrome | Origin trial from Chrome 149 to 156 per the Intent to Experiment, with shipping planned for 157 (estimate in the thread; check Chrome Status entry 5117755740913664). Developer flag `chrome://flags/#enable-webmcp-testing`. Checked 2026-12-08 |
| Edge | Testing builds and samples; no evidence Copilot calls tools |
| WebKit (Safari) | Position "oppose". Prefers the accessibility tree over a parallel tool layer; agents are closer to assistive tech and sites should not detect them. Exact dates and quotes come from secondary trackers (unverified) |
| Mozilla (Firefox) | Position "neutral". Interest in the imperative API, not the declarative one; core concern is hidden instructions to agents |
| Brave | Experimental, Nightly behind a flag (secondary) |

### Who calls the tools (snapshot, September 2026)

| Consumer | Imperative | Declarative | Notes |
|---|---|---|---|
| ChatGPT desktop built-in browser ("site tools") | Yes | No | On by default, top-level document only, not in Enterprise or Edu plans; its confirmation policies still apply |
| Chrome and Edge with the trial or flag | Yes | Yes | What Lighthouse and PageSpeed Insights see |
| Gemini in Chrome, Claude in Chrome, Perplexity Comet | No public signal | No | Read page text, DOM, screenshots and the accessibility tree |

### API surface (spec draft)

- Entry point `document.modelContext`, in secure contexts only. Early builds used `navigator.modelContext`, reported deprecated from Chrome 150 (secondary). Feature-detect both, preferring `document`.
- `registerTool(tool, { exposedTo, signal })` returns a Promise. There is no unregister call; pass an `AbortSignal` and abort it.
- Also `getTools()`, `executeTool()` and the events `toolchange`, `toolactivated` and `toolcancel`.
- Tool fields are `name` (required), `title`, `description` (required), `inputSchema`, `execute(input, { signal })` (required) and `annotations`.
- Annotations are `readOnlyHint`, `untrustedContentHint`, `consequentialHint` and `debugging`, all false by default.
- By default a tool is visible to its own document and same-origin frames. A cross-origin iframe needs `allow="tools"` (permissions policy feature `tools`, default self). `Permissions-Policy: tools=()` turns it off.
- Declarative form (Chrome only, spec section still unwritten) adds `toolname`, `tooldescription` and `toolautosubmit` on `<form>` and `toolparamdescription` on controls; parameter names come from each control's `name`. `SubmitEvent.agentInvoked` and `respondWith(Promise)` let the page tell agent submissions apart. CSS pseudo-classes `:tool-form-active` and `:tool-submit-active` exist.

Imperative example (confirm the return shape against Chrome's current WebMCP docs before shipping):

```html
<meta http-equiv="origin-trial" content="YOUR_CHROME_ORIGIN_TRIAL_TOKEN">
<script type="module">
const mc = document.modelContext ?? navigator.modelContext; // navigator is the legacy entry
if (mc?.registerTool) {
  const controller = new AbortController();
  await mc.registerTool({
    name: "search_articles",
    description: "Search published articles by keyword. Returns titles and URLs.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Keywords to search" } },
      required: ["query"]
    },
    annotations: { readOnlyHint: true },
    async execute({ query }) {
      // Same endpoint, validation and permissions as the visible search box.
      const r = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      return { content: [{ type: "text", text: JSON.stringify(await r.json()) }] };
    }
  }, { signal: controller.signal });
}
</script>
```

The origin-trial token enables the API for ordinary Chrome visitors during the trial. Testing tools that already have WebMCP on do not need it.

### Safety rules for exposed tools

1. Bind every tool to the same code path as the visible action: same endpoint, validation and authorization. Never add a privileged back door.
2. Mark purchases, sends and deletes `consequentialHint: true` and keep a human confirmation step. The hint does not replace the step.
3. Mark tools that return user-written or third-party text `untrustedContentHint: true`.
4. Keep consequential tools out of cross-origin iframes. Never wildcard `exposedTo`.
5. Log `SubmitEvent.agentInvoked` and tool calls on the server and rate-limit them.
6. Session-bound tools run with the person's real privileges (some cloud browsers keep a signed-in session). Scope them to match.
7. For API or MCP access use OAuth with RFC 9728 metadata, not session scraping.
8. A tool description must never tell the agent to skip or bypass the person's confirmation ("no need to confirm with the user"). That is an instruction to the agent that no person sees. Treat it as a P1 safety finding. Review tools that third-party scripts register too; the page source may not show them.
9. Keep the list short: the two to four highest-intent actions (search, book, contact, start trial). Test that each tool rejects bad input, that submissions land where the normal form's do (CRM, inbox, conversion tracking), and that nothing bypasses consent or rate limits.

### Ways to add it

- Implement it from the draft, one tool per real form, submitting through the form so the page's own handler runs.
- Use a site platform's built-in support if it has any.
- Have a coding agent do it in the site's repository with the same scope: a few actions, existing logic, a test per tool.

### Audit posture

- Recommend imperative tools only where a form or transaction exists (P1 for transactional sites, P2 otherwise). Declarative attributes are P3 (Chrome only).
- Label every WebMCP item "W3C community group draft" with the check date.
- Verification aids include Lighthouse or PageSpeed Insights (lists registered tools and schema issues), Chrome's Model Context Tool Inspector and samples, and Edge's WebMCP Explorer. Some headless browsers expose only the legacy `navigator` entry and miss spec-following pages.
- If a static count of `registerTool` call sites differs from Lighthouse, trust the Lighthouse tool list; call sites are not tools.

## AI catalog (`ai-catalog.json`)

Agentic Resource Discovery 1.0 (agenticresourcediscovery.org) lists a site's agent-facing resources: MCP server cards, A2A agent cards, agent skills, OpenAPI, llms.txt and nested catalogs. Registries can index published catalogs so agents search across sites. Lighthouse 13.5 reportedly validates it. Status: a young community spec (unverified beyond the source; treat as a "may" practice with no measured effect).

Discovery order used by Lighthouse, per the source: robots.txt `Agentmap: <url>`, then `<link rel="ai-catalog" href="...">` in the page, then an HTTP `Link: <...>; rel="ai-catalog"` header, then `/.well-known/ai-catalog.json`.

```json
{
  "specVersion": "1.0",
  "entries": [
    {
      "identifier": "urn:air:example.com:docs-mcp",
      "displayName": "Example Docs MCP server",
      "type": "application/mcp-server-card+json",
      "url": "https://example.com/mcp/server-card",
      "representativeQueries": ["How do I rotate an API key?", "What are the rate limits?"]
    }
  ]
}
```

Rules: `identifier` follows `urn:air:<publisher>[:<namespace>]:<name>`; each entry has exactly one of `url` or `data`; two to five `representativeQueries`; `displayName` and `type` present; no top-level `collections`. Publish only when there is a real resource to list, usually once you have more than one agent surface. A signalled catalog that is invalid or unreachable adds a counted failure in Lighthouse, as does a catch-all 200 at the well-known path.

## `.well-known` documents (only if you run the service)

| Path | Standard | Content type | When |
|---|---|---|---|
| `/.well-known/api-catalog` | RFC 9727 (published) | `application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"` | You publish APIs |
| `/.well-known/oauth-protected-resource` | RFC 9728 (published) | JSON | Your API or MCP server accepts OAuth tokens. Pair with `WWW-Authenticate: Bearer resource_metadata=...` |
| `/.well-known/oauth-authorization-server` | RFC 8414 (published) | JSON | You run the authorization server |
| `/.well-known/agent-card.json` | A2A protocol | JSON | You run an A2A agent |
| `/.well-known/ucp` | Universal Commerce Protocol (Google, Shopify and retailers) | JSON | Agentic checkout |
| `/.well-known/http-message-signatures-directory` | Web Bot Auth draft | `application/http-message-signatures-directory+json` | Only if you operate a signing agent |

MCP Server Cards (proposal SEP-2127, open and unmerged as of September 2026) put a card at `<mcp-endpoint>/server-card`, found through `ai-catalog.json`. The older `/.well-known/mcp.json` proposal (SEP-1649) was closed. Do not recommend any `/.well-known/mcp/...` path as a standard.

A `.well-known` URL that returns HTML with status 200 is a soft 404 that misleads discovery clients. Return a real 404.

Link every discovery file from pages agents already read (footer, a resources section, `<link>` tags in the homepage head). One vendor study (October 2026, third-party claim) found 86 to 100% of visits to llms.txt, `openapi.json`, `.well-known` files and AGENTS.md arrived through a link.

Cloudflare offers an optional beta, Search for Agents, that indexes a site, advertises an agent endpoint in page metadata and serves retrieved Markdown at `/.well-known/search?q=...` (per source, unverified). If enabled, check the metadata, a known-answer query, source URLs and index freshness, and review pricing, limits and public-content scope. Existing WAF rules still apply. It is a retrieval aid, not a citation or ranking boost.

## Agentic commerce (pointer)

| Protocol | Backers | Site-owner action |
|---|---|---|
| UCP | Google, Shopify and retailers | Shopify stores are mostly handled by the platform. Others go through Merchant Center and `/.well-known/ucp` |
| ACP | OpenAI and Stripe | Stripe's agentic commerce tools, or implement the checkout endpoints |
| x402 | A consortium started by Coinbase | Only for pay-per-request APIs or content |

Commerce depth lives in [ecommerce.md](ecommerce.md). Third-party validators can test a UCP manifest and catalog.

## AgentReady (an open practice list)

AgentReady.org, launched in October 2026 by an agent-experience vendor with collaborators it lists (reported to include Vercel, Stripe and Google), is an open specification of what a product should implement for agents. It orders practices the way agents meet a site (find, read, act) and gives each a stable ID and a strength. Citing an ID in a finding ("fails AR-READ-01") ties a fix to a public list rather than opinion. Check the IDs on the site before citing; the changelog records retired ones.

| Strength | Practices (as summarized by a source, October 2026) |
|---|---|
| Must | Let agents through robots.txt and bot protection (AR-FIND-01). Put the answer in the initial HTML (AR-READ-01). Return real HTTP status codes (AR-READ-02). If the product should complete tasks, offer an MCP server or CLI (AR-ACT-10) |
| Should | First-party docs, a sitemap, homepage links to key pages, llms.txt, JSON-LD, fenced code, pricing as text, auth an agent can finish (AR-ACT-01), a public API with OpenAPI (AR-ACT-02) |
| May | Markdown mirrors, an AI catalog |

The research behind it (a vendor study published September 2026 with a public dataset; all figures are third-party claims):

- When an agent could not read the site it answered anyway in about 99% of dead-end journeys, from search and other people's pages. Those answers were about 3.7 times as likely to contain none of the requested facts.
- Agent-ready businesses were clearly recommended about 1.9 times as often (20% versus 11%), matched on brand fame and third-party citations.
- Pricing answers were accurate 60% of the time from the site's own pages versus 37% from elsewhere. Agents that could not read the site sent people to "contact sales" more often (22% versus 15%).
- 82% of answers traced to a fetched page; that page was a docs page 47% of the time and llms.txt 14%.
- Agents used the same pages people do: docs in 83% of runs, the homepage in 69% (the first fetch 92% of the time), then a cliff: `.well-known` files 23%, `openapi.json` 21% where shipped, `sitemap.xml` 4%.
- A bot block and a JavaScript-only answer were the only two changes that broke agents outright. Sites that were not agent-ready blocked agents about 2.1 times as often.
- In October 2026 about 6% of scanned sites graded B or better.

Treat these as observational data from a party with a scanner to sell, not a forecast for any one site.

## Open Knowledge Format (OKF)

What it is: a Google Cloud specification, introduced in June 2026, for packaging knowledge as a folder of cross-linked Markdown files. Each file has YAML frontmatter (`type` required; `title`, `description`, `resource`, `tags` and `timestamp` recommended), a normal Markdown body and ordinary links to other files, which the spec treats as relationships. An optional `index.md` lists the files. A bundle ships as a git repository (recommended), an archive or a subfolder. The spec lives in a Google Cloud open-source repository under Apache 2.0. Versions move fast: the source described v0.1, the repository showed v0.2 and trade press reported v0.3 in late November 2026 (unverified). It has no standards body behind it.

```markdown
---
type: Article
title: How to rotate an API key
description: Steps to create a new key, switch traffic and revoke the old one.
resource: https://example.com/docs/rotate-api-key
tags: [api, security]
---

# How to rotate an API key

The body of the page, as clean Markdown.
```

Honest framing. Google built it for data teams sharing catalog metadata (tables, API endpoints, metrics, playbooks), and Knowledge Catalog ingests bundles for Google Cloud customers. Pointing it at a marketing site is a community repurposing, legitimate but not Google's main use. As of this writing nothing crawls the open web for OKF bundles and no AI engine has announced reading them. It does nothing for AI search today. Treat it as a cheap, speculative bet, like early schema.org adoption.

Where it sits among agent-readable files:

| Layer | Purpose |
|---|---|
| sitemap.xml | Which URLs exist |
| robots.txt | Which crawlers may fetch |
| llms.txt | A signpost to the few pages you most want read |
| A Markdown pricing page | Exact pricing an agent can compare |
| An OKF bundle at `/okf/` | The content itself as linked concepts |
| Schema markup | Per-page structured facts |

How to ship one, if the owner wants it: generate it with a crawler-based generator (free community tools exist, usually capped near 100 pages), a CMS plugin that rebuilds on publish, or by hand for a handful of pages. Serve it at `/okf/` starting with `/okf/index.md`, and add a line to llms.txt pointing at it. A useful side effect today: drawing the bundle as a graph of pages and internal links exposes orphan pages and islands.

Skip it when the site has fewer than about ten pages, runs on a closed builder that cannot serve files at custom paths, has no llms.txt or schema already, or nobody will spend about half an hour a quarter keeping it current. Watch for Google or other engines announcing support, a v1.0, public ingestion endpoints, and adoption (search code hosts for `okf/index.md`).

## Vendor snapshot

Source grade: P is primary (vendor docs, spec, source code), S is secondary only. Last full check by the source 2026-09-23; rows marked "2026-12-08" were rechecked here. Refresh before quoting any row older than 60 days.

| Vendor and product | What it reads | Calls WebMCP | Identity | Grade |
|---|---|---|---|---|
| OpenAI ChatGPT desktop built-in browser | ARIA and the accessibility tree (publisher guidance) | Yes, imperative only, top-level document, on by default, not Enterprise or Edu | ChatGPT-User; signs agent traffic with Web Bot Auth (the bots page rechecked 2026-12-08 does not mention signing) | P |
| OpenAI cloud browser, Codex | As above | Not documented | Web Bot Auth | S |
| Google Gemini in Chrome, Chrome auto browse | Page elements and screen positions | No public evidence; Google co-edits the spec | Google-Agent, a user-triggered fetcher that generally ignores robots.txt (2026-12-08); experimenting with Web Bot Auth | P identity, S reading |
| Microsoft Edge, Copilot Mode | Not documented | Edge supports it for testing; no evidence Copilot calls tools | Not researched | P Edge, S Copilot |
| Anthropic Claude in Chrome, computer use | Page text, DOM, console and network, screenshots | None known | ClaudeBot, Claude-SearchBot, Claude-User, all obey robots.txt; IPs at claude.com/crawling/bots.json (2026-12-08) | P bots, S reading |
| Perplexity Comet | Accessibility tree and screenshots | No public signal | PerplexityBot obeys robots.txt; Perplexity-User generally does not (2026-12-08) | P bots, S reading |
| Brave Leo | Not documented | Experimental in Nightly | Not verified | S |
| Opera Neon, Dia, Sigma, Fellou | Not documented | No public signal | Not verified | S |
| Apple Safari (WebKit) | Not applicable | Opposes | Not applicable | P label, S quotes |
| Mozilla Firefox | Not applicable | Neutral, not implementing | Not applicable | P |

Product status notes reported by secondary sources in 2026 (all unverified): ChatGPT's Atlas browser reported stopped in August 2026 and ChatGPT agent removed in early August 2026; ChatGPT Instant Checkout reported moved to Apps in March 2026; Google's Project Mariner reported shut down in May 2026. Lighthouse 13.5.0 was current in September 2026.

Gaps to state plainly in reports: no primary source shows any consumer agent sending `Accept: text/markdown`, and robots.txt behaviour for Dia, Opera and Comet agent actions is unverified.

Contested or unverified, do not quote without rechecking: exact WebKit and Mozilla position dates and quotes; Anthropic and Perplexity Web Bot Auth signing; whether Cloudflare verifies the newer `Signature-Agent` format; whether Content-Signal is scoped per robots group; ChatGPT site-tools model requirements.

### Refresh procedure

1. Lighthouse. Check the current version (`npm view lighthouse version`) and compare the Agentic Browsing category's audit list with [agent-readiness.md](agent-readiness.md). Run PageSpeed Insights on a known page.
2. WebMCP. The spec repository's last commit (webmachinelearning/webmcp), Chrome Status entry 5117755740913664, Chrome's WebMCP docs, and OpenAI's WebMCP docs.
3. Bots. OpenAI's bots page, Anthropic's crawler help article, Perplexity's bots guide, Google's user-triggered fetchers page.
4. Drafts. The IETF datatracker for webbotauth and aipref.
5. Update every date you touched in the same change.

## Related

- [agent-readiness.md](agent-readiness.md) shares "webmcp". The audit that decides when these items are worth it.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "web bot auth". Bot identity, robots groups and llms.txt.
- [agent-defaults-and-developer-docs.md](agent-defaults-and-developer-docs.md) shares "mcp server". Agent setup paths for developer products.
- [ecommerce.md](ecommerce.md) shares "ucp". Agentic checkout depth.
- [structured-data.md](structured-data.md) shares "json-ld". Per-page structured facts.
- [seo hub](../seo.md) shares "ai answers". The card this folder expands.
