# Excel charts

Which chart answers which question, how to build each common type including combo, secondary axis, waterfall, histogram, scatter and sparklines, and how to make it readable and keep it current.

Keywords: chart, graph, column chart, bar chart, line chart, pie chart, combo chart, secondary axis, waterfall chart, bridge chart, histogram, box and whisker, scatter plot, trendline, sparkline, dynamic chart range, data labels, 차트, 그래프, 막대 차트, 꺾은선 차트, 원형 차트, 콤보 차트, 보조 축, 폭포 차트, 히스토그램, 분산형 차트, 추세선, 스파크라인

## Which chart for which question

| Question | Chart | Notes |
| --- | --- | --- |
| How does it change over time | Line, or column for few periods | Time on the horizontal axis, left to right. Line for 12 or more points |
| Which category is biggest | Bar (horizontal), sorted by value | Long labels read better on bars. Start the axis at zero |
| Parts of a whole, one moment | Stacked bar 100%, or pie with at most five slices | Pies fail when slices are close in size. Never 3D pie |
| Parts of a whole over time | Stacked column or stacked area | Only the bottom series is easy to compare. Keep series few |
| Two measures with different units | Combo, column plus line on a secondary axis | Label both axes with units. Consider two charts instead |
| How a start value became an end value | Waterfall (bridge) | Mark start and end as totals |
| How values are distributed | Histogram, box and whisker | Choose bin width on purpose |
| Do two measures move together | Scatter, with a trendline | Both axes numeric. Not a line chart |
| Which few causes explain most | Pareto | Sorted bars plus a cumulative percent line |
| Plan versus actual | Clustered column, or bar with a target marker | Use the same color family, actual darker |
| Trend beside each row of a table | Sparklines | Tiny, no axes, one per row |
| Share of a hierarchy | Treemap or sunburst | Only when the hierarchy matters |
| Values by region | Map chart (Filled Map) | Needs an internet lookup of place names |

Defaults when nobody says. Time goes in a line or column chart. Categories go in a sorted bar chart. One chart answers one question.

## Readability rules

- Title states the finding, such as "Revenue grew 30% while margin held near 25%". Put the metric and unit in a subtitle or the axis title.
- Remove what carries no data. Gridlines light or gone, no 3D, no shadows, no gradient fills, no chart border inside a dashboard.
- Label axes with units. Format axis numbers the same way as the table (thousands, percent). Use display units (thousands, millions) on the axis and say so in the axis title.
- Value axes on bar and column charts start at zero. Line charts may zoom, but say so when a change looks bigger than it is.
- Data labels instead of a value axis when there are few bars. Not both.
- Legend only when there are two or more series. Put it top or right, or label the lines directly at their ends.
- One highlight color for the point of the story, grey for the rest. Color by meaning, not by default rotation.
- Sort bars by value unless the order has meaning (time, a scale, a process).
- Keep the category order the same across related charts. A bar chart lists the first category at the bottom. Tick Categories in reverse order on the vertical axis to read top down.
- Same scale for charts meant to be compared side by side.
- Do not chart more than about six series in one plot. Use small multiples instead.
- Long category labels wrap or get rotated. Use a bar chart or shorter labels instead of rotated text.

## Building common types

### Column, bar, line, pie

Select the data including headers, Insert, pick the type. Row and column orientation is decided by shape, use Switch Row/Column when series and categories come out swapped.

### Combo and secondary axis

- Insert, Combo, Clustered Column and Line on Secondary Axis, or change one series' chart type and tick Secondary Axis.
- Use a secondary axis only for a different unit (count versus percent). Two series in the same unit on two axes suggest a relation that the scales invent.
- Format the secondary axis in its own unit. Verified by COM. The second series set to line with markers on the secondary axis, and the secondary axis tick labels formatted as 0%.

### Waterfall

- Excel 2016 and later. Insert, Waterfall. One column of step labels, one column of signed values, start and end values included.
- Set the start and end points as totals: click the point, Format Data Point, Set as total. Otherwise they float like steps.
- Older Excel. A stacked column with an invisible base series. Build it only if the reader has Excel 2013 or older.
- Waterfall, histogram, Pareto, box and whisker, treemap, sunburst, funnel and map charts are a newer chart kind stored in a separate part of the file. File libraries cannot create them, and openpyxl deletes them when it saves a file. Verified, see [automation.md](automation.md).

