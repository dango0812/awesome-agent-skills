# Data rights, anonymization and data as an asset

Helps decide whether a data source may be used for model training or sharing, how to anonymize before release, what a company's data corpus is worth, and how to prepare data for acquisition diligence.

Keywords: data rights, ai training data, training data consent, lawful basis, gdpr, eu ai act, ccpa, anonymization, k-anonymity, differential privacy, re-identification, data provenance, data monetization, data productization, data licensing, data asset valuation, m&a data diligence, msa carve-out, dpa, 데이터 권리, 학습 데이터, 개인정보 동의, 익명화, 비식별화, 차등 프라이버시, 데이터 수익화, 데이터 자산 가치, 실사

This is not legal advice. Every decision here about training rights, data sharing, productization or diligence needs qualified counsel. Laws and their dates of application change, so check the current text before relying on any date below.

## When to open this

- Someone asks "can we train our model on customer data?"
- A partner wants anonymized data, or the company wants to publish benchmarks from customer data.
- An investor or acquirer asks about the data corpus.
- You must anonymize a dataset before it leaves the team.

Platform and team decisions are in [data-strategy.md](data-strategy.md). Small-group suppression for people data is in [people-analytics.md](people-analytics.md).

## Can we train on this data?

Rate each source on three separate dimensions, then combine them into go, mitigate or no-go.

Origin.

| Origin | Strength |
|---|---|
| First party, explicit opt-in for this purpose | strongest; the person agreed to this specific use |
| First party, terms of service only | weak for a materially new purpose such as training |
| Licensed from a partner | only as strong as the partner's own consent and your license scope |
| Scraped | no consent basis; also copyright and computer-misuse exposure in many places |
| Synthetic | strong, but it inherits the risks of whatever real data seeded it |

Data class.

| Class | What it means |
|---|---|
| Anonymous aggregate | safest, if aggregation really prevents re-identification |
| Behavioral | usually fine with proper consent; watch re-identification |
| Personal data | highest scrutiny; needs a lawful basis and deletion on request |
| Third-party content | files, snippets or transcripts that contain other people's material; copyright exposure |
| Regulated | health, payment card, children's data, biometrics; each has its own consent rules |

Use.

| Use | Risk |
|---|---|
| Personalization inside the product | lowest; often covered by delivering the service the customer bought |
| Fine-tuning your own model | medium; specific opt-in usually needed for anything not anonymous |
| Training a general-purpose model | high; memorization and re-identification risk; rarely acceptable for personal data without specific consent |
| Sharing outside the company | highest; the recipient becomes responsible for the data too |

Example verdicts from one framework, to show the logic.

| Origin, class, use | Verdict |
|---|---|
| scraped, any, any training | no-go |
| terms-of-service only, personal data, fine-tuning | no-go |
| explicit opt-in, personal data, in-product personalization | go |
| terms-of-service only, behavioral, fine-tuning | go with a data protection impact assessment and deletion handling (contested; counsel decides) |
| licensed, anonymous aggregate, general model | go after reviewing the license scope |
| synthetic, anonymous aggregate, general model | go with a provenance log |
| any, regulated, general model | no-go |

Decision steps.

1. List every source you plan to use, internal ones included.
2. Tag each with origin, class and use.
3. Give each a verdict.
4. No-go: record the reason, then drop the source or change the use.
5. Mitigate: name an owner and a fix, and block training until it is done.
6. Go: record the lawful basis and keep a provenance log (which data trained which model).
7. Take the top mitigation items to counsel and the data flows to security.

## The legal frame in brief

Facts below are stated as known in late 2026. Verify before use.

- GDPR applies when data about people in the EU is processed. Article 6(1) gives six lawful bases: consent (a), contract (b), legal obligation (c), vital interests (d), public task (e), legitimate interests (f). Pick one per purpose. For training beyond what users would expect, explicit consent is the most defensible. Legitimate interests needs a documented balancing test, and EU regulators have set out conditions for relying on it for AI models in the European Data Protection Board's Opinion 28/2024.
- Other GDPR articles that come up: 17 (right to erasure), 26 (joint controllers), 28 (processors), 35 (data protection impact assessment).
- The EU AI Act (Regulation 2024/1689) adds data governance duties for high-risk systems in its Article 10 (quality, representativeness, bias examination, provenance). High-risk uses include biometric identification, critical infrastructure, education, employment, access to essential services such as credit and insurance, law enforcement, migration and justice. General-purpose model providers have their own documentation duties. Application dates for the high-risk rules have been subject to proposals for delay. Check the current date of application.
- United States rules are a patchwork. Examples: California's consumer privacy law (CCPA as amended by CPRA) with rights to know, delete and opt out of sale or sharing; New York City's Local Law 144 requiring bias audits of automated hiring tools; Illinois BIPA and the Texas biometric identifier law requiring consent for biometrics; Washington's My Health My Data Act for consumer health data; and state laws on AI in consequential decisions, which have been amended often. Check the current status for the states involved.

