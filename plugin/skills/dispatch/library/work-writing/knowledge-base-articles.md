# Knowledge base and help center articles

How to turn a resolved support issue, a repeated question or a workaround into a searchable self-service article, and how to keep a knowledge base from decaying.

Keywords: knowledge base, kb article, help center, help article, support article, how-to article, troubleshooting article, faq article, known issue, workaround, self-service, article template, searchability, 지식 베이스, 도움말 문서, 고객 지원 문서, 문제 해결 가이드, 사용 방법 문서, 알려진 문제, 헬프센터

## When to write one

- A ticket resolution is worth documenting for self-service.
- The same question keeps coming in.
- A workaround needs publishing.
- A known issue should be told to customers.

## Step 1. Understand the source material

Answer these from the ticket, thread or notes.

- What was the problem, question or error?
- What was the solution, workaround or answer?
- Who does it affect (user type, plan, configuration)?
- How common is it?
- Which article type fits (how-to, troubleshooting, FAQ, known issue, reference)?

Before writing, check whether a similar article already exists, and whether there is a related bug or feature request. Updating beats duplicating.

## Step 2. Draft with the template for its type

Every article has a clear searchable title, a one or two sentence overview of what it covers and for whom, the body, related articles, and metadata (category, tags, audience, last updated).

### How-to

```
# How to [accomplish task]

[What this guide covers and when you would use it]

## Before you start
- [what is needed]

## Steps
### 1. [Action]
[Instruction with exact details]

### 2. [Action]
[Instruction]

## Check that it worked
[How to confirm success]

## Common issues
- [Issue]: [fix]

## Related articles
- [links]
```

- Start every step with a verb.
- Give the exact path, such as "Go to Settings, then Integrations, then API Keys".
- Say what the user should see after each step ("A green confirmation banner appears").
- Follow the steps yourself, or confirm them against a recent ticket resolution.

### Troubleshooting

```
# [What the user sees]

## Symptoms
- [what the user observes]

## Cause
[Short, plain explanation]

## Solution
### Option 1. [most likely fix]
[steps]

### Option 2. [if option 1 does not work]
[steps]

## Prevention
[how to avoid it]

## Still having trouble?
[how to reach support]
```

- Lead with symptoms, not causes. Customers search for what they see.
- Give the most likely fix first, and more than one when possible.
- Keep a complex cause simple in the customer version.

### FAQ

```
# [Question in the customer's words]

[Direct answer in one to three sentences]

## Details
[context or nuance if needed]

## Related questions
- [links]
```

- Answer in the first sentence. If the answer needs a walkthrough, it is a how-to.
- Group related FAQs and link between them.

### Known issue

```
# Known issue: [short description]

Status: investigating | workaround available | fix in progress | resolved
Affected: [who or what]
Last updated: [date]

## Symptoms
[what users experience]

## Workaround
[steps, or "No workaround yet"]

## Fix timeline
[expected date or current status]

## Updates
- [date]: [update]
```

- Keep the status current. A stale known-issue page destroys trust faster than anything else in the knowledge base.
- Mark it resolved when the fix ships, and keep it live for about 30 days for people still searching the old symptom.

## Step 3. Write for search

Customers find articles by typing what they see. Titles and openings must use their words.

| Good title | Weak title | Why |
|---|---|---|
| How to configure SSO with Okta | SSO setup | Names the task and the tool people search for |
| Fix: dashboard shows a blank page | Dashboard issue | Names the symptom |
| API rate limits and quotas | API information | Uses the exact terms people search |
| Error "Connection refused" when importing data | Import problems | Contains the exact error text |

- Include exact error messages. People paste them into search.
- Use customer language ("can't log in"), not internal terms ("authentication failure").
- Include common synonyms (delete and remove, dashboard and home page, export and download).
- Phrase the overview a second way to catch other searches.
- Tag with the product areas customers think in.

Opening sentence by type:

- How-to: "This guide shows you how to [do X]."
- Troubleshooting: "If you see [symptom], this article explains how to fix it."
- FAQ: "[Question in their words]? Here is the answer."
- Known issue: "Some users see [symptom]. Here is what we know and how to work around it."

## Formatting rules

- Second-level and third-level headings to break the article into scannable sections.
- Numbered lists for steps, bullets for unordered items.
- Bold for interface element names and key terms only.
- Code blocks for commands, API calls, error messages and configuration values.
- Tables for comparisons, options and reference data.
- Callouts for warnings, tips and caveats.
- Paragraphs of two to four sentences. One idea per section; split a section that covers two.

## Step 4. Present the draft with publishing notes

```
Title:
Type: how-to | troubleshooting | FAQ | known issue | reference
Category:
Tags:
Audience: all users | admins | developers | specific plan

[article]

Publishing notes
- Source: [ticket, conversation or discussion]
- Existing articles to update: [overlaps]
- Review needed from: [subject expert, if technical accuracy needs checking]
- Suggested review date:
```

Offer next steps such as checking for an existing article, adjusting depth for another audience, a companion article (a how-to beside a troubleshooting guide), or an internal-only version with more technical detail.

## Keeping the knowledge base healthy

| Activity | How often | Who |
|---|---|---|
| Review before publishing | Every new article | A peer, plus a subject expert for technical content |
| Accuracy audit | Quarterly | Support reviews the most visited articles |
| Stale content check | Monthly | Flag articles not updated in six months or more |
| Known issue updates | Weekly | Update the status of every open known issue |
| Usage review | Monthly | Find articles with low helpfulness ratings or high bounce |
| Gap analysis | Quarterly | Find top ticket topics with no article |

Article lifecycle: draft, published, needs update, archived, retired.

Update an existing article when the product changed, it is mostly right but missing a detail, feedback shows confusion in one section, or a better fix exists. Create a new one when a new feature needs documenting, a ticket reveals a gap, an article covers too many topics and should be split, or another audience needs the same content explained differently.

## Categories and links

A hierarchy that matches how customers think, for example getting started (account setup, first configuration, quick starts), features and how-tos (by feature area), integrations (by integration, plus API reference), troubleshooting (common errors, performance, known issues), and billing and account (plans, billing questions, account management).

- Link troubleshooting to the matching how-to, and the how-to back to troubleshooting.
- Link FAQs to the detailed articles.
- Keep the path from a known issue to its workaround short.
- Use relative links inside the knowledge base; they survive restructuring.
- Avoid circular links unless both pages are genuine entry points.

## Principles

1. Write for a frustrated person searching for an answer.
2. Every article is findable with the words a customer would type.
3. Test the steps, or have someone new to the topic follow them.
4. One problem, one solution per article. Split when it grows.
5. Maintain aggressively. A wrong article is worse than none.
6. Every ticket that could have been an article is a content gap. Track them.
7. Improve or retire articles that get no traffic or do not reduce tickets.

## Related

- [newsletters-and-faqs.md](newsletters-and-faqs.md) (faq): internal FAQs drawn from employee questions.
- [customer-replies.md](customer-replies.md) (support reply): the reply that often comes before the article.
- [incident-and-escalations.md](incident-and-escalations.md) (known issue): incident communication while the fix is pending.
- [technical-docs-templates.md](technical-docs-templates.md) (how-to, troubleshooting): developer docs pages with the same how-to and troubleshooting shapes, plus reference and tutorials.
- [../plain-writing/docs-style-review.md](../plain-writing/docs-style-review.md) (docs style): sentence and style review for documentation.
- [../seo/audit-checklist.md](../seo/audit-checklist.md) (search): when help articles also need to rank on the web.
