# Navigation and information architecture

How to organize a product's content so people can find it, and how to build the navigation, menus, tabs, breadcrumbs, search and URLs that tell them where they are and where they can go.

Keywords: information architecture, ia, navigation, nav bar, sidebar, menu, mega menu, tabs, breadcrumbs, table of contents, scrollspy, aria-current, deep link, url state, query params, search, wayfinding, trunk test, card sorting, tree testing, 정보 구조, 내비게이션, 메뉴, 탭, 브레드크럼, 목차, 사이트 구조, 딥링크

## Wayfinding comes first

People on the web have no sense of scale, direction or location. Every page must answer these questions at a glance.

- What site or product is this?
- What page am I on?
- What are the major sections?
- What are my options at this level?
- Where am I in the structure?
- How can I search?

The trunk test makes this concrete. Look at any page as if you had just landed on it from a search, and cover the content. If the navigation alone does not answer the questions above, it has failed. Running the test as part of a review is described in [design-audit-checklist.md](design-audit-checklist.md) and [design-review-live-audit.md](design-review-live-audit.md).

Keep the conventions people already know. Logo at the top left (top right in right to left layouts) linking home, main navigation across the top or down the left, search shown as a field or a magnifier icon in the header, the current section marked. Innovate on navigation only when you know you have a better idea. Clarity beats consistency, and convention beats cleverness.

## Information architecture

Information architecture is the structure behind the navigation: what content exists, how it is grouped, and what each group is called.

1. Inventory. List every page, object and task the product has, with who uses it and how often.
2. Group by the user's tasks and mental model, not by the org chart or the database schema. "Billing" beats "Finance team tools".
3. Name groups with the users' own words. Mine support tickets, search logs and interview notes. Test labels before shipping them.
4. Prefer broad and shallow over narrow and deep, as long as each level stays scannable. Three clear clicks beat one click that needs thought.
5. Give every object one home, and link to it from wherever else it is needed, instead of duplicating it.
6. Write it down as a sitemap or a tree, with the top level fitting in a single nav bar.

Two cheap studies check the structure. Card sorting, where users group content cards into piles and name them, shows their mental model (open sort) or tests yours (closed sort). Tree testing, where users find items in a text-only version of your tree, shows whether labels and grouping work before any visual design. Planning and running these studies is in [../research/usability-testing.md](../research/usability-testing.md) and [ux-research-and-usability.md](ux-research-and-usability.md).

## Navigation patterns

| Pattern | Use for | Watch for |
|---|---|---|
| Top bar | Up to about seven top sections on desktop | Collapses on narrow screens; leave room for longer translations |
| Side navigation | Apps with many sections or two levels | Mark the current item; let it collapse; keep it scrollable on short screens |
| Bottom tab bar | Three to five primary destinations in a mobile app | Labels under icons; the active tab marked by more than color |
| Drawer or hamburger menu | Secondary items on small screens | It hides everything inside it. Keep the most used destinations visible |
| Tabs | Switching between views of the same object on one page | Not for moving between unrelated pages |
| Breadcrumbs | Deep hierarchies such as catalogs, docs and file trees | Show the hierarchy, not the browsing history |
| Mega menu | Large sites with many second level pages | Open on click or with a hover delay, close on Escape, work with the keyboard |
| Command palette | Power users moving fast across a large app | A complement to visible navigation, never the only way |
| In-page table of contents | Long documents and settings pages | Mark the current section as the reader scrolls |
| Footer navigation | Secondary links, legal, help, contact | Not a dumping ground for the main navigation |

On mobile the same rules apply with higher stakes. Put what people need in a hurry close at hand, within thumb reach, and everything else a few taps away on an obvious path. Never rely on hover to reveal navigation; touch screens have none.

## Marking where the user is

- The link to the current page carries `aria-current="page"` and a visible style that is more than a color change (weight, an underline bar, a background).
- Links to sections within the same page do not get `aria-current="page"`. In a table of contents that follows scrolling, the current entry gets `aria-current="location"`.
- In a multi-step flow, the current step gets `aria-current="step"`.
- The page `<title>` names the page first and the site second ("Invoices, Acme Books"), since tabs truncate from the end (WCAG 2.4.2 Page Titled).
- The `<h1>` matches what the navigation called the page.

