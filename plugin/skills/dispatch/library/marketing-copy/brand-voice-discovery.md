# Brand voice discovery and guideline generation

Find a company's scattered brand material (style guides, templates, decks, call transcripts, chat threads), rank it, extract the voice, and turn it into a scored voice guideline with open questions the team can confirm or override.

Keywords: brand voice, discover brand, brand audit, style guide search, source ranking, voice attributes, we are we are not, tone matrix, call transcript analysis, confidence scoring, open questions, brand guidelines generation, 브랜드 보이스, 브랜드 톤, 브랜드 자료 조사, 보이스 가이드, 톤앤매너, 브랜드 가이드 생성

## When to open this

- The user wants voice guidelines but does not know where the material lives, or wants an audit of what exists.
- The user uploads documents or transcripts and asks for a voice and tone guide.
- Writing for a brand whose voice nobody has written down.

The finished guideline's sections and the visual side are in [brand-guidelines.md](brand-guidelines.md). Checking content against a guideline is in [brand-review.md](brand-review.md).

## The flow

1. Tell the user what will happen. Search the connected stores, rank what turns up, write a discovery report with conflicts and open questions, then generate guidelines once the report is reviewed. Nothing is saved until the user approves. Headless, run the whole flow and save the guideline as a draft, stating that it is unapproved.
2. Check scope in one short question, not a questionnaire. Which sources to search (default all connected), whether to include call and meeting transcripts, and any known locations to look first.
3. Discover, triage, deep-read and report (below).
4. Present the report. Total sources found and read, key elements, conflicts, open questions.
5. Offer next steps. Generate guidelines now, resolve high-priority questions first, save the report, or widen the search if coverage is low.

### Coverage rules before searching

Sort the connected sources into two kinds. Document stores (wikis, shared drives, file storage, intranet sites) are where guidelines, templates and decks live. Supplementary sources (team chat, call recordings, meeting notes, design files) show patterns but rarely hold formal documents.

- No document store connected. Stop and say so. Guidelines almost always live in one, and transcripts alone will not find them.
- None of the main file stores connected. Warn and continue, noting results may have large gaps.
- Only one source of any kind. Warn and continue, since a single source gives lower confidence and no cross-checking.

A connected source that returns permission errors is noted as a gap, and the search continues elsewhere. If every search comes back empty, mark the discovery low coverage and ask for documents directly.

## Phase 1. Broad discovery

Search every connected source with several queries, focused on the last 12 months. For document stores you may go further back for explicit guides, but rank older operational content lower.

- Direct. "brand guidelines", "style guide", "brand voice", "tone of voice", "messaging framework", the company name plus "brand".
- Sales and marketing. "pitch deck", "sales playbook", "email templates", "value proposition", "competitive positioning".
- Operational. "brand update", "rebrand", "launch messaging", "press release template", "social media guidelines", "editorial guidelines", "content standards".
- Places. Folders or spaces named Brand, Marketing, Communications, Sales Enablement, Brand Kit. Pinned messages in brand and marketing channels. Pages with many watchers. PDFs attached to wiki pages. Shared drives with company-wide access.
- Calls. Won deals, demos, discovery and closing calls, top performers, calls where competitors come up.
- Design files. Design systems, tokens, files named brand.

Record title, source, link, author, date and snippet for every hit.

## Phase 2. Triage and rank

Put each source into one category, each with a trust weight.

| Category | What it is | Trust weight |
|---|---|---|
| Authoritative | Published style guides and brand books, leadership-approved, versioned, in an official brand space, cited by others as "the brand guide" | 1.0 |
| Operational | Templates in active use, playbooks, email sequences, deck templates | 0.8 |
| Conversational | Call transcripts (especially won deals), meeting notes, chat threads about tone | 0.6 |
| Contextual | Design files without voice guidance, competitor analyses, industry reports, product specs | 0.3 |
| Stale | Superseded versions, pre-rebrand material, items marked deprecated or archived, over two years old without updates | 0.1 |

Score each source on five factors from 0 to 1.

