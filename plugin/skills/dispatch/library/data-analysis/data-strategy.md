# Data strategy, platform and team

Helps decide what data platform a company needs at its stage, which layers to build or buy, which data quality and governance practices to start, and which data role to hire next.

Keywords: data strategy, data platform, data warehouse, lakehouse, data mesh, build vs buy, elt, dbt, semantic layer, bi tool, feature store, data quality monitoring, data lineage, data catalog, data governance, analytics engineer, data engineer, data scientist, data team structure, hub and spoke, centralized vs embedded, 데이터 전략, 데이터 플랫폼, 데이터 웨어하우스, 레이크하우스, 데이터 메시, 데이터 거버넌스, 데이터 품질, 데이터 조직, 애널리틱스 엔지니어

## When to open this

- A founder or leader asks whether they need a warehouse, a lakehouse or a data mesh.
- The team is deciding to build or buy an ingestion tool, a BI tool, a feature store or an ML platform.
- Dashboards disagree because teams define metrics differently.
- Someone asks which data person to hire next, or whether analysts should sit in a central team or inside functions.

Rights to use data, data as an asset, and diligence are in [data-rights-and-assets.md](data-rights-and-assets.md). Schema design, pipelines and query tuning are engineering work outside this card.

## Start from decisions

Ask these before any tool or hire.

- What decision does this data drive? If none, why collect it?
- Which decisions can the business not make today for lack of data or analysis? List the top five.
- Who uses the data each week, and across how many domains (sales, marketing, product, support, finance, operations)?
- Is any of it personal or regulated, and what consent came with it?

Headless default: when nobody can answer, infer the stage from what you can see (team size, data volume, number of dashboards and users), state the inference, and recommend for that stage.

## Architecture by stage

The choice follows the number of data consumers, the volume, and whether machine learning is in production. The cut-offs below are one practitioner's rules of thumb, not standards. Use them as a starting point and state them.

| Architecture | Fits roughly when | Move on when |
|---|---|---|
| Warehouse only (a SQL warehouse or a Postgres database, with transformations in SQL) | up to about 5 regular consumers, under about 2 TB, no production ML, reporting is nearly all the work | consumers need unstructured data (logs, images, audio), a production model needs feature pipelines, or ownership becomes a bottleneck |
| Lakehouse (object storage plus an open table format such as Apache Iceberg, Delta Lake or Apache Hudi, queried with SQL) | about 5 to 25 consumers, about 2 TB to 1 PB, 1 to 3 models in production or planned within a year, mixed structured and unstructured data, engineers to run pipelines | 25+ consumers with real domain ownership culture; or ML goes away and data shrinks, so simplify back |
| Data mesh (domain teams own their data products end to end; a platform team supplies self-serve infrastructure) | 25+ consumers across 4+ domains, the central team blocks half or more of the work, and domain ownership culture already exists | after about 6 months domains have not taken ownership, the platform team still does half the data product work, onboarding is painful, or cross-domain analysis got worse; fall back to hub and spoke |

Failure modes.

- Staying on warehouse-only long after it stopped fitting because migration feels costly.
- Adopting a lakehouse too early. It carries noticeably more operating work than a warehouse alone.
- Mesh without the culture. It becomes many ungoverned warehouses, worse than before. Mesh is an operating model; the architecture follows from it.

## Build or buy, layer by layer

The question per layer is whether building it creates something only you can have.

| Layer | Default | Build only if |
|---|---|---|
| Storage and warehouse | buy | you are a database company |
| Ingestion (ELT connectors) | buy a managed or open-source connector tool | the source has no connector, it is business critical, and you will contribute the connector upstream rather than maintain a private fork |
| Modeling and transformations | build, in a SQL modeling framework such as dbt or SQLMesh | always yours; your business logic is the asset |
| BI and dashboards | buy | you ship analytics to customers inside your product; then compare embedding a vendor against building on an open-source BI tool |
| Feature store | wait until about 3 models in production share features | then buy a managed one or run an open-source one |
| ML platform | wait until about 5 models with active retraining | then adopt a cloud or vendor ML platform; before that, scheduled training jobs, an experiment tracker and simple deployment suffice |

Running a modeling framework yourself needs an orchestrator. A managed version costs more at scale but is simpler to operate.

## Maturity practices at any size

1. Data quality tests. Start at once, at any scale. Not-null, unique, accepted values and relationship tests on key models, plus freshness checks. Add anomaly monitoring later.
2. Lineage. Modeling frameworks produce it for their own models. Add cross-tool lineage at around 50 or more models.
3. Catalog and discovery. Around 100 or more tables used by 10 or more people.
4. Access control and governance. When regulated data appears or consumers pass about 50. Role-based access in the warehouse first, a policy layer later.
5. One definition per metric. Put shared metric definitions in the modeling layer or a semantic layer so every dashboard computes "active customer" the same way.

