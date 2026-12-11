# Data display, tables and dashboards

How to show data in an interface so people can scan it, compare it and act on it: tables, lists, cards, stat tiles, filters, sorting, paging, numbers, dates and charts on a screen.

Keywords: data table, table design, sortable table, aria-sort, sticky header, list, card grid, dashboard layout, kpi tile, stat tile, filter, filter chips, sorting, pagination, infinite scroll, load more, number formatting, tabular-nums, information density, realtime, export csv, 테이블, 표 디자인, 정렬, 필터, 페이지네이션, 대시보드 레이아웃, 숫자 표기, 정보 밀도

## Start from the question

Data on a screen exists to answer a question or support a decision. Before choosing a table or a card grid, write the questions the screen must answer ("Which invoices are overdue and by how much?") and the actions that follow ("Send a reminder"). Then pick the form.

| Form | Best for | Avoid when |
|---|---|---|
| Table | Comparing many items across the same attributes, sorting, scanning numbers | Items have little in common, or the screen is mostly images |
| List | Scanning one main attribute per item (name, title, message), with a few details | People need to compare values across columns |
| Card grid | Browsing visual items (products, files with previews, people) | Text-only data, which a table or list scans faster |
| Stat tile | The one or few numbers that matter most | You have twenty numbers; that is a table |
| Chart | Shape over time, distribution, comparison of a few series | Exact values matter more than the shape; show a table too |

Dense is not bad. An operations tool used every day should show a lot at once. What hurts is density without hierarchy. Long, linear content loses the reader after a few screens; structure restores it through four channels.

1. Hierarchy made visible: type scale, weight, color, indentation and surfaces show what matters.
2. Lateral navigation: a table of contents, anchors and a "you are here" marker let people jump instead of scroll (see [navigation-and-information-architecture.md](navigation-and-information-architecture.md)).
3. Lateral structure: tables, grids and side by side comparisons show what linear text cannot.
4. Lateral interaction: collapsible sections, search and filter, copy buttons and hover detail let people reveal more without losing their place.

Every element must earn its place. Borders, shading and icons that carry no information are noise.

## Tables

### Markup

```html
<div class="table-scroll" role="region" aria-labelledby="overdue-caption" tabindex="0">
  <table>
    <caption id="overdue-caption">Overdue invoices</caption>
    <thead>
      <tr>
        <th scope="col">Customer</th>
        <th scope="col" class="num" aria-sort="descending">
          <button type="button">Amount <span aria-hidden="true">(sorted high to low)</span></button>
        </th>
        <th scope="col" class="num">Days overdue</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Corwin and Bay</td><td class="num">$1,240.00</td><td class="num">14</td></tr>
    </tbody>
  </table>
</div>
```

- Use a real `<table>` with `<caption>`, `<thead>`, `<th scope="col">` and, for row headers, `<th scope="row">`. Grids built from divs lose the row and column announcements screen reader users rely on.
- A wide table goes inside its own scroll container so the page never scrolls sideways. Give that container `tabindex="0"`, a role and a name, so keyboard users can scroll it.
- Sorting. The header holds a button. The currently sorted column alone carries `aria-sort="ascending"` or `"descending"`; other columns carry none. Show the direction visually too.

### Alignment and numbers

- Text left aligned, numbers right aligned, so digits line up by place value. Headers align with their column's content.
- Use `font-variant-numeric: tabular-nums` on numeric columns so every digit has the same width. Some teams also use a monospace face for number columns.
- Use the same precision down a column ("1.50", not "1.5" above "1.25").
- Put units in the header ("Amount (USD)", "Size (MB)") instead of repeating them in every cell, unless rows mix units or currencies.
- Show missing data on purpose. Zero, empty and unknown are different facts. Use "0" for zero and a muted "n/a" or "No data" for unknown, and say which in a legend if it is not obvious.
- Negative numbers keep their minus sign or use accounting brackets, plus color as a second signal, never color alone.

### Layout and density

