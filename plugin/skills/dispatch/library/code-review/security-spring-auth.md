# Spring authentication review

How to review the way a Spring Boot 3 app proves who a user is, from password storage and login to sessions, remember-me and JWT resource servers, with what the defaults do and the safe code.

Keywords: spring security authentication, passwordencoder, bcryptpasswordencoder, delegatingpasswordencoder, argon2, password hashing, session fixation, remember-me, jwt, resource server, jwtdecoder, issuer, audience, oauth2, scope, securitycontextrepository, 스프링 인증, 비밀번호 해싱, 세션 고정, jwt 검증, 토큰 검증, 리소스 서버, 로그인 보안

Start with [security-spring-boot.md](security-spring-boot.md) for the versions checked, the audit order and the filter chain. The stack-neutral rules for passwords and tokens live in [security-checklist.md](security-checklist.md) and [security-hardening-patterns.md](security-hardening-patterns.md). Behaviors marked "lab" ran on Spring Security 6.5.11.

## Passwords

### `SPRING-PASS-001` Weak or hand-made password storage

Severity high, critical for plaintext.

```
rg -n 'PasswordEncoder|NoOpPasswordEncoder|StandardPasswordEncoder|MessageDigestPasswordEncoder|Md5|MessageDigest\.getInstance|DigestUtils|\{noop\}' --glob '*.java' --glob '*.kt' --glob '*.sql' --glob '*.yml' --glob '*.properties'
```

- Use one `PasswordEncoder` bean and call `encode` and `matches`. A column that stores plaintext, an unsalted SHA-256, or a `MessageDigest` call in the user service is a finding.
- `NoOpPasswordEncoder`, `StandardPasswordEncoder` and `MessageDigestPasswordEncoder` are deprecated for a reason. They are fine only in a test.
- The recommended bean is the delegating one, because it lets you change algorithms later.

```java
@Bean PasswordEncoder passwordEncoder() {
  return PasswordEncoderFactories.createDelegatingPasswordEncoder();
}
```

What the lab showed:

| Call | Result |
|---|---|
| delegating `encode("pw")` | starts with `{bcrypt}$2a$10$`, so bcrypt at cost 10 |
| `new BCryptPasswordEncoder().encode("pw")` | starts with `$2a$10$` |
| delegating `matches("pw", "{noop}pw")` | true, so old plaintext rows still log in |
| delegating `matches` on a hash with no `{id}` prefix | `IllegalArgumentException` |
| delegating `upgradeEncoding("{noop}pw")` | true |

- Migrating old hashes. Prefix each stored value with its algorithm id, such as `{sha256}` or `{noop}`, and implement `UserDetailsPasswordService`. On a successful login, `DaoAuthenticationProvider` asks `upgradeEncoding` and saves a fresh bcrypt hash (per docs). A migration that leaves `{noop}` rows in place for months is a finding.
- For legacy hashes with no prefix, `setDefaultPasswordEncoderForMatches` on the delegating encoder tells it how to read them. Do not drop the prefix scheme to make the error go away.
- Cost. Ten is the default. Raise it when a hash takes well under a tenth of a second on production hardware, and never lower it for test speed in production config.
- Argon2. `Argon2PasswordEncoder.defaultsForSpringSecurity_v5_8()` exists (lab) and needs Bouncy Castle on the classpath (per docs).

### `SPRING-PASS-002` The 72-byte bcrypt limit

Severity medium.

bcrypt reads only the first 72 bytes. In the lab `encode` on an 80-character password threw `IllegalArgumentException: password cannot be more than 72 bytes`, which a registration endpoint turns into a 500. `matches` does not throw. An 80-character input matched the hash of its own first 72 characters. The source shows `encode` checks the length and the check path skips it.

- Cap password length in validation by bytes, not characters. Korean and most other non-Latin letters take 3 bytes in UTF-8, so 72 bytes is only 24 Korean letters.
- If you need longer passphrases, use Argon2 or pre-hash before bcrypt with a documented scheme. Do not silently truncate.

```java
public record RegisterRequest(
    @NotBlank @Email String email,
    @NotBlank @Size(min = 12, max = 64) String password) {}

// and in the service, before encode
if (req.password().getBytes(StandardCharsets.UTF_8).length > 72) {
  throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password is too long");
}
```

## Login

### `SPRING-LOGIN-001` A login that leaks or can be brute forced

Severity medium.

```
rg -n 'formLogin|AuthenticationManager|authenticate\(|UsernameNotFoundException|BadCredentialsException|hideUserNotFoundExceptions|failureHandler|loginProcessingUrl' .
```

- User enumeration. The built-in providers turn "user not found" into "bad credentials" (`hideUserNotFoundExceptions` defaults to true, per docs). A custom login or failure handler that says "no such user", or answers faster for unknown users, undoes that. Check password reset and sign-up too, since they leak the same thing.
- Spring Security has no built-in rate limit or lockout. Look for one at the gateway, in a filter, or through an `AuthenticationFailureBadCredentialsEvent` listener. Key the counter by account and by client, and do not trust `X-Forwarded-For` unless the proxy sets it.
- A login form served over HTTP, or credentials sent in a query string, are findings.

