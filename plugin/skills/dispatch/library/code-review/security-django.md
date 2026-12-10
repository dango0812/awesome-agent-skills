# Django security review

What to look for when you review or write a Django project, with the settings and their defaults, the grep patterns that find each pitfall, and the safe code.

Keywords: django, django security, settings.py, check --deploy, debug, secret_key, secret_key_fallbacks, allowed_hosts, csrf, csrf_exempt, csrf_token, mark_safe, autoescape, raw sql, extra, rawsql, securitymiddleware, secure_csp, secure_proxy_ssl_header, session cookie, media_root, url_has_allowed_host_and_scheme, django admin, django rest framework, 장고 보안, 장고 설정, 장고 취약점, 배포 체크리스트, 파이썬 웹 보안

The general method, severity scale and report format live in [security-review.md](security-review.md). The class-by-class list lives in [security-checklist.md](security-checklist.md). This file holds only what is specific to Django. It is split in two. This half covers settings, deployment, sessions, CSRF, headers, CSP, auth and the admin. Templates, SQL, commands, uploads, file paths, redirects, outbound calls and CORS are in [security-django-data.md](security-django-data.md). Prefer Django's own tools (middleware, forms, the ORM, the auth system, system checks) over custom security code, because the framework's model assumes them.

## Versions this file was checked against

Checked in a scratch venv on Python 3.12 with Django 6.1.4 and Django REST framework 3.18.3. Global defaults come from `django.conf.global_settings`. Template defaults come from a fresh `startproject`. Behaviors marked "lab" were run with the test client. The version notes say when a feature arrived, so check the project's Django version before you suggest it.

## How to work through a Django codebase

1. Deploy entry points. Dockerfile, Procfile, systemd units, platform manifests, the ASGI or WSGI module.
2. Every settings module, and how production picks one (`DJANGO_SETTINGS_MODULE`, environment variables, `.env` files).
3. `MIDDLEWARE`, its order and what is missing.
4. Authentication, sessions, permissions and the admin.
5. CSRF and every state-changing view.
6. Templates and any HTML built in Python.
7. Uploads, downloads, static and media.
8. Raw SQL, subprocess and deserialization.
9. Outbound fetches.
10. Redirects, CORS, headers and CSP.
11. Dependency versions against Django's supported releases.

Run `python manage.py check --deploy` against the production settings early. On a fresh `startproject` with Django 6.1 it reported `security.W004` (no HSTS), `W008` (no SSL redirect), `W009` (weak or `django-insecure-` key), `W012` (session cookie not secure), `W016` (CSRF cookie not secure), `W018` (`DEBUG` on) and `W020` (empty `ALLOWED_HOSTS`). Treat each warning as a lead, then read the setting in context. Some, like HSTS, are a decision rather than a defect.

A control that may live in the proxy, ingress or CDN and is not visible in the repo is reported as "not visible in app code, verify at the edge". Never fix a finding by removing `CsrfViewMiddleware`, adding `@csrf_exempt`, setting `ALLOWED_HOSTS = ["*"]`, dropping `SecurityMiddleware`, turning off auto-escaping or skipping a permission check. Never print or log `SECRET_KEY`, `SECRET_KEY_FALLBACKS` or database passwords.

### What counts as untrusted here

`request.GET`, `request.POST`, `request.FILES`, `request.body` and `json.loads(request.body)`, DRF's `request.data`, URL converters such as `<int:pk>` and `<slug:slug>`, `request.headers` and `request.META` (including `HTTP_HOST`, `HTTP_ORIGIN`, `HTTP_REFERER`, `HTTP_X_FORWARDED_*`), `request.COOKIES`, webhook and queue payloads, third-party responses, and stored rows, cache entries or files that users wrote. Validate through forms or serializers.

## Production baseline

