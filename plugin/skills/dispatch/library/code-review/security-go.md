# Go backend security review

The Go and net/http pitfalls to hunt for in a review or audit, how to spot each one, the safe shape, and the standard library defaults and versions that change the answer.

Keywords: go, golang, net/http, http.server, readheadertimeout, maxbytesreader, html/template, text/template, os/exec, crypto/rand, crypto/subtle, bcrypt, govulncheck, gosumdb, goprivate, pprof, expvar, crossoriginprotection, insecureskipverify, os.root, go test -race, unsafe, cgo, 고 언어 보안, 골랭 보안, 타임아웃 설정, 요청 크기 제한, 경로 조작, 명령어 인젝션

This file holds only what is specific to Go. The general method is in [security-review.md](security-review.md), the class list in [security-checklist.md](security-checklist.md), patterns that carry across languages in [security-hardening-patterns.md](security-hardening-patterns.md), and dependency triage in [security-supply-chain.md](security-supply-chain.md). The rules apply to `net/http` and to routers and frameworks built on it (chi, gorilla, echo, gin). Check each framework's own defaults where they differ.

The facts below were read from the Go 1.27.5 standard library source and `golang.org/x/crypto/bcrypt`. Go was not installed in the lab, so none of the Go snippets here were compiled or run. Treat them as sketches and test them in the project.

## Order of the audit

1. Build and deploy entry points. `main.go`, `cmd/*`, Dockerfiles, Kubernetes manifests, systemd units, CI workflows.
2. Toolchain and modules. The Go version, `go.mod` and `go.sum`, `replace` directives, proxy and checksum settings, whether `govulncheck` runs.
3. Secrets, config loading and logging.
4. Server setup. Timeouts, header and body limits, proxy trust, security headers.
5. Authentication, authorization, sessions, cookies, token checks.
6. CSRF for cookie-authenticated state changes.
7. Templates and output encoding, and any template parsed from a string.
8. Files. Uploads, downloads, static serving, temp files.
9. Injection and outbound calls. SQL, `os/exec`, SSRF, redirects.
10. Concurrency and resource limits. Unbounded goroutines and queues, missing contexts and deadlines.
11. `unsafe`, `cgo` and `reflect` near untrusted input.
12. Debug endpoints. pprof, expvar, metrics.
13. Crypto. Randomness, password hashing, comparisons, TLS settings.

## Untrusted input in Go

- Everything on `*http.Request`. `r.URL.Path`, `r.URL.RawQuery`, `r.URL.Query()`, `r.Form`, `r.PostForm`, `r.FormValue`, `r.PathValue`, headers, cookies and `r.Body`.
- Router path parameters, JSON, XML and YAML bodies, multipart parts and uploaded files.
- Webhooks, third-party responses, queue messages and stored user content.
- Values that only look internal. Headers set by an upstream proxy, and environment variables in a multi-tenant host.

## Defaults and versions that change the answer

