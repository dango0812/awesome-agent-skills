# Battlecards, in-deal plays and win/loss analysis

How to build a competitor battlecard, advise on one deal against a named competitor, and find out from closed deals why you win and lose.

Keywords: battlecard, battle card, win loss, win/loss analysis, win rate, loss reasons, closed deals, objection handling, competitive deal, sales enablement, competitive intelligence, trap questions, 배틀카드, 수주 분석, 실주 분석, 승률, 영업 지원, 경쟁 딜

## Battlecard

A one-page reference for sales and marketing on one competitor. Refresh it at least each quarter, right after a major competitor announcement, and whenever win/loss data shows something new.

```markdown
# Battlecard: [Competitor]
Last updated: [date]. Win rate against them: [N of M deals, period], if tracked.

## Quick overview
- What they do: [one sentence]
- Target customer: [...]
- Pricing model: [summary]
- Recent moves: [dated]

## Their pitch
- How they describe themselves, their tagline
- Their top three claimed differentiators

## Where they are strong (be honest)
- [Strength, with review or customer evidence]

## Where they are weak
- [Consistent complaint from reviews, with source]
- [Technical limit or gap]

## Our differentiators
| Differentiator | Why it matters to the customer | Proof |
| --- | --- | --- |

## Objection handling
| If the prospect says | Respond with |
| --- | --- |
| "[Competitor] does X too" | How our approach differs, with proof |
| "[Competitor] is cheaper" | What the difference buys, total cost over time |
| "I've heard good things about them" | They are strong at X; where we differ is Y |

## Questions to ask early (landmines to set)
- "How do you handle [area where they are weak] today?"
- "How important is [capability we have and they lack]?"
- "Have you considered [risk our product reduces]?"

## Questions they will plant (landmines to defuse)
- [Question], our prepared answer

## Win and loss themes
- Why we win against them: [pattern, N of M]
- Why we lose to them: [pattern, N of M]
- Who tends to pick them, who tends to pick us

## Customer quotes
> "[Verbatim]" ([role, account, date, source])

## Sources
```

Keep claims about the competitor sourced and current. Track which objection answers actually work and update them.

## In-deal play against a named competitor

When asked "how do we beat X in this deal":

1. Pull the deal's own context. Stage, people involved, what this customer said (transcripts, emails), their stated needs.
2. Pull the battlecard section for X.
3. Pull how similar deals against X actually ended (same size band, segment, use case).
4. Answer as short text.
   - Where X is strong. Do not pretend otherwise.
   - Where this customer's needs do not match that strength.
   - The one question that brings the difference to the surface.
   - Proof points with sources.
   - What lost similar deals in the past, to avoid.
5. Offer to draft the reply or the objection response (`work-writing`).

## Win/loss analysis

### Data

- CRM closed deals. Account (industry, size), stage reached, amount, created and close dates, lead source, type (new or expansion), owner, won or lost, recorded loss reason, competitor field, and the stage history where available.
- Transcripts and late-stage emails for the biggest wins and losses.
- Interviews with buyers soon after the decision. The most valuable and least biased source, but slow.
- Churn surveys and exit interviews.

CRM notes are available at once but biased toward the seller's story. Default window is the last quarter or 90 days; extend it for low-volume teams so groups have enough deals. Use the CRM's own field and stage names, not assumed ones. If no competitor or loss-reason field exists, say so and work from transcript and email mentions, labeled as such.

### Quantitative pass

- Win rate overall and by rep, lead source, deal size band, industry, type (new or expansion) and competitor.
- Where losses die. The stage each lost deal last reached, as a share of all losses, with median days in that stage.
- Median sales cycle for wins and for losses.
- Median amount for wins and for losses.
- State the sample size beside every rate. A rate from five deals is a hint, not a pattern.

### Qualitative pass

For the five largest losses and five largest wins, read the transcripts and late-stage emails.
- Stated loss reasons (competitor, budget, timing, no decision).
- Objections that appear in losses but not in wins.
- What wins share (several contacts engaged, an executive involved, a specific use case).
- Cite specifics. "[Account], lost at proposal; the call on [date] shows a pricing objection with no follow-up."

### Interview questions

For wins.
- What problem were you trying to solve?
- What else did you evaluate?
- Why did you choose us?
- What almost made you choose someone else?
- What would make you reconsider?

For losses.
- What problem were you trying to solve?
- What did you choose, and why?
- Where did we fall short?
- What could we have done differently?
- Would you consider us again, and under what conditions?

### Common patterns

- Feature gap. A capability we lack is a deal breaker.
- Integration. They connect to tools the buyer already uses.
- Pricing structure. Not always cheaper; a different model (per seat versus usage) fits better.
- Incumbent. Switching cost keeps the buyer where they are.
- Sales execution. A better demo, faster answers, more relevant case studies.
- Brand and trust. The buyer picks the safer name.

Separate product reasons from non-product reasons (price, brand, relationship, timing). Segment by deal type, size and industry. Track the top three to five reasons over time to see whether they move.

### Write-up

```markdown
## Headline
[Two sentences on the pattern that matters most, with numbers. Example shape: "62 percent of losses die at stage 2 with no economic buyer found; wins are three times as likely to have three or more contacts engaged by stage 2."]

## Win rate by cut
| Cut | Wins | Losses | Win rate | Deals |
| --- | --- | --- | --- | --- |

## Where losses die
| Stage | Share of losses | Median days in stage |
| --- | --- | --- |

## Loss reasons
[From CRM and transcripts, with examples]

## What wins have in common
[Pattern, N of M wins]

## Largest losses
- [Account]: [what happened, one line, with evidence]

## Recommended actions
- Process or enablement change tied to the headline
- Coaching: which reps, on what
- Data: what to start capturing where a pattern is suspected but unproven
```

Pitfalls. Do not let recent anecdotes outweigh patterns. Include both wins and losses. Keep facts apart from interpretation. This analysis only reads; any change to CRM fields is proposed to the user, not made.

## Weekly competitive digest

On a schedule, list what changed. New competitive deals, closed wins and losses against each competitor, new customer mentions with quotes, and the competitors' new public moves (launches, pricing, leadership), each sourced. Refresh the battlecards from it. A quiet week is one line. Actions the user did not set up the schedule to take become proposals in the output.

## Related

- [competitive-analysis.md](competitive-analysis.md) shares competitors and positioning. It is the full landscape behind the battlecard.
- [customer-voice.md](customer-voice.md) shares customer quotes. It is the quote pipeline for battlecards and win/loss.
- [account-research.md](account-research.md) shares deals and CRM. It researches one prospect.
- [interview-lenses-customer.md](interview-lenses-customer.md) shares win/loss interview. It covers running the buyer interview itself.
