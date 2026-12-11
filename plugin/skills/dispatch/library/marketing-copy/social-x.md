# Growing on X

How X ranks posts, the rules that follow from it, a profile audit, what to study in strong accounts, the post types that grow an account, cadence by account size, and a phased growth plan.

Keywords: x twitter, twitter growth, x algorithm, for you feed, threads, quote posts, replies strategy, dwell time, profile audit, pinned post, posting cadence, x growth plan, 엑스 마케팅, 트위터 성장, X 알고리즘, 스레드 작성, 답글 전략, 팔로워 늘리기

## How ranking works

The company has published open-source versions of its ranking code, most recently by its AI affiliate. The release shows which signals are scored but not their weights, so rules below are marked verified (visible in the code structure) or reported (from secondary analysis, which ages fast). Check the current repository before trusting numbers.

1. Candidates come from accounts the viewer follows and from machine-retrieved posts across the platform, so you always compete for out-of-network reach.
2. Filters remove ineligible posts before scoring (too old, already seen, muted keywords, blocked or muted authors).
3. A model predicts a probability for each engagement type, about fifteen separate predictions rather than one quality score.
4. The score is a weighted sum. Predicted positive actions add, predicted negative actions (not interested, mute, block, report) subtract.
5. An author-diversity step decays repeated posts from the same author within one feed, so your own posts compete with each other.

The model learns from engagement histories with no hand-made quality features. You optimize for the behaviors it predicts, which are what a good story produces: staying to read, sending to a friend, following, joining the conversation.

Scored signals (verified). Like (the weakest lever), reply, repost, quote and the click through to the quoted post (two terms), opening the post, profile click, three separate share signals (share, share by private message, copy link), video quality view (only above a minimum duration), dwell time as both a threshold and continuous time, photo expand, follow author, and the negative signals.

## Ten rules

1. Open with a specific claim in the first eight or so words, since dwell is scored and a scroll-past kills it (reported).
2. Space original posts about an hour apart, since author diversity decays clustered posts (mechanism verified, interval reported).
3. Name your topic in the first ten or so words, so topic routing can place the post (reported).
4. Write for the private forward, not the like. Would someone send this to a friend? (structure verified)
5. Quote posts score twice, so quoting with added insight beats a plain repost (verified).
6. Write for the follow, so a stranger wants more (verified).
7. Make people curious enough to click the profile, which is scored, so keep a strong bio and pinned post (verified).
8. Name specific things. Specific nouns help routing, and muted-keyword filters remove generic bait phrases before scoring (verified).
9. Video must clear the minimum duration to earn video credit (about 8 seconds reported), with captions for silent viewing.
10. Stay present for the first 30 minutes and answer replies, since early reply chains compound (reported).

What kills reach. Muted keywords (spammy calls to action, rage-bait vocabulary), content that pattern-matches to what people block or mute (bait is a modeled negative), posting bursts, quick reposts of the same content. Practitioner sources also report penalties for links in the post body (put the link in the first reply), editing soon after posting, going offline right after posting, more than one or two hashtags, and tagging people who never engage (reported, unverified). These mechanics are X-specific, though hooking early, specificity and reply presence travel.

## Profile audit

- Bio. The value proposition first (who you help and how), a specific niche rather than "entrepreneur, thinker, builder", a proof element (title, metric, brand), a call to action or link, no hashtags.
- Pinned post. Exists, recent, shows your strongest work, has a clear call to action.
- Last 30 posts. Frequency (at least daily for growth), a mix of posts, threads, replies and quotes, a healthy share of replies (practitioners suggest about 30 percent of activity), and the engagement trend.

## Study strong accounts

Find five to ten accounts in your niche with strong engagement (search for high-engagement posts on your topic). For each, note posting frequency, content types, hook patterns, engagement, the three to five themes that get the most engagement, format mix, times of their best posts, and what triggers replies versus likes versus reposts. The general method is in [social-post-formats.md](social-post-formats.md).

## Post types by growth impact

1. Threads, the highest reach and follow conversion. Post 1 is a hook that stops the scroll in a few words. Post 2 sets context or the promise. Then one idea per post, each able to stand alone, three or four lines at most. The final post summarizes with an explicit call to action. Reply to post 1 restating the hook. Five to twelve posts tends to work. A weak post in the middle drags the thread.
2. Single posts for breadth. Observation ("[Thing] is underrated, here is why"), list ("10 tools I use daily"), contrarian, lesson ("I did X for [time], the biggest lesson"), framework ("[concept] in 30 seconds"). Short posts, often under about 200 characters, one idea, links in a reply, questions to draw replies.
3. Quote posts for authority. Add data the original missed, a counterpoint, or your experience. Never "this" or "so true".
4. Replies, the fastest path to visibility. Reply with real value to accounts two to ten times your size, early on big accounts. Your reply is content, so make it post-worthy.

Images often lift engagement over text alone, polls engage but rarely convert followers, and link posts reach least (reported).

## Cadence by account size (practitioner guidance)

| Followers | Posts a day | Threads a week | Replies a day |
|---|---|---|---|
| Under 1,000 | 2 to 3 | 1 to 2 | 10 to 20 |
| 1,000 to 10,000 | 3 to 5 | 2 to 3 | 5 to 15 |
| 10,000 to 50,000 | 3 to 7 | 2 to 4 | 5 to 10 |
| Over 50,000 | 2 to 5 | 1 to 3 | 5 to 10 |

Business audiences tend to be most active midweek, consumer audiences often on weekends. Test your own times.

## Growth plan

- Weeks 1 and 2. Fix the bio and pinned post, pick 20 accounts to engage with daily, reply 10 to 20 times a day with real value, post two or three single posts a day testing formats, publish one thread.
- Weeks 3 and 4. Review which formats won, double down on the top two, raise to three to five posts a day, two or three threads a week, and start daily quote posts.
- Month 2 on. Build three to five recurring series (for example a weekly framework post), repurpose threads into LinkedIn posts and newsletter content, build reply relationships with five to ten accounts your size, try live audio if relevant, and track follower growth and engagement monthly.

Pitfalls. Links in the body, a weak first post, inconsistent posting, only broadcasting (replies and engagement are half the growth), a generic bio, and copying formats from another niche without adapting.

## Related

- [social-post-formats.md](social-post-formats.md), thread templates, more thread and hook shapes.
- [social-build-in-public.md](social-build-in-public.md), build in public, posts from what shipped.
- [social-strategy.md](social-strategy.md), social strategy, where X fits in the mix.
- [social-analytics.md](social-analytics.md), engagement rate, measuring results.