- `http.ListenAndServe(addr, h)` and a bare `&http.Server{}` have no read, write or idle timeouts. Zero or negative means none. When `ReadHeaderTimeout` is zero it falls back to `ReadTimeout`, and when both are zero there is no limit at all, which is the Slowloris opening.
- `MaxHeaderBytes` left at zero falls back to `http.DefaultMaxHeaderBytes`, which is 1 MB. A missing setting is therefore a large limit, not an unlimited one.
- `r.ParseForm` caps a url-encoded body at 10 MB unless `http.MaxBytesReader` already limits it. `r.FormValue` and `r.PostFormValue` call `ParseMultipartForm` with 32 MB of memory, and the rest spills to temporary files. `maxMemory` limits memory, not the total body.
- Multipart parsing allows 1000 parts by default (the `GODEBUG` setting `multipartmaxparts`), a limit added after resource exhaustion advisories such as GO-2023-1569.
- `http.MaxBytesReader` returns a `*http.MaxBytesError` past the limit and tells the server to close the connection.
- `http.DefaultClient` is a zero `http.Client`, which has no timeout and follows up to 10 redirects. Returning `http.ErrUseLastResponse` from `CheckRedirect` stops following.
- `os/exec` does not call a shell and does not expand globs, pipes or redirections. Shell injection appears only when the code itself runs `sh -c`, `bash -c`, `cmd /c` or PowerShell.
- `crypto/rand.Read` never returns an error. If the system source fails it crashes the program. `crypto/rand.Text()` (Go 1.24 and later) returns a 26-character base32 token with at least 128 bits of randomness.
- `crypto/tls` uses TLS 1.2 as the default minimum.
- `http.ServeFile` rejects requests whose `r.URL.Path` contains a `..` element, but the `name` argument gets no such check. If `name` comes from input it can climb out of any folder.
- `http.Dir` follows symlinks that point outside its tree and serves dotfiles such as `.git` and `.htpasswd`.
- `os.OpenRoot` and `os.OpenInRoot` (Go 1.24 and later) open files beneath a folder and refuse paths that escape it, symlinks included. `filepath.IsLocal` (Go 1.20 and later) tells whether a relative path stays inside its base.
- `http.CrossOriginProtection` (Go 1.25 and later) refuses unsafe cross-origin browser requests using `Sec-Fetch-Site`, or by comparing `Origin` with `Host`. `GET`, `HEAD` and `OPTIONS` always pass, and so do requests with neither header, on the reasoning that they come from non-browser clients.
- Importing `net/http/pprof` registers its handlers on `http.DefaultServeMux`. Importing `expvar` registers `/debug/vars` there too.
- The `html/template` types `HTML`, `JS`, `JSStr`, `URL`, `CSS`, `HTMLAttr` and `Srcset` are marked in their docs as a security risk when fed untrusted data, because they switch escaping off.
- `bcrypt.GenerateFromPassword` returns `bcrypt.ErrPasswordTooLong` for passwords over 72 bytes.

Each Go major release is supported until two newer majors ship, and security fixes land in point releases. As of December 2026 the current lines are 1.27 and 1.26. Check the release history for the latest point release before rating a version finding.

## Production baseline

1. A supported Go version on its latest point release, committed `go.mod` and `go.sum`, checksum verification on, and `govulncheck` in CI.
2. An explicit `http.Server` with `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, `IdleTimeout` and a deliberate `MaxHeaderBytes`.
3. Body limits on every handler that reads a body.
4. A dedicated `ServeMux`, with pprof and expvar off the public listener.
5. Security headers in middleware or at the edge, and secure cookie attributes.
6. Rate limits on login and expensive endpoints.
7. Handlers wrapped with panic recovery, a request ID, logging, auth and limits.

```go
// Sketch, not compiled here. Tune the numbers per route type (streaming needs longer writes).
mux := http.NewServeMux()
srv := &http.Server{
    Addr:              ":8080",
    Handler:           limitBody(mux, 1<<20), // 1 MB default body cap
    ReadHeaderTimeout: 5 * time.Second,
    ReadTimeout:       15 * time.Second,
    WriteTimeout:      30 * time.Second,
    IdleTimeout:       60 * time.Second,
    MaxHeaderBytes:    64 << 10,
}

