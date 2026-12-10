# R&D program budget

How to budget an internal or grant-funded R&D program with its indirect costs made explicit, track burn and runway against milestones, and route each cost to a capitalize or expense review by a named finance owner.

Keywords: r&d budget, research budget, program budget, indirect costs, f&a rate, facilities and administrative, overhead, mtdc, modified total direct costs, nicra, de minimis rate, fringe, burn rate, runway, milestones, stage-gate, rnpv, capitalize vs expense, ias 38, asc 730, 연구개발 예산, 연구비 예산, 간접비, 간접비율, 직접비, 번레이트, 런웨이, 자본화, 비용 처리, 단계별 심사

## The stance

Every number travels with its assumptions. The indirect rate and its basis, the cost base, escalation and the forward burn. Accounting treatment is never decided here. Each capitalize-or-expense call goes to a named finance owner, and the auditor where needed. The agent recommends and routes, and never books an entry.

Use this for money already allocated or won. Finding funding is [grant-funding-search.md](grant-funding-search.md). Company-level valuation, close and forecasting are `data-analysis` work.

## Forcing questions

One at a time, each with a recommended answer.

1. Is this spend in the research phase or the development phase, and is there evidence of technical feasibility? Recommended. Research is expensed. Development is a candidate for capitalization only with feasibility evidence, routed to a named finance owner.
2. Which indirect rate applies, and is it a negotiated rate, the de minimis rate, or an assumption? Recommended. Use the negotiated rate. Flag any assumed rate in the output.
3. How many months of runway at current burn, and does it clear the next value milestone? Recommended. Runway must cover the milestone plus a buffer. Show the gap.
4. Is portfolio return risk-adjusted or raw? Recommended. Risk-adjusted. Raw NPV overstates R&D value.
5. Who, by name, signs the accounting treatment? Recommended. Name them.

Headless defaults. Treat the indirect rate as an assumption and flag it, use a six-month runway alert, and leave every treatment call as "finance owner review". State these in the output.

## Indirect costs

Direct costs trace to the program (people, supplies, travel). Indirect costs, called F&A (facilities and administrative) or overhead, cover shared costs that cannot be traced to one program. Two pools.

- Facilities. Depreciation on buildings and equipment, interest on facility debt, operations and maintenance, libraries, utilities.
- Administration. General and departmental administration, sponsored-projects offices, and in universities, student services.

The rate is the indirect pool divided by an allocation base, then applied to that base on each program.

