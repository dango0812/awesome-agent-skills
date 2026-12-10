# SQL dialects, schema discovery and query speed

The syntax that differs between PostgreSQL, Snowflake, BigQuery, Redshift, Databricks, MySQL, SQL Server, DuckDB and SQLite, how to explore an unknown schema, and how to make a slow analytical query fast and cheap.

Keywords: sql dialect, postgresql, postgres, snowflake, bigquery, redshift, databricks, mysql, sql server, duckdb, sqlite, date_trunc, dateadd, datediff, information_schema, explain, explain analyze, query plan, index, partition pruning, clustering, slow query, query cost, 쿼리 최적화, 느린 쿼리, 실행 계획, 인덱스, 파티션, 방언, 스키마 조회

## When to open this

Open it when you write SQL for a specific engine, translate a query between engines, explore tables you have never seen, or a query is slow or expensive. Writing and checking the logic of a query is in [sql-writing-and-patterns.md](sql-writing-and-patterns.md).

## Pick the dialect first

If the engine is unknown, look at the connection string, the client tool, existing queries in the repo, or a file extension (`.duckdb`, `.sqlite`, `.db`). If you still cannot tell and nobody can answer, write portable SQL (the "Same in every engine" list below) and state the assumption in the report. For files on disk such as CSV or Parquet with no database at all, DuckDB queries them directly.

```sql
-- DuckDB reads files without loading them first
SELECT status, COUNT(*) FROM 'orders.csv' GROUP BY status;
SELECT * FROM read_parquet('events/*.parquet') LIMIT 10;
```

Same in every engine: `COALESCE`, `CASE WHEN`, `COUNT(DISTINCT x)`, `NULLIF`, `CAST(x AS type)`, CTEs (MySQL from 8.0, SQLite from 3.8.3), window functions (MySQL from 8.0, SQLite from 3.25.0), ISO date literals `'YYYY-MM-DD'`.

## Cross-dialect table

| Task | PostgreSQL | Snowflake | BigQuery | Databricks | MySQL | SQL Server |
|---|---|---|---|---|---|---|
| Today | `CURRENT_DATE` | `CURRENT_DATE()` | `CURRENT_DATE()` | `CURRENT_DATE()` | `CURDATE()` | `CAST(GETDATE() AS date)` |
| Now | `NOW()` | `CURRENT_TIMESTAMP()` | `CURRENT_TIMESTAMP()` | `CURRENT_TIMESTAMP()` | `NOW()` | `SYSDATETIME()` |
| Truncate to month | `DATE_TRUNC('month', d)` | `DATE_TRUNC('MONTH', d)` | `DATE_TRUNC(d, MONTH)` | `DATE_TRUNC('MONTH', d)` | `DATE_FORMAT(d, '%Y-%m-01')` (a string, cast it) | `DATETRUNC(month, d)` (2022+) |
| Add 7 days | `d + INTERVAL '7 days'` | `DATEADD(day, 7, d)` | `DATE_ADD(d, INTERVAL 7 DAY)` | `DATE_ADD(d, 7)` | `DATE_ADD(d, INTERVAL 7 DAY)` | `DATEADD(day, 7, d)` |
| Days between | `end_d - start_d` (dates) | `DATEDIFF(day, s, e)` | `DATE_DIFF(e, s, DAY)` | `DATEDIFF(e, s)` | `DATEDIFF(e, s)` | `DATEDIFF(day, s, e)` |
| Safe divide | `a / NULLIF(b, 0)` | `DIV0NULL(a, b)` (NULL) or `DIV0` (0) | `SAFE_DIVIDE(a, b)` | `TRY_DIVIDE(a, b)` | `a / NULLIF(b, 0)` | `a / NULLIF(b, 0)` |
| All but some columns | list them | `SELECT * EXCLUDE (c)` | `SELECT * EXCEPT (c)` | `SELECT * EXCEPT (c)` | list them | list them |
| Regex match | `col ~ 'p'` | `REGEXP_LIKE(col, 'p')` | `REGEXP_CONTAINS(col, r'p')` | `col RLIKE 'p'` | `col REGEXP 'p'` | none built in before 2025 versions; use `LIKE` |
| Case-insensitive match | `ILIKE` | `ILIKE` | `LOWER(col) LIKE` | `ILIKE` | depends on collation, usually already insensitive | depends on collation, default insensitive |
| First N rows | `LIMIT n` | `LIMIT n` | `LIMIT n` | `LIMIT n` | `LIMIT n` | `TOP n` or `OFFSET 0 ROWS FETCH NEXT n ROWS ONLY` |
| Filter on window result | subquery | `QUALIFY` | `QUALIFY` | `QUALIFY` | subquery | subquery |
| String list aggregate | `STRING_AGG(c, ', ')` | `LISTAGG(c, ', ')` | `STRING_AGG(c, ', ')` | `ARRAY_JOIN(COLLECT_LIST(c), ', ')` | `GROUP_CONCAT(c)` | `STRING_AGG(c, ', ')` |

