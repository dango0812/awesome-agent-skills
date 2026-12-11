# FastAPI security review

What to look for when you review or write a FastAPI service, with the grep patterns that find each pitfall, the safe code, and the Starlette, Pydantic and Uvicorn defaults behind them.

Keywords: fastapi, fastapi security, starlette, uvicorn, pydantic, asgi, depends, apirouter, oauth2passwordbearer, jwt, pyjwt, sessionmiddleware, corsmiddleware, trustedhostmiddleware, response_model, fileresponse, staticfiles, websocket, python-multipart, openapi docs, mass assignment, 패스트api 보안, fastapi 취약점, 파이썬 api 보안, 웹소켓 인증, 스타렛

The general method, severity scale and report format live in [security-review.md](security-review.md). The class-by-class list lives in [security-checklist.md](security-checklist.md). This file holds only what is specific to FastAPI and the layers under it. It is split in two. This half covers deployment, auth, sessions, headers, CORS and dependencies. Input models, templates, files, injection, outbound calls, redirects and WebSockets are in [security-fastapi-input.md](security-fastapi-input.md).

## Versions this file was checked against

Checked in a scratch venv on Python 3.12 with FastAPI 0.165.2, Starlette 1.10.0, Pydantic 2.14.4, Uvicorn 0.56.0, python-multipart 0.0.34, PyJWT 2.15.1 and pwdlib 0.4.2. Every default quoted below was read from those packages or shown by a test client run, unless it says "(not verified here)". Older versions differ, so read the project's lockfile before you quote a default back to the author.

## How to work through a FastAPI codebase

1. Read the entry points and deploy files first. Dockerfile `CMD`, Procfile, systemd units, Helm or Terraform, shell scripts, `gunicorn.conf.py`.
2. Then the server settings. Uvicorn or Gunicorn flags, reload, workers, proxy headers.
3. Then the app object. `FastAPI(...)` arguments, middleware, docs routes, trusted hosts, CORS.
4. Then authentication and authorization. Dependencies, routers, token checks, password storage.
5. Then cookies, sessions and CSRF, only if cookies carry auth.
6. Then input and output models. Request bodies, unknown fields, response models.
7. Then HTML and templates, only if the service renders HTML.
8. Then files. Uploads, downloads, `StaticFiles`, `FileResponse`.
9. Then injection sinks. SQL, subprocess, deserialization.
10. Then outbound calls, redirects and WebSockets.

For each candidate, confirm four things before you report it. Where the data comes from, which sink it reaches, which control is already in place (a dependency, a model, middleware, the proxy), and which dependency version is installed. A control that may sit in the proxy, a WAF or a CDN and is not visible in the repo gets reported as "not visible in app code, verify at the edge", not as missing.

Never fix a finding by turning a protection off. No `allow_origins=["*"]` to make a browser error go away, no skipped signature check, no disabled validation, no `verify=False` on outbound TLS. Never print, log or commit a secret while you work.

### What counts as untrusted here

Path and query parameters, JSON bodies including nested fields, every header (`Host`, `Origin` and `X-Forwarded-*` included), cookies, multipart parts and their filenames, WebSocket messages plus the handshake's query string and headers, webhook and queue payloads, third-party API responses, and any stored row that a user once wrote.

A state-changing request is any request that creates, updates or deletes data, changes login or session state, triggers a side effect such as a payment, an email or a webhook, or starts a privileged action.

## Production baseline

| Check | Safe state |
|---|---|
| Server | No `--reload`, a stable worker count, run by Uvicorn, Gunicorn with Uvicorn workers, or `fastapi run` |
| Debug | `FastAPI(debug=False)`, which is the default |
| Docs | `/docs`, `/redoc`, `/openapi.json` off or behind auth for anything not meant to be public |
| Hosts | `TrustedHostMiddleware` with an explicit list, or the same check at the proxy |
| CORS | Off unless a browser on another origin needs it, and then an exact origin list |
| Auth | Enforced by router-level dependencies, deny by default |
| Cookies | `https_only=True` in production, `same_site="lax"`, and CSRF tokens when cookies carry auth |
| Limits | Body size capped at the proxy, multipart limits in the app, rate limits on costly routes |
| Patches | Starlette and python-multipart current, since both have a history of file and multipart advisories |

## Deployment and server

### `FASTAPI-DEPLOY-001` Auto-reload in production

Severity high when it is the production entry point.

```
rg -n -- '--reload|reload=True|watchfiles|fastapi dev' Dockerfile* Procfile *.sh *.toml *.yaml *.yml *.py
```

