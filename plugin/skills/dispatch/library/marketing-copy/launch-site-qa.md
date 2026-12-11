# Site launch QA

Check a new site, redesign, platform migration or large new section before, at and after the switch, so the launch is not quietly broken by forms, tracking, indexing, redirects or speed.

Keywords: site launch, website launch checklist, redesign launch, site migration, go live checklist, noindex, redirects, form testing, conversion tracking test, rollback, dns ttl, open graph, 사이트 런칭, 웹사이트 오픈 체크리스트, 리뉴얼, 사이트 이전, 리디렉션, 폼 테스트

Product launches fail quietly when the site under them breaks, and most of these failures cannot be seen from the homepage. Run three passes: before the switch, at the switch, and for two weeks after. Search-specific depth is in the `seo` card ([../seo/migrations-and-redesigns.md](../seo/migrations-and-redesigns.md)).

## Before the switch

Content and links
- Every planned page exists with final copy. No placeholder text, "TBD" or test prices.
- Crawl the staging site for broken internal links and missing images.
- Privacy, terms and cookie pages are present and current.
- Contact details, prices and plan names match what sales and support say.

Forms and conversions
- Submit every form with a test entry and confirm it reaches the inbox, CRM or tool it should.
- Confirmation messages and redirects work, and spam protection does not block real people.
- Conversion tracking fires on the confirmed submission, not the button click ([tracking-conversion-setup.md](tracking-conversion-setup.md)).
- Analytics is installed once on every page, with internal traffic filtered.
- The consent banner works and tags respect the choice.

Search
- Every page has its own title, meta description and one main heading.
- Canonical tags point to the production domain, not staging.
- Staging is noindex or password-protected, and production is not. Shipping the staging noindex is the most common launch-day search failure.
- robots.txt allows the pages you want indexed, and the XML sitemap lists production URLs.
- Structured data validates (Google's Rich Results Test for Google features, the Schema Markup Validator for the rest).
- For a migration, the redirect map is loaded and tested on a sample of old URLs ([../seo/site-architecture.md](../seo/site-architecture.md)).

Speed and access
- Core Web Vitals are acceptable on key templates on mobile ([../seo/speed-and-core-web-vitals.md](../seo/speed-and-core-web-vitals.md)).
- Pages work on phones, in Safari and inside in-app browsers (LinkedIn, Instagram, Facebook).
- Images have alt text, forms have labels and the keyboard works.
- Open Graph titles and images render when the link is shared.

Rollback
- You know how to roll back on this platform and someone has done it once. Hosting platforms that deploy from git usually let you promote a previous deployment; site builders restore a backup; a WordPress site restores from a backup plugin or a host snapshot. Some tools publish straight to production with no staging step, so preview before publishing.
- If DNS changes, lower the record's TTL a day ahead so the switch spreads quickly.

## At the switch

- Deploy redirects at the same moment as the new site.
- HTTPS works on every hostname (www and the bare domain), and one redirects to the other.
- Load the top ten pages by traffic and check content, title, canonical and a 200 status.
- Submit one real form and confirm it arrives everywhere it should.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- Check again that production is not noindex.

## The first two weeks

- Watch coverage and 404 errors in Search Console daily for a week, then weekly, and add missing redirects as they show up.
- Compare traffic and conversions with the same period before, page by page, not just in total.
- Confirm conversions arrive in each ad platform at the expected rate ([tracking-discrepancies-and-audit.md](tracking-discrepancies-and-audit.md)).
- Fix internal links that still point at redirected URLs.
- Collect bugs from the team and customers and decide what is urgent.

## Related

- [launch-strategy.md](launch-strategy.md), launch checklist, the marketing side of the launch.
- [launch-week.md](launch-week.md), go live, the launch-day run sheet.
- [tracking-conversion-setup.md](tracking-conversion-setup.md), conversion tracking test, firing on the confirmed event.
- [cro-forms.md](cro-forms.md), form testing, forms that convert.
- [../seo/migrations-and-redesigns.md](../seo/migrations-and-redesigns.md), site migration, redirects and recovery.
- [../ui-quality/browser-qa-of-ui.md](../ui-quality/browser-qa-of-ui.md), website launch checklist, cross-browser checks.
