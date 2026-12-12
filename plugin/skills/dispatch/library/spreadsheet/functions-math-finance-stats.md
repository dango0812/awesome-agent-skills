# Math, financial, statistical and information functions

Rounding that matches what people expect, loan and return formulas with the right signs and timing, the statistics choices that change answers, and functions that test what a cell holds.

Keywords: round, roundup, mround, floating point, banker's rounding, pmt, npv, xnpv, irr, xirr, loan payment, average, median, stdev.s, stdev.p, percentile, rank, forecast, isnumber, isblank, 반올림, 올림, 내림, 대출 상환, 순현재가치, 내부수익률, 평균, 중앙값, 표준편차, 백분위수

## Rounding

| Function | Behavior | Checked on build 20625 |
| --- | --- | --- |
| `ROUND(x, n)` | half away from zero | `ROUND(2.5,0)`=3, `ROUND(-2.5,0)`=-3, `ROUND(0.125,2)`=0.13, `ROUND(1.005,2)`=1.01 |
| `ROUNDUP`, `ROUNDDOWN` | away from zero, toward zero | |
| `MROUND(x, multiple)` | nearest multiple | `MROUND(7,5)`=5, `MROUND(-7,5)`=#NUM!, signs must match |
| `CEILING.MATH`, `FLOOR.MATH` | up or down to a multiple, negatives toward or away from zero by mode | `CEILING.MATH(-4.2)`=-4, `FLOOR.MATH(-4.2)`=-5 |
| INT | down toward minus infinity | INT(-4.2)=-5 |
| `TRUNC` | drops decimals, toward zero | `TRUNC(-4.2)`=-4 |

- Excel's `ROUND` is not banker's rounding. That myth comes from other tools that do use round half to even. VBA's Round function, Python's round and Power Query's Number.Round by default all send 2.5 to 2. A total built in Power Query or Python can differ by a cent from the same total in Excel. Name the rule when the numbers must match.
- Negative n rounds to tens, hundreds, thousands. `ROUND(1234,-2)`=1200.
- Round at the point the business rounds. Invoices round each line, then sum. Reports usually sum, then round. Rounded lines rarely add to the rounded total. Either show the unrounded total or add a visible rounding line.
- Format does not round the stored value. A cell showing 0.33 still holds 0.3333 and three of them sum to 1.00, not 0.99. The option "Set precision as displayed" rounds stored values for good. Never turn it on.
- MOD(-1,3) is 2. The sign follows the divisor.

## Floating point

- Excel stores binary doubles and shows up to 15 significant digits. Some decimals cannot be stored exactly.
- Checked. =0.1+0.2=0.3 returned TRUE, and =0.1+0.2-0.3 showed 0, because Excel cleans tiny results of a final add or subtract. But =(0.1+0.2)-0.3=0 returned `FALSE`. Comparisons can fail where display looks right.
- Compare with a tolerance or round first: ABS(a-b)<1E-9, or `ROUND(a,2)``=ROUND(b,2)`. Do the same before lookups on calculated keys.
- Money totals over many rows. Round each line to cents if the source does, so the sum matches the ledger.

## Financial functions and their sign convention

Cash you pay out is negative, cash you receive is positive. Give the loan amount as a negative pv to get a positive payment.

- PMT(rate, nper, pv, [fv], [type]). Monthly payment of a 300,000 loan at 5 percent for 30 years is PMT(5%/12, 30*12, -300000), about 1,610.46. Divide the annual rate by 12 and multiply years by 12 together, never one without the other. Type 1 means payments at the start of each period.
- IPMT and PPMT split one period's payment into interest and principal. `CUMIPMT` and `CUMPRINC` sum them over a range of periods and require the type argument.
- FV, PV, NPER, RATE solve for the missing piece. RATE iterates and may need a guess.
- NPV(rate, values) treats the first value as one period from now. Put the time zero cash flow outside. Checked. -100+NPV(10%,60,60) gave 4.13, while NPV(10%,-100,60,60) gave 3.76, the same number discounted one period too many.
- IRR(values, [guess]) needs at least one negative and one positive flow, evenly spaced. Cash flows that change sign more than once can have several IRRs, Excel returns one. Use NPV at the hurdle rate to decide in that case. Checked. IRR(-100,30,40,50) is about 8.9 percent.
- XNPV(rate, values, dates) and XIRR(values, dates) use real dates and a 365 day year, discounting to the first date. Use them whenever flows are not evenly spaced. Checked. XIRR of -100 on 2025-01-01 and 110 on 2026-01-01 gave 10 percent.
- MIRR adds a finance rate and a reinvestment rate, a more conservative return.
- `EFFECT` and `NOMINAL` convert between nominal and effective annual rates.
- SLN, DB, DDB, SYD for depreciation.
- Percentages are stored as fractions. Type 5% or 0.05. A cell holding 5 formatted as percent shows 500%.
- Excel 365 may apply a currency format to a PMT or NPV result by itself, using the machine's currency. Checked. A Korean machine showed the won sign. Set the number format yourself.