| Setting | Global default | `startproject` writes | Production target |
|---|---|---|---|
| `DEBUG` | `False` | `True` | `False` |
| `SECRET_KEY` | empty | a `django-insecure-` key | long random value from the environment or a secret store |
| `ALLOWED_HOSTS` | `[]` | `[]` | the real host names |
| `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE` | `False` | not set | `True` when served over HTTPS |
| `SESSION_COOKIE_HTTPONLY` | `True` | not set | keep `True` |
| `SESSION_COOKIE_SAMESITE`, `CSRF_COOKIE_SAMESITE` | `'Lax'` | not set | keep `'Lax'` unless a cross-site flow needs more |
| `CSRF_COOKIE_HTTPONLY` | `False` | not set | see the CSRF cookie section |
| `SECURE_CONTENT_TYPE_NOSNIFF` | `True` | not set | keep |
| `SECURE_REFERRER_POLICY` | `'same-origin'` | not set | keep or tighten |
| `SECURE_CROSS_ORIGIN_OPENER_POLICY` | `'same-origin'` | not set | keep |
| `X_FRAME_OPTIONS` | `'DENY'` | not set | keep unless framing is a feature |
| `SECURE_SSL_REDIRECT` | `False` | not set | `True`, or redirect at the proxy |
| `SECURE_HSTS_SECONDS` | `0` | not set | a decision, see HTTPS below |
| `AUTH_PASSWORD_VALIDATORS` | `[]` | four validators | keep the four or stronger |
| `SECURE_CSP` | `{}` (6.0 and later) | not set | a policy with a strict `script-src` |

`startproject` also lists `SecurityMiddleware`, `SessionMiddleware`, `CommonMiddleware`, `CsrfViewMiddleware`, `AuthenticationMiddleware`, `MessageMiddleware` and `XFrameOptionsMiddleware`, in that order. A project whose list is shorter has removed something. Find out why.

Load settings from the environment, split dev and production settings, and fail closed when a critical value is missing in production, for example by reading `os.environ["DJANGO_SECRET_KEY"]` with no default.

## Deployment and configuration

### `DJANGO-DEPLOY-001` The development server in production

Severity high when it is the production entry point.

```
rg -n 'runserver|--insecure' Dockerfile* Procfile *.sh *.yaml *.yml *.toml docs
```

- `manage.py runserver` is for development only. Production runs a WSGI or ASGI server such as Gunicorn, uWSGI, Uvicorn or Daphne.
- `runserver --insecure` serves static files even with `DEBUG = False` (per Django docs, not run here). In a deploy script it shows the dev server is live.
- Flag only when the command is clearly the production one.

### `DJANGO-DEPLOY-002` `DEBUG` on in production

Severity high.

```
rg -n 'DEBUG\s*=|DJANGO_DEBUG|getenv\(.DEBUG' --glob '*.py' --glob '.env*'
```

- The debug page shows source excerpts, local variables, settings and SQL. A setting such as `DEBUG = os.environ.get("DEBUG", True)` turns it on wherever the variable is missing, and a string `"False"` from the environment is truthy. Parse it explicitly, for example `DEBUG = os.environ.get("DJANGO_DEBUG") == "1"`.
- Watch production settings modules that start with `from .dev import *`.
- Report errors through logging or an error tracker, never the debug page.

### `DJANGO-CONFIG-001` Weak or exposed `SECRET_KEY`

Severity high, critical when it is missing or public on a live site that signs sessions or tokens.

```
rg -n 'SECRET_KEY\s*=|SECRET_KEY_FALLBACKS|django-insecure-|print\(settings' .
```

- The key signs sessions (with the signed cookie backend), password reset tokens, messages and anything using `django.core.signing`. Anyone who has it can forge them.
- Load it from the environment or a secret store, use a different key per environment, and never commit it. A committed key that reached a remote must be rotated, not only deleted.
- Rotate without logging everyone out with `SECRET_KEY_FALLBACKS` (Django 4.1 and later). Set the new key, move the old one into the fallbacks, and remove it after the rotation window. A fallback list that holds keys from years ago is a finding.

```python
import os
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]                     # no default, fail closed
SECRET_KEY_FALLBACKS = [k for k in os.environ.get("DJANGO_OLD_KEYS", "").split(",") if k]
```

### `DJANGO-HOST-001` Loose `ALLOWED_HOSTS`

Severity medium.

```
rg -n 'ALLOWED_HOSTS|USE_X_FORWARDED_HOST' .
```

- Django builds absolute URLs, such as password reset links, from the `Host` header after checking it against `ALLOWED_HOSTS`. `["*"]` disables that check, which opens cache poisoning and poisoned email links. Accept it only with your own host validation in place.
- An empty list with `DEBUG = False` rejects every request, which tempts people to "fix" it with `*`. Set real names, and keep dev hosts in the dev settings.
- `USE_X_FORWARDED_HOST` defaults to `False`. Turning it on trusts the client-controlled `X-Forwarded-Host` unless the proxy overwrites it.
- Rejecting unknown hosts at the web server too is good depth.

### `DJANGO-HTTPS-001` Cookies and redirects when the site uses HTTPS

Severity high, critical for apps with logins. Apply only when the deployment really serves HTTPS. A `Secure` cookie on a plain HTTP server breaks login.