## A typical first year

| Quarter | Focus | Deliverable |
|---|---|---|
| 1 | Foundation | managed ingestion, models for the top five marts, five data quality tests |
| 2 | Self-serve BI | BI tool rolled out, a semantic layer, three teams trained |
| 3 | First ML use case or embedded analysts | a feature pipeline for the first model, or one analyst inside each major function |
| 4 | Review | rerun the stage questions and decide next year's changes |

## The data team

Hire for the next decision the business cannot make, not by job title.

| Stage | Data people | Next hires, in order |
|---|---|---|
| Very early (about 1 to 15 staff) | none; the founder runs SQL and spreadsheets on a read replica with a free BI tool | none yet; move on when data work takes over 20 percent of a founder's week |
| Early (about 15 to 50) | 1 to 3 | an analyst first, then an analytics engineer once metric definitions drift |
| Growing (about 50 to 200) | 4 to 8 | a data engineer when ingestion becomes business critical; a senior analyst embedded in sales and marketing; a data product manager once 3+ teams depend on data; a data scientist or ML engineer only with a model in production or a costed case, a data engineer in place, and engineering ready to productionize |
| Scaling (about 200 to 1,000) | 8 to 30 | a manager of analytics around 5 to 8 reports; a production ML engineer; a head of data around 10+ data people or when data decisions need an executive owner |
| Large (1,000+) | 30+ | a chief data officer when data is in the board narrative, has its own revenue, or several regulatory regimes apply; federated data leaders per business unit |

These stage bands are one framework's observations for business software companies. Adjust for the industry.

Who owns what.

| Role | Owns | Does not own |
|---|---|---|
| Analyst | questions, ad hoc analysis, dashboards | pipeline reliability, model deployment |
| Analytics engineer | transformation models, semantic layer, data tests | ingestion, ML, infrastructure |
| Data engineer | ingestion, warehouse infrastructure, streaming | business logic, dashboards, models |
| Data scientist | new models, experiments, statistics | production deployment and monitoring |
| ML engineer | deploying, monitoring and retraining models | inventing models |
| Data product manager | roadmap, intake, priorities, stakeholders | individual delivery work |
| Head of data | strategy, hiring, budget, executive voice | day-to-day delivery |
| Chief data officer | data and AI strategy at board level, governance, any data revenue | execution |

Centralized, hub and spoke, or federated.

- Centralized works to about 5 data people serving up to about 5 functions.
- Hub and spoke (a central platform team plus analysts embedded in functions, reporting to the function with a dotted line to data) works for most companies from about 5 to 30 data people. Tools, standards and models stay central. Questions and service levels are local.
- Federated (mesh) fits only at large scale with strong domain ownership.
- Move from centralized to hub and spoke when 3 or more functions say the central team does not understand their domain and the request queue runs past about 4 weeks.

Hiring mistakes.

- A data scientist as the first hire. The data is not clean enough, and the "model" is often a SQL query.
- A head of data with nobody to lead.
- Several analysts before an analytics engineer. Dashboards multiply and definitions drift.
- A platform team with no users.
- An ML engineer before a data engineer.
- Promoting a strong analyst to head of data with no people-management experience and no support.

## Output

```
Bottom line: [one sentence, the decision and why]
The decision: [architecture | build or buy | team | data as asset]
Evidence: [numbers, not adjectives: consumers, volume, models, queue length]
How to act: [three concrete next steps]
Your call: [the trade-off only the owner can decide]
```

## Anti-patterns

- Buying a vendor before knowing the use case.
- Building a platform before it has users.
- Treating mesh as a technology choice.
- Splitting warehouse spend across several vendors without a reason.
- Hiring data scientists before analysts and analytics engineers.

## Related

- [data-rights-and-assets.md](data-rights-and-assets.md): data governance, data as asset. Rights, anonymization and valuation of data.
- [people-analytics.md](people-analytics.md): team structure, span of control. Org measures for the data team itself.
- [valuation-dcf.md](valuation-dcf.md): build vs buy cost, valuation. Weighing multi-year platform cost.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md): data quality monitoring. What the quality tests check.
- [metric-frameworks.md](metric-frameworks.md): metric definition. One definition per metric across dashboards.
- [dashboards.md](dashboards.md): bi tool, dashboard. What the BI layer delivers.