## Breadcrumbs

```html
<nav aria-label="Breadcrumb">
  <ol class="breadcrumb">
    <li><a href="/docs">Docs</a></li>
    <li><a href="/docs/billing">Billing</a></li>
    <li><a href="/docs/billing/refunds" aria-current="page">Refunds</a></li>
  </ol>
</nav>
```

- An ordered list inside a labeled `<nav>`, so the position is announced.
- Draw the separators with CSS (`::before` content or a border), so screen readers do not read "slash" between every item.
- The last item is the current page, marked with `aria-current="page"` or shown as plain text.
- Breadcrumbs reflect where the page sits in the hierarchy, even when the user arrived from search.

## Menus and disclosure navigation

- For site navigation with submenus, use a button with `aria-expanded` that shows and hides a list of links. The `role="menu"` pattern is for application menus like a context menu, and it brings keyboard rules (arrow keys, no Tab between items) that surprise users of ordinary links.
- Open on click or tap. If submenus also open on hover, add a short delay and keep them open while the pointer travels to them.
- Escape closes the open menu and returns focus to its button. A click outside closes it too.
- Keep the menu inside the viewport on narrow screens and in right to left layouts.
- Details of keyboard behavior for menus, menubuttons and comboboxes are in [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md) and [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md).

## Tabs or links

Decide first whether you have tabs or navigation.

- If each "tab" is its own page with its own address, it is navigation. Use links in a `<nav>`, with `aria-current="page"` on the current one, styled like tabs if you like.
- If the tabs switch panels within one page, use the tabs pattern: `role="tablist"`, `role="tab"` with `aria-selected` and `aria-controls`, and `role="tabpanel"`. Arrow keys move between tabs, Tab moves into the panel.
- Either way, the selected tab is reflected in the `URL` (a path or a query parameter), so reload and shared links open the same tab.

## The URL holds the state

The address is part of the interface. People bookmark it, share it, reload it and press back.