func limitBody(next http.Handler, n int64) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        r.Body = http.MaxBytesReader(w, r.Body, n)
        next.ServeHTTP(w, r)
    })
}
```

## Pitfalls by class

Each entry gives the usual rating, what to grep for, the safe shape and what to confirm.

### Old toolchain

Rating medium. Upgrades can break builds, so report the version and the advisory rather than upgrading on your own.

- Spot it. `go-version:` in CI, `FROM golang:` tags in Dockerfiles, the `go` and `toolchain` lines in `go.mod`, base images nobody refreshes, CI steps that hold Go back.
- Point releases carry fixes to `net/http`, `crypto/*` and the parsers even when your code did not change. A CI check that fails below an approved minimum keeps it honest.

### Module authenticity switched off

Rating high.

- Spot it. `GOSUMDB=off`, `GONOSUMDB=*` or other broad patterns, broad `GOINSECURE`, `GOPROXY=direct` everywhere with no policy, `go.sum` missing or ignored, `replace` directives pointing at forks or local paths, docs that say to turn off the checksum database to make builds work.
- Safe shape. Defaults for public modules. For private ones, set `GOPRIVATE=your.private.domain/*`, use an internal proxy or direct fetch, and limit `GONOSUMDB` to those private patterns. Treat changes to `go.sum` as security relevant.

### Secrets in code and logs

Rating high, critical when real credentials are committed.

- Spot it. String constants holding tokens, keys or passwords (`API_KEY`, `SECRET`, `PASSWORD`, `Authorization:`). Committed `.env` or config files. Secrets in build args. Logging `os.Environ()`, whole config structs or DSNs with passwords.
- Safe shape. Environment variables, a secret store or permission-restricted files. Fail at startup in production when a required secret is missing. Redact in logs. Secret scanning in CI and pre-commit.

### Missing server timeouts

Rating high, as a denial of service risk.

- Spot it. `http.ListenAndServe(`, `ListenAndServeTLS(`, `&http.Server{` with no timeouts, or with `ReadHeaderTimeout: 0`, `ReadTimeout: 0`, `WriteTimeout: 0`, `IdleTimeout: 0`.
- Safe shape. The baseline above. A reverse proxy does not remove the need for app timeouts.

### Unbounded bodies and multipart

Rating medium, high for upload-heavy services.

- Spot it. `io.ReadAll(r.Body)`, `json.NewDecoder(r.Body)` with no cap, `ParseMultipartForm` with a large `maxMemory` and no total cap, `FormFile`, `multipart.NewReader`, no `http.MaxBytesReader` anywhere.
- Safe shape. Wrap `r.Body` with `http.MaxBytesReader` before any parsing, globally and with larger caps only on routes that need them. Check file sizes and part counts yourself, and set a proxy limit as well. For JSON, `dec.DisallowUnknownFields()` also catches fields the struct does not expect.

### Debug endpoints

Rating high when reachable from the production network.

- Spot it. `import _ "net/http/pprof"`, `import "expvar"`, routes under `/debug/pprof` and `/debug/vars`, and whether the public server uses `http.DefaultServeMux` (a nil handler in `ListenAndServe` means it does).
- If the public server uses its own mux and never mounts the default one, the blank import alone exposes nothing. Confirm before reporting.
- Safe shape. Leave them out of production builds, or serve them on a separate listener bound to loopback or a private network, with auth. pprof shows stacks, memory, command lines and internal paths.

### Forwarded headers

Rating high, since auth, links and audit logs depend on them.

- Spot it. `r.Header.Get("X-Forwarded-For")`, `X-Forwarded-Proto`, `Forwarded`, `X-Real-IP`, and home-made client IP helpers. "Is HTTPS" decided from a header. Reset links built from `r.Host` or a forwarded host.
- Safe shape. Accept forwarded headers only when `r.RemoteAddr` is a known proxy address, or use the platform's mechanism. Build external links from a configured origin. When the proxy setup is not visible, mark it to verify at the edge.

### Security headers

Rating medium.

- Spot it. Middleware calling `w.Header().Set("Content-Security-Policy", ...)`, or its absence, and the proxy config.
- Want `Content-Security-Policy` with a real `script-src`, `X-Content-Type-Options: nosniff`, `frame-ancestors` or `X-Frame-Options`, and `Referrer-Policy` and `Permissions-Policy` where they fit. Avoid `unsafe-inline`. If none are in app code, write "verify at the edge".

### Cookies

Rating medium.

- Spot it. `http.SetCookie`, `&http.Cookie{`, hand-built `Set-Cookie`.
- Safe shape. One helper that builds every auth cookie with `HttpOnly: true`, `Secure` from config (on in production behind HTTPS, off for a plain HTTP dev server, with an override such as `SESSION_COOKIE_SECURE`), `SameSite: http.SameSiteLaxMode` or `Strict`, `None` only with `Secure` and a real need, and a bounded `MaxAge`. SameSite helps but does not replace CSRF defenses.

### CSRF

Rating high, only when auth rides on cookies. A pure bearer token API has no classic CSRF risk, and an API meant for non-browser clients should use the `Authorization` header instead of cookies.

- Spot it. List every non-`GET` route and how auth arrives. Look for CSRF middleware. Check JSON endpoints, and `GET` handlers that change state.
- Safe shape. A maintained CSRF middleware with tokens, or on Go 1.25 and later `http.CrossOriginProtection` wrapped around the mux, with `AddTrustedOrigin` for named partner origins only. Flag broad `AddInsecureBypassPattern` entries.
- For a small app where tokens are impractical, the minimum is a required custom header plus `SameSite=Lax` on the session cookie.

```go
// Sketch for Go 1.25 and later, not compiled here.
cop := http.NewCrossOriginProtection()
_ = cop.AddTrustedOrigin("https://partner.example.com") // only if needed
srv.Handler = cop.Handler(mux)
```

### CORS

Rating medium, high with credentials.

- Spot it. `Access-Control-Allow-` headers set by hand, CORS middleware options, an echoed `Origin`, `*` with `Access-Control-Allow-Credentials: true`.
- Safe shape. Off unless needed. Otherwise an exact origin list, narrow methods and headers, and credentials only for listed origins.

### XSS and the template packages

Rating high.

- Spot it. `text/template` producing HTML, `template.HTML(`, `template.JS(`, `template.URL(`, `template.HTMLAttr(` and the other trusted types wrapping user data, `fmt.Fprintf(w, "<div>%s</div>", ...)` and other hand-built HTML.
- Safe shape. `html/template` with user data passed as data. When limited HTML is allowed, sanitize with a maintained allowlist sanitizer such as bluemonday, and still treat attributes and URLs with care. Never serve uploaded HTML or JavaScript inline.

### Template injection

Rating critical.

- Spot it. `.Parse(` with text from a request, upload or database row, for example `template.Must(template.New("x").Parse(r.FormValue("tmpl")))`. Features such as custom email templates or user themes.
- Safe shape. Plain placeholder substitution with no logic. If users truly must write templates, isolate execution in a separate process or container with strict limits.

### Path traversal and file serving

Rating high.

- Spot it. `http.ServeFile(w, r, name)` with `name` from input, `http.FileServer(http.Dir("."))` or a folder users can write to, `os.Open`, `os.ReadFile` and `filepath.Join(base, userPath)` with no containment check.
- Safe shape. Map IDs to stored paths. Otherwise open through a root so escapes fail.

```go
// Sketch for Go 1.24 and later, not compiled here.
root, err := os.OpenRoot("/srv/files")
if err != nil { return err }
defer root.Close()
if !filepath.IsLocal(name) { http.Error(w, "bad name", http.StatusBadRequest); return }
f, err := root.Open(name) // fails on .., absolute paths and escaping symlinks
```

- Serve active formats with `Content-Disposition: attachment`. Avoid directory listings for anything sensitive, and remember `http.Dir` serves dotfiles and follows outward symlinks.

### Uploads

Rating high.

- Spot it. `multipart`, `FormFile`, `ParseMultipartForm`, `io.Copy` to a file, stored names taken from `header.Filename`.
- Safe shape. Size limits in app and proxy, type checks on content (`http.DetectContentType` reads the first 512 bytes) against an allowlist, random server names, storage outside any static root, attachment serving for active formats, and a scan or quarantine step where it fits.

### SQL injection

Rating high.

- Spot it. `fmt.Sprintf` or `+` building text near `SELECT`, `INSERT`, `UPDATE`, `DELETE`, passed to `db.Query`, `db.Exec`, `QueryRow` or an ORM's raw call.
- Safe shape. Placeholders (`?` for MySQL and SQLite, `$1` for PostgreSQL) with values passed separately. Identifiers such as sort columns cannot be bound, so pick them from an allowlist. Check ID types first.

### Command injection

Rating critical or high, depending on exposure.

- Spot it. `os/exec`, `exec.Command(`, `CommandContext(`, `"sh"`, `"bash"`, `"-c"`, a command name from data, or a shell called to expand a user glob.
- Safe shape. A library instead of a subprocess. Otherwise `exec.CommandContext(ctx, "fixed-tool", "--", value)` with allowlisted values and a deadline. Assume any tool may read an argument that starts with `-` as a flag. Use `filepath.Glob` instead of a shell for globs.

### SSRF

Rating medium, high in cloud or private networks. Less pressing for a small standalone tool.

- Spot it. `http.Get(`, `http.Post(`, `client.Do(` with a URL from a request or stored record. Preview, import and webhook test features.
- Safe shape. Parse strictly, allow only `http` and `https`, allowlist hosts, and block private, loopback, link-local and metadata addresses at connect time, which also defeats DNS rebinding. In Go the natural place is the dialer's `Control` hook, which sees the resolved address of every connection, redirects and retries included.

```go
// Sketch, not compiled here.
dialer := &net.Dialer{Timeout: 5 * time.Second, Control: func(network, address string, _ syscall.RawConn) error {
    host, _, err := net.SplitHostPort(address)
    if err != nil { return err }
    ip, err := netip.ParseAddr(host)
    if err != nil { return err }
    ip = ip.Unmap()
    if ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() || ip.IsLinkLocalMulticast() ||
        ip.IsUnspecified() || ip.IsMulticast() {
        return errors.New("destination not allowed")
    }
    return nil
}}
client := &http.Client{
    Timeout:       10 * time.Second,
    Transport:     &http.Transport{DialContext: dialer.DialContext, Proxy: nil},
    CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
}
```

- Add carrier-grade NAT (100.64.0.0/10) and any internal ranges your network uses, since `IsPrivate` does not cover them. Cap the response size.

### Outbound client hygiene

Rating high, as resource exhaustion.

- Spot it. `http.Get(` and `http.DefaultClient` toward slow or user-chosen hosts, `&http.Client{}` with no `Timeout`, `client.Do(` with no `defer resp.Body.Close()` after the error check, `io.ReadAll(resp.Body)` with no limit.
- Safe shape. A configured client with a timeout or per-request context deadlines, `defer resp.Body.Close()` right after the error check, `io.LimitReader` on untrusted responses, and redirects limited for SSRF-prone and auth calls.

### Open redirects

Rating medium, high in auth flows.

- Spot it. `http.Redirect(w, r, r.URL.Query().Get("next"), http.StatusFound)` and other targets from input.
- Safe shape. Allow only same-site paths that start with one `/` and contain no backslash, re-parse with `url.Parse` and require an empty scheme and host, and fall back to a default. Allowlist exact hosts when an absolute URL is unavoidable.

### Weak randomness

Rating high, critical for session, reset or API tokens and keys.

- Spot it. `math/rand` or `math/rand/v2` (`rand.Intn`, `rand.Seed`, `rand.Read` from those packages) in token, ID, nonce, salt or key code. UUID-like values built by hand.
- Safe shape. `crypto/rand`, with `rand.Text()` on Go 1.24 and later or `rand.Read` plus URL-safe base64. Watch the import path, since both packages are called `rand`.

### Passwords and comparisons

Rating high.

- Spot it. `md5`, `sha1` or `sha256` applied to passwords, plaintext or reversibly encrypted passwords, `==` or `bytes.Equal` comparing tokens, MACs or API keys.
- Safe shape. `bcrypt.GenerateFromPassword` and `bcrypt.CompareHashAndPassword`, or argon2id from `golang.org/x/crypto/argon2`. Decide what happens past 72 bytes, since bcrypt refuses them. Compare secrets with `subtle.ConstantTimeCompare` or `hmac.Equal`.

### TLS settings

Rating high when certificate checks are off on a production path.

- Spot it. `InsecureSkipVerify: true`, a lowered `MinVersion`, custom `VerifyPeerCertificate` that returns nil.
- Safe shape. Default verification. For a private CA, add it to `RootCAs` instead of switching checks off.

### Data races

Rating medium, high when the race touches auth or session state.

- Spot it. Package-level maps and slices written from handlers, caches or session state in globals without a `sync.Mutex`, `sync.RWMutex`, `sync.Map` or channel, and CI with no `go test -race`.
- Safe shape. Synchronize or remove shared mutable state, and run `go test -race ./...` in CI. The detector finds only races that tests execute, so realistic coverage matters. Never silence a detected race without a deep reason. See [concurrency-and-state.md](concurrency-and-state.md) for the general review.

### unsafe and cgo

Rating high, critical on untrusted input paths.

- Spot it. `import "unsafe"`, `unsafe.Pointer`, `import "C"`, `#cgo` lines, especially in parsers, serializers, auth or network code.
- Safe shape. Replace with standard library code where possible. Otherwise keep it in a small, well-tested package with fuzz tests (`go test -fuzz`) and race tests. Review the C side as memory-unsafe code.

## Grep sheet

```
FROM golang:  go-version:  toolchain go  replace  GOSUMDB  GONOSUMDB  GOINSECURE  GOPROXY  GOPRIVATE  govulncheck
http.ListenAndServe(  ListenAndServeTLS(  &http.Server{  ReadHeaderTimeout  MaxHeaderBytes
io.ReadAll(r.Body)  json.NewDecoder(r.Body)  ParseMultipartForm  FormFile  multipart.NewReader  MaxBytesReader
net/http/pprof  expvar  /debug/pprof  /debug/vars  DefaultServeMux  ListenAndServe(":8080", nil)
X-Forwarded-For  X-Forwarded-Proto  Forwarded  X-Real-IP  r.Host
http.SetCookie  &http.Cookie{  SameSite  HttpOnly  Secure
CrossOriginProtection  csrf  Access-Control-Allow-
text/template  template.HTML(  template.JS(  template.URL(  .Parse(
http.ServeFile(  http.FileServer(  http.Dir(  os.Open(  os.ReadFile(  filepath.Join(
fmt.Sprintf("SELECT  db.Query(  db.Exec(  QueryRow(
exec.Command(  CommandContext(  "sh", "-c"  "bash", "-c"
http.Get(  http.Post(  client.Do(  http.DefaultClient  resp.Body.Close  io.ReadAll(resp.Body)
http.Redirect(
math/rand  rand.Seed  InsecureSkipVerify  md5.  sha1.  sha256.Sum256(  ConstantTimeCompare
go test -race  import "unsafe"  import "C"
```

For each hit, confirm where the data comes from, which sink it reaches (template, SQL, subprocess, file, HTTP), which control sits between (limit, validation, allowlist, middleware, network rule), and whether the code runs in production.

## Related

- [security-review.md](security-review.md) shares "security review". The method, rating and report format.
- [security-checklist.md](security-checklist.md) shares "ssrf". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "constant time compare". Cross-language patterns for the same fixes.
- [security-supply-chain.md](security-supply-chain.md) shares "govulncheck". Triage of module advisories.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Proxies, internal listeners and debug ports in the model.
- [concurrency-and-state.md](concurrency-and-state.md) shares "data race". The general concurrency review.
- [security-express.md](security-express.md) shares "csrf". The same classes in a Node server.
- [security-nextjs.md](security-nextjs.md) shares "ssrf". A Next.js front end that may call this Go backend.
