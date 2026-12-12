I've built the admin product list with delete, a confirm dialog and a 6-second undo toast. Type check and build pass, and I ran every flow in headless Chrome with no console errors.

**What's on the screen**
- **List:** a table of name, ID, price and stock, with a product count above it. Stock shows an "Out of stock" or "Low · N" badge, so the status is in words as well as colour. At narrow widths the ID and stock move under the product name.
- **Delete:** opens a dialog that names the product and its ID. Cancel has focus when it opens, so pressing Enter by accident doesn't delete anything. Escape, clicking outside or Cancel closes it and puts focus back on the button you clicked. Double-clicking the delete button in the dialog deletes only once.
- **Undo toast:** the row disappears and a toast offers Undo for 6 seconds. Undo puts the product back where it was. Ctrl+Z (⌘Z on Mac) also undoes the latest delete, because keyboard users can't tab to a toast in 6 seconds.
  - The countdown pauses while the mouse is over the toast, while it has focus, or while the browser tab is hidden.
  - The × button makes the delete final straight away.
  - Up to 3 toasts stack. A 4th delete makes the oldest one final.
- **Screen readers:** deletes and undos are announced. After a delete, focus moves to the next row; after an undo, to the restored row.
- **Empty state:** shown after the last product is deleted, and it points to Undo while a toast is still open.

**What I checked in the browser**
- Every flow above: Enter opening the dialog, focus landing on Cancel, Escape, clicking outside, double-clicking delete, Ctrl+Z, a toast expiring, hover pausing it, Undo from the toast, the 3-toast cap and deleting everything.
- Widths of 320, 768, 1024 and 1440 px, with no sideways scrolling, plus dark mode.
- A very long name with a Korean word, an emoji and a long German compound word.
- Screenshots exposed three layout problems, which I fixed: IDs breaking at the hyphen, names splitting mid-word at 320 px, and toasts covering the last rows.

**Things to know**
- **Deletes are not saved anywhere.** There's no backend, so a delete only changes what's on screen and reloading brings every product back. When there's a real API, call it in the `commit` action in `useProductDeletion.ts`, which runs when the undo window closes. Until then, nothing has really been deleted.
- **Currency:** I assumed prices are in US dollars because the data doesn't say.
- **Language:** I changed `index.html` from `lang="ko"` to `lang="en"` because all the text is English. Otherwise screen readers would read it with Korean pronunciation.
- **Not checked:** a real screen reader, an accessibility scanner (axe), and Safari or Firefox. The project has no test runner and I didn't add one, so there are no automated tests.
- Something else was already running on port 5179. I didn't touch it and used another port for testing.

All new code is in `src/features/products/`. `App.tsx` and `index.css` (two animations) were also changed.
