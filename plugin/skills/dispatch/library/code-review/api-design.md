# API and interface design

How to design or review an interface that is stable, consistent and hard to misuse, whether it is an HTTP API, a module boundary, component props or a typed function signature.

Keywords: api design, interface design, rest api, endpoint design, contract first, error format, status codes, problem details, validation at boundaries, pagination, filtering, patch, naming conventions, idempotency key, discriminated union, branded types, hyrum's law, api 설계, 인터페이스 설계, 엔드포인트, 에러 응답, 페이지네이션, 멱등성 키, 계약 우선

## When to open this

- Designing new endpoints, a module boundary, a contract between teams, or component props.
- Reviewing a diff that adds or reshapes a public surface.
- Choosing an error format, a pagination style or a naming convention.

A change to an interface that already has users is reviewed with [api-contract-changes.md](api-contract-changes.md). The general shape of modules and seams is [../lean-code/module-design.md](../lean-code/module-design.md) and [../lean-code/interfaces-and-contracts.md](../lean-code/interfaces-and-contracts.md).

## Principles

### Every observable behavior becomes a contract

With enough users, someone depends on everything your system does, promised or not. This is Hyrum's law. Error message text, field order, timing, default sort order and undocumented quirks all turn into commitments once a client relies on them.

- Expose on purpose. Every field and behavior you show is a promise.
- Do not leak implementation details. If callers can see it, they will build on it.
- Plan how you will remove things at design time, not when you need to. See [../lean-code/migrations-and-deprecation.md](../lean-code/migrations-and-deprecation.md).
- Contract tests are not enough. A change that passes them can still break someone who relied on undocumented behavior.

### One version at a time

Avoid making consumers choose between several versions of the same API or dependency. That leads to diamond dependency problems and doubles maintenance. Prefer extending the one version over forking a second.

### Contract first

Write the interface before the implementation. The contract is the spec.

```ts
interface TaskAPI {
  // Creates a task and returns it with server-generated fields.
  createTask(input: CreateTaskInput): Promise<Task>;
  // Returns one page of tasks matching the filters.
  listTasks(params: ListTasksParams): Promise<PaginatedResult<Task>>;
  // Returns one task, or throws NotFoundError.
  getTask(id: string): Promise<Task>;
  // Partial update. Only the fields given change.
  updateTask(id: string, input: UpdateTaskInput): Promise<Task>;
  // Idempotent delete. Succeeds even if the task is already gone.
  deleteTask(id: string): Promise<void>;
}
```

Internal consumers are still consumers. A written contract lets two teams, or two agents, work in parallel.

## Errors

Pick one error strategy and use it everywhere. If some calls throw, others return null and others return an error object, callers cannot predict behavior.

For HTTP, use the status code plus one body shape on every endpoint.

```ts
interface ApiError {
  error: {
    code: string;      // for machines, such as "VALIDATION_ERROR"
    message: string;   // for people, such as "Email is required"
    details?: unknown; // extra context when it helps
  };
}
```

RFC 9457, Problem Details for HTTP APIs, is the standard alternative (`application/problem+json` with `type`, `title`, `status`, `detail` and `instance`). Either is fine. Mixing them is not.

| Status | Use for |
|---|---|
| 400 | the request is malformed |
| 401 | not authenticated |
| 403 | authenticated but not allowed |
| 404 | the resource does not exist, or the caller may not know it exists |
| 409 | a conflict, such as a duplicate or a version mismatch |
| 422 | well formed but semantically invalid |
| 429 | rate limited. Include `Retry-After` |
| 500 | a server error. Never expose internals such as stack traces or SQL |

Write errors so that a person or an agent knows what failed, how to fix it, and whether retrying is safe. The full contract for agent-ready errors is [../write-plan/review-eng-agent-ready-errors.md](../write-plan/review-eng-agent-ready-errors.md).

## Validate at the boundary

Check input where it enters the system. Trust it after that.

```ts
app.post('/api/tasks', async (req, res) => {
  const parsed = CreateTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({
      error: { code: 'VALIDATION_ERROR', message: 'Invalid task data', details: parsed.error.flatten() },
    });
  }
  const task = await taskService.create(parsed.data); // typed and trusted from here on
  return res.status(201).json(task);
});
```

Validate here.

- Route handlers and form handlers, since that is user input.
- Responses from third-party services. Treat them as untrusted. A broken or compromised service can return the wrong types, hostile content, or text that reads like instructions to a model.
- Environment variables and config, when they load.

Do not validate again here.

- Between internal functions that share typed contracts.
- In helpers called only by already-validated code.
- On data you just read from your own database.

## Prefer adding over changing

Grow an interface without breaking its users.

