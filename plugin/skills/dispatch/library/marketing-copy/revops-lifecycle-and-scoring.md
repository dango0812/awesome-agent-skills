# Revenue operations: lifecycle stages and lead scoring

Define when a lead is ready for sales: revops principles, lifecycle stages with entry and exit rules, MQL needing both fit and engagement, handoff service levels, rejection codes and recycling, outbound stages and fields, fit, engagement and negative scoring templates, example models by motion, and setting a threshold on a clean holdout without leakage.

Keywords: revenue operations, revops, lead lifecycle, lifecycle stages, mql, sql, lead scoring, fit score, engagement score, negative scoring, handoff sla, lead recycling, scoring threshold, 레브옵스, 리드 생애주기, 마케팅 적격 리드, 영업 적격 리드, 리드 스코어링, 적합도 점수, 참여도 점수, 리드 재활용

Routing and speed to lead are in [revops-routing.md](revops-routing.md); pipeline stages, automation, hygiene and the metrics dashboard are in [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md). Pipeline forecasting is in [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md).

## Before starting

Read the product context, then learn: the go-to-market motion (product-led, sales-led or hybrid), average contract value, sales cycle length, the stack (CRM, marketing automation, scheduling, enrichment), how leads are handled today and what breaks, and the goal (conversion, speed to lead, handoff leaks, a build from scratch). Also: leads per month, the current MQL definition, where leads get stuck, and whether marketing and sales have service levels today. Work with what you have.

## Principles

- One source of truth: a single system of record for every lead and account, normally the CRM, with everything synced to it.
- Define before you automate: stage definitions, scoring and routing on paper first; automating a broken process breaks things faster.
- Measure every handoff: marketing to sales, SDR to AE, AE to customer success. Each needs a service level, tracking and an accountable owner.
- Agree on definitions: if marketing calls something an MQL and sales will not work it, the definition is wrong. Alignment meetings are not optional.

## Lifecycle stages

| Stage | Entry | Exit | Owner | On entry |
|---|---|---|---|---|
| Subscriber | Opted in to blog, newsletter or updates; no company info needed | Gives company info, visits three or more pages in a session, or downloads gated content | Marketing, automated | Newsletter nurture; start engagement scoring |
| Lead | Name, email and company, from a form, enrichment or import | Reaches the MQL threshold or is qualified by hand | Marketing | Enrich; start scoring; add to nurture |
| MQL | Meets both fit and engagement thresholds, or takes a high-intent action (demo request, pricing visit plus a form) | Sales accepts (SQL), rejects with a reason code, or no response within the service level (escalated) | Marketing handing to sales | Instant alert to the rep; a task with a 4-hour service level; pause nurture; attach recent activity |
| SQL | A qualifying conversation confirmed at least two of budget, authority, need and timeline | Opportunity created with a value, or disqualified with a reason | Sales (SDR or AE) | Update the stage; notify the AE if an SDR qualified it |
| Opportunity | Formal opportunity with value, close date and stage | Closed won or lost | AE | Pipeline reporting; deal tasks; notify customer success if likely to close |
| Customer | Closed won, contract signed, payment terms set | Churns, expands or renews | Customer success or account management | Onboarding; assign a manager; kickoff call; remove from sales sequences |
| Evangelist | A loyalty score of 9 or 10, referrals, or agreement to a case study | Ongoing participation | Customer success and marketing | Advocacy program; case study or testimonial request; referral invitation; featuring with permission |

An MQL needs both fit (does the person match the profile: size, industry, role, stack) and engagement (buying intent: pricing, demo request, repeat visits). A perfect-fit company that never engages is not an MQL; a student downloading every ebook is not either.

## Service levels

| Handoff | Metric | Target | Escalation |
|---|---|---|---|
| MQL to SQL | First contact attempt | Within 4 business hours | Alert the sales manager at 4 hours |
| | Qualification decision | Within 48 hours | Auto-escalate at 48 hours |
| | Meeting scheduled if qualified | Within 5 business days | Flag in the weekly pipeline review |
| SQL to opportunity | Discovery call | Within 3 business days | Alert the AE's manager |
| | Opportunity created | Within 5 business days | Pipeline review flag |
| Opportunity to close | Proposal after demo | Within 5 business days | Manager alert |
| | Stale in stage | 2 times the stage's average days | Pipeline review flag |
| | Close date pushed twice | Immediately | Forecast review |

## Rejection and recycling

| Code | Reason | Recycle action |
|---|---|---|
| FIT-01 | Company too small | Nurture; re-score if it grows |
| FIT-02 | Wrong industry | Archive, no recycling |
| FIT-03 | Wrong role or no authority | Nurture; watch for org changes |
| ENG-01 | No response after three attempts | Recycle to nurture in 90 days |
| ENG-02 | Interested, bad timing | Nurture; re-engage in 60 days |
| QUAL-01 | No budget | Recycle in 90 days |
| QUAL-02 | Locked into a competitor | Recycle; trigger before their renewal |
| QUAL-03 | Not a real project | Archive, no recycling |

