# Where customers talk in public

Source-by-source playbooks for mining customer language and pain from communities, review sites, social comments and job posts, with a tagging system and a table of how much each source deserves to be trusted.

Keywords: review mining, reddit research, g2 reviews, app store reviews, community research, social comments, job postings, audience research, search operators, source weighting, tagging, recency, 리뷰 분석, 커뮤니티 조사, 레딧 조사, 앱 리뷰, 댓글 분석, 출처 신뢰도, 오디언스 리서치

## When to open this

- You have no customer material in hand, but the audience talks in public.
- You need the exact words buyers use, the alternatives they compare, or the reasons they switch.
- Analysis of what you collect is in [research-customers.md](research-customers.md). Social listening as an ongoing program is in [social-listening.md](social-listening.md) and [../research/social-listening-pulse.md](../research/social-listening-pulse.md).

Start from where the ideal customer spends time, not where your product is discussed.

## Reddit

Find the communities.

- Search the web with `site:reddit.com "[job title] tools"` or `site:reddit.com "[problem] software"`.
- Use the platform's own community search with problem words.
- Note which communities show up in web results for the buyer's problems, and which ones competitors' customers mention in reviews.
- Typical business communities cover sales, marketing, entrepreneurs, startups, small business, programming, devops, web development, analytics, data engineering, paid search, email marketing, recruiting, HR, accounting and project management. Consumer communities are vertical (running, weight loss, personal finance, budgeting apps, note-taking tools, travel, parenting). Go to the hobby community, not the general one.

Search patterns.

```text
site:reddit.com/r/[community] "[keyword]"
site:reddit.com "[problem]" "recommend" OR "suggestion" OR "alternative"
site:reddit.com "[competitor]" "vs" OR "alternative" OR "switched"
```

High-signal posts. "What tools do you use for X" (alternatives and vocabulary). "Frustrated with [competitor], looking for alternatives" (pain and switching triggers). "How do you handle X" (workflow and workarounds). "Is [category] worth it" (objections and criteria). Complaint threads about competitors (gaps).

Extract the exact problem, the top-voted solutions, complaints about current tools in the comments, the specific words used, and whether votes show consensus or controversy. Web search with the site operator usually beats the native search. Archive search services help with older threads.

## Review sites for business software

Your own reviews, read in this order.

1. Three stars, the most honest. They stayed but something is missing.
2. One star, the failure modes. Separate product problems from support or onboarding problems.
3. Five stars, the love language and proof points.
4. Four stars, often a "the only thing I wish" hidden in praise.

Extract what they use it for (the job), what is hardest, what they compare it to ("coming from X"), and the industry and role in the reviewer profile.

Competitor reviews. Four-star reviews are the richest, customers who like the product but still complain. Many review sites ask "what do you like best", "what do you dislike" and "what problems are you solving", which map to their strengths, your openings and the job.

| For each competitor | Notes |
|---|---|
| Job to be done | Why they use it |
| Top praise | What they love that may be hard to match |
| Top complaint | What frustrates them |
| Switching context | What they moved from |
| Unmet need | "I wish it could" lines |

G2 and Capterra share this structure. Trustpilot leans consumer. Deal-site reviews help for small business and prosumer software.

## Founder and builder communities

- Indie Hackers. Question posts about the problem, milestone posts where founders list their stack, launch comment threads. Search `site:indiehackers.com "[problem]"`.
- Product Hunt. Discussion tabs on competing products. Questions are pre-sales concerns and objections, comments are early reactions, and "alternatives to X" lists show the market as users see it.
- Hacker News. Technical, skeptical buyers. Search `site:news.ycombinator.com "[competitor or category]"`, read "Ask HN best tools for X" and the skeptical comments on competitors' "Show HN" posts. Expect critiques of architecture and business model, strong views on subscription pricing, and first-principles objections you will not hear elsewhere.

## LinkedIn

- Posts by practitioners describing their workflow ("[role] at [company size]" plus a problem word). "We used to do X, now we do Y" stories. Recommendation requests, whose comments come from active buyers.
- Job posts. A job post admits a pain. Note required versus nice-to-have tools (stack and neighbors), the metrics and outcomes named, and how the role spends its time. Search `site:linkedin.com/jobs "[role]" "[tool or category]"`.

## YouTube

Look at tutorials for the problem, "best tools for X" roundups, competitor demos, honest reviews and "after six months" videos, and unboxing or setup videos for hardware. In comments, "does this work for X" shows edge cases, "I tried this but" shows failure points, "what about [competitor]" shows active evaluation, and timestamped questions show where the workflow confuses people. Review-video commenters are in the consideration phase.

## X

```text
"[competitor]" -filter:replies min_faves:10
"[problem]" "anyone know" OR "recommend" OR "alternative"
"[category] is broken" OR "frustrated with [category]"
```

Find live complaints about competitors, practitioners discussing their stack, and the voices the buyer follows (useful for distribution later). Operators change; check the current search syntax.

## Comparison posts and niche communities