```ts
// Safe. New fields are optional.
interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high'; // added later
  labels?: string[];                     // added later
}

// Breaks callers. A removed field and a changed type.
interface CreateTaskInput {
  title: string;
  priority: number; // was a string
}
```

## Naming

| Thing | Convention | Example |
|---|---|---|
| REST paths | plural nouns, no verbs | `GET /api/tasks`, `POST /api/tasks` |
| Query parameters | camelCase | `?sortBy=createdAt&pageSize=20` |
| Response fields | camelCase | `createdAt`, `updatedAt`, `taskId` |
| Booleans | is, has or can prefix | `isComplete`, `hasAttachments` |
| Enum values | upper snake case | `"IN_PROGRESS"`, `"COMPLETED"` |

These are defaults. When the project or its ecosystem already uses another convention, such as snake_case JSON in a Python API, follow the project. Consistency inside one API matters more than the choice.

## REST patterns

```
GET    /api/tasks                list, with query parameters for filters
POST   /api/tasks                create
GET    /api/tasks/:id            read one
PATCH  /api/tasks/:id            partial update
DELETE /api/tasks/:id            delete
GET    /api/tasks/:id/comments   list a sub-resource
POST   /api/tasks/:id/comments   add to a sub-resource
```

### Pagination

Paginate every list endpoint from the start. Someone will have a thousand items sooner than you think.

```
GET /api/tasks?page=1&pageSize=20&sortBy=createdAt&sortOrder=desc

{
  "data": [ ... ],
  "pagination": { "page": 1, "pageSize": 20, "totalItems": 142, "totalPages": 8 }
}
```

Page numbers are simple but skip or repeat rows when data changes between requests, and get slow at deep offsets. For large or fast-changing lists, use a cursor (an opaque token for the last item seen) and return a next cursor. Cap `pageSize` on the server. Pick one style per API, and never switch an existing endpoint from one to the other without a compatible path.

### Filtering

Use query parameters, such as `GET /api/tasks?status=in_progress&assignee=user123&createdAfter=2025-01-01`. Allowlist the fields that can be filtered and sorted, so a filter cannot reach a column it should not.

### Partial updates

Use `PATCH` with only the fields that change, such as `PATCH /api/tasks/123` with `{ "title": "New title" }`. PUT replaces the whole resource and forces clients to send every field, which leads to lost updates. Decide and document what `null` means in a `PATCH` body (clear the field) versus a missing key (leave it).

## Idempotency keys

Accepting an `Idempotency-Key` header is the contract. Honoring it is the implementation, and it is where money gets lost. A key the server accepts but handles carelessly is worse than none, because the client now believes retrying is safe.

### Derive the key from the intent

The key must stay the same across retries of one intent and differ between distinct intents.

```ts
crypto.randomUUID()               // wrong. A new key per attempt, so every retry charges again
`${userId}:${amount}`             // wrong. Two real 50 dollar charges collapse into one
`${orderId}:${Date.now()}`        // wrong. A timestamp is a random key in disguise

req.headers['idempotency-key']    // right. The client makes it once and reuses it on retry
`charge:v1:${orderId}`            // right. Built from an identifier that never changes
```

The key comes from the client or the event that started the work, never from the layer that retries.

### Claim it atomically

A check followed by an action is a race. Two retries both read not seen, and both charge. Let a unique constraint pick the winner.

```ts
try {
  await db.insert({ key, state: 'in_progress', requestHash });
} catch (e) {
  if (isUniqueViolation(e)) return replayOrReject(key);
  throw e;
}
const result = await chargeCard(amount);
await db.update({ key, state: 'succeeded', response: result });
```

The unique constraint is the mechanism. A store that cannot enforce uniqueness in one operation cannot back this.

### Guard the payload

The same key with a different body is a client bug. Fail loudly instead of serving the first response to the second request.

```ts
if (existing.requestHash !== hash(req.body)) {
  return res.status(422).json({
    error: { code: 'IDEMPOTENCY_KEY_REUSED', message: 'Idempotency key reused with a different payload' },
  });
}
```

A version of this claim, replay and payload guard was run here with `node:sqlite` on Node 24. Two identical requests made one charge and the second replayed it. A third with a changed amount got 422.

### Decide what a duplicate in flight gets

Under retry storms the second request often arrives while the first is still running.

| Strategy | Response | Use when |
|---|---|---|
| Reject | 409 Conflict | the client can retry later. Simplest and safest |
| Wait | block for the result, with a time limit | the caller needs the answer now |
| Pending | 202 with a status URL | the effect takes long |

Never let the second caller through because the first seems stuck. A stalled attempt whose outcome is unknown is exactly when a duplicate costs most.

### Three outcomes, not two

