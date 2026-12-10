# Descriptive statistics, trends and anomalies

How to describe a metric honestly (center, spread, shape), read a trend through noise and seasonality, make a simple forecast with a range, spot anomalies, and avoid the statistical claims that mislead.

Keywords: descriptive statistics, mean, median, standard deviation, iqr, percentile, p95, skew, trend analysis, moving average, yoy, mom, growth rate, cagr, seasonality, forecast, anomaly detection, simpson's paradox, 기술 통계, 평균, 중앙값, 표준편차, 백분위수, 이동 평균, 전년 대비, 전월 대비, 성장률, 계절성, 이상 탐지, 추세 분석

## When to open this

Open it when you summarize a metric, compare periods, explain a rise or a drop, forecast a near-term number, or flag unusual values in a time series. Tests of whether a difference is real are in [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md).

## Center

| Situation | Use | Why |
|---|---|---|
| Symmetric, no outliers | mean | uses all the information |
| Skewed | median | not pulled by the tail |
| Categories or ranks | mode | the only option for non-numeric data |
| Skewed with outliers, such as revenue per user | median and mean together | the gap between them shows the skew |

For business metrics, report mean and median together by default. When they diverge, the mean alone misleads.

## Spread

- Standard deviation. Typical distance from the mean; use with roughly normal data.
- Interquartile range (p75 minus p25). Robust to outliers; use with skewed data.
- Coefficient of variation (standard deviation divided by mean). Compares variability across metrics on different scales.
- Range (max minus min). A quick sense of extent, very sensitive to outliers.

## Percentiles tell the story

| Percentile | Reads as |
|---|---|
| p1 | floor of typical values |
| p5 | low end of normal |
| p25 | first quartile |
| p50 | median, the typical case |
| p75 | third quartile |
| p90 | top 10 percent, power users |
| p95 | high end of normal |
| p99 | extreme users |

Example sentence. "The median session lasts 4.2 minutes, but the top 10 percent of users stay over 22 minutes, which pulls the mean up to 7.8 minutes."

## Describe every distribution you analyze

- Shape. Normal, right-skewed, left-skewed, bimodal, uniform, heavy-tailed.
- Center. Mean and median, and the gap.
- Spread. Standard deviation or interquartile range.
- Outliers. How many, how extreme.
- Bounds. A natural floor (zero) or ceiling (100 percent).

A histogram with mean and median lines is the fastest way to see all of this; see [charts-and-visualization.md](charts-and-visualization.md).

## Trends

Smooth daily noise with moving averages (run with pandas 3.1 in a lab).

```python
df["ma_7d"]  = df["metric"].rolling(window=7, min_periods=1).mean()    # daily data with a weekly cycle
df["ma_28d"] = df["metric"].rolling(window=28, min_periods=1).mean()   # also smooths monthly patterns
```

`min_periods=1` fills the first days with averages of fewer points. Mark those or drop them in a chart. A rolling window over rows is a window over days only if no day is missing, so fill missing days first.

Period comparisons
- Week over week, the same weekday last week.
- Month over month, the same month length where possible.
- Year over year, the default for any seasonal business.
- Same day last year, for a specific calendar day (mind the weekday shift and moving holidays).

Growth formulas

```
simple growth  = (current - previous) / previous
CAGR           = (ending / beginning) ^ (1 / years) - 1      # 100 to 200 over 3 years is 26.0 percent a year
log growth     = ln(current / previous)                       # adds up over periods; steadier for volatile series
```

Percentage points and percent are different. A rate going from 10 percent to 12 percent rose 2 percentage points, which is a 20 percent relative increase. Say which one you mean every time.

## Seasonality

1. Plot the raw series first.
2. Average by day of week. A clear weekly pattern means compare like weekdays.
3. Average by month of year when you have two or more years.
4. Mark holidays and known events (launches, outages, campaigns).
5. Compare periods year over year or same period to same period so trend and season are not confused.

```python
by_weekday = df["metric"].groupby(df.index.day_name()).mean()
```

## Simple forecasts

