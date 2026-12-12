I've built the order management screen. On phones it shows a list of cards, and from 768px wide up it switches to a sortable table. The typecheck and build pass, my logic checks of filtering, search, sorting and paging all pass against the 40 orders in `src/data/orders.ts`, and I looked at screenshots at 320, 375, 700 and 1280px wide.

**What it does**
- **Status filter:** buttons for All and each status. Each shows how many orders match the current search, so you can see in advance what a filter will give you.
- **Search:** matches order number or customer name. It ignores upper/lower case and extra spaces, and partial matches like `102` work.
- **Sorting:** by order date (newest first by default) or by amount, in either direction. On a computer you click the column headers; on a phone there's a sort dropdown.
- **Pages:** 10 orders per page. It shows "Showing 11–20 of 40 orders", Previous/Next and page numbers (just "Page 1 of 4" on phones). If a link points to a page past the end, it opens the first page instead.
- **Status badges:** built with cva. Each has a coloured dot plus the status name in text, so the status doesn't depend on colour alone.
- **Shareable links:** the filter, search, sort and page are saved in the address bar. A link reopens the same view and the browser's back button works. A broken or out-of-date link falls back to the default view.
- **No results:** a message shows what was searched and offers a "Clear filters" button.
- **Phones:** large tap targets, a 16px search box (so iPhones don't zoom in) and no sideways scrolling at 320px. You can also do everything with the keyboard, with a visible highlight on the focused control.

**Choices I made where the request was open — please confirm**
- **Currency:** I show amounts as Korean won (₩1,200), because the page was set to Korean and the amounts look like won. If they aren't, change `currency` at the top of `OrdersPage.tsx`.
- **Page language:** I changed `index.html` from `lang="ko"` to `lang="en"` because the screen text is in English. Screen readers use this to choose a voice.
- **Times:** dates are shown in each viewer's own timezone, in US English format.

**Not covered yet**
- There's no loading or error state, because the orders come from a file built into the app. Once they come from a server, the screen will need both.
- I didn't add dark mode, since the project doesn't have one yet.
- I didn't test clicking and typing in a real browser, or use a screen reader. Clicks, typing and the back button still need a manual pass on a real phone.

Files are in `src/features/orders/`:
- `OrdersPage.tsx`: the screen
- `StatusBadge.tsx`: the cva badges
- `orderQuery.ts`: the filtering, search, sorting and paging logic
- `useOrderQuery.ts`: keeps the view in sync with the address bar

`src/App.tsx` now shows the orders page.
