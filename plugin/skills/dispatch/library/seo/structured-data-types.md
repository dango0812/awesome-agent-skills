# Structured data types and properties

Property tables for the schema.org types that still matter for search: what Google requires for each feature, what it recommends, the gotchas that cost eligibility, the enumeration values, and recent additions with their dates.

Keywords: schema types, required properties, recommended properties, article schema, product schema, offer, aggregaterating, review schema, organization schema, localbusiness, breadcrumblist, videoobject, event schema, jobposting, profilepage, productgroup, merchant return policy, schema.org enumeration, 스키마 유형, 필수 속성, 권장 속성, 상품 스키마, 리뷰 스키마, 조직 스키마, 이벤트 스키마, 동영상 스키마

## How to read this file

"Required" means Google's documentation requires it for the feature; without it the feature cannot show. "Recommended" means it adds detail and eligibility. Schema.org itself requires nothing; a type can be valid vocabulary and earn nothing in Google. Which features are live and which are retired is in [structured-data.md](structured-data.md). Paste-ready blocks are in [structured-data-examples.md](structured-data-examples.md).

General value rules: absolute `https://` URLs, ISO 8601 dates (`2026-03-14`, or `2026-03-14T09:00:00+09:00` with a time), ISO 8601 durations (`PT30M`, `PT1H30M`), ISO 4217 currency codes (`USD`, `KRW`), and full enumeration URLs (`https://schema.org/InStock`).

## Article, NewsArticle, BlogPosting

| | Properties |
|---|---|
| Required | None |
| Recommended | `headline`, `image`, `datePublished`, `dateModified`, `author` (with `name` and `url`) |
| Often added | `publisher` (`Organization` with `logo`), `description`, `mainEntityOfPage`, `isAccessibleForFree` with `hasPart` for paywalled sections |

Gotchas:

- Several authors go in an array, each as its own `Person` or `Organization`. Put only the name in `name`; no job titles or "by".
- Link the author to a profile page with `url` (and `sameAs` to profiles elsewhere).
- Give several image crops (16 by 9, 4 by 3, 1 by 1). Discover favours large images at least 1200 px wide, enabled by `max-image-preview:large` or AMP.
- The old 110-character headline limit came from AMP rules and is no longer in Google's article guidance. Keep the headline close to the visible title.
- `dateModified` never earlier than `datePublished`, and changed only with a real edit.

## Organization and WebSite

`Organization` (or a subtype such as `OnlineStore`, `NewsMediaOrganization`, a `LocalBusiness` subtype):

| | Properties |
|---|---|
| Required | None |
| Recommended | `name`, `url`, `logo` (at least 112 by 112 px, crawlable), `sameAs`, `description`, `legalName`, `alternateName`, `email`, `telephone`, `address`, `contactPoint`, `foundingDate`, `numberOfEmployees` |
| Identifiers | `taxID`, `vatID`, `duns`, `leiCode`, `iso6523Code`, `naics`, `globalLocationNumber` |
| Merchant extras | `hasMerchantReturnPolicy`, `hasShippingService` or shipping policy, `hasMemberProgram` for loyalty programs |

`sameAs` connects the entity to its profiles (LinkedIn, X, Facebook, Wikidata, Wikipedia, Crunchbase). Only list profiles that are really the organization's. Describe the organization once and reference it by `@id` elsewhere; there is no rule against it appearing on several pages, but two blocks with different names or logos conflict.

`WebSite` on the home page gives Google the preferred site name: `name` and `url` are needed, `alternateName` adds a fallback (an acronym or shorter form). `SearchAction` brings nothing in Google since the sitelinks search box was retired in November 2024; it is harmless if the search URL works.

## BreadcrumbList

| | Properties |
|---|---|
| Required | `itemListElement`, each a `ListItem` with `position` (integers from 1, in order) and `name`; `item` (absolute URL) on every level except optionally the last |

