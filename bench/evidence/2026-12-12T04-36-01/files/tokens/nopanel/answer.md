I fixed it. The cards had square corners and no shadow because their classes point to two theme tokens that were never defined.

**Why it happened:** The error and vault cards use the classes `rounded-hero` and `shadow-card`. This project uses Tailwind v4, where a class like `rounded-hero` only produces CSS if `app/globals.css` defines `--radius-hero` (and `shadow-card` needs `--shadow-card`). The file defined `--radius-control` and `--radius-card`, but not these two. When a class has no matching token, Tailwind outputs nothing for it and gives no warning, so the build passed and the cards rendered square and flat.

**The fix:** I added the two missing tokens to the `@theme` block in `app/globals.css`, using the values from DESIGN.md:

```css
--radius-hero: 24px;
--shadow-card: 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06);
```

**Other pages that change:** These classes were also broken elsewhere, so the fix applies there too:
- The not found card gets 24px corners and the shadow.
- The loading placeholder gets 24px corners.
- The setup form card gets the card shadow, as its markup always asked for.

**What I checked:** I listed every custom class used under `app/`, and each one now has a matching token. I couldn't build the app or look at it in a browser because no packages are installed here (there's no `node_modules`). Please run the app and confirm the cards look right.

This kind of mistake will keep slipping through silently. A lint rule would catch it: `eslint-plugin-better-tailwindcss` with its `no-unknown-classes` rule flags classes that produce no CSS.
