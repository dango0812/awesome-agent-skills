# Synthesizing user research and feedback

How to turn interview notes, survey answers, usability notes, tickets and reviews into themes, findings, segments and recommendations a team can act on.

Keywords: research synthesis, user research synthesis, thematic analysis, affinity mapping, affinity diagram, coding, themes, insights, triangulation, survey analysis, open-ended responses, NPS, personas, opportunity sizing, feedback analysis, 리서치 종합, 인사이트 도출, 주제 분석, 어피니티 다이어그램, 설문 분석, 페르소나, 피드백 분석

## Inputs

Interview transcripts or notes, survey results, usability test notes, support tickets and feature requests, NPS or CSAT comments, app store reviews, sales call notes, product analytics. Before starting, know the research question or hypothesis, how many participants or sources there are, and which decision the synthesis informs. Headless default. The decision is "what to change next in the product", and say so.

## Step 1. Extract from each source

- Observations. What the person did, experienced or felt, with context (when, where, how often, with whom).
- Quotes. Verbatim, specific and vivid. Attribute to participant type ("admin at a 200-person company"), not to a name.
- Behaviors versus stated preferences. What they do outweighs what they say they want. Note contradictions such as asking for a feature but never using similar ones.
- Pain points, workarounds (unmet needs in disguise) and unmet needs.
- Positive signals. What works, moments of delight.
- Intensity. Emotional language, how often it happens, effort spent working around it, cost when it goes wrong.

A quote is evidence, not a finding. The finding is what the quote means.

## Step 2. Thematic analysis

1. Familiarize. Read everything once before coding anything.
2. Code. Tag each observation, quote and data point with descriptive codes. Be generous; merging codes later is easier than splitting.
3. Develop themes. Group related codes into candidate themes that say something important about the research question.
4. Review. Check each theme against the data. Enough evidence? Distinct from the others? Do they tell a coherent story?
5. Define. Name each theme and describe it in one or two sentences.
6. Report themes as findings with evidence.

## Affinity mapping

1. Write each observation, quote or data point as its own note. One idea per note.
2. Cluster by similarity, letting categories emerge rather than starting from preset ones.
3. Label each cluster with its common thread.
4. Group clusters into higher-level groups if patterns appear.
5. Read the themes from the clusters and how they relate.

Move notes freely; the first grouping is rarely the best. A cluster that grows too big is usually two themes. Outliers are interesting; do not force every note into a cluster.

## Across participants

- Count how many participants support each theme.
- Look for segments. Do different kinds of users show different patterns?
- Surface contradictions. Disagreement often reveals a segment or a context difference.
- Note surprises that challenge what the team assumed.

## Triangulation

- Method triangulation. The same question through different methods (interviews, survey, analytics).
- Source triangulation. The same method with different participants or segments.
- Time triangulation. The same observation at different points in time.

A finding backed by several methods and sources is much stronger than one backed by one.

## Surveys

Quantitative answers.
- Check the response rate and who responded. Low response can bias the result, and non-responders may differ systematically.
- Look at the distribution, not only the average. A 3.5 average can mean everyone is lukewarm or half love it and half hate it.
- Segment. Totals hide differences.
- Be careful with small samples and small differences. A 0.1 point move in NPS is noise.
- Likert scales are ordered categories. The step from agree to strongly agree is not necessarily the same size as from neutral to agree, so prefer medians and distributions over means.
- Compare against earlier surveys or published benchmarks where they exist.
- Cross-tabs show association, not cause.

Open-ended answers. Treat each like a short interview note. Code it, count themes, pull representative quotes. Themes that appear here but not in the structured questions are things nobody thought to ask; flag them.

## Qualitative and quantitative together

Qualitative work shows what is happening and why, and generates hypotheses. Quantitative work shows how much and how many, and tests them. Go back to qualitative work to explain surprises in the numbers.

