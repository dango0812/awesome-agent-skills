# Crisis communications

Respond fast, honestly and without making things worse when something goes wrong (a breach, an outage, a viral complaint, an executive controversy, a billing error), with severity tiers, a first-hour checklist, channel order, playbooks by crisis type and statement templates.

Keywords: crisis communications, crisis pr, holding statement, incident statement, data breach notice, outage statement, apology statement, billing error, postmortem, severity tiers, spokesperson, reputation management, 위기 커뮤니케이션, 위기 대응, 사과문, 장애 공지, 개인정보 유출 공지, 사후 보고서

## Get the facts first

Before drafting, establish what actually happened (confirmed fact separated from rumor), who is affected (customers, staff, the public, a group, regulators), the exposure (contained, unfolding, likely to worsen), what is already public (social, press, internal only), and what legal, security or engineering can confirm now versus what is under investigation. Never assert anything unconfirmed. A statement walked back in 24 hours does more damage than a slower accurate one.

## Legal, regulatory and safety exposure

For a data breach, injury or safety risk, lawsuit or regulator, involve legal counsel before admitting fault, describing cause or publishing anything beyond a holding statement. Breach notification deadlines and required content vary by jurisdiction and data type, so counsel decides what applies, and no deadline is stated unless counsel confirmed it. Keep the legal position and the public statement as separate documents. Counsel decides what can be said, the statement says it in plain human words. Headless, an agent drafts only and publishes nothing in a crisis ([loops-operating.md](loops-operating.md) always-escalate list).

## Principles

- Speed matters, accuracy matters more. Silence reads as incompetence or concealment, a wrong statement reads as dishonesty.
- One spokesperson and one channel of record. Mixed messages become their own crisis.
- Acknowledge before explaining. Readers scan for "am I affected and what do I do".
- Apologize without "but". Once counsel clears accepting responsibility, say sorry, say what you are doing, and stop.
- Keep updating on a stated cadence ("next update by 6 pm Eastern"), even when the update is "still investigating".

## Severity tiers

When unsure, go one tier up, since under-responding looks worse than over-responding.

| Tier | Examples | Response |
|---|---|---|
| 1, contained | One feature bug, an isolated complaint thread, a minor copy mistake | Support or community replies directly, no public statement |
| 2, visible | Degraded service, a complaint gaining traction, a marketing claim called out | Public acknowledgment on the status page or social, owned by the support or marketing lead |
| 3, significant | Full outage, billing error across many customers, a widely shared customer-harm story | Executive-reviewed statement on status page, email and social, with a named spokesperson |
| 4, severe | Data breach, security incident, executive misconduct, safety issue, regulatory inquiry | Counsel-reviewed statement, executive spokesperson, a dedicated incident page, possible notification duties |

## The first 60 minutes

1. Confirm facts with people who have direct knowledge, not secondhand summaries.
2. Set the tier, and for tier 4 bring in counsel now.
3. Name the spokesperson and the channel of record.
4. Publish a holding statement with no unconfirmed claims about cause or scope.
5. Tell staff before or alongside going public (what is happening, what to say if asked, where to route press and customer questions).
6. Set and publish the next update time.

## Channel order

1. Directly affected people first, by individual email or in-app notice, especially for breaches and billing errors.
2. The internal note, in parallel.
3. The status or incident page, the linkable source of truth.
4. Owned social posts that link to the full statement (character limits force omissions that look evasive).
5. Press. If reporters are asking, answer directly, but press never hears before affected customers.

## Playbooks

| Type | First move | Watch for |
|---|---|---|
| Data breach or security incident | Confirm scope with security and involve counsel before any claim about what was or was not exposed | "No sensitive data was affected" is the line most often walked back |
| Outage | Status update within minutes, even if only "investigating" | Never promise a fix time you cannot keep, give the next update time instead |
| Executive misconduct | Legal and board involvement first, accuracy outranks speed | A statement that protects the executive over the people affected |
| Customer-harm story going viral | Contact the customer privately before replying publicly | Arguing facts in public threads |
| Billing or pricing error | Confirm scope (customers, money), then announce the fix | Waiting to be asked, refund or credit proactively |
| Layoffs leaking | Move the internal announcement up so staff hear it from the company | Leaving the leak unanswered |
| Misleading marketing claim called out | Name the claim, correct it, explain the fix | Defending intent |

