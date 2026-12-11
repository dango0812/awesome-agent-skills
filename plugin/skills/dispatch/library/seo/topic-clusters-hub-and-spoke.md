# Topic clusters, hub and spoke

How to turn keyword clusters into one pillar page and its supporting posts, wire the internal links, write them in the right order and score the result.

Keywords: topic cluster, hub and spoke, pillar page, cluster content, spoke post, content hub, internal link matrix, link plan, topical authority, content architecture, cluster plan, cluster scorecard, orphan page, cannibalization, anchor text, 토픽 클러스터, 필러 페이지, 허브 앤 스포크, 콘텐츠 허브, 내부 링크, 주제 클러스터, 콘텐츠 구조, 고아 페이지

## When to open this file

- After [keyword-research-and-clustering.md](keyword-research-and-clustering.md) has produced clusters, and you need the page plan.
- When writing or briefing the pages of a cluster in order.
- When checking a finished cluster for missing links, orphans or overlap.

Site-wide navigation and link rules beyond one cluster live in [navigation-and-internal-links.md](navigation-and-internal-links.md). The brief for each page lives in [content-briefs.md](content-briefs.md).

## Shape of a cluster

One pillar page covers the whole subject broadly. Two to five clusters sit under it, one per subtopic. Each cluster holds two to four spoke posts that go deeper than the pillar on one subtopic.

```
                 pillar
    /         |          |          \
cluster 1  cluster 2  cluster 3  cluster 4
 spoke 1a   spoke 2a   spoke 3a   spoke 4a
 spoke 1b   spoke 2b   spoke 3b   spoke 4b
```

| Limit | Value |
|---|---|
| Clusters per pillar | 2 to 5 |
| Posts per cluster | 2 to 4 |
| Pages in total, pillar included | 5 to 21 |
| Rough ceiling on words | about 50,000 (pillar plus 20 spokes at the top of their range) |

A subject that needs more than this is two pillars. Split it rather than stretch one.

## Choosing the pillar

The pillar keyword is the broadest one with the most demand and the most results-page overlap with the rest of the set. It should read as an overview, not a narrow task.

| Pillar attribute | Plan |
|---|---|
| Coverage floor | 2,500 to 4,000 words as a planning guide |
| Keyword | Broadest, highest demand keyword in the set |
| Content | An overview with a section per cluster and a short summary of each subtopic |
| Format | A complete guide by default |
| Structure | A table of contents and one section per cluster |
| Links | Links to every spoke, from the section about it |
| Refresh | Every quarter, and whenever a spoke is added |

## Spoke pages

| Spoke attribute | Plan |
|---|---|
| Coverage floor | 1,200 to 1,800 words as a planning guide |
| Keyword | One subtopic keyword, unique to this post |
| Content | A deep dive on one subtopic, deeper than the pillar's section on it |
| Format | Chosen by intent, see below |
| Links | To the pillar, and to 2 or 3 siblings |

The word counts are floors for topical coverage while planning. Search engines do not rank by word count. A page is long enough when it fully answers the intent better than what ranks. Say this when you hand counts to a writer.

## Format by intent

| Intent pattern | Format |
|---|---|
| Informational, broad | Complete guide |
| Informational, how | Step-by-step how-to |
| Informational, list | Numbered list of tips or items |
| Informational, concept | Explainer |
| Commercial, compare | Side-by-side comparison |
| Commercial, evaluate | Single product or service review |
| Commercial, rank | Ranked "best" list |
| Transactional | Landing page built to convert |

When two formats fit, use the one the top results use. If every result is a list, write a list. Avoid two posts of the same format in one cluster unless their intents differ.

## Link plan

| Link | Direction | Rule |
|---|---|---|
| Spoke to pillar | Every spoke links up | Required, in the body text |
| Pillar to spoke | The pillar links to every spoke | Required, in the matching section |
| Spoke to spoke, same cluster | Between siblings | 2 or 3 per post |
| Cross-cluster | Spoke to a spoke elsewhere | 0 or 1 per post, only where a real bridge exists |

Rules for every cluster.

