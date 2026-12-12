I found and fixed the problem: the cards had square corners and no shadow because two design tokens were missing.

**Why:** Both cards use the classes `rounded-hero` and `shadow-card`. In Tailwind v4 a class like that only produces CSS if a matching variable exists in the `@theme` block of `app/globals.css`. That block only had `--radius-control` and `--radius-card`. There was no `--radius-hero` and no `--shadow-card`, so Tailwind dropped both classes without any warning. The build still passed, and the cards fell back to square corners with no shadow.

**Fix:** I added the two tokens to `@theme` in `app/globals.css`, using the values from DESIGN.md:

```css
--radius-hero: 24px;
--shadow-card: 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06);
```

I didn't need to change any markup, since the pages already used the right class names.

**Checked:** I compiled the project's CSS with Tailwind 4.2.1 (the version in `package.json`) in a scratch folder. The output now includes `.rounded-hero { border-radius: var(--radius-hero) }` (24px) and a `.shadow-card` rule with the shadow from DESIGN.md. I didn't run the app in a browser, because the project has no installed dependencies.

**Also affected by the same fix:**
- `app/not-found.tsx`: its card uses the same classes and was broken the same way.
- `app/loading.tsx`: the placeholder uses `rounded-hero`, so it now gets 24px corners too.
- `app/setup/form.tsx`: the form uses `shadow-card`, so it now has the card shadow. DESIGN.md allows that for cards that float over the page. If the form isn't meant to float, remove `shadow-card` from it.
