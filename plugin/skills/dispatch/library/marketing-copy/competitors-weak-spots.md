# Competitor weak spots and going inside

Find where a competitor is losing (complaints, abandoned search, ignored markets) and see its real funnel by signing up, watching its emails, testing its paywall and cancel flow, and buying from it, always with approval and under the user's real identity.

Keywords: weak spots, review mining, complaint themes, switched from, alternative to, going inside, sign up teardown, email sequence log, cancel flow, demo teardown, funnel hack, money path, swipe file, urgency check, 경쟁사 약점, 리뷰 분석, 불만 테마, 퍼널 해킹, 가입 분석, 스와이프 파일

## Part 1. Where they are weak

Copying what worked is half a teardown. The other half is where the target loses. What its customers complain about, what it stopped doing, and which buyers it ignores. Those gaps let the user win without outspending it.

### Sources

| Weakness | Where to find it |
|---|---|
| What customers hate | One and two star reviews on app stores and software review sites, exported to `date,rating,title,text`. Reddit and Hacker News searches such as `site:reddit.com "company" (slow OR expensive OR switched OR alternative)`. In regulated industries, consumer complaint databases, licensing boards, the Better Business Bureau |
| Why people leave | "Switched from X", "X alternative", "migrate from X" posts, migration guides, competitors' import tools |
| Where support breaks | Response time to a support question, chat bot dead ends, cancel flow length (going inside, with approval) |
| Price pain | Price rises in archived pricing pages, price complaints, removed plans |
| Search they gave up | Page families that shrank or vanished, keywords where their rank fell |
| Markets they left or ignore | Locales dropped from the sitemap, countries with no jobs or pages, segments with no landing page |
| Slowing product | A changelog cadence that dropped, a shrinking share of engineering roles against an archived careers page |
| Weak AI answers | Prompts where they are missing, named after the user, or described wrongly |
| Unhappy partners | Low-rated integration listings, partners who removed them |

### Mining complaints

1. Pull reviews from at least two sources, newest first, and note each source's date range.
2. Find complaint terms, the words and phrases that appear in a larger share of one and two star reviews than four and five star ones. Track the low-star share by month to see if it is rising. A spreadsheet or short script does this.
3. Read the recent low reviews in full and group them into themes in your own words (price, missing feature, bugs after an update, support, billing, onboarding, performance).
4. For each theme record the count, share of low reviews, first month it appears, and two short quotes with links.
5. Check whether a rise lines up with a dated move (price change, redesign, big release). Log the spike as a move of kind review-spike.

A theme needs at least five low reviews from more than one month to count. One loud thread is an anecdote.

### Reading the pattern

- Complaints about a recent change (redesign, price rise, removed free plan) are the most usable, since those customers are still deciding whether to leave.
- Complaints that never change (slow support for three years) are structural. The target has chosen not to fix them, so the angle lasts.
- Complaints that come with growth (outages, support waits) can mean the target is winning. Read them against the traffic curve first.
- Praise inside low reviews ("love it, but the price doubled") shows what not to attack.
- Who complains matters more than how many. Complaints from the user's segment outweigh the rest.

### Turning weak spots into plays

| Weak spot | Play | Topic |
|---|---|---|
| A complaint theme the user solves | "Alternative to X for [the complaining segment]" page with the specific difference | [competitors-comparison-pages.md](competitors-comparison-pages.md) |
| Price pain after a rise | A switching offer or migration help for their tier | [offers-design.md](offers-design.md), [pricing-strategy.md](pricing-strategy.md) |
| Leaving over a missing feature | Positioning that leads with that feature | [positioning-messaging.md](positioning-messaging.md), [copy-frameworks.md](copy-frameworks.md) |
| Searches on "[brand] alternative" and "[brand] [problem]" | Search ads and comparison pages on those queries, within trademark rules | [ads-google-search.md](ads-google-search.md) |
| Support or onboarding complaints | Onboarding and support promises in the funnel, then proof in reviews | [cro-onboarding.md](cro-onboarding.md), [cro-page.md](cro-page.md) |
| Search families they abandoned | Build the family they dropped if demand remains | `seo`, [content-strategy.md](content-strategy.md) |
| Markets they left | Localized pages or campaigns | [positioning-international-gtm.md](positioning-international-gtm.md), [launch-strategy.md](launch-strategy.md) |
| Weak or wrong AI answers | Content answering those prompts with the user's evidence | `seo` |
| Objections the target cannot answer | A battlecard | [competitors-battlecards.md](competitors-battlecards.md) |
| Their customers' own words | Interview and survey prompts in those words | [research-interviews-surveys.md](research-interviews-surveys.md) |

### Rules for using weak spots

