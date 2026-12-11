# Deals: deal desk, discount policy and bid decisions

Govern what sales may give away and route the rest to a named human: when a deal desk is needed, discount approval tiers, what a discount really costs in margin, compensating commitments, a discount matrix and its governance checks, contract terms to flag before legal, and a bid or no-bid triage for RFPs.

Keywords: deal desk, discount approval, approval matrix, discount policy, margin impact, compensating commitments, non-standard terms, contract red flags, payment terms, rfp triage, bid no-bid, win themes, 딜 데스크, 할인 승인, 할인 정책, 마진 영향, 계약 위험 조항, 결제 조건, 입찰 여부 판단, 제안서 전략

Pricing models and list prices are in [pricing-strategy.md](pricing-strategy.md). Writing the proposal, statement of work or contract is in [../work-writing/contracts-sow-nda.md](../work-writing/contracts-sow-nda.md), and the full RFP and grant response method in [../work-writing/rfp-and-grant-responses.md](../work-writing/rfp-and-grant-responses.md). Nothing here is legal advice; contract findings go to counsel.

## When you need a deal desk

- Contract value above a threshold where non-standard asks become common (for example 25,000 a year).
- Non-standard payment terms (net 90, quarterly billing).
- Multi-year contracts with custom pricing.
- Volume discounts beyond published tiers.
- Custom legal terms or service levels.

Its job: make the same ask always route the same way, defend margin rather than just the discount percent, send only the deals that need legal to legal, and keep simple deals fast. It routes; it does not negotiate, and it never auto-approves. Every recommendation, even a green one, names the human who must sign.

## Approval tiers

Two common shapes; adopt one and write it down.

| Discount | Simple version | Finer version |
|---|---|---|
| Standard pricing | Auto-approved within the rep's authority | Rep, same day (up to about 15%) |
| 10% to 20% | Sales manager | Manager, about 1 business day (15% to 25%) |
| 20% to 40% | Head of sales | Director, about 2 days (25% to 35%); head of sales, about 3 days (35% to 50%) |
| 40% and above, or custom terms | Deal desk review | Finance and revenue leadership, 5+ days (50% and above) |
| Multi-year or enterprise | Finance and legal | Same |

Rules for the chain:

- It stops at the lowest level with authority. Routing everything to the top slows the funnel and teaches reps to over-discount because they expect senior attention anyway.
- Modifiers are explicit, never hidden: an enterprise floor (very large deals get senior review even at small discounts) and a small-deal fast lane (small deals may skip one level).
- Name the person, not just the role, in the record.
- A re-price or term change is a new request, not an edit in place.
- Critical contract findings (below) override a good score.

## What a discount really costs

Cost of delivery does not fall when price does, so every discounted unit of currency comes straight out of gross profit. With list gross margin G and discount D (both in percent):

- Share of gross profit given up = D / G.
- Margin after discount = (G - D) / (100 - D).

| Discount | Gross margin | Gross profit given up | Margin after |
|---|---|---|---|
| 10% | 80% | 12.5% | 77.8% |
| 20% | 80% | 25.0% | 75.0% |
| 30% | 80% | 37.5% | 71.4% |
| 30% | 60% | 50.0% | 42.9% |
| 40% | 80% | 50.0% | 66.7% |

So a 30% discount on an 80% margin product gives up 37.5% of the gross profit, while the margin percentage only moves from 80% to 71.4%. Over a term: lost gross profit = D x list annual value x years. For 200,000 a year at 30% over two years that is 120,000, which is 37.5% of the 320,000 gross profit the deal would have carried.

Payment terms are a separate cost: financing the customer costs roughly amount x your cost of capital x extra days / 365. At 8%, moving 200,000 from net 30 to net 90 costs about 2,630. Quantify it rather than citing a rule of thumb.

A discount above policy is justified only when at least one of these is real and written down: a reference or logo that will measurably help future deals; a multi-year term with a named expansion commitment that recovers margin; displacing an incumbent where lifetime value clearly exceeds the cost; or upfront payment whose cash value offsets the margin loss. A verbal "they will expand" is not a commitment.

Watch for discount creep: pay on bookings rather than margin, end-of-quarter pressure, matched competitive discounts spreading through most-favored-customer clauses, and retention discounts that anchor the next renewal lower. Compare each deal's discount with the company's median and track the median over time.

## A discount policy that holds

A policy is a matrix that the deal desk applies, built from data rather than argument.

1. Audit the last four quarters of won and lost deals: annual value, discount, term, payment terms, segment, outcome, and later retention.
2. Build the matrix across contract size, term length, payment terms and a strategic tier, each cell carrying an approved discount band, an approver, and a margin floor.
3. Check each band against win rate and later net revenue retention. A band with a high win rate but weak retention is buying customers who leave.
4. Define exception tiers by how far over the band a request is, each requiring compensating commitments (for example multi-year prepay, a named expansion path, a reference agreement) and an audit record of who asked, who approved and why.
5. Publish it as a versioned document and review it quarterly.

