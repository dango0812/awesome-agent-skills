# Comparison, alternatives and best-of pages

How to plan, write, mark up and keep accurate the pages that target competitive searches such as "A vs B", "A alternatives" and "best tools for X", fairly enough that readers and search engines trust them.

Keywords: comparison page, vs page, versus page, alternatives page, competitor alternative, best tools roundup, listicle, comparison table, feature matrix, switch from competitor, commercial investigation, 비교 페이지, 경쟁사 비교, 대안 페이지, 베스트 목록, 기능 비교표, 경쟁사 대체

## Page types

| Type | Target searches | What it contains |
|---|---|---|
| A vs B | `[A] vs [B]`, `[A] vs [B] for [use case]`, `[A] vs [B] pricing`, `is [A] better than [B]` | Head-to-head, feature by feature, with a verdict by use case |
| Alternatives to A | `[A] alternatives`, `best alternatives to [A]`, `[A] alternatives [year]` | Several options, each with a summary, pros and cons, and who it suits |
| Best of category | `best [category] tools`, `top [category] software` | A curated ranking with stated criteria |
| Comparison chart | `[category] comparison`, `[category] comparison chart` | A feature matrix across many products, sortable if interactive |
| Review | `[A] review [year]` | One product evaluated in depth |

Searchers on these pages are close to a decision. The page has to help them decide, even when the honest answer is not your product.

## Research before writing

1. Search each target query. Note the format of the top results (table, list, long review), the criteria they use, and what none of them answer.
2. Gather competitor facts only from public, checkable sources: their pricing pages, docs, changelogs, review platforms. Record the source URL and the date for each fact.
3. Test competitor products where possible. First-hand testing is the strongest trust signal and the hardest to copy.
4. Collect your own proof: customer quotes about switching, case studies, migration guides.
5. Competitive analysis method in depth is in [competitive analysis](../research/competitive-analysis.md).

When a fact is not public, write "not publicly available" in the table. Never guess a competitor's price or feature.

## Page structure

1. Above the fold. A short summary of the verdict ("Choose A if..., choose B if..."), the date of the last update, and a primary call to action that is not pushy.
2. Comparison table early.
3. Section per criterion that matters to the buyer (features, pricing and hidden costs, ease of use, integrations, support, security, scale).
4. Pricing comparison with "as of [date]", including setup fees, per-seat pricing and overage charges, and the value case rather than only the lowest price.
5. Who should choose which, by use case, with honest strengths of each competitor.
6. Switching section: migration steps, what transfers, time needed.
7. Proof: testimonials relevant to the criteria, ratings from review platforms with links, case studies of switching.
8. Methodology: how products were evaluated and when, who did it, and a clear statement of which product is yours.
9. Final recommendation with the call to action.
10. Related comparisons.

Keep aggressive calls to action out of the competitor description sections; they cut trust. Long, thorough pages are common here (a source suggests at least 1,500 words), but length follows the reader's questions, not a target.

### Table format

```
| Feature        | Your product | Competitor A        | Competitor B |
|----------------|--------------|---------------------|--------------|
| Feature 1      | Yes          | Yes                 | No           |
| Feature 2      | Yes          | Partial (add-on)    | Yes          |
| Price from     | $X a month   | $Y a month          | $Z a month   |
| Free plan      | Yes          | No                  | Yes          |
| Source, date   | pricing page | pricing page, date  | docs, date   |
```

Use words such as "Yes", "No" and "Partial" with a note, not only icons, so screen readers and answer engines read them correctly. Link to the source of each competitor data point where you can.

## Titles and headings

- A vs B: `[A] vs [B]: [the deciding difference] ([Year])`.
- Alternatives: `[N] Best [A] Alternatives in [Year] (Free and Paid)`.
- Roundup: `[N] Best [Category] Tools in [Year], Compared`.
- The H1 matches the title's intent, includes the main term, and stays under about 70 characters.
- Use a year only when the page is truly updated that year.

More title patterns are in [on-page.md](on-page.md).

## Fairness and legal care

- Every competitor claim is accurate, current and verifiable. No false or misleading statements; they create legal risk and destroy trust.
- Acknowledge competitor strengths honestly.
- Disclose that you make one of the products, and disclose affiliate relationships.
- Use competitor names and trademarks only to identify them. Do not use their logos in ways that suggest endorsement. Comparative advertising rules differ by country; when in doubt, flag for legal review.
- Review every page quarterly and whenever a competitor ships a major change or changes pricing. Show the last updated date only after a real update.

## Structured data

- Mark up only what the page is about and shows. A comparison page is not a product page for every product on it.
- `Product` or `SoftwareApplication` markup with `aggregateRating` belongs on your own product's page, with ratings that are real and visible there. Never add ratings for competitor products, and never invent rating values. Self-serving review markup for your own organization does not earn stars.
- `SoftwareApplication` rich results need a rating or review plus price information.
- `ItemList` on a roundup is valid schema.org, but Google uses list carousels only for a few types (recipes, courses, restaurants, movies), so it brings no rich result for software roundups. It is harmless.
- `Article` markup with author and dates suits comparison articles and reviews.
- Breadcrumbs: `Home > Compare > [This page]`.

Example for your own product page (validate before use, replace every placeholder with real values):

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Acme CRM",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "29.00", "priceCurrency": "USD" },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "ratingCount": "212" }
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Best CRM tools for small teams",
  "itemListOrder": "https://schema.org/ItemListOrderAscending",
  "numberOfItems": 2,
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Acme CRM", "url": "https://example.com/compare/acme-crm/" },
    { "@type": "ListItem", "position": 2, "name": "Other CRM", "url": "https://example.com/compare/other-crm/" }
  ]
}
```

Validation and type rules are in [structured-data.md](structured-data.md).

## Internal linking

- From comparison sections to your own feature pages and pricing.
- Between related comparisons ("A vs B" links to "A vs C" and "A alternatives").
- To case studies and testimonials mentioned on the page.
- A compare hub (`/compare/`) listing all comparison pages, linked from the footer or resources.

## At scale

Many comparison pages from one template are a programmatic set. Each needs real comparison data for that pair; "[competitor] alternative" pages without it are a scaled content risk. See [programmatic-pages.md](programmatic-pages.md).

## AI answers

Answer engines often cite comparison pages and third-party "best of" lists. Clear verdicts by use case, tables with words, sourced facts with dates and honest strengths make pages easier to lift. See [ai-search-content-patterns.md](ai-search-content-patterns.md) and [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md).

## Deliverables

- Page outline with sections and the questions each answers.
- Feature matrix with sources and dates.
- Structured data for your own product and the article.
- Keyword set: primary, secondary and long-tail comparison searches, with gaps versus existing competitor pages.
- For existing pages: accuracy fixes, missing criteria, markup fixes, conversion improvements, new pairs worth covering.
- Gaps reported plainly when a competitor page failed to load or data is missing; if products barely overlap, suggest a better competitor set or a category roundup.

## Related

- [programmatic-pages.md](programmatic-pages.md) shares "comparisons playbook". Comparison pages generated from data.
- [on-page.md](on-page.md) shares "title tag". Title patterns for vs and alternatives pages.
- [structured-data.md](structured-data.md) shares "aggregaterating". Review markup rules.
- [ai-search-content-patterns.md](ai-search-content-patterns.md) shares "comparison table". Blocks answer engines lift.
- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "best of lists". Being named in third-party lists.
- [competitive analysis](../research/competitive-analysis.md) shares "competitor research". Gathering competitor facts.
- [page types for copy](../marketing-copy/copy-page-types.md) shares "comparison page". Writing the page copy.