### `SPRING-LOGIN-002` A custom login endpoint that skips the framework

Severity high.

Many JSON APIs replace form login with their own controller. Spring Security 6 no longer saves the security context for you, and the controller must also run the session strategy.

```java
// Vulnerable. Works for this request only, and keeps the old session id.
@PostMapping("/api/login")
void login(@RequestBody LoginRequest r) {
  Authentication a = authManager.authenticate(
      UsernamePasswordAuthenticationToken.unauthenticated(r.username(), r.password()));
  SecurityContextHolder.getContext().setAuthentication(a);
}
```

```java
// Fixed. Rotate the session, then save the context explicitly.
private final SecurityContextRepository contextRepo = new HttpSessionSecurityContextRepository();
private final SessionAuthenticationStrategy sessionStrategy = new ChangeSessionIdAuthenticationStrategy();

@PostMapping("/api/login")
void login(@Valid @RequestBody LoginRequest r, HttpServletRequest req, HttpServletResponse res) {
  Authentication a = authManager.authenticate(
      UsernamePasswordAuthenticationToken.unauthenticated(r.username(), r.password()));
  sessionStrategy.onAuthentication(a, req, res);
  SecurityContext ctx = SecurityContextHolder.createEmptyContext();
  ctx.setAuthentication(a);
  SecurityContextHolder.setContext(ctx);
  contextRepo.saveContext(ctx, req, res);
}
```

The fixed shape follows the Spring Security reference for storing authentication manually and was not run here. When the chain already defines a `SecurityContextRepository` bean or session settings, inject those instead of new ones, so the controller and the chain agree.

## Sessions

### `SPRING-SESS-001` Session fixation and cookie settings

Severity medium to high.

```
rg -n 'sessionFixation|sessionManagement|maximumSessions|server\.servlet\.session|invalidateHttpSession|deleteCookies' .
```