```
rg -n 'CSRF_COOKIE_SECURE|SESSION_COOKIE_SECURE|SECURE_SSL_REDIRECT|SECURE_HSTS' .
```

- Set `SESSION_COOKIE_SECURE = True` and `CSRF_COOKIE_SECURE = True` from config for production. Keep an environment switch so local HTTP still works.
- Login pages served over HTTP, or one session cookie shared by HTTP and HTTPS hosts, are findings.
- `SECURE_SSL_REDIRECT = True` needs correct proxy detection (next rule), or the redirect loops forever.
- HSTS. This file follows the decided rule in [security-hardening-patterns.md](security-hardening-patterns.md). Do not add or demand HSTS unprompted, since a wrong value locks users out for the whole `max-age`. When the owner wants it on a domain that is fully HTTPS, start with a small `SECURE_HSTS_SECONDS` such as 300, raise it once nothing breaks, set `SECURE_HSTS_INCLUDE_SUBDOMAINS` only when every subdomain has HTTPS, and leave `SECURE_HSTS_PRELOAD` to the owner. `check --deploy` warns about HSTS anyway, so say why you left it.

```python
import os
HTTPS = os.environ.get("DJANGO_HTTPS", "1") == "1"   # set to 0 only for local HTTP
SESSION_COOKIE_SECURE = HTTPS
CSRF_COOKIE_SECURE = HTTPS
SECURE_SSL_REDIRECT = HTTPS
```

### `DJANGO-PROXY-001` Wrong `SECURE_PROXY_SSL_HEADER`

Severity medium behind a TLS-terminating proxy.

```
rg -n 'SECURE_PROXY_SSL_HEADER|SECURE_SSL_REDIRECT|X_FORWARDED_PROTO' .
```

- Behind a proxy that ends TLS, Django sees plain HTTP unless told otherwise, so `request.is_secure()` is false and CSRF origin checks, secure redirects and absolute URLs go wrong. The fix is `SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")`.
- Set it only when you control the proxy, the proxy sets that header on every request, and it strips any copy the client sent. Otherwise a client can claim HTTPS. Check the ingress config before you approve it.
- An endless redirect after enabling `SECURE_SSL_REDIRECT` usually means this setting is missing or wrong.

### `DJANGO-LOG-001` Secrets in logs and error reports

Severity medium to high.

```
rg -n 'LOGGING\s*=|request\.META|request\.headers|print\(settings|sensitive_variables|sensitive_post_parameters' .
```

- Never log `SECRET_KEY`, session or CSRF cookies, `Authorization` headers or reset tokens. Middleware that logs whole `request.META` or all headers does exactly that.
- Django's error reports (the debug page and the admin error emails) hide settings whose names contain `API`, `AUTH`, `TOKEN`, `KEY`, `SECRET`, `PASS`, `SIGNATURE` or `HTTP_COOKIE` (read from `django.views.debug` in 6.1). Values under other names still show. For your own sensitive locals and form fields, use `@sensitive_variables("password", "card")` and `@sensitive_post_parameters("password")` on the views.
- Review the production `LOGGING` config before launch, and log IDs rather than secrets.

### `DJANGO-SUPPLY-001` Patch posture

Severity medium, high on a version with a known advisory.

- Read the installed Django version from the lockfile or image, then compare it with the supported releases on the Django download page. An unsupported release gets no security fixes.
- Pin Django and security-relevant packages, act on Django security releases promptly, and add a regression test for the fixed behavior. The audit method is in [security-supply-chain.md](security-supply-chain.md).

## Sessions and CSRF

### `DJANGO-SESS-001` Session cookie attributes

Severity medium, only when TLS is in use for the secure flag.

```
rg -n 'SESSION_COOKIE_|SESSION_ENGINE|set_cookie\(' .
```

- Keep `SESSION_COOKIE_HTTPONLY = True` (default). Keep `SESSION_COOKIE_SAMESITE = "Lax"` (default) unless a cross-site flow needs `"None"`, which then needs CSRF tokens on every write. Set `SESSION_COOKIE_SECURE` from config as above.
- Leave `SESSION_COOKIE_DOMAIN` unset (default `None`) unless subdomains must share the login, since a domain-wide cookie lets any subdomain read or set it.
- `SESSION_COOKIE_AGE` defaults to two weeks. Shorten it for high-privilege apps.
- `SESSION_ENGINE = "django.contrib.sessions.backends.signed_cookies"` puts the session data in the cookie, signed but readable. Store no secrets or personal data there. The default database backend keeps data on the server.
- Every `response.set_cookie(...)` for auth or tracking needs `httponly`, `secure` from config and `samesite` set on purpose.
- `django.contrib.auth.login()` rotates the session key on login (`cycle_key()` in 6.1), which blocks session fixation. Custom login code that skips `login()` loses that.

