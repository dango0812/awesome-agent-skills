# SQL for analysis: writing, checking and common patterns

How to turn a data question into a correct analytical SQL query, prove it returns the right rows, and reuse tested patterns for funnels, cohorts, deduplication and windows.

Keywords: sql, sql query, write query, analytical sql, cte, with clause, window function, row_number, dense_rank, lag, lead, running total, moving average, cohort retention sql, funnel sql, deduplication, join fan-out, group by, rollup, grouping sets, not exists, null handling, 쿼리 작성, SQL 쿼리, 윈도우 함수, 코호트 쿼리, 퍼널 쿼리, 중복 제거, 조인, 집계 쿼리

## When to open this

Open it when a question has to be answered from a database table, when you write or review a query someone else will rerun, or when a query result looks wrong. Dialect syntax, schema discovery and speed are in [sql-dialects-and-performance.md](sql-dialects-and-performance.md).

## Procedure

1. Pin the request before writing SQL. Write down the output columns, the filters (time range, segments, statuses), the aggregations, the joins, the sort order and any top N or sample limit.
2. Find out the dialect. If nobody can say, look for clues (connection string, file extension, function names in existing queries). With no clue at all, write portable SQL that runs on PostgreSQL and DuckDB, and say so in the report. Remember the dialect for the rest of the session.
3. Map the words to SQL.
   - Nouns become tables. "Customers who ordered" names two tables.
   - Verbs become joins or subqueries. "Customers who ordered" is a join or an `EXISTS`.
   - Adjectives and conditions become `WHERE` clauses. "Active", "last 30 days", "in Europe".
   - "Total", "average", "count", "per" become aggregates and `GROUP BY`.
   - "Top", "latest", "highest" become `ORDER BY` with `LIMIT`, or a ranking window function when it is per group.
4. Learn the grain of every table you touch. One row per what? Check the key is unique (query below). A join between two tables at different grains is where most wrong numbers come from.
5. Write the query as a chain of CTEs, one logical step each. Start with the base population, then per-entity metrics, then the summary.
6. Check it (see "Proving the query is right" below) before you trust a single number.
7. Hand it over with the query in a code block, one line per CTE on what it does, notes on cost or partitions if the table is large, and how to change the common knobs (date range, grain, extra filter).

## Writing rules

Structure
- One CTE per transformation or source, named for what it holds, such as `daily_signups`, `active_users`, `revenue_by_product`.
- Each major clause on its own line, consistent indentation, short meaningful aliases (`o` for orders, `u` for users, never `a`, `b`, `c`).
- Comments explain why, not what. `-- exclude internal test accounts, see data dictionary` is useful. `-- select columns` is not.

Correctness
- Name the columns you need. `SELECT *` breaks when the schema changes and, on warehouses billed by bytes scanned, costs money.
- Qualify every column with its table alias once there is a join, or the query breaks the day both tables gain a column with the same name.
- Use `INNER JOIN` when a row must exist on both sides and LEFT JOIN when the left rows must all survive. A LEFT JOIN followed by a `WHERE` on a right-side column silently becomes an inner join. Put that condition in the ON clause instead.
- Use `NOT EXISTS` instead of `NOT IN` with a subquery. If the subquery returns a single NULL, `NOT IN` returns no rows at all. Tested on DuckDB, a three-row table against a list holding 1 and NULL gave 0 rows with NOT IN and 2 with `NOT EXISTS`.
- Guard every division with `NULLIF(denominator, 0)`.
- Watch integer division. In PostgreSQL, SQL Server and SQLite, `1/2` is 0. Multiply by `1.0` or cast first. DuckDB returns 0.5 for `/` and uses `//` for integer division.
- Filter dates with half-open ranges, `created_at >= '2025-01-01' AND created_at < '2026-01-01'`. It catches every timestamp on the last day and lets the engine use indexes and partitions. `YEAR(created_at) = 2025` does neither.
- Know the NULL rules. `COUNT(*)` counts rows, `COUNT(col)` skips NULLs, `AVG(col)` divides by non-null rows only, and `SUM` of all NULLs is NULL. On values 10, NULL, 20, `AVG` gives 15 while `SUM/COUNT(*)` gives 10. Decide which one the metric means.
- Use `UNION ALL` unless you really want duplicates removed. `UNION` sorts and deduplicates, which costs time and can hide real repeated rows.
- Make recurring queries parameterized for the date range, and say whether a query is safe to rerun (read-only queries always are).

## Proving the query is right

Run these every time. They are fast and they catch most wrong answers.