`LOWER(col) LIKE '%x%'` is the portable case-insensitive match. Snowflake compares strings case-sensitively by default, so `'abc' = 'ABC'` is false there unless a collation says otherwise.

Day of week numbering differs and causes silent errors.

| Engine | Function | Sunday is |
|---|---|---|
| PostgreSQL, DuckDB | `EXTRACT(DOW FROM d)` | 0 (Saturday 6). `ISODOW` gives Monday 1 to Sunday 7 |
| BigQuery | `EXTRACT(DAYOFWEEK FROM d)` | 1 (Saturday 7) |
| Databricks | `DAYOFWEEK(d)` | 1 (Saturday 7) |
| MySQL | `DAYOFWEEK(d)` | 1. `WEEKDAY(d)` gives Monday 0 |
| Snowflake | `DAYOFWEEK(d)` | depends on the `WEEK_START` parameter. `DAYOFWEEKISO` gives Monday 1 |
| SQL Server | `DATEPART(weekday, d)` | depends on `SET DATEFIRST` |
| SQLite | `strftime('%w', d)` | '0' as text |

Use the ISO variant or test one known date (2024-03-03 was a Sunday) before grouping by weekday.

## Per-engine notes

### PostgreSQL (also Aurora, RDS, Supabase, Neon)

- Dates. `DATE_TRUNC('month', ts)`, `EXTRACT(YEAR FROM ts)`, `TO_CHAR(ts, 'YYYY-MM-DD')`, `ts AT TIME ZONE 'UTC'`.
- Strings. `||` or `CONCAT`, `ILIKE`, `~` for regex, `SPLIT_PART(s, ',', 2)`, `REGEXP_REPLACE`.
- JSON. `data->>'key'` gives text, `data->'a'->'b'` gives JSON, `data#>>'{a,b}'` gives nested text. `JSONB` supports `@>` containment.
- Arrays. `ARRAY_AGG`, `UNNEST`, `= ANY(arr)`, `arr @> ARRAY['x']`.
- Casting shortcut `col::date`. Quoted identifiers are case-sensitive.
- `FILTER (WHERE ...)` on aggregates, `generate_series` for calendars, `LATERAL` joins.

### Snowflake

- Dates. `DATEADD(day, 7, d)`, `DATEDIFF(day, s, e)`, `YEAR(d)`, `MONTH(d)`, `TO_CHAR(d, 'YYYY-MM-DD')`. Timestamps come as `TIMESTAMP_NTZ` (no zone), `TIMESTAMP_LTZ` and `TIMESTAMP_TZ`. Know which one a column is before comparing.
- Semi-structured. `data:customer:name::string`, `data:items[0]:price::number`, `PARSE_JSON`, `GET_PATH`.
- Flatten arrays.

```sql
SELECT t.id,
       item.value:name::string AS item_name,
       item.value:qty::number  AS quantity
FROM my_table t,
LATERAL FLATTEN(input => t.data:items) item;
```

- Identifiers fold to upper case unless quoted.
- Speed. No indexes; large tables use clustering keys and micro-partition pruning, so filter on the clustering column. `RESULT_SCAN(LAST_QUERY_ID())` reads the last result again without rerunning. Transient tables suit staging. Warehouse size sets cost per second.

### BigQuery

