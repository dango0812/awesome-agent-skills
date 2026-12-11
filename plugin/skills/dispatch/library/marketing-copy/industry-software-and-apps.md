# Industry playbook for software, apps, games, crypto and marketplaces

What drives growth, which signals to collect, how to go inside, which rules limit copying, which plays transfer, and which metrics to ask about, for SaaS, mobile apps and games, PC and console games, crypto and marketplaces.

Keywords: saas teardown, product led growth, sales led, developer tools, ai apps, mobile apps, app store, mobile games, steam, wishlists, crypto, web3, airdrop, marketplace, two sided, liquidity, take rate, 산업별 마케팅, SaaS 마케팅, 앱 마케팅, 게임 마케팅, 크립토 마케팅, 마켓플레이스

## How to use the industry files

Identify the industry before collecting signals in a teardown ([competitors-teardown.md](competitors-teardown.md)). A company can need two files (a local-services marketplace reads marketplaces here and local services in [industry-local-and-professional.md](industry-local-and-professional.md)). Each section follows the same shape. Signals marked "key" are the ones teardowns most often miss. Every law and platform rule named here changes, so check the current text before acting on it and get counsel for anything aggressive.

The other industry files are [industry-commerce-and-consumer.md](industry-commerce-and-consumer.md), [industry-local-and-professional.md](industry-local-and-professional.md), [industry-regulated.md](industry-regulated.md), [industry-health-and-care.md](industry-health-and-care.md), [industry-public-and-industrial.md](industry-public-and-industrial.md) and [industry-media-events-travel.md](industry-media-events-travel.md).

## SaaS

Software sold by subscription or usage, including product-led tools, sales-led platforms, developer tools and AI apps. Growth compounds through the product, so the free plan, integrations and sales motion matter as much as the site.

Recognize it by `app.`, `dashboard.`, `console.` or `api.` subdomains, `/login` and `/signup` paths, a pricing page with per-seat, usage or credit plans and a free plan or trial, page families such as `/integrations`, `/templates`, `/changelog`, `/docs`, `/vs`, and product analytics and lifecycle scripts. "Book a demo" ahead of "Start free" means sales-led. Docs, an API reference and a package or repository link mean a developer tool. Credit pricing with model names means an AI app.

Growth drivers.
- Product-led. Sign-ups from search, templates and sharing. Revenue from free users hitting a limit or inviting a team. Study the free plan's limits and what non-users see.
- Sales-led. Pipeline from outbound, high-intent paid search, events, partners, analyst coverage. The sales process and target accounts matter more than the homepage.
- Developer tools. Adoption starts in docs, repositories, package registries and AI coding assistants. Docs search traffic and downloads lead revenue.
- AI apps. Spikes from launches, founder posts and creator demos, then retention decides. Check whether the curve holds after each spike.
- Expansion. Mature SaaS grows largely from existing accounts (seats, usage, upgrades). Look for team and enterprise plans, usage add-ons and "contact sales" thresholds added over time.

Signals. Free plan limits over time in archived pricing pages (key, each loosening or tightening is a move). Integration marketplace listings and their dates (key). Template gallery size and rollout. Changelog cadence and which launches became marketing moments. Client-side experiment names (key, their test roadmap). `/vs` and `/alternatives` families and when they began. Docs search traffic. Repository stars, contributors and package downloads. Presence in AI assistants, including whether coding assistants write code for the product (key). Review-site grid placement and review count, where spikes often precede a quarterly report. Pricing unit changes from seat to usage, credits or outcomes (key, often the biggest dated move in AI tools). Public peers' filings for real customer counts, sales and marketing spend and retention (key). Sales hiring by region. Partner and affiliate programs and rewards.

Going inside. On a free plan or trial, record time to first result, onboarding questions (they reveal segmentation), the first upgrade prompt and when teammates are invited. Hit the free limit and capture the upgrade wall. Add a second workspace if free to see expansion triggers. Book a demo only under the user's name. Log the trial emails, especially the day before and after the trial ends. Never create extra accounts to stretch a trial or use the API against the terms.

Limits. Terms often bar competitors from signing up or benchmarking. Review platforms restrict incentivized reviews, so copy the program structure, not a breaking incentive. Claims about named competitors must be accurate and current under advertising law. CAN-SPAM sets US email rules (accurate headers, a physical address, a working opt-out), and GDPR and PECR are stricter in the EU and UK. Under Google Ads' trademark policy, bidding on a competitor's brand is allowed but the owner can restrict the mark in ad text, and trademark law applies on top.

