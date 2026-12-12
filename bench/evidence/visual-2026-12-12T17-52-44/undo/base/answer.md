The product list screen is built, with delete, a confirm dialog, and a toast that lets people undo. Type-checking and the production build pass. I also clicked through the whole flow in headless Chrome: the list, cancelling with Escape, confirming a delete, undoing it, letting the toast time out, and a 375px phone-width screen.

**How it behaves**
- **Table:** shows ID, name, price, stock and a Delete button for each product. Products with 0 stock get an "Out of stock" badge, and products with fewer than 10 get "Low stock". On phones the ID moves under the name, so the page never scrolls sideways.
- **Confirm dialog:** shows the product's name and ID. The Cancel button is selected when it opens, so pressing Enter by accident doesn't delete anything. Escape or clicking outside the dialog closes it, and focus returns to the Delete button that opened it. The page behind it can't be scrolled.
- **Undo toast:** you have 6 seconds to undo, and a thin bar shows the time running out. The countdown pauses while the pointer is over the toast, while it has keyboard focus, or while the browser tab is in the background. Undo puts the product back in its original position, even if several are waiting to be undone. Each delete gets its own toast, with up to 3 on screen at once.
- **Keyboard and screen readers:** after a delete, focus moves to the next row's Delete button. After an undo, it moves back to the restored row. Screen readers announce each toast, and every Delete button includes the product name for screen readers ("Delete Laptop Stand").

**Things to know**
- **The delete isn't permanent until the undo window ends.** The product is only hidden at first. It's actually removed when the toast times out, is closed with ×, or is pushed out by newer toasts. There's no backend in this project, so "removed" currently means removed from the page's state. `finalizeDelete` in `src/features/products/ProductList.tsx` is where the real API call goes; if that call fails, it should put the row back and show an error. If someone closes the tab during the 6 seconds, the delete never happens. That's the usual trade-off with this approach, but it may surprise people.
- **I assumed prices are in US dollars.** The data has no currency, and the page is set to Korean (`lang="ko"`). The currency is set in one place, `src/lib/format.ts`, so tell me if it should be won.
- **No automated tests.** The project has no test runner set up, so the browser walkthrough is the only check so far.

**Files**
- New: `src/lib/cn.ts`, `src/lib/format.ts`, `src/components/ui/button.tsx`, `src/components/ui/confirm-dialog.tsx`, `src/components/ui/toast.tsx`, `src/features/products/ProductList.tsx`
- Edited: `src/App.tsx` and `src/index.css` (the countdown animation and the scroll lock)

I didn't add any new packages. The dialog and toast are built from scratch, and the dialog uses the browser's built-in `<dialog>` element.
