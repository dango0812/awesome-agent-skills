The product list screen is built, with delete, a confirm dialog and a toast that lets people undo. I tested it in headless Chrome with a script of 41 checks, and all 41 passed on two runs in a row. The typecheck and the production build also pass.

**What it does**
- **List:** a table with ID, name, price, stock and a Delete button, plus a product count. Products with 0 stock get an "Out of stock" badge and products with 5 or fewer get "Low stock". On phones the price, stock and ID columns are hidden and shown as a second line under the name, so nothing scrolls sideways at 320px.
- **Confirm dialog:** uses the browser's own modal dialog, which keeps keyboard focus inside it. It names the product, and Cancel is focused first. Escape, Cancel or a click outside closes it without deleting.
- **Undo toast:** shows "Deleted '<name>'" with Undo and close buttons for 6 seconds. The countdown pauses while the mouse is over the toast, while keyboard focus is in it, while the tab is in the background, and while the confirm dialog is open. Several deletes stack, up to 3 toasts. Undo puts the product back in its original position, even if you undo out of order.
- **Keyboard and screen readers:** after a delete, focus moves to the next row's Delete button. After an undo it goes to the restored row, and if the list becomes empty it goes to the heading. Every delete and undo is read out to screen reader users.
- **Empty list:** shows a "No products" message.

**What the browser test covered:** keyboard-only flow, focus after each step, the 6-second timeout, the pauses, stacked toasts, deleting every product, no sideways scroll at 320, 640, 768 and 1024px, a very long name with emoji at 320px, page scroll locked while the dialog is open, and no console errors. I also looked at screenshots at those widths. The test script is in my scratchpad, not in the project, because the project has no test runner.

**Decisions for you:**
- **Deletes aren't saved anywhere.** There's no backend, so deletes only change what's on screen and come back on reload. When you add an API, send the delete request from `handleExpire` in `src/products/ProductListPage.tsx`. That runs when the undo window ends, so undo never needs to reverse a server call.
- **Currency:** `products.ts` doesn't say what currency prices are in, so I assumed US dollars. You can change it in one place, `src/products/format.ts`.
- **Language:** the screen text is in English to match the product data, but `index.html` declares the page as Korean (`lang="ko"`). Screen readers will read the English with Korean pronunciation. I didn't change it: if the admin is meant to be in Korean, the screen text needs translating; otherwise change it to `lang="en"`.

**Not checked:** a real screen reader, Safari and Firefox, and dark mode (the project doesn't have one).

**Files:**
- `src/products/ProductListPage.tsx`
- `src/products/ConfirmDeleteDialog.tsx`
- `src/products/UndoToasts.tsx`
- `src/products/format.ts`
- `src/App.tsx`
- `src/index.css`
