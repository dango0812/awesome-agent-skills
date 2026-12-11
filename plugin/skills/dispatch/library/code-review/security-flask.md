# Flask security review

What to look for when you review or write a Flask app, with the config keys and their defaults, the Werkzeug and Jinja helpers that matter, the grep patterns that find each pitfall, and the safe code.

Keywords: flask, flask security, werkzeug, jinja, secret_key, secret_key_fallbacks, session cookie, trusted_hosts, max_content_length, proxyfix, flask-wtf, csrfprotect, flask-cors, render_template_string, markup, send_file, send_from_directory, safe_join, secure_filename, debug mode, 플라스크 보안, 플라스크 취약점, 파이썬 웹 보안, 세션 쿠키, 파일 다운로드 경로

The general method, severity scale and report format live in [security-review.md](security-review.md). The class-by-class list lives in [security-checklist.md](security-checklist.md). This file holds only what is specific to Flask and Werkzeug.

## Versions this file was checked against

Checked in a scratch venv on Python 3.12 on Windows with Flask 3.1.3, Werkzeug 3.1.9, Jinja2 3.1.6, Flask-WTF 1.3.0 and flask-cors 6.0.5. Config defaults were read from a fresh `Flask(__name__).config`. Behaviors marked "lab" were run with the test client. Several keys below arrived in Flask 3.1 (`TRUSTED_HOSTS`, `SECRET_KEY_FALLBACKS`, `MAX_FORM_MEMORY_SIZE`, `MAX_FORM_PARTS`, `SESSION_COOKIE_PARTITIONED`), so check the project's version before you suggest them.

## How to work through a Flask codebase

1. Entry points and deploy files. Dockerfile, Procfile, systemd units, scripts, the `wsgi.py` or app factory.
2. Config and environment handling. Config classes, `app.config.update(...)`, `.env` files.
3. Auth, sessions and cookies.
4. CSRF and every state-changing route.
5. Templates, `Markup` and string-built HTML.
6. Uploads, downloads and paths.
7. SQL, subprocess and deserialization.
8. Outbound fetches.
9. Redirects.
10. CORS and security headers.

A control that may live in the proxy, WAF or CDN and is not visible in the repo is reported as "not visible in app code, verify at the edge". Never fix a finding by turning off CSRF, loosening CORS, disabling escaping or skipping an auth check. Never print or log `SECRET_KEY`.

### What counts as untrusted here

`request.args`, `request.form`, `request.values`, `request.get_json()`, `request.json`, `request.data`, `request.files` and their filenames, `request.headers`, `request.cookies`, URL variables such as `/user/<id>`, webhook and queue payloads, third-party responses, and stored rows that users wrote.

## Production baseline

| Key | Default in Flask 3.1 | Production target |
|---|---|---|
| `DEBUG` | `False` | `False`, never the debugger |
| `SECRET_KEY` | `None` | long random value from the environment |
| `SECRET_KEY_FALLBACKS` | `None` | old keys only during a rotation |
| `SESSION_COOKIE_SECURE` | `False` | `True` when served over HTTPS |
| `SESSION_COOKIE_HTTPONLY` | `True` | keep |
| `SESSION_COOKIE_SAMESITE` | `None` (attribute not sent) | `"Lax"`, or `"Strict"` if the UX allows |
| `SESSION_COOKIE_DOMAIN` | `None` | keep unless subdomains must share login |
| `PERMANENT_SESSION_LIFETIME` | 31 days | as short as the product allows |
| `TRUSTED_HOSTS` | `None` | the real host names |
| `MAX_CONTENT_LENGTH` | `None` (no limit) | a byte cap that fits the largest legit request |
| `MAX_FORM_MEMORY_SIZE` | 500000 bytes | lower if forms are small |
| `MAX_FORM_PARTS` | 1000 | lower if forms are small |

Use an app factory and load config from the environment. Fail closed when a critical value is missing in production, for example `app.config["SECRET_KEY"] = os.environ["FLASK_SECRET_KEY"]` with no default.

```python
import os
from datetime import timedelta

def production_config(app):
    https = os.environ.get("SESSION_COOKIE_SECURE", "1") == "1"   # set to 0 only for local HTTP
    app.config.update(
        SECRET_KEY=os.environ["FLASK_SECRET_KEY"],
        SESSION_COOKIE_SECURE=https,
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        PERMANENT_SESSION_LIFETIME=timedelta(hours=8),
        TRUSTED_HOSTS=os.environ["TRUSTED_HOSTS"].split(","),
        MAX_CONTENT_LENGTH=10 * 1024 * 1024,
    )
```