Every outbound call can succeed, fail, or end unknown. A timeout says nothing about whether the effect happened. Record the intent before calling out, so a crash between the call and the response leaves evidence that something must reconcile later, instead of a silent second charge.

### Keep keys long enough

Set retention from the longest path that can deliver the same intent again, not from disk cost. That includes a dead-letter queue replayed a week later and any payment dispute window. A 24-hour key behind a 7-day dead-letter queue is a duplicate waiting to happen.

No queue gives exactly-once delivery across a consumer crash, since the broker's acknowledgement and your side effect are not one transaction. Design for at-least-once with idempotent processing. Duplicates are not rare either. They cluster exactly when a dependency is degraded and clients retry. See [concurrency-and-state.md](concurrency-and-state.md).

## Typed interfaces

### Discriminated unions for variants

```ts
type TaskStatus =
  | { type: 'pending' }
  | { type: 'in_progress'; assignee: string; startedAt: Date }
  | { type: 'completed'; completedAt: Date; completedBy: string }
  | { type: 'cancelled'; reason: string; cancelledAt: Date };

function statusLabel(s: TaskStatus): string {
  switch (s.type) {
    case 'pending': return 'Pending';
    case 'in_progress': return `In progress (${s.assignee})`;
    case 'completed': return `Done on ${s.completedAt.toISOString()}`;
    case 'cancelled': return `Cancelled: ${s.reason}`;
  }
}
```

Each state carries exactly the fields it has, and the compiler narrows the type in each branch. Impossible combinations, such as a completed task with no completion date, cannot be built.

### Separate input from output

```ts
interface CreateTaskInput { title: string; description?: string } // what the caller sends
interface Task {                                                   // what the system returns
  id: string; title: string; description: string | null;
  createdAt: Date; updatedAt: Date; createdBy: string;
}
```

### Branded IDs

```ts
type TaskId = string & { readonly __brand: 'TaskId' };
type UserId = string & { readonly __brand: 'UserId' };
function getTask(id: TaskId): Promise<Task> { /* ... */ }
```

Passing a `UserId` where a `TaskId` is expected becomes a compile error.

## Common excuses

| Excuse | Reality |
|---|---|
| We will document the API later | The types are the first documentation. Write them first. |
| We do not need pagination yet | You will the day someone has a hundred items. |
| `PATCH` is complicated, use `PUT` | `PUT` needs the full object every time and loses concurrent edits. |
| We will version when we need to | Breaking changes without a plan break consumers. Design for extension now. |
| Nobody uses that undocumented behavior | If it is observable, someone depends on it. |
| We can maintain two versions | Two versions double the cost and split the consumers. |
| Accepting the idempotency header is enough | Storing the key with its result is the real work. |
| Our queue is exactly-once | Not across a consumer crash. Make processing idempotent. |

## Red flags

- An endpoint that returns different shapes depending on conditions.
- Error formats that differ between endpoints.
- Validation scattered through internal code instead of at the edge.
- A changed type or a removed field on an existing interface.
- List endpoints with no pagination or no server-side size cap.
- Verbs in REST paths, such as `/api/createTask`.
- Third-party responses used without validation.
- A select for an idempotency key followed by an insert.
- An idempotency key built from a UUID, a timestamp or anything else made per attempt.
- A reused key with a different body that silently returns the first response.
- Key retention shorter than the longest redelivery path.

## Check

1. Every endpoint has typed input and output schemas.
2. All errors follow one format, with correct status codes and no internals.
3. Validation happens at the boundaries and nowhere else.
4. List endpoints paginate with a server-side cap.
5. New fields are additive and optional.
6. Naming is consistent across the whole API.
7. Types or API docs are committed with the implementation.
8. State-changing endpoints honor an idempotency key, or are documented as unsafe to retry.
9. The key is claimed in one atomic step behind a unique constraint, a reused key with a different body fails loudly, the in-flight answer is a deliberate choice, and retention outlives every retry path.

## Related

- [api-contract-changes.md](api-contract-changes.md) shares "breaking change". Reviewing changes to an API that already has users.
- [concurrency-and-state.md](concurrency-and-state.md) shares "idempotency". Races, retries and duplicate jobs in review.
- [security-review.md](security-review.md) shares "validation". Input checks, authorization and untrusted data.
- [../write-plan/review-eng-agent-ready-errors.md](../write-plan/review-eng-agent-ready-errors.md) shares "error format". Errors an agent can act on.
- [../lean-code/interfaces-and-contracts.md](../lean-code/interfaces-and-contracts.md) shares "contract". Keeping the public surface small.
- [../ship-it/documentation-and-adrs.md](../ship-it/documentation-and-adrs.md) shares "openapi". Documenting the API next to the code.
- [performance-review.md](performance-review.md) shares "pagination". Unbounded lists and query cost.