### `DJANGO-SESS-002` CSRF cookie settings

Severity medium.

```
rg -n 'CSRF_COOKIE_|CSRF_USE_SESSIONS|CSRF_TRUSTED_ORIGINS' . ; rg -n 'csrftoken|document\.cookie' --glob '*.js' --glob '*.ts' --glob '*.html'
```

- Set `CSRF_COOKIE_SECURE` from config for HTTPS. Keep `CSRF_COOKIE_SAMESITE = "Lax"` (default) unless needed otherwise.
- `CSRF_COOKIE_HTTPONLY` defaults to `False`, which is fine, since the token in the cookie is meant to be read by your own JavaScript. If you set it to `True`, JavaScript that reads `csrftoken` from `document.cookie` breaks. Read the token from the DOM (`{% csrf_token %}` or a meta tag) instead.
- `CSRF_TRUSTED_ORIGINS` (default empty) lists origins allowed to send unsafe requests. Each entry needs a scheme. A wildcard such as `https://*.example.com` trusts every subdomain, including ones users can host content on.

### `DJANGO-CSRF-001` Unprotected state changes

Severity high.

```
rg -n 'csrf_exempt|csrf_protect|ensure_csrf_cookie|requires_csrf_token|CsrfViewMiddleware' . ; rg -n '<form[^>]*method=.post' -i --glob '*.html'
```

- `CsrfViewMiddleware` must stay in `MIDDLEWARE`, before any middleware that assumes CSRF was already checked. In the lab a POST without a token got 403.
- Internal POST forms include `{% csrf_token %}`. Forms that post to an external URL must not, since that hands the token to the other site.
- JavaScript sends the token in the `X-CSRFToken` header (`CSRF_HEADER_NAME` default `HTTP_X_CSRFTOKEN`).
- `@csrf_exempt` on a normal logged-in view is a finding. A webhook that truly needs it must check a signature instead, as in [security-hardening-patterns.md](security-hardening-patterns.md).
- A GET view that changes state is a finding even with the middleware, since GET is never checked.
- A cached view that renders a CSRF token needs `@csrf_protect` (per Django docs), so a cached copy is not served without the cookie and `Vary` header.
- Over HTTPS, Django also checks that the `Referer` or `Origin` matches, which needs the proxy setting above to be right.
- Django REST framework wraps `APIView` in `csrf_exempt` and re-applies CSRF only for users authenticated by `SessionAuthentication`. In the lab an anonymous POST without a token reached the view. That is fine for token auth, but a custom authentication class that reads the session cookie without calling `enforce_csrf` is a finding.

## Headers and CSP

### `DJANGO-CSP-001` No Content Security Policy

Severity medium, high for apps that show user content.

```
rg -n 'SECURE_CSP|ContentSecurityPolicyMiddleware|csp_nonce|django_csp|CSP_' .
```

- Django 6.0 added built-in CSP. Add `django.middleware.csp.ContentSecurityPolicyMiddleware`, set `SECURE_CSP` (or `SECURE_CSP_REPORT_ONLY` to trial it), and add the `django.template.context_processors.csp` context processor for nonces. Older projects use the third-party django-csp package.
- `script-src` matters most. Other directives can wait.

```python
from django.utils.csp import CSP
SECURE_CSP = {
    "default-src": [CSP.SELF],
    "script-src": [CSP.SELF, CSP.NONCE],
    "frame-ancestors": [CSP.NONE],
}
# template: <script nonce="{{ csp_nonce }}">...</script>
```

In the lab this produced `script-src 'self' 'nonce-...'` with the same nonce in the page.

- A route left out of the policy weakens all the others, since a script injected on a same-origin page can act on the protected ones. A broad `unsafe-inline` in `script-src` needs a reason.

### `DJANGO-HEADERS-001` Missing `SecurityMiddleware` or clickjacking protection

Severity medium to high.

```
rg -n 'SecurityMiddleware|XFrameOptionsMiddleware|xframe_options_exempt|X_FRAME_OPTIONS' .
```

