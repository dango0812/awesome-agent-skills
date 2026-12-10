# AI answer accuracy

How to audit what AI assistants say about a brand once it appears: capture answers, log every decision-relevant claim with a verdict and severity, trace each wrong claim to its source, fix the sources, and retest.

Keywords: ai answer accuracy, brand facts, ai hallucination, wrong ai answer, claim ledger, stale information, factual correction, ai misinformation, pricing errors, answer audit, source tracing, retest, AI 답변 정확도, 브랜드 정보 오류, 잘못된 AI 답변, 사실 정정, 할루시네이션, 오래된 정보, 출처 추적

## When to run it

- An assistant states a wrong price, plan limit, feature or compatibility claim.
- Sales hears prospects repeat something false that "the AI said".
- After a repositioning, pricing change, rebrand or product retirement.
- Quarterly for regulated, safety-related or price-sensitive products.

Visibility counts whether you appear; accuracy checks what is said once you do. A brand can appear in every answer and still be described with last year's pricing or a limitation it fixed months ago. A large share of answer text is unrequested commentary (comparisons, rankings, caveats, recommendations; one vendor measured nearly half of response content, unverified), and that layer is where wrong claims tend to live.

## Defaults when nobody can be asked

- Engines: those the buyers use; if unknown, ChatGPT with search, Gemini, Google AI Overviews and AI Mode, Perplexity, Copilot, Claude.
- Prompts: the commercial prompt families from the tracking set (see [ai-visibility-measurement.md](ai-visibility-measurement.md)), each run several times.
- Evidence: first-party facts from current product material; claims about the world from independent sources. Marketing wording is not evidence.

## The claim ledger

Capture answers first, recording engine, model or surface, locale, prompt and date for each, since a claim you cannot reproduce is hard to fix. Then log one row per claim that could change a buying decision, including unrequested ones: a pricing question answered with "but it lacks single sign-on" is two claims.

| Field | Content |
|---|---|
| Engine and date | Engine, mode (search on or off), capture date |
| Prompt | Exact wording and its prompt family |
| Claim | The sentence as written |
| Claim type | Price, availability, compatibility, feature, limitation, comparison, ranking, recommendation, caveat, sentiment |
| Verdict | One of the seven below |
| Evidence | The current source that confirms or contradicts it |
| Likely source | Your page, docs, a feed, a profile, a third-party article, a forum thread, or unknown |
| Severity | Critical, high, medium, low |
| Owner | Who fixes the source |

Seven verdicts:

1. Accurate and current.
2. Accurate but incomplete: true, but missing the fact that matters (the free plan exists, its limits are omitted).
3. Ambiguous: readable as true or false.
4. Stale: was true, is not now.
5. False.
6. Subjective framing: opinion stated as fact ("best for small teams", "hard to set up").
7. Unverifiable: no current source either way.

Severity:

| Level | Examples |
|---|---|
| Critical | Safety, legal, eligibility, price, availability or compatibility errors that could cause a bad purchase or harm |
| High | False comparisons, invented limitations, stale product facts in high-value prompts |
| Medium | Incomplete or slanted framing that could change a decision |
| Low | Tone and wording that do not change the decision |

Weight by exposure too: a medium error in every run of the top commercial prompt outranks a high error in one obscure prompt.

## Fix the source first

The answer is downstream of what the model retrieved or learned. Rewriting the homepage rarely fixes a claim that comes from a stale third-party review.

1. Trace it. Search the claim's wording, read the sources the engine cited for that answer, and find the page holding the wrong fact.
2. Fix your own sources. State the correct fact plainly, with a date, on the page that should own it (pricing, docs, changelog, comparison page, help centre). Remove or redirect outdated pages. Update feeds and structured data carrying the same fact. Keep the fact identical across pages (see [content-quality-and-eeat.md](content-quality-and-eeat.md#facts-that-must-agree-across-pages)).
3. Fix your profiles. Review sites, app marketplaces, Crunchbase, LinkedIn and partner directories often hold the stale version.
4. Ask third parties for factual corrections only: send the correct fact and a source, never a request to remove fair criticism.
5. Retest the same prompts after a set window (four to eight weeks is a reasonable start) with a few controlled variants. Report movement over time; one clean run proves nothing.

Never promise that a source fix will change the answer; models retrain and re-retrieve on their own schedules. For Google surfaces, the feedback links on AI Overviews exist but are not a fix route to rely on.

Off limits: fabricated corrections, editing Wikipedia about yourself, astroturfed forum posts, pressuring publishers to pull fair criticism, and hidden text or instructions aimed at AI on your pages. They break platform rules and models increasingly discount them.

## Report

1. Accuracy rate across the prompt set, the riskiest story being told, and the main source problem.
2. The claim ledger.
3. Owned-source fixes, each with the exact fact and the page that should state it.
4. Third-party correction requests, factual and sourced.
5. The retest plan and date.
6. Unknowns.

Accuracy fixes wrong facts; positioning fixes the wrong story. Pair this audit with [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md).

## Related

- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "brand facts". Fixing how the brand is framed.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "prompt tracking". Capturing answers at scale.
- [content-quality-and-eeat.md](content-quality-and-eeat.md) shares "fact consistency". Facts that must agree on site.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "wrong ai answer". Small business fact fixes.
