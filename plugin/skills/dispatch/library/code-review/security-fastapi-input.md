# FastAPI security review, input and data paths

The second half of the FastAPI review guide. Request and response models, templates, files and uploads, injection, outbound calls, redirects and WebSockets, with grep patterns and safe code.

Keywords: fastapi, pydantic, mass assignment, response_model, extra forbid, jinja2templates, ssti, fileresponse, staticfiles, uploadfile, path traversal, sql injection, sqlalchemy text, subprocess, ssrf, httpx, open redirect, redirectresponse, websocket, websocket auth, 패스트api 보안, 파일 업로드, 경로 조작, 웹소켓 인증, 입력 검증, 오픈 리다이렉트

Start with [security-fastapi.md](security-fastapi.md), which covers the versions checked, the audit order, deployment, auth, sessions, headers, CORS and dependencies. The general method and report format live in [security-review.md](security-review.md).

## Input and output models

### `FASTAPI-VALID-001` Raw bodies and mass assignment

Severity medium, higher on write routes.

```
rg -n 'await request\.json\(\)|await request\.body\(\)|: dict\b|: Any\b|Body\(\)|\*\*payload|\*\*data|\.dict\(\)|model_dump\(\)' .
```

- Prefer a Pydantic model for every body over `dict`, `Any` or `await request.json()`.
- Pydantic's default for unknown fields is to ignore them. The lab showed `Loose(email="a", is_admin=True)` silently dropped `is_admin`. So the real risk is an input model that includes a privileged field, or a raw dict passed straight to the ORM with `Model(**payload)` or `update(**payload)`.
- Use separate input models per action, and reject extras on write routes so clients learn about typos. With `extra="forbid"` the lab got a 422.

```python
from pydantic import BaseModel, ConfigDict, EmailStr

class UserUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    display_name: str
    email: EmailStr          # no role, no is_admin, no owner_id
```

- Normalize and validate IDs, emails and URLs before using them for access decisions or side effects.

### `FASTAPI-RESP-001` Too much data in responses

Severity medium.

```
rg -n 'return user\b|return db_|response_model' .
```

- A route that returns an ORM object or dict with no `response_model` sends every column. Look for `password_hash`, `is_admin`, tokens and internal notes.
- Keep three model kinds apart. What the client sends in, what the database holds, and what goes back out. In the lab, `response_model=UserOut` stripped `password_hash` and `is_admin` from a returned dict.

## HTML and templates

### `FASTAPI-XSS-001` Unsafe HTML

Severity high when the service serves HTML.

- Starlette's `Jinja2Templates` builds its environment with `select_autoescape()`, which escapes `.html` templates and not `.txt` or other extensions (lab). A template named `page.jinja` or `page.j2` is not escaped by default.
- Look for `|safe`, `Markup(`, `autoescape=False`, `{% autoescape false %}`, `HTMLResponse(f"...{user}...")` and unquoted attributes such as `<div class={{ x }}>`.
- Sanitize user HTML only when the product needs rich text, with an allowlist sanitizer such as nh3 or bleach (not verified here). Add a CSP.
- A pure JSON API rarely has XSS of its own, but its error pages and docs pages are still HTML.

### `FASTAPI-SSTI-001` Rendering a user-controlled template

Severity critical.

```
rg -n 'from_string\(|Template\(|Environment\(' .
```

- Trace where the template text comes from. Request, database row, upload or admin panel all count as untrusted when a less trusted user can write them.
- Replace with plain substitution such as `string.Template(...).safe_substitute(...)`. If users truly must write templates, use `jinja2.sandbox.SandboxedEnvironment`, run it isolated with a small context, and assume a sandbox escape is possible.

## Files

### `FASTAPI-FILES-001` Path traversal and unsafe static files

Severity high.

```
rg -n 'FileResponse\(|StaticFiles\(|open\(|Path\(.*\)\s*/' .
```

- `FileResponse(request.query_params["path"])` or any path built from input reads any file the process can read.
- Map an opaque ID to a stored path on the server. If a name must come from the client, resolve it and confirm it stays inside the base folder.