- With both middlewares in place, the lab response carried `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin` and `Cross-Origin-Opener-Policy: same-origin`, and no HSTS (default 0).
- Missing middleware, a global framing allowance, or `@xframe_options_exempt` on a sensitive page (login, settings, payments) is a finding unless framing is a stated feature.
- If headers come from the proxy instead, report "verify at the edge".

## Auth, permissions and the admin

### `DJANGO-AUTH-001` Password storage and policy

Severity high.

```
rg -n 'set_password|make_password|check_password|hashlib|PASSWORD_HASHERS|AUTH_PASSWORD_VALIDATORS' --glob '*.py'
```

- Use `user.set_password()` and `check_password()`. Manual hashing or a plaintext column is a finding.
- The default `PASSWORD_HASHERS` puts PBKDF2 first, with Argon2, bcrypt and scrypt also listed. To prefer Argon2, install argon2-cffi and move `Argon2PasswordHasher` to the top. Django upgrades old hashes when users log in (per Django docs).
- `AUTH_PASSWORD_VALIDATORS` is empty by global default. `startproject` fills in four validators. A consumer app whose settings dropped them has no password policy.

### `DJANGO-AUTHZ-001` Missing authorization

Severity high.

```
rg -n 'login_required|LoginRequiredMixin|LoginRequiredMiddleware|login_not_required|permission_required|PermissionRequiredMixin|has_perm|is_staff|is_superuser' --glob '*.py'
```

- Logged in is not the same as allowed. Every view that reads or changes an object by ID must scope it to the user or tenant, as in `get_object_or_404(Model, pk=pk, owner=request.user)`, and answer 404 for other people's objects.
- A check on `is_authenticated` or `is_staff` alone, where the action needs a specific permission or ownership, is a finding. Hidden buttons in the template are not a check.
- Django 5.1 added `LoginRequiredMiddleware`, which makes every view require login unless marked `@login_not_required`. It is a good default for internal apps. It does not do object-level checks.
- In DRF, check `permission_classes` and `get_queryset` on each viewset. `DEFAULT_PERMISSION_CLASSES` is `AllowAny` unless the settings change it (read from DRF 3.18 defaults).
- Add a test where another user requests the object and gets 404 or 403.

### `DJANGO-ADMIN-001` The admin as a target

Severity high.

```
rg -n 'admin\.site\.urls|admin/' --glob '*urls.py'
```

- The admin needs HTTPS, strong passwords, and ideally a second factor, single sign-on, a VPN or an IP allowlist. Moving it to another URL path only cuts noise. It is not access control.
- Third-party admin extensions can add XSS or CSRF holes. Review them like your own code.

## Quick hunt list

| Look for | Why |
|---|---|
| `runserver`, `--insecure` in deploy files | dev server in production |
| `DEBUG = True`, a truthy default for `DEBUG` | debug page leaks |
| `SECRET_KEY = "`, `django-insecure-` | forgeable signatures |
| `ALLOWED_HOSTS = ["*"]` | host header poisoning |
| `SECURE_PROXY_SSL_HEADER` without a stripping proxy | spoofed HTTPS |
| `*_COOKIE_SECURE = False` on HTTPS, `SAMESITE = None` | cookie theft, CSRF |
| `csrf_exempt`, missing `CsrfViewMiddleware`, POST forms without `{% csrf_token %}` | CSRF |
| `\|safe`, `autoescape off`, `mark_safe(`, unquoted `{{ }}` attributes | XSS |
| `Template(` on user text | template injection |
| `.raw(`, `.extra(`, `RawSQL(`, `cursor.execute(` with formatting | SQL injection |
| `request.FILES`, `MEDIA_ROOT == STATIC_ROOT`, inline media | stored XSS, traversal |
| `redirect(request.GET.get("next"))` | open redirect |
| no `SecurityMiddleware`, no `XFrameOptionsMiddleware`, no `SECURE_CSP` | missing headers |

## Related

- [security-django-data.md](security-django-data.md) shares "django". The second half, from templates to redirects.
- [security-review.md](security-review.md) shares "security review". The method, severity and report format this file plugs into.
- [security-checklist.md](security-checklist.md) shares "csrf". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "csp". Generic header, HSTS, webhook signature and upload patterns.
- [security-supply-chain.md](security-supply-chain.md) shares "advisory". Auditing Python dependencies and lockfiles.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Mapping what an attacker can reach.
- [security-flask.md](security-flask.md) shares "secret_key". Flask's cookie sessions and key rotation.
- [data-and-migrations.md](data-and-migrations.md) shares "migration". Reviewing the Django migrations that ship with the change.
