# Landing pages, the interface build

How to build a page whose job is to get one action from a visitor (landing, pricing, waitlist, campaign, comparison) so the structure, components, states, motion and speed all serve that one action.

Keywords: landing page, persuade page, marketing page, hero section, above the fold, first viewport, primary cta, pricing table, faq accordion, testimonials, logo bar, sticky cta, one-pager, page archetype, risk reversal, conversion, waitlist page, 랜딩페이지, 랜딩 페이지 제작, 히어로 섹션, 첫 화면, 가격표, 자주 묻는 질문, 전환, 원페이지

## Who does what

Landing pages sit between two cards. The words, the intake about product and audience, where proof goes, honest urgency and what to test first are marketing work, in [../marketing-copy/copy-landing-pages.md](../marketing-copy/copy-landing-pages.md). Section variants, the showcase one-pager, its palette and motion numbers are in [../marketing-copy/copy-landing-build.md](../marketing-copy/copy-landing-build.md). This file is the interface side: structure, components, states, motion, accessibility and speed. Read the copy file first; layout follows the argument.

## Frame it

One offer, one audience, one primary action. Write the first line of the build spec as `Surface: Persuade` (a page that exists to get an action) or `Surface: other`. For other surfaces skip to the craft rules in [html-css-craft.md](html-css-craft.md), which apply to every page.

When the brief does not settle them, ask at most three questions: the primary action, the traffic source, and whether there is a published page or design reference to follow. Put everything else in one line starting `Assumed:` that the owner can correct later.

- The conversion and the offer, exactly what the visitor gets.
- Who it is for, the problem they came with, their top three objections, and what they already know.
- The proof the owner can supply (named customers, attributed quotes, real numbers) and the risk terms the business really offers.

In a headless run, take the assumptions, write them in that line and in the report, and build.

## Pick an archetype

| Archetype | Pick when | Shape |
|---|---|---|
| Classic hero and sections (default) | The product reads from one screenshot | Hero, proof, benefits, how it works, FAQ, final action |
| Long form story | The visitor needs educating, or is skeptical | Problem, solution, benefits, proof, objections answered in depth, final action |
| Minimal conversion | High intent traffic or a small offer | Hero with the form or button, a little proof, nothing else |
| Comparison | People search "X versus Y" | The comparison leads, then proof and the action |

If the owner already chose an archetype on a design board, take it and its section outline as given. Do not re-pick it.

## The first viewport

Check it at 375 by 667 pixels and on desktop. Inside the first screen:

1. A headline that names the outcome and the audience. Draft two or three in the product's voice and keep the most specific. A pattern such as "outcome without pain" is a test to try, not a template to fill.
2. One sentence on how.
3. One primary call to action. Nothing else above the fold competes with it.
4. One proof signal, only when real proof exists: named logos or one attributed quote. A row of big round metrics ("10k+ users") is a template tell, not proof.
5. One product visual showing the product in use, not a stock photo.

## Below the fold

Choose modules and their order from the archetype and the objections. The long form menu:

- Problem, then solution.
- Three to five benefits, each specific ("Cut weekly reporting from 4 hours to 15 minutes", never "save time").
- How it works, in three steps.
- Proof, placed beside the claim it supports.
- An FAQ of six to twelve real objections. A high friction offer moves the FAQ up.
- The risk reversal the business actually offers (free plan, trial, no card, cancel anytime, refund). Never an invented one.
- A final call to action identical to the top one.

A minimal page stays minimal. A comparison page leads with the comparison.

A page reached from an ad repeats the ad's promise and tone in the hero, or the visitor thinks they landed in the wrong place.

## The primary action must work

The call to action has a real destination, a supplied `URL` or form endpoint, and every state is built.

| State | What the visitor sees |
|---|---|
| Invalid | An inline error next to the field, with their input kept |
| Pending | The control disabled so it cannot submit twice, with progress announced through a polite live region |
| Failure | What happened, the input kept, and a way to retry |
| Success | What happens next ("Check your inbox for the link") |

