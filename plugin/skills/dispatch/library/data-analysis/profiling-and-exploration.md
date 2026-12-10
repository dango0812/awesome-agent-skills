# Profiling and exploring a dataset

How to learn the shape, grain, quality and patterns of a table or file before analyzing it, and how to turn that profile into the right first questions.

Keywords: data profiling, profile data, explore data, exploratory data analysis, eda, null rate, cardinality, distinct count, distribution, percentiles, skew, outliers, seasonality, correlation, grain, primary key, column types, describe, value_counts, 데이터 프로파일링, 데이터 탐색, 탐색적 데이터 분석, 결측치 비율, 분포, 이상치, 상관관계, 데이터 파악

## When to open this

Open it the first time you meet a table, a CSV, a workbook export or a Parquet file, before any metric is computed. Also open it when a number looks wrong and you suspect the data rather than the query. Deeper quality scoring and fixes are in [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md).

## Getting at the data

- A database you can query. Resolve the table name (schema prefixes, near matches), read column names, types and descriptions from the catalog, then run the profiling queries below against the live table.
- A file. Load it into pandas or DuckDB and let types be inferred, then fix them on purpose. Keep identifier columns as text so leading zeros survive.
- Nothing yet. In a live session ask for the table name or the file. With nobody to ask, look in the workspace for data files and say which one you chose. If only a schema description exists, write the profiling queries for someone else to run.
- Very large tables (around 100 million rows or more). Profile a sample first and say so, then run exact counts only for the numbers that matter.

## Step 1. Structure

Answer these before anything else.

- How many rows and columns?
- What is the grain, one row per what? Order, order line, user per day, event?
- What is the key, and is it really unique?
- How far back does the data go, and when was it last updated?
- Is it a current-state table (one row per entity, overwritten) or a history table (one row per change)?

Classify every column.

| Class | Examples | Used for |
|---|---|---|
| Identifier | `user_id`, `order_id`, foreign keys | joins and counting entities |
| Dimension | status, plan, region, channel | grouping and filtering |
| Metric | revenue, quantity, duration, score | measuring |
| Temporal | `created_at`, `event_date` | trends and windows |
| Text | notes, names, descriptions | search, rarely aggregation |
| Boolean | `is_test`, `is_active` | filters and rates |
| Structural | JSON, arrays, nested records | must be flattened first |

## Step 2. Profile every column

All columns
- Null count and null rate.
- Distinct count and cardinality ratio (distinct divided by rows).
- Top 5 to 10 values with frequencies, and the bottom 5, where odd values hide.

Numeric columns
- Min, max, mean, median, standard deviation.
- Percentiles p1, p5, p25, p75, p95, p99.
- Zero count and negative count.

Text columns
- Min, max and average length, empty-string count.
- Leading or trailing spaces, mixed case for the same value.
- Format patterns (do all IDs look alike, do all emails have an @).

Date and time columns
- Min and max, null dates, future dates.
- Counts by week or month, and gaps in the series.
- Whether timestamps carry a time zone.

Boolean columns
- True, false and null counts, and the true rate.

SQL for one table (run on DuckDB in a lab; the same shape works in PostgreSQL).

```sql
SELECT
  COUNT(*)                                     AS row_count,
  COUNT(DISTINCT order_id)                     AS distinct_keys,      -- equals row_count when the key is unique
  COUNT(*) - COUNT(total)                      AS null_total,
  MIN(total) AS min_total, MAX(total) AS max_total, AVG(total) AS mean_total,
  SUM(CASE WHEN total = 0 THEN 1 ELSE 0 END)   AS zero_total,
  SUM(CASE WHEN total < 0 THEN 1 ELSE 0 END)   AS negative_total,
  MIN(order_date) AS first_date, MAX(order_date) AS last_date
FROM orders;

-- Top values with share
SELECT status, COUNT(*) AS n,
       ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS pct
FROM orders
GROUP BY status
ORDER BY n DESC
LIMIT 10;

-- Median and percentiles. PostgreSQL and Snowflake use the WITHIN GROUP form;
-- BigQuery uses APPROX_QUANTILES(total, 100)[OFFSET(50)]; DuckDB also has quantile_cont.
SELECT percentile_cont(0.5) WITHIN GROUP (ORDER BY total) AS median_total
FROM orders;

-- Text hygiene for one column
SELECT COUNT(*) FILTER (WHERE country = '')              AS empty_strings,
       COUNT(*) FILTER (WHERE country <> TRIM(country))  AS untrimmed,
       COUNT(DISTINCT country)                           AS raw_distinct,
       COUNT(DISTINCT UPPER(TRIM(country)))              AS cleaned_distinct
FROM customers;
```

pandas for a file (run with pandas 3.1 in a lab).

```python
import pandas as pd

df = pd.read_csv("data.csv", dtype={"customer_id": "string"})   # keep IDs as text

profile = pd.DataFrame({
    "dtype": df.dtypes.astype(str),
    "nulls": df.isna().sum(),
    "null_pct": (df.isna().mean() * 100).round(1),
    "distinct": df.nunique(dropna=True),
})
print(len(df), "rows")
print(profile)

num = df.select_dtypes("number")
print(num.describe(percentiles=[.01, .05, .25, .5, .75, .95, .99]).T)
print((num == 0).sum().rename("zeros"), (num < 0).sum().rename("negatives"))

for col in df.select_dtypes(exclude="number").columns:
    print(df[col].value_counts(dropna=False).head(10))

dates = pd.to_datetime(df["order_date"], errors="coerce")
print("unparseable:", df.loc[dates.isna() & df["order_date"].notna(), "order_date"].unique()[:10])
print("future:", (dates > pd.Timestamp.today()).sum())
print(dates.dt.to_period("M").value_counts().sort_index())

print("duplicate keys:", df["order_id"].duplicated(keep=False).sum())
```

