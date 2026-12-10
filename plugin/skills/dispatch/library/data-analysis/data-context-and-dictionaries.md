# Data context files and data dictionaries

How to capture what a team knows about its data (what each entity means, which IDs link them, how each metric is computed, what must always be filtered out, and the traps new analysts fall into) in files an analyst or an agent can read before querying.

Keywords: data dictionary, data catalog, data documentation, table documentation, schema documentation, metric definitions, metrics layer, business glossary, entity definition, standard filters, tribal knowledge, data context, semantic layer, lineage, 데이터 사전, 데이터 카탈로그, 테이블 문서화, 지표 정의, 용어 사전, 표준 필터, 데이터 컨텍스트, 데이터 리니지

## When to open this

Open it when a team wants their warehouse documented so analysis stops going wrong, when you join a new data environment and need to write down what you learn, when a recurring question keeps getting different answers, or when a metric has to be defined once for everyone. The files work for people and for agents; an agent with empty memory reads them first.

## Two ways in

1. Start from nothing. Find the warehouse type, discover the schema, interview the people who know the data, then write the files.
2. Extend what exists. Read the current files, ask what is missing or what queries keep failing, explore that domain's tables, and add or update one domain file. Update the overview's navigation table.

## Step 1. Find the engine and the key tables

Identify the engine (BigQuery, Snowflake, PostgreSQL, Redshift, Databricks, other). Schema discovery queries for each are in [sql-dialects-and-performance.md](sql-dialects-and-performance.md). Do not document everything. Ask which three to five tables analysts query most, and start there.

## Step 2. Ask the questions that matter

Ask these one or two at a time, not as a form. In a headless run, infer what you can from the schema and existing queries, mark every inference as unconfirmed, and list the open questions at the end of the file.

Entity meaning (the most important)
- "When people say user or customer, what exactly do they mean? Are there several kinds?"
- Listen for several entity types (user, account, organization, workspace), how they relate (one to one, one to many), and which ID fields link them.

Identifiers
- "What is the main ID for a customer? Are there several IDs for the same thing?"
- Listen for primary keys versus business keys, UUIDs versus integers, legacy ID systems and mapping tables.

Key metrics
- "What are the two or three numbers people ask about most, and how is each calculated?"
- Listen for exact formulas, the tables and columns behind them, and time conventions (trailing 7 days, calendar month, fiscal month).

Data hygiene
- "What should always be filtered out? Test data, fraud, internal users, deleted rows?"
- Listen for standard `WHERE` clauses, flag columns (`is_test`, `is_internal`, `is_fraud`) and specific excluded values.

Common traps
- "What mistakes do new analysts make with this data?"
- Listen for confusing column names, time zone issues, NULL quirks, and current-state tables mistaken for history tables.

## Step 3. Write the files

Layout

```
data-context/
  overview.md          # dialect notes, entities, glossary, standard filters, key metrics, navigation
  entities.md          # entity definitions and relationships
  metrics.md           # every metric with its exact formula
  tables/
    orders.md          # one file per domain
    customers.md
```

Suggested domains to split into separate files when they exist: revenue (billing, subscriptions, transactions), users (accounts, attributes), product (events, sessions, feature use), growth (active users, retention, activation), sales (CRM, pipeline), marketing (campaigns, attribution, leads), support (tickets, satisfaction, response times).

### Overview template

````markdown
# [Company] data context

## SQL dialect: [engine]
- Table references: [how to write them]
- Safe division: [function]
- Date functions: [truncate, add, difference]
- Column exclusion: [syntax or "list columns"]
- Case sensitivity, time zone of timestamps, other quirks

## Entities
"Customer" can mean:
- User. A login that can browse and save items (core.dim_users, user_id)
- Customer. A user with at least one purchase (core.dim_customers, customer_id)
- Account. A billing entity with several users in B2B (core.dim_accounts, account_id)

Relationships: account to user is one to many on account_id.

## Glossary
| Term | Definition | Notes |
|---|---|---|

## Standard filters
Apply unless told otherwise:

    WHERE order_status NOT IN ('TEST', 'CANCELLED', 'FRAUDULENT')
      AND is_employee_order = FALSE

When to override: [cases]

## Key metrics
### [Metric]
- Definition: [plain words]
- Formula: `[exact calculation with columns]`
- Source: `[table.column]`
- Grain: [daily, monthly]
- Caveats: [edge cases]

## Freshness
| Table | Refresh | Typical lag |
|---|---|---|
Check with: `SELECT MAX(loaded_at) FROM [table]`

