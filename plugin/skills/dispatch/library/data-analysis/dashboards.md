# Dashboards in one HTML file

How to plan a dashboard around the decisions it serves, lay it out, and build it as a single self-contained HTML file with KPI cards, charts, filters and a sortable table that opens in any browser.

Keywords: dashboard, kpi dashboard, executive dashboard, html dashboard, interactive dashboard, kpi card, scorecard, chart.js, filters, date range filter, sortable table, drill down, monitoring dashboard, bi tool, self-contained report, 대시보드, 대시보드 만들기, KPI 카드, 경영 대시보드, 모니터링 대시보드, 필터, 정렬 표, 인터랙티브 차트

## When to open this

Open it when someone asks for a dashboard, an executive overview with KPI cards, a monitoring snapshot, or several charts with filters in one shareable file. A single chart is in [charts-and-visualization.md](charts-and-visualization.md). A dashboard inside a workbook is `spreadsheet`. Choosing which metrics belong on it is in [metric-frameworks.md](metric-frameworks.md).

## Plan before building

Answer these first, in writing.

- Purpose. Executive overview, operational monitoring, deep-dive exploration or team reporting. Each wants a different density.
- Audience. Who opens it, how often, on what screen, and what they do after looking.
- Key metrics. Two to four headline numbers, each with a written definition (see `data-analysis` and [data-context-and-dictionaries.md](data-context-and-dictionaries.md)).
- Comparison for each metric. Prior period, same period last year, target or plan. A number with no comparison cannot be judged.
- Dimensions to filter or slice by. Region, product, channel, date range.
- Data source and refresh. A live query, a pasted table, a file. A static HTML file is a point-in-time snapshot; say so and show the as-of date. For live, shared, always-current dashboards, recommend the team's BI tool instead.

With no data, build from a realistic sample that matches the described schema only when a template was asked for. Label the sample in the title and the footer, and explain how to swap in real data.

## Layout

```
+------------------------------------------------------+
|  Title                                     Filters   |
+-------------+-------------+-------------+------------+
|  KPI card   |  KPI card   |  KPI card   |  KPI card  |
+-------------+-------------+-------------+------------+
|  Primary chart (largest)  |  Secondary chart         |
+---------------------------+--------------------------+
|  Detail table, sortable and scrollable               |
+------------------------------------------------------+
|  As-of date, source, definitions                     |
+------------------------------------------------------+
```

- Two to four KPI cards on top, each with the value, the change against the comparison, and the comparison named ("vs prior 3 months").
- One to three charts in the middle. The most important one is the largest and sits top left.
- An optional detail table at the bottom for drill-down.
- Filters in the header, or a sidebar when there are many.
- A footer with the as-of date, the source and short metric definitions.

Rules
- Every filter updates every KPI, chart and table at once. A chart that ignores a filter is a lie.
- KPIs are ratios of sums (total revenue divided by total orders), never averages of per-row ratios.
- The comparison window has the same length as the selected window.
- Color for change follows meaning, but never alone. Add a plus or minus sign and the word "vs".
- Bars start at zero; time on the horizontal axis; categories sorted by value.

## Data size

| Rows | Approach |
|---|---|
| under 1,000 | embed raw rows; full interactivity |
| 1,000 to 10,000 | embed rows, pre-aggregate what the charts need |
| 10,000 to 100,000 | pre-aggregate before embedding; embed only aggregates |
| over 100,000 | not suitable for a browser file; use a BI tool or paginate from a server |

Pre-aggregate in SQL or pandas to the grain the dashboard needs (for example one row per month and region), and embed that. Twelve rows per region load instantly where fifty thousand raw orders would not.

Chart limits that keep a page fast: under about 500 points per line series (downsample beyond that), under about 50 bars, under about 1,000 scatter points (sample beyond that), animations off when there are many charts, and `chart.update("none")` on filter changes. Tables show at most 100 to 200 rows with a "showing x of y" line or paging.