`errors="coerce"` turns impossible dates such as 2024-02-30 into missing values, so compare the coerced nulls with the original nulls to find them. Never coerce silently and move on.

## Step 3. Flag quality problems

| Signal | Threshold or pattern | What it may mean |
|---|---|---|
| Null rate | over 5 percent look into it, over 20 percent serious | broken capture, optional field, late data |
| Low cardinality where high is expected | a `user_id` with 50 distinct values | test data, a join gone wrong, a truncated extract |
| High cardinality where low is expected | a `status` with thousands of values | free text, IDs stored in the wrong column |
| Placeholders | 0, -1, 999999, N/A, TBD, test, xxx | missing values in disguise |
| One value far too common | a default such as 1970-01-01 or "Other" | a form default, not a measurement |
| Many round numbers | values ending in 0 or 5 | estimates typed by people |
| Impossible values | negative quantity, age over 150, percent over 100 | errors, or a different unit |
| Rule breaks across columns | end before start, completed with no completion date | pipeline or process faults |
| Orphan keys | foreign key with no parent row | deleted parents, late loads |
| Stale table | `updated_at` flat in an active system | a stopped pipeline |
| Gaps in time | missing days or weeks | outages, load failures |

Completeness bands for each column, by share of non-null values.

| Band | Non-null share | Action |
|---|---|---|
| Complete | over 99 percent | use |
| Mostly complete | 95 to 99 percent | look at which rows are null |
| Incomplete | 80 to 95 percent | find out why and whether it biases the answer |
| Sparse | under 80 percent | not usable without a decision on imputation |

Consistency checks
- The same concept written several ways, such as USA, US, United States and us.
- Numbers stored as text, dates in several formats in one column.
- Foreign keys that match no parent.
- Business rule violations and cross-column contradictions.

Timeliness checks
- When was it last loaded, and how often should it load?
- How long between an event and its arrival in the table?
- Are recent days still filling in (late-arriving data)? Treat the last few days as provisional if so.

Not every flag is a real problem. Each one is worth a quick look and a line in the notes.

## Step 4. Look for patterns

Distribution shape for each important metric.

| Shape | Sign | Consequence |
|---|---|---|
| Roughly normal | mean close to median, bell shaped | mean and standard deviation are fine |
| Right-skewed | long tail of high values, mean above median | report the median; revenue and durations are usually like this |
| Left-skewed | long tail of low values | rarer; check for a ceiling |
| Bimodal | two peaks | two populations mixed; segment them |
| Power law | a few huge values, many tiny | averages are fragile; use percentiles and top-N shares |
| Uniform | flat | often synthetic, random or an ID-like field |

Time patterns
- Trend, a sustained rise or fall.
- Seasonality, repeating weekly, monthly, quarterly or yearly.
- Day-of-week effects, weekdays against weekends.
- Holiday spikes and drops.
- Change points, sudden shifts in level that point to a product, tracking or definition change.
- Single anomalies that break the pattern.

Segments
- Take categorical columns with about 3 to 20 values and compare metric distributions across them.
- Look for segments that behave very differently, and check whether a segment hides sub-segments.

Correlation
- Compute the correlation matrix across metric pairs. Flag pairs above 0.7 in absolute value.
- Check for curved relationships a straight-line correlation misses; plot the pair.
- Correlation does not mean cause. Say so in writing whenever you report one.

Relationships between columns
- Candidate join keys to other tables.
- Hierarchies for drill-down, such as country, state, city.
- Derived columns computed from others, and redundant columns holding the same information.

## Step 5. Suggest what to analyze

From the profile, name
- the best dimension columns for slicing (categorical, about 3 to 50 values, few nulls),
- the key metric columns (numeric with meaningful spread),
- the time column for trends,
- natural hierarchies and join keys.

Then propose three to five concrete next analyses, for example
- trend of a metric by month split by a dimension,
- a deep dive on a skewed column to understand its tail,
- an investigation of a problem column,
- a correlation check between two metrics,
- a cohort analysis from a signup date and a status column.

## Output

```markdown
## Data profile: orders (as of 2025-06-30)

### Overview
- Rows: 2,340,891. Columns: 23 (8 dimensions, 6 metrics, 4 dates, 5 IDs)
- Grain: one row per order. Key order_id is unique.
- Dates: 2021-03-15 to 2025-06-29, loaded daily, last load 2025-06-30 02:00 UTC

### Columns
| Column | Class | Type | Null % | Distinct | Notes |
|---|---|---|---|---|---|

### Quality issues
1. High. refund_amount 23 percent null; nulls mean "no refund" per the data owner? Unconfirmed.
2. Medium. country has 7 spellings of the United States.

### Suggested next analyses
1. ...
```

Lead with the issues that change answers, not with the longest table.

## Related

- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md) shares null rate and outliers. Scoring quality and fixing the issues found here.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares distribution and seasonality. Describing and comparing the metrics once they are clean.
- [sql-dialects-and-performance.md](sql-dialects-and-performance.md) shares schema exploration. Finding tables and columns in each engine.
- [data-context-and-dictionaries.md](data-context-and-dictionaries.md) shares grain and column documentation. Writing the profile up for the team.
- [../spreadsheet/data-tools.md](../spreadsheet/data-tools.md) shares data cleaning in a workbook. Profiling and cleaning when the data lives in Excel.
