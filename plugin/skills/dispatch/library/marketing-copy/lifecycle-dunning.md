# Dunning and failed payment recovery

Recover failed subscription payments and prevent them, covering the timeline, pre-dunning (card expiry alerts, card updaters, backup methods, renewal notices), decline types and retry rules, two retry schedules, the dunning email sequence with templates, grace periods and access, in-app notices, billing event hooks, metrics, benchmarks and the return math.

Keywords: dunning, failed payment, involuntary churn, payment recovery, smart retries, decline codes, card updater, card expiry email, grace period, past due, billing webhook, recovery rate, 더닝, 결제 실패, 비자발적 이탈, 결제 재시도, 카드 만료 안내, 유예 기간, 미납 회수

Context is in [lifecycle-churn.md](lifecycle-churn.md). Sources say failed payments cause 20 to 50 percent of subscription churn and that much of it is recoverable (unverified range; measure yours). An industry estimate of 129 billion dollars a year lost to involuntary churn is often quoted (unverified).

## Timeline

Thirty to seven days before: pre-dunning. Day 0: the payment fails, first retry and first email. Days 1 to 3: second retry and email. Days 3 to 5: third retry. Days 5 to 7: fourth retry and third email. Days 7 to 10: final retry and final warning. Days 10 to 14: grace ends and the account is paused or cancelled. After that, win-back.

## Pre-dunning

- Card expiry alerts: email 30, 15 and 7 days before ("your card ending in 4242 expires next month"; "update now, it takes 30 seconds") plus an in-app banner three days before.
- Card updater programs from the major card networks refresh stored numbers and expiry dates automatically; the source says they cut hard declines from expired or replaced cards by 30 to 50 percent (unverified). Many billing platforms enable them by default; others need the processor to switch them on.
- Backup payment method: asking at signup converts poorly, after the first successful payment is better, after a recovered failure is best because they just felt the pain.
- Pre-billing notice: for annual or high-value plans, email 3 to 7 days before renewal with amount, date, what is included and an update link. Some auto-renewal laws require it.

## Declines and retries

| Decline | Type | Action |
|---|---|---|
| Insufficient funds | Soft | Retry in 2 to 5 days, after typical paydays |
| Generic decline | Soft | Retry two to four times over about a week, then email |
| Processing error | Soft | Retry within 24 hours |
| Expired card | Hard | Card updater first, then ask for a new card |
| Card replaced or not supported | Hard | Card updater usually handles it |
| Do not honor | Ambiguous | One more try in about 3 days, then ask them to contact their bank or use a new card |
| Authentication required | Strong customer authentication | Send the customer to authenticate |
| Fraud flagged, lost or stolen | Hard | Never retry (raises chargeback risk); email at once |

Retry tips from the sources: retry on the day of the month the payment last succeeded, after common paydays (the 1st and 15th), on weekday mornings around 8 to 10 local time rather than weekends. Machine-learned retry features in billing platforms typically run several attempts over three to four weeks and are claimed to recover more than fixed schedules (unverified); do not run them alongside a manual schedule, as they conflict.

Two manual schedules from the sources, use one:

- Short: day 1 (24 hours), day 3, day 5, day 7, final day 10, then grace.
- Spread: day 3 (often the most successful retry), day 8 (catches monthly pay cycles), day 13, then cancel or pause on day 16.

## Dunning emails

Rules: a direct link to the payment page (no login if possible), what they will lose, no blame ("your payment did not go through", never "you failed to pay"), a support contact, specific subject lines, and plain text, which the source says beats designed emails for dunning (unverified).

1. Day 0, friendly. Subject: "Action needed, your payment did not go through." "We tried to charge your card ending in 1234 for your subscription (29 dollars) and it did not go through. This happens; a quick card update usually fixes it. Your access is not affected yet. We will retry automatically, but updating is fastest. Reply if you need help."
2. Day 3, helpful. Subject: "Quick reminder, update your payment." Still unable to process; takes 30 seconds; your projects and team access are safe, but a valid payment method keeps the account active.
3. Day 7, direct. Subject: "Your account will be paused in 3 days." Several attempts failed; if payment is not received by the date, you lose access to named features, projects and team members; data is not deleted and you can reactivate anytime.
4. Day 10 to 12, final. Subject: "Last chance to keep your account active." Paused tomorrow; data saved for a stated period; reactivate by updating the card; "if you meant to cancel, no action needed".
5. Optional, day 15 to 16, matter-of-fact. "Your account is paused (or cancelled)", with a reactivate link.

