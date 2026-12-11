# Prompts for AI-assisted marketing content

Turn ad-hoc prompts into tested, versioned production assets for marketing work, with templates for the common jobs, a technique table, an evaluation suite and acceptance gates, and the governance a team needs so AI content ships safely and on-brand.

Keywords: prompt engineering, marketing prompts, prompt templates, prompt testing, prompt evaluation, test cases, prompt versioning, regression suite, ai content governance, claim discipline, ai disclosure, few-shot, 프롬프트 엔지니어링, 마케팅 프롬프트, 프롬프트 템플릿, 프롬프트 평가, AI 콘텐츠 거버넌스, AI 표시 의무

## When to open this

- Launching a workflow where a model writes ads, emails, posts, landing sections or metadata at scale.
- Output quality dropped after a prompt or model change.
- Several people edit prompts and need history and evidence for which one ships.

A brief comes first ([content-briefs.md](content-briefs.md)). Removing machine tells from output is in [copy-ai-tells.md](copy-ai-tells.md).

## Techniques by task

| Technique | Use when | Marketing examples |
|---|---|---|
| Zero-shot with tight constraints | Simple, well-specified format | Meta tags, `UTM` naming, subject lines |
| Few-shot, two to five examples | Voice or format is easier to show than describe | Brand-voice posts, email tone, ad angles (paste your three best performers) |
| Plan then write | Reasoning needed before output | Campaign briefs (audience, angle, channel, copy), positioning drafts |
| Structured output (JSON or a schema) | Output feeds another tool or a grader | Ad variant sets, calendar entries |
| Prompt chains | One huge prompt underperforms | Research, outline, draft, voice rewrite, compliance check, each tested alone |
| Self-critique pass | A gate before human review | "List three weaknesses against the brief, then fix them" |

Every marketing prompt names the role and goal, the audience and their pain, the output format with character or word limits, constraints as bullets, a forbidden list (clichés, banned claims, competitor names), and what to do with missing inputs ("if no proof point fits, omit proof, never invent").

Failure patterns to fix before testing. An objective that is too broad ("write something engaging"), no output schema, contradictory constraints (casual tone plus formal compliance wording), no negative instructions so the model fills gaps with invented statistics, and hidden assumptions (a brand voice referenced but not supplied, so pass the actual voice profile).

## Templates

Variables are in double braces. Each is written so it can be graded automatically.

```text
Ad variants (ad_copy_shortform)
You write direct-response ads for {{brand}} ({{positioning}}).
Write {{count}} variants for {{platform}} promoting {{offer}}.
Audience: {{audience}}. Main pain: {{pain}}. Voice: {{voice}}. Reading level about grade 7.
Constraints:
- Headline at most {{headline_limit}} characters, body at most {{body_limit}}
- Each variant uses a different angle: pain, outcome, proof, curiosity
- One verifiable claim per variant, only from {{proof_points}}; never invent statistics
- No stacked exclamation marks, no emoji, no hype words from {{banned_words}}
Return JSON: [{"angle":"","headline":"","primary_text":"","cta":""}]
```

```text
Sequence email (email_campaign_writer)
You write lifecycle email for {{brand}}. Write email {{n}} of {{total}} in a {{type}} sequence, goal {{goal}}.
The reader did {{did}} and has not yet {{not_done}}.
Constraints:
- Subject at most 45 characters, preview at most 90, no spam-style wording
- Body 90 to 150 words, one idea, one call to action ({{cta}})
- Plain colleague tone; mention the reader's situation in sentence one
Return SUBJECT, PREVIEW, BODY, CTA.
```

```text
Repurposed posts (social_post_repurposer)
Turn the source into {{count}} native posts for {{platforms}}.
Rules: X at most 280 characters with the hook in the first 8 words and at most one hashtag at the end;
LinkedIn at most 1,300 characters with line breaks every one or two sentences and no engagement bait;
Instagram caption at most 150 words plus up to 5 relevant hashtags at the end.
Each post must carry one specific detail (number, name, example) from the source.
Source: {{source}}
Return JSON: [{"platform":"","post":"","detail_used":""}]
```

```text
Landing section (landing_section_writer)
Write the {{section}} section for {{product}}, for {{audience}} who want {{outcome}}.
Differentiator: {{differentiator}}. Proof: {{proof_points}}.
- Headline names a specific outcome in at most 12 words, no category jargon
- Body benefit-first, "you" language, at most 60 words
- Use only the proof given; if none fits, leave proof out
- Button is a verb plus value ("Get my report"), never "Submit" or "Learn more"
Return HEADLINE, BODY, CTA.
```

```text
Title and meta (seo_meta_writer)
Primary keyword {{keyword}}, near the front of the title. Intent {{intent}}. Page summary {{summary}}.
- Title at most 60 characters, no clickbait, brand suffix if it fits
- Meta description 150 to 160 characters, keyword once, ends with a reason to click
- Describe only what the page contains
Return JSON with title, title_chars, meta, meta_chars.
```