## Anonymization before release

- Remove direct identifiers (names, emails, ids), then deal with quasi-identifiers (postcode, birth date, job title, company size) that can be combined to single someone out.
- k-anonymity means every combination of quasi-identifiers in the released data matches at least k records. A k of at least 5 is a common floor for published aggregates. It is a floor, not proof of safety, since k-anonymity does not stop inference when everyone in a group shares the same sensitive value.
- Differential privacy adds calibrated noise so that any one person's presence changes outputs only slightly. Smaller epsilon means stronger privacy. An epsilon of 1 or below is often suggested for sensitive releases, but the right value depends on the use. Treat this as engineering work with review.
- Embeddings and trained models can leak training data through inversion or memorization. Test before exposing them.
- Run a re-identification test: try to find a known person or company in the release.
- Give customers an opt-out from aggregate products and honor it.

## What the data is worth

Score the corpus on five things.

1. Exclusivity. None (public), low (buyable from brokers), medium (available only through certain platforms), high (no equivalent anywhere). Business software usage data is often medium to high.
2. Freshness. Real time beats daily beats weekly. Predictive value decays with age.
3. Breadth. The number of customers covered. Under about 50 is too few for credible benchmarks, 50 to 200 is marginal, 200 to 500 solid, 500+ strong. A narrow vertical with 500 customers can be worth more than a broad product with 5,000.
4. History. One year is anecdote, two to three show trend, five or more allow cycle analysis. It cannot be created later, so buyers value it highly.
5. Behavioral signal. "Usage fell 40 percent in week 8, then the pricing page was opened three times" is worth far more than "customer churned".

One framework maps the combined score to a moat. Strong means a competitor would need two or more years of customers to replicate it. Medium means a funded competitor could match it in 18 to 24 months. Weak means largely replicable. It also suggests strategic acquirers may pay an uplift on the usual revenue multiple for a strong data moat (roughly 1.4 to 1.7 times in that framework) and a little for medium. Those figures are one practitioner's estimates, not market data. Quote them only as such.

Things that cut the value: a high share of customers with contract clauses that limit data use, a failed anonymization audit, and regulated data without a specific consent framework.

## Turning data into a product

| Path | What | Risk | Prerequisites |
|---|---|---|---|
| Benchmark report | periodic anonymized industry aggregates, often free, to build credibility | lowest | anonymization audit with k of at least 5 in every published cell, customer opt-out, a review each cycle |
| Embedding or insight endpoint | an API serving anonymized embeddings or derived signals | medium | memorization testing, a data processing agreement addendum, differential privacy on the pipeline, a pilot with a few opted-in customers |
| Direct licensing | selling access to the data or derivatives | highest | a customer trust assessment signed off by leadership, re-papered or excluded restricted customers, specialist counsel, a proactive customer communication plan, differential privacy, audit clauses in the license |

Trust can be the binding constraint even when it is legal. Delay productization when customer satisfaction is weak, your category is in a public data controversy, customers have raised data concerns, or your sales team sells "we never share your data" as a feature.

## Contract audit, every quarter

1. Pull every signed customer agreement.
2. Search for clauses on data use, training, AI, machine learning, aggregate, anonymized and license back.
3. Tag each customer: clear, aggregate only, no training, or no use beyond their own service.
4. Compute the share in each tag.
5. Decide per tag: re-paper at renewal, live with it, or build a dataset that excludes them.

Older customers often signed older templates, so restricted shares are usually higher than people expect.

## Diligence preparation

Six months before any acquisition talk, have these ready.

- An inventory of customer data with origin, consent flow, contract limits and retention.
- The contract carve-out audit above, reconciled.
- An anonymization and re-identification assessment.
- The list of data processing agreements and the subprocessors in them, matching the public subprocessor list.
- A training data provenance log for every production model.
- A documented erasure process.
- A map of cross-border data flows.
- Incident and breach history, including minor ones.
- Any litigation or regulator inquiries.

Findings that damage deals: training without a clear lawful basis, no documented anonymization process, a large share of restricted customers that cannot be reconciled, and an internal agreement list that does not match the public one.

## Related

- [data-strategy.md](data-strategy.md): data governance, data platform. Architecture and team decisions.
- [people-analytics.md](people-analytics.md): personal data, small groups. Suppression rules for HR data.
- [valuation-dcf.md](valuation-dcf.md): valuation, acquisition. How a data asset enters a price.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md): data quality, data cleaning. Quality checks before any release.
