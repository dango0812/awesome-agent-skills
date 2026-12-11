# Accessibility by framework

Fix patterns for React and Next.js, Vue, Angular, Svelte and plain HTML, with the libraries and lint rules each one offers.

Keywords: react accessibility, next.js accessibility, vue accessibility, angular cdk a11y, svelte a11y, liveannouncer, focustrap, route announcer, jsx-a11y, radix, react aria, headless ui, sr-only, forced-colors, prefers-reduced-motion, 리액트 접근성, 뷰 접근성, 앵귤러 접근성, 프레임워크 접근성

## Shared rules for every framework

1. Render the native element. Every framework lets you output `button`, `a`, `label` and `dialog`.
2. Keep `id` values unique per instance. Use `useId` in React, a counter or `useId` in Vue 3.5 and later, and generated ids in Angular and Svelte, so `for`, `aria-labelledby` and `aria-describedby` point at the right element when a component renders twice.
3. After state changes that move content, manage focus on purpose and announce through a live region that already exists.
4. Update the document title on each route.
5. Lint for accessibility in the editor and in CI.

## React and Next.js

Images.

```jsx
<img src="/hero.jpg" alt="Team planning around a whiteboard" />
<Image src="/hero.jpg" width={800} height={400} alt="Team planning around a whiteboard" /> {/* next/image requires alt */}
<img src="/divider.svg" alt="" />  {/* decorative */}
```

Labels. In JSX the attribute is `htmlFor`.

```jsx
<label htmlFor={emailId}>Email</label>
<input id={emailId} type="email" autoComplete="email" />
```

Actions and navigation.

```tsx
<Link href="/destination">View order</Link>               {/* navigation */}
<button type="button" onClick={handleClick}>Archive</button> {/* action */}
```

Announce changes with a region that is mounted once.

```tsx
const [message, setMessage] = useState('');
const addItem = (item) => { setItems((xs) => [...xs, item]); setMessage(`${item.name} added to list`); };
return (<>
  <div role="status" className="sr-only">{message}</div>
  {/* list */}
</>);
```

Route announcements. Next.js ships a route announcer in both the Pages Router and the App Router that reads the new page title, so first check it works with your titles before adding one. In a plain React router app, add one yourself.

```tsx
function RouteAnnouncer() {
  const location = useLocation();
  const [text, setText] = useState('');
  useEffect(() => { setText(`Navigated to ${document.title}`); }, [location.pathname]);
  return <div role="status" aria-live="polite" className="sr-only">{text}</div>;
}
```

Titles and language in Next.js App Router.

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
// app/page.tsx
export const metadata = { title: 'Orders | Acme', description: 'Your recent orders.' };
```

Headings are real headings. `<div className="text-4xl">Welcome</div>` must be `<h1 className="text-4xl">Welcome</h1>`.

Modal focus in React. Prefer the native `dialog` with `showModal()`, or a library dialog. A hand written version needs these parts.

```tsx
function Modal({ open, onClose, title, children }) {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef<Element | null>(null);
  useEffect(() => {
    if (!open) return;
    previous.current = document.activeElement;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); (previous.current as HTMLElement | null)?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-title">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close dialog">×</button>
        {children}
      </div>
    </div>
  );
}
```

Add a Tab wrap or `inert` on the rest of the app, as shown in [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md). Do not put `aria-hidden="true"` on the overlay that contains the dialog, since that hides the dialog too.

Error boundaries render a message in `role="alert"` with a heading and a way to recover.

Libraries that implement the authoring patterns well are Radix UI primitives, React Aria (hooks and components), Headless UI, Ariakit and Reach. Lint with `eslint-plugin-jsx-a11y`. Test with Testing Library role queries and `jest-axe` or `vitest-axe`.

## Vue 3

```vue
<template>
  <div role="status" class="sr-only">{{ announcement }}</div>
  <button type="button" @click="search">Search</button>
  <ul v-if="results.length"><li v-for="r in results" :key="r.id">{{ r.name }}</li></ul>
</template>
<script setup>
import { ref } from 'vue';
const results = ref([]);
const announcement = ref('');
async function search() {
  results.value = await fetchResults();
  announcement.value = `${results.value.length} results found`;
}
</script>
```

Focus a field that appears after a click.

```vue
<script setup>
import { ref, watch, nextTick } from 'vue';
const showForm = ref(false);
const nameInput = ref(null);
watch(showForm, async (open) => { if (open) { await nextTick(); nameInput.value?.focus(); } });
</script>
```

Route titles and announcements.

```ts
router.afterEach((to) => {
  const title = to.meta.title ?? 'Page';
  document.title = `${title} | My App`;
  const el = document.getElementById('route-announcer');
  if (el) el.textContent = `Navigated to ${title}`;
});
```

With `<div id="route-announcer" role="status" aria-atomic="true" class="sr-only"></div>` in `App.vue`.

A login form done right has a `label` per field, `type="email"` with `autocomplete="email"`, `autocomplete="current-password"`, `required`, `aria-invalid` and `aria-describedby` set only when there is an error, errors rendered in elements that are announced, and a real `button type="submit"` with `@submit.prevent` on the form.

Tools are `eslint-plugin-vuejs-accessibility`, `@headlessui/vue`, Radix Vue (now Reka UI), and route announcer packages.

## Angular

The CDK accessibility module gives `LiveAnnouncer`, `FocusTrap` and the `cdkTrapFocus` directive, `FocusMonitor` (tells keyboard from mouse focus), and `ListKeyManager` classes for roving focus.

```ts
import { LiveAnnouncer, FocusTrapFactory } from '@angular/cdk/a11y';