```python
from pathlib import Path
BASE = Path("/srv/files").resolve()

def safe_path(name: str) -> Path:
    candidate = (BASE / name).resolve()
    if not candidate.is_relative_to(BASE):   # Python 3.9+
        raise HTTPException(status_code=404)
    return candidate
```

- `StaticFiles(directory="uploads")` serves uploaded HTML, SVG or JS inline from your origin, which is stored XSS. Serve uploads through a route, or from another domain. `StaticFiles` defaults to `follow_symlink=False` and `html=False`. Keep both.
- `FileResponse(path, filename=...)` sends `Content-Disposition: attachment` by default (`content_disposition_type="attachment"`). Keep that for user files.

### `FASTAPI-FILES-002` Range header denial of service

Severity low, on affected versions with file serving.

- Find `FileResponse` and `StaticFiles`, then the installed Starlette version. Versions before 0.49.1 merge `Range` headers in quadratic time (CVE-2025-62727). Upgrade, and put a CDN or rate limit in front of large file routes.

### `FASTAPI-UPLOAD-001` Unsafe uploads

Severity medium.

```
rg -n 'UploadFile|File\(|request\.form\(|\.filename' .
```

- Cap the size at the proxy and in the app. Read `UploadFile` in chunks and stop past the limit, instead of `await file.read()` on an unbounded file.
- Check the type with an allowlist and the content (magic bytes, or re-encode images), never only the extension or the client's `content_type`.
- Store under a server-generated name, outside any static mount. Never use `file.filename` as a path.
- Serve risky types as attachments. Quarantine or scan when the product calls for it.

The generic upload pattern is in [security-hardening-patterns.md](security-hardening-patterns.md).

## Injection

### `FASTAPI-INJECT-001` SQL built from strings

Severity high.

```
rg -n 'execute\(f"|execute\(".*%|text\(f"|\.format\(.*(SELECT|INSERT|UPDATE|DELETE)' .
```

- f-strings, `%` or `.format` that put input into SQL text are injection, even inside SQLAlchemy `text()`. Use bound parameters, and map sort columns and table names to a fixed allowlist since identifiers cannot be bound.

```python
from sqlalchemy import text, select
db.execute(text("SELECT * FROM users WHERE email = :email"), {"email": email})
db.execute(select(User).where(User.email == email))
```

- Typing a path parameter as `int` or `UUID` closes many cases cheaply.

### `FASTAPI-INJECT-002` Command injection

Severity critical to high.

```
rg -n 'os\.system|os\.popen|subprocess\.|Popen\(|shell=True|asyncio\.create_subprocess_shell' .
```

- Prefer a Python library to a shell command. If you must run one, use a list of arguments, no `shell=True`, a fixed program, an allowlist for each variable part, and `--` before user values when the program supports it. `asyncio.create_subprocess_shell` is the async twin of `shell=True`. Use `create_subprocess_exec`.

Unsafe deserialization belongs here too. `pickle.loads`, `yaml.load` without `SafeLoader` and `marshal` on request data or on anything a user can write are remote code execution. See [security-checklist.md](security-checklist.md).

## Outbound calls, redirects and WebSockets

### `FASTAPI-SSRF-001` Fetching user-supplied URLs

Severity medium, high in a cloud network or next to internal services. Less pressing for a small standalone app with nothing else on its network.

```
rg -n 'httpx\.|requests\.|urllib\.request|aiohttp' . ; rg -n 'def (fetch|preview|proxy|webhook|import)' .
```

- Treat any fetch of a URL from a request or a stored row as high risk. Allow only `http` and `https`, allow only listed hosts when you can, block private, loopback, link-local and metadata addresses, set short timeouts and turn redirects off.

