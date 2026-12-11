# First-party attribution you build yourself

Instrument attribution on a site or app you control: join anonymous browsing to the eventual conversion with an identify call, carry the anonymous id across a third-party booking or checkout domain and merge it back from the webhook, guard against leaking personal data, clean first-touch data, and write a labeled source onto the CRM record.

Keywords: first-party attribution, identify call, anonymous id, identity merge, distinct id, cross-subdomain tracking, metadata passthrough, webhook attribution, first touch properties, touch path, crm source field, account rollup, 퍼스트파티 어트리뷰션, 사용자 식별, 익명 아이디, 아이덴티티 병합, 웹훅, 서브도메인 추적, 유입 출처 필드

Interpreting the numbers (models, tests, reconciling sources) is in [measure-attribution.md](measure-attribution.md). Event naming and the tracking plan are in [measure-analytics-plan.md](measure-analytics-plan.md); ad-platform pixels and server-side conversions in [tracking-server-side.md](tracking-server-side.md). The examples use one product-analytics tool's names (`distinct_id`, `$initial_*`, `$identify`); the same pattern works in any tool with identify and merge, see the table at the end.

## The one idea

A visitor arrives anonymously and the analytics tool gives them an anonymous id and stamps first-touch properties (initial referrer, initial UTM values). At the conversion (signup, booking, purchase) you call `identify()` with a stable id, which merges the anonymous history into a known person. Now every conversion can be broken down by first-touch channel. If identify never fires, every customer looks like they appeared from nowhere; that missing call is the most common failure.

## Step 0: audit before you build

Rebuilding what already works is the costliest mistake. Many apps already identify at signup. Check live data:

- Do person profiles carry the initial UTM source and initial referring domain?
- Does a conversion event (signed up, converted to paid) break down cleanly by channel, or is it all "direct"?
- Is identity keyed by email or by an internal UUID? This changes every guard below.
- Does the journey survive from the marketing site to the app on a subdomain?

Instrument only the conversions that are really unjoined. Often the self-serve funnel is fine and the only gap is a booking on a third-party domain.

## Step 1: identify at each real conversion

Call identify on form success, signup, first purchase: any moment you learn who the visitor is. Normalize the id first; tools match exact strings, so `Ana@x.com` and `ana@x.com` become two people.

```js
export function identifyUser(email) {
  const id = email.trim().toLowerCase();
  window.analytics?.identify(id, { email: id });
}
```

If the tool only creates profiles for identified people, this is the moment the profile and its first-touch properties are created.

## Step 2: stitch a conversion on a domain you do not own

You cannot run analytics on a booking tool or hosted checkout. Carry the anonymous id through the tool's metadata passthrough, then merge it back in the webhook.

### 2a: decorate outbound links at click time

One document-level listener in the capture phase rewrites every booking link when it is activated, so no link needs editing. Listen to `click` and `auxclick` (middle click). If the current id fails the guard, remove the parameter rather than returning early, because the same link may have been decorated before an identify or reset.

```js
function decorate(e) {
  const a = e.target?.closest?.("a[href]");
  if (!(a instanceof HTMLAnchorElement)) return;
  let url;
  try { url = new URL(a.href); } catch { return; }
  if (!isBookingHost(url.hostname)) return;
  const anon = getAnonymousId();            // null unless anonymous, see the guard
  if (anon) url.searchParams.set("metadata[anon_id]", anon);
  else url.searchParams.delete("metadata[anon_id]");
  a.href = url.toString();
}
document.addEventListener("click", decorate, true);
document.addEventListener("auxclick", decorate, true);
```

For an inline embed, pass the id in the embed's metadata settings, polling briefly (about two seconds) on a fresh visit, but never block the calendar from rendering.

### 2b: read the anonymous id safely

Before the SDK loads, its stub returns nothing; fall back to reading the tool's own cookie, and run the same guard on either value. Return null on any error.

### 2c: merge in the webhook

The third-party tool returns the metadata in its booking-created or checkout-completed webhook. Send an identity merge plus a conversion event to the analytics ingestion endpoint:

```js
const userId = email.trim().toLowerCase();       // same normalization as step 1
const events = [];
if (anonId) events.push({ event: "$identify", distinct_id: userId,
  properties: { $anon_distinct_id: anonId, $set: { email: userId } } });
events.push({ event: "discovery_call_booked", distinct_id: userId,
  properties: { booking_id, journey_linked: Boolean(anonId) } });
try {
  const r = await fetch(INGEST_URL, { method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: KEY, batch: events }),
    signal: AbortSignal.timeout(3000) });
  if (!r.ok) console.warn("ingest rejected", { booking_id, status: r.status });
} catch { console.warn("ingest unavailable", { booking_id }); }
```

- Run it after the business-critical work, with a timeout, and never let it fail the booking. `fetch` resolves on HTTP errors, so check the status.
- When no id survives (a link inside an email or PDF skipped the decorator), still record the conversion by email with `journey_linked: false`.
- First touch may not survive the merge. If the anonymous visitor never had a person profile, the merge carries their events but the initial UTM values may not land on the person. Either create the profile on the client before the visitor leaves for the other domain, or pass the first-touch values through the same metadata and set them in the webhook with a set-once write, which never overwrites an existing value. Verify on a real booking.

## Step 3: the guardrails

### Only ever send the anonymous id, and fail closed

