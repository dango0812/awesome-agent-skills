# Data quality audit and cleaning

How to score a dataset's health, find out why values are missing or extreme, and clean it on a copy with every step logged.

Keywords: data quality, data quality audit, data quality score, data cleaning, data cleansing, missing values, null handling, imputation, mcar, mar, mnar, outlier detection, iqr, z-score, modified z-score, deduplication, duplicates, sentinel values, data drift, data monitoring, 데이터 품질, 데이터 정제, 데이터 클렌징, 결측치 처리, 결측값 대체, 이상치 탐지, 중복 제거, 데이터 검증

## When to open this

Open it after a first profile ([profiling-and-exploration.md](profiling-and-exploration.md)) shows problems, before training a model or feeding a dashboard, when someone asks "is this data good enough", or when you need to set up recurring quality checks on a pipeline.

## Three ways in

1. Full audit of a new dataset. Profile it, analyze missing values, detect outliers, run cross-column checks (keys, duplicates, logical rules), then score it and write a remediation plan.
2. Targeted scan of a suspect column, metric or pipeline step. Ask what broke, when it started and what changed upstream. Profile only the suspect columns, compare their distribution with a known-good period, and trace the cause to the source system, the transform or the load.
3. Monitoring setup for a live pipeline. Pick the five to eight columns that drive the key metrics, set thresholds for null rate, outlier rate and allowed values, write the checks and how they alert, and run them at the load cadence.

## Score it

Rate five dimensions. They are the common dimensions of data management practice. The weights below are a working convention, not a standard; change them when one dimension matters more for the decision at hand, and say so.

| Dimension | Weight | Measures |
|---|---|---|
| Completeness | 30 | missing values in the columns that matter |
| Consistency | 25 | types and formats conform, no mixed types in a column |
| Validity | 20 | values inside their allowed domain (ranges, categories, patterns) |
| Uniqueness | 15 | no duplicate rows or keys, no redundant columns |
| Timeliness | 10 | data is fresh, lag from the source is known and small |

Score each dimension 0 to 100, multiply by its weight, add and divide by 100.

| Score | Verdict |
|---|---|
| 85 to 100 | ready for dashboards and models |
| 65 to 84 | usable for exploration, with the caveats written down |
| 0 to 64 | fix before it feeds any decision |

Give the score with the issues behind it. A score alone hides which column fails.

## Why values are missing

The reason decides what you may do about it.

| Mechanism | Meaning | Example | Safe to impute? | How to spot it |
|---|---|---|---|---|
| Missing completely at random (MCAR) | missingness unrelated to anything | a sensor drops readings at random | yes, simple imputation adds no bias | rows with and without the value look alike on every other column |
| Missing at random (MAR) | depends on other observed columns | older users skip a social handle field | yes, if the model uses those related columns | null rows differ on other columns (age here) |
| Missing not at random (MNAR) | depends on the missing value itself | high earners skip the income field | no, imputing adds bias; escalate | hard to prove; look for nulls clustered by time, segment or region |

Quick test for clustering: null rate by month, by source, by region, by app version. A column 25 percent null in January and 75 percent null in February did not go missing at random.

```python
df.assign(is_null=df["x"].isna()).groupby("month")["is_null"].mean()
```

## What to do about missing values

| Null share | Default action |
|---|---|
| under 1 percent | drop the rows when the data is large, or fill with median or mode |
| 1 to 10 percent | fill, and add a `col_was_null` indicator column |
| 10 to 30 percent | fill with care, find the cause, write the assumption down |
| over 30 percent | do not fill blindly; ask the owner; consider dropping the column |

| Method | Fits | Risk |
|---|---|---|
| Mean | MCAR, continuous, symmetric | shrinks variance; wrong for skewed data |
| Median | MCAR or MAR, skewed continuous | safe center, still shrinks variance |
| Mode | categorical | over-represents one category |
| Forward fill | time series where the value persists | wrong for values that change quickly |
| Indicator column | any fill above about 1 percent | none; keeps the fact that it was missing |
| Model-based | MAR, high-value columns | more work; can leak the target in modeling |
| Drop column | mostly empty with no business need | loses whatever signal it had |

