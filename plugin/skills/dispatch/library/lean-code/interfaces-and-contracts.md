# Interfaces and contracts

How to design a public surface (an HTTP API, a module's exports, a component's props) that is small, consistent, hard to misuse and safe to change later, including errors, pagination, versioning and idempotency.

Keywords: API design, interface design, contract, public surface, REST, GraphQL, gRPC, OpenAPI, error format, status codes, pagination, cursor, patch method, versioning, breaking change, Hyrum's law, idempotency key, retry, discriminated union, branded type, API 설계, 인터페이스 설계, 계약, 에러 응답, 페이지네이션, 버전 관리, 멱등성, 하위 호환

## When to open this

Open it before adding or changing anything other code depends on: an endpoint, an exported function or type, a component's props, an event payload, a CLI flag, a database shape that an API exposes. Reviewing someone else's API change is the same checklist from the other side.

## Principles that decide most questions

**Every observable behavior becomes a contract.** With enough users, someone depends on everything they can see: field order, error text, timing, undocumented defaults (often called Hyrum's law). So expose only what you mean to support, do not leak implementation details, and plan how you would remove something before you ship it. Contract tests help, but they cannot catch a dependency on behavior you never promised.

**One version at a time.** Avoid making consumers choose between two live versions of the same API or library. Two versions double the upkeep and create diamond-dependency problems. Prefer extending one version compatibly.

**Contract first.** Write the types or the schema before the implementation, with a one-line comment per operation saying what it returns and how it fails.

```ts
interface TaskApi {
  createTask(input: CreateTaskInput): Promise<Task>;          // returns the stored task with server fields
  listTasks(params: ListTasksParams): Promise<Page<Task>>;     // paginated, filtered
  getTask(id: TaskId): Promise<Task>;                          // throws NotFoundError
  updateTask(id: TaskId, patch: UpdateTaskInput): Promise<Task>; // only given fields change
  deleteTask(id: TaskId): Promise<void>;                       // succeeds if already gone
}
```

**Small surface.** Each export, option and field is a promise. Do not add an option nobody asked for. A deep module hides a lot behind a small interface (see [module-design](module-design.md)).

**Add, do not change.** Extend with new optional fields and new operations. Never change the type or meaning of an existing field in place.

## Errors

Pick one error strategy for the whole surface and keep it. If some functions throw, some return null and some return `{ error }`, callers cannot predict anything.

A common HTTP shape:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Email is required", "details": { "field": "email" } } }
```

The `code` is for machines and must stay stable; the `message` is for people. Callers will match on whatever you expose, so treat codes and, sadly, messages as part of the contract. A standard alternative is the problem details format (`application/problem+json`, RFC 9457). Follow the house format if there is one.

| Status | Meaning |
|---|---|
| 400 | malformed request (bad JSON, wrong type) |
| 401 | not authenticated |
| 403 | authenticated but not allowed |
| 404 | no such resource (also use it when revealing existence would leak information) |
| 409 | conflict, such as a duplicate or a version mismatch |
| 422 | well-formed but semantically invalid |
| 429 | rate limited; send `Retry-After` |
| 500 | server fault; never include stack traces or internal names |

Teams differ on 400 against 422 for validation. Choose one and be consistent. Return 201 with the created resource for creation, and 202 with a status URL for work that finishes later.

## Validate at the boundary, trust inside

Validate where outside data enters:

- route and form handlers (user input)
- responses from third-party services, which are untrusted data even from a reputable provider, since a compromise or a bug there becomes yours
- environment variables and config when they load
- messages from queues and webhooks

Do not re-validate between internal functions that share types, inside helpers called by validated code, or on rows you just read from your own database. Parse once at the edge into a trusted type, then pass that type around.

```ts
app.post("/api/tasks", async (req, res) => {
  const parsed = CreateTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: { code: "VALIDATION_ERROR", message: "Invalid task", details: parsed.error.flatten() } });
  }
  const task = await tasks.create(parsed.data);
  return res.status(201).json(task);
});
```

## HTTP resource design

```text
GET    /api/tasks                 list, with query filters
POST   /api/tasks                 create
GET    /api/tasks/{id}            read one
PATCH  /api/tasks/{id}            partial update, only fields sent change
DELETE /api/tasks/{id}            delete
GET    /api/tasks/{id}/comments   sub-resource
```

- Plural nouns, no verbs in paths (`/api/createTask` is an RPC call wearing a REST costume). For an action that is not create, read, update or delete, use a sub-resource such as `POST /orders/{id}/cancellation`.
- Nest at most one level. `/users/1/orders/2/items/3/notes` should be `/order-items/3/notes`.
- One endpoint, one job. An endpoint whose body shape changes with an `action` field is several endpoints in disguise.
- Filters go in the query string (`?status=open&createdAfter=2025-01-01`).
- Dates are ISO 8601 strings in UTC (`2025-01-01T09:30:00Z`).
- `PATCH` for partial updates; `PUT` replaces the whole resource.
- Avoid chatty designs that need many calls per screen. Offer an include or batch option when callers always need related data together.
- Keep requests stateless. Do not make call two depend on server memory of call one.
- Long work returns 202 and a status URL instead of holding the connection open.
- Tell callers their limits. Send `Retry-After` on 429. The `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` headers are a common convention, not a standard.

### Naming

Match the house style first. Where there is none, a frequent choice is camelCase for JSON fields and query parameters, plural kebab-case paths, `is`, `has` or `can` prefixes for booleans, and one casing for enum values used everywhere. Sources disagree on enum casing (upper snake against lower snake); consistency matters more than the choice.

### Pagination

Paginate every list from the start; "we only have ten items" stops being true without warning.

| Style | Request | Good for | Weak at |
|---|---|---|---|
| Offset | `?limit=20&offset=40` | random access, simple admin lists | rows shift when items are inserted or deleted, slow at deep offsets |
| Page | `?page=3&pageSize=20` | page numbers in a UI | same as offset |
| Cursor | `?limit=20&cursor=...` | feeds, large or changing data | no jumping to page 50 |

Cursor notes. Fetch `limit + 1` rows to know whether more exist. The cursor must encode every sort key plus a unique tiebreaker (for example `createdAt` and `id`), or rows with equal sort values get skipped or repeated. Treat the cursor as opaque to clients and validate it when it comes back, since it is user input.

### Choosing an API style

| Style | Fits when |
|---|---|
| REST over HTTP | resource-shaped data, public APIs, caching through HTTP matters |
| GraphQL | many clients need different shapes of the same graph, and you can afford query cost controls |
| gRPC | internal service-to-service calls where typed contracts and speed matter |

A hybrid is fine (REST outside, gRPC inside). Pick per boundary, not per fashion.

## Changing a contract

| Change | Safe? |
|---|---|
| Add an endpoint or operation | safe |
| Add an optional request field | safe |
| Add a response field | usually safe; breaks clients that reject unknown fields |
| Make a required request field optional | safe |
| Add an enum value | not safe by default, see below |
| Remove or rename a field or endpoint | breaking |
| Change a field's type or meaning | breaking |
| Make an optional request field required | breaking |
| Tighten validation, change a default, change error codes | breaking for someone |
| Change URL structure or error format | breaking |

Source correction. Two sources list adding an enum value as safe. It breaks any client that handles the values exhaustively. In a TypeScript scratch check with TypeScript 7.0, adding `'archived'` to a status union made an exhaustive `switch` with a `never` check fail to compile, and generated clients in many languages throw on unknown enum values at runtime. Document that clients must tolerate unknown values, give them a fallback, and announce new values before sending them.

### Versioning

| Strategy | Example | Trade-off |
|---|---|---|
| URL path | `/api/v2/users` | explicit and easy to route; the URL changes |
| Header | `Api-Version: 2` | clean URLs; easy to miss |
| Media type | `Accept: application/vnd.example.v2+json` | precise; awkward to test by hand |
| Query | `/users?version=2` | easy to try; clutters every URL |

URL versioning is the common default for public APIs. Bump the version only for breaking changes; add compatible changes to the current one. When a version is going away, announce it with the `Deprecation` header (RFC 9745) and `Sunset` header (RFC 8594), plus a `Link` to the successor. One source wrote `Deprecation: true`, which is the shape from earlier drafts; the published RFC uses a date such as `Deprecation: @1767225600`. Not run here, stated from the RFCs. Removal itself is covered in [migrations-and-deprecation](migrations-and-deprecation.md).

## Idempotency for retried writes

Any write that can be retried (by a client, a proxy, a queue) must either honor an idempotency key or be documented as unsafe to retry. Accepting the header is the contract; storing the key with the result is the implementation.

**Derive the key from the intent, not the attempt.** It must stay the same across retries of one intent and differ between two intents.

```ts
crypto.randomUUID()               // wrong: a new key per attempt, every retry charges again
`${userId}:${amount}`             // wrong: two real 50-dollar charges collapse into one
`${orderId}:${Date.now()}`        // wrong: a timestamp is a new key per attempt
req.headers["idempotency-key"]    // right: the client makes it once and reuses it
`charge:v1:${orderId}`            // right: derived from an immutable id
```

The key comes from the client or the event that started the work, never from the layer doing the retry.

**Claim it atomically.** Checking "have I seen this key?" and then acting is a race; two concurrent retries both see "no". Let a unique constraint pick the winner.

**Guard the payload.** Store a hash of the request with the key. The same key with a different body is a client bug; fail loudly (422) instead of replaying the first response.

**Decide what an in-flight duplicate gets.** Reject with 409 (simplest), wait for the first result with a time limit, or return 202 with a status URL. Never let the second call through because the first "seems stuck"; an attempt whose fate is unknown is exactly when a duplicate costs most.

**Three outcomes, not two.** A timeout means unknown, not failed. Record the intent before calling out, so a crash between the call and the reply leaves a record that something must reconcile.

**Retention outlives every retry path**, including a dead-letter queue replayed a week later and a payment dispute window. A one-day key behind a seven-day queue is a duplicate waiting to happen.

The claim, payload guard, in-flight 409 and replay were run here against SQLite with a primary key on the idempotency key:

```text
first call        claimed, do the work
retry in flight   409 still running
same key, new body 422 same key, different payload
retry after done  replay stored response
```

Source correction. One source showed an idempotency middleware that looked the key up in a cache and stored the response afterwards. That is the check-then-act race described above, and it never compares payloads. Use an atomic claim (a unique insert, or a set-if-absent operation in the cache) and store the request hash.

No queue gives exactly-once delivery across a consumer crash, because the broker's acknowledgment and your side effect are not one transaction. Design consumers to be idempotent. Duplicates are not rare either; they cluster exactly when a dependency is degraded and everything retries.

## Types that make misuse hard

**Discriminated unions for variants**, so each state carries exactly its own fields and the compiler narrows them.

```ts
type TaskStatus =
  | { type: "pending" }
  | { type: "in_progress"; assignee: string; startedAt: Date }
  | { type: "done"; completedAt: Date; completedBy: string }
  | { type: "cancelled"; reason: string };