After identify, the current id becomes the email or UUID. Leaking it into a third-party URL leaks personal data, and merging on it folds unrelated people together (person A's email absorbs whoever books next).

- Email-identity apps: accept an id only if it is non-empty, at most 100 characters, and contains no `@`.
- UUID-identity apps: the `@` check is useless, because an identified UUID passes it. Instead treat the visitor as anonymous only while the current id still equals the device id (identify changes the id but not the device id), and treat a missing device id as identified.
- When identity is ambiguous, send nothing. A missing journey is a gap; a wrong merge is corruption.

### First-touch data quality, the cheapest big win

Redirects overwrite the real first touch and inflate direct and referral. In the tool's settings (usually no code) exclude from referrer classification:

- sign-in and checkout redirects (Google and Microsoft sign-in pages, hosted payment checkout),
- your own domain and subdomains (app, auth),
- development and internal traffic (localhost, 127.0.0.1, test accounts).

Do this first; it needs no deploy.

### Cross-subdomain stitching

The marketing site and the app must share one analytics project and a cookie scoped to the parent domain, or every signup looks like it started in the app. Expect near-zero first-party numbers until the stitch is verified in production; they jump to real values the week it ships. Meanwhile:

- Campaign-window fallback: credit an unlinked signup to the campaign live in its window only when date, landing page and active UTMs narrow it to exactly one source. With overlapping campaigns, evergreen ads, email sends or a shared landing page, mark it unknown or low confidence instead.
- Backfill only records that are missing a source. Never overwrite verified or self-reported sources with the guess, tag backfilled rows, and keep them visually apart from verified trends so a launch-day jump is not read as a real shift.

### Harden the webhook

Verify the provider's signature, validate the carried id (string, at most 100 characters, no `@`), make the analytics call non-fatal and bounded, queue it with idempotency if you need retries rather than replaying the booking, and log the booking id, never the email.

## Step 4: report

- Many tools default to last touch. First-party attribution wants first touch; build reports on the initial properties explicitly.
- The first payoff: the conversion event broken down by initial UTM source or initial referring domain, then joined to revenue. Some tools stamp revenue on events at ingest, so old events can read zero; use the person table for current revenue.
- Watch the share of `journey_linked: false`; it is your coverage gap.
- Store the full ordered touch path (channel and time of each touch), not only the first touch. Then you can score your own journeys with position based, linear or time decay models instead of only reading about them ([../data-analysis/attribution-models.md](../data-analysis/attribution-models.md)).

## Step 5: write the source onto the CRM record

A breakdown in an analytics tool is a report; sales and lifecycle act on what sits on the record.

- Write `source` plus `source_basis` and `source_confidence`. Basis is the kind of evidence: `journey_linked` (verified stitch), `self_reported` (survey answer) or `campaign_window` (the fallback). Confidence comes from the evidence quality, not only the basis: a linked journey with clean UTMs is high, one with missing UTMs lower; a specific self-report can be high, a vague one low.
- Add a paid or not-paid read from the medium. Mark paid only from explicit paid mediums (cpc, ppc, paid-social, display, paid). Put the rest in a small configurable set: owned (email, push, SMS; a sponsored newsletter is paid), earned (organic search and social, referral; a partner or affiliate referral is closer to paid), direct (no medium, which means unknown, not organic) and unknown.
- In B2B, roll sources up to the account, since one company is several people with work and personal emails. Match on email domain but exclude free mail domains; use enrichment, the CRM contact-to-account link or manual matching for personal addresses.
- How routing, scoring and nurture use these fields is revops work ([revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), [revops-routing.md](revops-routing.md)).

## Verification checklist

- Click a booking link: the URL carries the anonymous id in the metadata parameter.
- Identify a test user in the console and click again: the parameter must not appear. Reset afterwards.
- Post a test webhook payload by hand: the tool accepts it and the person appears merged.
- After launch, the first real webhook log shows `journey_linked: true`.
- Start on the marketing site, sign up in the app, and check the person still carries the original initial UTM source.

## Other stacks

| Piece | Worked example | Elsewhere |
|---|---|---|
| Anonymous id | `distinct_id` or device id | CDP anonymous id, device id in product analytics, GA4 client id |
| Merge | `$identify` with the anonymous id | CDP identify with a known user id on the same anonymous id (alias where needed); set a user id on the session that still holds the device id; GA4 user id on the same client id |
| Ingestion | batch endpoint | CDP HTTP API, product analytics HTTP API, GA4 Measurement Protocol |
| Passthrough | booking tool metadata parameter | Some schedulers accept only standard UTM parameters, so map the id into one of them; payment checkouts take a client reference id or metadata |
| First-touch fields | initial properties | first-touch user properties, GA4 first user dimensions |

The shape never changes: grab the anonymous id, carry it across the boundary, merge on the far side, and break the conversion down by first touch.

## Related

- [measure-attribution.md](measure-attribution.md), reading and reconciling the numbers.
- [measure-analytics-plan.md](measure-analytics-plan.md), tracking plan, UTMs.
- [measure-ga4-gtm.md](measure-ga4-gtm.md), GA4 user id, cross-domain settings.
- [tracking-server-side.md](tracking-server-side.md), server events, deduplication.
- [../data-analysis/event-tracking-plan.md](../data-analysis/event-tracking-plan.md), event naming and validation.
- [../data-analysis/tracking-debugging.md](../data-analysis/tracking-debugging.md), finding broken events.
- [revops-lifecycle-and-scoring.md](revops-lifecycle-and-scoring.md), where CRM source fields are used.