Plays. Template or use-case page families (`seo`). Comparison pages ([competitors-comparison-pages.md](competitors-comparison-pages.md)). Free limits and upgrade wall ([pricing-strategy.md](pricing-strategy.md), [cro-paywalls.md](cro-paywalls.md)). Faster first result and invite prompts ([cro-onboarding.md](cro-onboarding.md), [cro-signup.md](cro-signup.md)). Integration listings and co-marketing ([partners-co-marketing.md](partners-co-marketing.md)). Trial email sequence ([lifecycle-email-sequences.md](lifecycle-email-sequences.md)). AI answers and coding assistants (`seo`). Affiliate and agency programs ([lifecycle-affiliates.md](lifecycle-affiliates.md)).

Metrics. Sign-up to activation rate, free to paid conversion and time to convert, net revenue retention, `CAC` payback in months of gross margin, qualified pipeline by source, time to value, seat or usage expansion.

## Mobile apps and mobile games

Most of the funnel lives in the stores and inside the app, where web analytics cannot see it. Evidence comes from store pages over time, ad libraries and the first run.

Recognize it by store badges as the main `CTA` (often a QR code on desktop), a Smart App Banner meta tag naming the app ID, deep-link subdomains (`link.`, `go.`, `open.`), attribution link domains in buttons and ads (`onelink.me`, `adj.st`, `app.link`), `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` listing app IDs and paths that open in the app, and a thin site with a press kit, support and terms.

Growth drivers.
- The store page is the landing page. Icon, screenshots, title, subtitle and rating decide conversion from every source. Store page changes often line up with install growth more than campaigns do.
- Paid acquisition scales once revenue per user covers cost per install. Creative volume and refresh rate are the levers.
- An editorial feature or chart position brings a wave of organic installs.
- Monetization shapes the funnel. Subscription apps put a paywall early. Games monetize later through purchases and ads.
- Games often soft launch in a few countries for months, tuning retention before scaling spend.

Signals. Store page history from archived copies (key, title, subtitle and screenshot changes by month). Store keywords in title and subtitle against past versions ([aso-strategy.md](aso-strategy.md)). Ratings and review counts over time, a rough install proxy, and when rating prompts appeared. "What's new" release notes. In-app events and promotional content in the stores (key). Soft-launch countries from availability by country (key). Paid creative volume, formats, playable ads and longest-running hooks. Apple Ads presence on category and competitor terms (Apple renamed Apple Search Ads to Apple Ads in April 2025 and added placements beyond search). Custom product pages and store experiments, visible through store links with a `ppid` parameter (key). The deep-link map (key, which web paths hand off to the app). `app-ads.txt` on the developer site (key, the ad networks they sell through). Featuring in editorial stories and lists. Creator content waves. Account networks (key), where many apps grow through several niche social accounts sharing one bio link or format; record each account's first post date, posts per day and winning format. Web-to-app funnels with a quiz or web checkout before install.

Going inside. With approval, install on a device the user controls and capture every onboarding screen, permission prompt, personalization question and the paywall (trial length, plan order, default, price). Never start a paid trial without approval and set a cancel reminder if one is approved. Note when the app asks for a rating and what happened just before. On iOS the system prompt shows at most three times a year, so its timing is a choice. With approval, allow notifications and log every push for two weeks. For games, play the tutorial and first session and note the first purchase offer and when ads appear. No fake reviews, review swaps or rating manipulation. Never decompile the app or inspect its traffic beyond what a user sees.

Limits. Store guidelines cover subscription disclosure, misleading screenshots and incentivized reviews. Apple requires its own rating API, and Google Play has an in-app review API with quotas. External payment links differ by store and region (a 2025 US court order in the Epic and Apple case opened linking out to web checkout, and the EU Digital Markets Act sets its own terms). App Tracking Transparency requires consent for cross-app tracking, so iOS attribution relies on SKAdNetwork and AdAttributionKit. Paid loot boxes need disclosed odds, and some countries treat them as gambling. The US federal click-to-cancel rule was vacated in 2025, but state auto-renewal laws and EU rules still set disclosure and cancel requirements.

Plays. Store tests on icon, first screenshots and subtitle ([aso-strategy.md](aso-strategy.md)). A paywall after the first personalized result ([cro-paywalls.md](cro-paywalls.md)). Personalized onboarding before asking for money ([cro-onboarding.md](cro-onboarding.md)). Creator-led launches ([partners-influencers.md](partners-influencers.md)). Their winning short-form format remade on your own warmed accounts with staged cadence ([social-short-video.md](social-short-video.md)). High-volume creative with fast refresh ([adcreative-process.md](adcreative-process.md)). A web-to-app quiz funnel. Custom product pages matched to each ad audience. Win-back messages for lapsed users ([lifecycle-churn.md](lifecycle-churn.md)).