Match the breadcrumbs people see. Several trails are allowed when a page sits in several places. Breadcrumbs show in desktop results only since January 2025.

## Product, Offer and merchant details

Two features use `Product`. Product snippets (editorial or review pages) and merchant listings (pages where people buy).

| Feature | Required | Recommended |
|---|---|---|
| Product snippet | `name`; plus one of `review`, `aggregateRating` or `offers` | `brand`, `description`, `sku`, `gtin`, `mpn`, `image`, `positiveNotes` and `negativeNotes` for pros and cons in an editorial review |
| Merchant listing | `name`, `image`, `offers` with `price` (or `priceSpecification`) and `priceCurrency` | `availability`, `itemCondition`, `brand`, `gtin` or `mpn`, `sku`, `color`, `size`, `material`, `pattern`, `audience`, `shippingDetails`, `hasMerchantReturnPolicy`, `priceValidUntil`, `aggregateRating`, `review`, `hasCertification` |

`Offer` values:

- `price` is a number or a numeric string with a dot for decimals (`1299.00`). No currency symbols or thousands separators. Use `0` for free software or events; merchant listings are reported to need a price above zero (unverified).
- Sale windows: `validFrom` with `validThrough` or `priceValidUntil`.
- Member or strike-through prices use `priceSpecification` (`UnitPriceSpecification` with `priceType` such as `https://schema.org/StrikethroughPrice` or a membership level).
- Availability values: `InStock`, `OutOfStock`, `PreOrder`, `PreSale`, `BackOrder`, `Discontinued`, `LimitedAvailability`, `OnlineOnly`, `InStoreOnly`, `SoldOut`, `Reserved`, each as `https://schema.org/...`.
- Condition values: `NewCondition`, `UsedCondition`, `RefurbishedCondition`, `DamagedCondition`.

Shipping (`OfferShippingDetails`): `shippingRate`, `shippingDestination` (`DefinedRegion` with country), `deliveryTime` with `handlingTime` and `transitTime` as `QuantitativeValue` in days. Returns (`MerchantReturnPolicy`): `applicableCountry`, `returnPolicyCategory` (finite window, unlimited, not permitted), `merchantReturnDays`, `returnMethod`, `returnFees`; `returnPolicyCountry` is reported as required since March 2025 (unverified). Both can be set once at `Organization` level instead of on every offer, and Search Console has its own shipping and returns settings.

Variants: `ProductGroup` with `productGroupID`, `variesBy` (for example `https://schema.org/size`, `https://schema.org/color`), and `hasVariant` listing `Product` items; each variant can point back with `inProductGroupWithID`. Use one URL per variant, or one page with a selector that writes a URL parameter.

Certifications: `hasCertification` with a `Certification` (`name`, `issuedBy`, `certificationIdentification` or `certificationRating`), for example an EU energy label. This replaced the older energy consumption properties in 2025.

Gotchas: markup must match the visible price, currency and stock; put `Product` and `Offer` in the server HTML because script-built product markup is crawled less often and less reliably; never put `Product` on a category page of many products.

## Review and AggregateRating

| Type | Required | Recommended |
|---|---|---|
| `Review` | `author` (`Person` or `Organization`, a real name under 100 characters), `itemReviewed` unless nested, `reviewRating` with `ratingValue` | `datePublished`, `reviewBody`, `bestRating`, `worstRating` |
| `AggregateRating` | `ratingValue`, and `ratingCount` or `reviewCount`, `itemReviewed` unless nested | `bestRating` (default 5), `worstRating` (default 1) |

Review stars show only on supported item types: `Book`, `Course`, `CreativeWorkSeason`, `CreativeWorkSeries`, `Episode`, `Event`, `Game`, `HowTo`, `LocalBusiness`, `MediaObject`, `Movie`, `MusicPlaylist`, `MusicRecording`, `Organization`, `Product`, `Recipe`, `SoftwareApplication`. Stars from reviews a business controls about itself (self-serving `LocalBusiness` or `Organization` reviews) are not shown. Fake reviews and incentivised reviews without clear disclosure are against the guidelines; one source reports Google added an explicit review-snippet guideline on this in July 2026 (unverified).