### Histogram and box plot

- Insert, Statistic Chart, Histogram. Set bin width or number of bins in Format Axis. The automatic bins rarely match business bands.
- Overflow and underflow bins collect outliers so the middle stays readable.
- Before 2016, or when bins must be exact, count with `FREQUENCY` or `COUNTIFS` into a bin table and use a column chart with zero gap width.
- Box and whisker shows median, quartiles and outliers. Its quartile method can be inclusive or exclusive, see [functions-math-finance-stats.md](functions-math-finance-stats.md).

### Scatter and trendlines

- Scatter needs two numeric columns, X first. A line chart treats X as labels and spaces them evenly, which distorts uneven data.
- Add Trendline. Linear, exponential, logarithmic, polynomial, power, moving average. Display Equation and R squared on chart when the fit is the point. Verified by COM.
- A trendline is a fit, not a forecast. Extend it forward only with a stated reason.
- Label key points with data labels from a cell range (Value From Cells) instead of the legend.

### Sparklines

- Insert, Sparklines, Line, Column or Win/Loss. Data range across a row, location in one cell. Verified by COM with SparklineGroups.Add.
- Mark high and low points. Use the same axis minimum and maximum for all sparklines in a group when values are compared (Axis, Same for all sparklines).
- openpyxl deletes sparklines when it saves a file. Verified. A sheet with one sparkline group had none after an openpyxl load and save. Add sparklines last, in Excel or with xlsxwriter on a new file.

### Pivot charts

See [pivot.md](pivot.md). They follow the pivot's filters and slicers. Scatter, waterfall, histogram and the other newer types cannot be pivot charts.

## Data that changes

- Build the chart on an Excel table. New rows join the chart by themselves. Verified. After adding a table row the series formula grew from $B$2:$B$5 to $B$2:$B$6.
- Rows hidden by a filter or by hand drop out of the chart, because Show data in hidden rows and columns is off by default. Verified, PlotVisibleOnly was True. Turn it on when a filtered view must not change the chart.
- Empty cells show as gaps by default. Verified, DisplayBlanksAs was gaps. A formula returning "" is not empty and plots as zero. Return NA() for a gap in a line.
- A chart series cannot take a spill reference directly. Verified. Setting a series to =S!$D$1# failed. Define a name that refers to the spill (=S!$D$1#) and use the name as the series values. Verified. That series had all six points.
- Old style dynamic ranges with `OFFSET` in a defined name still work but are volatile. Prefer a table or a spill name.
- Charts linked to another workbook break when that file moves. Keep the data in the same workbook.

## Formatting a chart for print and slides

- Size the chart to the cell grid (hold Alt while dragging) so it prints cleanly.
- Use the workbook theme fonts. Title 14 point, labels 9 to 10 point readable when pasted in slides.
- For slides, paste as a picture or a linked chart on purpose. Linked charts update but break when the workbook moves.
- Export from code with Chart.Export to PNG. Verified, it wrote a correct image. Look at that image before claiming the chart is right.

## Build it from code

COM (verified on Excel 16, more in [automation-windows-com.md](automation-windows-com.md)):

```powershell
$ch = $ws.Shapes.AddChart2(201, 51, 250, 10, 420, 250).Chart   # style, type, left, top, width, height
$ch.SetSourceData($ws.Range('A1:C7'))
$s2 = $ch.SeriesCollection(2); $s2.ChartType = 65; $s2.AxisGroup = 2   # line with markers on secondary axis
$ch.HasTitle = $true; $ch.ChartTitle.Text = 'Revenue grew while margin held near 25%'
$ch.Axes(2, 2).TickLabels.NumberFormat = '0%'                          # value axis, secondary group
# Waterfall and histogram: select the data first, then add. SetSourceData on them fails with "not implemented"
$ws.Activate(); [void]$ws.Range('A1:B6').Select()
$wf = $ws.Shapes.AddChart2(395, 119, 200, 10, 400, 250).Chart          # 119 waterfall, 118 histogram
$wf.FullSeriesCollection(1).Points(5).IsTotal = $true                   # point index counts data rows, not the header
$tr = $sc.SeriesCollection(1).Trendlines().Add(-4132)                   # linear
$tr.DisplayEquation = $true; $tr.DisplayRSquared = $true
[void]$ws.Range('D2').SparklineGroups.Add(1, 'Charts!B2:B7')           # 1 line, 2 column, 3 win/loss
[void]$ch.Export('C:\path\chart.png')
```

