The main cards on the error and vault pages should now have 24px rounded corners and the soft card shadow from DESIGN.md. I haven't checked it in a browser or a build, because the project's dependencies aren't installed here.

**Why:** both cards use the `rounded-hero` and `shadow-card` classes, but `app/globals.css` never defined the theme values those classes need. Tailwind v4 only creates those classes when the matching value exists, so it skipped them without any error. The cards fell back to square corners and no shadow. Only the 10px control and 16px card corners had been defined.

**Fix:** I added the two missing values to `app/globals.css`, using the numbers from DESIGN.md:

```css
--radius-hero: 24px;
--shadow-card: 0 1px 2px rgb(0 0 0 / 0.06), 0 4px 16px rgb(0 0 0 / 0.06);
```

The same change also fixes three places that had the same problem:
- the not found page's main card (`app/not-found.tsx`), which DESIGN.md also lists as a hero card;
- the loading placeholder (`app/loading.tsx`), which was also square;
- the setup form card (`app/setup/form.tsx`), which had no shadow.

The page files didn't need any changes.
