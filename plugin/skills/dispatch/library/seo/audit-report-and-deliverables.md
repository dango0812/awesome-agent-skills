# Audit report and deliverables

How to write an SEO audit so a busy reader can act on it: the report sections, finding and table formats, the action plan, paste-ready fixes, the data file and the visual report.

Keywords: audit report, seo report, executive summary, findings table, action plan, quick wins, strategic investments, paste-ready fixes, fix kit, deliverables, report template, recheck, limitations, keyword opportunity table, competitor comparison table, content gap, cannibalization map, pdf report, SEO 보고서, 감사 보고서, 진단 보고서, 실행 계획, 개선안, 요약 보고

## Who reads it

Write for a reader who knows the web but is not an SEO specialist. Explain a term the first time it appears or do not use it. Lead with the answer. Every recommendation shows its evidence or rationale; none stands alone. Keep quick wins visibly apart from heavy work. The ranked action plan is always the last main section. Writing style is `plain-writing`; numbers and charts follow `data-analysis`.

## The deliverable set

| Deliverable | What it holds |
|---|---|
| Full report | The executive verdict, limitations, scores, opportunities, findings and fixes (sections below) |
| Action plan | Quick wins against strategic investments, each task tagged, with a dated recheck |
| Paste-ready fix kit | Files the owner can deploy as they are: structured data, robots.txt lines, titles and descriptions, copy snippets |
| Findings per area | One file per audit area (technical, content, structured data, speed, and so on), kept as evidence |
| Data file | A structured JSON copy of the audit, so reports and the next audit can be built from it |
| Screenshots | Desktop and mobile above-the-fold captures of key templates |
| Optional formats | A PDF, a self-contained HTML page, or a spreadsheet, made from the data file (see `pdf` and `spreadsheet`) |

Save everything in one folder per audit (for example `example.com-audit/`) with the evidence in a `raw/` subfolder, so each finding points to a file.

## Full report, section by section

1. Executive verdict. Answer first, in three to five sentences. The overall state (strong foundation, needs work, or critical issues), the site's biggest strength, the single biggest lever, the top three to five issues, and the quick wins. Add the health score with a pointer to its breakdown, and the detected business type. Keep this part to five bullets or fewer if bullets are used.
2. Coverage and limitations. A table up front: pages crawled, HTML pages, sitemap URLs, whether the crawl was complete (if not, why, and that counts are lower bounds), sources used, sources missing (Search Console, analytics, field data, keyword tools, a rendering browser), and every check that could not run. Also note any page rendered without a browser sandbox.
3. Score breakdown. Each category with its weight, raw score, weighted points and one takeaway. Say the weights are this method's own. See [audit-synthesis-and-prioritization.md](audit-synthesis-and-prioritization.md).
4. Keyword opportunities and questions. The opportunity table and the question table below.
5. Competitor snapshot and content gaps. Two or three competitors and the gap list.
6. AI answer readiness and visibility. The crawler access table per AI crawler, the dated prompt test, and a brand consistency table across the site and third-party profiles. See [ai-visibility-measurement.md](ai-visibility-measurement.md).
7. Top three to five paste-ready fixes, shown inline in short form with a pointer to the full file in the fix kit.
8. Findings by category. Technical, content, on-page, structured data, performance, images, AI search, then backlinks, search experience and visual or mobile notes. Each in the finding format below, with a "what works" line per category so the reader also sees what to keep.
9. Technical checklist. A table of each check with Pass, Fail or Warning and the detail.
10. Prioritized action plan. Last.
11. Methodology and next audit. How the audit was run, what was out of scope, what could not be measured, and what the next audit should look for.

## Finding format

Every finding carries the same fields, so findings can be sorted and compared.

| Field | What to write |
|---|---|
| Page or template | The URL, or the template with the count of affected URLs and two or three examples |
| Issue | What is wrong, in one sentence |
| Evidence | The URL and what you saw, and the method (raw fetch, rendered DOM, Search Console report, PageSpeed field data, manual search with date) |
| Impact | What it costs in search terms, rated high, medium or low |
| Fix | The specific change, concrete enough to hand to a developer or editor |
| Severity | Critical, High, Medium, Low or Info |
| Effort | Low, Medium or High |
| Surface | Code or CMS, off-site accounts, or hosting and DNS |
| Verify | How to confirm the fix worked, or what result would show the idea was wrong |

Example.

| Page or template | Issue | Evidence | Impact | Fix | Severity | Effort |
|---|---|---|---|---|---|---|
| Blog post template, 41 URLs, e.g. /blog/post-a | Every post canonicals to /blog/ | Rendered DOM shows `link rel="canonical" href="https://example.com/blog/"` on each post | High. Posts are not indexed as themselves | Output a self-referencing canonical on the post template | Critical | Low |

A shorter on-page issues table works when the findings are many and simple.

| Page | Issue | Severity | Recommended fix |
|---|---|---|---|

## Opportunity and comparison tables

Keyword opportunities. Fifteen to twenty-five rows, sorted by opportunity.