## Deployment and configuration

### `FLASK-DEPLOY-001` The development server in production

Severity high when it is the production entry point.

```
rg -n 'app\.run\(|flask run|--debug|FLASK_DEBUG|FLASK_ENV' Dockerfile* Procfile *.sh *.py *.yaml *.yml
```

- `app.run()` and `flask run` start Werkzeug's development server. Production runs a WSGI server such as Gunicorn, uWSGI or Waitress, or a managed platform.
- Both are normal for local work. Flag them only when they are clearly the production command, such as the final `CMD` of a deploy image or an `if __name__ == "__main__"` block that the image runs.

### `FLASK-DEPLOY-002` Debug mode in production

Severity critical.

```
rg -n 'debug\s*=\s*True|app\.debug\s*=|FLASK_DEBUG\s*=\s*1|DEBUG\s*=\s*True|--debug|TRAP_HTTP_EXCEPTIONS|use_debugger' .
```

- The Werkzeug debugger runs Python code typed into the browser. It is guarded by a PIN, but treat an exposed debugger as remote code execution.
- Check environment defaults that turn it on when a variable is missing. Debug belongs in local dev and tests only.

### `FLASK-CONFIG-001` Weak or exposed `SECRET_KEY`

Severity high, critical when it is missing or public on an app that uses sessions or signing.

```
rg -n 'SECRET_KEY\s*=|secret_key\s*=|SECRET_KEY_FALLBACKS' . ; git ls-files | rg '\.env'
```

- Flask's default session lives in a cookie signed with this key. Anyone who has the key can mint a session for any user.
- Load it from the environment or a secret store. A hard-coded key, a test key reused in production, or a key in a committed `.env` is a finding. A key that reached a remote must be rotated.
- Rotation without logging everyone out is possible with `SECRET_KEY_FALLBACKS` (Flask 3.1). Set the new key, keep old ones there for the rotation window, then remove them. For a small app, suggest it rather than building it unasked, since it adds deploy steps.

## Sessions and CSRF

### `FLASK-SESS-001` Session cookie attributes

Severity medium.

```
rg -n 'SESSION_COOKIE_|set_cookie\(' .
```

- Over HTTPS, set `SESSION_COOKIE_SECURE=True` from config, with a switch so local HTTP still works, since a `Secure` cookie never travels over plain HTTP.
- Keep `SESSION_COOKIE_HTTPONLY=True`. Flask sends no `SameSite` attribute by default, so set `"Lax"` (or `"Strict"`). `SameSite` is depth, not a CSRF token.
- `SESSION_COOKIE_PARTITIONED=True` exists for third-party iframe embedding and needs HTTPS.
- Every other `response.set_cookie(...)` that carries auth needs the same three attributes.

### `FLASK-SESS-002` Unbounded or fixable sessions

Severity medium.

```
rg -n 'PERMANENT_SESSION_LIFETIME|session\.permanent|session\[.*\]\s*=|session\.clear\(' .
```

- The default session is signed, not encrypted. In the lab, a cookie holding `user_id` and `api_token` base64-decoded to `{"api_token":"SECRET123","user_id":42}` without the key. Store only an ID and harmless flags. Tokens, passwords and personal data go server-side.
- Set `session.permanent = True` only for "remember me" style sessions, with a justified `PERMANENT_SESSION_LIFETIME`. The default is 31 days.
- Call `session.clear()` on login and on privilege changes before writing the new identity, to stop fixation.
- A cookie session cannot be revoked server-side. A copied cookie stays valid until it expires or the key changes. If logout must end every copy, keep a per-user session version in the database and compare it on each request, or use a server-side session store.

```python
@app.post("/login")
def login():
    user = authenticate(request.form["email"], request.form["password"])
    if user is None:
        abort(401)
    session.clear()                      # drop anything set before login
    session["uid"] = user.id
    session["ver"] = user.session_version
    return redirect(url_for("home"))
```

### `FLASK-CSRF-001` Cookie auth without CSRF defense

Severity high, and only when cookies carry auth.

```
rg -n 'CSRFProtect|csrf\.exempt|flask_wtf|WTF_CSRF|methods=\[.*(POST|PUT|PATCH|DELETE)' .
```

