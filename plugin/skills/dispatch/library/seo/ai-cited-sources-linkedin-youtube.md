# LinkedIn and YouTube as AI-cited sources

How to make LinkedIn posts, articles and company pages and YouTube videos get cited in AI answers: which surface each engine cites, crawler access, what the citable content has in common, durability, risks, and publishing checklists.

Keywords: linkedin ai citations, linkedin articles, linkedin posts, linkedin company page, youtube ai citations, video transcript, captions, chapters, video description, pinned comment, third-party surfaces, ai search visibility, 링크드인, 링크드인 게시물, 유튜브, 유튜브 AI 인용, 자막, 챕터, 영상 설명, 외부 채널

## When to open this file

When planning third-party content for AI visibility, especially for business and how-to topics. Which sources engines cite overall is in [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md#read-the-citation-mix-before-choosing-channels); per-engine behaviour in [ai-search-platforms.md](ai-search-platforms.md); LinkedIn as a marketing channel in the `marketing-copy` card ([LinkedIn strategy](../marketing-copy/linkedin-strategy.md)); video SEO on your own site in [images-and-video.md](images-and-video.md#video).

All figures below are dated vendor snapshots from 2026 (unverified); the mix moved sharply during that year. Check your own prompts.

## LinkedIn

### Which surface, which engine

| Engine | What it cites from LinkedIn (2026 snapshots) |
|---|---|
| ChatGPT | Shifted from long-form articles (`/pulse/`) to feed posts (`/posts/`) over 2026; LinkedIn citations overall fell after a mid-August retrieval change that also hit Reddit |
| Perplexity | The largest raw count of LinkedIn citations in several samples, company pages the biggest share (by share of answers citing LinkedIn at all, it ranked lower; the measure matters) |
| Copilot | Heavy and rising; articles and posts both appear |
| Google AI Overviews and AI Mode | Posts, articles and company pages |
| Gemini | Almost never cites LinkedIn; do not count on it there |
| Claude | Its search crawler is allowed on LinkedIn content; little citation data |

So: publish both feed posts (for ChatGPT) and long-form articles (for Perplexity, Copilot and Google), keep the company page complete as well as people's profiles, and skip LinkedIn's collaborative articles (`/advice/`), which are now rarely cited.

### Crawler access

LinkedIn's robots.txt (as checked by the source in October 2026) allowed Googlebot, Bingbot, OAI-SearchBot and Claude-SearchBot on articles, posts, profiles and company pages, and blocked GPTBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended and CCBot. So ChatGPT and Claude can cite LinkedIn from their search indexes but their on-demand fetchers cannot read it, and Perplexity cites it heavily through some other index. Recheck the live file.

LinkedIn appears to `noindex` some articles from low-follower or low-engagement accounts, for crawlers only, so the author never sees it (a small test). Check both the robots meta tag and the `X-Robots-Tag` header per crawler:

```bash
URL=https://www.linkedin.com/pulse/your-article-slug
for UA in Googlebot bingbot OAI-SearchBot; do
  echo "== $UA"
  curl -sIL -A "$UA" "$URL" | grep -iE '^(HTTP/|x-robots-tag)'
  curl -sL -A "$UA" "$URL" | grep -ioE '<meta[^>]+name="(robots|googlebot|bingbot)"[^>]*>'
done
```

A `noindex` for a crawler means that engine's index probably lacks the article; no tag is not proof of indexing, so confirm with a `site:` search.

### What citable LinkedIn content has in common

Independent studies:

- Engagement barely matters: the median cited post had 15 to 25 reactions, and 100 reactions were cited about as often as 10,000.
- Follower count matters little: authors under 500 followers get cited, and about half of citations come from authors under 10,000.
- About 95 percent of cited posts are original, not reshared.
- Most cited posts teach something.
- About three quarters of cited authors posted five or more times in the previous four weeks.
- Cited articles are mostly 500 to 2,000 words; cited posts 50 to 300 words.
- About half of cited content is under three months old.

A vendor model of about 4,000 posts (ChatGPT only, directional): technical detail, named entities (tools, companies, people) and a niche topic raised citation; Unicode bold or italic text and "link in comments" lowered the post's own citations, though a link in comments may help the linked page get cited, a trade-off to choose deliberately.

LinkedIn's own guidance (2026) suggests articles of 800 to 1,200 words, posts of 200 to 300 words, two or three posts a week; its claims that large follower counts and many comments help are not supported by the independent data.

Mechanics: a post's first words become its URL slug, so put the target phrase first; structure articles like blog posts with clear headings, an early direct answer, specific numbers and names.

### Durability and risks

- Citations can last for specific, low-competition prompts (one writer's niche articles were cited in most of 28 tracked runs over about 20 weeks, anecdote), but platform-wide shares swing: one fixed-prompt study saw LinkedIn's share of answers fall by about two thirds over five months while others saw it rise on Perplexity. Track per engine and do not put all off-site effort into LinkedIn.
- No canonical control: LinkedIn sets its own canonical, so republishing a blog post in full competes with your own page. Publish on your site first, then post an adapted version or a summary linking back.
- You do not own it: LinkedIn decides indexing and formats, and by default uses members' content (in the United States) to train its and Microsoft's models.

Checklist: posts and articles both in the mix per target engine; company page complete and consistent with the about page; target phrase first in posts; original, specific, technical content with named entities and no Unicode styling; link placement chosen on purpose; articles checked for crawler `noindex`; own-site version published first; citations tracked per engine monthly.

## YouTube

Google AI Overviews and Gemini cite YouTube heavily, and ChatGPT and Perplexity draw on it for how-to questions. Models do not watch the video; they read the text around it: title, transcript, captions, chapters, description and comments. A plain video with a clean text layer beats a beautiful one that crawlers cannot read.

In order of leverage:

1. Transcript. Answer questions in complete, quotable sentences ("The five steps to create an SOP are..."). Outline key answers before recording so each core question gets one clear spoken answer. Say important terms aloud (product, category, entities); words only on a slide may never be seen.
2. Accurate captions. Auto-captions mishear product names and lack punctuation, and that is what models read. Upload cleaned captions or correct the automatic ones; the cheapest fix on the list.
3. A question-shaped title. "How to Create SOPs That Scale Your Business" beats a clever title; front-load the task, keep branding for the channel.
4. Chapters with timestamps, titled by the sub-questions people ask. Each is another labelled, quotable claim.
5. A structured description restating the key points as text: a short summary, a bulleted list of what is covered, then links.
6. A pinned comment with the core answer in numbered steps and the key links.
7. Thumbnail and engagement. Models do not read them, but they drive YouTube ranking, which feeds what AI systems surface. The thumbnail earns the click; the text layer earns the citation.

Checklist: task-shaped title matching a real query; key answers spoken as complete statements; captions uploaded or corrected with names spelled right; chapters titled by sub-question; description with a bulleted breakdown; pinned summary comment; brand, category and product both spoken and written.

Field notes (2026, anecdotal): an eight-day-old video with under 100 views was the first source in Google's AI Overview for a competitive software query, so fresh, well-labelled videos on head terms are worth testing; publish product demos publicly with category-first titles rather than behind a form; sponsored creator videos are expensive and hard to attribute, so budget them only with an attribution plan (see [ai-referral-attribution.md](ai-referral-attribution.md)).

The same logic applies to podcasts: episodes are transcribed and show notes published, so podcast guesting is earned media that compounds in AI answers.

Research which videos rank for a topic with the YouTube Data API (see [images-and-video.md](images-and-video.md#video)).

## Related

- [ai-brand-positioning-and-citations.md](ai-brand-positioning-and-citations.md) shares "citation mix". Choosing channels by what engines cite.
- [ai-search-platforms.md](ai-search-platforms.md) shares "LinkedIn". Engine-by-engine source behaviour.
- [images-and-video.md](images-and-video.md) shares "youtube". Video SEO and YouTube data.
- [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md) shares "robots.txt". AI crawler names and access rules.
- [LinkedIn strategy](../marketing-copy/linkedin-strategy.md) shares "linkedin posts". Running LinkedIn as a channel.