For analysts who need a near-term number, not a model.

| Method | Rule | Use |
|---|---|---|
| Naive | next value equals the last value | the baseline every forecast must beat |
| Seasonal naive | next value equals the same day last week or last year | series with a strong cycle |
| Linear trend | fit a straight line | only a clearly linear trend |
| Moving average | trailing average | flat, noisy series |

Always give a range, never a single exact number. "We expect 10,000 to 12,000 signups next month based on the three-month trend", not "11,234 signups". Hand off to a proper forecasting approach when trends curve, several seasonal cycles overlap, outside drivers (spend, holidays, pricing) matter, or money and staffing depend on accuracy. Financial and driver-based forecasting is in [finance-forecasting.md](finance-forecasting.md).

## Anomalies in a time series

1. Compute an expected value for each point, such as a moving average or the same weekday last week.
2. Compute the residual, actual minus expected.
3. Flag residuals beyond about 2 to 3 standard deviations of recent residuals.
4. Separate a point anomaly (one odd day) from a change point (a lasting shift in level).

```python
expected = df["metric"].shift(7)                         # same weekday last week
resid = df["metric"] - expected
band = resid.rolling(28, min_periods=14).std()
anomalies = df.index[resid.abs() > 3 * band]
```

In a lab run with one injected spike, this flagged the spike and also the same weekday one week later, because the spike became the next week's expected value. Exclude flagged points from the baseline, or use the median of several past same weekdays as the expected value, to avoid that echo.

Before calling an anomaly real, rule out a partial load, a tracking change, a definition change, a time zone shift and a holiday.

## Explaining a rise or a drop

1. Confirm the change is real. Same definition, closed period, data fully loaded, no tracking change.
2. Size it in absolute and relative terms.
3. Decompose. Split the total by its main dimensions (channel, region, device, plan, new versus returning) and see which pieces moved. For a rate, separate a change in each segment's rate from a change in the mix of segments.
4. Walk the funnel. Find the step where the drop starts.
5. Line it up with events. Releases, campaigns, prices, outages, competitor moves, seasonality.
6. State the finding with what it explains, how much is left unexplained, and how sure you are.

Mix versus rate, worked. If two channels convert at 10 percent and 2 percent, and traffic shifts toward the 2 percent channel, the total rate falls even though neither channel changed. That is Simpson's paradox in its everyday form.

## Statistical claims to be careful with

- Correlation is not cause. Consider reverse cause (B drives A), a confounder (C drives both) and coincidence (test enough pairs and some line up). You can say "users of feature X retain 30 percent better". You cannot say "feature X raises retention 30 percent" without an experiment or a causal design ([modeling-and-causal-inference.md](modeling-and-causal-inference.md)).
- Simpson's paradox. Always check the conclusion holds within the key segments.
- Survivorship. Active users today exclude everyone who left. Ask who is missing and whether they would change the answer.
- Ecological fallacy. A pattern across countries or teams need not hold for individuals in them.
- False precision. "Churn will be 4.73 percent" claims more certainty than exists. Prefer "between 4 and 6 percent" and round sensibly.
- Regression to the mean. The worst-performing group this month will usually look better next month with no intervention at all.

## Related

- [hypothesis-tests-and-power.md](hypothesis-tests-and-power.md) shares statistical significance. Deciding whether a difference is real.
- [data-quality-audit-and-cleaning.md](data-quality-audit-and-cleaning.md) shares outliers. Detecting and treating extreme values.
- [charts-and-visualization.md](charts-and-visualization.md) shares trend chart and histogram. Showing distributions and trends.
- [finance-forecasting.md](finance-forecasting.md) shares forecast and seasonality. Driver-based and rolling financial forecasts.
- [finance-variance-analysis.md](finance-variance-analysis.md) shares explaining a change. Splitting a budget gap into price, volume and mix.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md) shares noise and baseline. Separating a real change from run-to-run noise.
- [metrics-review.md](metrics-review.md) shares spike, drop and anomaly. Explaining what moved in a recurring metrics review.