- If every client authenticates with an `Authorization` header or another token it sends on purpose, and no cookie authenticates, CSRF does not apply. Write that down in the report.
- With cookie auth, every `POST`, `PUT`, `PATCH` and `DELETE` route needs protection, JSON routes included. Flask has none built in. Flask-WTF's `CSRFProtect(app)` covers all four methods by default, reads tokens from `X-CSRFToken` or `X-CSRF-Token` for scripts, and in the lab answered a token-less POST with 400. `@csrf.exempt` on a normal logged-in route is a finding.
- If tokens are impractical, for example in a small app, the minimum is a required custom request header (such as `X-Requested-With`) checked on every unsafe method, plus `SESSION_COOKIE_SAMESITE="Lax"`. A cross-site form cannot set a custom header, and a cross-site script cannot without a CORS preflight that you refuse.
- Origin or `Sec-Fetch-Site` checks add depth. XSS defeats every CSRF defense, so they never replace escaping.

### `FLASK-HTTP-001` State changes over GET, secrets in URLs

Severity medium.

```
rg -n '@(app|bp|\w+)\.(get|route)\(' . ; rg -n 'args\.get\(.(token|key|secret|password)' .
```

- A GET route that deletes, updates or sends something is reachable by any link or image tag, and CSRF protection never checks GET. Move it to POST or another unsafe method.
- Reset tokens and API keys in query strings end up in logs and `Referer` headers. Use POST bodies or headers.

## Templates and HTML

### `FLASK-XSS-001` Escaping bypassed

Severity high.

```
rg -n 'Markup\(|\|safe|autoescape false|render_template_string|\|tojson' . ; rg -n '=\{\{' --glob '*.html'
```

- Flask turns on Jinja auto-escaping for templates ending in `.html`, `.htm`, `.xml`, `.xhtml` and `.svg`, and for `render_template_string` (lab). A template named `.txt`, `.j2` or `.jinja` is not escaped. Check the extensions of templates that render user data.
- Findings are `Markup(user_value)`, `{{ x|safe }}` on user data, and `{% autoescape false %}`.
- Quote every attribute. `value={{ x }}` lets a space in `x` start a new attribute.
- `|tojson` is safe inside `<script>`. Its output starts with a double quote, so inside an attribute use single quotes, as in `onclick='f({{ v|tojson }})'`. In the lab a value with a single quote came out as `'` there.
- Uploaded HTML, JS, CSS or SVG served inline from your origin is stored XSS. Serve it with `as_attachment=True`. Image-only uploads that are re-checked as images do not carry this risk.
- Add a CSP and cut inline scripts, which also blocks `javascript:` links.

### `FLASK-SSTI-001` Rendering user-controlled templates

Severity critical.

```
rg -n 'render_template_string\(|from_string\(|Template\(|\.format\(' --glob '*.py'
```

- `render_template_string(request.args["tmpl"])`, or a template stored in a table users can edit, runs Jinja expressions that reach Python objects, which leads to code execution.
- Calling `.format(...)` on a string the user controls is also dangerous, since a format string like `{user.__class__.__init__.__globals__}` walks object attributes, which in the lab printed a module's globals.
- Replace with `string.Template(...).safe_substitute(...)` or plain `str.replace`. If users truly must author templates, use `jinja2.sandbox.SandboxedEnvironment`, keep Jinja current, isolate the renderer, and assume escapes exist.

### `FLASK-HEADERS-001` Missing security headers

Severity medium.

```
rg -n 'after_request|Talisman|Content-Security-Policy|X-Frame-Options' .
```

- Flask sets no security headers. Set them in an `after_request` hook or at the proxy. The extension Flask-Talisman also does it (not verified here). If neither is visible, report "verify at the edge".
- Ask before blocking framing if the owner embeds the site elsewhere. Then allow just those origins in `frame-ancestors`.

```python
@app.after_request
def security_headers(resp):
    resp.headers.setdefault("Content-Security-Policy", "default-src 'self'; frame-ancestors 'self'")
    resp.headers.setdefault("X-Content-Type-Options", "nosniff")
    resp.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    resp.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    return resp
```

The full header set and the decided HSTS rule are in [security-hardening-patterns.md](security-hardening-patterns.md).

## Hosts, proxies and limits

### `FLASK-HOST-001` No `TRUSTED_HOSTS`

Severity low, higher when emails carry links.

```
rg -n 'TRUSTED_HOSTS|SERVER_NAME|_external=True' .
```

- Without `TRUSTED_HOSTS`, `url_for(..., _external=True)` uses whatever `Host` the client sent. In the lab a request with `Host: evil.com` produced `http://evil.com/`. A password reset email built this way sends the token to the attacker's site.
- With `TRUSTED_HOSTS=["example.com", ".example.com"]` (a leading dot allows subdomains) the lab answered `evil.com` with 400.
- `SERVER_NAME` is not a host check. Do not rely on it for that.

### `FLASK-PROXY-001` Trusting forwarded headers

