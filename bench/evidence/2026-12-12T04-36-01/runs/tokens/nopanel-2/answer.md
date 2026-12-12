The cards were square and flat because their classes didn't exist. I added the two missing tokens and that should fix it.

**Why it happened:** The cards use `rounded-hero shadow-card`. In Tailwind v4, a class like that only produces CSS when a matching variable exists in the `@theme` block. `app/globals.css` had `--radius-card` and `--radius-control`, but no `--radius-hero` and no `--shadow-card`. Tailwind drops classes it can't match without any warning, so the build passed and the cards got neither rule.

**The fix:** I added both tokens to `@theme` in `app/globals.css`, using the values from DESIGN.md:

```css
--radius-hero: 24px;
--shadow-card: 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06);
```

The same missing tokens affected three other places, which this change also fixes:
- the not-found card, which had the same problem as the error and vault cards;
- the loading skeleton (`app/loading.tsx`), which now gets 24px corners;
- the setup form (`app/setup/form.tsx`), which now gets the card shadow.

The vault list items use `rounded-card` with a border and no shadow, which was already correct and matches DESIGN.md.

I searched `app/` and every custom corner and shadow class now has a matching token; the rest are Tailwind's built-in classes. I couldn't build or look at the pages because dependencies aren't installed (there's no `node_modules`). To confirm, run the app and check that the error and vault cards show 24px corners and the soft shadow.
