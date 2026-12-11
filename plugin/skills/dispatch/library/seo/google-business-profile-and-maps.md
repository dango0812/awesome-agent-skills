# Google Business Profile and maps

How to audit and improve a business profile field by field, track map rankings across an area with a geo-grid, check listings on other map platforms, find nearby competitors with free map data, and score overall maps health.

Keywords: google business profile, gbp, google my business, business profile categories, business description, profile photos, google posts, service area, maps ranking, geo-grid, share of local voice, solv, bing places, apple business connect, openstreetmap, overpass api, local competitors, 구글 비즈니스 프로필, 구글 지도, 지도 순위, 비즈니스 카테고리, 지역 경쟁사, 네이버 플레이스, 카카오맵, 애플 지도, 빙 플레이스

## When to open this file

For profile edits, profile audits, map rank tracking and other map platforms. Website-side local work is in [local-seo.md](local-seo.md); reviews and citations in [local-reviews-and-citations.md](local-reviews-and-citations.md). In Korea, Naver Place and Kakao Map carry far more local search than Google; apply the same field-by-field discipline there and say which platforms you checked.

## Defaults when nobody can be asked

- No profile access and no paid data. Audit what is visible on the website and public listing, mark the rest "not checked", and list what access would add.
- Geo-grid: 7 by 7 points over a 5 km radius, one keyword, mobile. Estimate the cost and ask before any paid run; in a headless run with no budget given, do not spend.
- Edits are drafts. Present existing value, proposed value, reason and anything unverified; do not change a live profile without permission.

## Field-by-field review

Check every field against the real business and Google's guidelines for representing a business.

| Field | Good practice | Watch for |
|---|---|---|
| Business name | The real-world name as on signage and documents | Added keywords or cities; a top negative factor and a suspension risk |
| Primary category | The most specific true category ("Cosmetic dentist", not "Dentist", if that is the business) | A wrong primary category is the most damaging single mistake reported |
| Additional categories | Only real service lines; three to five is typical (one study suggests four) | Competitor categories, or categories for services not offered |
| Address or service area | Real customer-facing address, or the hidden base plus a service area of real cities or postal codes (up to 20 areas) | A whole state or country as the area (reported as no longer allowed since 2025, unverified); virtual offices |
| Phone | A local number that rings at the business, the same as on the website | Toll-free only numbers; tracking numbers that differ everywhere |
| Website link | The matching location page, tagged for analytics | Always pointing at the homepage of a multi-location brand |
| Hours | Regular plus special and holiday hours | Wrong hours; being open at the time of the search is a reported ranking factor |
| Description | Up to 750 characters of plain facts: services, area, what sets the business apart | Links, promotions, "best" or "number one" claims, copying the meta description |
| Services and products | Every real service with a short description and price ranges where possible | Empty, or services that are not offered |
| Attributes | Accurate accessibility, payment, amenity and identity attributes | Attributes chosen for ranking; they mostly act as filters |
| Photos and video | Real exterior and entrance, interior, team, work, products; logo and cover; at least ten to start and fresh ones over time | Stock photos; geotagging photos (no effect); identifiable customers without permission |
| Posts | Current updates, offers and events with a button | Expecting rankings from posting; tests show little direct effect, though posts can appear as snippets under the listing |
| Booking or menu links | Working, location-specific | Broken third-party links |
| Questions and answers | Google ended its Q&A API on 3 November 2025, and the public feature is being wound down | Advice to seed questions; answer common questions on the website and in accurate fields instead |
| Verification | Verified; video verification is now common | Duplicate or unverified listings, which split signals |

## Feature status