With no backend yet, simulate the states, say so in a code comment and in the report, and list the endpoint as something the page cannot own. Form details are in [forms.md](forms.md).

## Section components

- Hero. One structure; change layout, background and image position for the variants (centered, split, background image or video, minimal). A background video is muted, has a poster image, a pause control and stops under reduced motion.
- Features or benefits. A grid or alternating rows. Every image has `width` and `height` so nothing shifts. More than six items stop being scannable.
- Pricing. Each plan has a name, a price, a one line description, a feature list, a button, and a flag for the recommended plan. Mark the recommended plan with a text label ("Most popular") as well as a stronger border, not by color alone. A plan without a price shows "Custom" or "Contact sales". A monthly and annual toggle is a pair of radio buttons or a labeled switch, and the prices it changes are text, not images. A feature comparison below the plans is a real `<table>`. Put a guarantee and a testimonial near the plan buttons.
- FAQ. Use `<details>` and `<summary>`, or disclosure buttons with `aria-expanded`. Giving the `<details>` elements the same `name` attribute makes an accordion where opening one closes the others, in current browsers. Every answer is visible text in the page. FAQ structured data is search work, see [../seo/structured-data.md](../seo/structured-data.md).
- Testimonials. Only real ones, with name, role, company and a specific quote. A grid of three reads better than a carousel. If you must use a carousel, no autoplay (or a visible pause), previous and next buttons with names, and each slide labeled with its position ("2 of 5").
- Logo bar. Five to seven logos the business has permission to show, each with the company name as `alt`. Gray logos are fine if they still pass 3 to 1 against the background as graphics.
- Final call to action. The same action as the top, with the true risk reducers right under it.
- Footer. Navigation, legal links (privacy and terms at supplied addresses), contact.

Never invent testimonials, customer names, logos, results, uptime figures, prices or guarantees. When proof is missing, leave the slot out or mark it `[Needs proof: what is missing]` in the warning color so it cannot ship by accident. The full content rules are in [design-audit-checklist.md](design-audit-checklist.md).

## Mobile

- The call to action is visible without scrolling at 375 pixels wide.
- Buttons sit where a thumb reaches and are at least 44 by 44 pixels, with space between targets.
- A sticky action bar can follow the scroll on long pages. It must not cover focused elements (WCAG 2.4.11), it respects `env(safe-area-inset-bottom)`, and it hides when the page's own form is on screen.
- Secondary detail folds into accordions.
- Base text is at least 16 pixels and nothing scrolls sideways.

## Motion on a persuasion page

Motion supports the argument or it goes. These numbers are for page sections; general timing and easing are in [motion-principles.md](motion-principles.md) and scroll-driven effects in [scroll-and-cinematic-effects.md](scroll-and-cinematic-effects.md).

- Content is visible by default. Script adds the hidden start state only after it has set up its observer, by putting a class on `<html>`. If the script fails or a crawler reads the page, everything shows, and the call to action never waits for an animation.
- Reveal with `IntersectionObserver` (threshold 0, a bottom root margin of about minus 20 percent, once), never a raw scroll listener. Anything that must follow the scroll reads it inside `requestAnimationFrame`.
- Stagger in reading order inside one section, about 30 to 80 milliseconds apart, never across the whole page.
- A bar in a chart fills with a `clip-path` wipe over about 0.7 to 1.1 seconds.
- Loops pause when off screen.
- Full height sections use `min-height: 100dvh`, not `100vh`.
- Under `prefers-reduced-motion: reduce`, nothing moves or scales; opacity and color changes may stay.

