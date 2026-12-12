The product list screen is built, with delete, a confirm dialog and an undo toast. I checked it in a real browser (headless Chrome): 54 of 55 checks pass. The one failure is the browser's request for `/favicon.ico`, which the project doesn't have. The typecheck and production build also pass.

**How it works**
- **List:** a table with product name and ID, price, stock and a Delete button. Out-of-stock items show the words "Out of stock", not just a color. The header shows a live count ("11 products").
- **Confirm:** clicking Delete opens a dialog that names the product and its ID. Focus starts on Cancel, the safe choice. Escape, Cancel or a click outside closes it and returns focus to that row's Delete button.
- **Undo toast:**
  - After a delete the row disappears and a toast reads "Deleted 27-inch Monitor." with an Undo button. It closes after 6 seconds unless the pointer or keyboard focus is on it.
  - Undo puts the product back in its original position.
  - Several deletes stack as separate toasts, each with its own Undo. Only 3 show at once; if a 4th arrives, the oldest closes early and that delete stays done.
- **Keyboard and screen readers:** after a delete, focus moves to the next row's Delete button (or the previous row, or the page heading if the list is empty). After an undo, it moves to the restored row. Deletes and undos are read aloud by screen readers.
- **Phones:** below 640px, price and stock move onto a line under the product name. There's no sideways scrolling at 320px or 375px wide, and toasts never cover the last rows.
- **Empty state:** if every product is deleted, a "No products" message replaces the table.

**What I checked:** opening and cancelling the dialog all three ways, deleting, undoing, the timeout running out, pausing on hover and on focus, the close button, the 3-toast limit, undoing a toast from the middle of the stack, keyboard-only use, deleting the last row and deleting everything, plus layout at 320, 375 and 1440px. I looked at the screenshots, and all text colors pass WCAG AA contrast. I didn't test with an actual screen reader.

**Decisions to check:**
- **Deletes aren't saved.** There's no API, so a delete only removes the product from what's on screen and a reload brings it back. When you add a backend, the natural place to make the delete final is when the toast closes without Undo. That's in `src/features/products/products-page.tsx`.
- **Currency:** prices show as US dollars ($19.00). The data doesn't say which currency, and the values are too small to be won.
- **Undo is only in the toast,** as you asked. Once it closes there's no way to restore a product.
- **I changed `<html lang="ko">` to `lang="en"`** in `index.html`, because the interface is in English and screen readers would otherwise read it with a Korean voice.

**Files:**
- `src/features/products/products-page.tsx` and `product-table.tsx`: the screen.
- `src/components/ui/confirm-dialog.tsx`, `toaster.tsx` and `button.tsx`: reusable pieces.
- `src/lib/format.ts` and `utils.ts`: small helpers.
- Edited: `src/App.tsx`, `src/index.css` (color and style settings) and `index.html`.

The browser test script is in my scratch folder, not the project, since the project has no test runner.