## What not to do

Go silent. Delete criticism (it gets screenshotted and becomes a cover-up story). Issue a non-apology ("sorry if anyone was affected"). Speculate ("we believe this may also have affected"). Admit fault or cause before facts and counsel allow. Put legal language into the human statement ("the company denies any wrongdoing" inside an apology). Bury the news under paragraphs of context.

## Templates

Fill every bracket with real specifics before anything ships.

```text
Holding statement (first 30 to 60 minutes)
We are aware of [specific issue]. We are investigating and will share a full update by [time].
[Optional: status page link or workaround.]
```

```text
Full incident statement
[What happened, one or two plain sentences.]
[Who is affected, specifically: plan, sign-up dates, region.]
[What is confirmed and what is still under investigation.]
[What we are doing now.]
[What affected people should do, if anything.]
[When the next update comes.]
[A direct contact for questions.]
```

```text
Security incident notice (counsel review required)
Subject: Important security update about your [company] account
We are writing about a security incident that [affected / may have affected] your account.
What happened: [how and when it was found, by whom].
What information was involved: [exact; if still being confirmed, "we have confirmed X; we are checking whether Y was affected and will update you by [date] either way"].
What we have done: [containment, for example patched, rotated credentials, outside audit].
What you should do: [concrete steps, such as reset your password, turn on two-factor sign-in, watch statements for specific activity].
What we are changing: [the prevention step].
[Apology, once counsel clears it.] Questions: [contact], we reply within [timeframe].
```

```text
Outage, initial
We are seeing [specific symptom] affecting [scope]. We are investigating and will update by [time].

Outage, resolved
Resolved as of [time]. Root cause: [plain summary]. Duration: [start] to [end], affecting [scope].
What is changing: [prevention step]. We are sorry for the disruption. [Credit details, applied automatically.]
```

```text
Customer harm apology (after contacting the customer privately)
We saw [customer]'s experience with [situation], and we are sorry. [What went wrong, no "if".]
[What we are doing to make it right for them.]
[The specific change so it does not happen to others.]
We have contacted [customer] directly and will keep working with them until it is resolved.
```

```text
Billing error
We found an error that [specific issue and dates], affecting [number or share] of customers.
We have already [refunded / credited / fixed]. You do not need to do anything; it will appear by [date].
If not, contact [channel]. It happened because [honest root cause]; we fixed it and added [safeguard].
We are sorry for the trouble.
```

```text
Public postmortem (tiers 3 and 4, after root cause is confirmed)
Summary: what happened, impact, duration.
Timeline: [time, event] from introduction to full resolution.
Root cause: specific technical or process cause, never "a configuration issue".
Impact: who and what, scope, duration.
What we are changing: specific, checkable changes.
What went well, and what we would do differently in the response.
```

## After the crisis

1. A public postmortem for tiers 3 and 4 with specific, checkable commitments.
2. A separate internal retro on the response process ([../retro.md](../retro.md)).
3. Track every promise (fix, credit, policy change) and post a follow-up when it ships.
4. Watch sentiment for one to two weeks, since a second wave often follows a new detail.

Review before publishing. Does the response match the tier? Were affected people told first? Does it claim only what is confirmed? Has counsel reviewed anything involving breaches, injuries, lawsuits or regulators? Is there one spokesperson and channel? Who owns the next update and when?

## Related

- [pr-strategy.md](pr-strategy.md), public relations, the proactive side of PR.
- [loops-catalog-3.md](loops-catalog-3.md), brand mention monitoring, catching a crisis early.
- [brand-review.md](brand-review.md), tone by situation, incident tone guidance.
- [../work-writing/customer-replies.md](../work-writing/customer-replies.md), customer replies, answering individual complaints.
