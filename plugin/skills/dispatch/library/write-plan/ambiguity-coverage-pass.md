# Ambiguity coverage pass

How to sweep a drafted spec for gaps category by category, rate each one clear, partial or missing, ask the few questions that matter most with a recommended answer, and write every answer back into the spec before planning starts.

Keywords: ambiguity, ambiguity scan, coverage pass, clarify spec, clarification questions, underspecified, open questions, needs clarification, question priority, impact uncertainty, recommended answer, coverage table, deferred questions, spec gaps, vague requirements, 모호성 점검, 모호한 요구사항, 명확화 질문, 요구사항 명확화, 질문 우선순위, 추천 답변, 커버리지 점검, 미정 사항, 스펙 보완

## Where it sits

The interview in `spec-writing.md` fills a draft. This pass checks the draft for what the interview missed. It runs after the spec is written and before the plan, on every spec. Run it before you ask the owner to approve the spec, and put the approval request after the coverage table, so what gets approved already holds the answers. A two-line spec gets a two-minute pass, since most categories rate clear at a glance, but it still gets one. A wrong guess found here costs one sentence. The same guess found after the tasks are cut costs a rework of the plan, the tests and maybe the code.

The output is an updated spec, a short log of what was asked and answered, and a coverage table that says, for every category, whether it is settled.

## Step 1, mark open points while drafting

While you write the first draft, do not stop for every gap. Make an informed guess from the context, the code and common practice, and record the guess in the spec's assumptions list. Mark a point as open in the text only when all three are true.

- The choice changes the scope or what the user experiences.
- At least two reasonable readings exist and they lead to different results.
- No sensible default exists.

Use one visible marker, such as `[open: how long are deleted accounts kept?]`, so a search finds every one. Keep it to about three markers in a draft. More than that means the spec is not ready and the interview should go another round. When you have to choose which ones to keep, rank them scope first, then security and privacy, then what the user experiences, then technical detail.

Things that rarely need a marker, because a sensible default exists, are data retention that follows the norm for the domain, error messages that are friendly and offer a way out, and an integration style that matches the rest of the project. Write the default down as an assumption instead. The owner can still correct it.

## Step 2, rate every category

Read the whole spec and rate each category below as clear, partial or missing. Clear means a builder would make no guess. Partial means something is written but a builder would still have to decide part of it. Missing means the spec is silent where this feature needs an answer. A category that does not apply to this feature rates clear, with a word on why.

| Category | What to look for |
| --- | --- |
| Scope and behavior | The core user goals, the success criteria, what is explicitly out, and which roles or kinds of user differ |
| Data and domain | Entities, their fields and relationships, what makes a record unique, the states a record moves through, expected volume and growth |
| Flows and screens | The main user journeys step by step, the error, empty and loading states, accessibility and language needs |
| Quality targets | Speed and throughput with numbers, how far it must scale, uptime and recovery, logs and metrics, security and privacy, any legal or regulatory rule |
| Outside systems | Each external service or `API` and what happens when it fails, import and export formats, versions and protocols assumed |
| Edge cases and failures | Wrong input, limits and rate limiting, two people editing the same thing, retries and duplicates |
| Constraints and tradeoffs | Fixed technical choices such as language, storage or hosting, and alternatives that were considered and turned down |
| Terms | One word for each concept, and the synonyms that must not be used for it |
| Signs of done | Acceptance criteria that can be tested, and outcomes that can be measured |
| Leftovers | Open markers, to-do notes, decisions nobody made, and soft adjectives such as robust, intuitive or fast with no number |

Keep this rating as a working note. Show it only at the end, or right away when no question needs asking.

## Step 3, turn gaps into candidate questions

Every partial or missing category produces a candidate question, with two exceptions.

- The answer would not change what gets built or how it is tested. Drop it.
- The question is about how to build, such as which library or how to split the tasks. That belongs to the plan. Note it there and drop it here, unless the missing answer blocks correctness.

Also drop anything already answered in the spec, the conversation or the code, and pure style preferences. Never ask what reading a file would tell you.

## Step 4, rank by impact times uncertainty

Score each candidate on two scales and multiply.

| Score | Impact, if the guess is wrong | Uncertainty, before asking |
| --- | --- | --- |
| 3 | Architecture, the data model, security or privacy, scope, or a behavior the acceptance tests check has to change | Several readings with different results and no sensible default |
| 2 | One task's shape or one edge behavior changes | A sensible default exists, but this owner might well want something else |
| 1 | Wording or something cosmetic changes | The default is almost certainly right |

Ask the highest products first. Break ties with the order scope, security and privacy, what the user experiences, technical detail. Prefer one high-impact category over two low-impact ones. When an unresolved security question competes with two small wording questions, the security question goes first even though it is only one.

A candidate that scores 2 or less is not asked. Write its default into the spec as an assumption, and list it as outstanding in the final table. These scores are a sorting aid, not a measurement. When two candidates are close, ask the one whose wrong answer would be harder to undo.

## Step 5, ask about five, one at a time

Plan for at most about five questions in one pass. The cap keeps the owner's attention on the questions that matter. It does not lower the bar. Every category still gets rated, and anything above the cap is recorded, never dropped.

Ask exactly one question per message and do not show the ones still queued, since an early answer often settles a later one. Each question has this shape.