Governance checks before publishing:

- No approver inversion (a deeper discount must never need a lower approver).
- No band inversion (bands must not shrink and then grow along a dimension without a reason).
- No cell below the margin floor.
- No gaps where a request has no cell.
- No cliff edges at round thresholds; a hard step at exactly 100,000 invites deal-size gaming, so smooth the gradient.
- "Strategic" defined by concrete tests, or nearly every deal will claim it.
- Separate owners: finance owns the margin floor, sales leadership owns the band cap.
- Three or more similar exceptions mean the matrix is mispriced; fix the matrix rather than approving a fourth. "Someone approved 28% last quarter" is precedent, not policy.

## Non-standard terms

Document every exception. Track which terms are requested most; if everyone asks for the same one, it should probably become standard. Review quarterly.

Flag these before routing to legal (example counter-positions only; counsel decides):

| Term | Severity | Why | Usual counter |
|---|---|---|---|
| Uncapped indemnity | Critical | One claim can exceed the deal or the company | Cap at a multiple of fees, with narrow carve-outs |
| Personal data processed with no data processing agreement | Critical | Required under GDPR Article 28 when a processor handles EU personal data, and fails audits | Attach the agreement before signing; add a transfer mechanism such as standard contractual clauses if data leaves the region |
| Perpetual license back to the customer | Critical | The customer can stop paying and keep using | License ends with the subscription, internal use only |
| Uncompensated exclusivity | Critical | Removes a market segment for nothing | Strike, or tie to paid minimums with an exit |
| Most-favored-customer pricing | High | Freezes pricing flexibility for everyone | Strike, or narrow to same product, volume, term and region for a limited time |
| Auto-renewal with a long notice period | High | Customers miss windows and resent it; it shows up as churn later | 30-day notice |
| Ambiguous IP ownership | High | Becomes a dispute in due diligence | Vendor keeps its IP and improvements; customer keeps its data |
| Payment terms beyond 45 days | High | Ties up cash | Net 30, perhaps an early-payment option |
| Liability cap below annual fees | Medium | Usually signals expected claims | Mutual cap of about 12 months' fees, standard carve-outs |
| Multi-year non-solicitation | Medium | Limits hiring; enforceability varies by jurisdiction | 12 months, limited to people on the project |

Deal review packet: the score or verdict with reasons, the approver chain with the level where this discount lands, expected cycle time, any critical findings with counter-positions, and the sentence "This is a routing recommendation; the named approvers must sign."

Questions to settle first, one at a time: the gross profit at full discount and what next quarter's pipeline looks like at the same terms (precedent risk); whether the discount is inside the matrix; the strategic value in writing; indemnity cap, liability cap and data processing agreement status; payment terms; term shape (multi-year prepay, annual prepay, annual auto-renew); the named approver at each level.

## Bid or no-bid on an RFP

1. Parse every requirement and tag it: mandatory ("must", "shall"), weighted (scored), or nice to have. Capture scoring criteria, deadlines and format rules. Find mandatory disqualifiers on day one, not day twelve.
2. Build a compliance matrix: each requirement against a proof point rated strong, partial or gap, each proof verifiable (a case study with a quantified outcome, a certification, an approved customer quote, an internal attestation such as an architecture document, a benchmark). Gaps are shown to leadership, never written around.
3. Choose three to five win themes from the buyer's side ("why us over the incumbent on the criteria they named"), threaded through the answers, not generic value bullets. Answer the question asked, not the one you wished for, and do not treat weighted items as mandatory.
4. Estimate the chance of winning from fit, incumbent strength, your relationship, alignment with their decision criteria, whether you entered late, competitor count and deal size. The weakest mandatory requirement caps the estimate. Renewals strongly favor incumbents, and a late entry with no relationship is a structural handicap; say so.
5. Decide bid, partner bid or no-bid, with the factors named. A low estimate (for example under 20%) points to no-bid. Leadership commits the pursuit budget, not the analysis.

## Related

- [pricing-strategy.md](pricing-strategy.md), pricing models and packaging.
- [revops-pipeline-and-crm.md](revops-pipeline-and-crm.md), deal stage automation and the deal desk alert.
- [sales-pipeline-and-deals.md](sales-pipeline-and-deals.md), mutual action plans with approval lead times.
- [../work-writing/contracts-sow-nda.md](../work-writing/contracts-sow-nda.md), drafting the contract.
- [../work-writing/rfp-and-grant-responses.md](../work-writing/rfp-and-grant-responses.md), writing the RFP response.
- [sales-engineering.md](sales-engineering.md), technical proposals, proofs of concept and security questionnaires.