## Navigation
| Domain | File | Use for |
|---|---|---|

## Troubleshooting
- Common mistakes, each with the right approach
- Access issues and workarounds, PII-restricted columns and alternatives
- Performance: filter on [partition column] first, prefer [aggregate table] over [raw table]
````

### Domain file template

````markdown
# [Domain] tables

## Business context
[Two or three sentences on what this domain covers]

## Entity clarification
"[Ambiguous term]" can mean:
- [Meaning 1]: [definition] ([table], [id])
- [Meaning 2]: [definition] ([table], [id])

## Standard filters

    WHERE ...


## Tables
### [table name]
- Location: `[project.dataset.table]` or `[schema.table]`
- What it holds and when to use it
- Primary key: [columns]
- Refresh: [frequency] ([lag])
- Partitioned or clustered by: [column]

| Column | Type | Description | Notes |
|---|---|---|---|

Relationships: joins to [table] on [key]; parent of [table] via [key]
Nested fields: [struct.field]: [meaning]

## Metrics
| Metric | Definition | Table | Formula | Notes |
|---|---|---|---|---|

## Sample queries
[Two or three runnable queries with real table and column names]

## Gotchas
1. [Trap]. Wrong: `[...]`. Right: `[...]`.

## Dashboards that use these tables
| Dashboard | Link | Use for |
|---|---|---|
````

### What each kind of entry must hold

| Entry | Must have |
|---|---|
| Table | full location, what it holds and when to use it, primary key, refresh frequency and lag, key columns with type, meaning and notes, relationships, two or three sample queries |
| Metric | name, plain definition, exact formula with column references, source tables, time grain, caveats and exclusions |
| Entity | name, business meaning, primary table, ID fields, relationships, standard filters |

### A worked example (fictional retailer on Snowflake)

| Term | Definition | Notes |
|---|---|---|
| GMV | gross merchandise value, total order value before returns and discounts | top-line reporting only |
| NMV | net merchandise value, GMV minus returns and discounts | use for revenue |
| AOV | average order value, NMV divided by order count | exclude zero-value orders |
| LTV | lifetime value, total NMV per customer since first order | recalculated daily |
| CAC | customer acquisition cost, marketing spend divided by new customers | by cohort month |

Metric entry.
- Net revenue. Revenue after returns and discounts. Formula `SUM(order_total_gross - return_amount - discount_amount)` from `core.fct_orders`. Returns can arrive up to 90 days after the order, so recent months are provisional; use the settled revenue column for closed numbers.

Gotcha entry.
- Guest checkouts have a NULL `customer_id`. Wrong: `COUNT(DISTINCT customer_id)` as "buyers", which drops guests silently. Right: count orders, or count `COALESCE(customer_id, guest_email_hash)`, and say which.

## Writing tips

- Start with the most-queried tables. A short accurate file beats a long stale one.
- Document only the columns that matter or trap people; skip obvious ones.
- Real, runnable sample queries with real names beat abstract descriptions.
- Put the traps where they will be seen, near the top of each domain file.
- Call out nested and semi-structured fields explicitly.
- Fill every placeholder or delete the section. Leftover brackets read as facts.
- Date every file and name an owner, so readers can judge staleness.

## Tracing lineage in an unfamiliar environment

1. Start from outputs, the tables that dashboards and reports read.
2. Walk upstream to the tables that feed them.
3. Label the layers, raw, staging and marts (or bronze, silver, gold).
4. Note where rows are filtered, enriched or aggregated along the way.
5. Record the chain in the domain file, so the next person knows which layer to query.

## Quality checklist

- [ ] Entity meanings and relationships are clear, with the ID fields that link them.
- [ ] Key terms are in the glossary.
- [ ] Standard filters are written as copy-paste SQL, with when to override them.
- [ ] Every key metric has an exact formula and a source.
- [ ] Each domain has at least two or three sample queries, run once to confirm they work.
- [ ] SQL uses the right dialect.
- [ ] Every domain file is linked from the overview's navigation table.
- [ ] Unconfirmed items are marked and listed as open questions.

## Related

- [sql-dialects-and-performance.md](sql-dialects-and-performance.md) shares sql dialect and schema exploration. Discovering tables and recording dialect quirks.
- [profiling-and-exploration.md](profiling-and-exploration.md) shares grain and column profile. Facts to copy into table entries.
- [metric-frameworks.md](metric-frameworks.md) shares metric definition and kpi. Choosing the metrics before defining them.
- [data-strategy.md](data-strategy.md) shares data catalog and semantic layer. When documentation needs a platform behind it.