Metrics. Store conversion (page views to installs), day 1, 7 and 30 retention, trial start and trial-to-paid rate, revenue per user and lifetime value, cost per install and payback period, organic share of installs, rating and weekly review velocity.

## PC and console games

Growth concentrates around dated moments (store page live, festivals, demo, launch, updates, sales), and the store's own algorithm amplifies whatever momentum a game brings to them.

Recognize it by "Wishlist on Steam" as the main `CTA` with platform store badges, a press kit, a Discord invite as second `CTA`, a trailer above the fold, store links that give the Steam app ID, or a publisher site listing several games. Sites heavy on news and trailers can look like media, so confirm.

Growth drivers.
- Wishlists before launch decide launch week. Steam notifies wishlisters at launch and on discounts, and strong early sales feed its visibility features.
- Festivals are scheduled moves. Steam Next Fest runs three times a year, plus themed festivals and seasonal sales.
- Demos and playtests are acquisition, turning attention into wishlists and reviews.
- Creators move the curve, and key distribution to creators is a deliberate campaign.
- Updates relaunch the game. Major updates, add-on content and console ports each start a new curve.

Signals. Follower and player history from public Steam data sites (key, followers are a common proxy for wishlists, labeled Inferred). Store page history for capsule art, short description, tags, trailer and price (key). The coming-soon date and how long the page collected wishlists. Festival participation and what shipped for each (key). Demo and playtest dates and the demo's own followers and reviews. Review count and score over time, including review bombing. Creator coverage and which video lined up with a follower jump (key). Creator key programs. Discord member counts sampled over time. Trailer and clip performance. Console launches and timed exclusives. Publisher and funding. Discount depth, cadence and lift.

Going inside. With approval, follow and wishlist under the user's real account, join the Discord, subscribe to the newsletter, and log every notification, announcement and email for 30 days. Play the demo and record the first 15 minutes (hook, tutorial, where it ends, the wishlist prompt). Never buy without approval, request keys unless the user really is a creator or press, join betas with extra accounts, or leave unearned reviews.

Limits. Steamworks documentation governs store assets, reviews, keys and events, and Steam bans incentives for reviews. Each console has certification, age rating and marketing-asset rules. Rating bodies (ESRB, PEGI) limit how and to whom a game is advertised. Sponsored streams need disclosure, and a free key can be a material connection. Paid random rewards are regulated in several countries.

Plays. A coming-soon page live months before launch with tested capsule art. A festival demo that ends on a wishlist prompt ([launch-strategy.md](launch-strategy.md)). A tiered creator key campaign ([partners-influencers.md](partners-influencers.md)). A Discord-led playtest that feeds launch reviews ([community-marketing.md](community-marketing.md)). A trailer and clip formula per channel ([video-production.md](video-production.md)). Updates treated as relaunches.

Metrics. Wishlists and their conversion in the first weeks, follower to wishlist ratio on their own games, peak and average concurrent players by week, first-week review count and positive share, demo players and demo-to-wishlist rate, revenue by platform, discount lift.

## Crypto and web3

Exchanges, wallets, DeFi protocols, layer 1 and 2 networks, NFT and token projects. Much of the evidence is public by design, since activity is on-chain and incentives are announced openly.

Recognize it by wallet connection libraries in scripts, "connect wallet" buttons, `app.` subdomains, explorer links, tickers, contract addresses, audits, docs sites, governance forums at `gov.` or `forum.`, and Discord, Telegram and X ahead of any email sign-up. Certificate logs date `app.`, `gov.`, `bridge.`, `stake.` launches.

Growth drivers. Incentives (points, airdrops, liquidity mining, fee rebates) drive most spikes, and the question is who stays after. Market cycles move the whole category, so compare with peers in the same period before crediting any move. Community channels and founders' accounts are the main owned channels. Listings in wallets, aggregators and other protocols bring volume without spend. Exchanges grow on token listings, new country licenses and fiat on-ramps.

Signals. On-chain activity over time from explorers and public dashboards (key, real usage). Total value locked by day (key, jumps line up with incentive launches). Points and airdrop announcements, each season start and end a move (key). Activity in the weeks after an incentive ends (key). Governance proposals with growth budgets. Ecosystem grants. Integration and exchange listings with dates. Referral codes and rewards. Token unlocks and treasury moves (key, pushes cluster around unlocks). Paid attention programs (creator rounds, leaderboards rewarding mentions), labeled paid. Community size over time. Audits and incidents. Licensing by region.

Going inside. Use a wallet the user controls and approves. Never ask for seed phrases or private keys or sign a transaction the user has not reviewed. Never move funds, including gas, without approval. Exchange sign-up means identity verification, so only under the user's real identity. Never farm incentives with multiple wallets, wash trade or game a program.