- Search `"[competitor 1] vs [competitor 2]"` or `"best [category] software [year]"`. Read the comments, since readers of comparisons are evaluating. Their questions are ones your sales process must answer.
- Slack and Discord groups by industry, Facebook groups (still strong for small business, ecommerce, agencies, coaches, parenting, fitness, local services), paid communities on community platforms, Nextdoor for local services, Quora for decision anxiety and criteria.

## Consumer products

- App store reviews. Read one and two stars (failure, broken expectations), then three stars (honest tradeoffs), then five stars (love language). Extract the job ("I use this to"), the moment it stopped working, what they switched from, and emotional language. Sort by most recent for fresh signal, then by most critical for pain themes.
- Marketplace reviews for physical products. Three stars first.
- TikTok and Instagram. Search "[product] review" or "is [product] worth it", watch the top five to ten videos and read all comments. On Instagram, check tagged posts from real users, not the brand.

## Sorting a comment thread

Comments are short and mixed. Bucket them before clustering so a joke and a buying question do not land in one theme.

| Bucket | Looks like | Feeds |
|---|---|---|
| Questions | "Does this work with...?" | FAQ, unclear positioning |
| Objections | "Too expensive for what it does" | Objection handling, pricing page |
| Complaints | "Mine broke after a month" | Pain language, product feedback |
| Confusion | "Is this an app or a service?" | Message clarity |
| Requests | "Wish it did X" | Feature and content ideas |
| Buying intent | "Where can I get this?" | Demand signals, offers |
| Debate | Two sides arguing | Angles where the market disagrees |
| Praise | "This saved me hours" | Proof language |

Jokes and memes show the culture, not the need. Note them and move on. The most-liked comments are the most agreeable or funniest, not the most representative, so read past the top. Commenters are an audience, not a customer list. Use what they say in aggregate and do not collect who said it.

## Audience intelligence tools

Some tools aggregate clickstream, search and social data to show what an audience reads, watches, listens to, follows and searches (SparkToro is one example). Use them first to find where the audience spends time, then mine those places by hand for language and the reasons behind behavior.

| Data | Tells you | Use for |
|---|---|---|
| Top websites | Where they read | Content partnerships, guest posts |
| Top podcasts | What they hear | Guesting, sponsorships |
| Top video channels | What they watch | Video strategy, ad placements |
| Top communities | Where they discuss | Participation, community ads |
| Search terms | What they search | Content topics |
| Accounts followed | Who influences them | Creator partnerships, co-marketing |
| Demographics | Who they are | Personas, targeting |

Useful queries are "people who follow @competitor", "people who visit competitor.com", "people who often talk about [topic]", "people whose bio contains [title]", and your own domain compared with competitors'. Treat behavioral data as fairly strong, demographic data as medium (self-reported), and none of it as a substitute for qualitative research. Such tools often skew English-language and US-centric.

## Tag everything

| Tag | Meaning |
|---|---|
| pain | A problem or frustration |
| trigger | An event that started the search |
| outcome | What success looks like |
| language | An exact phrase worth using in copy |
| alternative | Another solution considered or used |
| objection | A reason to hesitate |
| competitor | Anything about a competing product |

Keep one running sheet with columns Source, Date, Quote, Tags, Notes. After 20 to 30 entries patterns appear. Quotes that recur across unrelated sources are the strongest findings.

## How much to trust each source

| Source | Strength | Bias to note |
|---|---|---|
| Unprompted customer interviews | Very high | Small sample, skews to engaged customers |
| Win and loss interviews | High | Recent memory, rationalizing |
| App store and review-site reviews | High | Skews to strong love or hate |
| Community posts | Medium to high | Skews technical, skeptical, vocal minority |
| Support tickets | Medium | Skews to problems, silent majority missing |
| Open survey answers | Medium | Primed by the question |
| Multiple-choice survey answers | Low to medium | Shaped by the options |
| Satisfaction survey comments | Medium | Tied to the score and the moment |
| Video comments | Medium | Engaged viewers, social performance |
| Audience intelligence data | Medium to high | Strong on what, weak on why |
| Job posts | Low to medium | Aspirational, not always current pain |

Lead each finding with its confidence.

```text
High confidence. Buyers feel buried by manual reporting. In 12 of 20 interviews,
4 community threads, and the top complaint in 3-star reviews. Same in small and mid-size accounts.

Medium confidence. Buyers compare us with spreadsheets more than with competitors.
6 interviews and 3 threads, not yet in reviews.

Low confidence. Large companies may have procurement worries. 2 interviewees
from 500+ staff companies. Needs more signal.
```

Recency. Data from the last 12 months is primary. 12 to 24 months, use with caution. Older than two years, background only. A theme that holds across old and new data is durable.

## Related

- [research-customers.md](research-customers.md), voice of customer, the extraction frame and synthesis.
- [research-interviews-surveys.md](research-interviews-surveys.md), sales safari, observing first, then asking.
- [social-listening.md](social-listening.md), social listening, an ongoing monitoring program.
- [competitors-profiling.md](competitors-profiling.md), competitor reviews, building a competitor profile.
- [../research/source-evaluation.md](../research/source-evaluation.md), source weighting, judging any source.
- [../research/customer-voice.md](../research/customer-voice.md), customer quotes, pulling quotes from your own calls and email.