## LocalBusiness

| | Properties |
|---|---|
| Required | `name`, `address` (`PostalAddress` with street, locality, region, postal code, country) |
| Recommended | `url`, `telephone` (with country code), `geo` (latitude and longitude, at least five decimals), `openingHoursSpecification`, `priceRange` (under 100 characters), `image`, `department`, `menu` and `servesCuisine` for food places, `aggregateRating` from third-party-style real reviews |

Use the most specific subtype (`Dentist`, `Plumber`, `Restaurant`). Hours in 24-hour time; for a day the place is closed, leave the day out (or give `opens` and `closes` as `00:00` only in a special-hours entry with dates). Name, address and phone must match the business profile. Multi-location and service-area patterns are in [local-seo.md](local-seo.md).

## Event

| | Properties |
|---|---|
| Required | `name`, `startDate`, `location` (`Place` with `address`) |
| Recommended | `endDate`, `description`, `image`, `eventStatus`, `offers` (`price`, `priceCurrency`, `availability`, `url`, `validFrom`), `organizer` (`name`, `url`), `performer`, `previousStartDate` when rescheduled |

Event results now cover only physical events the public can book (since June 2025). Status values: `EventScheduled`, `EventCancelled`, `EventPostponed`, `EventRescheduled`, `EventMovedOnline`. Remove or update markup once an event has passed or changed.

## VideoObject, Clip and SeekToAction

| | Properties |
|---|---|
| Required | `name`, `thumbnailUrl`, `uploadDate` |
| Recommended | `description`, `contentUrl` or `embedUrl`, `duration`, `expires`, `hasPart` (`Clip`), `interactionStatistic` (real counts only), `regionsAllowed` or `ineligibleRegion`, `publication` with `BroadcastEvent` for live video |

Key moments: either `Clip` items (`name`, `startOffset` in seconds, `url` to that point, optional `endOffset`) when you set the moments, or `SeekToAction` (`target` with `{seek_to_second_number}` in the URL and `startOffset-input`) to let Google find them. Live badge: `BroadcastEvent` with `isLiveBroadcast`, `startDate` and `endDate`. The thumbnail must load, the video must be on a page where it is the main content, and videos behind a login cannot show. Without `contentUrl` or `embedUrl` Google may not fetch the video. One source reports `creator` became a recommended property in September 2026 (unverified). Video SEO beyond markup is in [images-and-video.md](images-and-video.md).

## JobPosting

| | Properties |
|---|---|
| Required | `title`, `description` (HTML allowed), `datePosted`, `hiringOrganization`, `jobLocation` (or `applicantLocationRequirements` with `jobLocationType` `TELECOMMUTE` for remote) |
| Recommended | `baseSalary` (`MonetaryAmount` with `QuantitativeValue` and `unitText` such as `HOUR` or `YEAR`), `employmentType`, `validThrough`, `directApply`, `identifier` |

One job per page. Remove the markup or set `validThrough` when the job closes; expired jobs can draw a manual action. Job posting pages may use the Indexing API (see [search-console-and-analytics.md](search-console-and-analytics.md)).

## Other types