```sql
-- 1. Is the key really unique? Expect zero rows.
SELECT order_id, COUNT(*) AS n
FROM orders
GROUP BY order_id
HAVING COUNT(*) > 1;

-- 2. Did a join multiply rows? Compare entity counts before and after.
SELECT
  (SELECT COUNT(*) FROM orders)                         AS order_rows,
  (SELECT COUNT(*) FROM orders o
     JOIN order_items i ON i.order_id = o.order_id)     AS joined_rows,
  (SELECT COUNT(DISTINCT o.order_id) FROM orders o
     JOIN order_items i ON i.order_id = o.order_id)     AS orders_after_join;

-- 3. Orphans. Child rows whose parent is missing.
SELECT COUNT(*) AS orphan_orders
FROM orders o
LEFT JOIN users u ON u.user_id = o.user_id
WHERE u.user_id IS NULL;
```

A row count that does not grow is not proof. In a lab run, five orders joined to five item rows still returned five rows, because one order with two items was offset by one order with none. The revenue summed across the join was 390 against a true 310. Count distinct entities and compare sums, not only row counts.

The fix for fan-out is to aggregate the many side to the grain of the one side before joining.

```sql
WITH items AS (
  SELECT order_id, SUM(qty) AS units
  FROM order_items
  GROUP BY order_id
)
SELECT SUM(o.total) AS revenue, SUM(i.units) AS units
FROM orders o
LEFT JOIN items i ON i.order_id = o.order_id;
```