## The template

Tested in a lab with Chart.js 4.6.3 loaded into jsdom with a canvas backend. Filters, KPI changes against the prior period, both charts and table sorting all behaved as expected; Mar to Apr revenue of 435.0K showed plus 6.4 percent against Jan to Feb, which matches the data by hand.

The integrity hash below is the SHA-384 of `dist/chart.umd.min.js` from the chart.js 4.6.3 npm package, computed in the lab. If you change the version, recompute the hash or remove the `integrity` attribute. The page needs internet once to load the library from the CDN. For a file that must work fully offline, paste the contents of `chart.umd.min.js` into a `<script>` tag in place of the CDN tag (about 220 KB).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sales overview</title>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.3/dist/chart.umd.min.js"
        integrity="sha384-15+MaZPOQzB6LgzespevqKOM2SRE6r5627BhWsFOtm0OQQS0adbw35Gsmt3mxPVE"
        crossorigin="anonymous"></script>
<style>
  :root {
    --bg: #f8f9fa; --card: #ffffff; --header: #1a1a2e;
    --text: #212529; --muted: #6c757d; --on-dark: #ffffff;
    --c1: #0173b2; --c2: #de8f05; --c3: #029e73; --c4: #d55e00; --c5: #cc78bc; --c6: #ca9161;
    --up: #1a7f37; --down: #c62828; --gap: 16px; --radius: 8px;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
         background: var(--bg); color: var(--text); line-height: 1.5; }
  .wrap { max-width: 1400px; margin: 0 auto; padding: var(--gap); }
  header { background: var(--header); color: var(--on-dark); padding: 20px 24px; border-radius: var(--radius);
           margin-bottom: var(--gap); display: flex; justify-content: space-between; align-items: center;
           flex-wrap: wrap; gap: 12px; }
  header h1 { font-size: 20px; font-weight: 600; }
  .filters { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
  .filters label { font-size: 12px; color: rgba(255,255,255,.8); margin-right: 4px; }
  .filters select, .filters input { padding: 6px 10px; border-radius: 4px; border: 1px solid rgba(255,255,255,.3);
           background: rgba(255,255,255,.1); color: var(--on-dark); font-size: 13px; }
  .filters option { background: var(--header); }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--gap); margin-bottom: var(--gap); }
  .card { background: var(--card); border-radius: var(--radius); padding: 20px 24px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  .kpi-label { font-size: 13px; color: var(--muted); }
  .kpi-value { font-size: 28px; font-weight: 700; }
  .kpi-change { font-size: 13px; font-weight: 500; }
  .kpi-change.up { color: var(--up); } .kpi-change.down { color: var(--down); }
  .charts { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: var(--gap); margin-bottom: var(--gap); }
  .chart-box { position: relative; height: 300px; }
  .card h2 { font-size: 14px; font-weight: 600; margin-bottom: 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { text-align: left; padding: 10px 12px; border-bottom: 2px solid #dee2e6; color: var(--muted);
       font-size: 12px; cursor: pointer; white-space: nowrap; user-select: none; }
  td { padding: 10px 12px; border-bottom: 1px solid #f0f0f0; }
  td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
  .table-wrap { overflow-x: auto; }
  footer { color: var(--muted); font-size: 12px; margin-top: var(--gap); }
  @media (max-width: 768px) { .kpis { grid-template-columns: repeat(2, 1fr); } .charts { grid-template-columns: 1fr; } }
  @media print { body { background: #fff; } .filters { display: none; } .card { box-shadow: none; border: 1px solid #dee2e6; break-inside: avoid; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <h1>Sales overview</h1>
    <div class="filters">
      <span><label for="f-region">Region</label><select id="f-region"><option value="all">All regions</option></select></span>
      <span><label for="f-start">From</label><input type="month" id="f-start"></span>
      <span><label for="f-end">To</label><input type="month" id="f-end"></span>
    </div>
  </header>

  <section class="kpis">
    <div class="card"><div class="kpi-label">Revenue</div><div class="kpi-value" id="kpi-revenue"></div><div class="kpi-change" id="kpi-revenue-change"></div></div>
    <div class="card"><div class="kpi-label">Orders</div><div class="kpi-value" id="kpi-orders"></div><div class="kpi-change" id="kpi-orders-change"></div></div>
    <div class="card"><div class="kpi-label">Average order value</div><div class="kpi-value" id="kpi-aov"></div><div class="kpi-change" id="kpi-aov-change"></div></div>
  </section>

  <section class="charts">
    <div class="card"><h2 id="trend-title">Monthly revenue</h2><div class="chart-box"><canvas id="trend-chart" role="img" aria-label="Monthly revenue line chart"></canvas></div></div>
    <div class="card"><h2>Revenue by region</h2><div class="chart-box"><canvas id="region-chart" role="img" aria-label="Revenue by region bar chart"></canvas></div></div>
  </section>

  <section class="card">
    <h2>Detail</h2>
    <div class="table-wrap" id="detail"></div>
  </section>

  <footer>Data as of <span id="as-of"></span>. Source: <span id="source"></span>. Comparison is against the same number of months just before the selected range.</footer>
</div>

<script>
// Pre-aggregated rows: one per month and region. Replace with real data.
const META = { asOf: "2025-06-30", source: "orders table, paid orders only, UTC" };
const DATA = [
  { month: "2025-01", region: "North", revenue: 120000, orders: 950 },
  { month: "2025-01", region: "South", revenue: 80000,  orders: 700 },
  { month: "2025-02", region: "North", revenue: 126000, orders: 990 },
  { month: "2025-02", region: "South", revenue: 83000,  orders: 720 },
  { month: "2025-03", region: "North", revenue: 131000, orders: 1010 },
  { month: "2025-03", region: "South", revenue: 79000,  orders: 690 },
  { month: "2025-04", region: "North", revenue: 140000, orders: 1080 },
  { month: "2025-04", region: "South", revenue: 85000,  orders: 735 }
];
const COLORS = ["#0173b2", "#de8f05", "#029e73", "#d55e00", "#cc78bc", "#ca9161"];

function fmt(value, kind) {
  if (value === null || value === undefined || Number.isNaN(value)) return "n/a";
  const abs = Math.abs(value), sign = value < 0 ? "-" : "";
  const pre = kind === "currency" ? "$" : "";
  if (kind === "percent") return value.toFixed(1) + "%";
  if (abs >= 1e6) return sign + pre + (abs / 1e6).toFixed(1) + "M";
  if (abs >= 1e3) return sign + pre + (abs / 1e3).toFixed(1) + "K";
  return sign + pre + abs.toLocaleString(undefined, { maximumFractionDigits: kind === "currency" ? 2 : 0 });
}

function sum(rows, field) { return rows.reduce((t, r) => t + r[field], 0); }

function shiftMonth(ym, delta) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return d.toISOString().slice(0, 7);
}

function monthsBetween(start, end) {
  const [ys, ms] = start.split("-").map(Number), [ye, me] = end.split("-").map(Number);
  return (ye - ys) * 12 + (me - ms) + 1;
}

class Dashboard {
  constructor(data, meta) {
    this.raw = data;
    this.months = [...new Set(data.map(r => r.month))].sort();
    this.regions = [...new Set(data.map(r => r.region))].sort();
    this.sort = { field: "month", dir: "asc" };
    this.charts = {};
    document.getElementById("as-of").textContent = meta.asOf;
    document.getElementById("source").textContent = meta.source;
    const sel = document.getElementById("f-region");
    for (const r of this.regions) sel.add(new Option(r, r));
    document.getElementById("f-start").value = this.months[0];
    document.getElementById("f-end").value = this.months[this.months.length - 1];
    for (const id of ["f-region", "f-start", "f-end"]) {
      document.getElementById(id).addEventListener("change", () => this.update());
    }
    this.update();
  }

  filters() {
    const region = document.getElementById("f-region").value;
    return {
      region: region === "all" ? null : region,
      start: document.getElementById("f-start").value || this.months[0],
      end: document.getElementById("f-end").value || this.months[this.months.length - 1]
    };
  }

  select(f, start, end) {
    // Months are "YYYY-MM" strings, so string comparison orders them correctly.
    return this.raw.filter(r => (!f.region || r.region === f.region) && r.month >= start && r.month <= end);
  }

  update() {
    const f = this.filters();
    const rows = this.select(f, f.start, f.end);
    const n = monthsBetween(f.start, f.end);
    const prior = this.select(f, shiftMonth(f.start, -n), shiftMonth(f.start, -1));
    this.renderKpis(rows, prior);
    this.renderTable(rows);                              // numbers first, so a chart error cannot hide them
    this.renderTrend(rows);
    this.renderRegions(rows);
  }

  renderKpis(rows, prior) {
    const cur = { revenue: sum(rows, "revenue"), orders: sum(rows, "orders") };
    const old = { revenue: sum(prior, "revenue"), orders: sum(prior, "orders") };
    cur.aov = cur.orders ? cur.revenue / cur.orders : null;    // ratio of sums, never an average of ratios
    old.aov = old.orders ? old.revenue / old.orders : null;
    const set = (id, value, before, kind) => {
      document.getElementById(id).textContent = fmt(value, kind);
      const el = document.getElementById(id + "-change");
      if (!before || value === null) { el.textContent = "no prior period"; el.className = "kpi-change"; return; }
      const pct = (value - before) / before * 100;
      el.textContent = (pct >= 0 ? "+" : "") + pct.toFixed(1) + "% vs prior period";
      el.className = "kpi-change " + (pct >= 0 ? "up" : "down");
    };
    set("kpi-revenue", cur.revenue, old.revenue, "currency");
    set("kpi-orders", cur.orders, old.orders, "number");
    set("kpi-aov", cur.aov, old.aov, "currency");
  }

  chart(id, config) {
    if (typeof Chart === "undefined") return;            // library failed to load; KPIs and table still work
    try {
      if (this.charts[id]) {
        this.charts[id].data = config.data;
        this.charts[id].update("none");                  // no animation on filter changes
      } else {
        this.charts[id] = new Chart(document.getElementById(id), config);
      }
    } catch (err) {
      console.error("Chart " + id + " failed", err);
    }
  }

  renderTrend(rows) {
    const byMonth = new Map();
    for (const r of rows) byMonth.set(r.month, (byMonth.get(r.month) || 0) + r.revenue);
    const labels = [...byMonth.keys()].sort();
    this.chart("trend-chart", {
      type: "line",
      data: { labels, datasets: [{ label: "Revenue", data: labels.map(m => byMonth.get(m)),
              borderColor: COLORS[0], backgroundColor: COLORS[0] + "33", borderWidth: 2, tension: 0.2, pointRadius: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
                 plugins: { legend: { display: false },
                            tooltip: { callbacks: { label: c => "Revenue " + fmt(c.parsed.y, "currency") } } },
                 scales: { x: { grid: { display: false } },
                           y: { beginAtZero: true, ticks: { callback: v => fmt(v, "currency") } } } }
    });
  }

  renderRegions(rows) {
    const byRegion = new Map();
    for (const r of rows) byRegion.set(r.region, (byRegion.get(r.region) || 0) + r.revenue);
    const pairs = [...byRegion.entries()].sort((a, b) => b[1] - a[1]);     // sorted by value
    this.chart("region-chart", {
      type: "bar",
      data: { labels: pairs.map(p => p[0]), datasets: [{ label: "Revenue", data: pairs.map(p => p[1]), backgroundColor: COLORS[0] }] },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: "y",
                 plugins: { legend: { display: false },
                            tooltip: { callbacks: { label: c => fmt(c.parsed.x, "currency") } } },
                 scales: { x: { beginAtZero: true, ticks: { callback: v => fmt(v, "currency") } }, y: { grid: { display: false } } } }
    });
  }

  renderTable(rows) {
    const cols = [
      { field: "month", label: "Month" }, { field: "region", label: "Region" },
      { field: "revenue", label: "Revenue", kind: "currency" }, { field: "orders", label: "Orders", kind: "number" }
    ];
    const { field, dir } = this.sort;
    const sorted = [...rows].sort((a, b) => (a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0) * (dir === "asc" ? 1 : -1));
    const shown = sorted.slice(0, 200);                                  // cap visible rows
    const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
    let html = "<table><thead><tr>";
    for (const c of cols) {
      const mark = c.field === field ? (dir === "asc" ? " (asc)" : " (desc)") : "";
      html += `<th data-field="${c.field}" class="${c.kind ? "num" : ""}" aria-sort="${c.field === field ? (dir === "asc" ? "ascending" : "descending") : "none"}">${c.label}${mark}</th>`;
    }
    html += "</tr></thead><tbody>";
    for (const r of shown) {
      html += "<tr>" + cols.map(c => `<td class="${c.kind ? "num" : ""}">${c.kind ? fmt(r[c.field], c.kind) : esc(r[c.field])}</td>`).join("") + "</tr>";
    }
    html += "</tbody></table>";
    if (sorted.length > shown.length) html += `<p>Showing ${shown.length} of ${sorted.length} rows.</p>`;
    const box = document.getElementById("detail");
    box.innerHTML = html;
    box.querySelectorAll("th").forEach(th => th.addEventListener("click", () => {
      const fld = th.dataset.field;
      this.sort = { field: fld, dir: this.sort.field === fld && this.sort.dir === "asc" ? "desc" : "asc" };
      this.renderTable(rows);
    }));
  }
}

window.dashboard = new Dashboard(DATA, META);
</script>
</body>
</html>
```

How to adapt it
- Replace `DATA` with pre-aggregated rows and `META` with the real as-of date and source. Keep field names consistent with the render functions.
- Add a filter by adding a control in the header, reading it in `filters()` and testing it in `select()`.
- Add a KPI by adding a card and one `set(...)` line, computing it from sums.
- Add a chart by adding a canvas and a render method that calls `this.chart(id, config)`.
- Doughnut charts only for under six parts. A bar and line mix (volume as bars, a rate as a line on a second axis) only when both axes are clearly labeled.
- Dark mode or brand colors through the CSS variables at the top.
- Text from the data goes through `esc()` before it enters HTML, so names with `<` or `&` cannot break the page.

## Before handing it over

1. Open it in a browser and check the console for errors.
2. Change each filter and confirm every KPI, chart and the table update.
3. Recompute one KPI by hand from the embedded data.
4. Check the as-of date, source and definitions in the footer.
5. Print preview once; filters hide and cards do not split.
6. Name the file for what it shows, such as `sales_overview_2025-06.html`, and say how to refresh the data.

## Related

- [charts-and-visualization.md](charts-and-visualization.md) shares chart and colors. Chart choice and design rules.
- [metric-frameworks.md](metric-frameworks.md) shares kpi and dashboard metrics. Which metrics belong on a dashboard.
- [answering-data-questions.md](answering-data-questions.md) shares executive summary. When a written answer serves better than a dashboard.
- [../spreadsheet/charts.md](../spreadsheet/charts.md) shares dashboard charts. A dashboard built inside a workbook.
- [metrics-review.md](metrics-review.md) shares scorecard and dashboard layout. The review meeting a dashboard usually feeds.
- [../slides/content.md](../slides/content.md) shares native chart. When the numbers go into slides instead.