1. A full question that ends with a question mark and makes sense alone. A label such as `export limits (FR-012)` is not a question. An id may follow the question mark in brackets.
2. One plain sentence on why it matters, meaning what goes wrong for the user or the release if it is guessed wrong.
3. Your recommended answer, put first, with one or two sentences of reasons. Base it on common practice for this kind of project, on what lowers risk to security, speed and upkeep, and on any goal or limit the spec already states.
4. Either two to five options that exclude each other, or a request for a short answer of about five words when there are no natural options.

````markdown
**Question:** When a user deletes their account, how long do we keep their invoices?

Why it matters: tax rules may require keeping invoices, and the answer decides whether deletion is a hard delete or a soft one.

**Recommended:** B. Most tax rules require several years of records, and a soft delete keeps that possible without showing the data to anyone.

| Option | Answer |
| --- | --- |
| A | Delete everything at once |
| B | Hide at once, purge after the legal retention period |
| C | Keep forever |
| Short | Your own answer in about five words |

Reply with a letter, say yes to take the recommendation, or give a short answer.
````

When the owner replies yes or recommended, the recommendation is the answer. When the reply does not map to an option or is too long, ask a quick follow-up to pin it down. That follow-up belongs to the same question and does not count toward the cap.

Stop asking when the remaining questions no longer matter because earlier answers settled them, when the owner says stop, done or go ahead, or when the cap is reached.

## Step 6, write each answer back at once

Apply each answer to the spec right after it is given, and save. Do not hold answers in memory until the end, because a session can end in the middle.

1. Add a clarifications section near the top of the spec, if there is none yet, with a dated subheading for this session. Add one line per answer, the question and the answer.
2. Change the section the answer affects.

| The answer settles | Edit this part of the spec |
| --- | --- |
| A behavior | The matching functional requirement, or a new one with the next free id |
| Who does what | The user story or the roles list |
| A data shape | The data section, adding the field, its type and its rules in place |
| A quality target | A measurable success criterion, turning the adjective into a number |
| An edge case | The edge cases list |
| A naming conflict | Every use of the term, with a one-time note of the old name if readers might search for it |

3. When the answer makes an earlier sentence wrong, replace that sentence. Never leave the old and the new statement side by side.
4. Keep each edit small and testable. Do not reorder unrelated sections or add new headings beyond the clarifications log.

After each save, check four things. The log has exactly one line per answer. The open marker the answer was meant to settle is gone. No sentence still states the rejected option. The same term is used everywhere the edit touched.

If the spec has a quality checklist, such as the one in `spec-quality-gate.md`, recheck its items against the updated spec, and report which items changed state in each direction.

## Step 7, report the coverage

End the pass with the counts, the spec path, the sections touched, and a coverage table.

| Category | Status | Note |
| --- | --- | --- |
| Scope and behavior | Resolved | Out of scope now lists bulk export |
| Quality targets | Deferred | Uptime target asked for, cap reached, assumption 99.9% recorded |
| Terms | Clear | |
| Edge cases and failures | Outstanding | Low impact, default recorded as assumption 4 |

- Resolved means it was partial or missing and an answer fixed it.
- Clear means it was already good enough.
- Deferred means it still matters but the cap was reached, or it belongs to the plan. Give the reason.
- Outstanding means it is still partial or missing but low impact, with the default written in.

When nothing needed asking, say that no ambiguity worth asking about was found, show the table with every row clear, and move on to the plan.

When deferred items remain with high impact, do not hide them. Name them, record the default you will build on as an assumption with its risk, put them in the plan's open questions, and recommend running the pass again once the plan exists. A deferred security or data-loss question is never quietly built over.

## Headless runs

With nobody to answer, run every step anyway. Answer each question with your recommendation, mark it in the clarifications log as a default chosen without the owner, and write the risk if the guess is wrong. The cap still applies to what you would have asked, and the coverage table still goes in the report, so the owner can correct the riskiest guesses first.

## Common mistakes

- Asking all five questions in one message. The owner skims, answers the easy ones and the hard one gets a guess.
- Asking without a recommendation. The owner then does your homework.
- Asking how to build during the spec pass. It belongs to the plan.
- Keeping answers in your head and writing them at the end. A crash loses them.
- Adding the new answer but leaving the old sentence. The spec now contradicts itself.
- Dropping questions above the cap instead of recording them as deferred.
- Skipping the pass because the spec looks clear. Rating the categories is how you find out.

## Related

- [spec-writing.md](spec-writing.md), clarifying questions, the interview that produces the draft this pass checks.
- [spec-quality-gate.md](spec-quality-gate.md), ambiguity, the quality standards and the outside executability score that follow this pass.
- [traceability-ids.md](traceability-ids.md), requirement ids, the ids that answers attach to and that new requirements take.
- [cross-artifact-analysis.md](cross-artifact-analysis.md), ambiguity, the same vague-word check repeated across the spec, plan and tasks before building.
- [review-ceo-question-tuning.md](review-ceo-question-tuning.md), question priority, what not to ask and how to keep questions few.
- [../brainstorm/question-craft.md](../brainstorm/question-craft.md), clarifying questions, one question at a time with your own guess attached.
- [../brainstorm/headless-defaults.md](../brainstorm/headless-defaults.md), defaults, choosing and recording a default when nobody can answer.