## Statistics choices that change the answer

- `AVERAGE` versus `MEDIAN`. One outlier moves the mean. Checked. `AVERAGE(1,2,3,100)`=26.5, `MEDIAN`=2.5. For pay, prices, deal sizes and durations, report the median or both.
- `AVERAGE` ignores blank and text cells but counts zeros. A zero that means missing data drags it down. Use `AVERAGEIF(range,"<>0")` only when zero truly means missing, and say so.
- Average of averages and average of percentages are wrong when groups differ in size. Recompute from totals: SUM(profit)/SUM(revenue), or a weighted average `SUMPRODUCT(values, weights)`/SUM(weights).
- `STDEV.S` is the sample version (divides by n-1), `STDEV.P` the whole population (divides by n). Use .S for a sample of a larger process, which is the usual case. Checked. On 2,4,4,4,5,5,7,9, `STDEV.S`=2.138 and `STDEV.P`=2. pandas .std() matches `STDEV.S`, numpy std matches `STDEV.P`. Same for VAR.S and VAR.P. `STDEV` without a suffix is the old name for `STDEV.S`.
- `PERCENTILE.INC` includes the ends and matches `PERCENTILE`, `QUARTILE.INC` and numpy's default. `PERCENTILE.EXC` excludes them and gives different values on small sets. Checked. On 1,2,3,4 at 0.25, INC gave 1.75 and EXC gave 1.25. Pick INC unless a method says otherwise, and do not mix them in one report.
- RANK.EQ gives ties the same rank and skips the next. RANK.AVG averages ties. Default order is descending.
- `LARGE(range, k)` and `SMALL(range, k)` for top and bottom values. With 365, TAKE(SORT(...)) returns the rows too.
- `CORREL` and RSQ for relationship strength, `SLOPE` and `INTERCEPT` for a line, `LINEST` for full regression output as an array.
- `FORECAST.LINEAR` (same as the older `FORECAST`) fits a straight line. `TREND` returns a fitted series. `GROWTH` fits exponential growth.
- `FORECAST.ETS` (2016 and later) fits seasonality. Its timeline must be evenly spaced and its seasonality is detected unless given. It is not in Excel 2013 and LibreOffice uses different names for its version. The Forecast Sheet command on the Data tab builds it with a chart.
- NORM.DIST, NORM.INV, T.TEST, `CONFIDENCE.T` cover basic inference. Use a statistics tool when results go into a decision.

## Information functions

- `ISNUMBER`, `ISTEXT`, `ISLOGICAL`, `ISBLANK`, `ISFORMULA`, `ISREF`, `ISEVEN`, `ISODD` test a cell. Checked. `ISNUMBER("1")` is `FALSE`, numbers stored as text are not numbers.
- `ISBLANK` is TRUE only for a truly empty cell. Checked. `ISBLANK("")` is `FALSE`. A formula returning "" is not blank. Test LEN(A2)=0 to treat both as empty.
- N converts to a number (text becomes 0). TYPE returns 1 number, 2 text, 4 logical, 16 error, 64 array.
- CELL("filename", A1) returns the path and sheet name, and "" until the file is saved. Always pass a reference, without one it reports the last changed cell of any sheet.
- `SHEET` and `SHEETS` return sheet numbers and counts. INFO returns environment facts. Both CELL and INFO are volatile.
- NA() returns #N/A on purpose. Charts skip #N/A points, so it is the right value for a gap in a line chart.
- `ERROR.TYPE` returns 1 to 8 (and more for newer errors) for branching on the kind of error.

## Related

- [functions.md](functions.md): version compatibility, error values. Where each function exists.
- [functions-aggregation-logic.md](functions-aggregation-logic.md): weighted average, `SUMPRODUCT`. Totals behind averages and ratios.
- [charts.md](charts.md): trendline, histogram, #N/A gaps. Showing spread and fits in a chart.
- [data-tools.md](data-tools.md): goal seek, data table, Solver. Solving for an input instead of a formula.
- [power-query-and-macros.md](power-query-and-macros.md): Number.Round, VBA Round. Rounding rules that differ from Excel.
- [../data-analysis/finance-forecasting.md](../data-analysis/finance-forecasting.md): forecast, `FORECAST.ETS`. Choosing a forecast method.
- [../data-analysis/saas-metrics.md](../data-analysis/saas-metrics.md): average, median. Metric definitions that depend on these choices.