- `fastapi dev` turns reload on and binds to 127.0.0.1. `fastapi run` turns reload off and binds to 0.0.0.0 (both read from fastapi-cli 0.0.34). `uvicorn --reload` cannot be combined with `--workers`.
- Reload is fine on a laptop. Flag it only when the command is clearly the production one, such as the final `CMD` of a deploy image.
- Safe shape: `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4`, or `gunicorn -k uvicorn.workers.UvicornWorker` with explicit workers and timeouts. Uvicorn also offers `--limit-concurrency` (answers 503 past the cap), `--timeout-keep-alive` (default 5 seconds) and `--no-server-header`.

### `FASTAPI-DEPLOY-002` Debug mode on

Severity critical in production.

```
rg -n 'debug\s*=\s*True|DEBUG\s*=\s*True|FastAPI\(.*debug' .
```

- `FastAPI(debug=True)` returns full tracebacks to the client. The default is `False`. Look for an environment flag that defaults to on, such as `debug=os.getenv("DEBUG", "1") == "1"`.
- Custom exception handlers that return `str(exc)` or a traceback leak the same way. Return a generic body and log the details on the server.

### `FASTAPI-OPENAPI-001` Public docs and schema

Severity medium, high for internal or admin APIs.

- Defaults are `docs_url="/docs"`, `redoc_url="/redoc"` and `openapi_url="/openapi.json"`. Setting `openapi_url=None` alone turned all three into 404 in the lab, since both docs pages need the schema.
- Hiding the docs is not security. The routes still exist. But a public schema of an internal API hands an attacker the map, so disable or protect it unless the business needs a public schema.

```python
import os
from fastapi import FastAPI

PUBLIC_DOCS = os.getenv("PUBLIC_DOCS") == "1"
app = FastAPI(
    openapi_url="/openapi.json" if PUBLIC_DOCS else None,  # also disables /docs and /redoc
)
```

### `FASTAPI-HOST-001` No Host validation

Severity low, higher when the host builds links in emails.

```
rg -n 'TrustedHostMiddleware|request\.base_url|request\.url\b|url_for\(' .
```

- Without a host check, `request.base_url` echoes whatever `Host` the client sent. A password reset link built from it can point at the attacker's domain.
- Safe shape below. An unknown host got a 400 in the lab. `www_redirect` defaults to `True`.

```python
from starlette.middleware.trustedhost import TrustedHostMiddleware
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["example.com", "*.example.com"])
```

- Better still, build external links from a configured base URL, not from the request.

### `FASTAPI-PROXY-001` Trusting forwarded headers

Severity high when the app sits behind a proxy and uses client IP or scheme for decisions.

```
rg -n 'proxy-headers|proxy_headers|forwarded-allow-ips|forwarded_allow_ips|FORWARDED_ALLOW_IPS|x-forwarded-for|request\.client\.host|url\.scheme' .
```

- Uvicorn reads `X-Forwarded-For` and `X-Forwarded-Proto` by default (`proxy_headers=True`), but only from addresses in `forwarded_allow_ips`, which defaults to the `FORWARDED_ALLOW_IPS` environment variable or `127.0.0.1,::1`. `fastapi run` passes proxy headers on too.
- The danger is `--forwarded-allow-ips="*"` on a server the internet can reach directly. Then any client can set its own IP and scheme. Set it to the proxy's address or network only.
- Code that reads `request.headers["x-forwarded-for"]` by hand trusts the first value, which the client wrote. Use `request.client.host` after correct proxy config, or take the address your own proxy appended.
- Keep host allowlisting on even behind a proxy.

### `FASTAPI-LIMITS-001` No request or multipart limits

Severity low, medium on upload-heavy services.