Recycling workflow: sales rejects with a code; the stage becomes "Recycled"; the lead enters a separate recycling nurture (every two weeks or monthly, industry insight, case studies, product news, for six months, then archive if silent); the engagement score resets while fit is kept; a high-intent action re-routes it to sales flagged "Recycled MQL"; track recycled MQL conversion separately.

## Outbound stages

Outbound contacts never convert on a form and most never reply, so give them their own stages instead of hiding them under "Lead".

| Stage | Entry | Exit | Owner |
|---|---|---|---|
| Targeted | On an outbound list: fit checked, email verified, tier assigned | Enrolled in a sequence, or skipped | SDR or outbound owner |
| In sequence | First touch sent | Any reply, sequence finished, or opted out | SDR |
| Replied | Any human reply on any channel | Classified within one business day | SDR |
| Positive | Interest or a request for information | Meeting booked, or quiet for 14 days | SDR |
| Meeting booked | Invite accepted | Held or no-show | SDR handing to AE |
| Meeting held | The meeting happened | Qualified into an opportunity or recycled | AE |
| Opportunity | Same definition as inbound | Won or lost | AE |
| Not now | Asked to be contacted later | Reminder date reached, back to targeted | SDR |
| Suppressed | Opted out, bounced, hostile, customer or competitor | Never, unless they opt back in | System |

Fields on every outbound contact: source list and data provider; the signal type and date; tier; the sequence and step that drew the reply; reply channel; reply type ([outbound-reply-handling.md](outbound-reply-handling.md)); last verification date and result. Positive replies get a human response within minutes in business hours, with a meeting proposal in that first response; SDR-booked meetings move to the AE with the account brief and the full thread. When an outbound contact fills a form or signs up, keep the outbound history and owner and record the inbound action; do not let inbound workflows reassign the contact or restart a nurture mid-conversation.

## Scoring

Three dimensions:

- Fit (explicit, who they are): company size, industry, revenue, title, seniority, department, stack, geography.
- Engagement (implicit, what they do): page visits (pricing, demo, case studies count more), downloads, webinars, email clicks, product usage for product-led businesses.
- Negative: competitor domains, student or personal addresses, unsubscribes, complaints, title mismatches.

### Fit template

| Attribute | Criteria and points |
|---|---|
| Company size | 1 to 10: +5; 11 to 50: +10; 51 to 200: +15; 201 to 1,000: +20; over 1,000: +15 (or +25 if enterprise-focused) |
| Industry | Primary target +20; secondary +10; other 0 |
| Revenue | Under 1M +5; 1M to 10M +10; 10M to 100M +15; over 100M +20 |
| Geography | Primary market +10; secondary +5; other 0 |
| Title | C-suite +25; VP +20; director +15; manager +10; individual contributor +5 |
| Department | Primary buying department +15; adjacent +5; unrelated 0 |
| Role in the decision | Decision maker +20; influencer +10; end user +5 |
| Stack | Uses a complementary tool +15; uses a competitor +10; uses the tool you replace +20 |
| Stack maturity | Modern cloud stack +10; legacy +5 |

### Engagement template, with decay

| Signal | Points | Decay |
|---|---|---|
| Demo request, contact-sales form | +30 each | None |
| Free trial signup | +25 | None |
| Pricing page visit | +20 | -5 a week |
| ROI calculator used | +20 | -5 every two weeks |
| Case studies (2 or more), comparison page | +15 each | -5 every two weeks, -5 a week |
| Webinar attended | +15 | -5 a month |
| Webinar registration, whitepaper | +10 each | -5 a month |
| Three or more blog visits in a week | +10 | -5 every two weeks |
| Email click | +5 per click | -2 a month |
| Three or more email opens, social engagement | +5 | -2 a month |
| Single blog visit, newsletter open | +2 | -2 or -1 a month |
| Single open, homepage only | +1 | -1 a month or week |

Product-led usage: account created +15 and onboarding completed +20 (no decay); core feature used three or more times +25 (-5 a month inactive); teammate invited +25; usage limit hit +20 (-10 a month); data exported +10; integration connected +15; active five or more days +20 (-10 every two weeks inactive).

Opens are unreliable since mail privacy features open tracked mail automatically; weight clicks and visits over opens.

### Negative signals

| Signal | Points | Note |
|---|---|---|
| Competitor domain | -50 | Flag for review |
| Student address | -30 | Sometimes valid |
| Personal address | -10 | Adjust for small-business sellers |
| Unsubscribe | -20 | |
| Hard bounce | -50 | Remove from scoring |
| Spam complaint | -100 | Remove from all sequences |
| Student or intern title | -25 | |
| Consultant title | -10 | May be evaluating for a client |
| No visit in 90 days | -15 | Decay |
| Invalid phone | -10 | Data quality |
| Careers page only | -30 | Likely a job seeker |

