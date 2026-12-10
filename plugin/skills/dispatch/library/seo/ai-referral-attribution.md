# AI referral and influence attribution

How to measure what AI answers do for a business beyond the referral click: grouping AI referrers in analytics, delayed effects in branded search and direct visits, asking buyers, joining to outcomes, choosing an evaluation design, and reporting what the evidence supports.

Keywords: ai referral traffic, ai attribution, chatgpt traffic, ai assistants channel, branded search lift, direct traffic, self-reported attribution, how did you hear about us, holdout test, interrupted time series, incrementality, ai influence, AI 유입, AI 트래픽, 귀속 분석, 기여 분석, 브랜드 검색 증가, 직접 유입, 자기 보고 귀속, 홀드아웃

## Why referrals undercount

AI answers influence buyers who never click. They read a recommendation, then search the brand or type the URL days later. "AI sends us almost no traffic" is usually a measurement gap.

- A vendor study joining millions of AI conversations to later browsing (United States, site visits only) found only about 42 percent of downstream visits happened within 24 hours, and over 97 percent carried no AI referral marker (vendor research, unverified).
- A clickstream study found about 9 percent of visits after a ChatGPT recommendation arrived as visible AI referrals (vendor research, unverified; see [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md#what-a-recommendation-is-worth)).
- Google AI Overviews and AI Mode clicks are reported inside ordinary Google organic traffic in Search Console and analytics; they cannot be separated reliably.

Do not present either study's lift as a forecast for one brand.

## Four layers

Report each separately. Rising visibility does not prove rising revenue.

| Layer | Captures | Source |
|---|---|---|
| Exposure | Mentions, recommendations, prominence, framing, citations | Prompt tracking (see [ai-visibility-measurement.md](ai-visibility-measurement.md)) |
| Immediate behaviour | AI referral sessions, landing pages, engaged sessions | Analytics with AI referrers grouped |
| Delayed behaviour | Branded search, direct and return visits, cross-session conversions | Search Console branded queries, analytics, CRM |
| Business outcome | Sign-ups, leads, qualified pipeline, purchases, revenue, retention | CRM and billing |

## Setup

1. Name the decision. "Should we keep funding answer-engine content?" needs a different design from "did fixing the pricing page change anything?"
2. Define exposure by engine, prompt group, market, language and date, so you know what changed when.
3. Capture referrals. Group known AI referrers into one channel: `chatgpt.com` (and `chat.openai.com`), `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`, `deepseek.com`, `meta.ai`, `you.com` and others as they appear; ChatGPT also appends `utm_source=chatgpt.com` to many links. Keep landing page, referrer and query parameters. One source reports GA4 added a built-in AI assistants channel in 2026 (unverified); check before building your own. Set-up in [search-console-and-analytics.md](search-console-and-analytics.md).
4. Add delayed windows: branded search and direct visits to exposed pages at 1 hour, 24 hours and 7 days after a known exposure change.
5. Ask people. A "How did you hear about us?" field with an AI option and a follow-up "What did you ask?" collects real prompts to track; tag sales-call notes when buyers mention an assistant.
6. Join to outcomes in the CRM without counting one conversion twice across layers.

A regular expression for a custom channel or segment (adjust as new assistants appear):

```text
(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com|meta\.ai|you\.com|mistral\.ai)
```

## Evaluation designs

Pick the strongest you can afford and name it in the report.

| Design | When | Confidence |
|---|---|---|
| Holdout | Comparable pages, products or markets can be left untouched | Highest |
| Matched comparison | Similar pages or markets exist but you cannot randomise | Medium |
| Interrupted time series | One clear intervention date and a long, stable baseline | Medium |
| Before and after on a stable group | Nothing better is possible | Low; confounders swamp it |
| Exposure panel or incrementality study | Budget for a vendor panel | Depends on the panel's method |

List confounders before reading results: campaigns, launches, press, seasonality, pricing changes, and model or retrieval updates. Experiment design in general lives in the `experiment-loop` card.

## Reporting language

Say which of three things you have:

- an observation ("branded search rose 18 percent after the change");
- an association ("pages with more AI mentions saw more direct visits");
- a causal result ("the holdout pages did not move; the treated pages did").

Most answer-engine reporting supports only the first two; say so. Aggregate small groups and follow consent and retention rules for panel and self-reported data.

## Related

- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "ai visibility". Exposure tracking.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "ai referrals". Analytics and Search Console set-up.
- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "recommendation". What recommendations are worth.
- [tracking debugging](../data-analysis/tracking-debugging.md) shares "analytics". Fixing broken tracking.