- Put view state in the `URL`: filters, sort, search query, current tab, page number, expanded panels and the selected item. If a piece of state is held in component memory but a user would want to share or return to it, it belongs in the address. In React, libraries such as `nuqs` keep query parameters and state in sync; frameworks offer `useSearchParams` or the equivalent.
- Use a history entry for each discrete navigation (`pushState` or the router's push), and replace the entry for rapid changes such as typing in a filter box (`replaceState`), so back does not step through every keystroke.
- Restore the scroll position when the user comes back to a list.
- Every navigation is a real link: `<a href>` or the framework's link component. That keeps open in new tab, Ctrl or Cmd click, middle click, copy link address and the status bar preview working. A `<div onClick>` that calls `router.push` breaks all of them.
- Every link goes somewhere real. No `href="#"` and no made up paths. A control with nowhere to go yet renders disabled with its reason.
- A wrong or old address lands on a designed not found page with search and a way back, not a blank screen.
- Clean, readable paths (`/invoices/2026-03`) help people and search. Address design for search engines is in [../seo/url-design.md](../seo/url-design.md).

## Route changes in single page apps

A full page load resets focus and announces the new title. A client side route change does neither unless you do it.

1. Update `document.title` for the new page.
2. Move focus to the new page's `<h1>` (with `tabindex="-1"`) or to `<main>`, so keyboard and screen reader users start at the new content.
3. Scroll to the top on forward navigation, and restore the previous position on back.
4. If focus cannot move, announce the new page through a polite live region.

Frameworks differ here. Next.js App Router announces route changes on its own; check what yours does before adding a second announcement.

## Skip links and landmarks

- A "Skip to content" link is the first focusable element, hidden until it receives focus, pointing at the `id` of `<main>` (WCAG 2.4.1 Bypass Blocks).
- Use landmarks: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, and `<search>` around a search form. When a page has several `<nav>` elements, give each an `aria-label` ("Main", "Breadcrumb", "Pagination").
- Navigation that repeats across pages stays in the same order (WCAG 3.2.3 Consistent Navigation), and help links such as contact or chat stay in the same place (WCAG 3.2.6 Consistent Help).
- Offer more than one way to reach a page, such as navigation plus search or a sitemap (WCAG 2.4.5 Multiple Ways).

## Long pages and documents

A long document (a spec, a report, docs, a settings page) needs its own navigation. Choose the table of contents by length.

| Behavior | Use when | Detail |
|---|---|---|
| Sticky sidebar | Longer than about 800 words, or four or more main sections, read on desktop | Two column grid, the contents list sticks near the top, and on narrow screens it moves to the top of the page |
| Collapsible at the top | Short but with more than three sections, or mobile first | A `<details open>` block at the top that the reader can fold away |
| Inline | The document's own opening list already is the navigation | No separate contents list |
| None | Short, single section pieces | Nothing extra |

Build details.

- Every heading level that appears in the contents gets an `id`, so deep links work. Cap the contents at the third heading level; deeper lists become noise.
- Give anchored headings `scroll-margin-top` equal to the sticky header's height, so a jump does not hide the heading under it.
- Smooth scrolling on contents clicks keeps the reader's sense of place, but only when the user has not asked for reduced motion.
- Mark the current section as the reader scrolls (scrollspy).

```js
const links = new Map([...document.querySelectorAll('nav.toc a[href^="#"]')]
  .map((a) => [a.getAttribute('href').slice(1), a]));
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach((a) => a.removeAttribute('aria-current'));
    links.get(entry.target.id)?.setAttribute('aria-current', 'location');
  }
}, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
links.forEach((_, id) => { const h = document.getElementById(id); if (h) observer.observe(h); });
```

The root margin shrinks the observed area to a band from 20 to 30 percent down the viewport, so a heading becomes current when it reaches the upper middle of the screen, where people read, not the very top edge. Style the current link with the attribute selector `nav.toc a[aria-current="location"]`, which keeps the visual state and the announced state in sync.

- A search box that filters which sections are shown (rather than jumping to the first match) lets readers see which parts matched. Escape clears it.

## Search

- Put search where people expect it, in the header, as a visible field on desktop when search is a main way in.
- Wrap it in `<search>` (or `role="search"`), use `type="search"`, and give it a label even if it is visually hidden.
- Enter submits. The query goes in the `URL` (`?q=`), so results can be reloaded and shared, and the field is filled from the `URL` on load.
- Results show the query and the count ("12 results for 'refund'"). Each result goes to its detail page.
- Treat the query as text everywhere. Special characters and markup in a query must never run as code.
- No results is an empty state with the query, spelling suggestions or related terms if you have them, and a way to broaden the search.
- Suggestions as you type follow the combobox pattern, with arrow keys, Enter and Escape.
- Recent searches help repeat use; let people clear them.

## Check

1. The trunk test passes on every main page.
2. The current page, section, step or location is marked in code and visibly.
3. Every navigation is a real link, and every link has a real destination.
4. Filters, sort, tabs, page and search query survive reload and back.
5. Client side route changes update the title and move focus.
6. Skip link, landmarks and labeled `<nav>` elements are present.
7. Navigation works with the keyboard, on touch, at 320 pixels wide, and in right to left layouts if the product ships them.

## Related

- [design-audit-checklist.md](design-audit-checklist.md), trunk test, the navigation checks in a design audit.
- [data-display-and-tables.md](data-display-and-tables.md), pagination, filters, sorting and paging of data views.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus management, skip links, menus, tabs and route change focus.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), aria-current, landmarks and widget roles.
- [responsive-design.md](responsive-design.md), mobile navigation, navigation that adapts to small screens.
- [ux-research-and-usability.md](ux-research-and-usability.md), card sorting, research methods for testing structure and labels.
- [../seo/site-architecture.md](../seo/site-architecture.md), site structure, how structure and depth look to search engines.
- [../seo/navigation-and-internal-links.md](../seo/navigation-and-internal-links.md), internal links, navigation links for search.
- [../research/usability-testing.md](../research/usability-testing.md), tree testing, running usability studies.