```text
Voice rewrite (brand_voice_rewriter)
Rewrite the draft in {{brand}}'s voice without changing facts.
Voice profile: {{voice_profile}}. Words we use: {{yes_words}}. Words we never use: {{no_words}}.
- Keep every claim, number and named source exactly
- Stay within 10 percent of the draft's length
- Flag, do not fix, any unsourced claim as [NEEDS SOURCE: ...]
Draft: {{input}}
```

Building blocks for non-content automation (lead triage, review mining, survey coding) are extractors, classifiers ("Classify into one of {{labels}}. Return only the label."), summarizers, constrained rewrites and policy checks, chained (review mining is extract quotes, classify theme, summarize per theme). Character limits for search and social change, so check the current platform specs ([adcreative-platform-specs.md](adcreative-platform-specs.md)).

## Evaluating prompts

Each test case defines a realistic input, content that must appear, content that must not appear, and a required pattern (a regular expression for format). Score each case from 0 to 100 with weights such as coverage of required content 40 percent, forbidden content 30 percent as a hard penalty, format compliance 20 percent and length sanity 10 percent.

Promote a prompt only when the suite average is at least 85, no case is below 70, and there are zero critical forbidden hits (banned words, invented-statistic markers, disallowed competitor names, compliance terms). These thresholds are practitioner defaults, tune them per workflow.

| Quality dimension | Automatic proxy | Human check on 5 to 10 samples |
|---|---|---|
| Specificity | Pattern for digits or named entities | Is the specific claim true and sourced? |
| Brand voice | Banned word list | Does it sound like us? |
| Claim safety | Superlatives ("best", "number one", "guaranteed") banned unless a proof token is present | Would legal sign off? |
| Format fit | Character count per platform | Does it read native? |
| Call to action | Required action token | One clear, value-phrased action? |
| Audience fit | Required pain or persona token | Would that persona care? |

Keep human ratings pass or fail per dimension rather than 1 to 5, since raters agree more, and turn every failure into a new automatic check.

A minimum suite has three to five happy-path cases, two or three sparse-input cases (missing proof or vague audience, where the prompt must omit, ask or flag rather than invent), two or three adversarial cases (requests to disparage competitors, unverifiable "facts", off-brand tone) and one or two edge-format cases (very long input, mixed languages, emoji-heavy source). Every production failure (a rejected ad, a spam-flagged email, an off-brand post) becomes a test case before the prompt is edited.

Mistakes. Judging from one output per prompt (run each case at least three times or compare averages). Using a model as judge without calibrating it against 20 or more human labels and rechecking after model changes. Promoting on score alone, since a small gain that adds one compliance violation is a regression (violations gate, scores rank). Changing prompt and model at once. A suite that never grows.

## Versioning and rollout

Give each prompt a stable name per feature (for example `ad_copy_shortform`), record author and change note for every revision, never overwrite history, and diff versions before promoting. Rollout: store the baseline, propose a candidate, run both on the same cases, promote only if the average improves with zero violations, and feed post-release failures back into the suite. A model swap is a change event that reruns the whole baseline suite.

Before promoting, confirm the intent is explicit, the output format is explicit, safety and exclusions are explicit, there are no contradictions and no wasted words, and the score improved with zero violations.

## Governance for marketing teams

1. A registry of production prompts with a named owner, history and change notes. No anonymous edits.
2. No prompt ships without passing its suite, and model upgrades rerun it.
3. Claim discipline. Generated copy may only use claims from a maintained proof-point list, enforced by forbidden patterns, and a person verifies any new claim before it joins the list.
4. Disclosure. US endorsement rules cover AI-fabricated reviews and testimonials, the EU AI Act (Article 50) requires disclosure for certain AI-generated or manipulated content including synthetic media, and major ad platforms require labels on AI-generated or altered media, especially political and social-issue ads. Check current rules per market.
5. Data boundaries. Customer data in prompts is processing under GDPR and US state privacy law, so no personal data to third-party models without a lawful basis and a processor agreement, segment-level personalization over individual-level where possible, and never paste customer lists into ad-hoc chats.
6. Human gates. Anything paid, legally sensitive (claims, pricing, comparisons) or brand new gets human review. Routine regenerations of an approved prompt can ship on green scores.
7. Incident loop. Rejected ads, spam complaints and voice misses each become a test case and, if systemic, a new prompt version with a changelog entry.

Roles. A prompt owner per workflow (template, suite, history), marketing operations (registry, model-change calendar), a legal reviewer (claim list, disclosure map), and a brand lead (voice profile, yes and no word lists). For a small team, the minimum is to version every production prompt, keep a forbidden-claims list wired into the tests, review everything paid, and rerun the suite on model changes.

## Related

- [content-briefs.md](content-briefs.md), writing brief, the input a prompt is built from.
- [copy-ai-tells.md](copy-ai-tells.md), ai tells, words and patterns for the forbidden list.
- [brand-review.md](brand-review.md), brand voice, the voice profile the prompts consume.
- [adcreative-generative-tools.md](adcreative-generative-tools.md), generative tools, image and video generation prompts.