- Table names in backticks, `` `project.dataset.table` ``.
- Dates. `DATE_TRUNC(d, MONTH)`, `TIMESTAMP_TRUNC(ts, HOUR)`, `DATE_SUB(d, INTERVAL 1 MONTH)`, `DATE_DIFF(e, s, DAY)`, `TIMESTAMP_DIFF(e, s, HOUR)`, `FORMAT_DATE('%Y-%m-%d', d)`. Timestamps are UTC.
- Strings. `REGEXP_CONTAINS(col, r'p')`, `REGEXP_EXTRACT`, `SPLIT(s, ',')` returns an array, `ARRAY_TO_STRING`.
- Arrays and structs. `UNNEST(arr)`, `ARRAY_LENGTH`, `x IN UNNEST(arr)`, `struct_col.field`.
- Scripting with `DECLARE` and `SET`.
- Cost is bytes scanned. `SELECT *` and missing partition filters cost money, and `LIMIT` does not reduce bytes scanned. Use a dry run to see the bytes before running. `APPROX_COUNT_DISTINCT` is far cheaper than an exact distinct count on huge tables.

### Redshift

- Dates. `DATEADD`, `DATEDIFF`, `GETDATE()`, `DATE_TRUNC('month', d)`, `DATE_PART('dow', d)`.
- Strings. `ILIKE`, `SPLIT_PART`, `LISTAGG(col, ', ') WITHIN GROUP (ORDER BY col)`.
- `generate_series` runs only on the leader node, so it cannot be joined to tables. Use a calendar table.
- Speed. Distribution keys (`DISTKEY`) so joined rows live on the same node, sort keys (`SORTKEY`) on filtered columns, `EXPLAIN` and watch for `DS_BCAST_INNER` and `DS_DIST_BOTH` (data moving between nodes). Run `ANALYZE` and `VACUUM` after large loads. Late-binding views survive table rebuilds.

### Databricks SQL and Spark SQL

- Table names `catalog.schema.table` with Unity Catalog.
- Dates. `DATE_ADD(d, 7)`, `DATE_SUB(d, 1)`, `DATEDIFF(e, s)`, `ADD_MONTHS(d, 1)`, `DATE_TRUNC('MONTH', ts)`, `TRUNC(d, 'MM')`.
- Arrays. `EXPLODE(arr)`. JSON with `col:field` or `GET_JSON_OBJECT`.
- Delta Lake. `SELECT * FROM t VERSION AS OF 42`, `TIMESTAMP AS OF '2024-01-15'`, `DESCRIBE HISTORY t`. Time travel lets you reproduce a past result exactly.
- Speed. `OPTIMIZE` with `ZORDER BY` on filtered columns, partition by a low-cardinality date column, `CACHE TABLE` for hot data.

### MySQL

- Backticks for names. `DATE_FORMAT`, `DATE_SUB(d, INTERVAL 1 DAY)`, `DATEDIFF(e, s)` in days, `TIMESTAMPDIFF(MONTH, s, e)` for other units, `CONVERT_TZ` for zones.
- JSON. `JSON_EXTRACT(col, '$.field')` or `col->>'$.field'`.
- Table name case sensitivity follows the file system, so it is case-sensitive on Linux and not on Windows by default.
- `EXPLAIN FORMAT=JSON`. Access types from best to worst are roughly `system`, `const`, `eq_ref`, `ref`, `range`, `index`, `ALL`. `ALL` is a full scan.

### SQL Server

- `TOP n`, `DATEADD`, `DATEDIFF`, `DATETRUNC` from 2022, `FORMAT(d, 'yyyy-MM-dd')`, `STRING_AGG` from 2017, `CROSS APPLY` for per-row subqueries, `+` concatenates strings.
- No alias or position in `GROUP BY`.
- `SET STATISTICS IO ON` and the actual execution plan show reads and operators.

### DuckDB

- PostgreSQL-like syntax plus `QUALIFY`, `SELECT * EXCLUDE`, `date_diff('day', s, e)`, `quantile_cont(x, 0.5)` and direct reads of CSV, Parquet and JSON files.
- `/` returns a decimal result and `//` is integer division.
- A good default for local analysis of files on any machine. It installs with `pip install duckdb` and needs no server.

