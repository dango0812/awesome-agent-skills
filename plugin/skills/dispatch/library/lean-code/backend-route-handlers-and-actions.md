# Route Handlers and Server Actions

How to build every Next.js App Router server entry point (Route Handler or Server Action) on one request pipeline, with auth, validation, user scoping, errors, rate limits, streaming, post-response work and time limits that hold up on Vercel.

Keywords: route handler, server action, request pipeline, app router, next.js 16, zod validation, error shape, status codes, idempotency key, rate limiting, upstash ratelimit, after(), maxduration, fluid compute, nodejs runtime, streaming response, vercel cron, workflow, request body limit, 백엔드, api 라우트, 서버 액션, 요청 파이프라인, 입력 검증, 에러 응답, 레이트 리밋, 백그라운드 작업, 타임아웃

## When to open this

- You are adding or changing a `route.ts` file or a `'use server'` function.
- You need to decide whether a mutation should be a Server Action or a Route Handler.
- A handler streams, runs long, does work after the response, or is called by a cron job or another service.
- The app mounts Hono or tRPC inside a catch-all Route Handler. The pipeline below still applies, it just lives in that framework's middleware.

This file is about building. Reviewing an existing app for the same holes is [../code-review/security-nextjs.md](../code-review/security-nextjs.md). The general error format and idempotency design are in [../code-review/api-design.md](../code-review/api-design.md).

Facts below were checked against nextjs.org and vercel.com docs on 2026-12-12. Limits change, so read the current page before you quote a number to a user.

## Route Handler or Server Action

Both are public HTTP endpoints. A Server Action is a POST that anyone can send, whether or not your UI shows the form, and the Next.js docs say to treat every action as an untrusted entry point. The choice is about who calls it and what comes back, not about safety.

| Use a Server Action when | Use a Route Handler when |
|---|---|
| Your own React UI submits a form or runs a mutation | Another service, a webhook, a cron job or a mobile client calls it |
| You want the re-rendered page back in the same round trip | You need a stable URL, a method other than POST, or custom headers |
| The payload fits the action body limit (1 MB by default) | You stream a long response, such as model output or a file |
| One mutation at a time per client is fine | The client needs parallel requests |

Things the docs state that change the design:

- The client dispatches Server Actions one at a time. A second action waits for the first. `Promise.all` over actions from the client does not run them in parallel.
- When an action calls `updateTag`, `revalidatePath`, `refresh`, `redirect` or sets a cookie, the response carries both the return value and the re-rendered route.
- `redirect` throws, so code after it never runs. Revalidate before you redirect.
- Action IDs change between builds. A tab still running the previous build can hit "Failed to find Server Action". Show a retry path instead of a hard failure.
- Read data in Server Components or GET Route Handlers, not in actions. Actions are for mutations.

## One pipeline for every entry point

Run the same steps in the same order in every handler and action. When the order is fixed, a missing step is easy to see in review.

1. Read the raw input with a size limit you chose.
2. Authenticate. No session gives 401 (or a redirect to login in an action).
3. Rate limit, keyed by user and, for anonymous routes, by IP.
4. Validate params, query and body with a schema. Bad input gives 400.
5. Authorize by scoping the query to the user. Rows the user does not own behave as missing (404).
6. Claim the idempotency key, if the write is one a client may retry.
7. Do the work, in one transaction when it touches more than one row.
8. Shape the response to what the caller needs, never a raw row.
9. Schedule follow-up work with `after()` or a queue.

Keep the pieces in `server-only` modules so a client import fails the build.

```ts
// lib/server/http.ts
import 'server-only';
import { z } from 'zod';
import { PostgresError } from 'postgres';

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: unknown,
    public headers?: HeadersInit,
  ) {
    super(message);
  }
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, 'BAD_JSON', 'Body must be valid JSON');
  }
}

export function errorResponse(err: unknown, requestId: string): Response {
  if (err instanceof HttpError) {
    return Response.json(
      { error: { code: err.code, message: err.message, details: err.details, requestId } },
      { status: err.status, headers: err.headers },
    );
  }
  if (err instanceof z.ZodError) {
    return Response.json(
      { error: { code: 'VALIDATION_ERROR', message: 'Invalid request', details: z.flattenError(err), requestId } },
      { status: 400 },
    );
  }
  if (err instanceof PostgresError && err.code === '23505') {
    return Response.json(
      { error: { code: 'CONFLICT', message: 'Already exists', requestId } },
      { status: 409 },
    );
  }
  // Unknown failure. Log the details, return nothing internal.
  console.error(JSON.stringify({ level: 'error', requestId, name: (err as Error)?.name, message: (err as Error)?.message }));
  return Response.json(
    { error: { code: 'INTERNAL', message: 'Something went wrong', requestId } },
    { status: 500 },
  );
}
```

