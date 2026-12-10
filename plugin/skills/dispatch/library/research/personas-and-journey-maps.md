# Personas and journey maps

How to build personas that rest on real data and journey maps that show where people struggle, with validity checks, templates, scoring and the common ways both go wrong.

Keywords: persona, user persona, buyer persona, archetype, segment, journey map, customer journey, user journey, experience map, service blueprint, touchpoint, emotion curve, pain point, moment of truth, empathy map, day in the life, 페르소나, 사용자 페르소나, 고객 여정, 고객 여정 지도, 여정 지도, 서비스 블루프린트, 접점, 페인 포인트

## When to open this

- Someone asks for personas, a customer journey, or a service blueprint.
- You must judge whether existing personas are real or invented.
- A study's goal was segments (personas) or experience evaluation (journey), as routed in [interview-craft.md](interview-craft.md).

The short persona template and how to size segments are also in [qualitative-synthesis.md](qualitative-synthesis.md). This file holds the validity rules and the full journey method.

## Personas

### A persona is an aggregate, not fiction

Every attribute must rest on data. In interview work, each attribute needs at least k different interviews (default 3) with a verified quote. One vivid respondent is not a persona. Attributes that do not reach the threshold go into a "hypotheses" list, not into the persona.

Validity ranges from assumption-based ("our users are...", team opinion, no data), which is invalid, through hybrid (a few interviews, partial patterns), which is limited, to research-backed (several data types, checked with users), which is valid.

Sources give different minimums. Interview synthesis asks for at least 5 interviews before attempting personas. Product persona guides ask for 20 or more users and at least two data sources (one quantitative, one qualitative) for a production persona. Use both: never build personas from fewer than 5 interviews, and call anything under 20 users or with one source directional. State the basis on the persona.

Confidence from sample size: 5 to 10 users low (exploratory), 11 to 30 medium (directional), 31 or more high. A finer score averages three 1 to 3 ratings:

| Factor | 1 (low) | 2 (medium) | 3 (high) |
| --- | --- | --- | --- |
| Sample size | 5 to 10 users | 11 to 30 | 31 or more |
| Data quality | Survey only | Survey plus analytics | Quantitative plus qualitative plus logs |
| Consistency | Sources contradict | Some alignment | Strong alignment |

### Three tests a persona must pass

1. Grounded. You can point to quotes and behavioral data for each claim, and demographics come from real profiles.
2. A real segment. It represents a meaningful share of users (a common rule of thumb is 15 percent or more), other users fit it, and it is not an outlier.
3. Useful for design. Designers can make decisions from it, it shows unmet needs, and it clarifies priorities.

### Data to draw on

| Quantitative | Gives |
| --- | --- |
| Analytics and product logs | Usage patterns, feature adoption, workflows |
| Surveys | Demographics, preferences, satisfaction |
| Support tickets | Frustration patterns |
| CRM data | Roles, company size |

| Qualitative | Gives |
| --- | --- |
| Interviews | Goals and motivations |
| Contextual inquiry | Real setting |
| Diary studies | Behavior over time |
| Usability tests | Specific frustrations |
| Customer calls | Authentic wording |

A quick round takes 1 to 2 weeks (a survey plus CRM data, about 5 calls). A deep round takes 4 weeks or more (product logs, 15 or more interviews). Interviews of 30 minutes or more and a week or more of behavioral data are recommended.

### Building them

1. Code data points. Goal, pain, behavior, context, quote.
2. Cluster people by behavior (frequency, depth, workflows), not by theme and not by demographics.
3. Size each cluster. For example 18 users (36 percent) and 15 users (30 percent) are primary personas, 12 users (24 percent) is secondary, and 5 users (10 percent) should probably merge with another.
4. Write each persona with the fields below.
5. Check that they differ. If two are nearly the same, they are one persona. Record tensions between segments separately.

Common behavioral archetypes are a starting vocabulary, never a substitute for your own clusters.

