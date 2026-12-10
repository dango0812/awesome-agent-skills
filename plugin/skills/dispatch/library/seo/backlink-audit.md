# Backlink audit

How to audit a site's link profile: overview, anchor text, referring domain quality, risky links, pages that attract links, competitor gaps, new and lost links, checking that known links still exist, and a health score that refuses to invent numbers when data is thin.

Keywords: backlink audit, backlink analysis, link profile, referring domains, anchor text distribution, toxic links, spam links, link gap, competitor backlinks, lost backlinks, link velocity, link verification, disavow, backlink health score, 백링크 감사, 백링크 분석, 참조 도메인, 앵커 텍스트, 스팸 링크, 링크 갭, 경쟁사 백링크, 링크 검증

## When to open this file

For "check my backlinks", link gap work before outreach, sudden link changes, or a suspected link problem. Where the data comes from is in [backlink-data-sources.md](backlink-data-sources.md); the rules on paid links and disavow in [link-spam-policy-and-paid-links.md](link-spam-policy-and-paid-links.md); earning links in [link-building-and-digital-pr.md](link-building-and-digital-pr.md).

## Defaults when nobody can be asked

- Use every source available, label each figure with its source, and say which sections could not be assessed.
- Never produce a number you did not measure. With domain-level data only, report "not assessed" instead of a score.
- A link that cannot be confirmed is "unverified", not "lost".
- Disavow is not recommended without a manual action or clear evidence of bought or created spam links.

## Seven sections

1. Profile overview. Total links, referring domains, follow share and trend. Rough reading (heuristics):

| Measure | Good | Watch | Concern |
|---|---|---|---|
| Referring domains | Over 100 | 20 to 100 | Under 20 |
| Followed share | Over 60 percent | 40 to 60 | Under 40 |
| Concentration | No domain over 5 percent of links | One over 10 | One over 25 |
| Trend | Growing or stable | Slow decline | Falling over 20 percent a quarter |

   Referring domain count matters more than raw link count; the strongest 50 to 100 domains usually carry most of the value. Small sites can be healthy with few links.

2. Anchor text. Typical healthy shares, as practitioner heuristics (Google publishes none): brand 30 to 50 percent, bare URLs 15 to 25, generic ("click here") 10 to 20, exact-match keyword 3 to 10, partial match 5 to 15, natural long phrases 5 to 15. Review when exact match passes about 15 percent or brand falls under about 15. By industry, local services skew more to brand (45 to 60 percent) and publishers more to bare URLs (20 to 30).

3. Referring domain quality. Topic relevance, real traffic, country mix against the target market (a large share from unrelated countries can signal a network), a spread across authority levels, and follow or nofollow per domain. Top-level domains carry no special weight in Google; a `.edu` link is worth what that page is worth.

4. Risky links. Patterns to flag:

| Level | Patterns |
|---|---|
| Very likely spam | Pages with thousands of outbound links; domains with nothing indexed; brand-new domains with mass outbound links; the same exact-match anchor from many unrelated domains; doorway or keyword-stuffed pages; hacked pages (pharma or casino injections); known link networks; sitewide footer or sidebar links from unrelated sites; spun or generated articles; domains under manual action |
| Review by hand | Domains that are mostly outbound links; language mismatch; expired domains repurposed for links; pages with over 50 outbound links; parked sites with no traffic; reciprocal patterns across many domains; thin free-hosted blogs; article directories; guest post networks; unrelated niches |
| Monitor | Social bookmarking at scale; forum profile links; press release syndication; coupon aggregators; generic directories; hidden anchor text; cloaked pages; thin affiliate sites; comment links; nofollow-only domains |

   Remember Google ignores most of these on its own. Report them as risk to watch, and recommend action only for links the site created or paid for, or under a manual action (see [link-spam-policy-and-paid-links.md](link-spam-policy-and-paid-links.md)).

5. Pages that attract links. Which pages earn the most and the best links, pages with none (candidates for internal links), and pages returning 404 that still have links: redirect those to the closest live page to reclaim them.

6. Competitor gap. Compare referring domains page against page, not domain against domain: the target page against the three to five pages that outrank it. Domains linking to competitors but not to you are prospects; domains linking to two or more competitors are the warmest. Domains linking to both confirm relationships; domains linking only to you are an advantage. List the top 20 prospects with relevance and authority. If competing pages have similar link counts and still win, the gap is content or intent, not links (see [rankings-push.md](rankings-push.md)).

7. New and lost links. Needs a source that tracks history (a paid backlink index). Red flags: a sudden spike of new links (possible negative SEO or a viral mention), many links lost at once (site problems, content removed), or no new links for three months or more.

| Pattern | Possible meaning | Action |
|---|---|---|
| Ten times the normal new links in a week | Negative SEO or a viral mention | Look at the sources; usually do nothing unless a manual action appears |
| Half the links lost in a month | Removed content, a migration error, a network dropped | Check redirects and the manual actions report |
| No new links for three months | Content attracts no links | Review content and outreach |
| All new links from one country or one top-level domain | Coordinated building | Find the source |

## Checking known links

To confirm a list of known links still exists, fetch each source page politely (about one request per second per domain) and classify:

| Result | Meaning |
|---|---|
| Verified | The link to the target is in the page; read its `rel` and any page-level robots nofollow before calling it followed |
| Link removed | The page loads but has no link to the target |
| Possibly script-built | The page renders with scripts; the link may exist. Unconfirmed, not removed |
| Lost | The source page returns 404 or 410 |
| Server error | 5xx; recheck later, never call it lost |
| Moved | The page redirects elsewhere; check the final page and update the stored URL |
| Not checked | Blocked, timed out, 403 or 429; say "could not check" |

A page with a robots `nofollow` meta tag or `X-Robots-Tag` makes every link on it nofollow, whatever the link's own `rel`. Social platform pages are usually script-built; mark them unverified rather than removed. Also flag reciprocal links: if the site links back to a linking domain as part of an exchange.

## Health score

Score out of 100 only when enough is measured. Factors (our heuristic weights): referring domain count 20, domain quality spread 20, anchor naturalness 15, risky link share 20, link trend 10, follow share 5, geographic fit 10.

- Weight each factor by the confidence of its source (a commercial index above a free API above domain-level graph data) and redistribute the weight of factors without data.
- With fewer than four of the seven factors measured, show "Insufficient data (N of 7 factors)" and the individual factors you do have. Never show a total.
- With only domain-level graph data, show no score of any kind, only the rank and presence signals labelled low confidence.
- Before delivering, check that every figure has a source label, that "not found" distinguishes not crawled, below threshold and error, that script-built pages are not reported as lost links, and that counts in the summary match the detailed lists.

## Report shape

```text
Backlink audit: [domain]
Health score: NN out of 100, or Insufficient data (N of 7)
| Section | Status | Score | Source and confidence |
Critical issues (now)
High priority (this month)
Medium (ongoing)
Top 10 link opportunities from the gap
Sources used, their freshness, and what was not assessed
```

## Related

- [backlink-data-sources.md](backlink-data-sources.md) shares "backlink data". Where each figure comes from.
- [link-spam-policy-and-paid-links.md](link-spam-policy-and-paid-links.md) shares "toxic links". What to do about risky links.
- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "link gap". Turning prospects into links.
- [rankings-push.md](rankings-push.md) shares "competitor gap". When the gap is not links.
- [audit-procedure.md](audit-procedure.md) shares "audit". Where links sit in a full audit.