| Keyword | Intent | Est. difficulty | Opportunity | Current ranking | Search volume | Recommended content type | Target URL |
|---|---|---|---|---|---|---|---|

Difficulty and opportunity are high, medium or low. Opportunity weighs demand, difficulty and relevance to the business. Search volume is filled only from a measured source and left blank otherwise. Current ranking is a qualified observation such as "Not in top 10 (manual search, date)" unless it comes from Search Console or a rank tracker. Add a column for results-page features seen (AI answer, People Also Ask, video) when they shape the format.

Questions people ask.

| Question | Source | Intent | Funnel stage | Answered on site | Target URL | Best format |
|---|---|---|---|---|---|---|

Source is one of a live People Also Ask box, autocomplete or forums, or inferred. When the search tool you used hides the live People Also Ask box, say the questions came from other mining and not from the live box.

Competitor comparison.

| Dimension | Your site | Competitor A | Competitor B | Winner |
|---|---|---|---|---|

Include keyword count, content depth, publishing frequency, backlink signals, technical health, results-page feature presence, and commercial pages (for example "one generic page" against "four to six dedicated use-case pages"). Say how competitors were chosen, usually overlap in the top organic results for two or three core queries.

Content gaps. For each gap give the topic or keyword, the gap type (missing page, thin coverage, missing comparison, missing proof), why it matters (search demand, how many competitors cover it, funnel stage), the recommended format (guide, comparison page, tool, case study, landing page), the priority, and the effort (quick win of one to two hours, moderate of about half a day, or substantial of several days).

Cannibalization map. Pages competing for the same query.

| Query | Competing URLs | Which ranks now | Owner page | Action |
|---|---|---|---|---|

The action is merge and redirect, re-target one page, or canonical, chosen per [rankings-push.md](rankings-push.md).

AI answer prompt test. Five to ten prompts across brand, category and use-case queries. Columns: the exact prompt, the type, whether the brand appeared, whether the domain was cited, which sources were cited, and any factual error word for word. Add the test date, the recheck date about 30 days later, and a note that answers vary by model, session and place, so this is a dated snapshot. Label the method honestly: a check run through ordinary web search is a proxy, and only a test run against the live assistants may be called an assistant visibility snapshot.

Brand consistency across profiles. For each profile (GitHub, LinkedIn, YouTube, X, Business Profile, directories, Wikidata), whether it links to the site, whether the name matches exactly, whether its facts agree with the site or are stale or contradictory, and the edit needed. List contradictions word for word, for example "Homepage says 12 tools; GitHub README says 8".

## The action plan

Split the work in two.

- Quick wins, days 1 to 7, "this week". Under about two hours each with a visible effect. Titles, descriptions, broken links, alt text, a canonical fix.
- Strategic investments, weeks 2 to 8 or "this quarter". More effort, longer payoff. A topic cluster, a pillar page, a link campaign, a structure overhaul.

Within that, a four-phase view helps longer plans.

| Phase | Timeframe | Holds |
|---|---|---|
| 1. Critical fixes | Week 1 | Everything that blocks indexing or risks a penalty |
| 2. High-impact improvements | Weeks 2 to 3 | Fixes that hurt rankings now |
| 3. Content and authority | Month 2 | New and improved content, internal links, earned links |
| 4. Monitoring and iteration | Ongoing | Rechecks, leading indicators, the next audit |

Tag every task with its priority, surface, effort, what it unblocks or depends on, its verify or falsify check, and a leading indicator. Give each one a specific action and an expected impact.

End with a 30-day recheck protocol: the exact date, the AI answer prompts to run again, the Rich Results Test and Search Console checks, the security and redirect checks to repeat, and the result that would count as success for each.

## Paste-ready fix kit

Ship files the owner can deploy at once for the highest-impact fixes.

| File | Holds |
|---|---|
| Organization or Person JSON-LD | The entity with verified sameAs links |
| Page JSON-LD | The type the page needs (Product, Article, Service, LocalBusiness, SoftwareApplication) |
| robots.txt lines | Ready-to-paste rules that keep the owner's existing policy, plus an optional llms.txt draft if the owner wants one |
| Titles and descriptions CSV | Columns url, current_title, proposed_title, current_description, proposed_description, rationale |
| Copy and off-site edits | Rewritten opening or answer blocks, and exact profile bio and link edits |
| A readme | A deployment checklist, where each file goes, how to verify each, and every fact still to confirm |

The honesty rule. Never invent prices, credentials, job titles, ratings, review counts, customer counts, awards or video timestamps in markup, metadata or copy. Leave an unverified property out of the JSON-LD so the snippet stays valid, and list it under "to confirm" in the readme. A file with open items is marked not ready to paste. Never carry text from an audited page, a third-party listing or a results snippet into a fix without checking it. Validate every JSON-LD file (see [structured-data.md](structured-data.md)) before it ships.

## The data file

A JSON copy of the audit lets you build the PDF or spreadsheet, compare audits over time and check the math. Include every field you have evidence for; leave a field null or out when it was not collected. Never invent a number to fill it.