- Each post receives at least 3 internal links.
- No orphans. Every post is reachable from the pillar within 2 clicks.
- Anchor text uses the target keyword or a close variant. Never "click here".
- Vary anchors. No single anchor text makes up more than about 40 percent of the links to one page.
- Put links in body paragraphs. A "related posts" box or the sidebar alone does not count.
- A cluster missing the required pillar links is broken. Fix it before publishing more spokes.

Write the plan as a list of links so it can be checked.

```json
{
  "links": [
    { "from": "pillar", "to": "cluster-0-post-0", "type": "mandatory", "anchor": "keyword" },
    { "from": "cluster-0-post-0", "to": "pillar", "type": "mandatory", "anchor": "keyword" },
    { "from": "cluster-0-post-0", "to": "cluster-0-post-1", "type": "recommended", "anchor": "close variant" }
  ]
}
```

## Overlap between posts

1. No two posts share a primary keyword.
2. Keywords with an overlap score of 7 or more go on one post.
3. List all primary keywords and look for near duplicates. Merge, or separate them by intent and format.
4. Write a differentiation note for siblings, such as "this post covers setup; the sibling covers troubleshooting".

Fixing overlap on a site that already exists is covered under cannibalization in [keyword-research-and-clustering.md](keyword-research-and-clustering.md).

## Structured data for cluster pages

Use Article and BreadcrumbList on every page. The breadcrumb of a spoke runs home, pillar, spoke. A spoke can point at its pillar with isPartOf. An ItemList of the spokes on the pillar is valid schema.org but earns no rich result on an article page, so treat it as optional. Details and validation live in [structured-data.md](structured-data.md).

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://example.com/guide/espresso/brew-ratio/#article",
      "headline": "Espresso brew ratio explained",
      "author": { "@type": "Person", "name": "Jane Doe", "url": "https://example.com/authors/jane-doe" },
      "datePublished": "2026-03-02",
      "isPartOf": { "@id": "https://example.com/guide/espresso/" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "Home espresso guide", "item": "https://example.com/guide/espresso/" },
        { "@type": "ListItem", "position": 3, "name": "Brew ratio" }
      ]
    }
  ]
}
```

## The cluster plan record

Keep the plan in a file both people and tools can read, for example a JSON file with a Markdown summary next to it.

```json
{
  "seed_keyword": "home espresso",
  "created_at": "2026-03-01T09:00:00Z",
  "market": "en-US",
  "pillar": {
    "title": "Home espresso, the complete guide",
    "keyword": "home espresso",
    "volume": null,
    "volume_source": "not measured",
    "format": "complete guide",
    "word_floor": 3000,
    "url": "/guide/espresso/",
    "status": "planned"
  },
  "clusters": [
    {
      "name": "Brewing",
      "posts": [
        {
          "id": "cluster-0-post-0",
          "title": "Espresso brew ratio explained",
          "keyword": "espresso brew ratio",
          "secondary": ["espresso ratio chart", "espresso dose and yield"],
          "volume": null,
          "format": "explainer",
          "word_floor": 1400,
          "url": "/guide/espresso/brew-ratio/",
          "status": "planned",
          "differentiation": "Ratios only; grind size is the sibling post"
        }
      ]
    }
  ],
  "links": [
    { "from": "pillar", "to": "cluster-0-post-0", "type": "mandatory", "anchor": "espresso brew ratio" }
  ],
  "serp_matrix": { "keywords": ["home espresso", "espresso brew ratio"], "scores": [[10, 3], [3, 10]] },
  "scorecard": { "coverage": 0.0, "linkDensity": 0.0, "orphanPages": 0, "cannibalization": 0, "contentGaps": 0 }
}
```

The Markdown summary shows the overlap matrix, the cluster assignments, the format per post, the link list and the overlap check.

An optional visual map helps owners. If you embed the plan as JSON inside an HTML script block, serialize it as real JSON and escape every "<" as <, so a page title that contains "</script>" cannot break out of the block.

## Writing the cluster

### Order

1. The pillar first. Spokes need something to link up to.
2. Then spokes by demand, highest first, so the biggest pages start earning earliest.
3. Ties go by cluster order, then by post order within the cluster.

### Context to hand the writer for each post

Whether the writer is a person, another agent or a content skill, give each post the same block.

| Field | Why |
|---|---|
| Role, pillar or spoke | Sets breadth versus depth |
| Pillar title and URL | So the spoke can link up |
| Cluster name and position | For labeling and order |
| Primary and secondary keywords | The targets |
| Format | How-to, list, comparison and so on |
| Word floor | A guide, not a hard limit |
| Outgoing links with anchors | Links the post must contain |
| Placeholders for links to later posts | So nothing is forgotten |
| Differentiation note | What this post covers that its siblings do not |

If no writing tool is available, turn each block into a written brief with title and meta description, keywords, an H2 and H3 outline, the word floor, links with anchors, key points to cover, and the competing pages to beat. Save one brief per post. See [content-briefs.md](content-briefs.md).

### Links to posts that do not exist yet

When a post should link to a sibling that is not written yet, leave a marker at the right spot, for example an HTML comment such as `<!-- cluster-link:cluster-0-post-1 -->`. After each new post goes live:

1. Read the link list and find every written post that should link to the new one.
2. Replace its marker with a real sentence and link, such as "For the full method, see our guide to <a href="/guide/espresso/brew-ratio/">espresso brew ratio</a>."
3. If no marker exists, add a contextual link in the most relevant section.
4. Log every link added.

### Resuming an interrupted job

1. Read the plan and list the pages already written, matching by slug and by the primary keyword in the title or H1.
2. Mark those as written. Continue with the remaining planned posts in the same order.
3. Add the backward links between new and old posts.
4. If the pillar is missing but spokes exist, write the pillar next and link the spokes to it.
5. A spoke with less than half its word floor counts as unwritten.
6. If the plan changed since the last run, recheck it before continuing.

## Cluster scorecard

Run it after writing, and again on any later review.

| Metric | How to measure | Target |
|---|---|---|
| Coverage | Posts written divided by posts planned | 100 percent |
| Link density | Internal links in cluster posts divided by posts | 3 or more per post |
| Orphan pages | Posts with no internal link pointing in | 0 |
| Pillar connectivity | Spokes linking to the pillar, divided by spokes | 100 percent |
| Reverse pillar links | Spokes linked from the pillar, divided by spokes | 100 percent |
| Cross links | Recommended sibling links in place, divided by recommended | 80 percent or more |
| Overlap | Posts sharing a primary keyword | 0 |
| Images | Posts with at least one useful image | 90 percent or more |
| Gaps | Planned posts not written or incomplete | 0 |
| Length | Mean words against floors | Within about 10 percent |

Gates before calling the cluster done.

1. Every spoke links to the pillar.
2. The pillar links to every spoke.
3. Every post receives at least 3 internal links.
4. No two posts share a primary keyword.
5. No orphans.
6. Every post reaches at least 80 percent of its word floor, or the gap is explained by intent.

If any gate fails, mark it failed in the scorecard with the fix. Never pass a failing cluster quietly.

```markdown
# Cluster scorecard: home espresso

