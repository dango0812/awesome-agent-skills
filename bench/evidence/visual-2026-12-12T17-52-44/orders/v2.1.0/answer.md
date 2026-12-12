I've built the order management screen. It has a status filter, search by order number or customer name, sorting by order date and amount, and pages of 10. On phones the table becomes a stacked list of cards. It passes the typecheck and the production build, and I tested it in Chrome at 320, 390, 768 and 1280px wide. Nothing scrolls sideways and the console stayed clean.

**Files**
- `src/orders/StatusBadge.tsx`: the status badges, made with `cva`. Each status has a colored dot and its name written out, so color is never the only signal. The text colors are dark enough to stay readable on their pale backgrounds.
- `src/orders/query.ts`: the filter, search, sort and paging logic, plus reading and writing the address bar.
- `src/orders/OrdersPage.tsx`: the screen itself. `App.tsx` now renders it, and `index.css` sets a page background.

**How it behaves**
- **Filter and search:** the status dropdown shows a count next to each status. Search ignores case and accents, and "1001" finds ORD-1001. Changing a filter takes you back to page 1.
- **Sorting:** on wider screens you click the Ordered or Amount column header to sort, and click again to reverse. On phones there's a "Sort by" dropdown instead. It defaults to newest first. Orders with the same date or amount always come out in order-number order, so rows don't move between pages.
- **Paging:** "Showing 11–20 of 40" with Previous/Next and page numbers. Long page ranges collapse to something like 1 … 9 10 11 … 20. A page number past the end shows the last page.
- **Address bar:** the filter, search, sort and page are all in the URL, so reload, the back button and shared links reopen the same view.
- **No results:** a message with a "Clear filters" button.
- **Accessibility:** the table has proper screen-reader markup and announces the sort direction, and everything works from the keyboard with visible focus.

**Checks I ran**
- 8 automated tests covering sorting both ways, ties, filter counts, search, empty results, out-of-range pages, bad URL values and the page-number collapsing. All pass.
- In Chrome I clicked through Next, sorting, typing a search, changing the status, the back button and Clear filters, and confirmed the URL and the rows each time.

**Decisions to confirm**
- **Currency:** I assumed the amounts are Korean won, based on the page's Korean language setting and the sizes of the amounts. They display like "₩25,100", and it's one line to change in `OrdersPage.tsx`.
- **Time zone:** dates are shown in Korean time (KST) for every admin, and the column header says so.
- **Language:** the screen text is English, matching your request, and is marked as English for screen readers.

**Not covered**
- **Tests aren't in the project yet:** it has no test runner, so I ran the tests from a temporary folder. If you add Vitest, they can move next to `query.ts`.
- **Loading and error states:** the data is a static file, so there are none. You'll need them when this reads from your API.
- **Dark mode:** not included, since the project doesn't have it yet.
- **Real devices:** not tested on a physical phone or with a real screen reader.
