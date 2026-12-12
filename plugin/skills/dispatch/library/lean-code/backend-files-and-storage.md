# Files and private storage

How to accept, store, serve and delete user files in a Next.js app on Vercel Blob private storage, with an owning database row, server-chosen paths, size and type checks, authorized delivery or signed URLs, and deletion that leaves no orphans.

Keywords: file upload, private storage, vercel blob, client upload, server upload, handleupload, onbeforegeneratetoken, signed url, presigned url, content type, magic bytes, file size limit, content-disposition, image processing, malware scanning, blob deletion, orphaned files, 파일 업로드, 파일 저장소, 비공개 저장소, 서명된 url, 파일 검증, 파일 삭제, 이미지 처리

## When to open this

- Users upload anything (avatars, attachments, documents, images for an AI feature).
- You need to show or download a private file to its owner, or share it for a limited time.
- Files must be deleted with their record, an account, or after a retention period.

The general upload rules (allowlisted types, size caps, server-generated names, `nosniff`, attachment for active formats) are in [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md) and [../code-review/security-checklist.md](../code-review/security-checklist.md). This file applies them to Vercel Blob.

Checked on 2026-12-12 against vercel.com docs for Vercel Blob (overview, private storage, client uploads, signed URLs, SDK reference) and Vercel function limits.

## Pick the store mode once

| | Private store | Public store |
|---|---|---|
| Write | Authenticated | Authenticated |
| Read | Authenticated, through your function or a signed URL | Anyone with the URL |
| Fits | User documents, anything personal | Public media, marketing images |

- The access mode cannot be changed after the store is created. User content goes in a private store.
- Private storage needs `@vercel/blob` 2.3 or later.
- On Vercel the SDK authenticates with short-lived OIDC tokens by default once the store is connected to the project. `BLOB_READ_WRITE_TOKEN` is a long-lived secret used outside Vercel and by `handleUpload` for browser uploads. Treat it like a database password.

## A database row owns every blob

The blob store does not know your users. The database does.

```sql
create table files (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  pathname text not null unique,       -- where the blob lives, chosen by the server
  original_name text not null,         -- display only
  content_type text not null,          -- from your allowlist, after checking the bytes
  size_bytes bigint,                   -- null until the server reads the stored blob
  status text not null check (status in ('pending', 'ready', 'rejected', 'deleting')),
  created_at timestamptz not null default now()
);
create index files_user_idx on files (user_id, created_at desc);
```

- The server picks the pathname, for example `u/${userId}/${crypto.randomUUID()}`. The user's file name is metadata, never a path.
- Every read, download and delete starts from this row, scoped by `user_id`. Nobody passes a pathname or blob URL in from the client.
- `status` lets a file exist before it is checked, and lets deletion be retried.

## Server uploads for small files

When the file passes through your function, the platform limits apply. Vercel function request bodies are capped at 4.5 MB by default, and Server Action bodies at 1 MB unless `serverActions.bodySizeLimit` is raised. Use a Route Handler.

```ts
// app/api/files/route.ts
import { put } from '@vercel/blob';
import { fileTypeFromBuffer } from 'file-type';

const ALLOWED = new Set(['image/png', 'image/jpeg', 'image/webp', 'application/pdf']);

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  try {
    const user = await requireUser();
    await limitOrThrow(`upload:${user.id}`);

    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) throw new HttpError(400, 'NO_FILE', 'Attach a file');
    if (file.size > MAX_UPLOAD_BYTES) throw new HttpError(413, 'TOO_LARGE', 'File is too large');

    const bytes = Buffer.from(await file.arrayBuffer());
    const sniffed = await fileTypeFromBuffer(bytes); // checks the bytes, not the client's claim
    if (!sniffed || !ALLOWED.has(sniffed.mime)) throw new HttpError(415, 'TYPE_NOT_ALLOWED', 'File type not allowed');

    const pathname = `u/${user.id}/${crypto.randomUUID()}`;
    const [row] = await sql`
      insert into files (user_id, pathname, original_name, content_type, size_bytes, status)
      values (${user.id}, ${pathname}, ${file.name.slice(0, MAX_NAME_LENGTH)}, ${sniffed.mime}, ${bytes.length}, 'pending')
      returning id`;

    await put(pathname, bytes, { access: 'private', contentType: sniffed.mime });
    await sql`update files set status = 'ready' where id = ${row.id}`;

    return Response.json({ id: row.id }, { status: 201 });
  } catch (err) {
    return errorResponse(err, requestId);
  }
}
```