First decide what a null means. In a refunds column a null may mean "no refund" (zero) or "not known yet" (unknown). Those lead to different totals. Ask, or read the data dictionary, and when nobody can say, state the reading you chose.

## Outliers

Three detection methods. All three were run on the same eleven values in a lab (ten around 11, plus 400 and -5).

| Method | Rule | Strength | Weakness | Lab result |
|---|---|---|---|---|
| IQR | below Q1 minus 1.5 IQR or above Q3 plus 1.5 IQR | no normality assumption, easy to explain | 1.5 is a convention; heavy skew flags many points | caught 400 and -5 |
| Z-score | absolute z above 3 | simple and familiar | the outlier inflates the mean and spread it is judged by | caught only 400, at z of 3.01 |
| Modified z-score | 0.6745 times absolute distance from the median, divided by the median absolute deviation (MAD), above 3.5 | uses median and MAD, robust to skew | MAD is zero when one value dominates | caught 400 and -5 |

With a small sample the plain z-score cannot flag anything. The largest possible absolute z in a sample of n values is (n minus 1) divided by the square root of n, which is about 2.85 for ten values. Use IQR or the modified z-score by default.

```python
import pandas as pd

s = df["amount"]
q1, q3 = s.quantile([0.25, 0.75])
iqr = q3 - q1
iqr_out = s[(s < q1 - 1.5 * iqr) | (s > q3 + 1.5 * iqr)]

mad = (s - s.median()).abs().median()
modified_z = 0.6745 * (s - s.median()).abs() / mad
robust_out = s[modified_z > 3.5]
```

Never delete outliers automatically. Sort each one into a bucket.
- Error, physically impossible (negative age, a timestamp in 1970, a price of 999999). Correct it, cap it or remove it, and log it.
- Real but rare (one enterprise order among small ones). Keep it, use medians or a log scale, or analyze that group separately.
- Unknown. Flag it and ask. Do not remove it silently.

Report what you did, with counts, for example "47 orders (0.3 percent) above 50,000 were bulk enterprise orders and are analyzed separately". Show headline results with and without them when they move the answer.

## Duplicates

1. Remove exact duplicate rows and count them.
2. Check duplicates on the natural key (order number, email and date, whatever the business treats as one thing). Confirm that key with the data owner before removing anything.
3. Keep the latest row for event and state data, and the first row for slowly changing reference tables, unless the owner says otherwise.

In a lab run, two copies of an order differed only in their `updated_at` value, so exact-duplicate removal kept both and only the natural-key step caught them. Run both steps.

## Silent failures

These raise no error and corrupt results.
- Sentinel values. 0, -1, 9999, empty string, "N/A", "null" written as text. Completeness looks perfect until you catch them.
- Time zone naive timestamps. Two sources an ocean apart shift by hours and break daily joins.
- Trailing spaces. `"active "` does not equal `"active"`, so rows drop out of joins and filters.
- Encoding mismatches. UTF-8 read as Latin-1 garbles names in one column only.
- Numbers as text. `"1e6"` or `"1,200"` treated as categories, not numbers.
- New categories upstream. A new status value appears and code that lists known values drops those rows.
- Leading zeros lost. ZIP codes and IDs read as numbers.
- Future dates or dates before the system existed.
- Distribution shift. A column's mean or spread moves more than about two standard deviations from its baseline. That usually means an upstream change, not a real-world change.

## Cleaning procedure

Always work on a copy, in code or formulas, never by hand in the source file. Log every step with the row count before and after.

1. Turn placeholders into real missing values, using a written list per column.
2. Fix types. Dates as dates with an explicit format, numbers as numbers (strip currency symbols and thousands separators), IDs as text.
3. Trim spaces and unify spellings of the same category with an explicit mapping table, and list unmapped values instead of guessing.
4. Remove exact duplicates, then natural-key duplicates.
5. Decide what each null means and handle each column on purpose (see the tables above).
6. Exclude test, internal, fraud and bot records by a written rule, such as an email domain, a flag column or a list of account IDs.
7. Apply the metric definition to refunds, cancellations, chargebacks, credits and partial payments.
8. Convert times to one time zone and name it. Convert currency with a stated rate and date. Put units on one scale.
9. Re-profile the cleaned copy and compare with the raw profile.