| Feature | Status |
|---|---|
| Chat and messaging in the profile | Ended July 2024 |
| Call history | Ended July 2024 |
| Profile-hosted websites | Ended 2024 (redirects ran for a time; check before advising) |
| Questions and answers API | Ended 3 November 2025; public feature being replaced (reports point to AI-generated answers) |
| Posts, services, products, attributes, photos, video, booking links | Active |
| Google Guaranteed and Screened badges replaced by a single "Google Verified" badge | Reported October 2025 (unverified) |
| Conversational and agentic features in Maps (asking Maps questions, booking or calling businesses on a user's behalf) | Announced or rolling out in 2026 in some markets (unverified; check availability before promising) |

## Profile completeness score

A working checklist, not Google's. Each field scores 2 (present and done well), 1 (present) or 0 (missing). 25 fields, 50 points, then `score / 50 * 100`.

- Critical, 8 fields: primary category, additional categories, name, address, phone, website link, hours, verification.
- Important, 8 fields: description, services, products, photos, photo recency (last 30 days), attributes, service areas, menu or services link.
- Supporting, 9 fields: posts, post recency (last 7 days), booking link, social profiles, logo, cover photo, video, owner replies to reviews (aim for 80 percent or more), questions (score only where the feature still shows; otherwise mark not applicable).

Weight by industry, then re-normalise to 100 as `weighted score / maximum weighted score * 100`:

| Industry | Weight up | Weight down |
|---|---|---|
| Restaurant | Menu link 2x; photos, booking, attributes 1.5x | |
| Healthcare | Services 2x; hours, attributes 1.5x | |
| Legal | Services 2x; description 1.5x | Photos 0.5x |
| Home services | Service areas 2x; hours, photos 1.5x | |
| Real estate | Photos 2x; social profiles, posts 1.5x | |
| Automotive | Products, photos 2x; services 1.5x | |

Read 90 to 100 as excellent (keep the posting and photo rhythm), 75 to 89 good (fill supporting gaps), 50 to 74 needs work (critical and important gaps), 25 to 49 poor, under 25 critical (claim and verify first). Only award the verification points when verification is confirmed; unknown is not verified.

## Geo-grid rank tracking

Map rankings change with the searcher's location, so a single check misleads. A geo-grid runs the same search from points spread around the business and shows where it ranks.

1. Geocode the business address to a centre point.
2. Choose a grid and radius: 3 by 3 over 2 km for a quick look, 5 by 5 over 3 km for a dense city, 7 by 7 over 5 km as the default, 9 by 9 over 8 km for suburbs, 13 by 13 over 15 km for rural or large areas. Dense cities 2 to 5 km, suburbs 5 to 10, rural 10 to 25.
3. Generate the points. One degree of latitude is about 111.32 km; a degree of longitude shrinks with the cosine of the latitude.
4. Run the maps search from each point (a rank-tracking tool or a maps results data service with coordinates), on mobile, recording the business's position or "not found".
5. Compute share of local voice (the share of points where the business is in the top three), average rank where found, and the weakest direction.
6. Save the grid with keyword, date, size, radius and ranks, so later runs compare like with like.

```js
// node grid.mjs 37.5665 126.9780 7 5   (lat, lng, grid size, radius km)
const [lat, lng, size = 7, radiusKm = 5] = process.argv.slice(2).map(Number);
const step = (2 * radiusKm) / (size - 1);
const mid = (size - 1) / 2;
const points = [];
for (let i = 0; i < size; i++) {        // row 0 is the north edge
  for (let j = 0; j < size; j++) {      // column 0 is the west edge
    const dy = (mid - i) * step;        // km north of centre
    const dx = (j - mid) * step;        // km east of centre
    points.push({
      row: i, col: j,
      lat: +(lat + dy / 111.32).toFixed(6),
      lng: +(lng + dx / (111.32 * Math.cos((lat * Math.PI) / 180))).toFixed(6),
    });
  }
}
// ranks[row][col] holds the rank found at that point, or null.
function shareOfLocalVoice(ranks) {
  const cells = ranks.flat();
  const top3 = cells.filter((r) => r !== null && r <= 3).length;
  const found = cells.filter((r) => r !== null);
  return {
    solv: Math.round((top3 / cells.length) * 100),
    averageRank: found.length ? +(found.reduce((a, b) => a + b, 0) / found.length).toFixed(1) : null,
  };
}
```

Tested: for Seoul city hall at 7 by 7 over 5 km it gives 49 points with the north-west corner near 37.6114, 126.9213; a sample 3 by 3 rank grid with two misses gave 56 percent share and an average rank of 3.6.

Reading share of local voice: 80 to 100 dominant, 60 to 79 strong, 40 to 59 moderate gaps, 20 to 39 weak, under 20 nearly invisible. A weighted visibility score (3 points for a top-three spot, 1 for 4 to 10, 0 beyond) is an alternative. Scan two or three keywords on the same grid: the main service, brand plus place, and a long-tail need ("emergency dentist near me").

Show it as a plain grid in reports, north at the top:

```text
"dentist", 7 by 7, 5 km, centre 37.5665, 126.9780
 1  1  2  3  5  8  -
 1  1  1  2  3  6  9
 2  1 [1] 1  2  4  7
 3  2  1  1  1  3  5
 5  3  2  1  2  4  8
 8  5  3  2  3  6  -
 -  8  5  4  5  9  -
[1] centre, 1 to 3 strong, 4 to 10 visible, + 11 to 20, - not found
Share of local voice 55 percent (27 of 49), weakest north-east
```

Paid data services charge per point, so a 7 by 7 grid for three keywords is 147 requests. State the estimate and get approval before running, and prefer queued over live requests when timing allows.

## Other map platforms

| Platform | Why | How to check |
|---|---|---|
| Bing Places | Feeds Bing, Copilot and, by most reports, several AI assistants | Search the business on Bing Maps; claim it (it can import from the Google profile) |
| Apple Business Connect | Apple Maps, Siri and Spotlight; growing use in surveys | No public API; check in Apple Maps and claim. Reports of a 2026 rename to "Apple Business" with ads are unverified |
| OpenStreetMap | Feeds many apps and services | Search on openstreetmap.org or with the queries below |
| Naver Place, Kakao Map (Korea) | Dominant local discovery in Korea | Search the business in each app and compare fields |
| Industry platforms | Booking and review platforms people use in that trade | See [local-reviews-and-citations.md](local-reviews-and-citations.md) |

Compare name, address and phone on each. Severity of a mismatch: name critical, address high, phone medium. Recommend claiming every unclaimed listing.

## Free map data for competitor discovery

- Overpass API (OpenStreetMap). Free, about two concurrent queries per IP, roughly 10,000 requests or 1 GB a day as a guideline, ODbL licence with attribution ("Data from OpenStreetMap"). Example for dentists within 5 km:

```bash
curl -s "https://overpass-api.de/api/interpreter" \
  --data-urlencode 'data=[out:json][timeout:25];(node["amenity"="dentist"](around:5000,37.5665,126.9780);way["amenity"="dentist"](around:5000,37.5665,126.9780););out center tags;'
```

  Useful tags: `amenity=restaurant`, `amenity=cafe`, `amenity=dentist`, `amenity=doctors`, `amenity=pharmacy`, `office=lawyer`, `craft=plumber`, `craft=electrician`, `shop=car_repair`, `tourism=hotel`, `office=insurance`. Results carry name, phone, website, hours and address tags. No reviews or ratings, and coverage varies by country. Test queries at overpass-turbo.eu.
- Geoapify Places. A free tier with an API key (about 3,000 credits a day at the time of writing), cleaner categories such as `healthcare.dentist`, and caching allowed.
- Nominatim (geocoding only). One request per second at most, a real identifying User-Agent, no bulk or autocomplete use on the public server, and cache results. Use it for the grid centre and to check addresses, not to discover businesses.
- Google Maps Platform. Accurate place details, but its terms limit storage (place IDs may be stored; most other data only briefly). Check the current terms before caching.

Competitor table: name, distance, category, rating and review count where available, website. Density as competitors per square kilometre helps set expectations.

## Maps health score

| Dimension | Weight | Source |
|---|---|---|
| Geo-grid visibility | 25 | Grid scan; if unavailable, move 10 to profile, 10 to reviews, 5 to other platforms |
| Profile completeness | 20 | The checklist above |
| Review health | 20 | See [local-reviews-and-citations.md](local-reviews-and-citations.md) |
| Presence on other platforms | 15 | Bing, Apple, OpenStreetMap, national platforms |
| Competitive position | 10 | Rating and reviews against nearby competitors |
| Markup and AI readiness | 10 | Local markup, listings that assistants draw from |

Report: the score with its table, what data you had, the grid and its share of voice, the profile field table, review summary, competitor landscape, platform presence, a ready local markup block if missing, ten prioritised actions, any paid data spent, and what could not be checked.

## Related

- [local-seo.md](local-seo.md) shares "local pack". The website side and the full local audit.
- [local-reviews-and-citations.md](local-reviews-and-citations.md) shares "nap consistency". Reviews and listings.
- [growth-stages-and-prompts.md](growth-stages-and-prompts.md) shares "gbp description". Working prompts for profile copy.
- [search-console-and-analytics.md](search-console-and-analytics.md) shares "utm". Tagging the profile link.
- [small-business-ai-visibility.md](small-business-ai-visibility.md) shares "bing places". Listings that feed AI assistants.