Severity medium, high when IPs drive auth or rate limits.

```
rg -n 'ProxyFix|remote_addr|X-Forwarded|request\.scheme|request\.host' .
```

- Behind a proxy, wrap the app in `ProxyFix` with the exact number of proxies for each header. Defaults are `x_for=1`, `x_proto=1`, `x_host=0`, `x_port=0`, `x_prefix=0`. A count higher than the real number of proxies lets clients forge their IP. Using `ProxyFix` with no proxy in front trusts the client outright.
- Code that reads `X-Forwarded-For` by hand takes a value the client wrote. Use `request.remote_addr` after `ProxyFix` is right.
- Keep `TRUSTED_HOSTS` on behind proxies.

```python
from werkzeug.middleware.proxy_fix import ProxyFix
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=1, x_host=1)   # one proxy that sets all three
```

### `FLASK-LIMITS-001` No size or form limits

Severity low, medium with uploads or large bodies.

- `MAX_CONTENT_LENGTH` is `None`, so Flask accepts any body size unless something else limits it. Set it, and also cap at the proxy or WSGI server. `MAX_FORM_MEMORY_SIZE` (500000 bytes per non-file field) and `MAX_FORM_PARTS` (1000) bound multipart parsing, so lower them for small forms.
- Large uploads should go through a dedicated path, such as direct upload to object storage, rather than raising the global cap.

## Files

### `FLASK-PATH-001` Path traversal and unsafe file serving

Severity high.

```
rg -n 'send_file\(|send_from_directory\(|open\(|os\.path\.join\(|Path\(' --glob '*.py'
```

- `send_file(request.args["path"])` and `open(os.path.join(base, user_path))` read any file. `os.path.join` also throws away the base when the user part is absolute.
- Serve user-chosen names with `send_from_directory(base_dir, name)`, which joins safely. For your own path work use `werkzeug.security.safe_join` (also importable from `werkzeug.utils`). `flask.safe_join` no longer exists in Flask 3.
- In the lab on Windows, `safe_join("base", x)` returned `None` for `../etc/passwd`, `/abs`, `CON` and `sub/NUL.txt`, and `base/a/b.txt` for a normal name. Always check for `None`.

```python
from flask import abort, send_from_directory
from werkzeug.security import safe_join

UPLOADS = "/srv/app/uploads"

@app.get("/files/<path:name>")
def get_file(name):
    if safe_join(UPLOADS, name) is None:
        abort(404)
    return send_from_directory(UPLOADS, name, as_attachment=True)
```

- Better still, look files up by an ID in the database and keep the stored name server-side.
- Keep uploads outside `static/`. Anything in the static folder is served inline from your origin.

### `FLASK-UPLOAD-001` Uploads

Severity high.

```
rg -n 'request\.files|secure_filename|\.save\(' --glob '*.py'
```

- Cap size with `MAX_CONTENT_LENGTH` and at the edge.
- Check the type with an allowlist and the content, not the extension or the client's `content_type`.
- `secure_filename` alone is not a storage name. In the lab it turned `../../etc/passwd` into `etc_passwd`, `CON` into `_CON` on Windows, and `한글.png` into just `png`, so two users can collide and names in other scripts vanish. Generate your own name, such as a UUID plus a vetted extension, and keep the original only as display text.
- Store outside static and code folders, serve active types as attachments, and scan or quarantine when the product needs it.

## Injection

### `FLASK-INJECT-001` SQL built from strings

Severity high.

```
rg -n 'execute\(f"|execute\(".*%|text\(f"|(SELECT|INSERT|UPDATE|DELETE) .*\{' --glob '*.py'
```

- Use bound parameters, through SQLAlchemy or the driver. `text()` with an f-string is still string building. Convert IDs to `int` or `UUID` before querying. The patterns are in [security-hardening-patterns.md](security-hardening-patterns.md).

### `FLASK-INJECT-002` Command injection

Severity critical to high.

```
rg -n 'os\.system|os\.popen|subprocess\.|Popen\(|shell=True' --glob '*.py'
```

- Prefer a Python library. Otherwise a fixed program, a list of arguments, no `shell=True`, an allowlist per variable part, and `--` before user values. Without a shell, a value that starts with `-` can still be read as an option, so `shell=False` alone is not enough.

Unsafe deserialization belongs here too. `pickle.loads` and `yaml.load` without `SafeLoader` on request data are remote code execution.

## Outbound calls, redirects and CORS

### `FLASK-SSRF-001` Fetching user-supplied URLs

Severity medium, more on a cloud network or next to internal services, less for a small standalone app.