## Grace period and access

Grace lasts 7 to 14 days after the final retry, with background retries, a past-due banner and continued emails. Access options: full access (recommended for business accounts; respectful and recovers more, with some risk of abuse), read-only (recommended for consumers; urgency without data-loss fear: "update payment to resume full access"), or immediate lockout (not recommended except for very cheap plans; it damages the relationship and recovers less).

After grace, pause rather than delete. Then: day 1 "your account is paused", day 7 "your data is still here", day 30 a win-back offer, day 60 a final win-back, day 90 a data deletion warning if you delete.

In the app, show a banner on every page load during dunning ("your payment of 29 failed, update your card to avoid losing access", update and dismiss buttons, back next session), and for the final warning a modal naming their projects and team members with "update payment method" and "remind me later". Do not block the product.

## Billing event hooks

Wire account state to billing events rather than dates: a payment failed event starts dunning; an invoice paid event stops dunning and restores access; subscription updated and deleted events track status changes and final cancellation. Check your provider's exact event names in its current documentation before wiring; one source notes that one provider's newer billing product uses dot-separated names such as transaction.payment_failed, subscription.past_due and subscription.canceled (a scheduled cancellation first emits subscription.updated, so keep access until the change takes effect), and that a failed one-off transaction is not subscription churn. Do not mix event names across a provider's product generations. Hosted billing platforms differ in how much of retries, emails and card updating they manage for you; vendor setup paths are not reproduced here.

## Metrics and benchmarks

| Metric | Formula | Source targets (unverified, they disagree) |
|---|---|---|
| Recovery rate | Recovered over failed | 50 to 60 percent in one, 25 to 40 in another |
| By decline type | Recovered over failed per type | Soft 70 percent plus, hard 40 percent plus |
| Time to recovery | Days from failure to payment | Under 5 to 10 days |
| Pre-dunning prevention | Prevented over expected failures | 20 to 30 percent |
| Card updater hit rate | Cards updated before outreach | 15 to 25 percent of failures |
| Recovery by email and by retry | Which step converts | Usually the first retry |
| Revenue recovered and lost | Monthly sums | Track trends |

Open and click rates on dunning emails (the source suggests 60 percent and 30 percent) suffer from unreliable opens; judge by payments recovered. Involuntary churn by stage, from one source (unverified): early companies 3 to 5 percent of monthly revenue a month, aiming for 1 to 2; growth 2 to 4, aiming for 0.5 to 1.5; scale 1 to 3, aiming for 0.3 to 0.8.

A quick sizing before any tooling decision, with assumed inputs: 1,000 customers at 3 percent monthly churn lose 30 a month; if 30 percent of that is involuntary, 9 leave through failed payments; recovering 40 percent of those keeps 3.6 customers a month, which at 100 a month each is 360 of monthly revenue kept, or 4,320 over a year from one month's cohort alone (lab-checked). Kept customers keep paying, so the yearly effect compounds beyond this.

Return math with assumed numbers: 10,000 a month of failed invoices; collecting 30 percent (3,000) at baseline against 60 percent (6,000) in the scenario adds 3,000 a month, or 36,000 a year. With tooling at 200 to 500 a month, recovered cash over tooling cost is 6 to 15 times, and net of tooling (3,000 minus 500, over 500 is 5; 3,000 minus 200, over 200 is 14) 5 to 14 times, before labor and payment fees (lab-checked). Validate the 60 percent against your own baseline. One source suggests a third-party dunning tool usually pays off for teams under about 500,000 a month in revenue without engineering time, and building in-house above that (heuristic).

## Related

- [lifecycle-churn.md](lifecycle-churn.md), involuntary churn, the wider program.
- [lifecycle-cancel-flows.md](lifecycle-cancel-flows.md), voluntary churn, the other half.
- [lifecycle-email-types.md](lifecycle-email-types.md), billing email, renewal and annual emails.
- [lifecycle-winback.md](lifecycle-winback.md), win back, after the account is paused.