A Route Handler built on it. `RouteContext` is the typed helper the Next.js docs use for `params`, which is a promise from Next 15 on.

```ts
// app/api/notes/[id]/route.ts
import { z } from 'zod';
import { requireUser } from '@/lib/server/auth';
import { limitOrThrow } from '@/lib/server/rate-limit';
import { errorResponse, HttpError, readJson } from '@/lib/server/http';
import { sql } from '@/lib/server/db';

const Params = z.object({ id: z.uuid() });
const Body = z.strictObject({
  title: z.string().trim().min(1).max(MAX_TITLE_LENGTH),
  body: z.string().max(MAX_BODY_LENGTH),
});

export async function PATCH(request: Request, ctx: RouteContext<'/api/notes/[id]'>) {
  const requestId = crypto.randomUUID();
  try {
    const user = await requireUser();
    await limitOrThrow(`notes:write:${user.id}`);
    const { id } = Params.parse(await ctx.params);
    const input = Body.parse(await readJson(request));

    const [note] = await sql`
      update notes
      set title = ${input.title}, body = ${input.body}, updated_at = now()
      where id = ${id} and user_id = ${user.id}
      returning id, title, updated_at`;
    if (!note) throw new HttpError(404, 'NOT_FOUND', 'Note not found');

    return Response.json(note);
  } catch (err) {
    return errorResponse(err, requestId);
  }
}
```

Points that are easy to get wrong:

- `await request.json()` on a bad body throws a `SyntaxError`. Without `readJson` that becomes a 500.
- `z.strictObject` rejects unknown keys, so a client cannot slip in `user_id` or `role`. Never spread the parsed body into an update.
- The ownership check is in the `where` clause. Loading by ID and comparing afterwards fails open the day someone forgets the comparison.
- Query strings arrive as strings. Use `z.coerce.number()` or an explicit transform for numeric query params, and cap page sizes on the server.

## Server Actions on the same pipeline

An action returns a value to your own UI, so expected failures are return values, and only unexpected ones throw. A typed result keeps `useActionState` simple.

```ts
// app/notes/actions.ts
'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/server/auth';
import { checkLimit } from '@/lib/server/rate-limit';
import { renameNoteForUser } from '@/lib/server/notes';

type Result =
  | { ok: true }
  | { ok: false; code: 'VALIDATION_ERROR'; fieldErrors: Record<string, string[] | undefined> }
  | { ok: false; code: 'NOT_FOUND' | 'RATE_LIMITED' };

const Rename = z.strictObject({ id: z.uuid(), title: z.string().trim().min(1).max(MAX_TITLE_LENGTH) });

export async function renameNote(_prev: Result | null, formData: FormData): Promise<Result> {
  const user = await requireUser();
  if (!(await checkLimit(`notes:write:${user.id}`))) return { ok: false, code: 'RATE_LIMITED' };

  const parsed = Rename.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, code: 'VALIDATION_ERROR', fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const found = await renameNoteForUser(user.id, parsed.data.id, parsed.data.title);
  if (!found) return { ok: false, code: 'NOT_FOUND' };

  revalidatePath('/notes');
  return { ok: true };
}
```