| Archetype | Signals | Design focus |
| --- | --- | --- |
| Power user | Daily use, many features (10 or more), shortcuts | Speed, customization, automation |
| Casual user | Weekly or monthly use, 2 to 5 features | Simplicity, guidance, nothing to remember |
| Business user | Work context, team features, reporting | Collaboration, reports, permissions |
| Mobile-first | Phone is the main device, quick actions | Touch, offline, speed |

### Persona template

```markdown
## Persona: <archetype, not a cute name> (<segment>)
Based on: <n> interviews (<roles>), plus <other sources>
Goals: <specific and measurable> "quote" (P03, L22)
Behavior: <past facts, frequency, features used> "quote"
Pains, ranked: <each with a count, for example "cannot find export, 8 of 12"> "quote"
Barriers: structural (hard to change) vs operational (fixable)
Triggers and motivators: <what drives them>
Scenario: <context, goal, steps, where it breaks>
Design implications: <specific enough to act on>
How they differ from the other personas: <one line>
Confidence: <low | medium | high>, method <...>, last updated <date>
```

Level of detail.

- Demographics brief and as ranges ("30 to 40, urban professional"), never a fake exact profile. Never invent demographics the data does not hold.
- Goals specific ("processes 50 or more items a day without repeating steps"), not "wants to be productive".
- Pains with evidence ("cannot find export, mentioned by 8 of 12"), not "finds the interface confusing".

Optional extras: a day in the life (complex workflows), an empathy map (workshops), the tool stack (business products).

### Checking them

- Internal. Does sales recognize this type? Does support see these pains? Do behaviors match analytics?
- External. Show the persona to 3 to 5 people from the segment and ask whether it sounds like them. Optionally, test a design made for persona A against one made for persona B.
- Review quarterly and update with new data.

Quality score, each element out of 5: data-backed demographics, specific goals, evidenced pains with counts, design implications usable by designers, an authentic quote, stated confidence. 25 to 30 is ready, 18 to 24 needs work, under 18 needs more research.

### Persona failures

| Failure | Sign | Fix |
| --- | --- | --- |
| Elastic | Spans everyone ("25 to 55, mobile and desktop, wants simple and advanced") | Split into segments |
| Demographic | All age and income, no goals or pains | Lead with goals and pains |
| Ideal user | Describes who you want, not who you have | Base it on real data with real limits |
| Committee | Each stakeholder added a trait | One owner, data only |
| Stale | Last updated years ago | Review every quarter |
| Sanitized | No frustrations, all positive | Dig for real pains |
| No sample size or quotes | Ungrounded | State the basis, add quotes or do the research |

## Journey maps

### Scope first

```text
Persona: <which user type>
Goal: <the outcome they want>
Start: <the trigger that begins the journey>
End: <success, or the exit point>
Timeframe: <hours, days, weeks>
```

Example: a power user wants automated weekly reports, starting when manual reporting becomes unsustainable and ending when the first automated report runs, over 1 to 2 days.

### Types

| Type | Shows | Use it for |
| --- | --- | --- |
| Current state | How it is today | Finding pain points, churn diagnosis |
| Future state | The intended experience | Design direction for something new |
| Current plus future | Both | Gap analysis for a redesign |
| Day in the life | Beyond your product | Context |
| Service blueprint | The backstage behind each step | Aligning operations and teams |

### Gather data

Interviews (actions, emotions, quotes), session recordings (real behavior), support tickets (common pains), analytics (drop-offs, time spent), surveys (satisfaction by stage). Journey questions that work: "Walk me through how you first found us." "What made you decide to try it?" "Describe your first day using it." "What was the hardest part?" "When did you feel confident?" "What would you change?"

Tag nuggets by journey stage, not by theme.

### Stages

Find natural breaks where the person's mindset changes, the channel changes (web, app, email), time passes, or the goal shifts. Each stage needs clear entry criteria, distinct actions, a measurable outcome and an exit. Keep to 5 to 7 stages.