- The row is written first as `pending`. If the upload fails, a cleanup job finds old `pending` rows and removes them with any blob they point to.
- `put` throws if the pathname exists, unless `allowOverwrite` is set. With random pathnames that never happens, which is the point.
- `file.size` and the declared `file.type` come from the client. The byte check is what you trust. `file-type` is one package for it. Pick any maintained sniffer.

## Client uploads for large files

For files above the function body limit, the browser uploads straight to Blob, and your server only authorizes it. Blob stores files up to 5 TB.

```ts
// app/api/files/upload/route.ts
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;
  try {
    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const user = await requireUser(); // the docs are explicit. Without this, anyone can upload
        if (!(await checkLimit(`upload:${user.id}`))) throw new Error('Rate limited');
        if (!pathname.startsWith(`u/${user.id}/`)) throw new Error('Bad path');
        return {
          allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'],
          maximumSizeInBytes: MAX_CLIENT_UPLOAD_BYTES,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ userId: user.id }),
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        const { userId } = JSON.parse(tokenPayload ?? '{}');
        await sql`
          insert into files (user_id, pathname, original_name, content_type, size_bytes, status)
          values (${userId}, ${blob.pathname}, ${displayNameFrom(blob.pathname)}, ${blob.contentType}, null, 'pending')
          on conflict (pathname) do nothing`;
        // A scan or byte check later reads the blob, fills size_bytes and moves the row to 'ready' or 'rejected'.
      },
    });
    return Response.json(json);
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }
}
```

- The browser chooses the pathname it asks for, so `onBeforeGenerateToken` must check it against the user's prefix (or ignore it and hand out a server-chosen one through your own flow).
- `allowedContentTypes` and `maximumSizeInBytes` are enforced by Blob. The content type is what the client declared, so if the type matters, read the first bytes after upload and reject mismatches before marking the row `ready`.
- `onUploadCompleted` is a webhook from Vercel Blob to your route. The docs say it does not work on localhost (use a tunnel), is not retried after a 400, and is retried up to 5 times after a 429 or 5xx. Make the handler idempotent, as the `on conflict` does.
- `handleUpload` needs `BLOB_READ_WRITE_TOKEN`. The newer `handleUploadPresigned` works with OIDC instead. Read the signed URLs page if you want to avoid the static token.
- Because the completion webhook can lag or fail, the UI should not assume the row exists the moment the upload finishes. Poll by pathname or let the client report the finished upload and verify it on the server.

## Serving private files

Private blob URLs are not publicly readable. To show a file to its owner, look up the row by ID for the current user, fetch the blob with the SDK, and stream it back.