### SQLite

- No real date type. Dates are text, so `date(d, 'start of month')`, `strftime('%Y-%m', d)` and `julianday(e) - julianday(s)` for day differences.
- Integer division, `1/2` is 0. Division by zero returns NULL instead of an error.
- Schema with `SELECT name, sql FROM sqlite_master WHERE type = 'table'` or `PRAGMA table_info('t')`.

## Exploring an unknown schema

Start from what people already use. Ask (or look for) which three to five tables analysts query most, and which dashboards consume them. Then trace upstream from those outputs to the raw, staging and mart layers, and note where rows are filtered, enriched or aggregated.

```sql
-- PostgreSQL. Tables, then columns of one table.
SELECT table_schema, table_name, table_type
FROM information_schema.tables
WHERE table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY 1, 2;

SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'orders'
ORDER BY ordinal_position;

-- PostgreSQL. Biggest tables.
SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS size
FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC;

-- PostgreSQL. Foreign keys.
SELECT tc.table_name, kcu.column_name,
       ccu.table_name AS foreign_table, ccu.column_name AS foreign_column
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name
JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY';

-- BigQuery
SELECT schema_name FROM `project`.INFORMATION_SCHEMA.SCHEMATA;
SELECT table_name FROM `project.dataset`.INFORMATION_SCHEMA.TABLES;

-- Snowflake
SHOW SCHEMAS IN DATABASE my_database;
SHOW TABLES IN SCHEMA my_schema;

-- MySQL. Table sizes.
SELECT table_name, table_rows,
       ROUND(data_length / 1024 / 1024, 2)  AS data_mb,
       ROUND(index_length / 1024 / 1024, 2) AS index_mb
FROM information_schema.tables
WHERE table_schema = DATABASE()
ORDER BY data_length DESC;

-- SQL Server. Columns with types.
SELECT t.name AS table_name, c.name AS column_name, ty.name AS data_type, c.max_length, c.is_nullable
FROM sys.columns c
JOIN sys.tables t  ON c.object_id = t.object_id
JOIN sys.types ty  ON c.user_type_id = ty.user_type_id
ORDER BY t.name, c.column_id;

-- SQLite
SELECT name, sql FROM sqlite_master WHERE type = 'table' ORDER BY name;
```

Look for views or materialized views that already compute what you need, partition and clustering columns (they decide how to filter), and `is_test`, `is_internal` or `deleted_at` style flags (they decide what to exclude). Freshness check for any table: `SELECT MAX(loaded_at_or_event_date) FROM t`.

## Making a query fast and cheap

Order of work, cheapest first.

1. Filter early and on the partition or clustering column, usually a date. Push the `WHERE` into the first CTE that reads the big table.
2. Select only needed columns. Column stores (Snowflake, BigQuery, Redshift, Databricks, DuckDB) read only the columns you name.
3. Aggregate before joining when the join is only for a lookup.
4. Avoid functions on filtered columns. `WHERE created_at >= '2025-01-01' AND created_at < '2026-01-01'` can use an index or prune partitions; `WHERE YEAR(created_at) = 2025` cannot.
5. Replace correlated subqueries in the `SELECT` list with a join to a pre-aggregated CTE or a window function.
6. `UNION ALL` instead of `UNION` when duplicates are impossible or wanted.
7. Explore with a sample. PostgreSQL `TABLESAMPLE SYSTEM (1)`, Snowflake `SAMPLE (1)`, BigQuery `TABLESAMPLE SYSTEM (1 PERCENT)`. Remove the sample before the final run.
8. Use approximate distinct counts on huge tables when an exact number is not needed, and say the figure is approximate.
9. Keep `ORDER BY` for the final output only.

Rewrites that pay off.

| Slow form | Faster form |
|---|---|
| `SELECT *` | name the columns |
| `WHERE YEAR(ts) = 2025` | half-open range on `ts` |
| correlated subquery per row | LEFT JOIN to an aggregated CTE |
| `NOT IN (SELECT ...)` | `NOT EXISTS` (also correct with NULLs) |
| `UNION` | `UNION ALL` |
| `LIKE '%term%'` on a big table | a full-text or trigram index, if you own the database |
| `ORDER BY RANDOM()` for a sample | `TABLESAMPLE` |
| comparing a number column to `'123'` | match the types so indexes stay usable |