| Factor | Weight | Scale |
|---|---|---|
| Recency | 30% | 1.0 within 6 months, 0.7 within a year, 0.4 within two years, 0.1 older |
| Explicitness | 25% | 1.0 explicit voice instructions, 0.7 documented tone guidance, 0.4 patterns in templates, 0.2 inferred from conversation |
| Authority | 20% | 1.0 brand team or executives, 0.7 marketing leadership, 0.4 team leads or senior staff, 0.2 others or unknown |
| Specificity | 15% | 1.0 rules with examples ("say platform, not tool"), 0.7 detailed guidance, 0.4 general principles, 0.2 abstract values |
| Consistency | 10% | 1.0 in three or more independent sources, 0.7 in two, 0.4 in one, 0.1 contradicted |

`score = 0.30 recency + 0.25 explicitness + 0.20 authority + 0.15 specificity + 0.10 consistency`, then multiply by the category trust weight.

Worked example. A voice guide on the wiki, three months old, written by the marketing VP, specific with some gaps, backed by email templates, scores 0.30 + 0.25 + 0.20 + 0.105 + 0.07 = 0.925, times 1.0. A won-deal call transcript two months old from a senior rep scores 0.30 + 0.05 + 0.08 + 0.105 + 0.04 = 0.575, times 0.6 = 0.345.

When two sources conflict, the newer wins unless the older one is explicitly the official guide. Flag any non-authoritative source older than 12 months.

### When no authoritative source exists

Adapt the scoring and say so in the report ("no formal guidelines found, scoring adapted to weight conversational and operational sources higher"). Raise trust weights to operational 0.9, conversational 0.85, contextual 0.4, stale 0.2. Raise explicitness for conversational patterns from 0.2 to 0.5 and for template patterns from 0.4 to 0.6. The transcript above then scores 0.65 times 0.85, about 0.55, clearing the deep-read bar.

### What to read in depth

- Read in full the top 5 to 15 sources. Include every source scoring above 0.5, every authoritative source, and at least one per category and per source system where available, even below the bar.
- Hard cutoffs. Authoritative sources have none unless superseded. Operational, conversational and contextual sources older than 12 months are left out, except the single newest in a category with nothing recent, flagged as possibly stale. Stale sources are listed in the report only.
- Flag for review sources that conflict, stale sources teams may still use, and specific but low-authority sources.
- Exclude scores below 0.1, irrelevant hits ("brand" as a product name) and duplicates.

## Phase 3. Deep read and extract

For each source pull voice attributes (personality and tone words), messaging (value propositions, positioning, key messages), terminology (preferred and prohibited terms), tone guidance by content type, audience or context, labeled good and bad examples, and visual context (colors, type, tokens). Track provenance (source, link, author, date, type) and a confidence for every element.

### Reading documents

Identify the type (style guide, deck, template, brand book), extract the elements, cross-check across documents, flag contradictions with a recommendation, and score confidence from evidence quality and agreement.

### Reading call and meeting transcripts

1. Separate the company's speakers from the buyer's and split each call into phases.
2. Find voice attributes from recurring traits and tone.
3. Find repeated value propositions, pains and differentiators.
4. Map how tone shifts across cold calls, discovery, demos and closing.
5. Find phrases and questions linked to good outcomes.
6. Find anti-patterns, language that draws pushback or stalls a call, with a better alternative.

A pattern needs at least three conversations before it is reported. Without outcome data, rank by frequency only and say so. Attribute quotes to transcripts, anonymized. Redact customer and company names by default.

## Phase 4. Discovery report

```markdown
# Brand discovery report
## Summary
Sources searched, total found, read in depth, elements found
## Sources by category
Authoritative, operational, conversational, contextual, stale (table: source, system, date, key elements)
## Elements found
Voice attributes (with source and confidence), messaging themes (with count and a representative phrase), terminology (preferred and prohibited, with source), tone patterns by context
## Conflicts
Topic, what source A says (date), what source B says (date), recommendation
## Coverage gaps
Missing area, recommendation to fill it
## Open questions
High, medium and low priority, each with what was found, a recommendation and the decision needed
## Next steps
```