- Attack the gap, not the company. Write about what the user does better, with evidence. Never present their customers' complaints as the user's findings.
- Every comparative claim must be true, current and provable. Comparative advertising is lawful in the US and the EU only when accurate and not misleading. Date each claim, keep the source, and check with counsel before naming a competitor in paid ads.
- Bidding on a competitor's brand is allowed in many markets, but their trademark in ad text often is not. Check each platform's trademark policy.
- Quote reviews without the reviewer's name or handle, and never contact reviewers because of a complaint.
- Recheck before publishing. Last year's weakness may be fixed. Pull reviews and pricing again before any page or ad goes live.

## Part 2. Going inside the product

Signing up, watching emails, testing upgrade and cancel flows, booking a demo and questioning the chat bot show what public pages never do. How the company activates, converts, sells and saves customers.

### Rules

Each action faces outward. Confirm with the user before every sign-up, demo booking, chat conversation and cancellation. Approval for one does not cover the next. Headless with no approval, skip this stage and say so.

- Real identity only. The user's real name, company and an address on the user's domain. No invented personas or borrowed identities. The competitor will see who signed up, so make sure the user is fine with that.
- Read the terms first. Some terms bar competitors from signing up or using the product for research. If so, tell the user and let them decide. Do not work around it.
- No payment without explicit approval, with the amount and a reminder to cancel. Prefer free plans and trials.
- Book a demo only if the user will say who they are when asked. Never claim a budget you do not have.
- No downloading other customers' data, no security testing, no scraping inside the app, no sharing logins.
- Stop if the company asks you to or closes the account.

### Setup

A real browser the agent can drive and screenshot, with a clean profile so retargeting starts from zero. A dedicated inbox on the user's domain (for example `research@` or a labeled alias), used only for this. A folder with screenshots, `emails.csv` and notes.

### Sign-up and onboarding

Screenshot every screen from landing page to first result, and record these.

| What | Why |
|---|---|
| Sign-up options (single sign-on, email, magic link) and fields | Friction, and what they use to qualify |
| Card required, trial length and limits | The conversion model |
| Onboarding questions (role, team size) | How they segment and what each segment likely sees |
| Template, sample data or blank start | How they reach a first result |
| Steps and minutes to first result | Time to value, the number to beat |
| Checklists, tooltips, empty states, nudges | The activation playbook |
| Invite prompts | When they push the team loop |
| Upgrade prompts in the first session | How early they ask for money |

Compare against [cro-signup.md](cro-signup.md) and [cro-onboarding.md](cro-onboarding.md).

### The email sequence

Leave the account alone and log every email for 30 to 60 days with `received_at,day,from,subject,preview,type,cta,offer,link`. Types are welcome, onboarding tip, feature, social proof, inactive nudge, trial ending, upgrade offer, win-back, newsletter, sales outreach. Day counts from sign-up, and the pattern of days is the design. With approval, a second account that starts setup but does not finish shows the behavior-triggered branch. Note which emails come from a person and whether replies reach a human. Deliver the teardown on time with the sequence marked pending, and agree how the rest is collected (a rerun on a set date or the user forwarding the inbox). Design work goes to [lifecycle-email-sequences.md](lifecycle-email-sequences.md).

### Upgrade and paywall

Without paying, hit the usage cap, try a paid feature, open the upgrade screen. Capture the paywall copy, the plan it pushes, any discount, whether the shown price differs from the pricing page (a test or geo pricing), and the annual or monthly framing and default. Compare with [cro-paywalls.md](cro-paywalls.md).

### The cancel flow

On a trial or free plan, start a cancellation or downgrade and capture every step (survey, save offers such as discounts, pauses, downgrades, confirmation). Stop before final confirmation if emails are still being watched, then cancel at the end. Compare with [lifecycle-cancel-flows.md](lifecycle-cancel-flows.md).

### The sales process

With an approved demo under the user's name, record the booking tool and form questions, routing (instant calendar or "we will be in touch"), speed to first response, pre-call emails and materials, the order of features and the story and proof in the demo, pricing and discounting, and the follow-up cadence. Never record a call without the other side's consent. Take notes instead. Turn findings into the user's demo with [sales-enablement.md](sales-enablement.md).

### Chat and support probe

In the user's real name, ask what buyers ask. How are you different from [the user's company] and from the other big competitor? Why pick you over [category alternative]? What does the free plan include? Do you discount? Bots often repeat the positioning script and objection handling word for word. Record answers verbatim with screenshots, marked Observed.

### Logging

Name screenshots `NN-stage-what.png` so they sort into a storyboard. Every finding links its screenshot or email row. Blur or crop staff names and other customers' data before sharing.

## Part 3. Funnel hack

Buy from the target as a customer would and map every step from the first ad to the last follow-up. All the going-inside rules apply.

### Before buying