```python
import ipaddress, socket
from urllib.parse import urlsplit

def check_public(url: str, allowed_hosts: set[str]) -> None:
    parts = urlsplit(url)
    if parts.scheme not in ("http", "https") or parts.hostname not in allowed_hosts:
        raise ValueError("destination not allowed")
    port = parts.port or (443 if parts.scheme == "https" else 80)
    for info in socket.getaddrinfo(parts.hostname, port, proto=socket.IPPROTO_TCP):
        ip = ipaddress.ip_address(info[4][0])
        if not ip.is_global or ip.is_multicast:
            raise ValueError("non-public address")

check_public(url, ALLOWED)
r = httpx.get(url, timeout=5.0, follow_redirects=False)   # httpx does not follow redirects by default
```

- Run on Python 3.12, `is_global` was false for 127.0.0.1, 10.x, 192.168.x, 169.254.169.254, 100.64.x, 0.0.0.0, ::1, fe80::1, fd00::1 and ::ffff:127.0.0.1, but true for the multicast 224.0.0.1. That is why the check adds `is_multicast`.
- The check and the connection resolve DNS separately, so a rebinding name can pass the check and connect elsewhere. Close the gap with an egress proxy or by connecting to the checked address, as described in [security-hardening-patterns.md](security-hardening-patterns.md).

### `FASTAPI-REDIRECT-001` Open redirects

Severity low, more inside login flows.

```
rg -n 'RedirectResponse\(|next=|return_to|redirect_uri' .
```

- `RedirectResponse(next)` with `next` from the query lets an attacker bounce users from your domain to theirs. Allow only same-site relative paths or an allowlist, and fall back to a safe default.

```python
from urllib.parse import urlsplit

def safe_next(target: str | None, default: str = "/") -> str:
    if not target or not target.startswith("/") or target.startswith("//"):
        return default
    if "\\" in target or any(ord(c) < 0x20 or ord(c) == 0x7F for c in target):
        return default                     # browsers turn \ into / and drop tabs
    parts = urlsplit(target)
    return default if parts.scheme or parts.netloc else target
```

In the lab this returned the default for `//evil.com`, `/\evil.com`, `/<tab>/evil.com`, `https://evil.com` and `javascript:alert(1)`, and kept `/dash`.

### `FASTAPI-WS-001` WebSockets without auth or origin checks

Severity medium to high.

```
rg -n '@app\.websocket|@router\.websocket|websocket\.accept\(|WebSocket\b' .
```

- A WebSocket route gets none of the HTTP auth for free. Authenticate during the handshake, with a cookie session or a short-lived token, before `accept()`, and authorize each action that a message asks for.
- CORS does not apply to WebSockets, and a browser sends the site's cookies on the handshake whenever their `SameSite` rules allow, which includes pages on a sibling subdomain. So a cookie-authenticated socket must check `Origin` against an allowlist. In the lab, raising `WebSocketException` before `accept()` closed the socket with code 1008.
- Close idle and abusive connections. Cap message rate and size. Uvicorn's `--ws-max-size` defaults to 16777216 bytes.
- A token in the WebSocket query string leaks to logs. Keep it short-lived and single-use. Use `wss://` in production configs.

```python
from fastapi import WebSocket, WebSocketException, status

@app.websocket("/ws")
async def ws(websocket: WebSocket):
    if websocket.headers.get("origin") not in ALLOWED_ORIGINS:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION)
    user = await authenticate_ws(websocket)          # cookie or short-lived token
    if user is None:
        raise WebSocketException(code=status.WS_1008_POLICY_VIOLATION)
    await websocket.accept()
```

## Related

- [security-fastapi.md](security-fastapi.md) shares "fastapi". The first half, with the audit order, deployment, auth, sessions and CORS.
- [security-checklist.md](security-checklist.md) shares "sql injection". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "ssrf". Generic upload, SSRF and connect-time pinning patterns.
- [security-review.md](security-review.md) shares "path traversal". How to confirm and rate what you find here.
- [security-flask.md](security-flask.md) shares "jinja". The same template, file and redirect rules for Flask.
- [security-django.md](security-django.md) shares "file upload". The Django take on uploads and raw SQL.
- [api-design.md](api-design.md) shares "response model". Shaping request and response contracts.