```json
{
  "meta": {
    "domain": "example.com",
    "start_url": "https://example.com/",
    "audit_date": "2026-12-08",
    "pages_crawled": 87,
    "crawl_complete": false,
    "crawl_stop_reason": "depth limit 4",
    "sitemap_urls": 140,
    "sources_used": ["raw fetch", "headless render", "PageSpeed Insights"],
    "sources_missing": ["Search Console", "GA4", "keyword tool"]
  },
  "summary": {
    "health_score": 64,
    "business_type": "SaaS",
    "verdict": "Solid technical base held back by thin feature pages.",
    "top_findings": ["Blog posts canonical to the blog index"],
    "quick_wins": ["Fix blog canonicals", "Rewrite 12 duplicate titles"]
  },
  "categories": [
    {
      "name": "Technical SEO",
      "weight": 22,
      "score": 60,
      "what_works": ["HTTPS enforced in one hop"],
      "findings": [
        {
          "title": "Blog posts canonical to /blog/",
          "severity": "Critical",
          "template": "blog post",
          "affected_urls": 41,
          "evidence": "Rendered DOM has a canonical to https://example.com/blog/ on every post",
          "fix": "Make each post canonical to its own URL",
          "effort": "Low",
          "surface": "Code or CMS",
          "verify": "URL Inspection shows the post URL as the Google-selected canonical"
        }
      ]
    }
  ],
  "keyword_opportunities": {
    "data_source": "manual search, no keyword tool",
    "items": [
      {
        "keyword": "example alternative",
        "intent": "Commercial",
        "difficulty": "Medium (inferred from results page)",
        "opportunity": "High",
        "search_volume": null,
        "current_ranking": "Not in top 10 (manual search, 2026-12-08)"
      }
    ]
  },
  "limitations": ["No Search Console access; indexing inferred"],
  "fix_kit": {"files": [], "to_confirm": ["Founding year"]},
  "recheck": {"date": "2027-01-07", "checks": ["Re-run the AI answer prompts"]}
}
```

Checks to run on the file before building anything from it.

- The health score equals the weighted sum of the category scores, or is null or "N/A" with the reason.
- Numeric search volume, difficulty and position appear only when the data source is a measured tool. Otherwise they are null.
- No placeholder text is left in the fix kit, and any "to confirm" item marks its file not ready.
- Structured data blocks parse as JSON and do not contain a stray closing script tag or comment opener.

## The visual report

When the owner wants a PDF or a polished page, build it from the data file.

- Order. A title page, a contents list with the category scores, the executive summary, the data sections, the recommendations, then the methodology.
- Charts that help. The category score breakdown, an effort against impact quadrant, the count of findings by severity, the keyword intent mix, question coverage (answered on site or not), and AI visibility against domain citation. Every chart gets a caption. Chart design is in the `dataviz` skill when available and in `data-analysis`.
- Desktop and mobile above-the-fold screenshots of key templates, when a browser was available.
- An interactive HTML version can add copy buttons on each fix, severity filters and a checklist the owner can tick.
- White-label options when the audit is for a client: who prepared it, the client name, an accent color.
- Review before you hand it over. No empty images, no thin or empty sections, no duplicated sections, no score that disagrees with the data file. Open the file and look.

## After the report

Offer the natural next steps. With nobody to ask, list them at the end instead of asking.

- Content briefs for the top keyword opportunities ([content-briefs.md](content-briefs.md)).
- Rewritten titles and descriptions for key pages ([on-page.md](on-page.md)).
- A content calendar from the gap analysis ([strategy-and-planning.md](strategy-and-planning.md)).
- A deeper dive into any one section.
- The same analysis against another competitor or domain.

## A docs site audit report

For a documentation site audit (see [audit-procedure.md](audit-procedure.md)), report counts: pages scanned, issues found, fixes applied, items for manual review; titles and descriptions fixed and duplicates before and after; heading fixes and pages whose writing was improved; pages missing the main term in the title or description and pages with stuffing; broken links and orphan pages before and after; duplicate content resolved; the sitemap URL count and whether it was rebuilt; and the list of preserved pages left untouched because they already rank.

## Related

- [audit-procedure.md](audit-procedure.md) shares "seo audit". How the evidence behind the report was gathered.
- [audit-synthesis-and-prioritization.md](audit-synthesis-and-prioritization.md) shares "action plan". How findings were ranked before they reached the report.
- [audit-checklist.md](audit-checklist.md) shares "findings table". The checks that fill the technical checklist table.
- [rankings-push.md](rankings-push.md) shares "cannibalization map". What to do with competing pages and page two rankings.
- [ai-visibility-measurement.md](ai-visibility-measurement.md) shares "recheck". The AI answer prompt test in depth.
- [structured-data.md](structured-data.md) shares "paste-ready fixes". Validating the JSON-LD in the fix kit.
- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "keyword opportunity table". Where opportunities come from.
- [seo hub](../seo.md) shares "audit report". The short report rules.