```

**Separate input and output types.** What a caller sends (`CreateTaskInput`) is not what the system returns (`Task`, with id and timestamps).

**Branded ids**, so a `UserId` cannot be passed where a `TaskId` is expected.

```ts
type TaskId = string & { readonly __brand: "TaskId" };
type UserId = string & { readonly __brand: "UserId" };
```

Passing a `UserId` to a function that takes a `TaskId` failed to compile in the same scratch check.

## A worked brief

A URL shortener needs to create short links, resolve a slug, and read click statistics. Clients are a browser extension and a mobile app, so the contract must stay compatible. Destination URLs come from untrusted users, slugs are 6 to 12 URL-safe characters, operators must tell a missing slug from an expired one without the public API exposing storage details, and statistics may lag by a minute. Custom slugs, default expiry and whether statistics need auth are undecided.

A lean contract for it:

- `POST /links` with `{ url }` returns 201 and `{ slug, url, createdAt }`. Validate the URL scheme (http and https only) and length at the boundary. Accept an `Idempotency-Key` so a retried create does not mint two slugs.
- `GET /{slug}` redirects, or returns 404 for both missing and expired slugs. Log the real reason for operators; do not put it in the public response.
- `GET /links/{slug}/stats` returns counts with an `asOf` timestamp, so the one-minute lag is part of the contract instead of a surprise.
- Leave out custom slugs and expiry fields until they are decided. Adding optional fields later is safe; removing them is not. In a headless run, state these as open decisions in the report.

## Checklist

- [ ] Every operation has typed input and output.
- [ ] One error format across the surface.
- [ ] Validation only at the boundaries, including third-party responses.
- [ ] Every list is paginated, and cursors include a tiebreaker.
- [ ] New fields are additive and optional; enum additions are announced and tolerated.
- [ ] Naming matches the house style everywhere.
- [ ] Docs or types are committed with the implementation.
- [ ] Each retriable write honors an idempotency key or is documented as unsafe to retry, with an atomic claim, a payload guard, a chosen in-flight response and long enough retention.

## Related

- [module-design](module-design.md) for the interface as the test surface and deep modules.
- [migrations-and-deprecation](migrations-and-deprecation.md) for deprecation, retiring a version or endpoint.
- [implementation-slices](implementation-slices.md) for contract-first slices, building both sides in parallel.
- [api-cli-and-job-checks](../verify-work/api-cli-and-job-checks.md) for API verification, proving the contract works.
- [error-handling-review](../code-review/error-handling-review.md) for error handling, how reviewers check the failure side.
- [concurrency-and-state](../code-review/concurrency-and-state.md) for races, the check-then-act problem in review.
