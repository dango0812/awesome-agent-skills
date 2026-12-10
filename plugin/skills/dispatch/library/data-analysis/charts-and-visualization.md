# Charts and data visualization

How to pick the chart that fits the data and the point, build it in Python so it is accurate and readable, and make it work for color-blind readers, screen readers and print.

Keywords: chart, graph, plot, data visualization, dataviz, chart type, line chart, bar chart, histogram, box plot, scatter plot, heatmap, small multiples, matplotlib, seaborn, plotly, color blind palette, axis, chart title, annotation, 차트, 그래프, 시각화, 데이터 시각화, 막대 그래프, 꺾은선 그래프, 히스토그램, 산점도, 히트맵, 색각 이상

## When to open this

Open it before drawing any chart from data, when choosing between a chart and a table, or when reviewing someone else's chart. A chart inside a workbook is in [../spreadsheet/charts.md](../spreadsheet/charts.md); several charts on one page with filters is in [dashboards.md](dashboards.md).

## Table or chart

Use a table when the reader needs exact values or will look up individual rows. Use a chart when the point is a shape, a comparison or a change. Often the best answer is one chart plus a small table of the key numbers.

## Choose by what you are showing

| Showing | Best | Alternatives |
|---|---|---|
| Trend over time | line | area for a cumulative total |
| Comparison across categories | vertical bar | horizontal bar for many or long labels, lollipop |
| Ranking | horizontal bar, sorted | dot plot; slope chart for two periods |
| Part of a whole | stacked bar | treemap for hierarchies, waffle chart |
| Composition over time | stacked area | 100 percent stacked bar when the shares matter more than the total |
| Distribution | histogram | box plot to compare groups, violin, strip plot |
| Two measures | scatter | bubble with a third measure as size |
| Many measures against each other | correlation heatmap | pair plot |
| Geography | choropleth map | bubble map, hex map |
| Flow or stages | funnel chart for sequential stages | Sankey for branching flow |
| Network | network graph | chord diagram |
| Against a target | bullet chart | a gauge only for a single KPI |
| Many series | small multiples | separate charts on one page |
| Two dimensions crossed | heatmap | |

Avoid
- Pie charts, except for under six parts where a rough share is enough. People compare angles badly. Donuts have the same problem.
- 3D charts, always. They distort the values.
- Dual axes, unless nothing else works. They suggest a link between series by where the axes happen to sit. If used, label both axes clearly and color each axis like its series.
- Stacked bars with many segments. The middle segments cannot be compared; use small multiples or grouped bars.

## Design rules

Title and text
- The title states the finding. "Revenue grew 23 percent year over year", not "Revenue by month".
- The subtitle gives the period, the filters and the source.
- Axis labels carry units. Avoid rotating labels 90 degrees; shorten, wrap or switch to horizontal bars.
- Data labels only on the points that matter, not on every bar.
- Annotate events (a launch, an outage) on time series.
- Numbers formatted for reading. 45.2 percent, not 0.452. $1.2M, not 1200000. Sensible precision.

Accuracy
- Bars start at zero, always. A bar from 95 to 100 makes a 5 percent difference look enormous.
- Line charts may start above zero when the variation is the point. Say so or make the axis obvious.
- Panels that are compared share the same scale.
- No axis breaks without a clear mark.
- Show uncertainty (error bars, intervals, a shaded band) when the data is uncertain.

Layout
- Remove what carries no information. Top and right spines, heavy gridlines, backgrounds, borders.
- Sort categories by value unless the order is natural (months, funnel stages, age bands).
- Time series wider than tall, about 2 to 1 or 3 to 1.
- Give each chart space; do not crowd.
- Put the legend where it covers no data, or label lines directly at their ends.

Color
- Color encodes data, not decoration.
- Highlight the one series that carries the point in a strong color and grey the rest.
- Sequential data (low to high), one hue from light to dark.
- Diverging data around a meaningful middle (zero, target), two hues with a neutral center.
- Categories, distinct hues, at most six to eight.
- Never red against green as the only distinction. About 8 percent of men have some red-green color blindness. Blue against orange is a safe main pair.

## Python setup

Run with matplotlib 3.11 and seaborn 0.13 in a lab.

```python
import matplotlib
matplotlib.use("Agg")                 # draw without a screen, for scripts and servers
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import seaborn as sns
import pandas as pd
import numpy as np

plt.style.use("seaborn-v0_8-whitegrid")
plt.rcParams.update({
    "figure.figsize": (10, 6), "figure.dpi": 150, "font.size": 11,
    "axes.titlesize": 14, "axes.titleweight": "bold",
    "axes.spines.top": False, "axes.spines.right": False,
})
PALETTE = sns.color_palette("colorblind").as_hex()   # starts '#0173b2', '#de8f05', '#029e73', '#d55e00'
GREY = "#B0B0B0"

def short_number(val, kind="number"):
    """1234567 -> '1.2M', currency -> '$1.2M', percent -> '45.2%'."""
    if kind == "percent":
        return f"{val:.1f}%"
    sign, v = ("-" if val < 0 else ""), abs(val)
    prefix = "$" if kind == "currency" else ""
    for limit, suffix in ((1e9, "B"), (1e6, "M"), (1e3, "K")):
        if v >= limit:
            return f"{sign}{prefix}{v / limit:.1f}{suffix}"
    return f"{sign}{prefix}{v:,.0f}"
```

