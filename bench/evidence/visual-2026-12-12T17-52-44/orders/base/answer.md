I've built the order management screen. Type checking and the production build both pass. I checked it in a browser at 1280px (desktop), 375px and 320px (phones). There are no automated tests, because the project has no test setup.

**What it does**
- **Status filter:** one button per status plus "All", each showing how many orders it has. The counts update as you search. On phones the button row scrolls sideways instead of wrapping.
- **Search:** finds orders by order number (`ORD-1012` or just `1012`) or by part of a customer name, ignoring case and extra spaces.
- **Sorting:** by order date or amount, either direction. There's a "Sort by" dropdown on every screen size, and on desktop you can also click the column headers. Orders with the same date or amount always come out in the same order, so nothing jumps between pages.
- **Pages of 10:** shows "Showing 11–20 of 40" and page buttons. On phones it shows Previous / "Page 2 of 4" / Next. Changing the filter, search or sort goes back to page 1.
- **Status badges:** built with cva in `src/components/StatusBadge.tsx`, with a colour and a dot for each status. Two sizes are available.
- **Phones:** below tablet width, the table turns into a list of cards. Inputs and buttons are large enough to tap, and the search box is big enough that iPhones won't zoom in when you tap it.
- **No results:** you get a message and a "Clear filters" button.

**Added beyond what you asked:** the filter, search, sort and page are saved in the web address (e.g. `?status=Paid&sort=amount&dir=asc`). Refreshing keeps your view, and you can send someone a link to it. A link with a page number past the end goes to the last page.

**Two things to confirm before production**
1. **Currency:** the data doesn't say what currency the amounts are in. They're whole numbers and the page language is Korean, so I show them as won (₩23,700). If that's wrong, change `CURRENCY` in `src/features/orders/format.ts`.
2. **Time zone:** order dates are stored in UTC and shown in the viewer's local time zone, so an order near midnight can show a different day in different time zones. If every admin should see the same zone (for example Korea time), add a fixed `timeZone` setting in the same file.

**Files**
- `src/features/orders/OrdersPage.tsx`: the screen
- `src/features/orders/query.ts`: filter, search, sort, pages, and saving them in the web address
- `src/features/orders/format.ts`: money and date formatting
- `src/components/StatusBadge.tsx`: the badges
- `src/lib/cn.ts`: a small helper for combining CSS classes
- `src/App.tsx`: now shows the orders screen
