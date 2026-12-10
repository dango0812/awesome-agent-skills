# Django security review, templates, data and files

The second half of the Django review guide. Template escaping, raw SQL, commands, uploads, file paths, redirects, outbound calls and CORS, with grep patterns and safe code.

Keywords: django, django templates, mark_safe, autoescape, format_html, json_script, template injection, raw sql, extra, rawsql, cursor.execute, subprocess, file upload, media_root, fileresponse, path traversal, open redirect, url_has_allowed_host_and_scheme, django-cors-headers, ssrf, 장고 보안, 장고 템플릿, 파일 업로드, 경로 조작, 오픈 리다이렉트, sql 인젝션

Start with [security-django.md](security-django.md), which covers the versions checked, the audit order, settings, deployment, sessions, CSRF, headers, CSP, auth and the admin. The general method and report format live in [security-review.md](security-review.md).

## Templates and HTML

### `DJANGO-XSS-001` Escaping turned off or bypassed

Severity high.

```
rg -n '\|safe|safeseq|autoescape off' --glob '*.html' ; rg -n 'mark_safe|SafeString|format_html|HttpResponse\(f' --glob '*.py'
```

- Django templates escape `{{ value }}` by default (lab, `<s>` came out as `&lt;s&gt;`). Findings are the ways around it. `{{ x|safe }}`, `{% autoescape off %}`, `mark_safe(user_value)`, `SafeString(...)`, and `HttpResponse` built from strings with user data.
- Escaping does not protect an unquoted attribute. In the lab `<i class={{ v }}>` with `v = "x onmouseover=alert(1)"` produced a live event handler. Always quote attributes.
- Build HTML in Python with `format_html`, which escapes each argument. In the lab it escaped a `"` and a `<b>` inside its arguments.
- Pass data to JavaScript with the `json_script` filter, never by printing a value inside `<script>`. In the lab it turned `</script>` into `</script>`.
- A `href="{{ url }}"` with a user URL still accepts `javascript:`. Validate the scheme.
- Sanitize user HTML only when the product needs rich text, with an allowlist sanitizer (nh3 or bleach, not verified here). Add a CSP.

### `DJANGO-TEMPLATE-001` Rendering user-controlled template source

Severity high to critical.

```
rg -n 'Template\(|from_string\(|Engine\(' --glob '*.py'
```

- `Template(request.GET["tmpl"]).render(Context(...))`, or templates stored in a table users can edit, let users read anything in the context, call methods on context objects and print unescaped content, even though Django's language is more limited than Jinja.
- Replace with `string.Template(...).safe_substitute(...)` or a fixed set of placeholders. If users truly must author templates, render them in an isolated service with a minimal context and assume a bypass exists.

## Database, commands and files

### `DJANGO-SQL-001` SQL injection

Severity high.

```
rg -n '\.raw\(|\.extra\(|RawSQL\(|cursor\(\)|\.execute\(' --glob '*.py'
```

- Querysets bind parameters for you. The risky APIs are `raw()`, `extra()` (still present in 6.1), `RawSQL` and `connection.cursor().execute()`. Each is safe only with parameters passed separately.
- Never quote a placeholder. `WHERE name = '%s'` with params is unsafe, `WHERE name = %s` is right.
- Prefer the ORM. Avoid `extra()` and `RawSQL` unless nothing else works.

```python
Person.objects.raw("SELECT * FROM app_person WHERE last_name = %s", [last_name])
with connection.cursor() as cur:
    cur.execute("UPDATE app_item SET qty = %s WHERE id = %s", [qty, item_id])
```

### `DJANGO-CMD-001` Command injection

Severity critical to high.

```
rg -n 'os\.system|os\.popen|subprocess\.|Popen\(|shell=True' --glob '*.py'
```

- Prefer a Python library. Otherwise pass a list of arguments to a fixed program, never `shell=True` with user data, allowlist each variable part, and put `--` before user values when the tool supports it. A value starting with `-` can still be read as a flag without a shell.

Unsafe deserialization belongs in the same pass. `pickle.loads`, `yaml.load` without `SafeLoader`, and any session or cache serializer built on pickle, on data a user can influence, are remote code execution.

### `DJANGO-UPLOAD-001` Uploads

Severity high.

```
rg -n 'request\.FILES|FileField|ImageField|MEDIA_ROOT|MEDIA_URL|DATA_UPLOAD_MAX|FILE_UPLOAD_MAX' .
```