Further checks.
- Run the query for one day, one customer or one category and confirm the small answer by hand.
- Compare the total with a known figure (a dashboard, a finance report, last month's number).
- Recompute the headline a second way, such as from a different grouping.
- Look at the first and last rows of the time range. Missing edges mean a filter or time zone problem.

## Patterns

Every pattern below was run on DuckDB in a lab with small sample tables. Syntax shown is PostgreSQL style. Dialect notes follow each pattern where engines differ.

### Base population, per-entity metrics, summary

```sql
WITH base_users AS (
    SELECT user_id, created_at, plan_type
    FROM users
    WHERE created_at >= DATE '2024-01-01'
      AND status = 'active'
      AND NOT is_test
),
user_metrics AS (
    SELECT
        u.user_id,
        u.plan_type,
        COUNT(DISTINCT e.session_id) AS session_count,
        SUM(e.revenue)               AS total_revenue
    FROM base_users u
    LEFT JOIN events e ON e.user_id = u.user_id
    GROUP BY u.user_id, u.plan_type
)
SELECT
    plan_type,
    COUNT(*)            AS user_count,
    AVG(session_count)  AS avg_sessions,
    SUM(total_revenue)  AS total_revenue
FROM user_metrics
GROUP BY plan_type
ORDER BY total_revenue DESC;
```

### Window functions

```sql
-- Ranking. ROW_NUMBER never ties. RANK skips after a tie (1, 2, 2, 4). DENSE_RANK does not (1, 2, 2, 3).
ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)
RANK()       OVER (PARTITION BY category ORDER BY revenue DESC)
DENSE_RANK() OVER (ORDER BY score DESC)

-- Running total and moving average over rows
SUM(amount) OVER (ORDER BY d ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
AVG(amount) OVER (ORDER BY d ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)         AS moving_avg_7

-- Previous and next value
LAG(value, 1)  OVER (PARTITION BY entity ORDER BY d) AS prev_value
LEAD(value, 1) OVER (PARTITION BY entity ORDER BY d) AS next_value

-- Share of total and of group
revenue / SUM(revenue) OVER ()                      AS share_of_total
revenue / SUM(revenue) OVER (PARTITION BY category) AS share_of_category

-- Buckets, for example spend quartiles
NTILE(4) OVER (ORDER BY total_spend DESC) AS spend_quartile
```

Two traps, both confirmed in the lab.
- `LAST_VALUE` with only an `ORDER BY` uses the default frame, which ends at the current row, so it returns the current row's value. Add `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`, or use `FIRST_VALUE` with the order reversed.
- With `ORDER BY` and no frame, the default frame is `RANGE`, so rows tied on the sort key are summed together. A running total over dates with two rows on the same day jumps by both at once. Use an explicit `ROWS` frame when you want row-by-row behavior.
- A moving average over rows is a 7-row average, not a 7-day average, when days are missing. Fill the date gaps first (pattern below).

### Latest record per key (deduplication)

```sql
WITH ranked AS (
    SELECT *,
           ROW_NUMBER() OVER (PARTITION BY entity_id
                              ORDER BY updated_at DESC, id DESC) AS rn
    FROM source_table
)
SELECT * FROM ranked WHERE rn = 1;
```

Add a tiebreaker column to the `ORDER BY`, or the row kept on a tie changes from run to run. Snowflake, BigQuery, Databricks and DuckDB also accept `QUALIFY ROW_NUMBER() OVER (...) = 1` without the CTE. PostgreSQL, MySQL and SQL Server do not.

### Top N per group

```sql
SELECT *
FROM (
  SELECT e.*, ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn
  FROM employees e
) ranked
WHERE rn <= 3;
```

PostgreSQL and DuckDB can also use `CROSS JOIN LATERAL (SELECT ... ORDER BY ... LIMIT 3)`, which is fast when the inner table has an index on the group column. SQL Server uses `CROSS APPLY` for the same idea.

### Funnel

```sql
WITH funnel AS (
    SELECT
        user_id,
        MAX(CASE WHEN event = 'page_view'       THEN 1 ELSE 0 END) AS s1_view,
        MAX(CASE WHEN event = 'signup_start'    THEN 1 ELSE 0 END) AS s2_start,
        MAX(CASE WHEN event = 'signup_complete' THEN 1 ELSE 0 END) AS s3_complete,
        MAX(CASE WHEN event = 'first_purchase'  THEN 1 ELSE 0 END) AS s4_purchase
    FROM events
    WHERE event_date >= CURRENT_DATE - INTERVAL '30 days'
    GROUP BY user_id
)
SELECT
    COUNT(*)          AS users,
    SUM(s1_view)      AS viewed,
    SUM(s2_start)     AS started,
    SUM(s3_complete)  AS completed,
    SUM(s4_purchase)  AS purchased,
    ROUND(100.0 * SUM(s2_start)    / NULLIF(SUM(s1_view), 0), 1)     AS view_to_start_pct,
    ROUND(100.0 * SUM(s3_complete) / NULLIF(SUM(s2_start), 0), 1)    AS start_to_complete_pct,
    ROUND(100.0 * SUM(s4_purchase) / NULLIF(SUM(s3_complete), 0), 1) AS complete_to_purchase_pct
FROM funnel;
```

This version counts a user at a step even if they skipped an earlier one or did it out of order. When order matters, take the first time of each step and require each to come after the one before.

```sql
WITH firsts AS (
    SELECT user_id,
           MIN(CASE WHEN event = 'page_view'      THEN event_ts END) AS t_view,
           MIN(CASE WHEN event = 'first_purchase' THEN event_ts END) AS t_buy
    FROM events
    GROUP BY user_id
)
SELECT COUNT(t_view)                                AS viewed,
       COUNT(CASE WHEN t_buy >= t_view THEN 1 END)  AS bought_after_view
FROM firsts;
```

### Cohort retention

```sql
WITH cohorts AS (
    SELECT user_id, DATE_TRUNC('month', created_at) AS cohort_month
    FROM users
    WHERE NOT is_test
),
activity AS (
    SELECT DISTINCT user_id, DATE_TRUNC('month', event_date) AS activity_month
    FROM events
)
SELECT
    c.cohort_month,
    COUNT(DISTINCT c.user_id) AS cohort_size,
    COUNT(DISTINCT CASE WHEN a.activity_month = c.cohort_month                      THEN a.user_id END) AS m0,
    COUNT(DISTINCT CASE WHEN a.activity_month = c.cohort_month + INTERVAL '1 month'  THEN a.user_id END) AS m1,
    COUNT(DISTINCT CASE WHEN a.activity_month = c.cohort_month + INTERVAL '3 months' THEN a.user_id END) AS m3
FROM cohorts c
LEFT JOIN activity a ON a.user_id = c.user_id
GROUP BY c.cohort_month
ORDER BY c.cohort_month;
```

Divide each column by `cohort_size` for rates. Cohorts that have not yet reached month N show a false zero in that column. Mark those cells as pending or blank them. A long format (one row per cohort and month offset) is easier to chart; get the offset with `DATEDIFF(MONTH, cohort_month, activity_month)` in Snowflake or the equivalent in your dialect.

### Period over period growth

```sql
WITH monthly AS (
    SELECT DATE_TRUNC('month', order_date) AS month, SUM(total) AS revenue
    FROM orders
    WHERE status = 'paid'
    GROUP BY 1
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / NULLIF(LAG(revenue) OVER (ORDER BY month), 0), 1) AS growth_pct
FROM monthly
ORDER BY month;
```

Exclude the current, unfinished month or label it partial.

### Filling date gaps

```sql
WITH days AS (
    SELECT CAST(d AS DATE) AS d
    FROM generate_series(DATE '2024-03-01', DATE '2024-03-31', INTERVAL 1 DAY) AS g(d)
),
daily AS (
    SELECT order_date, SUM(total) AS revenue
    FROM orders
    GROUP BY order_date
)
SELECT days.d, COALESCE(daily.revenue, 0) AS revenue
FROM days
LEFT JOIN daily ON daily.order_date = days.d
ORDER BY days.d;
```

`generate_series` is PostgreSQL and DuckDB. BigQuery uses `UNNEST(GENERATE_DATE_ARRAY(start, end))`. Snowflake uses `TABLE(GENERATOR(ROWCOUNT => n))` with `DATEADD`. Elsewhere, a recursive CTE or a calendar table works. Fill with zero only when no row really means zero, never when it means "no data loaded".

### Gaps in a sequence

```sql
SELECT curr.seq_num, prev.seq_num AS prev_seq
FROM records curr
LEFT JOIN records prev ON prev.seq_num = curr.seq_num - 1
WHERE prev.seq_num IS NULL AND curr.seq_num > 1;
```

### Conditional aggregation and pivots

```sql
-- Several counts in one pass. FILTER works in PostgreSQL, DuckDB and SQLite 3.30+.
SELECT COUNT(*)                                  AS total,
       COUNT(*) FILTER (WHERE status = 'paid')   AS paid,
       SUM(total) FILTER (WHERE status = 'paid') AS paid_revenue
FROM orders;

-- Portable form for every engine
SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid

-- Manual pivot, months to columns
SELECT user_id,
       SUM(CASE WHEN month = 1 THEN revenue END) AS jan,
       SUM(CASE WHEN month = 2 THEN revenue END) AS feb,
       SUM(CASE WHEN month = 3 THEN revenue END) AS mar
FROM monthly_revenue
GROUP BY user_id;
```

### Subtotals in one query

```sql
-- ROLLUP gives (plan, status), (plan) and the grand total
SELECT plan_type, status, COUNT(*) AS n, GROUPING(plan_type) AS is_total_row
FROM users
GROUP BY ROLLUP (plan_type, status);

-- GROUPING SETS lists the exact levels you want; CUBE gives every combination
GROUP BY GROUPING SETS ((region, category), (region), (category), ())
GROUP BY CUBE (region, product)
```

Subtotal rows show NULL in the rolled-up column. Use `GROUPING(col)` to tell a subtotal row from a real NULL value. MySQL writes `GROUP BY a, b WITH ROLLUP`.

### Existence checks

```sql
-- Users with at least one order
SELECT u.* FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.user_id);

-- Users who never ordered
SELECT u.* FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.user_id);
```

### Hierarchies with a recursive CTE

```sql
WITH RECURSIVE org_tree AS (
    SELECT id, name, manager_id, 0 AS depth
    FROM employees
    WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.name, e.manager_id, t.depth + 1
    FROM employees e
    JOIN org_tree t ON e.manager_id = t.id
)
SELECT * FROM org_tree ORDER BY depth, name;
```

SQL Server omits the word `RECURSIVE`. Guard against cycles in dirty data with a depth limit in the recursive part, such as `WHERE t.depth < 20`.

## When a query fails

1. Syntax error. Check the dialect. `ILIKE` is not everywhere, `QUALIFY` is not everywhere, `SAFE_DIVIDE` is BigQuery only, and date functions differ most of all.
2. Column not found. Check spelling and case. Quoted identifiers are case-sensitive in PostgreSQL, and Snowflake folds unquoted names to upper case.
3. Type mismatch. Cast explicitly, `CAST(col AS DATE)` or `col::DATE` in PostgreSQL. Comparing a number column to a string can also stop index use.
4. Division by zero. `NULLIF(denominator, 0)` or the dialect's safe divide.
5. Ambiguous column. Qualify it with the table alias.
6. `GROUP BY` error. Every selected column that is not aggregated must be grouped. PostgreSQL, MySQL, Snowflake, BigQuery and DuckDB accept a select alias or position in `GROUP BY`. SQL Server accepts neither, so repeat the expression.
7. The query runs but the result looks off. Run the checks in "Proving the query is right" before changing anything else.

## Common mistakes

- Averaging a column of averages. Compute from the rows, or weight by counts.
- Counting rows instead of distinct entities after a join.
- A filter in `WHERE` that should have been in the ON clause of a LEFT JOIN.
- A date filter on a timestamp column with `<= '2025-01-31'`, which drops everything after midnight on the 31st.
- Comparing a partial current period with full past periods.
- Time zones. A `DATE()` of a UTC timestamp is the UTC day, not the customer's day.

## Related

- [sql-dialects-and-performance.md](sql-dialects-and-performance.md) shares sql and query optimization. Dialect syntax, schema discovery and speed.
- [validating-an-analysis.md](validating-an-analysis.md) shares join fan-out and sanity checks. The full pre-delivery checklist.
- [profiling-and-exploration.md](profiling-and-exploration.md) shares profiling queries. What to run on a new table first.
- [data-context-and-dictionaries.md](data-context-and-dictionaries.md) shares metric definition and standard filters. Where table grain and filters get written down.
- [../spreadsheet/pivot.md](../spreadsheet/pivot.md) shares pivot and group by. The same summaries built in a workbook.
- [product-analytics.md](product-analytics.md) shares cohort retention. Reading the retention matrix these queries produce.