- Agree a budget with the user first (total, products, whether to take upsells). Every purchase needs an explicit yes with the amount.
- Buy to keep. Refund only under the seller's published policy for a real reason.
- Use the user's payment method and name. No cards in made-up names.
- Do not exploit pricing bugs or stacking mistakes. Note them and move on.
- Enter as a real buyer would (an active ad, a lead magnet or the homepage) and record which, since funnels differ by entry.

### Map the money path

Record each step in `steps.csv` with `step,url,screenshot,offer,price,anchor_price,cta,timer_or_scarcity,notes`.

| Step | Capture |
|---|---|
| Ad | Hook, offer, exact landing page with its `UTM` parameters |
| Landing page | Headline, offer stack, proof, guarantee, `CTA`, speed |
| Opt-in | Fields, lead magnet, consent wording, text message opt-in |
| Thank-you page | The immediate next offer, often a low-price first purchase |
| Checkout | Order bump, payment options (express wallets, buy now pay later), free shipping threshold, subscribe and save, trust badges |
| Upsells and downsells | Each one-time offer after checkout, its price, what happens on decline |
| Confirmation | Post-purchase offers, referral prompt, account creation |
| Follow-up | Every email and text for 30 days |

Side paths. Abandoned cart (add, enter email, leave, then log messages, timing and whether the discount grows). Abandoned opt-in (stop a quiz halfway if it captures email early). Popups (trigger, offer, whether it changes on a second visit). Webinar funnels (registration, reminders, replay page, the minute the pitch starts, offer, deadline). Quiz funnels (every question, branches, each result page and its offer).

### Check the urgency

Open each countdown, "only N left" and "ends tonight" message in two clean sessions a few hours apart and again after the stated deadline. Record exactly what you saw as Observed ("the timer restarted in a new session", "the count stayed at 7 for three days"). Whether scarcity is staged is Inferred, since a count that never moves can mean no sales and a restarting timer can be a disclosed per-visitor offer. Never copy urgency as if it is what converts. False scarcity runs into the US Federal Trade Commission's rules on deceptive practices ([offers-scarcity-urgency.md](offers-scarcity-urgency.md)).

### Find their tests

- Client-side testing tools appear in page source, and some expose readable experiment names in their configs (names like `pricing_annual_default_v3` hint at what is tested, though a named test may be paused or finished).
- Load the landing page, pricing page and checkout in three or four fresh sessions. Different headlines, prices or bumps suggest a live test or personalization, labeled Inferred, with a screenshot of each.
- Change `?keyword=`, `?utm_term=` or `?q=` on an ad landing page to see if the headline matches the query.
- Compare prices by country if the browser supports country routing.

### Read their paid search

| Query | What it shows |
|---|---|
| Their brand | Whether they protect it and who bids on it |
| Your brand | Whether they bid on you, and their copy against you |
| Other competitors | Whom they treat as rivals |
| Category terms ("best X", "X software", "X near me") | Copy and pages they pay for |
| "[their brand] alternative", "[their brand] pricing" | How they defend their own funnel |

Record ad copy and landing page for each, dated. Conquest findings go to [ads-google-search.md](ads-google-search.md) and [competitors-comparison-pages.md](competitors-comparison-pages.md).

### Swipe file

One file grouped by type, every item linked and dated. Hooks (first lines of ads, emails, pages), headlines and subheads, offer stacks (bonuses, guarantees, payment plans, anchors), proof formats, `CTA` and button copy, and email subjects with their send day. Copy the structure, never the words, since their copy is protected.

### Funnel map deliverable

1. A diagram, each step as a box with its price, in order, with branches for declines and abandons.
2. The offer stack table (every offer, price, anchor, where it appears).
3. The follow-up calendar, day by day, email and text, with offers.
4. Tests seen (tools, config names, variants).
5. Urgency check results.
6. What to copy and what not to, with the topic that runs each copied piece ([offers-design.md](offers-design.md), [cro-page.md](cro-page.md), [cro-popups.md](cro-popups.md), [lifecycle-email-sequences.md](lifecycle-email-sequences.md), [pricing-strategy.md](pricing-strategy.md), [cro-paywalls.md](cro-paywalls.md)).
7. Spend. What was bought, the total, any refunds under the published policy.

## Related

- [competitors-teardown.md](competitors-teardown.md), growth teardown, where weak spots and the inside view fit in the nine stages.
- [competitors-battlecards.md](competitors-battlecards.md), objections, turning weak spots into sales talk tracks.
- [competitors-comparison-pages.md](competitors-comparison-pages.md), alternative pages, publishing the gap a weak spot reveals.
- [../research/customer-voice.md](../research/customer-voice.md), review mining, reading customer language at depth.
- [lifecycle-cancel-flows.md](lifecycle-cancel-flows.md), cancel flow, benchmarking a save flow against your own.