- Hairline row dividers are usually enough. Heavy grid lines and full zebra striping add noise; light striping helps only on very wide tables.
- Row height tracks the task. Offer a compact density for power users when the product has them.
- Headers may wrap to two lines. Translations grow, and a clipped header is worse than a tall one.
- Make the header sticky on long tables (`position: sticky; top: 0` on `th`, with a background). Make the first column sticky on wide ones, using `inset-inline-start: 0` so it also works right to left.
- Truncate long cell text only with a way to read it all: a tooltip, a `title`, or an expanding row. A flex or grid child needs `min-width: 0` before it can truncate.
- Row actions sit at the end of the row or in a row menu. Keep destructive actions apart from frequent ones.
- Selection uses a checkbox column with a "select all" in the header. Bulk actions appear when something is selected. Details are in [components-and-states.md](components-and-states.md).

### Small screens

Pick one strategy per table, based on what people do with it on a phone.

| Strategy | When |
|---|---|
| Horizontal scroll with a sticky first column | Comparison matters and the columns are few enough to be worth scrolling |
| Hide low priority columns, with a way to show them | A few columns carry most of the value |
| Stack each row into a card with label and value pairs | People look at one item at a time |

Check the table at 320 pixels wide. Reflow to that width without two dimensional scrolling is WCAG 1.4.10, which allows an exception for data tables that need two dimensions, but the rest of the page must still reflow.

### Table states

A table has the same states as any data view: loading (skeleton rows of the right height), empty (with the reason and the next action), error (with retry), partial, and long content. A filter that matches nothing is its own empty state with a "Clear filters" action. The full list is in [components-and-states.md](components-and-states.md).

## Lists and cards

- A list item has one main line people scan, and secondary details in quieter text. Keep the same order of details in every item.
- Lists of links or items use `<ul>` or `<ol>`, so the count is announced.
- Cards suit visual browsing. Make the whole card clickable only when it has one destination, by stretching the main link over the card, and keep any secondary buttons above that layer. Nested interactive elements inside a single link are invalid and confusing.
- Identical cards with the same shadow repeated everywhere is a generic default, not a layout. Vary size by importance or use a list. See [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md).

## Stat tiles and the dashboard frame

The full method for building a dashboard, from decisions to charts, filters and a single file build, is in [../data-analysis/dashboards.md](../data-analysis/dashboards.md). On the interface side, these rules hold.

- Lead with the one or few numbers that matter, in large tabular figures, each with a plain line of context under it. "USD 18,240 cash on hand. About 11 weeks of runway at current spending." A number alone is not an answer.
- Show comparison next to the number: change versus the last period, with sign and direction in text, not only a green or red arrow.
- Group the rest by the question it answers, not by the data source.
- One time range control for the whole page, with presets (last 7 days, last 30 days, this quarter) and a custom range. The range lives in the `URL` so it survives reload and can be shared. An end date before the start date is caught before applying.
- Show when the data was last updated, and a refresh action.
- Back office tools are a ledger, not a landing page. No hero, no illustration, no marketing copy. Bordered panels on a quiet background, stacked with consistent gaps, and a content width that keeps lines readable (about 840 pixels works for a single column report).
- Status labels use semantic colors kept apart from the brand accent, with text that says the status ("Overdue"), so meaning never rides on color alone. Check the small text against its tinted background. In one house palette checked for this file, an amber label `#B9781F` on its soft tint `#F6EBDA` measured 3.09 to 1 and a green `#2E7D4F` on `#E4F0E8` measured 4.31 to 1, both failing 4.5 to 1 for small text; darker shades `#8A5A14` (5.01) and `#256B42` (5.50) pass. Computed with the WCAG formula in Node 24.

## Filters