Use the `colorblind` palette rather than the default or `husl`, which include pairs that are hard to tell apart. Change the `$` for the currency of the data.

### Line chart with one series highlighted

```python
fig, ax = plt.subplots()
for cat, g in df.groupby("category"):
    focus = cat == "A"
    ax.plot(g["date"], g["value"],
            color=PALETTE[0] if focus else GREY,
            linewidth=2.5 if focus else 1.2)
    ax.annotate(cat, (g["date"].iloc[-1], g["value"].iloc[-1]),
                xytext=(5, 0), textcoords="offset points", va="center")   # direct labels, no legend
ax.set_title("[Finding as a sentence]")
ax.set_ylabel("Orders per month")
ax.yaxis.set_major_formatter(mticker.FuncFormatter(lambda x, p: short_number(x)))
fig.autofmt_xdate()
fig.tight_layout()
fig.savefig("trend.png", dpi=150, bbox_inches="tight")
```

### Ranked horizontal bar with value labels

```python
tot = df.groupby("category", as_index=False)["value"].sum().sort_values("value")
fig, ax = plt.subplots()
bars = ax.barh(tot["category"], tot["value"], color=PALETTE[0])
ax.bar_label(bars, labels=[short_number(v) for v in tot["value"]], padding=3)
ax.set_xlim(0, tot["value"].max() * 1.1)     # room for labels, axis still starts at zero
```

### Histogram with mean and median

```python
fig, ax = plt.subplots()
ax.hist(values, bins=30, color=PALETTE[0], edgecolor="white")
ax.axvline(np.mean(values), color=PALETTE[3], linestyle="--", label=f"Mean {np.mean(values):,.1f}")
ax.axvline(np.median(values), color=PALETTE[2], linestyle=":", label=f"Median {np.median(values):,.1f}")
ax.legend()
```

Different line styles as well as colors keep the two lines apart without color.

### Heatmap from a pivot

```python
pv = df.pivot_table(index="row_dim", columns="col_dim", values="metric", aggfunc="sum")
fig, ax = plt.subplots(figsize=(12, 4))
sns.heatmap(pv, annot=True, fmt=",.0f", cmap="Blues", linewidths=0.5, ax=ax,
            cbar_kws={"label": "Orders"})
```

Use a sequential map such as `Blues` for counts and a diverging map such as `RdBu_r` centered on zero (`center=0`) for changes.

### Small multiples on a shared scale

```python
cats = df["category"].unique()
ncols = min(3, len(cats))
nrows = -(-len(cats) // ncols)                # ceiling division
fig, axes = plt.subplots(nrows, ncols, figsize=(5 * ncols, 4 * nrows),
                         sharex=True, sharey=True, squeeze=False)
flat = axes.ravel()
for ax, cat in zip(flat, cats):
    g = df[df["category"] == cat]
    ax.plot(g["date"], g["value"], color=PALETTE[0])
    ax.set_title(cat)
for ax in flat[len(cats):]:
    ax.set_visible(False)                     # hide unused panels
fig.suptitle("[Finding], same scale in every panel")
```

`squeeze=False` keeps `axes` two-dimensional even with one panel, which avoids a common crash.

### Showing uncertainty

```python
ax.bar(["Control", "Variant"], [5.0, 6.2],
       yerr=[[0.6, 0.65], [0.6, 0.65]], capsize=6, color=[GREY, PALETTE[0]])
ax.set_ylabel("Conversion rate (%)")
```

`yerr` takes the distances below and above each bar, not the interval ends.

### Interactive charts

```python
import plotly.express as px
fig = px.line(df, x="date", y="value", color="category",
              labels={"value": "Orders", "date": "Month"}, title="[Finding]")
fig.update_layout(hovermode="x unified")
fig.write_html("trend.html")                  # embeds the plotting library, works offline, about 4.8 MB
fig.write_html("trend_small.html", include_plotlyjs="cdn")   # small file, needs internet to view
```

Use interactive charts when readers need hover, zoom or filtering. Use static PNG for documents, slides and email. For a presentation, raise font sizes and contrast.

## Accessibility

- The chart works without color. Line styles, markers, patterns or direct labels separate the series.
- Check the image with a color-blindness simulator, or at least in greyscale.
- Text at least about 10 points for labels and 12 for titles at the size it will be shown.
- Enough contrast between marks and background.
- Alt text that states the finding, not "a chart". Provide the numbers as a table nearby.
- It still reads when printed in black and white.

Before sharing, confirm
- [ ] It works without color.
- [ ] Text is readable at normal zoom.
- [ ] The title states the insight.
- [ ] Axes are labeled with units.
- [ ] The legend covers no data, or lines are labeled directly.
- [ ] Source and date range are written on or under the chart.

## Hand-over

Save charts as PNG at about 150 dpi with descriptive file names, show or link them, give the code so the reader can change it, and suggest one or two variations (another grouping, a zoomed range, a different chart type) when they would answer a likely follow-up.

## Related

- [dashboards.md](dashboards.md) shares chart and kpi card. Several charts and filters in one page.
- [descriptive-stats-and-trends.md](descriptive-stats-and-trends.md) shares histogram and trend. What to show about a distribution or a trend.
- [validating-an-analysis.md](validating-an-analysis.md) shares chart review. Checking charts before sharing.
- [../spreadsheet/charts.md](../spreadsheet/charts.md) shares chart. Native charts inside a workbook.
- [../slides/content.md](../slides/content.md) shares native chart and action title. Putting a chart on a slide.