## Summary
- Posts: 9 of 11 written (82 percent)
- Internal links: 34 (3.8 per post)

## Metrics
| Metric | Result | Status |
|---|---|---|
| Coverage | 82 percent | Fail |
| Link density | 3.8 | Pass |

## Issues
- Two spokes in "Cleaning" not written. Write them next.

## Next steps
- Add the missing sibling links after the two posts go live.
```

## Common mistakes

- A pillar that is a thin list of links. It must stand on its own as the best overview.
- Spokes that repeat the pillar instead of going deeper.
- Linking only through a related posts widget.
- Publishing spokes before the pillar exists, leaving links with nowhere to go.
- Word floors treated as ranking rules.
- Forcing cross-cluster links that a reader would not click.

## Related

- [keyword-research-and-clustering.md](keyword-research-and-clustering.md) shares "keyword clustering". Where the clusters come from.
- [navigation-and-internal-links.md](navigation-and-internal-links.md) shares "internal link". Site-wide link rules.
- [site-architecture.md](site-architecture.md) shares "content architecture". Where the cluster sits in the site.
- [content-briefs.md](content-briefs.md) shares "cluster content". The brief per post.
- [structured-data.md](structured-data.md) shares "BreadcrumbList". Markup rules and validation.
- [strategy-and-planning.md](strategy-and-planning.md) shares "topical authority". Which clusters the strategy calls for.