Example run with pandas 3.1 in a lab.

```python
import pandas as pd

df = raw.copy()
log = []
def step(name, before, after):
    log.append({"step": name, "rows_before": before, "rows_after": after})

n = len(df)
df = df.replace({"": pd.NA, "N/A": pd.NA})                      # placeholders, per the written list
step("placeholders to missing", n, len(df))

df["amount"] = pd.to_numeric(df["amount"].str.replace(r"[$,]", "", regex=True), errors="coerce")
df["order_ts"] = pd.to_datetime(df["order_ts"], format="%Y-%m-%d %H:%M", errors="coerce")
df["order_ts_utc"] = df["order_ts"].dt.tz_localize("America/New_York").dt.tz_convert("UTC")

country_map = {"US": "US", "USA": "US", "UNITED STATES": "US", "KR": "KR"}
df["country"] = df["country"].str.strip().str.upper().map(country_map)   # unmapped values become missing; list them

n = len(df); df = df.drop_duplicates(); step("exact duplicates", n, len(df))
n = len(df)
df = df.sort_values("updated_at").drop_duplicates(subset="order_id", keep="last")
step("duplicate order_id, keep latest", n, len(df))

n = len(df)
df = df[~df["email"].str.endswith("@company.com")]               # internal accounts
step("exclude internal emails", n, len(df))

df["amount_was_null"] = df["amount"].isna()
df["amount_filled"] = df["amount"].fillna(df["amount"].median())

print(pd.DataFrame(log))
```

`tz_localize` with a named zone handles daylight saving shifts; a fixed offset such as minus five hours does not. A local time that falls in the skipped hour of a spring change raises an error by default, which is better than a silent shift.

## Spreadsheet traps

Merged header cells, several header rows, totals rows inside the data, numbers stored as text, decimal commas (1.234,56), ambiguous dates such as 03/04 (March 4 or April 3), Excel date serial numbers (days since 1899-12-30 in the default system), IDs that lost leading zeros, hidden rows and columns, and formulas that turned into stale values. Check each before loading. Workbook-side cleaning is in `spreadsheet`.

## Monitoring checks for a pipeline

For each critical column write down
- allowed null rate, such as under 2 percent,
- allowed values or range, or a pattern,
- uniqueness for keys,
- freshness, such as the latest row less than 26 hours old for a daily load,
- volume, such as daily rows within 30 percent of the trailing four-week average for the same weekday,
- drift, mean and spread within about two standard deviations of a baseline period.

Then say who is alerted and what they do first. A check nobody acts on is noise.

## Report

Tag each finding with how sure you are.
- Verified. Confirmed by inspecting rows or by the data owner.
- Likely. Strong signal, not fully confirmed.
- Assumed. Inferred from patterns, needs the owner. Never fix an assumed issue automatically.

Structure
1. Bottom line. The score and one sentence, such as "Score 61 of 100, fix before production use."
2. What. The issues, ranked by severity times breadth (how many rows or how important the column).
3. Why it matters. The effect on the analysis or the decision.
4. How to act. Ordered fixes, each a specific transform, owner question or upstream fix.

Deliverables by request.

| Request | Deliverable |
|---|---|
| Profile this dataset | score, per-column breakdown, top issues by impact |
| What is wrong with column X | nulls, outliers, type issues and domain violations for X |
| Is this ready for modeling | pass or fail list for each modeling need (no leakage columns, target present, enough rows per class) |
| Help me clean this | ordered remediation plan with the transform for each issue, then the cleaned copy and its log |
| Set up monitoring | thresholds and alert rules per critical column |
| Compare with last month | distribution comparison with drift flags |

## Related

- [profiling-and-exploration.md](profiling-and-exploration.md) shares null rate and placeholders. The first pass that finds what this file fixes.
- [validating-an-analysis.md](validating-an-analysis.md) shares data quality checks. Checking the finished analysis before it is shared.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares outliers and anomaly detection. Robust statistics and time series anomalies.
- [../spreadsheet/data-tools.md](../spreadsheet/data-tools.md) shares data cleaning. Cleaning when the data has to stay in a workbook.
- [data-strategy.md](data-strategy.md) shares data quality monitoring. When checks need a platform and an owner.