## Reading a query plan

PostgreSQL.

```sql
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;
```

`EXPLAIN ANALYZE` really runs the query. Do not use it on a statement that changes data unless it is inside a transaction you roll back.

| Field | Meaning |
|---|---|
| cost | planner estimate, startup..total, in arbitrary units |
| rows | estimated rows at that node |
| actual time | real milliseconds |
| actual rows | real rows, compare with the estimate |
| loops | how many times the node ran |
| Buffers shared hit / read | pages from cache versus from disk |

Warning signs.
- Seq Scan on a large table that has a selective `WHERE`. A missing index, or a function on the column.
- Actual rows far from estimated rows (more than about ten times). Stale statistics; run `ANALYZE table`.
- Nested Loop with a high loop count over many rows. An index on the inner join column, or a hash join, is usually better.
- Sort with external merge. The sort spilled to disk; it needs more `work_mem` or fewer rows.
- Shared read far above shared hit. Cold cache or a table larger than memory.

Operators. Seq Scan reads everything. Index Scan looks up the index then the table. Index Only Scan answers from the index alone. Bitmap Index and Bitmap Heap Scan suit medium selectivity. Nested Loop suits a small outer side with an indexed inner side. Hash Join suits larger unindexed sets. Merge Join suits two inputs already sorted. Hash Aggregate and Group Aggregate run `GROUP BY`. Gather collects parallel workers.

Other engines. MySQL `EXPLAIN FORMAT=JSON` (look at `access_type`, `rows_examined_per_scan`, `using_index`). SQL Server actual execution plan. Snowflake query profile (look at partitions scanned against total and at spilling). BigQuery execution details and bytes processed. Databricks and Spark `EXPLAIN FORMATTED`. DuckDB `EXPLAIN` and `EXPLAIN ANALYZE`.

## Indexes, when you own the database

Analysts often cannot create indexes on a production database. Suggest them to the owner instead, with the query and the plan as evidence.

| Query shape | Index |
|---|---|
| `col = value`, ranges, `LIKE 'prefix%'`, `ORDER BY col` | B-tree (the default) |
| `col = value` only | hash (PostgreSQL; crash-safe only from version 10) |
| `JSONB` containment, arrays, full-text | GIN |
| ranges overlapping, geometry | GiST |
| huge append-only table filtered by time | BRIN |
| a constant filter such as `status = 'active'` | partial index with that `WHERE` |
| select a few extra columns by a filtered key | covering index with `INCLUDE` (PostgreSQL 11+) |
| `LOWER(email) = ...` | expression index on `LOWER(email)` |

A composite index on `(status, created_at)` serves filters on `status` alone and on both, but not on `created_at` alone. Put the equality column first and the range column after it. Foreign key columns used in joins usually need an index.

PostgreSQL upkeep queries an owner may want.

```sql
ANALYZE orders;  -- refresh planner statistics

SELECT relname, n_dead_tup, last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC;

SELECT indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes
WHERE idx_scan = 0
ORDER BY pg_relation_size(indexrelid) DESC;  -- indexes never used since stats reset
```

## Before a query goes into a recurring report

1. Check the plan for unexpected full scans of large tables.
2. Estimated and actual rows within about ten times of each other.
3. Partition or date filter present on every large table.
4. Parameters for dates instead of hard-coded values, and no string concatenation of user input into SQL.
5. Tested on production-sized data, not ten sample rows.
6. Runtime and, on billed warehouses, cost noted in the handover.

## Related

- [sql-writing-and-patterns.md](sql-writing-and-patterns.md) shares sql and query patterns. Writing and checking the query logic.
- [profiling-and-exploration.md](profiling-and-exploration.md) shares schema exploration. Profiling the tables once you find them.
- [data-context-and-dictionaries.md](data-context-and-dictionaries.md) shares sql dialect notes. Recording dialect quirks in a data context file.
- [../experiment-loop/backend-performance.md](../experiment-loop/backend-performance.md) shares slow query. Tuning an application's database calls with a measure, change, measure loop.