```ts
// app/api/files/[id]/route.ts
import { get } from '@vercel/blob';

export async function GET(_request: Request, ctx: RouteContext<'/api/files/[id]'>) {
  const user = await requireUser();
  const { id } = z.object({ id: z.uuid() }).parse(await ctx.params);
  const [file] = await sql`
    select pathname, content_type, original_name from files
    where id = ${id} and user_id = ${user.id} and status = 'ready'`;
  if (!file) return new Response('Not found', { status: 404 });

  const result = await get(file.pathname, { access: 'private' });
  if (result?.statusCode !== 200) return new Response('Not found', { status: 404 });

  const inline = file.content_type.startsWith('image/') && file.content_type !== 'image/svg+xml';
  return new Response(result.stream, {
    headers: {
      'Content-Type': file.content_type,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-cache',
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(file.original_name)}`,
    },
  });
}
```

- Vercel's own example reads `pathname` from the query string with a comment where your auth goes. Copied as is, any signed-in user can read any file. Always go through the owning row.
- Use the content type you stored from your allowlist, not whatever the blob reports.
- Vercel's docs recommend `Cache-Control: private, no-cache` for private blobs, which keeps shared caches out and still allows cheap revalidation. Without a header, Vercel sends `public, max-age=0, must-revalidate`.
- Streaming the body keeps you clear of the 4.5 MB limit on non-streamed function responses.
- Serve SVG, HTML and anything else that can run script as an attachment.

## Signed URLs

When a file should load without your function in the path (an `<img>` in a server-rendered page, a share link, a third party), issue a signed URL.

- `issueSignedToken` runs on the server and returns a public `delegationToken` and a secret `clientSigningToken`. Scope it to one `pathname` and the `operations` you need. Its `validUntil` defaults to 1 hour and can be at most 7 days.
- `presignUrl` turns the token into a URL for one operation and pathname, and can set a shorter expiry per URL.
- Keep the `clientSigningToken` on the server unless you deliberately let a client sign within that scope. Anyone holding it can sign URLs in the scope.
- `issueSignedToken` calls the Blob control API, so the docs suggest caching the token until it nears expiry.
- A signed URL is a bearer credential. Anyone who has it can use it until it expires, so keep lifetimes short for personal files and never put one in a public page or a log.

## Checking files you did not create

- Size. Enforce it in your code, in the client upload token and, for server uploads, before reading the whole body where you can.
- Type. Allowlist by sniffed bytes, store the sniffed type, and treat the extension and the declared type as claims.
- Images. Re-encoding with an image library strips metadata (including location) and anything hidden in the file. Run heavy processing in a background step, not in the upload request, and keep it within the function's memory and duration.
- Malware. Decide on purpose. If files are shared between users or opened by staff, scan them with a scanning service before the row becomes `ready`, and keep unscanned files unreachable. If files only ever go back to the user who uploaded them, document that choice.
- Files sent to a model are untrusted input too. A PDF can carry prompt injection, as [backend-ai-features.md](backend-ai-features.md) covers.

## Deleting files

A file is two things, a row and a blob. Delete both, in an order that can be retried.

```ts
export async function deleteFile(userId: string, fileId: string) {
  const [file] = await sql`
    update files set status = 'deleting'
    where id = ${fileId} and user_id = ${userId} and status <> 'deleting'
    returning id, pathname`;
  if (!file) return false;

  after(async () => {
    await del(file.pathname);                          // does not throw if the blob is already gone
    await sql`delete from files where id = ${file.id}`;
  });
  return true;
}
```

- Mark first, remove the blob, then remove the row. A crash leaves a `deleting` row that a cron sweep finishes, because `del` succeeds whether or not the blob still exists.
- `after()` is best effort. The sweep is what makes deletion reliable, so do not skip it.
- The docs note that deleted blobs can stay in the CDN cache for up to a minute. For private files served through your route, the row check already blocks access.
- Account deletion removes every file row and blob for the user. With an `on delete cascade` the rows vanish with the user, so delete the blobs (by listing the user's prefix or from the rows) before deleting the user, not after.
- For temporary files, `ttlDays` on upload deletes the blob automatically. Keep a matching expiry on the row.
- Orphans happen anyway. A periodic job compares blobs under each prefix with `files` rows and removes blobs no row points to.

## Testing file handling

- Upload a file whose name says `.png` but whose bytes are HTML, and expect 415.
- Upload over the size limit and expect 413 without the function reading the whole thing where possible.
- Request another user's file ID and expect 404. Request a valid ID with a forged pathname in the query and expect it to be ignored.
- Call the completion webhook twice with the same payload and expect one row.
- Delete a file, kill the process between steps in a test double, run the sweep, and expect no row and no blob.
- Mock `@vercel/blob` at the module boundary in unit tests, and keep one integration test against a real development store.

## Check

1. User files live in a private store, and the read-write token is treated as a secret.
2. Every blob has a `files` row with `user_id`, a server-chosen pathname and a status.
3. Server uploads stay under the function body limit, and larger files use client uploads.
4. `onBeforeGenerateToken` authenticates, rate limits, checks the requested pathname and sets types, size and a random suffix.
5. The completion webhook is idempotent, and the UI does not depend on it arriving instantly.
6. File types are allowlisted by sniffed bytes, and active formats are served as attachments with `nosniff`.
7. Downloads look up the row by ID for the current user and send `Cache-Control: private, no-cache`.
8. Signed URLs are scoped to one pathname and operation, short-lived, and never logged.
9. Shared files are scanned before they become reachable, or the choice not to scan is written down.
10. Deletion marks, removes the blob, then removes the row, with a sweep for leftovers and for account deletion.

## Related

- [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md), file upload, path checks, the generic upload and destructive-path patterns.
- [../code-review/security-nextjs.md](../code-review/security-nextjs.md), public folder, uploads, path traversal, the Next.js review of the same feature.
- [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md), body limits, after(), cron, the routes these uploads run in.
- [backend-postgres-access.md](backend-postgres-access.md), user scoping, unique constraint, idempotent insert, the row that owns each blob.
- [../code-review/concurrency-and-state.md](../code-review/concurrency-and-state.md), webhook retries, cleanup jobs, duplicate and partial work.
- [../code-review/error-handling-review.md](../code-review/error-handling-review.md), partial failure, cleanup, what happens when one of two writes fails.
