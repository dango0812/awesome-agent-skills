# Link spam policy and paid links

What Google counts as link spam, which paid placements are allowed and how to mark them, how to vet a site or vendor before money changes hands, and what to do about manual actions, bought links, "toxic" scores and disavow files.

Keywords: link spam, paid links, sponsored links, rel sponsored, rel nofollow, rel ugc, link schemes, guest post links, link exchanges, private blog network, pbn, niche edits, link vendors, manual action, reconsideration request, disavow, negative seo, site reputation abuse, 링크 스팸, 유료 링크, 링크 구매, 스폰서 링크, 수동 조치, 디스어보우, 네거티브 SEO

## When to open this file

Before recommending any tactic that involves paying, swapping or placing links, and when a profile shows a manual action or a history of bought links. Earning links is in [link-building-and-digital-pr.md](link-building-and-digital-pr.md); auditing a profile in [backlink-audit.md](backlink-audit.md). Google's spam policies change; recheck the current text before advising on a borderline case.

## What Google says

Google defines link spam as links made mainly to manipulate rankings. Its named examples:

- buying or selling links that pass ranking credit, including swapping goods or services for links and sending free products in exchange for a linked post;
- excessive link exchanges and partner pages made only for cross-linking;
- automated programs or services that create links;
- text ads or text links that do not block ranking credit;
- advertorials or native ads with paid links that pass ranking credit;
- links with optimised anchor text in articles, guest posts or press releases distributed on other sites.

Buying links for advertising or sponsorship is normal and allowed when the links carry `rel="sponsored"` (or `rel="nofollow"`). Use `rel="ugc"` for user content such as comments and forum posts. These are hints Google may use, and a link can carry several values (`rel="sponsored nofollow"`).

Two neighbouring policies: site reputation abuse (third-party content placed on a strong site mainly to borrow its ranking power, such as paid "partner content" built to rank a commercial page) and expired domain abuse (buying old domains to reuse their links). See [ai-writing-and-readability.md](ai-writing-and-readability.md#spam-policies-that-touch-content).

Google says it neutralises most spammy links algorithmically (its spam-fighting systems ignore rather than count them), so the usual cost of a bought link is wasted money; a large or obvious pattern can still bring a manual action.

## Paid placements

| Placement | Within policy? | What to tell the owner |
|---|---|---|
| Sponsored listing in a directory or "best X" list | Yes | Needs a `sponsored` or `nofollow` link and visible disclosure |
| Newsletter or podcast sponsorship | Yes | Disclose it; links in email do not pass ranking credit anyway |
| Free product sent for review | Yes | The reviewer marks the link and discloses the relationship (endorsement rules such as the FTC's apply in the United States) |
| Paid guest post with a followed link | No | Named as link spam; the owner decides; run the site checks below |
| Paid insertion into an existing article | No | Same; also check the sentence fits and the page is on topic |
| Rented link, paid monthly | No | Same; any effect ends when payment stops |
| Sitewide or footer link package | No | The easiest pattern to detect; highest risk |
| Private blog network links | No | Do not use |

A sponsored placement can still be worth buying for referral traffic and visibility in AI answers, which read the page whatever the link attribute. Judge it on audience and citation value and never promise a ranking lift.

## If the owner decides to buy followed links anyway

State the rule and the risk once: a paid followed link is outside Google's policy, Google may ignore it, and a large pattern can bring a manual action. Then help them buy carefully, checking each publishing site (on a marketplace every site is separate):

1. Topic fit: the site and page cover the subject. Off-topic links are the clearest sign of purchase.
2. Real audience: organic traffic steady or growing in a third-party estimate. Flat or falling traffic on a site publishing daily means the articles are the product.
3. Outbound links: recent posts linking to unrelated casinos, loans or supplements mean the site sells to anyone.
4. The page: indexed, visited, and the new sentence reads naturally.
5. Anchor text: brand or plain words. Exact-match keyword anchors are the named pattern.
6. Volume and pace: a few relevant placements over time, not dozens in a week from similar sites.
7. A record: URL, price, date and link attribute for every placement, so links can be marked or removed later.

Measure on the target page's rankings and traffic, never on the count of links bought.

## Vetting a link vendor

- Sells followed links priced per link or by authority score? That is selling ranking credit; say so.
- Can they show real placements on sites with their own audience and named authors? A list of sites that publish anything for a fee is a network.
- Do their sites sell to everyone (a "write for us" page on every topic, unrelated outbound links, falling traffic)?
- Do they let you pick exact-match anchors on guest posts? That is the named pattern.
- Do they report only link counts and authority scores, never rankings or traffic? Then the links are the product.

Agencies that sell the work itself (content, digital PR, outreach on your behalf, placements they cannot guarantee) stay within policy.

## When the profile already has problems

- Manual action in Search Console (Security and Manual Actions): remove or mark the links you control or paid for, document what you could not remove, then file a reconsideration request explaining what happened and what changed.
- No manual action but a history of bought links: stop buying, ask for removal or a `sponsored` attribute where you have a contact, and shift to earning links.
- Disavow: Google recommends its disavow tool only when there is a manual action, or many paid or spammy links you created that are likely to cause one. Do not disavow because a tool scores links as "toxic"; toxicity scores are vendor heuristics, not Google signals, and disavowing good links can hurt.
- Negative SEO worries: random spammy links pointing at a site are common and usually ignored. Watch for a manual action rather than reacting to each one.

Disavow file format (plain text, UTF-8, uploaded per property in Search Console):

```text
# Paid links bought in 2024 that could not be removed. Contacted 2026-03-02, no reply.
domain:spam-network-example.com
https://example-blog.net/sponsored-post-with-followed-link/
```

## Disclosure in advice

When a recommendation involves paying a site, creator or vendor, say so plainly, name the requirements (link attribute and audience disclosure), offer more than one option, and say when a vendor has a commercial relationship with whoever recommends it.

## Related

- [link-building-and-digital-pr.md](link-building-and-digital-pr.md) shares "link building". Earning links within policy.
- [backlink-audit.md](backlink-audit.md) shares "disavow". Auditing the existing profile.
- [ai-writing-and-readability.md](ai-writing-and-readability.md) shares "spam policies". Content-side spam policies.
- [directory-submissions.md](directory-submissions.md) shares "sponsored listing". Paid directory listings.
- [traffic-drops-and-recovery.md](traffic-drops-and-recovery.md) shares "manual action". Diagnosing drops after a penalty.