- Show active filters as removable chips above the results, plus "Clear all".
- Show result counts, and say how many results the current filters give.
- Apply instantly when results come back fast. Use an explicit "Apply" button when each change is slow or on mobile, where a filter panel covers the results.
- Filters, sort, page and view options live in the `URL` query string, so back, reload and shared links restore the same view.
- Category filters are checkboxes that can combine. A numeric range filter (price, size) takes a minimum and a maximum, and a test checks that every result falls inside them.
- Combining filters that give no results ends in the filtered empty state, with a way to remove the last filter or clear all.
- On small screens, put filters in a panel or sheet with a visible count of active filters on its button.

## Sorting

- Pick a useful default and show it: relevance for search, newest first for activity, the most actionable order (most overdue first) for work queues.
- Sorting keeps the current filters, and filters keep the current sort.
- Sort text with the locale's rules and numbers inside text in natural order. `new Intl.Collator(locale, { numeric: true, sensitivity: 'base' })` sorts "Item 2" before "Item 10" and ignores case and accents for ordering. Checked in Node 24: `apple, éclair, Item 1, item 2, Item 10, Zebra`.
- Keep the sort stable, so equal items do not jump around between renders.

## Paging, infinite scroll and load more

| Pattern | Good for | Watch for |
|---|---|---|
| Pagination | Work lists, search results people return to, anything where position matters | Page in the `URL`; "Showing 21 to 40 of 312"; previous disabled on the first page and next on the last; an out of range page falls back gracefully |
| Load more button | Feeds and catalogs where people browse but also need the footer | Keep focus on the first new item; announce how many loaded |
| Infinite scroll | Endless feeds with no end goal | The footer becomes unreachable, position is lost on back, keyboard and screen reader users struggle. Restore scroll position on return |

Pagination is a `<nav>` with a label such as "Pagination", and the current page link carries `aria-current="page"`. A page size selector changes how many items show and keeps the user near the same items.

Long lists also cost rendering time. Past a few hundred rows, or when scrolling stutters, render only what is visible (virtualization) or use `content-visibility: auto` on offscreen sections. One guideline set flags any list over 50 items for review; this file keeps "measure first, then virtualize" because small lists rarely need it. Details are in [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md).

## Numbers and dates on screen

Always format through the locale formatter, never by hand. Outputs below were produced with `Intl` in Node 24 for `en-US` unless noted.

| Need | Code | Result |
|---|---|---|
| Change with a sign | `{ style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' }` | `+12.3%`, `-4.5%`, `0%` |
| Short big numbers | `{ notation: 'compact', maximumFractionDigits: 1 }` | `1.2K`, `1.5M`, `2.5B`; in `ko-KR`, `1.2천`, `1.5만`, `1.2억` |
| Fixed decimals for a column | `{ minimumFractionDigits: 2, maximumFractionDigits: 2 }` | `1.00`, `1.50`, `1,234.57` |
| Accounting negatives | `{ style: 'currency', currency: 'USD', currencySign: 'accounting' }` | `($1,234.50)` |
| Units | `{ style: 'unit', unit: 'megabyte', unitDisplay: 'short' }` | `10 MB` |
| A range | `formatRange(10, 50)` with currency, no decimals | `$10` and `$50` joined by the locale's own range dash, and a date range collapses shared parts (March 5 to 12, 2026 prints the month and year once) |
| Short date | `Intl.DateTimeFormat(locale, { dateStyle: 'short' })` | `3/5/26` in `en-US`, `05/03/2026` in `en-GB` |
| Relative time | `new Intl.RelativeTimeFormat('en', { numeric: 'auto' })` | `yesterday`, `3 hours ago`, `in 2 weeks` |

Rules that go with it.

- Abbreviate big numbers in tiles and charts, but give the exact value nearby or on hover.
- Use relative times ("3 hours ago") for recent activity and absolute dates for anything older than a few days, with the full timestamp in a `<time datetime="...">` element and a tooltip.
- Show the time zone whenever people in different zones read the same data.
- Two date formats such as `3/5/26` mean different days in different countries. In tables, prefer a format with a written month or the locale's own format.
- More formatting, plurals and locale rules are in [i18n-and-rtl.md](i18n-and-rtl.md).

