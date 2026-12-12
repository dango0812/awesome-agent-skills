The order management screen is built and works at phone and desktop widths. It has a status filter, search by order number or customer name, sorting by order date and amount, 10 orders per page, and status badges made with cva.

**What it does**
- **Search** ignores case, extra spaces and accents. `ORD-1001`, `ord1001` and `1001` all find the same order, and a partial name like `chen` works.
- **Status filter** is a dropdown that shows how many orders each status has. It works together with search and sorting.
- **Sorting**: on desktop you click the Ordered or Amount column header to sort, and click again to reverse. On phones there are no column headers, so a "Sort by" dropdown takes their place. The default is newest first, and orders with equal values keep a fixed order.
- **Pages** of 10 show "Showing 11–20 of 40". Any change to the filter, search or sort goes back to page 1, and a page number that's too high falls back to the last page.
- **The address bar keeps the current view** (filter, search, sort and page), so reloading or sharing the link shows the same orders.
- **On phones** each order becomes a card, and every control is at least 44px tall so it's easy to tap. On desktop it's a regular table.
- **No results** shows a message with a "Clear filters" button.

**Checks I ran**
- `npm run typecheck` and `npm run build` succeed.
- 12 unit tests pass (`npm test`). They cover search, filter, sort, paging and the address-bar state.
- I opened the screen in a real browser (Chromium) and ran 29 checks. All passed: no sideways scrolling at 320, 375, 768, 1024 and 1440px wide, sorting, paging, reload, search with a filter, the empty state, the phone controls, and no console errors.
- I looked at the screenshots. They showed two problems, which I fixed and then checked again: the page buttons showed "1 2 … 4" with the "…" hiding a single page, and the empty state had two "Clear filters" buttons.

**Decisions you should check**
- **Currency is Korean won (₩).** The data has no currency, and the page was set to Korean, so I took that as the likely shop currency. The UI text and number format are English (`₩25,100`). Both are set in one place at the top of `OrdersPage.tsx`.
- **I changed `index.html` from `lang="ko"` to `lang="en"`** because the screen text is English. Screen readers use that setting to choose a voice. Change it back if the screen will be translated to Korean.
- **Times show in the viewer's own time zone**, and the header says which one.
- **The browser Back button doesn't step back through earlier filters or pages.** Only reload and shared links bring a view back.

**Not done or not checked**
- There's no loading or error state, because the orders come from a fixed file rather than a server. They'll be needed when this is connected to a real API.
- I didn't test on a real phone, with a screen reader, or in dark mode (the project has no dark mode).

I removed the build output and stopped the dev server, so nothing is left running. The browser-test tool was installed in a temporary folder outside the project.

Files are in `src/orders`:
- `query.ts`
- `OrdersPage.tsx`

Elsewhere:
- `src/components/StatusBadge.tsx`
- `src/lib/cn.ts`
- `tests/orders-query.test.ts`
- `src/App.tsx`, `src/index.css`, `index.html` and `package.json` (adds the `test` script)
