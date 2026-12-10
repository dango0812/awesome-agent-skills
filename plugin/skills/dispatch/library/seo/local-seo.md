# Local SEO

How to diagnose and improve visibility for businesses that serve people in a place: the business model, how local ranking works, the website's local pages and markup, measurement, and an audit with a scored report. The business profile and maps work is in its own file, as are reviews and citations.

Keywords: local seo, local search, local pack, map pack, near me, service area business, sab, brick and mortar, location pages, service area pages, nap, localbusiness schema, multi-location, doorway pages, local ranking factors, relevance distance prominence, 지역 SEO, 로컬 SEO, 지도 검색, 내 주변, 지역 페이지, 매장 페이지, 상호 주소 전화번호, 다지점, 지역 비즈니스

## When to open this file

For any business customers visit or that travels to customers: shops, clinics, restaurants, trades, law firms, agencies with offices. Profile fields, maps tracking and cross-platform listings are in [google-business-profile-and-maps.md](google-business-profile-and-maps.md); reviews, citations and local links in [local-reviews-and-citations.md](local-reviews-and-citations.md). An online-only business needs an organic and AI search plan, not a local one.

## Defaults when nobody can be asked

- Business model unclear. Read the page for an address, a map and "visit us" language (storefront), or "we come to you" and "serving" language with no address (service area), and state the reading.
- Industry unclear. Name the two most likely verticals with their evidence and apply only the general checks until confirmed.
- No profile access. Give a provisional plan and list the evidence needed. Never report profile findings you did not see.
- Drafting a plan does not authorise editing a profile, messaging customers or submitting listings. Act only within the access and permission the owner gave.

## Start with the real business

| Model | How to represent it | Common mistake |
|---|---|---|
| Storefront that receives customers | The real address shown, customer-facing hours | Keyword-stuffed name, wrong entrance or pin |
| Service-area business that travels | The real base with the address hidden, a defined service area | A profile or fake address per city, a home address made public |
| Hybrid | The real customer-facing location plus the actual coverage | Claiming unstaffed locations |
| Several locations | Each real, staffed location verified separately, each with its own page | A rented mailbox or a page treated as a location |
| Online only | Organic and AI search, no local profile | Inventing a local presence |

Practitioners, departments and co-located businesses have their own profile rules. Do not merge two real businesses that share an address, and update an existing listing on a move rather than creating a new one. Detail in Google's guidelines for representing a business.

Signals to detect the model from a website: street address in the footer or contact page, an embedded map with directions, "visit us" language (storefront); "serving" or "we come to you" with no street address, `areaServed` without a street address in markup (service area); both (hybrid). Service-area businesses skip map embed and public address checks.

Industry signals: menus, reservations and cuisine (restaurant); insurance, appointments, practitioner titles (healthcare); practice areas, bar admission, case results (legal); estimates, licensed and insured, emergency, service area (home services); listings and agent bios (real estate); inventory, test drives, service department (automotive).

## How local ranking works

Google names three factors: relevance (how well the profile and site match the query), distance (from the searcher or the place named in the query) and prominence (how well known the business is: reviews, links, mentions, articles). Distance depends on where the searcher stands, so one search from the owner's office proves nothing about a city. A bigger declared service area does not make a business nearer. Never promise a top-three spot.

Keep two surfaces apart:

| Surface | Inspect | Evidence to keep |
|---|---|---|
| Map pack and Maps | The profile, its categories, distance, reviews | Query, date, search location, device, profile URL |
| Organic results | Indexing, the matching service or location page, content, links | Query, page URL, Search Console data |

What practitioners report about weights (third-party studies and surveys, not Google statements; treat as direction, not law):