- The page that renders the form checking the session does not protect the action. The docs are explicit that the action must check again.
- Take an ID plus the change from the client, and read everything else from the database using the session. A well-formed object from the client can still point at a row the caller does not own.
- Do not pass secrets or trusted IDs through `.bind(...)`. Bound arguments travel in the clear, as [../code-review/security-nextjs.md](../code-review/security-nextjs.md) explains.
- Keep the data access in a `server-only` module (a Data Access Layer, in the Next.js docs' words) and keep the action thin. The same functions then serve a Route Handler and a test.

## Errors and status codes

Use one error body everywhere. The shape and the status table are in [../code-review/api-design.md](../code-review/api-design.md). For this stack:

- 400 for schema failures and bad JSON, with field errors from `z.flattenError` for forms.
- 401 for no session, 403 only when the user may know the resource exists, 404 for rows outside their scope.
- 409 for a unique violation, which postgres.js reports as a `PostgresError` with `code` `'23505'`.
- 413 if you enforce your own body cap. Vercel itself answers 413 `FUNCTION_PAYLOAD_TOO_LARGE` above its request body limit.
- 429 with `Retry-After` from the rate limiter.
- 500 with a request ID and nothing else. Production builds hide Server Component error details, but a Route Handler returns whatever you send.

## Rate limits on serverless

In-memory counters reset on every new instance, so they do nothing on Vercel. Use a shared store. The Upstash SDK talks to Redis over HTTP, and its docs show this shape (the 10 per 10 seconds is their example rate, not a recommendation).

```ts
// lib/server/rate-limit.ts
import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { after } from 'next/server';
import { HttpError } from './http';

const WINDOW_SECONDS = 10;
const writes = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, `${WINDOW_SECONDS} s`),
});

export async function checkLimit(key: string): Promise<boolean> {
  const { success, pending } = await writes.limit(key);
  after(() => pending); // background bookkeeping must finish after the response
  return success;
}

export async function limitOrThrow(key: string) {
  if (!(await checkLimit(key))) {
    throw new HttpError(429, 'RATE_LIMITED', 'Too many requests', undefined, { 'Retry-After': String(WINDOW_SECONDS) });
  }
}
```

- The Upstash docs say the `pending` promise (analytics, multi-region sync) must be awaited with `waitUntil` on serverless. On Next.js, `after()` is the documented wrapper over the platform's `waitUntil`.
- Key login limits by account as well as by IP. Anonymous routes need an IP key, and the IP must come from a header your platform sets, not one the client can forge.
- Give expensive routes (model calls, email, uploads) their own, tighter limiter.

## Idempotency for retried writes

A POST that charges, sends or creates something must survive a client retry. Accept an `Idempotency-Key`, claim it with a unique constraint in the same transaction as the write, and return the stored result for a repeat. The design, including what a duplicate in flight should get, is in [../code-review/api-design.md](../code-review/api-design.md). The atomic claim is a database job, shown in [backend-postgres-access.md](backend-postgres-access.md).

## Streaming responses

A Route Handler can return a `Response` whose body is a `ReadableStream`. Use it for model output and large downloads. Points that matter on Vercel:

- Streaming time counts toward `maxDuration`. A stream that outlives it is cut off.
- Non-streamed function responses are limited to 4.5 MB. Streamed responses are not subject to that limit.
- Set `Cache-Control: no-store` on per-user streams.
- Pass `request.signal` to upstream calls so a closed tab stops the work you pay for.

The full pattern for streaming a Claude response is in [backend-ai-features.md](backend-ai-features.md).

## Work after the response

| Need | Use | What the docs promise |
|---|---|---|
| Logging, analytics, cache warming | `after()` from `next/server` | Runs after the response, in the same process, up to the route's `maxDuration`. Best effort, not retried. Runs even when the handler threw or called `redirect` |
| Emails, payments, AI pipelines, multi-step jobs | A durable workflow or queue | Retries failed steps, survives crashes and deploys. The Next.js guide shows Workflow SDK, which runs on Vercel Workflow |
| Fan-out of background messages | Vercel Queues (beta) | At-least-once delivery with retries, so consumers must be idempotent |
| Scheduled work | Vercel Cron Jobs | Can run twice, can overlap a slow previous run, can be missed |

The Next.js rule of thumb is a good one. If losing the work would be a bug, do not use `after()`.

- In Route Handlers and Server Actions you may call `cookies()` and `headers()` inside `after()`. In Server Components you must read them before and pass the values in.
- Inngest-style step functions follow the same model as Workflow SDK. Each step can run more than once, so each step must be safe to repeat.
- A cron route checks the secret Vercel sends, then does idempotent work.

```ts
// app/api/cron/cleanup/route.ts
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  await deleteExpiredSessions(); // "delete where expires_at < now()" is safe to run twice
  return Response.json({ ok: true });
}
```

Vercel's cron docs recommend a lock against overlapping runs plus reconciliation logic ("set status to X", not "add 10") for duplicate or missed runs.

## Runtime, duration and size limits

- `runtime` defaults to `'nodejs'`, and the route segment config page lists `'edge'` as deprecated. Stay on Node.js. postgres.js, `node:crypto` scrypt and most SDKs need it.
- `maxDuration` is a route segment export (`export const maxDuration = ...`). With Fluid compute, Vercel's default and the Hobby maximum are both 300 seconds. Pro and Enterprise can go to 800 seconds, and a beta allows more per function. A timeout returns 504 `FUNCTION_INVOCATION_TIMEOUT`.
- `after()` callbacks and `waitUntil` promises share that duration and are cancelled at the limit.
- Request bodies are capped at 4.5 MB by default on Vercel. Send large files straight to storage, as in [backend-files-and-storage.md](backend-files-and-storage.md).
- Server Action bodies are capped at 1 MB by default (`experimental.serverActions.bodySizeLimit`). Raise it only with a reason.
- Fluid compute runs several requests in one instance at once. Module-level state is shared between users, so never keep request data in a module variable.
- With Cache Components enabled in Next 16, the old `dynamic`, `revalidate` and `fetchCache` segment options are removed. Per-user GET handlers must still send `Cache-Control: private, no-store`.

## Logging and tracing

- Give each request an ID, put it in every log line and in the error body.
- Log one structured line per request with route, user ID, status and duration. Never log bodies, cookies or `Authorization`.
- Next.js ships OpenTelemetry spans for requests and Route Handlers. Turn them on with an `instrumentation.ts` at the project root that calls `registerOTel({ serviceName })` from `@vercel/otel`. Create custom spans inside the request, not in `register()`.
- What to measure and alert on is in [../ship-it/observability.md](../ship-it/observability.md).

## Testing the pipeline

- `cookies()` and `headers()` need a Next.js request scope, so keep them in one `requireUser()` and test the data functions with an explicit user ID.
- For each protected route or action, write vitest cases for no session (401 or redirect), another user's ID (404), a malformed body (400), an unknown key in the body (400), and the happy path.
- Exported route functions take a `Request`, so a test can call `PATCH(new Request(url, init), { params: Promise.resolve({ id }) })` once `requireUser` is mocked at the module boundary. See [../test-first/test-doubles.md](../test-first/test-doubles.md) for where to put that seam.
- Add one end-to-end test that calls a protected route without a cookie against a running build, since that is the case a proxy matcher bug hides.

## Check

1. Every `route.ts` export and every exported `'use server'` function authenticates, then scopes its query by the session user.
2. Every input (params, query, body, `FormData`) goes through a zod schema, objects are strict, and bad JSON gives 400.
3. Errors use one body shape with a request ID, and nothing internal reaches the client.
4. Expensive and auth routes have a shared-store rate limit, and `pending` is handed to `after()`.
5. Retried writes claim an idempotency key atomically.
6. Server Actions return only what the UI renders and revalidate before redirecting.
7. Work that must not be lost goes to a workflow, queue or cron with idempotent steps, not to `after()`.
8. Cron routes check `CRON_SECRET`, and their work is safe to run twice.
9. The route runs on Node.js, `maxDuration` covers its slowest path including streaming and `after()`, and bodies stay under the platform limits.
10. Tests cover no session, another user's ID and a malformed body for each entry point.

## Related

- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), server actions, csrf, proxy matcher, the review view of the same entry points.
- [../code-review/api-design.md](../code-review/api-design.md), error format, status codes, idempotency key, the contract this pipeline implements.
- [backend-postgres-access.md](backend-postgres-access.md), transactions, user scoping, pooling, the queries step 5 to 7 run.
- [backend-auth-and-sessions.md](backend-auth-and-sessions.md), requireUser, cookies, csrf, how step 2 knows who is calling.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), retries, double submit, jobs, races the pipeline must survive.
- [../ship-it/observability.md](../ship-it/observability.md), structured logs, request id, tracing, what to emit from each handler.
- [../ui-quality/react-perf-waterfalls-and-server.md](../ui-quality/react-perf-waterfalls-and-server.md), after(), parallel awaits, server-side speed of the same handlers.