```html
<!-- at the end of <body>, after the sections it observes -->
<script>
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    document.documentElement.classList.add('motion-ready'); // only now does CSS hide the start state
  }
</script>
<style>
  .motion-ready [data-reveal] { opacity: 0; transform: translateY(16px); }
  .motion-ready [data-reveal].is-in { opacity: 1; transform: none; transition: opacity .5s cubic-bezier(0.16, 1, 0.3, 1), transform .5s cubic-bezier(0.16, 1, 0.3, 1); }
</style>
```

One source hides elements with its animation library before the entrance timeline runs, to avoid a flash of the final state. That works only while the script loads; this file keeps the visible-by-default rule because a failed script then costs an animation, not the page.

## Build approach

- If the product has a site, a design system and a framework, build the page there, with the house components. The page then shares navigation, analytics and search setup.
- A standalone showcase or campaign page can be one self-contained HTML file. The contract for that is in [single-file-html-and-artifacts.md](single-file-html-and-artifacts.md).
- Build one section at a time, top down, and make later refinements to one section at a time.

## Search and sharing

Record the indexing decision. An ad-only or time-bound page gets `<meta name="robots" content="noindex">`. An indexed page gets a real title and description, one `<h1>`, and its FAQ as `FAQPage` structured data. Since August 2023 Google shows FAQ rich results only for a small set of well-known government and health sites, so the markup is for correctness and other consumers, not a promised search snippet. A page meant for sharing gets Open Graph tags with an absolute image address. Search work in depth is in [../seo/on-page.md](../seo/on-page.md).

## Speed

Google's "good" thresholds, at the 75th percentile of real visits, are Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds (it replaced First Input Delay in March 2024) and Cumulative Layout Shift of 0.1 or less. A static landing page can aim tighter, such as a largest paint near one second and under about 100 KB of script.

- Load the hero image eagerly with `fetchpriority="high"`, at the size it is displayed, in a modern format with `srcset`.
- Give every image and embed its dimensions.
- Use `font-display: swap`, and keep third party scripts to the minimum the owner asked for.
- Serve the page static or pre-rendered where the stack allows. Time to first byte counts as good at 0.8 seconds or less in Google's guidance; a static page from a CDN can aim near 200 milliseconds.

Measuring is in [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md) and [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md).

## Before it can ship

List, in the report, everything the page depends on but cannot own: legal page addresses, the form endpoint, the sharing image, the indexing decision, analytics and cookie consent where the jurisdiction requires it. List every `[Needs proof]` marker still open, and every claim you changed because it could not be backed. None of these may be quietly filled in.

## Check

1. The first viewport at 375 pixels shows the headline, one action and, if real, one proof signal.
2. The primary action works in all four states.
3. Every claim, name, logo and number came from the owner or is marked as needing proof.
4. Recommended plans, active toggles and states are marked by text, not color alone.
5. Content shows with script off, and motion respects reduced motion.
6. Images have dimensions, the hero loads first, and nothing shifts.
7. Keyboard, focus, contrast and 200 percent zoom pass.
8. The page was opened and looked at, at phone and desktop widths.

## Related

- [../marketing-copy/copy-landing-pages.md](../marketing-copy/copy-landing-pages.md), landing page, the copy, intake, proof and testing method.
- [../marketing-copy/copy-landing-build.md](../marketing-copy/copy-landing-build.md), landing page build, section variants, styles and the showcase one-pager.
- [design-audit-checklist.md](design-audit-checklist.md), persuade checks, the craft audit and content rules for persuasion pages.
- [single-file-html-and-artifacts.md](single-file-html-and-artifacts.md), one-pager, the self-contained HTML contract.
- [forms.md](forms.md), signup form, the form behind the call to action.
- [motion-principles.md](motion-principles.md), scroll animation, motion timing and reduced motion.
- [generic-ui-and-ai-slop.md](generic-ui-and-ai-slop.md), generic hero, template layouts to avoid.
- [../seo/on-page.md](../seo/on-page.md), meta tags, titles, descriptions and on-page search work.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), core web vitals, budgets and measurement.