- An annual expert survey of local factors ranks the primary profile category as the strongest single factor and a wrong primary category as the worst negative; keywords in the business name, proximity, verification, being open at search time, rating, review count, extra categories and review recency follow. Dedicated service pages top the list for local organic results. Its latest edition reportedly puts profile signals near a third of map pack weight and reviews near a fifth (unverified).
- One machine-learning study attributed about 55 percent of ranking variance to proximity and about 19 percent to review count (unverified).
- Weighting shifts by query: urgent needs ("emergency plumber near me") lean on proximity, considered choices ("best plastic surgeon") lean on prominence. Typical reach is one to two miles in dense cities and five to ten or more in rural areas (practitioner consensus).
- Reports describe a pattern since 2025 where it is harder to hold both a map pack spot and a top organic spot for the same query, and some advise pointing the profile's website link at the location page rather than the strongest page (unverified).

## Diagnose before prescribing

Work on the constraint the evidence supports, in this order:

1. Wrong, ineligible, duplicate, unverified or suspended profile. Fix that first.
2. Customers cannot contact or reach the business correctly. Fix the facts, hours, links and conversion paths.
3. Relevant demand is not covered. Improve categories, services and useful pages.
4. Weak trust or discovery. Work on reviews, relevant citations and earned local mentions.

Compare like with like: the same queries, places, method and time window. Separate branded from non-branded demand. Label estimates, observations and hypotheses.

## The website's local signals

On-page:

- Title and H1 carry the service and the place for local landing pages, for example `Emergency Plumber in Mapo-gu | Example Plumbing`. Title rules in [on-page.md](on-page.md).
- Name, address and phone as text (not an image) in the footer or contact page, matching the profile. Phone as a click-to-call link (`<a href="tel:+82212345678">`).
- One dedicated page per core service. This is among the strongest local organic signals.
- An embedded map on contact or location pages helps people; it is not a ranking factor. Load it lazily to protect speed.
- A clear call or booking action in the first screen on mobile.
- Internal links in a hub and spoke: home to services and locations, services to the locations that offer them, every key page within about three clicks. Two to five contextual links per 1,000 words is a common guide. See [navigation-and-internal-links.md](navigation-and-internal-links.md).
- Technical basics: mobile layout, HTTPS, passing Core Web Vitals, sitemap submitted to Google and Bing, nothing important blocked, crawlers for AI answers allowed if the owner wants that visibility (see [ai-crawler-access-and-llms-txt.md](ai-crawler-access-and-llms-txt.md)). A single-language, single-country business needs no hreflang.

Location and service-area pages:

- A real location page carries accurate address and contact details, hours, the services offered there, booking or call links, access and parking, staff or location photos and proof, and genuinely local information. Link it from a location index and from the relevant service pages.
- A service-area page says it is a service area: actual coverage, limits, travel or call-out policy, local work examples, and how to enquire. Never show a fake street address or imply a branch.
- Publish a city page only when it adds real local information, evidence or usefulness. The swap test: if you can swap the city name and the page still reads true, it is a doorway page. One honest coverage page may serve a base and two nearby towns.
- Working targets (practitioner consensus, not Google's): well over half the content unique per location page; local photos, area-specific testimonials and local questions. Mention the place naturally; there is no count to hit. Long templated pages padded to a word count do not fix thinness.
- Scale limits: review closely from 30 location pages and stop for justification at 50 (see [content-quality-and-eeat.md](content-quality-and-eeat.md#location-pages-at-scale) and [programmatic-pages.md](programmatic-pages.md)).
- Multi-location URLs: subdirectories such as `/locations/seoul-mapo/`; a store locator that gives each location its own crawlable, server-rendered URL, not only a script-driven map.

Page outlines for service and location pages are in [content-briefs.md](content-briefs.md#page-type-templates).

## Local structured data

Markup is not a ranking factor. It makes facts machine-readable and supports eligibility for local business features. Property tables are in [structured-data-types.md](structured-data-types.md#localbusiness).

- Use the most specific true subtype and a stable `@id` per real location. Match the visible facts.
- Required for Google's local business feature: `name` and a full `address`. A business that cannot publish its address does not meet that requirement; keep its privacy, explain the gap, and never invent an address or rely on `areaServed` alone.
- Recommended: `telephone`, `url`, `geo` with at least five decimals, `openingHoursSpecification`, `priceRange` under 100 characters, `image`.
- `areaServed` is valid vocabulary for service areas (named cities, optionally with `sameAs` to Wikidata), though not in Google's recommended list.
- No self-serving review stars. Do not copy the profile's rating into markup to chase stars; marked-up reviews must be real, visible reviews.

Subtypes by vertical:

| Vertical | Types |
|---|---|
| Food | `Restaurant`, `CafeOrCoffeeShop`, `BarOrPub`, `Bakery`, `FastFoodRestaurant`, `IceCreamShop` (avoid generic `FoodEstablishment`) |
| Health | `MedicalClinic`, `Hospital`, `Dentist`, `Optician`, `Pharmacy`; for a doctor's own page, a `Person` or the newer `IndividualPhysician` with `medicalSpecialty` |
| Legal | `LegalService` for firms, `Person` for lawyers (`Attorney` is marked superseded in schema.org) |
| Home services | `Plumber`, `Electrician`, `HVACBusiness`, `RoofingContractor`, `GeneralContractor`, `HousePainter`, `Locksmith`, `MovingCompany` (avoid generic `HomeAndConstructionBusiness` when one fits) |
| Real estate | `RealEstateAgent` for agents and brokerages (there is no brokerage type) |
| Automotive | `AutoDealer` (sales), `AutoRepair` (service), `AutoPartsStore` (parts), as separate departments |
| Others | `BeautySalon`, `DaySpa`, `ChildCare`, `DryCleaningOrLaundry`, `FinancialService`, `InsuranceAgency`, `HealthClub`, `Hotel`, `PetStore`, `VeterinaryCare`, `TravelAgency`, `Store` subtypes and more |

Industry patterns (vocabulary only; none earns a special Google result):

- Restaurant: `Menu` with `MenuSection` and `MenuItem`, `servesCuisine`, `acceptsReservations`; reservation and order actions are machine-readable only. Google's own direct food ordering checkout ended in 2024.
- Healthcare: practitioner pages with `Person`, `medicalSpecialty`, `hospitalAffiliation`, `hasCredential`, and `sameAs` to the official register entry.
- Legal: `LegalService`, lawyer `Person` pages with `alumniOf` and bar admissions as `hasCredential`, one `Service` per practice area through `makesOffer`.
- Home services: subtype plus `areaServed`, a `Service` per service page linked through `provider`, `hasOfferCatalog`.
- Real estate: `RealEstateAgent`, agent `Person` with `memberOf`, `RealEstateListing` with the home type and an `Offer`, `Event` for open houses.
- Automotive: `AutoDealer` with `Car` items (`vehicleIdentificationNumber`, `mileageFromOdometer`, `fuelType`, `vehicleTransmission`) and `Offer`; the vehicle listing rich result was retired in June 2025, though Merchant Center vehicle feeds continue.

Multi-location pattern: the brand `Organization` on the home page with `@id` `https://example.com/#organization`; each location page a `LocalBusiness` subtype with its own `@id`, address, geo, phone and hours, linked with `parentOrganization` to the brand. One source uses `branchOf`, which schema.org marks as superseded by `parentOrganization`.

```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://example.com/locations/seoul-mapo/#localbusiness",
  "name": "Example Dental Mapo",
  "url": "https://example.com/locations/seoul-mapo/",
  "parentOrganization": { "@id": "https://example.com/#organization" },
  "telephone": "+82-2-1234-5678",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Example-ro",
    "addressLocality": "Mapo-gu, Seoul",
    "postalCode": "04000",
    "addressCountry": "KR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 37.55663, "longitude": 126.92245 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "18:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "13:00" }
  ]
}
```

## Local search and AI answers

- AI answer engines source local recommendations from web indexes and review and listing sites more than from Google's profile directly; Bing Places, Apple Business Connect, Yelp, Tripadvisor and industry directories feed several assistants (reported, varies by engine). Claim and maintain those listings. See [local-reviews-and-citations.md](local-reviews-and-citations.md).
- Practitioner surveys rank inclusion in curated "best of" lists, consistent listings and review volume among the top factors for AI visibility, and say dedicated service pages help there too (unverified).
- Studies disagree widely on how often AI Overviews appear for local searches: one targeted set of service queries found them on about two thirds, a broad keyword panel found them on well under one percent. Measure your own query set.
- Some studies report AI-referred visitors converting far better than organic ones, but on small volumes (unverified). Track it yourself (see [ai-referral-attribution.md](ai-referral-attribution.md)).
- Answer common questions on the website, since the profile's public questions feature has been wound down.

More in [small-business-ai-visibility.md](small-business-ai-visibility.md).

## Measuring

Keep a baseline per location and period:

| Measure | Evidence | Limits |
|---|---|---|
| Qualified calls, bookings, leads | CRM or owner-confirmed outcomes | De-duplicate; attribution is partial |
| Profile interactions (calls, directions, website clicks) | Business Profile performance export | An interaction is not a sale |
| Organic local queries and pages | Search Console | Privacy thresholds hide small queries |
| Website actions from the profile link | Analytics, with a consistent tag such as `?utm_source=google&utm_medium=organic&utm_campaign=gbp` | Consent and blockers reduce counts |
| Local visibility | Comparable geo-grid or manual checks (see [google-business-profile-and-maps.md](google-business-profile-and-maps.md#geo-grid-rank-tracking)) | Distance, personalisation and volatility |

Keep the canonical location URL stable when tagging. For call tracking, keep a real reachable number and check the platform's phone rules; do not swap the main citation number blindly. Compare against a like period, allow for seasonality, hours and capacity changes, and log what changed when. A visibility gain is an observation, not proof of revenue.

## Audit and score

Score out of 100 (our heuristic, not Google's):

| Dimension | Weight | Full marks look like |
|---|---|---|
| Profile signals | 25 | Profile linked from the site, categories fit, recent posts and photos, hours visible |
| Reviews and reputation | 20 | Steady flow of recent reviews, high rating, owner replies, presence on more than one platform |
| Local on-page | 20 | Place in title and H1, name, address and phone visible, a page per service, no doorway patterns, sound internal links |
| Name, address, phone and citations | 15 | Page, markup and profile agree; main platforms and industry directories present |
| Local markup | 10 | Right subtype, recommended properties, valid, industry pattern where useful |
| Local links and authority | 10 | Chamber, association, local press, sponsorships, "best of" lists |

Report: score and dimension table; business model; vertical and its findings; profile checklist (detected against missing); review snapshot; name, address and phone comparison (page, markup, profile); citation presence; markup status with a ready fix; location page quality (unique share, doorway risk, store locator); ten prioritised actions; and limits (geo-grid, profile insights, full backlinks and live pack positions need data you may not have).

Typical order of work. Quick wins: claim Bing Places and Apple Business Connect, fix name, address and phone mismatches, add correct local markup with precise `geo`, click-to-call, place in title and H1. Medium: a page per core service, a steady review request process, submissions to the main data aggregators and industry directories, internal hub links. High impact: local digital PR aimed at "best of" lists, genuinely unique location pages, presence on the platforms assistants draw from, chamber and association membership, community involvement.

## Common mistakes

- A city page per suburb with only the name swapped.
- A fake address or virtual office to appear in another town.
- Keywords stuffed into the business name.
- Judging visibility from one search at the office.
- Marking up the business's own testimonials to get stars.
- Promising ranking positions or dates.

## Related

- [google-business-profile-and-maps.md](google-business-profile-and-maps.md) shares "google business profile". Profile fields, maps tracking and listings.
- [local-reviews-and-citations.md](local-reviews-and-citations.md) shares "nap". Reviews, citations and local links.
- [structured-data-types.md](structured-data-types.md) shares "localbusiness schema". Property rules.
- [programmatic-pages.md](programmatic-pages.md) shares "location pages". Building many pages safely.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "local business". Visibility in AI answers for small firms.
- [strategy-and-planning.md](strategy-and-planning.md) shares "local service seo". The local service plan template.
- [local and professional services](../marketing-copy/industry-local-and-professional.md) shares "local business". Marketing for local and professional firms.
