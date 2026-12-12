The error and vault cards had square corners and no shadow because two design tokens were missing from `app/globals.css`. The pages use the classes `rounded-hero` and `shadow-card`. This project is on Tailwind v4, which only creates those classes when matching `--radius-hero` and `--shadow-card` tokens exist in `@theme`. Neither existed, so Tailwind silently produced no CSS for them.

I added the two tokens with the values from DESIGN.md:

```css
--radius-hero: 24px;
--shadow-card: 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06);
```

I haven't built the app to confirm this, because dependencies aren't installed (there's no `node_modules`).

The same missing tokens affected three other places, and this change should fix them too:
- `app/not-found.tsx`: the not-found card uses both classes.
- `app/loading.tsx`: the loading placeholder uses `rounded-hero`.
- `app/setup/form.tsx`: the setup form uses `shadow-card`.