| Context | Typical stages |
| --- | --- |
| Business software | Awareness, evaluation, onboarding, adoption, advocacy (or renewal) |
| Consumer | Discover, browse, purchase, use, return or loyalty |
| Business buying | Awareness, evaluation, procurement, implementation, renewal |
| Visitor or venue | Awareness, arrival and entry, main experience, extra services, exit, after (review, return) |
| Employee process | Initiative, approval, execution, handover, review |

For a stage such as onboarding, write the goal (set up and reach a first success), the typical duration (for example 1 to 7 days), the entry (account created), the exit (first meaningful action), and the success metric (activation rate).

### Layers for each stage

Actions, touchpoints (channel and owning team), thoughts, emotion on a 1 to 5 scale (1 angry, 2 frustrated, 3 neutral, 4 pleased, 5 delighted), pain points with quotes, delight points with quotes, opportunities, and metrics (completion, time spent, drop-off). For an employee journey, add whether people find out about things in time. Record prevalence (x of n interviews) per pain point.

Emotion evidence comes direct (quotes such as "I was so relieved when", survey scores such as satisfaction or effort scores, the tone of tickets) and inferred (rage clicks for frustration, quick completion for satisfaction, abandonment, return visits).

Patterns to look for: a sharp dip early (often onboarding or first value, the critical drop-off point) and a rise at the moment the product's value clicks.

Touchpoint checks across channels: information agrees everywhere, handoffs between devices keep context, people never re-enter information, terminology is consistent. Red flags are re-entering data, different answers from different channels, not being able to continue on another device.

Rules. Every pain and delight point is a verified quote from a named interview. Different roles or segments may need different maps; do not average paths that diverge. A stage with no data says "not covered by the interviews", never invented content. End with the emotion line across stages and the top three friction points by frequency times severity.

### From pains to opportunities

Score each pain point 1 to 5 on frequency, severity, breadth (how many users) and solvability. Priority equals (frequency plus severity plus breadth) times solvability. State the formula you used.

Opportunity types: removing friction (fewer form fields), a moment of delight (a personal welcome), a new channel (a mobile app on the go), proactive help (a tip at the right moment), personalization (role-based onboarding).

```text
Opportunity: <name>
Stage: <where in the journey>
Current pain: <what is broken>
Desired outcome: <what should happen>
Proposed solution: <how>
Success metric: <how to measure>
Effort: high | medium | low   Impact: high | medium | low   Priority: <score>
```

Quick wins have low effort, medium impact, weeks of time, low risk, a small team. Strategic bets have high effort, high impact, quarters of time, medium to high risk, several teams.

### Service blueprint

Under the customer-facing layers, add a line of visibility, then the backstage (staff actions, systems used, data flows), then support processes (back-end systems, third parties, policies). It shows which internal step causes each visible pain.

### Validate

Team review (low effort, medium confidence), a walkthrough with users (medium effort, high confidence), matching against analytics (medium, high), testing an intervention (high effort, very high confidence).

### Journey failures

Too many stages, no data behind it, one source only, no emotion layer, and no follow-through plan.

## Related

- [qualitative-synthesis.md](qualitative-synthesis.md) - personas; the short persona template and segment sizing.
- [atomic-insights-and-repository.md](atomic-insights-and-repository.md) - triangulation; the k-source rule personas depend on.
- [interview-lenses-customer.md](interview-lenses-customer.md) - visitor experience; the lens that feeds a journey map.
- [usability-testing.md](usability-testing.md) - pain points; evidence for journey stages.
- [user-research-planning.md](user-research-planning.md) - research plan; gathering the data first.
- [../marketing-copy/research-customers.md](../marketing-copy/research-customers.md) - customer research and personas; the marketing view of segments.
- [../data-analysis/product-analytics.md](../data-analysis/product-analytics.md) - funnel and drop-off; quantitative evidence for journey stages.