Limits. Regulators can treat some tokens, yield and staking products as securities, and the US position keeps shifting. The US `GENIUS` Act (signed July 18, 2025) set federal rules for payment stablecoin issuers, including limits on implying government backing. Google requires certification for exchange and wallet ads in many countries and Meta requires prior permission or a license for most crypto ads. The EU's MiCA and the UK financial promotions regime limit retail marketing. Sanctions and identity rules limit where exchanges operate. Paid promotion must be disclosed.

Plays. A referral program with account or on-chain rewards ([lifecycle-referrals.md](lifecycle-referrals.md)). Integration listings ([partners-co-marketing.md](partners-co-marketing.md)). Founder-led build-in-public on X ([social-build-in-public.md](social-build-in-public.md)). How-to docs and guides ([content-strategy.md](content-strategy.md)). A community program with roles and recognition ([community-marketing.md](community-marketing.md)). Launch sequences for features, chains or seasons.

Metrics. Daily and monthly active addresses, total value locked, volume and fees, retention after incentives, incentive spend per retained user, verified and funded accounts for exchanges.

## Marketplaces

Two-sided or multi-sided platforms and gig platforms. The question is which side they bought first, where, and how they kept both in balance.

Recognize it by two sign-up paths ("Find a pro" and "Become a pro"), supply subdomains (`pros.`, `hosts.`, `sellers.`, `drivers.`), URL families per listing, city or category (`/plumbers/denver`), supply-side pricing (commission, listing fees, lead credits) with none for buyers, and payout pages from platform payment processors.

Growth drivers. One side is the bottleneck, usually supply early and demand later, and spend flips when that switches. Growth is local or per category, so read the curve per market. Supply creates the search pages, since each listing, profile and review page lands traffic. Liquidity is the product, and moves that raise match rate (instant book, response guarantees, subsidies) often line up with growth more than marketing. A rising take rate or new fees on one side often means slowing growth or shifted leverage.

Signals. City and category launch dates from when each path first appeared in sitemaps (key). Listing counts per market. Supply-side ads with "earn", "list", "join as a pro" copy, by city (key). Demand-side ads. Supply onboarding pages over time (commission, sign-up bonuses, guarantees). Supply recruiting through job boards and gig sites (key, paid recruitment disguised as hiring). Referral programs on each side. Service-by-city page counts. Review counts on sampled listings as a liquidity proxy. Supply-side communities for fee complaints and churn risk. Fee and take-rate changes in archived help pages. What the site shows on an empty search in a thin market (key). Guarantees and trust features with launch dates.

Going inside. With approval, sign up as a buyer under the user's identity, record results in two or three markets and response time when asking about something the user might really buy, and log follow-ups. Never book or hire unless the user intends to buy. Read supply onboarding from public pages, and start a supply sign-up only if the user is willing to be visible, stopping before a live listing. No fake listings, requests or bookings (a fake request costs a real provider time and sometimes lead fees). Never recruit supply through the platform's messaging.

Limits. Worker classification law (contractor or employee) differs by country and state. Many services and rentals need licenses, and some cities restrict short-term rentals. The US FTC rule on unfair or deceptive fees (effective May 2025) requires upfront total prices for short-term lodging and live-event tickets, California's SB 478 reaches further, and the EU requires total prices. The FTC rule on fake reviews and testimonials (in force since October 2024) bars fake reviews and reviews bought on condition of sentiment, and EU rules add review and ranking transparency. Scraping a competitor's listings or contacting its users through its messaging usually breaks its terms.

Plays. Pages per service and city backed by real supply data (`seo`). A supply referral bonus in the thinnest markets ([lifecycle-referrals.md](lifecycle-referrals.md)). City launch sequences, supply first ([launch-strategy.md](launch-strategy.md)). Lead capture or waitlist on empty results ([cro-popups.md](cro-popups.md)). A guarantee that removes the buyer's main risk ([offers-design.md](offers-design.md)). Earnings-first supply recruiting ads ([ads-strategy.md](ads-strategy.md)). Supply community for retention ([community-marketing.md](community-marketing.md)).

Metrics. Liquidity (share of searches ending in a match), time to first match, supply utilization, take rate, gross transaction value per market, repeat rate on each side, acquisition cost per side measured separately.

## Related

- [competitors-teardown.md](competitors-teardown.md), teardown, the process these industry signals plug into.
- [industry-commerce-and-consumer.md](industry-commerce-and-consumer.md), industry playbook, ecommerce, retail and consumer goods.
- [aso-strategy.md](aso-strategy.md), app store, store page work for apps and games.
- [positioning-gtm-pmm.md](positioning-gtm-pmm.md), product led growth, choosing a go-to-market motion.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md), saas metrics, computing retention, payback and expansion.