- The default fixation strategy changes the session id on login. In the lab the id went from one value to another across form login. `sessionFixation(s -> s.none())` is a finding.
- Cookie flags come from Boot properties. `server.servlet.session.cookie.secure=true` for HTTPS, `server.servlet.session.cookie.http-only=true` (Tomcat's default), and `server.servlet.session.cookie.same-site=lax` unless a cross-site flow needs `none`.
- `server.servlet.session.timeout` defaults to 30 minutes (lab). Shorter for admin apps. A very long value needs a reason.
- Logout should invalidate the session and clear the cookie. The default `logout()` does the first. Add `deleteCookies("JSESSIONID")` when the cookie name is the default.
- `maximumSessions(1)` limits parallel logins when the product needs it. It needs the `HttpSessionEventPublisher` bean to notice ended sessions (per docs).

### `SPRING-SESS-002` Remember-me

Severity medium.

- `rememberMe()` with the hash-based service signs a cookie with a key. Set the key from a secret, not a literal in code. Spring Security 6 uses SHA-256 for that signature by default (per docs).
- The hash-based signature covers the username, the expiry, the stored password and the key, so a password change ends every remember-me cookie for that user. Short of that, a stolen cookie works until it expires and one device cannot be logged out alone. Prefer `PersistentTokenBasedRememberMeServices` with a token table when the product needs remember-me on sensitive accounts, since it can revoke tokens one by one and notices a reused token.
- Require a fresh login for sensitive actions, with `fullyAuthenticated()` on those routes.

## JWT resource servers

### `SPRING-JWT-001` Tokens accepted with too little checking

Severity high, critical when tokens from another service or tenant get in.

```
rg -n 'oauth2ResourceServer|JwtDecoder|NimbusJwtDecoder|JwtDecoders|setJwtValidator|JwtValidators|issuer-uri|jwk-set-uri|audiences|public-key-location|withSecretKey' .
```

What a decoder checks depends on how it is built.

| Decoder | Checks (lab unless noted) |
|---|---|
| `NimbusJwtDecoder.withSecretKey(...)` or `withPublicKey(...)` or `withJwkSetUri(...)`, no validator set | signature and time only. It accepted a token with `iss=https://evil.example` and `aud=someone-else` |
| Boot with `spring.security.oauth2.resourceserver.jwt.issuer-uri` | signature, time and issuer (per Boot docs) |
| a Boot-built decoder plus `spring.security.oauth2.resourceserver.jwt.audiences` | audience too (per Boot docs, the property exists since Boot 2.7). A `JwtDecoder` bean of your own ignores the property, so add the validator yourself |
| a custom validator list as below | rejected a wrong issuer and a wrong audience with 401 |

- Audience matters whenever one issuer serves several APIs. Without it, a token minted for another service works on yours.
- The default clock skew is 60 seconds. In the lab a token that expired 30 seconds earlier still got 200, and one that expired 120 seconds earlier got 401.
- Unsigned tokens. In the lab a token with `alg: none` got 401 with "Unsupported algorithm of none".
- Shared secrets. An HMAC key for HS256 must be at least 256 bits, and the Nimbus signer refuses shorter keys. A secret in `application.yml` or in code is a finding, see [security-spring-ops.md](security-spring-ops.md). Prefer asymmetric keys from the issuer's JWK set so the API cannot mint tokens.

```java
@Bean JwtDecoder jwtDecoder(@Value("${auth.issuer}") String issuer) {
  NimbusJwtDecoder d = JwtDecoders.fromIssuerLocation(issuer);
  d.setJwtValidator(JwtValidators.createDefaultWithValidators(
      new JwtIssuerValidator(issuer),
      new JwtClaimValidator<List<String>>("aud", aud -> aud != null && aud.contains("orders-api"))));
  return d;
}
```

The validator list in this snippet ran in the lab on a secret-key decoder. `fromIssuerLocation` fetches the issuer's metadata at startup and was not run here.

- Error details. On a rejected token the lab response carried `WWW-Authenticate: Bearer error="invalid_token", error_description="...The aud claim is not valid"`. That is standard and fine. A custom entry point that returns the exception message in the body may say more than that.

### `SPRING-JWT-002` Roles that never match

Severity medium, high when the mismatch was "fixed" with `permitAll`.

The default converter turns the `scope` or `scp` claim into authorities with a `SCOPE_` prefix. In the lab a token with `scope: "read"` got 403 on a route that needed `SCOPE_admin`, and one with `scope: "read admin"` got 200. A `hasRole("ADMIN")` rule never matches a plain resource server token. Map the claim the issuer really uses.

```java
@Bean JwtAuthenticationConverter jwtAuthenticationConverter() {
  JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
  roles.setAuthoritiesClaimName("roles");
  roles.setAuthorityPrefix("ROLE_");
  JwtAuthenticationConverter c = new JwtAuthenticationConverter();
  c.setJwtGrantedAuthoritiesConverter(roles);
  return c;
}
```

Not run here. Check which claim the identity provider fills before you pick the name.

### `SPRING-JWT-003` A hand-rolled token filter

Severity high to critical.

```
rg -n 'Bearer |JWT\.decode|parseClaimsJwt|parseUnsecuredClaims|unsecured\(\)|Base64.*getDecoder\(\)\.decode|setAuthentication\(' .
```

Many projects write their own `OncePerRequestFilter` instead of using `oauth2ResourceServer`. Read it line by line.

- Does it verify the signature? With java-jwt, `JWT.decode(token)` only parses, and `JWT.require(algorithm).build().verify(token)` verifies. With jjwt, the unsigned parsing methods accept tokens with no signature. Decoding the payload with `Base64` and trusting it is a critical finding.
- Does it check expiry, issuer and audience, and pin the algorithm instead of reading it from the token header?
- On failure, does it leave the context empty and let the chain reject the request, or does it set something anyway?
- Does it run once, inside the chain, before authorization? See `SPRING-FILTER-001` in [security-spring-boot.md](security-spring-boot.md).
- Can tokens be revoked? Long-lived access tokens with no revocation, or refresh tokens that are not rotated, are a design finding.

```java
// Vulnerable. Trusts whatever the token claims.
DecodedJWT jwt = JWT.decode(token);
var auth = new UsernamePasswordAuthenticationToken(jwt.getSubject(), null, authoritiesFrom(jwt));
SecurityContextHolder.getContext().setAuthentication(auth);
```

The fix is usually to delete the filter and configure `oauth2ResourceServer(o -> o.jwt(...))` with the validators above. That snippet was not run here.

## OAuth2 and social login

### `SPRING-OAUTH-001` Linking accounts on unverified data

Severity high.

- `oauth2Login()` handles `state`, and PKCE for public clients (per docs). The usual hole is in your own user mapping. Linking a social login to an existing account by email, when the provider does not say the email is verified, lets anyone who registers that email elsewhere take over the account.
- Allow only the redirect URIs you registered. A `redirect_uri` built from request input is an open redirect into the token flow.
- Keep client secrets in the environment or a secret store, as in [security-spring-ops.md](security-spring-ops.md).

## Related

- [security-spring-boot.md](security-spring-boot.md) shares "spring security". The chain, method security and CSRF this file plugs into.
- [security-spring-ops.md](security-spring-ops.md) shares "secrets". Where keys and client secrets must live.
- [security-spring-checklist.md](security-spring-checklist.md) shares "jwt". Tests that prove the decoder rejects bad tokens.
- [security-checklist.md](security-checklist.md) shares "authentication". The stack-neutral rules for passwords, sessions and tokens.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "password hashing". Generic hashing and cookie patterns.
- [security-django.md](security-django.md) shares "session fixation". How another framework rotates sessions on login.
- [security-fastapi.md](security-fastapi.md) shares "jwt". The same JWT checks in a Python service.