- Treat every uploaded file as hostile. The web server must serve media as inert bytes. No PHP or CGI handlers on the media path, and risky types sent with `Content-Disposition: attachment`.
- Cap body size at the web server. Django's own `DATA_UPLOAD_MAX_MEMORY_SIZE` (2.5 MB, not counting file data), `DATA_UPLOAD_MAX_NUMBER_FIELDS` (1000) and `DATA_UPLOAD_MAX_NUMBER_FILES` (100) limit parsing, not total upload size. `FILE_UPLOAD_MAX_MEMORY_SIZE` (2.5 MB) only decides when an upload spills to a temp file.
- Validate type with an allowlist and content checks, not the extension. `ImageField` checks that Pillow can open the file, but a file can be a valid image and valid HTML at once. Django's docs describe HTML that passes as a PNG and is served as HTML by some servers.
- Store outside the code tree and outside `STATIC_ROOT`, under generated names.
- For sites with much user content, serve media from a separate registrable domain, not a subdomain of the main site, so a malicious file cannot reach the main site's cookies or same-site trust.

### `DJANGO-PATH-001` Path traversal and static versus media

Severity high.

```
rg -n 'open\(|os\.path\.join\(|Path\(|FileResponse\(|serve\(' --glob '*.py' ; rg -n 'MEDIA_ROOT|STATIC_ROOT' .
```

- `open(os.path.join(MEDIA_ROOT, request.GET["path"]))`, or a download view that takes `?file=`, reads any file. `os.path.join` also discards the base when the second part is absolute.
- Look files up by a server-side ID, or go through a `Storage` and a model field rather than raw paths.
- `MEDIA_ROOT` and `STATIC_ROOT` must differ. Django's settings docs call out the security impact when they are the same.
- `django.views.static.serve` is for development. In production URLs it is a finding.

```python
from django.http import FileResponse
from django.shortcuts import get_object_or_404

def download(request, doc_id):
    doc = get_object_or_404(Document, pk=doc_id, owner=request.user)   # ID lookup plus ownership
    return FileResponse(doc.file.open("rb"), as_attachment=True, filename=doc.display_name)
```

## Redirects and outbound calls

### `DJANGO-REDIRECT-001` Open redirects

Severity medium, high inside login flows.

```
rg -n 'redirect\(|HttpResponseRedirect\(|next|return_to|url_has_allowed_host_and_scheme' --glob '*.py'
```

- `redirect(request.GET.get("next"))` sends users wherever the link says. Check with `url_has_allowed_host_and_scheme` and fall back to a safe page. Django's `LoginView` already does this.

```python
from django.utils.http import url_has_allowed_host_and_scheme

next_url = request.POST.get("next") or request.GET.get("next")
if not url_has_allowed_host_and_scheme(next_url, allowed_hosts={request.get_host()},
                                       require_https=request.is_secure()):
    next_url = "/"
return redirect(next_url)
```

In the lab it rejected `https://evil.com/x`, `//evil.com`, `https:///evil.com`, `/\evil.com` and `None`, accepted `/ok`, and rejected `http://` targets when `require_https=True`. A home-made check such as `next.startswith("/")` lets `//evil.com` through.

### Server-side request forgery

Django has no fetch helper of its own, so the rule is the same as for any Python stack. A view that passes a user URL to `requests`, `httpx` or `urllib` needs a scheme check, a host allowlist, a public-address check, short timeouts and redirects off. The tested Python helper is in [security-fastapi-input.md](security-fastapi-input.md), and the connect-time gap is covered in [security-hardening-patterns.md](security-hardening-patterns.md).

### CORS

Django sends no CORS headers itself. Projects use django-cors-headers. Look for `CORS_ALLOW_ALL_ORIGINS = True` or `CORS_ORIGIN_ALLOW_ALL = True`, and for `CORS_ALLOW_CREDENTIALS = True` with a broad origin list or a loose `CORS_ALLOWED_ORIGIN_REGEXES` (names read from django-cors-headers 4 settings; `CORS_ORIGIN_ALLOW_ALL` is the old alias). The safe shape is an exact `CORS_ALLOWED_ORIGINS` list.

## Related

- [security-django.md](security-django.md) shares "django". The first half, with settings, CSRF, sessions, auth and the admin.
- [security-checklist.md](security-checklist.md) shares "sql injection". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "file upload". Generic upload, SSRF and query patterns.
- [security-review.md](security-review.md) shares "path traversal". How to confirm and rate what you find here.
- [security-fastapi-input.md](security-fastapi-input.md) shares "ssrf". The tested Python SSRF and redirect helpers.
- [security-flask.md](security-flask.md) shares "open redirect". The Flask take on file serving and redirects.
