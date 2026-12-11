# Positioning and ICP

How to decide who a product is for, what it is up against, why it wins, and which category it sits in, then prove that the answer holds.

Keywords: positioning, product positioning, icp, ideal customer profile, best-fit customer, competitive alternatives, unique attributes, market category, positioning statement, april dunford, obviously awesome, geoffrey moore, crossing the chasm, whole product, positioning map, perceptual map, persona, 포지셔닝, 제품 포지셔닝, 이상적 고객, 타깃 고객, 경쟁 대안, 차별화, 시장 카테고리, 포지셔닝 맵, 페르소나

## When to open this

- A new product or company has no written positioning, or the team describes it five different ways.
- Sales loses deals to "we went with the status quo" or to a competitor the team thought it beat.
- Copy, ads or a launch need an angle, and nobody can say in one sentence who it is for and why it wins.
- The market moved (a competitor repositioned, a new category appeared, the ICP drifted).

Positioning comes before messaging. Messaging (`positioning-messaging.md`) turns the positioning into words for each audience and channel. The shared context file (`positioning-context-doc.md`) is where the result gets stored so every other piece of work can read it.

## Inputs to collect first

1. The list of current customers with revenue, contract length, churn status, time to close and source. Without it you can still draft, but every ICP claim stays a hypothesis.
2. Win and loss notes, sales call recordings or notes, support tickets, reviews (yours and competitors').
3. The product's real capabilities, including limits. A feature on the roadmap is not a capability.
4. What prospects did before they bought, and what lost deals chose instead.

When nobody can supply these (a headless run), draft from the public site, docs and reviews, mark every customer claim as assumed, and list the five interviews or data pulls that would confirm it.

## Define the ICP from evidence

An ICP is a description of the customers who get the most value, buy fastest and stay longest. "Companies with 50 to 1,000 employees" is not an ICP. It cannot disqualify anyone.

1. Pull the top 20 percent of customers by lifetime value. If revenue data is thin, use retention and expansion as the proxy.
2. Find what they share in firmographics. Size, industry, revenue band, region, funding stage, business model.
3. Map technographics. The tools they already run, their technical maturity, the integrations they rely on.
4. Write down psychographics. How painful the problem is for them, what drives them to act, how much risk they tolerate with new vendors.
5. Name the buying roles. Usually three to five, such as the economic buyer, the technical evaluator, the daily user and the champion. B2C products often have one buyer who is also the user.
6. Check the profile against sales cycle length and churn. The profile is right when customers who match it close faster and churn less than the median.
7. Score every account or prospect A, B, C or D on fit. A means it matches on every dimension that predicted value. D means it matches on none.
8. Write the anti-persona. Name three kinds of company you are not a good fit for, and why. If you cannot, the positioning is unfocused.

### Firmographic template

| Dimension | Target range | Why this range |
|---|---|---|
| Employees | e.g. 50 to 500 | Large enough to have the problem, small enough to buy without procurement |
| Revenue | e.g. $5M to $100M | Budget exists for the category |
| Industry | e.g. software, agencies | Workflow matches the product |
| Geography | e.g. US, UK | Language, support hours, payments |
| Stage or funding | e.g. seed to growth | Willingness to adopt new tools |

The ranges above are placeholders. Replace each with what the top customers actually show and write the reason.

### Buying roles

| Role | Typical titles | What they want | What to show them |
|---|---|---|---|
| Economic buyer | VP, director, head of a function, owner | Return on spend, team output, lower cost, low risk | Business outcomes, payback, peer case studies |
| Technical evaluator | Engineer, architect, IT lead | Fit with the stack, security, low integration effort | Architecture, security posture, docs, API |
| User and champion | Manager, team lead, power user | Less daily friction, quick wins, looking good to the boss | Product in use, time saved, ease of start |
| Financial buyer | Finance, procurement | Predictable cost, terms, vendor risk | Pricing clarity, contract terms, references |

### ICP validation checklist

- At least five paying customers match the profile.
- Their sales cycles are shorter than the median.
- Their lifetime value is above the median.
- Their churn is lower than the rest (one practitioner benchmark is under 5 percent a year for B2B software; use your own baseline).
- They use the product deeply, not just log in.
- Some of them would agree to a case study.

If fewer than five customers match, the ICP is a bet. Say so in the deliverable.

## The positioning method

This is the five-step method popularized by April Dunford in Obviously Awesome, with the two extra steps practitioners usually add. Work the steps in order. Each step uses the output of the one before.

### Step 1. List the competitive alternatives

The alternative is whatever the customer would do if your product did not exist. It is often not a direct competitor.

| Alternative type | Examples | How they solve it today |
|---|---|---|
| Direct competitor | Other products in the same category | Same job, different approach |
| Adjacent tool | Spreadsheets, email, a general project tool | A manual workaround |
| Build in-house | Internal scripts, a custom system | Engineering time |
| Do nothing | Live with the problem | Accept the cost |

Questions that surface the real alternatives (ask customers, not the team):
- "Before you used us, how did you handle this?"
- "What else did you look at?"
- "If we disappeared tomorrow, what would you switch to?"

Split them into three tiers for later work. Tier 1 is direct competitors in your category. Tier 2 is adjacent tools that overlap the use case. Tier 3 is the status quo (manual work, in-house, doing nothing). Most lost deals are lost to tier 3.

### Step 2. Isolate the unique attributes

List capabilities, delivery model, expertise, pricing model or anything else that the alternatives do not have. Audit each one against each alternative.

```
Attribute audit
1. Live co-editing
   Alternative A: no (async only)
   Alternative B: partial (5 users max)
   Us: yes (no user cap, sync under 100 ms)
   Unique: yes
2. Built-in approval routing
   Alternative A: no
   Alternative B: no
   Us: yes
   Unique: yes
3. Integrations
   Alternative A: 400+
   Alternative B: 150+
   Us: 60
   Unique: no, this is table stakes and we are behind
```

Drop anything the alternatives also have. Table stakes do not position you, though gaps in them can lose deals and belong on the objection list.

### Step 3. Map each attribute to value

Features are not value. Write what each unique attribute makes possible and the outcome the customer feels.

| Attribute | What it enables | Customer outcome |
|---|---|---|
| Live co-editing | No conflicting versions | Fewer rework cycles per document |
| Built-in approvals | No chasing sign-offs by email | Contracts go out the same day |

Formula. `[Attribute] lets customers [value], so they [outcome].` Group attributes that lead to the same value into one theme. Most products end up with two to four value themes.

### Step 4. Find who cares most

The best-fit customers are the ones for whom those value themes matter most. Describe them with the characteristics that make them care (a team spread across time zones, a regulated workflow, a high volume of documents), not just firmographics.

```
Best-fit profile
Size: 200 to 2,000 employees
Industry: professional services, software
Trigger: distributed teams, frequent client sign-offs
Evidence (from our own data):
  Sales cycle 45 days vs 75 days average
  Annual churn 3% vs 8% average
  NPS 60 vs 40 average
```

The numbers in the example are illustrations. Use the company's own.

### Step 5. Choose the market category

The category is the frame that tells buyers what to compare you with and which features to assume. Pick the frame in which your strengths are obvious.

| Strategy | When to use | Risk |
|---|---|---|
| Head to head in an existing category | Your product is clearly better on what buyers already value, and you can afford to fight leaders | Medium |
| Win a subsegment (niche) | You are clearly best for one segment that the leader serves poorly | Low |
| Create a new category | The problem is real and growing, no existing category fits, and you can fund years of education | High |

Decision order. If you can win head to head, do that. If you cannot but you can own a segment, pick the niche. Only if the market has no fitting frame, and the company commits for years, create a category (see the category design section of `positioning-messaging.md`).

### Step 6. Add a relevant trend (optional)

A trend explains why now. Use it only when it truly makes your value more urgent for the best-fit customers. A trend bolted on for buzz ages fast and invites "so what".

### Step 7. Test with customers

1. Book 15 to 20 minute calls with at least ten target customers.
2. Ask open questions. Never read them your positioning first.
3. Write down their exact words.
4. Look for patterns across calls.
5. The positioning holds when at least seven of ten describe the value in a similar way without prompting.

Interview script (reword to fit):
- Opening. Thank them, say you want to understand how they think about the problem and the product.
- "How would you describe us to a colleague?"
- "What problem do we solve for you?"
- "What else did you consider?"
- "Why did you pick us over that?"
- "What would make you stop using us?"
- Close with "Anything else we should know?"

## Write the positioning statement

The classic template from Geoffrey Moore's Crossing the Chasm, which most teams still use:

```
For [specific target customer]
who [has this specific, painful need],
[product] is a [market category]
that [key benefit or reason to buy].
Unlike [primary alternative],
[product] [primary differentiation, measurable if possible].
```

Weak example (fails every test below):
> For businesses that want to grow, Brightdesk is the platform that helps you do more. Unlike other tools, it is easy and powerful.

Strong example (fictional company):
> For in-house legal teams at mid-size software companies who spend days chasing contract sign-offs, Brightdesk is a contract workspace that routes approvals inside the document. Unlike email and shared drives, where versions split and approvals stall, Brightdesk gets a typical contract signed in two days instead of nine, based on our customer median.

Four tests for any positioning statement:
1. Could a competitor say the exact same thing? If yes, it does not differentiate.
2. Does it describe what the customer gets, or what you do? It should be the first.
3. Would your best customer say "yes, that is my problem"? If not, the ICP is wrong.
4. Can it be proven true or false? Claims you cannot prove are liabilities.

The statement is internal. It is the source for headlines and pitches, not a headline itself.

A shorter one-line test version for reviews: "For [ICP], who needs [job], we are [category] that [differentiator], unlike [alternative]." If it does not fit in one sentence, it is not positioning yet.

## Technology adoption and the whole product

From Crossing the Chasm. Buyers of new technology fall into innovators (about 2.5 percent), early adopters (13.5 percent), early majority (34 percent), late majority (34 percent) and laggards (16 percent). The gap between early adopters, who buy vision, and the early majority, who buy proof and references, is the chasm. Position for the group you are selling to now. Early majority buyers want peers who already use it, a complete solution and low risk.

The whole product is everything the target segment needs to get the promised outcome, not just the core software.

| Layer | What it includes | Typical coverage to check |
|---|---|---|
| Generic | The core product | Should be complete |
| Expected | Basic integrations, onboarding, support | Gaps here lose deals quietly |
| Augmented | Training, services, custom work, partners | Fill with partners if not core |
| Potential | Roadmap, ecosystem | Do not sell it as if it exists |

For each gap ask what is missing for a complete solution, which partner could fill it, and whether to build, buy or partner.

## Competitive positioning map

A two-axis map shows buyers (and your team) where you sit and why the gap matters.

Choose axes that:
1. Both matter to the target buyer.
2. Separate you clearly from the alternatives.
3. You can defend with proof, and competitors cannot match in one release.

Good axis pairs, with when to use them:

| Axes | Use when |
|---|---|
| Ease of use vs power | You are clearly easiest for the job |
| Speed vs accuracy | You are fastest without losing accuracy |
| Price vs breadth of features | You are the best value |
| Specialized vs broad | You own a niche |
| Self-serve vs services-heavy | You remove implementation work |

Axes to avoid. Quality vs price (everyone claims top quality). Innovation vs stability (subjective, hard to prove). Customer focus vs product focus (not a buyer criterion). Anything only your product team understands.

Template:

```
Category: [category]
Date: [month year]
X axis: [dimension] (low to high)
Y axis: [dimension] (low to high)
Quadrants:
  top left: [what this quadrant means]
  top right: [what this quadrant means]  (our target)
  bottom left: [what this quadrant means]
  bottom right: [what this quadrant means]
Placements:
  [Alternative A]: (x, y), evidence
  [Alternative B]: (x, y), evidence
  Us: (x, y), why we win here
Implications:
  Attack: how we position against A
  Defend: how we protect against B
  Claim: the one positioning claim this map supports
```

Place competitors from evidence (reviews, pricing pages, trials), not from opinion.

## Positioning diagnostic

Run this audit on an existing positioning. Every failed row is a task.

| Check | If it fails |
|---|---|
| Every sales rep can state the positioning in one sentence without looking it up | Positioning is not working or not trained |
| The ICP is specific enough to disqualify companies | ICP too broad |
| The homepage leads with a customer outcome, not features | Copy needs a rewrite (`copy-landing-pages.md`) |
| You can name three kinds of company you are not for | Positioning unfocused |
| Win and loss interviews confirm the stated differentiator | The differentiator is assumed, not proven |
| Analysts or trade media use your category name | Category is unclear or needs design |
| Every piece of content traces to a value proposition | Messaging drift, write guidelines |

## Signals that positioning needs work

- No written positioning exists. Every channel will improvise.
- Messages differ across site, ads, deck and sales emails.
- No ICP is defined, or the ICP is just a size band.
- A competitor repositioned or a new alternative appeared. Re-run steps 1 to 5.
- Win rate fell against one alternative in particular.

## Deliverable

1. The alternatives list with tiers.
2. The attribute audit and attribute-to-value table.
3. The best-fit profile with evidence, the A to D scoring rule and the anti-persona.
4. The category choice with one line on why.
5. The positioning statement and the four test results.
6. Optional positioning map.
7. A confidence tag on each claim. Verified (from data or customer words), likely (from patterns), or assumed (no evidence yet). List what would verify each assumed claim.
8. In a headless run, one line stating the readings you chose.

## Common mistakes

- Starting from features and hunting for a customer. Start from alternatives and value.
- Treating the direct competitor as the only alternative. The status quo wins most deals.
- An ICP so broad it never disqualifies.
- Writing the positioning statement as a slogan and putting it on the homepage unchanged.
- Choosing category creation because it sounds bold, without the years of budget it needs.
- Testing positioning by asking customers whether they like it. Ask them to describe the product and listen.

## Related

- [positioning-messaging.md](positioning-messaging.md), positioning statement, turns this positioning into headlines, value propositions and persona messages
- [positioning-context-doc.md](positioning-context-doc.md), icp, where the positioning and ICP get stored for every other task
- [positioning-gtm-pmm.md](positioning-gtm-pmm.md), competitive alternatives, battlecards and launches built on the positioning
- [positioning-cmo-leadership.md](positioning-cmo-leadership.md), icp, the leadership review that pressure-tests positioning before spend
- [research-customers.md](research-customers.md), icp, customer research that feeds the ICP and the alternatives list
- [research-interviews-surveys.md](research-interviews-surveys.md), positioning interview, how to run the validation calls
- [competitors-profiling.md](competitors-profiling.md), competitive alternatives, deeper competitor research
- [strategy-market-sizing.md](strategy-market-sizing.md), market category, sizing the segment you chose
- [../research.md](../research.md), customer research, general research method
