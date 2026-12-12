The product list screen is built, with delete, a confirm dialog and an undo toast. I tested it in a real browser (headless Chrome) at 320, 768, 1024 and 1440px. Type check and production build pass, and the console showed no errors on the final code.

**How it works**
- **List:** a table of ID, name, price, stock and delete. Stock shows "Out of stock" at 0 and a "Low" badge at 5 or fewer. Prices are shown as USD. On phones, the ID, price and stock fold in under the name.
- **Delete:** opens a confirm dialog that names the product. Focus starts on Cancel. Escape, clicking outside or Cancel closes it and puts focus back on that row's Delete button. Clicking "Delete product" twice quickly still deletes only once.
- **After a delete:** focus moves to the next row's Delete button (or the page heading if the list is now empty), and a toast says "Deleted X" with an Undo button.
- **Undo window:** 6 seconds, with a thin countdown bar. The timer pauses while the toast is hovered or focused, or the browser tab is hidden. Up to 3 toasts stack, so several deletes can each be undone separately. Ctrl/Cmd+Z undoes the most recent one, so keyboard users don't have to tab down to the toast.
- **Undo** puts the product back in its original position, even if other products were deleted in between.
- **Empty state:** when every product is gone, the page says so and, if any toast is still showing, points to Undo.

**What I checked in the browser:** every flow above. Each one ended in the expected state and focus position. I also tested:
- a very long German name with emoji: it wraps cleanly in the table, dialog and toast;
- a price of $1,234,567.89;
- no sideways scrolling at any of the four widths;
- that keyboard focus is clearly visible.

The new code is in `src/products/`. I also changed `index.html` to `lang="en"`; it said Korean while all the text is English, so screen readers would have read it with the wrong voice.

**Not checked or not covered:**
- Not checked: a real screen reader, an automated accessibility scan, 200% zoom and right-to-left layout. The project has no test runner, so there are no automated tests.
- Deletes only live in the browser's memory. There's no API, so a page reload brings every product back. When you add a backend, send the delete request when the toast times out or is dismissed (in `use-product-deletion.ts`), not when the user clicks Delete. That way Undo never needs a second request.
- Loading and error states don't exist yet because the data is a static import. They'll be needed once the list is fetched.
- I assumed USD; tell me if prices are in another currency.
- There's no dark mode, since the project has no theme set up.
- The page has no favicon, which causes a 404 in the console on first load. That was already the case before this change.

Files are in `src/products/`:
- `products-page.tsx`
- `product-table.tsx`
- `confirm-delete-dialog.tsx`
- `undo-toasts.tsx`
- `use-product-deletion.ts`