export class CartComponent {
  constructor(private live: LiveAnnouncer, private traps: FocusTrapFactory) {}
  add(item: Item) { this.items.push(item); this.live.announce(`${item.name} added`); }
  open(el: HTMLElement) { this.traps.create(el).focusInitialElement(); }
}
```

```html
<div cdkTrapFocus cdkTrapFocusAutoCapture role="dialog" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Edit profile</h2>
</div>

<label for="email">Email address</label>
<input id="email" [formControl]="email"
  [attr.aria-invalid]="email.invalid && email.touched"
  [attr.aria-describedby]="email.invalid && email.touched ? 'email-error' : null" />
<div id="email-error" *ngIf="email.invalid && email.touched" role="alert">Enter a valid email address.</div>
```

A custom tabs component needs `role="tablist"` with a name, `button role="tab"` with `[attr.aria-selected]`, `[attr.aria-controls]`, a roving `[attr.tabindex]`, a keydown handler for Left, Right, Home and End that moves focus, and a `role="tabpanel"` with `aria-labelledby`. A custom dropdown needs the combobox and listbox pattern. Angular Material components already implement these. Lint templates with the Angular ESLint accessibility rules.

## Svelte and SvelteKit

The compiler warns about missing alt, click handlers on non interactive elements without key handlers, and invalid ARIA. Do not silence those warnings; fix them.

```svelte
<h3>
  <button aria-expanded={open === i} aria-controls="panel-{i}" id="header-{i}" on:click={() => toggle(i)}>
    {item.title}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
  </button>
</h3>
<div id="panel-{i}" role="region" aria-labelledby="header-{i}" hidden={open !== i}>{item.body}</div>
```

Page titles go in `<svelte:head><title>Dashboard | App</title></svelte:head>`. SvelteKit announces route changes using the page title, so every page needs one.

For toasts that are both visible and announced, render the message once inside a live region, or render a visual copy with `aria-hidden="true"` and a separate `sr-only` live copy, never two live copies.

In Svelte 5 the event syntax is `onclick={...}` rather than `on:click`. The accessibility rules are the same.

## Plain HTML skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Specific page title | Site</title>
</head>
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <header>
    <nav aria-label="Main">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about" aria-current="page">About</a></li>
      </ul>
    </nav>
  </header>
  <main id="main" tabindex="-1">
    <h1>Page heading</h1>
  </main>
  <footer>...</footer>
</body>
</html>
```

Never add `maximum-scale=1` or `user-scalable=no` to the viewport tag. It blocks zoom.

Accessible data table.

```html
<table>
  <caption>Team members and their roles</caption>
  <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Role</th></tr></thead>
  <tbody><tr><th scope="row">Alice</th><td>alice@example.com</td><td>Admin</td></tr></tbody>
</table>
```

## CSS patterns for every stack

```css
:focus-visible { outline: 2px solid #005fcc; outline-offset: 2px; }
@media (forced-colors: active) { :focus-visible { outline: 2px solid CanvasText; } }

/* Reduce motion for users who ask. Keep essential feedback, drop large movement. */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

The global reduce rule is a safety net. Better still, write motion inside `@media (prefers-reduced-motion: no-preference)` so it is opt in, and swap large movement for a fade rather than nothing where the motion carries meaning. See [motion-principles.md](motion-principles.md).

Tailwind focus styles. `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`.

Target size for touch.

```css
button, a, input, select, textarea { min-height: 24px; min-width: 24px; }
@media (pointer: coarse) { button, [role="button"], input[type="checkbox"], input[type="radio"] { min-height: 44px; min-width: 44px; } }
```

Inline text links are exempt from 2.5.8, so do not apply the min height rule to links inside paragraphs if it breaks line spacing.

## Related

- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus management, the patterns these snippets implement.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria, the roles and states behind each widget.
- [accessibility-testing-and-audit.md](accessibility-testing-and-audit.md), lint rules, how to test these in CI.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), react, building accessible compound components.
- [frontend-engineering.md](frontend-engineering.md), framework choice, component structure across stacks.
- [forms.md](forms.md), forms, the full form pattern.