The base matters as much as the rate. For US federal awards under the Uniform Guidance (2 CFR 200), the rate applies to the modified total direct cost (MTDC) base, not the total. MTDC includes salaries and wages, fringe benefits, materials and supplies, services, travel, and up to the first $50,000 of each subaward. It excludes equipment and other capital expenditures, the part of each subaward above $50,000, patient care charges, rental costs, tuition remission, scholarships and fellowships, and participant support costs. Equipment means an item costing at least $10,000 per unit (or the organization's lower capitalization threshold) with a useful life over one year.

These thresholds rose in the 2024 revision of the Uniform Guidance, effective for awards made on or after 1 October 2024. Older awards keep the earlier figures, which were $25,000 per subaward and a $5,000 equipment threshold. Check which version the award's terms use.

Rates.
- Negotiated rate (`NICRA`, the negotiated indirect cost rate agreement) set with the organization's cognizant federal agency. Authoritative for federal work.
- De minimis rate. An organization without a current negotiated rate may charge up to 15 percent of MTDC (10 percent before the 2024 revision). Simpler and usually lower than a negotiated research rate.
- Other funders, including foundations and companies, set their own indirect caps. Read the award terms.

Fringe stacks before indirects. Salary, then fringe (benefits, often around 25 to 35 percent of salary), then the indirect rate applied to salary plus fringe, since both sit in the base. Model fringe as its own line so it is neither counted twice nor missed.

Worked example (one year, 55 percent negotiated rate, 30 percent fringe). Computed with Python.

| Line | Amount | In the MTDC base |
|---|---|---|
| Salaries | 200,000 | yes |
| Fringe at 30 percent | 60,000 | yes |
| Supplies | 40,000 | yes |
| Equipment (one sequencer) | 60,000 | no |
| Subaward to a contract research organization | 120,000 | first 50,000 only |
| Travel | 10,000 | yes |
| Total direct | 490,000 | |
| MTDC base | 360,000 | |
| Indirect at 55 percent of MTDC | 198,000 | |
| Fully loaded | 688,000 | |

Applying 55 percent to the whole direct total would have claimed 269,500 in indirects, about 71,500 too much. Two budgets for the same program can differ by 40 percent or more on rate and base alone, which is why the assumptions block is mandatory.

## Budget template

```
1. Program
   Name / Area (pharma, biotech, medtech, deep tech, software, university lab)
   Periods and period label (month, quarter, year) / Funding sources
2. Indirect basis
   Rate applied ____ % / Rate type (negotiated, de minimis, assumption: flag it)
   Fringe rate ____ %
3. Work packages, amount per period
   | Work package | Category | In MTDC base? | P1 | P2 | P3 | P4 |
   Personnel (yes) / Supplies (yes) / Equipment (no)
   Subaward (first 50,000 yes, the rest no) / Travel (yes)
   Excluded categories: equipment, subaward above the threshold, tuition, patient care
4. Milestones
   | Milestone | Periods from now | Cumulative cash needed |
5. Capitalize or expense candidates (for routing only)
   | Cost item | Phase (research, development, software development) | Standard (IFRS, US GAAP) |
6. Assumptions register
   Rate basis / Escalation / Forward burn (flat or ramp) / Probability of success weights
7. Named owners
   Finance controller / External auditor (if capitalization is in play) / Program lead
```

## Burn and runway

Burn is cash spent per period. Runway is cash on hand divided by the forward burn.

- Use trailing burn, the average of the most recent periods (default the last three), as the forward rate. The lifetime average hides both an acceleration and a planned ramp.
- Flag acceleration when trailing burn exceeds about 115 percent of the lifetime average.
- Flag runway below the alert threshold, six months by default.
- Measure runway against value milestones. Running out of cash one month before a key validation result is far worse than the same runway that clears it, because reaching the milestone changes financing options and value.
- Assume flat forward spend unless the ledger encodes a ramp, and say so.

Example. Monthly burn over ten months was 150, 160, 165, 170, 180, 185, 200, 210, 220 and 240 thousand. The lifetime average is 188 thousand. Trailing three-month burn is 223.3 thousand, 119 percent of the average, so the acceleration flag fires. With 2.4 million in cash, runway is 2,400 / 223.3, about 10.7 months, not the 12.8 months the lifetime average suggests.

## Stage-gate and risk-adjusted value

- Stage-gate. Fund R&D one stage at a time, with a go or kill decision at each gate against criteria set in advance, rather than a lump sum at kickoff. Each gate is an option to spend the next tranche or stop and redeploy. This is why the runway question is always about the next milestone.
- Risk-adjusted NPV (rNPV). Weight each phase's cash flows by the cumulative probability of reaching that phase. In drug development the per-phase success rates multiply to small numbers. Illustrative only, success rates of 60, 35, 60 and 90 percent across four phases give a cumulative 11.3 percent, so a payoff of 100 at approval is worth about 11.3 before discounting.
- Real options go further and value the ability to abandon.
- Always state whether a return figure is raw or risk-adjusted. The gap is often an order of magnitude.
- Efficiency ratios borrowed from startups, such as value created per dollar burned, are blunt but useful for comparing programs when read beside milestone progress.

## Capitalize or expense

The two main frameworks differ.

- IFRS, IAS 38. Research costs are always expensed. Development costs must be capitalized once all six conditions are met. Technical feasibility of completing the asset, the intention to complete it and use or sell it, the ability to use or sell it, how it will generate probable future economic benefits, adequate technical, financial and other resources to complete it, and the ability to measure the expenditure reliably. When all six are met, capitalization is required, not optional.
- US GAAP, ASC 730. Research and development is expensed as incurred, with narrow exceptions. Software is the main one. ASC 985-20 covers software to be sold, leased or marketed and capitalizes costs after technological feasibility. ASC 350-40 covers internal-use software. FASB amended ASC 350-40 in 2025 (ASU 2025-06) to replace the old project-stage model with a probable-to-complete threshold, effective for annual periods beginning after 15 December 2027 with early adoption allowed. Check which version the entity applies.

Routing. For each cost item, record the phase and the standard, then route.
- Expense. Research-phase work, such as exploratory screening, and most R&D under US GAAP.
- Capitalize candidate. A development item where every IAS 38 condition is evidenced. Still goes to the finance owner.
- Finance owner review. Anything with partial criteria, software builds, or a mixed phase.

Asserting technical feasibility in the input does not make it true. The finance owner and auditor validate it. The same item can be expense under US GAAP and a capitalize candidate under IFRS.

## Common mistakes

- A budget number without its assumptions.
- Applying the indirect rate to the whole budget instead of the MTDC base.
- Using an assumed rate as if it were negotiated.
- Using the lifetime average burn for runway.
- Deciding accounting treatment instead of routing it.
- Quoting raw NPV for an R&D portfolio.

## Related

- [grant-proposal-strategy.md](grant-proposal-strategy.md) - grant budget; mechanism budgets and how they cap direct costs.
- [clinical-sample-size-and-feasibility.md](clinical-sample-size-and-feasibility.md) - trial budget; cost per patient and the budget check at the phase gate.
- [../data-analysis/finance-forecasting.md](../data-analysis/finance-forecasting.md) - runway; company-level cash forecasts and scenarios.
- [../data-analysis/finance-variance-analysis.md](../data-analysis/finance-variance-analysis.md) - budget variance; explaining spend against the plan.
- [problem-selection-risk-and-impact.md](problem-selection-risk-and-impact.md) - go no-go; matching cash to the earliest decisive test.