| Type | Required | Recommended and notes |
|---|---|---|
| `Recipe` | `name`, `image` | `author`, `datePublished`, `description`, `prepTime`, `cookTime`, `totalTime`, `recipeYield`, `recipeIngredient`, `recipeInstructions` (`HowToStep`), `nutrition.calories`, `recipeCategory`, `recipeCuisine`, `keywords`, `aggregateRating`, `video` |
| `SoftwareApplication`, `MobileApplication`, `WebApplication` | `name`, `offers.price` (0 for free), and `aggregateRating` or `review` | `applicationCategory`, `operatingSystem`, `featureList`, `browserRequirements` for web apps |
| Course list (`Course` in an `ItemList`) | `name`, `description` per course; at least three courses | `provider` with `name` and `sameAs` |
| `ProfilePage` | `mainEntity` (`Person` or `Organization`) with `name` | `alternateName`, `identifier`, `image`, `sameAs`, `description`, `dateCreated`, `dateModified`, `interactionStatistic` |
| `Person` (author) | None | `name`, `url`, `image`, `jobTitle`, `worksFor`, `sameAs`, `knowsAbout`, `alumniOf`, `award` |
| `DiscussionForumPosting` | `author`, `datePublished`, and `text` or an image or video | `headline`, `url`, `comment` (nested `Comment`), `interactionStatistic`, `dateModified`, `isPartOf` |
| `QAPage` | `mainEntity` `Question` with `name`, `answerCount`, and `acceptedAnswer` or `suggestedAnswer` (`Answer` with `text`) | `author`, `upvoteCount`, `url` per answer, `datePublished`; only for one question with user-submitted answers |
| Education Q&A | `Quiz` with `hasPart` `Question` items, `eduQuestionType` (for example `Flashcard`), `acceptedAnswer` | `educationalAlignment`, `about` |
| `ImageObject` (image metadata) | `contentUrl`, plus one of `creator`, `creditText`, `copyrightNotice` or `license` | `acquireLicensePage` |
| `Dataset` | `name`, `description` | `creator`, `license`, `distribution`, `temporalCoverage`, `spatialCoverage`; used by Dataset Search, not Search results |
| `Service` | None (no Google feature) | `name`, `serviceType`, `provider` by `@id`, `areaServed`, `offers`, `description` |
| Paywalled content | `isAccessibleForFree: false` and `hasPart` (`WebPageElement` with `cssSelector` of the paywalled part) | Tells Google the hidden part is a paywall, not cloaking |
| `speakable` | `cssSelector` or `xpath` | Beta, news content, limited markets (unverified for current availability) |
| `FAQPage` | `mainEntity` of `Question` with `acceptedAnswer` | No Google feature since 7 May 2026; only for another consumer, and only for visible questions |
| `HowTo` | `name`, `step` (`HowToStep` with `text`) | No Google feature since 2023; `totalTime`, `tool`, `supply`, `estimatedCost` for other consumers |

## Recent additions and changes

Dates as the sources report them. Items after mid 2026 could not be checked here.

| Change | Date | Status |
|---|---|---|
| `ProfilePage` and `DiscussionForumPosting` features | November 2023 | Live |
| `ProductGroup` variants | 2024 | Live |
| Merchant return policy and loyalty program markup at organization level | 2025 | Live |
| Certification markup on products | April 2025 | Live |
| Events limited to physical, bookable events | June 2025 | Live |
| `ConferenceEvent` type in the vocabulary (no Google feature) | December 2025 | Unverified |
| `QAPage` and forum comment-thread properties expanded | March 2026 | Unverified |
| `hasAdultConsideration` required for adult products in merchant listings | May 2026 | Unverified |
| `Product.category` accepting `Text`, `CategoryCode` or a mix | July 2026 | Unverified |
| Content API for Shopping replaced by the Merchant API | 2026 | Unverified date; the Merchant API is the current route |

## Related

- [structured-data.md](structured-data.md) shares "rich results". What Google shows, retired features and the audit.
- [structured-data-examples.md](structured-data-examples.md) shares "json-ld". Paste-ready blocks for these types.
- [structured-data-implementation.md](structured-data-implementation.md) shares "@id". Linking entities and deploying them.
- [ecommerce.md](ecommerce.md) shares "product schema". Store pages, feeds and merchant settings.
- [local-seo.md](local-seo.md) shares "localbusiness". Local markup patterns.
- [images-and-video.md](images-and-video.md) shares "videoobject". Video and image search.
