# Reviewing API contract changes

How to review a diff that changes an interface other code already depends on, decide what counts as breaking, and keep old clients, stored data and docs working.

Keywords: breaking change, backward compatibility, api versioning, deprecation, sunset, contract change, removed field, changed type, status code change, webhook schema, sdk compatibility, mobile clients, openapi drift, 하위 호환성, 호환성 깨짐, 브레이킹 체인지, api 버전, 지원 중단, 계약 변경, 웹훅 스키마

## When to open this

- The diff touches routes, controllers, serializers, response types, an OpenAPI or GraphQL schema, a public module's exports, a CLI's flags, a webhook payload, an event schema or an SDK.
- A field, parameter, status code, default or error shape changes anywhere a caller outside this change can see it.

Designing a new interface is [api-design.md](api-design.md). Version numbers and release notes for a breaking change are [../ship-it/release-versioning-changelog.md](../ship-it/release-versioning-changelog.md).

## Procedure

1. List every public surface the diff touches. Endpoints, exported functions and types, CLI commands and flags, config keys, environment variables, events and webhooks, database columns other services read.
2. For each, write the before and after contract. Inputs, outputs, status codes, errors, defaults, ordering, auth requirements.
3. Find every consumer. Search the repo, other packages in a monorepo, the SDKs, the mobile and web clients, the docs examples and the tests. Callers outside the repo count even when you cannot see them, so ask who they are.
4. Classify each change with the table below.
5. For each breaking change, check that the diff carries a migration path, or flag it.
6. Check that the docs and the API description match the new contract.

## What breaks callers

| Change | Breaking? | Why |
|---|---|---|
| Remove a response field | yes | clients that read it get undefined |
| Rename a field, endpoint or flag | yes | same as a removal, unless the old name stays as an alias |
| Change a field's type (string to number, object to array) | yes | parsers and typed clients fail |
| Add a required parameter to an existing call | yes | old requests are now rejected |
| Change the HTTP method or a success status (200 to 201) | yes | clients check them |
| Make a public endpoint require auth, or tighten a permission | yes | old callers start getting 401 or 403. Sometimes necessary, never silent |
| Change an error's code or shape | yes | clients branch on them |
| Change a default value or the default sort order | often | callers that relied on the old default get different results |
| Narrow accepted input (shorter max length, stricter format) | often | previously valid requests now fail, including stored data replayed |
| Switch pagination style (offset to cursor), change page size or default limit | yes, unless both work | clients page wrongly or miss rows |
| Add an enum value to a response | often | exhaustive switches in clients hit the default or crash |
| Add an optional request parameter | no | old requests still work |
| Add a response field | usually no | strict clients that reject unknown fields can still break |
| Loosen accepted input | usually no | but every consumer of the stored value now sees new shapes. See [correctness-and-edge-cases.md](correctness-and-edge-cases.md) |

When unsure whether something breaks, treat it as breaking.

Remember Hyrum's law. Error message text, field order, timing and undocumented quirks can be depended on too. A change to them is not breaking by contract, but say in the review when a known client relies on one.

## Who gets hurt

- Clients on older versions. Mobile apps cannot be force-updated, so an app from last year must still work. Desktop apps and embedded devices are the same.
- Stored data. Records written in the old shape, queued messages, cached responses and saved client state will be read by the new code.
- Rolling deploys. For minutes, old and new servers answer side by side, and old and new clients talk to both. See [data-and-migrations.md](data-and-migrations.md).
- Webhook and event subscribers. They parse your payload in code you do not control. Changing an event schema needs notice to subscribers, a version field in the payload, or a new event type.
- SDKs and client libraries. A server change may need a matching SDK release, and old SDK versions keep calling the server.

## Versioning

- A breaking change needs a version bump of the API (such as `/v1` to `/v2`) or a negotiated version (a header or a date-based version), plus a semver major bump for libraries.
- Use one versioning style per API. Mixing URL versions, header versions and query parameter versions in one API confuses everyone.
- Keep version-specific logic in one place, such as an adapter or a serializer per version, not scattered through controllers.
- Prefer not to break at all. Add the new field next to the old one, accept both inputs, keep the old path as an alias. A second version doubles maintenance.

## Deprecation

When something must go, follow this order.

1. Add the replacement and ship it.
2. Mark the old one deprecated. In docs and changelog, in code (`@deprecated` in JSDoc, a runtime warning), and for HTTP with the `Deprecation` and `Sunset` response headers (RFC 9745 and RFC 8594) so clients can detect it. (Header details not verified here against every framework.)
3. Publish a migration guide with a sunset date.
4. Measure who still calls the old path, with logs or metrics, and reach out to them.
5. Remove it only after the date and once usage is near zero.

The full deprecation and expand-and-contract method is in [../lean-code/migrations-and-deprecation.md](../lean-code/migrations-and-deprecation.md).

## Consistency checks for new or changed endpoints

- The error format matches the neighboring endpoints. Same fields, same codes, correct statuses. A 200 with an error body, or a 500 for a validation failure, is a finding.
- No error leaks internals such as stack traces, SQL or file paths.
- Rate limiting matches similar endpoints. A new endpoint without the limit its siblings have is a finding.
- Paginated responses include the total or a next-page indicator, like their siblings.
- Auth requirements match the intent and the siblings.

## Docs drift

A contract change is not done until the description matches.

- The OpenAPI or GraphQL schema reflects the new endpoints, parameters and types.
- README and API docs no longer describe the old behavior.
- Example requests and responses still work. Run them if you can.
- New endpoints and parameters are documented at all.
- The changelog names the breaking change and how to migrate.

## Severity

- Must fix. An unannounced breaking change to a public contract, a removed field with known consumers, a changed webhook schema with no notice, a tightened auth requirement with no migration plan, docs that now describe behavior that does not exist.
- Should fix. A mixed versioning style, a deprecation with no sunset date, an inconsistent error format on a new endpoint, a missing rate limit that siblings have.
- Question. When you cannot see the consumers, ask who calls this before rating it.

See [severity-and-reporting.md](severity-and-reporting.md) for the report format.

## Common mistakes

- Checking only the callers inside the diff.
- Treating an added enum value as harmless.
- Forgetting that mobile clients from a year ago still exist.
- Renaming a field in the serializer while the database and old clients keep the old name.
- Updating the code and the tests but not the API description.

## Related

- [api-design.md](api-design.md) shares "api versioning". How to design the contract in the first place.
- [data-and-migrations.md](data-and-migrations.md) shares "backward compatibility". Old code and new schema during a rolling deploy.
- [correctness-and-edge-cases.md](correctness-and-edge-cases.md) shares "enum". Following a new value through every consumer.
- [../ship-it/release-versioning-changelog.md](../ship-it/release-versioning-changelog.md) shares "breaking change". Semver bumps and migration notes.
- [../ship-it/documentation-release.md](../ship-it/documentation-release.md) shares "docs drift". Updating docs after the change.
- [../lean-code/migrations-and-deprecation.md](../lean-code/migrations-and-deprecation.md) shares "deprecation". Expand and contract, and removing old paths safely.
