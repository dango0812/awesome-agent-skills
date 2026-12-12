I've built the order management screen. It works on phones and desktop and passed every check I ran: the type check, the build, 7 logic tests, and a test run in headless Chrome at 320px, 390px and 1280px wide.

**What it does**
- **Status filter**: a dropdown with "All" plus the five statuses. Each option shows its count, and the counts update with the search.
- **Search**: matches order numbers and customer names, including partial matches. `1001`, `ord-1001` and `MIA chen` all work. Case and accents are ignored.
- **Sorting**: by order date or amount, in either direction. The default is newest first.
- **Pages of 10**: on desktop there are numbered pages. On phones it shows "Page 2 of 4" so it fits, with a "Showing 11–20 of 40 orders" line above the list. If a link points to a page that no longer exists, it shows the last page instead.
- **Saved in the URL**: the search, filter, sort and page are kept in the address. Reloading, the Back button and shared links all bring back the same view.
- **Phones**: the table turns into a list of cards. Inputs are full width and tap targets are large.
- **No results**: shows "No orders match these filters" with a "Clear filters" button.
- **Status badges**: built with cva in `src/orders/StatusBadge.tsx`. Each badge shows the status name in text, so it doesn't rely on colour. Text contrast is 6.8:1 to 9.5:1, measured in the browser.

**Files**
- `src/orders/OrdersPage.tsx`: the screen.
- `src/orders/query.ts`: filtering, sorting, paging and the URL handling.
- `src/orders/StatusBadge.tsx`: the badges.
- `src/App.tsx`: now shows the orders page.

**Checked in Chrome**
- No sideways scrolling at any of the three widths, and no console errors.
- Search, the status filter, clearing filters, both sort directions, paging, the Back button, opening a saved link, and the out-of-range page all behaved correctly.
- At 320px the dropdowns cut off their text at first. I fixed that by stacking them on very narrow screens, then checked again.

**Decisions to confirm**
- **Currency**: I assumed amounts are Korean won (₩). It's one constant (`CURRENCY`) at the top of `OrdersPage.tsx`.
- **Language**: the screen text is in English. I changed `<html lang="ko">` to `"en"` in `index.html` so screen readers read it correctly. Change it back if you want the screen in Korean.
- **Times**: shown in each viewer's own time zone, which is named in the column header, e.g. "Ordered (GMT+9)".

**Not done**
- **Loading and error states**: there are none, because the data is imported straight from the file. The page takes the orders as an input, so when you connect a real API you'll need to add them.
- **Tests aren't in the project**: it has no test runner, so the 7 tests lived in a temporary folder. If you want them kept, adding Vitest would be the next step.
- **Accessibility**: the controls are standard HTML elements with visible keyboard focus, and the table is marked up for screen readers. I didn't test it by keyboard or with a screen reader myself.