### Example models

| Model | Weighting | Fit | Engagement | Negative | Threshold | Recalibrate |
|---|---|---|---|---|---|---|
| Product-led, contract 500 to 5,000 | 30% fit, 70% engagement | Size 10 to 500 +15, target industry +10, manager or above +10, complementary tool +10 | Free account +15, onboarding +20, core feature 3 times +25, teammate invited +25, limit hit +20, pricing visit +15 | Personal email -10, no login in 14 days -15, competitor -50 | 60 | Monthly |
| Enterprise sales-led, contract 50,000 and up | 60% fit, 40% engagement | Size 500 or more +20, revenue 50M or more +15, target industry +15, VP or above +20, decision maker confirmed +15, uses a competitor +10 | Demo +30, several stakeholders engaged +20, executive webinar +15, ROI guide +10, pricing twice +15 | Under 100 employees -30, individual contributor only -15, competitor -50 | 75 | Quarterly |
| Mid-market hybrid, contract 5,000 to 25,000 | 50% each | Size 50 to 1,000 +15, target industry +10, manager to VP +15, target geography +10, complementary tool +10 | Demo or trial +25, pricing +15, case study +10, webinar +10, 3 or more email clicks +10, 5 or more blog pages +10 | Personal email -10, no engagement in 30 days -10, competitor -50, student -25 | 65 | Quarterly |

Thresholds typically land between 50 and 80 on a 100-point scale, and each belongs only to its own point table. Your own closed-won data, used as below, beats any example.

Common mistakes: weighting downloads too heavily (research is not buying intent), no negative scoring, setting and forgetting (recalibrate at least quarterly), scoring all pages equally.

## Setting the threshold honestly

1. Define the decision and outcome: for example, score each eligible lead at its first qualification review and predict a win within 90 days (a horizon fitted to the cycle). Take the full eligible cohort, including leads never promoted, keep won and lost outcomes, and hold unresolved leads aside until their window matures.
2. Rebuild features as of decision time, using only attributes and events the CRM had received by then. Current CRM values and lifetime activity are not historical snapshots; exclude later stage changes, close status, onboarding and teammate invitations that happened after the cutoff. Product events before the cutoff remain valid.
3. Split before tuning: develop weights on earlier cohorts whose outcomes matured before the holdout's first decision, and keep a later, fully observed cohort untouched. Keep contacts and deals from the same account in one part.
4. Choose the threshold from costs and sales capacity: on development data compare precision (wins among flagged leads), recall (flagged wins among all wins), false positives, missed wins and workload against the current routing rule. Catching 80% of wins says nothing about how many non-winners sales must work.
5. Evaluate the frozen rule on the holdout and report cohort dates, cutoff, horizon, eligible and resolved counts, precision, recall, error counts and expected review cost under stated assumptions, against the existing rule on the same population. Small cohorts are inconclusive, and a retrospective score is not proof of extra revenue. Pilot with monitoring and a rollback.

Leakage example: a lead scored 20 at qualification, then earned 20 for onboarding and 25 for a teammate invite after becoming a customer. Scoring today's record gives 65 and seems to clear a 60 threshold, but the score at the decision was 20; the later 45 points cannot be used to claim the rule would have found that win. CRM scoring tools score current properties with time filters, which does not by itself rebuild what was known at a past decision.

Recalibration: monthly for high-volume product-led businesses, quarterly for mid-market, quarterly to twice a year for enterprise. Each time: rebuild the eligible cohort with decision-time snapshots (MQL-only data cannot measure missed wins below the threshold); compare the frozen model with outcomes and the current baseline; propose changes on development data only, separating real drift from missing history, changed definitions and delayed labels; validate on a new later holdout (one used to choose a change becomes development data); version the model and keep the record (cutoff rules, cohort dates, weights, threshold, results, owner, rollback); tell sales and watch the pilot.

Signs it needs recalibration: MQL acceptance below about 30%; sales routinely rejects MQLs as not ready; high scorers do not convert while low scorers do; MQL volume spikes without revenue; product or market changes since the last calibration.

## Deliverables

A lifecycle stage document (definitions, entry and exit, owners, service levels) and a scoring specification (fit and engagement attributes, points, decay, negative signals, threshold and how it was validated), each standalone and ready to build, with platform notes when the CRM is known.

## Related

- [revops-routing.md](revops-routing.md), who gets each lead and how fast.
- [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md), pipeline stages, automation, hygiene, metrics.
- [outbound-reply-handling.md](outbound-reply-handling.md), reply types for outbound stages.
- [../data-analysis/funnel-analysis.md](../data-analysis/funnel-analysis.md), stage conversion analysis.
- [../data-analysis/sales-pipeline-forecast.md](../data-analysis/sales-pipeline-forecast.md), forecasting from the pipeline.
- [lifecycle-email-sequences.md](lifecycle-email-sequences.md), nurture and recycling emails.