Chart type numbers. 51 clustered column, 52 stacked column, 53 100% stacked column, 57 clustered bar, 4 line, 65 line with markers, 5 pie, -4120 doughnut, 1 area, -4169 scatter, 15 bubble, 119 waterfall, 118 histogram, 122 Pareto, 121 box and whisker, 117 treemap, 120 sunburst, 123 funnel.

What the runs showed.
- The waterfall's total point is set with IsTotal on the point. An index past the number of data points fails with an invalid parameter error, which first looked like IsTotal itself failing.
- AddChart2 with -1 as style picks the default style for the type.

openpyxl and xlsxwriter build column, bar, line, pie, area, scatter, bubble, radar, stock and combo charts with a secondary axis. xlsxwriter adds sparklines. Neither builds the newer types. See [automation.md](automation.md) for their other gotchas.

### openpyxl chart settings Excel needs (verified)

An openpyxl chart left on its defaults opens in Excel looking wrong, or does not open at all. Each line below was checked with openpyxl 3.1.5 by saving a chart, reading its XML, and opening the file in Excel 16 through COM.

- Axes vanish. A default bar chart opened with zero axes, because openpyxl writes no delete setting and Excel then hides both axes. Setting `chart.x_axis.delete = False` and `chart.y_axis.delete = False` gave two axes. Do this on every chart that has axes. Pie and doughnut charts have none.
- Rounded frame. The default chart had rounded corners in Excel. `chart.roundedCorners = False` gave square ones.
- Title or legend drawn over the plot. Set `overlay = False` on the legend and on every title you set (chart title and axis titles). With it set, the XML held an overlay of 0 for each one and the file opened.
- A date axis breaks the file. A line chart whose x axis was replaced by a `DateAxis` would not open at all. openpyxl gives a date axis the id 500, but the value axis still points at id 10 through its crossAx setting. Setting `chart.y_axis.crossAx = 500` fixed it.

```python
from openpyxl.chart import LineChart, Reference
from openpyxl.chart.axis import DateAxis

ch = LineChart()
ch.add_data(Reference(ws, min_col=2, min_row=1, max_row=7), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=1, min_row=2, max_row=7))
ch.x_axis = DateAxis(crossAx=100); ch.x_axis.number_format = 'yyyy-mm'; ch.x_axis.majorTimeUnit = 'months'
ch.y_axis.crossAx = 500                      # only with a DateAxis; it has id 500
ch.title = 'Sales held near plan'; ch.x_axis.title = 'Month'; ch.y_axis.title = 'Units'
ch.roundedCorners = False
ch.legend.overlay = False
for t in (ch.title, ch.x_axis.title, ch.y_axis.title):
    t.overlay = False
ch.x_axis.delete = False; ch.y_axis.delete = False   # skip for pie and doughnut
ws.add_chart(ch, 'E2')
```

After saving, open the file in Excel through COM as a gate and count the chart's axes (`Chart.Axes().Count`), or export the chart to PNG and look at it.

## Related

- [pivot.md](pivot.md): pivot chart, slicer. Charts that follow a pivot table.
- [formatting.md](formatting.md): number format, conditional formatting, data bars. In cell visuals that often replace a chart.
- [data-tools.md](data-tools.md): Excel table, defined name. Ranges that make charts grow by themselves.
- [functions-math-finance-stats.md](functions-math-finance-stats.md): quartile, trendline fit, NA. Statistics behind histograms, box plots and trendlines.
- [automation-windows-com.md](automation-windows-com.md): AddChart2, Chart.Export. Building and checking charts from code.
- [automation.md](automation.md): openpyxl charts, chartex. What each library can draw.
- [../data-analysis/finance-variance-analysis.md](../data-analysis/finance-variance-analysis.md): waterfall chart, bridge chart. When a bridge explains a variance.
- [../data-analysis/metric-frameworks.md](../data-analysis/metric-frameworks.md): dashboard, KPI. Which numbers deserve a chart.