Rules. Every element cites source, link and date. Conflicts show both sides with a recommendation. Every open question carries a recommendation, so it reads "confirm or override", never a dead end. Redact personal data. Name every source that returned nothing. Fewer than three sources found means low coverage. If only chat, call or design sources were searched, say prominently that formal documents may sit in unconnected stores.

## Generating the guideline

Inputs can be any mix of a discovery report (use it first, it is already ranked), documents, transcripts and what the user says about their brand. With nothing to work from, suggest running discovery first.

1. Process documents and transcripts as above.
2. Synthesize into the guideline structure in [brand-guidelines.md](brand-guidelines.md). The anchor is a "we are, we are not" table drawn from the most consistent patterns, each row backed by evidence. Separate voice (personality and values, constant everywhere) from tone (formality, energy, technical depth, which flex by context) and fill a tone matrix.
3. Score each section (below).
4. Write open questions for every ambiguity, each with a recommendation.
5. Run the quality check.
6. Present the section count with a confidence breakdown, the strongest voice attribute, the most effective message and the number of open questions.
7. Save only after approval, to the place the user chooses (default a guideline file in the project). If a previous version exists, keep it under a dated name rather than overwrite. Confirm the full path. If there is no working folder, say the guideline exists only in this conversation.

Redact customer names and contact details throughout, not only at the end, and flag sensitive data found along the way.

### Confidence scoring

| Level | Needs at least | Criteria |
|---|---|---|
| High | Three of these | Three or more agreeing sources, explicit guidance in an authoritative source, documents and calls agree, specific instructions, no open conflict |
| Medium | Two of these | One or two sources, inferred from patterns, minor inconsistencies settled by recency or authority, some interpretation, at most one open conflict |
| Low | Two of these | Single source, indirect evidence, heavy interpretation, unresolved conflicts, vague |

Per section. Voice attributes are high when in the official guide and shown in templates or calls. Messaging is high when documented and used consistently in calls, medium when only one of those, low from a single deck or call. A tone context is high when explicit and matching behavior, medium from three or more examples, low from one or two. Terms are high when listed in a glossary, medium when used consistently, low from one document. Language patterns are high from five or more calls across several speakers, medium from three or four calls or one top performer, low from one or two.

When the sources are mostly conversations, voice attributes or messaging from five or more transcripts count as medium rather than low, language patterns weigh 20 percent and voice attributes 20 percent in the aggregate, and the metadata says team review is recommended.

Aggregate confidence weights sections at voice 30, messaging 25, tone 20, terminology 15, language patterns 10, with high 1.0, medium 0.6 and low 0.3. Example: high, medium, medium, high, low gives 0.30 + 0.15 + 0.12 + 0.15 + 0.03 = 0.75, medium. Thresholds are 0.85 and above high, 0.60 to 0.84 medium, below 0.60 low. Show confidence beside each section header, and for medium and low say why and what would raise it. Low with a conflict becomes a high-priority question, low with a gap a medium one, medium with a minor inconsistency a low one.

### Quality check before presenting

- All major sections filled, including personality and examples when sources support them.
- At least three voice attributes with evidence, and a "we are, we are not" table of at least four rows (ideally five to seven).
- A tone matrix covering at least three contexts (at minimum cold outreach, proposals and social).
- Confidence per section and source attribution for every element.
- No personal data. Every open question has a recommendation, the right priority and the decision needed.
- Sections do not contradict each other and are specific enough to apply.

Result is pass, needs revision or fail, with each issue rated critical, suggested or optional and a fix.

## Related

- [brand-guidelines.md](brand-guidelines.md), brand guidelines, the full guideline template plus visual identity.
- [brand-review.md](brand-review.md), brand voice, applying and enforcing the guideline on new content.
- [content-voice-check.md](content-voice-check.md), voice check, a lighter check for single pieces.
- [positioning-messaging.md](positioning-messaging.md), messaging framework, the message pillars the voice carries.
- [../research/customer-voice.md](../research/customer-voice.md), call transcripts, mining customer language from calls.
