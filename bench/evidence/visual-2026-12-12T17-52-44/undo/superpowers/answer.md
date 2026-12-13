The admin product list now shows a confirm dialog before each delete and a 5-second Undo toast after it. Type-check and production build both pass, but I haven't opened it in a browser or clicked through it yet, and there are no automated tests.

**What it does**
- **List:** a table of ID, name, price, stock and a stock status badge (out of stock at 0, low stock at 5 or fewer, otherwise in stock), plus a product count and a message when the list is empty. On narrow screens the table scrolls sideways.
- **Delete:** clicking Delete opens a confirm dialog. Focus starts on **Cancel** so pressing Enter by accident doesn't delete anything. Escape, clicking outside or Cancel closes it and puts focus back on the Delete button that opened it.
- **Undo toast:** after a delete, the toast shows "Deleted *name*" with **Undo** and a close button. It disappears after 5 seconds, with a bar showing the time left. The timer pauses while the pointer is over the toast or keyboard focus is inside it, so people have time to act. Undo puts the product back in its original row.
- **Several deletes in a row:** each one gets its own toast, up to 3 on screen. When a fourth arrives, the oldest closes and that delete becomes final.
- **Keyboard and screen readers:** after a delete, focus moves to the next row's Delete button (or the page heading if the list is empty). After an undo, it moves to the restored row. Screen readers announce each toast.

**Decisions to check**
- **Nothing is saved yet.** There's no backend, so a delete only lasts until the page reloads. The product disappears from the list straight away, and the delete only becomes final when the toast closes without Undo. That's where a real API call would go; there's a comment marking the spot in `product-list.tsx`.
- **Prices are shown in US dollars** (`$290.00`). The data doesn't say which currency it is, so change the formatter if that's wrong.
- **Toasts keep counting down while the confirm dialog is open**, and they can't be clicked then. So if someone deletes A and then quickly opens the dialog to delete B, A's undo window can run out behind the dialog.

**Files**
- `src/features/products/product-list.tsx`: the screen itself
- `src/components/confirm-dialog.tsx`: the confirm dialog, built on the browser's built-in `<dialog>`
- `src/components/toast.tsx`: the toast system and the `useToast` hook
- `src/components/ui/button.tsx` and `src/lib/cn.ts`: shared button and class-name helpers
- `src/index.css`: toast animations and a scroll lock while the dialog is open
- `src/App.tsx`: wires the screen and the toasts together