- Use numbers to prioritize themes. A theme matters more if usage data shows it affects many users.
- Use stories to explain numbers. A retention drop is a number; interviews show it came from a confusing onboarding change.
- Present them together. "47 percent of surveyed users report difficulty with X, and interviews show this is because of Y."
- When they disagree, check whether they measured different populations, whether stated preference differs from behavior, and whether the survey question captured what you think. Report the disagreement and investigate; do not quietly pick one.

## Prioritize findings

| Frequency | Impact | Treatment |
| --- | --- | --- |
| High | High | Top priority |
| Low | High | Important for a segment |
| High | Low | Quality-of-life improvement |
| Low | Low | Note, deprioritize |

Aim for five to eight strong findings rather than twenty weak ones. A finding from two interviews is a hypothesis, not a conclusion.

## Personas from evidence

1. Find behavioral clusters (goals, contexts, behaviors) across participants.
2. Name the variables that separate clusters (company size, skill level, usage frequency, main use case).
3. Write a profile per cluster.
4. Size each with quantitative data where possible.

```text
[Persona name], [one-line description]

Who they are. Role, company type and size, experience, how they started using the product.
What they are trying to do. Main goals and jobs, how they measure success.
How they use the product. Frequency, depth, key workflows, tools used alongside.
Pain points. Top three frustrations or unmet needs, and their workarounds.
What they value. What matters most, what would make them switch or leave.
Quotes. Two or three verbatim.
```

Three to five personas is usually enough. Define them by behavior, not demographics. Never invent them from assumptions. Update them as the product and market change. A persona that changes no decision is not useful. Detailed persona and journey methods may also appear in the user research topics of this folder.

## Size the opportunity

For each finding or opportunity, estimate users affected, how often they hit it (daily, weekly, monthly, once), severity (blocker, significant friction, annoyance) and value (upgrade, retention, acquisition). Impact is roughly users times frequency times severity. Also weigh evidence strength (several sources over one, behavior over stated preference), fit with strategy, and feasibility.

Show the math and the assumptions. "About 2,000 users a month hit this, based on ticket volume. Interviews suggest 60 percent of them see it as a significant blocker." Use ranges, not false precision ("1,500 to 2,500 users a month", not 2,137). Rank opportunities against each other.

## Output

```markdown
## Research synthesis: [study name]
Method: [interviews, survey, usability test]. Participants: [N]. Dates: [range]. Researcher: [name].

### Executive summary
[Three or four sentences.]

### Key findings
#### [Finding as one sentence]
Evidence. [Quotes with participant type, data points.]
Frequency. [X of Y participants or sources.]
Impact. [On the user and the business.]
Confidence. [High, medium or low, with why.]
Implication. [What it means for the product.]

### Insights and opportunities
| Insight | Opportunity | Impact | Effort |
| --- | --- | --- | --- |

### Segments
| Segment | Characteristics | Needs | Rough size |
| --- | --- | --- | --- |

### Recommendations
1. [High priority. Specific action, tied to findings.]
2. [Medium priority.]
3. [Lower priority.]

### Open questions
- [What we still do not know, and the method that could answer it]

### Method notes
[How it was run, limits, possible biases.]
```

Each finding should stand on its own. Recommendations must be specific ("add a progress indicator to setup", not "improve onboarding").

## Mistakes to avoid

- Forcing findings into a story decided in advance.
- Mixing observation and interpretation. "5 of 8 users clicked the wrong button" is an observation; "the button placement is confusing" is an interpretation.
- "Most users" instead of "7 of 10 users".
- Averages without distributions.
- Too many themes.

## Related

- [customer-voice.md](customer-voice.md) shares customer quotes. It collects the raw quotes.
- [user-research-planning.md](user-research-planning.md) shares research plan and sample size. It plans the study this synthesizes.
- [interview-craft.md](interview-craft.md) shares interview. It runs the sessions.
- [synthesis-and-confidence.md](synthesis-and-confidence.md) shares themes and conflicts. It is the general synthesis method.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md) shares NPS and survey metrics. It covers the quantitative product metrics side.