- Neither FastAPI nor Uvicorn caps a JSON body size. Set the cap at the proxy (`client_max_body_size` in nginx, the load balancer's limit) and check `Content-Length` in the app for routes that need a smaller one.
- Starlette's `Request.form()` defaults to `max_files=1000`, `max_fields=1000` and `max_part_size=1048576` bytes per non-file part. Lower them for forms that only need a few fields, with `await request.form(max_files=1, max_fields=10)`.
- Rate limit login, signup, password reset, search and anything that calls a paid service. Per IP and per account.
- Keep python-multipart and Starlette patched, see the advisories below.

## Authentication and authorization

### `FASTAPI-AUTH-001` Auth that a route can forget

Severity high.

```
rg -n 'APIRouter\(|include_router|Depends\(|Security\(|if .*user is None|if not .*current_user' .
```

- List every router and route. A protected route needs a `Depends(...)` or `Security(...)` that authenticates. An `if user is None: raise` inside the handler body is easy to forget on the next route.
- Put the dependency on the router so every route under it is closed by default, and mount public routes on a separate router that says so. A router dependency returned 401 for a route with no auth of its own in the lab.

```python
from fastapi import APIRouter, Depends, FastAPI

def require_user(user = Depends(get_current_user)):
    return user

public = APIRouter()
private = APIRouter(dependencies=[Depends(require_user)])  # every route here needs a user

app = FastAPI()
app.include_router(public)
app.include_router(private, prefix="/api")
```

### `FASTAPI-AUTH-002` Secrets in the URL

Severity high for long-lived tokens.

```
rg -n 'token\s*:\s*str\s*=\s*Query|api_key|APIKeyQuery|\?token=|\?api_key=' .
```

- Tokens go in `Authorization: Bearer <token>`. FastAPI's `OAuth2PasswordBearer` and `HTTPBearer` read that header.
- `APIKeyQuery`, or a `token` query parameter, puts the secret in access logs, browser history, proxies and the `Referer` header. Move it to a header, or to a POST body for one-time values. Shorten the lifetime and rotate any key that was logged.

### `FASTAPI-AUTH-003` Weak password storage

Severity critical.

```
rg -n 'hashlib\.(md5|sha1|sha256)|password\s*=\s*.*plain|passlib|bcrypt|argon2' .
```

- Store passwords with Argon2id, bcrypt or scrypt through a maintained library. Never plaintext, never a fast hash such as SHA-256, never reversible encryption.
- The FastAPI tutorial moved from passlib to pwdlib (not verified against the docs here). In the lab, `PasswordHash.recommended()` produced an `$argon2id$` hash.

```python
from pwdlib import PasswordHash
hasher = PasswordHash.recommended()            # Argon2id
stored = hasher.hash(password)
ok, new_hash = hasher.verify_and_update(attempt, stored)
if ok and new_hash:                              # parameters changed, so upgrade on login
    save_hash(user.id, new_hash)
```

- Check that no response model includes the hash.

### `FASTAPI-AUTH-004` Loose JWT checks

Severity high.

```
rg -n 'jwt\.decode|jose|verify_signature|algorithms=|options=' .
```

- Pass an explicit `algorithms` list. PyJWT 2 refuses to decode without one, and it rejected an `alg: none` token in the lab. Older python-jose code may not.
- Require the claims you rely on. At least `exp`, and `iss` and `aud` when more than one service or tenant shares the key.
- `options={"verify_signature": False}` anywhere outside a debug tool is a finding.
- A JWT payload is base64, not encrypted. The lab decoded every claim without the key. Never put passwords, API keys or personal data in it.

```python
import jwt
claims = jwt.decode(
    token, PUBLIC_KEY, algorithms=["RS256"],
    audience="api", issuer="https://auth.example.com",
    options={"require": ["exp", "iss", "aud", "sub"]},
)
```

### `FASTAPI-AUTHZ-001` Missing object and field checks

Severity high.

- Every route that takes an ID from the path, query or body must check that the caller may touch that object. Scope the query by owner or tenant instead of loading first and checking later.
- Field-level rules count too. A non-admin must not read or set `role`, `is_admin`, billing fields or another tenant's data.

```python
@router.get("/invoices/{invoice_id}", response_model=InvoiceOut)
def read_invoice(invoice_id: UUID, user = Depends(require_user), db = Depends(get_db)):
    invoice = db.get_invoice_for_owner(invoice_id, owner_id=user.id)  # scoped query
    if invoice is None:
        raise HTTPException(status_code=404)  # same answer for missing and not yours
    return invoice
```

## Cookies, sessions and CSRF

### `FASTAPI-SESS-001` Session cookie flags

Severity high when the site runs over HTTPS.

```
rg -n 'SessionMiddleware\(|set_cookie\(|https_only|same_site|samesite|httponly' .
```

- Starlette's `SessionMiddleware` defaults are `https_only=False`, `same_site="lax"`, `max_age=1209600` (14 days), `path="/"` and `domain=None`. Its cookie is always `HttpOnly`.
- In production over HTTPS set `https_only=True`. Read it from config so local HTTP still works, since a `Secure` cookie is never sent over plain HTTP and login breaks.
- `Response.set_cookie(...)` needs `httponly=True`, `secure=` from config and `samesite="lax"` for any cookie that carries auth.
- `same_site="none"` on an auth cookie needs a written reason and CSRF tokens.

```python
import os
from starlette.middleware.sessions import SessionMiddleware
app.add_middleware(
    SessionMiddleware,
    secret_key=os.environ["SESSION_SECRET"],
    https_only=os.getenv("SESSION_COOKIE_SECURE", "1") == "1",  # set to 0 only for local HTTP
    same_site="lax",
    max_age=8 * 60 * 60,
)
```

### `FASTAPI-SESS-002` Secrets in a signed cookie

Severity high.

```
rg -n 'request\.session\[' .
```

- `SessionMiddleware` stores the whole session in the cookie. Signed means the client cannot change it, not that the client cannot read it. Store an ID or harmless state only. Tokens, refresh tokens and personal data go server-side.

### `FASTAPI-CSRF-001` Cookie auth without CSRF defense

Severity high, and only when cookies carry auth.

- If every client sends `Authorization: Bearer` and no cookie authenticates, CSRF does not apply. Say so in the report and move on.
- If a session cookie authenticates, every `POST`, `PUT`, `PATCH` and `DELETE` route needs a CSRF token check, through a reviewed middleware or the synchronizer token pattern. FastAPI has no built-in one. Origin or `Sec-Fetch-Site` checks and `SameSite` cookies add depth but are not the main defense.
- A GET that changes state is a finding on its own.

## Headers and CORS

### `FASTAPI-HEADERS-001` No security headers

Severity medium.

- FastAPI sets none of them. Add a small middleware or set them at the proxy. If neither is visible, report "verify at the edge".

```python
@app.middleware("http")
async def security_headers(request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("X-Frame-Options", "DENY")          # only matters for HTML
    response.headers.setdefault("Content-Security-Policy", "frame-ancestors 'none'")
    return response
```

The full header set and the decided rule on HSTS are in [security-hardening-patterns.md](security-hardening-patterns.md).

### `FASTAPI-CORS-001` Loose CORS

Severity medium, high with credentials.

```
rg -n 'CORSMiddleware|allow_origins|allow_origin_regex|allow_credentials' .
```

- `CORSMiddleware` defaults are safe. No origins, only `GET`, no extra headers, `allow_credentials=False`.
- `allow_origins=["*"]` with `allow_credentials=True` is worse than it looks in Starlette. Starlette 1.10 did not refuse it. It echoed the caller's origin back with `Access-Control-Allow-Credentials: true` for a request from `https://evil.example`, on simple requests and preflights alike. So any site can read authenticated responses. Treat it as high.
- `allow_origin_regex=".*"` or a regex without anchors and escaped dots (`https://.*example.com` also matches `https://evilexample.com`) is the same mistake.
- Safe shape. An exact list from config, the methods and headers the frontend uses, and credentials only when cookies must cross origins.

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ["CORS_ORIGINS"].split(","),   # exact origins
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
    allow_credentials=False,
)
```

## Dependencies and advisories

### `FASTAPI-SUPPLY-001` Patch hygiene

Severity low, higher when an advisory matches a feature in use.

- Pin and update FastAPI, Starlette, Uvicorn, Pydantic, python-multipart and the JWT library. Check the installed versions, not only `requirements.txt`, since a container image can lag.
- Known Starlette advisories worth matching to features. Fixed versions as the advisories state them, not verified here.

| Advisory | Feature | Fixed in |
|---|---|---|
| CVE-2023-29159 | `StaticFiles` path traversal | Starlette 0.27.0 |
| CVE-2024-47874 | multipart form data denial of service | Starlette 0.40.0 |
| CVE-2025-62727 | `FileResponse` Range header denial of service | Starlette 0.49.1 |

- After an upgrade for an advisory, add a regression test for the affected behavior. The audit method is in [security-supply-chain.md](security-supply-chain.md).

## Quick hunt list

| Look for | Why |
|---|---|
| `--reload`, `reload=True`, `debug=True`, `fastapi dev` in deploy files | dev server or tracebacks in production |
| `docs_url`, `openapi_url`, reachable `/docs` | schema disclosure |
| routes without `Depends`/`Security`, routers with no shared dependency | forgotten auth |
| `token=`, `api_key=`, `APIKeyQuery` | secrets in URLs |
| `SessionMiddleware(` without `https_only` from config | cookie over HTTP |
| non-GET routes on cookie auth with no CSRF check | CSRF |
| `await request.json()`, `**payload`, models with privileged fields | mass assignment |
| ORM objects returned with no `response_model` | data exposure |
| `allow_origins=["*"]` with `allow_credentials=True`, `allow_origin_regex` | any site reads user data |
| `FileResponse(` with input, `StaticFiles(` on uploads | traversal, stored XSS |
| f-string SQL, `shell=True`, `os.system`, `pickle.loads` | injection |
| `httpx` or `requests` on a URL from input | SSRF |
| `RedirectResponse(next)` | open redirect |
| `@app.websocket` with no auth or origin check | hijacked socket |

## Related

- [security-fastapi-input.md](security-fastapi-input.md) shares "fastapi". The second half, from input models to WebSockets.
- [security-review.md](security-review.md) shares "security review". The method, severity and report format this file plugs into.
- [security-checklist.md](security-checklist.md) shares "injection". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "cors". Generic code for headers, SSRF, uploads and secrets.
- [security-supply-chain.md](security-supply-chain.md) shares "advisory". Auditing Python dependencies and lockfiles.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Mapping what an attacker can reach before reading routes.
- [security-flask.md](security-flask.md) shares "jinja". The same template, SSRF and redirect rules for Flask.
- [security-django.md](security-django.md) shares "python". The Django take on sessions, CSRF and uploads.