```
rg -n 'requests\.(get|post)|httpx\.|urlopen\(|aiohttp' --glob '*.py'
```

- Allow only `http` and `https` (never `file:` or others), allowlist hosts where you can, resolve the name and refuse private, loopback, link-local and metadata addresses, set timeouts, and turn redirects off. With `requests`, pass `allow_redirects=False` and a `timeout`, since it follows redirects and sets no timeout by default (read from requests 2 in the lab). The tested Python helper is in [security-fastapi-input.md](security-fastapi-input.md).

### `FLASK-REDIRECT-001` Open redirects

Severity low, more inside login flows.

```
rg -n 'redirect\(request\.|redirect\(.*next|return_to' --glob '*.py'
```

- `redirect(request.args.get("next"))` sends users anywhere. Accept only same-site relative paths or an allowlist, and fall back to a safe page. Flask has no built-in helper. The `safe_next` function tested in [security-fastapi-input.md](security-fastapi-input.md) works as is.

### `FLASK-CORS-001` Loose CORS

Severity medium, high with credentials.

```
rg -n 'flask_cors|CORS\(|cross_origin|supports_credentials|Access-Control-Allow-Origin' .
```

- Keep CORS off unless a browser on another origin needs it.
- `CORS(app)` with no arguments allows every origin. In the lab it echoed `https://evil.example` back. With `supports_credentials=True` added, it echoed the origin and sent `Access-Control-Allow-Credentials: true`, so any site could read logged-in users' data.
- Safe shape. An exact origin list, the needed methods and headers, and credentials only when cookies must cross origins.

```python
from flask_cors import CORS
CORS(app, origins=["https://app.example.com"], methods=["GET", "POST"],
     allow_headers=["Content-Type", "X-CSRFToken"], supports_credentials=True)
```

## Dependencies

### `FLASK-SUPPLY-001` Patch hygiene

Severity low, higher when an advisory matches a feature in use.

- Pin and update Flask, Werkzeug, Jinja2 and itsdangerous. Read the installed versions from the lockfile or the image.
- On Windows hosts that serve files from user-supplied names, check that Werkzeug includes the fix for CVE-2025-66221, where `safe_join` accepted Windows device names such as `CON`. Werkzeug 3.1.9 rejected them in the lab. Upgrade and add a regression test.
- The audit method is in [security-supply-chain.md](security-supply-chain.md).

## Password hashing

Flask has no auth system. Use a maintained library. `werkzeug.security.generate_password_hash` produced an `scrypt` hash by default in the lab, and `check_password_hash` verifies it. Argon2id through argon2-cffi or pwdlib is also fine. Never store plaintext or a fast hash. Flask-Login and similar extensions handle the session side only. Authorization on each object is still yours to write.

## Quick hunt list

| Look for | Why |
|---|---|
| `app.run(`, `flask run`, `--debug`, `FLASK_DEBUG` in deploy files | dev server or debugger in production |
| `SECRET_KEY = "`, `app.secret_key =`, committed `.env` | forgeable sessions |
| no `SESSION_COOKIE_SECURE` from config, no `SameSite` | weak cookies |
| `session[...] =` with tokens or personal data | readable cookie contents |
| unsafe-method routes on cookie auth with no `CSRFProtect` | CSRF |
| `Markup(`, `\|safe`, unquoted `{{ }}` attributes, `render_template_string` | XSS, template injection |
| `send_file(` with input, `open(` on user paths, `os.path.join` with input | traversal |
| uploads saved under the user's filename | collisions, traversal |
| f-string SQL, `shell=True`, `os.system` | injection |
| `requests.get(` on a URL from input | SSRF |
| `redirect(request.args.get("next"))` | open redirect |
| `CORS(app)` bare, `supports_credentials=True` with broad origins | any site reads user data |
| no `TRUSTED_HOSTS`, `_external=True` in emails | poisoned links |

## Related

- [security-review.md](security-review.md) shares "security review". The method, severity and report format this file plugs into.
- [security-checklist.md](security-checklist.md) shares "csrf". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "security headers". Generic header, query, upload and secrets patterns.
- [security-supply-chain.md](security-supply-chain.md) shares "advisory". Auditing Python dependencies and lockfiles.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Mapping what an attacker can reach.
- [security-fastapi-input.md](security-fastapi-input.md) shares "ssrf". The tested SSRF and redirect helpers and Jinja rules.
- [security-django.md](security-django.md) shares "secret_key". Django's settings for the same cookie and key concerns.
- [security-django-data.md](security-django-data.md) shares "file upload". Django's take on uploads and redirects.