## Charts inside an interface

Choosing the chart type and building it accurately is in [../data-analysis/charts-and-visualization.md](../data-analysis/charts-and-visualization.md). Inside a product screen, also check these.

- The chart has a title and a short text summary of what it shows, and the data is available as a table or download.
- Series differ by more than color: labels at the line ends, patterns or markers.
- Tooltips show the exact value and also work with the keyboard, not only on hover.
- A legend can toggle series, and a hidden series looks hidden in the legend.
- Changing the time range updates the chart, with a loading state that keeps its size.
- No data shows a no-data message in the chart area, not empty axes.
- Bars start at zero. A truncated axis on a bar chart exaggerates differences.

## Realtime data

- Show the connection state ("Live", "Reconnecting", "Offline") in words, not only a dot.
- Highlight a changed value briefly so people notice it, without motion that loops. Respect reduced motion.
- When the connection drops, mark the data as stale with its age, reconnect automatically, and stop showing "Live".
- Do not reorder rows under the user's pointer while they are working; queue updates or offer "Show 3 new items".

## Export

- The export uses the current filters and sort, and says so ("Export 312 filtered rows").
- Show progress while the file is built and disable the button meanwhile.
- If the export fails, say so with a retry. If the current view is empty, warn instead of producing an empty file.
- Offer the formats people use next, usually CSV for spreadsheets and PDF for sharing or printing. A test can check that the downloaded CSV has its header row and that a PDF file starts with the bytes `%PDF`.
- A CSV export starts with a header row and uses plain values (no thousands separators, ISO dates) so spreadsheets read it correctly.

## Scenarios to test

- Loading skeleton resolves to data; a slow response keeps the skeleton; an error shows a retry, and the retry works.
- Metric tiles all show values; refresh reloads them.
- Sorting by each column in both directions, with filters applied; the default sort is the stated one.
- Filters: each one narrows the results, chips appear and remove their filter, "Clear all" works, filters and sort survive reload through the `URL`.
- Paging: next and previous update the page in the `URL`, the page info text is right, the ends are disabled, an out of range page is handled.
- Date range presets and a custom range update the data; an invalid range is blocked.
- Charts render with a size, show tooltips, toggle series from the legend, and show a no-data state.
- Realtime: a pushed update changes the value, a disconnect shows offline and stale, reconnect works.
- Export: CSV has the header row, filtered export matches the view, failure and empty cases are handled.

## Check

1. The screen answers its questions first, and the form (table, list, cards, tiles) fits the task.
2. Numbers are right aligned, tabular, consistent in precision, and formatted for the locale.
3. Tables use real table markup, a caption, sorted state in `aria-sort`, and a focusable scroll container when wide.
4. Filters, sort and page live in the `URL`.
5. Empty, loading, error and long content states were seen for every data view.
6. Nothing carries meaning by color alone, and small status text passes 4.5 to 1.
7. The screen works at 320 pixels wide.

## Related

- [components-and-states.md](components-and-states.md), empty state, loading, empty, error and bulk action states of data views.
- [navigation-and-information-architecture.md](navigation-and-information-architecture.md), url state, filters, tabs and pages that live in the address.
- [i18n-and-rtl.md](i18n-and-rtl.md), number formatting, locale formats for numbers, dates and money.
- [layout-and-spacing.md](layout-and-spacing.md), density, grids, spacing and hierarchy.
- [react-perf-rendering-and-js.md](react-perf-rendering-and-js.md), virtualization, rendering long lists fast.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria-sort, table semantics and announcements.
- [../data-analysis/dashboards.md](../data-analysis/dashboards.md), dashboard, planning and building a full dashboard.
- [../data-analysis/charts-and-visualization.md](../data-analysis/charts-and-visualization.md), chart, choosing and building charts.
- [../spreadsheet/index.md](../spreadsheet/index.md), table, when the data belongs in a spreadsheet instead of a screen.
