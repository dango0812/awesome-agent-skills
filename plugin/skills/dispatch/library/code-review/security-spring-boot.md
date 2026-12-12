# Spring Boot security review

What to look for when you review or write a Spring Boot 3 service with Spring Security 6, starting with the filter chain, method security, CSRF, CORS and headers, with grep patterns, vulnerable code and the fix.

Keywords: spring boot, spring security, spring boot security, securityfilterchain, authorizehttprequests, requestmatchers, permitall, anyrequest, preauthorize, enablemethodsecurity, csrf, cors, security headers, httpfirewall, dispatchertype, java backend security, 스프링 보안, 스프링 부트 보안, 스프링 시큐리티, 필터 체인, 권한 설정, 자바 백엔드 보안

The general method, severity scale and report format live in [security-review.md](security-review.md). The stack-neutral class list lives in [security-checklist.md](security-checklist.md). This file holds what is specific to Spring, and it is the first of six.

| File | Covers |
|---|---|
| this file | versions, audit order, the filter chain, method security, CSRF, CORS, headers |
| [security-spring-auth.md](security-spring-auth.md) | password encoders, login, sessions, remember-me, JWT resource servers, hand-rolled token filters |
| [security-spring-data.md](security-spring-data.md) | JPA and JdbcTemplate injection, sorting, mass assignment, object ownership, Spring Data REST |
| [security-spring-input.md](security-spring-input.md) | deserialization, SpEL and template injection, uploads, path traversal, redirects, outbound calls |
| [security-spring-ops.md](security-spring-ops.md) | actuator, configuration and secrets, error responses, logging, the dependency check |
| [security-spring-checklist.md](security-spring-checklist.md) | the full review checklist and the tests that prove each control |

Prefer the framework's own controls (the filter chain, method security, Bean Validation, Spring Data parameters) over custom security code, because the rest of the framework assumes them.

## Versions this file was checked against

Every behavior marked "lab" was run in a scratch Maven project on JDK 21 with Spring Boot 3.5.16, which brought Spring Security 6.5.11, Spring Framework 6.2.19, Spring Data JPA 3.5.13, Spring Data REST 4.5.13, Hibernate 6.6.53, Jackson 2.21.4, SnakeYAML 2.4, Tomcat 10.1.55 and Nimbus JOSE JWT 9.37.4, using MockMvc and a server on a random port. Anything marked "per docs" or "not run" comes from the official documentation or advisories and was not executed.

Spring Boot 4 with Spring Security 7 changed some of the API. Where that matters this file says so. When the project is on Boot 4, read the Security 7 migration notes before you apply a snippet from here. The support dates for each line are in [security-spring-ops.md](security-spring-ops.md), and as of December 2026 every Boot 3 line is past its open source support date.

## How to work through a Spring codebase

1. Build files. `pom.xml` or `build.gradle(.kts)`, the Spring Boot version, and every starter. The starters tell you which surfaces exist (web, webflux, security, oauth2-resource-server, data-rest, actuator, thymeleaf).
2. Every `application*.properties` and `application*.yml`, and how production picks a profile (`SPRING_PROFILES_ACTIVE`, environment variables, a config server).
3. Every `SecurityFilterChain` bean, its `securityMatcher`, its `@Order`, and any `WebSecurityCustomizer`.
4. Every custom `Filter` or `OncePerRequestFilter` and where it sits in the chain.
5. Method security. Is `@EnableMethodSecurity` present, and where are `@PreAuthorize`, `@PostAuthorize`, `@Secured` and `@RolesAllowed` used.
6. Authentication. `UserDetailsService`, `PasswordEncoder`, login and logout config, JWT or OAuth2 settings.
7. Every controller method, mapped against the chain's matchers. Then the routes other handler mappings add, such as Spring Data REST repositories and actuator endpoints.
8. Data access. `@Query`, `EntityManager`, `JdbcTemplate`, `Sort` and `Pageable` from requests, and entities bound straight from requests.
9. Parsers and expressions. `ObjectInputStream`, Jackson default typing, YAML, XML, `SpelExpressionParser`, view names built from input.
10. Files, redirects and outbound HTTP calls.
11. Actuator, error handling, logging and the dependency versions.

Run the app's own test suite first if it exists. A failing security test is the cheapest finding you will get.

### What counts as untrusted here

`@RequestParam`, `@PathVariable`, `@RequestHeader`, `@CookieValue`, `@RequestBody`, `@ModelAttribute` objects, `MultipartFile` and its `getOriginalFilename()`, `Pageable` and `Sort` built from the query string, `HttpServletRequest` getters (including `getHeader("X-Forwarded-For")` and `getRequestURI()`), JWT claims before validation, message queue payloads, webhook bodies, and rows or files that users wrote. Bean Validation (`@Valid` with `@NotBlank`, `@Size`, `@Pattern`) checks shape, not permission.

## The filter chain

### `SPRING-CHAIN-001` A broad rule placed before a narrow one

Severity high.

```
rg -n 'requestMatchers\(|anyRequest\(\)|permitAll\(\)|securityMatcher\(' --glob '*.java' --glob '*.kt'
```

Rules inside `authorizeHttpRequests` are tried top to bottom and the first match wins. A broad `permitAll` written first opens everything under it, and the narrow rule below never runs.

```java
// Vulnerable. "/api/**" matches "/api/admin/stats" first.
http.authorizeHttpRequests(a -> a
    .requestMatchers("/api/**").permitAll()
    .requestMatchers("/api/admin/**").hasRole("ADMIN")
    .anyRequest().authenticated());
```

In the lab an anonymous `GET /api/admin/stats` got 200 with this order. Put the narrow rules first and make public routes explicit, by method where it helps.

```java
// Fixed. In the lab anonymous got 401, a USER got 403, an ADMIN got 200.
http.authorizeHttpRequests(a -> a
    .requestMatchers("/api/admin/**").hasRole("ADMIN")
    .requestMatchers(HttpMethod.GET, "/api/public").permitAll()
    .anyRequest().authenticated());
```

Read the whole list and ask, for each protected route, which rule matches it first.

### `SPRING-CHAIN-002` No deny by default

Severity high.

- The last rule should be `anyRequest().authenticated()` or `anyRequest().denyAll()`. `anyRequest().permitAll()` means every route you forget is public.
- Writing a rule after `anyRequest()` does not compile into a silent hole. In the lab the app failed to start with `IllegalStateException: Can't configure mvcMatchers after anyRequest`. So a misplaced `anyRequest` shows up at boot, while a permissive one does not.
- With no `SecurityFilterChain` bean at all, Boot's default chain requires login for every request and turns on form login and HTTP Basic with a generated password printed in the log. A project that relies on that default in production is a finding, since the generated user is not a real account system.

### `SPRING-CHAIN-003` Matchers that do not match the real routes

Severity high.

- Compare every matcher with the controller mappings. `/admin/**` in the chain and `@RequestMapping("/api/admin")` on the controller leave the controller covered only by whatever rule matches it next.
- A method-specific matcher such as `requestMatchers(HttpMethod.GET, "/orders/**").permitAll()` leaves the other verbs to later rules. Check what `POST`, `PUT`, `PATCH` and `DELETE` fall to.
- Several chains. Each `SecurityFilterChain` with a `securityMatcher` handles only its paths, and the one with the lowest `@Order` that matches wins. A broad chain with a low order number swallows requests meant for a stricter chain.
- `WebSecurityCustomizer` with `web.ignoring()` removes paths from Spring Security entirely, so they also lose the security headers and the request firewall. Spring logs a warning that recommends `permitAll` instead. Use `ignoring()` only for static files, if at all.
- Routes added by other handler mappings, such as Spring Data REST repositories and actuator endpoints, have no controller to find. List them from the running app (`/actuator/mappings` in a test profile, or the startup log) and check each against the chain.

### `SPRING-CHAIN-004` A relaxed request firewall

Severity medium.

```
rg -n 'StrictHttpFirewall|setAllow(Semicolon|UrlEncodedSlash|UrlEncodedPeriod|BackSlash|UrlEncodedPercent)|DefaultHttpFirewall' .
```

The default `StrictHttpFirewall` rejects paths that could be read differently by the matcher and by the servlet container. In the lab `/api/admin;x/stats`, `/api/public/..;/admin/stats` and `/api/%2e%2e/admin/stats` all got 400 before any rule ran. Each `setAllow...(true)` call or a switch to `DefaultHttpFirewall` reopens a known bypass class. Ask for the reason, and keep the relaxation as narrow as the reason.

### `SPRING-CHAIN-005` Error pages and other dispatches

Severity low as a hole, medium as a reason people widen rules.

Spring Security 6 authorizes every dispatch, including the error dispatch to `/error`. In the lab, with form login and no rule for errors, an anonymous request to a `permitAll` route that threw an exception got a 302 to `/login` instead of a 500. Teams then "fix" it with a broad `permitAll`. The narrow fix is one of these.

```java
.dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()   // lab: the 500 came back as JSON
// or
.requestMatchers("/error").permitAll()
```

What the error body may contain is covered in [security-spring-ops.md](security-spring-ops.md).

### `SPRING-FILTER-001` Custom filters in the wrong place or registered twice

Severity medium to high.

```
rg -n 'extends OncePerRequestFilter|implements Filter|addFilter(Before|After|At)?\(|FilterRegistrationBean' .
```

- A filter that authenticates must run before the authorization filter. Check the `addFilterBefore` anchor, usually `UsernamePasswordAuthenticationFilter` or `BearerTokenAuthenticationFilter`.
- Spring Boot registers every `Filter` bean with the servlet container as well (per Boot docs). A security filter annotated `@Component` and also added to the chain runs twice, once outside Spring Security. Either drop `@Component` or add a `FilterRegistrationBean` for it with `setEnabled(false)`.
- A filter that catches an exception and calls `chain.doFilter` anyway is fine only when it did not set an `Authentication`. One that sets a half-built authentication on failure is a finding.
- `shouldNotFilter` overrides that skip paths by string prefix can be bypassed by the same tricks the firewall blocks. Keep them strict.

## Method security

### `SPRING-METHOD-001` Annotations that do nothing

Severity high.

```
rg -n 'EnableMethodSecurity|EnableGlobalMethodSecurity|@PreAuthorize|@PostAuthorize|@Secured|@RolesAllowed' .
```

- `@PreAuthorize` and `@PostAuthorize` work only when `@EnableMethodSecurity` is on a configuration class. In the lab, without it, a USER called a method marked `@PreAuthorize("hasRole('ADMIN')")` and got its result. With it, the same call got 403.
- `@Secured` needs `@EnableMethodSecurity(securedEnabled = true)`, and `@RolesAllowed` needs `jsr250Enabled = true`. Without the flag they are ignored.
- `@EnableGlobalMethodSecurity` is the deprecated Spring Security 5 form. It still works in 6 but uses the older machinery. Move to `@EnableMethodSecurity`.

### `SPRING-METHOD-002` Calls that skip the proxy

Severity high.

Method security works through a proxy around the bean. A call from inside the same class does not pass through it.

```java
@Service
public class AdminService {
  @PreAuthorize("hasRole('ADMIN')")
  public String adminOnly() { return "secret"; }

  public String outer() { return adminOnly(); }   // no check here
}
```

In the lab, with method security on, a USER calling `adminOnly()` directly got 403, and the same USER calling `outer()` got "secret". Private methods are never intercepted either. Put the annotation on the public entry point that callers use, or move the guarded method to another bean.

### `SPRING-METHOD-003` A role check where ownership is needed

Severity high.

`@PreAuthorize("hasRole('USER')")` on `getOrder(Long id)` lets every user read every order. Check ownership in the query (see [security-spring-data.md](security-spring-data.md)) or in a bean the expression calls.

```java
@PreAuthorize("@orderAccess.canRead(#id, authentication)")
public OrderDto getOrder(Long id) { ... }

@Component("orderAccess")
class OrderAccess {
  private final OrderRepository orders;
  OrderAccess(OrderRepository orders) { this.orders = orders; }
  boolean canRead(Long id, Authentication auth) {
    return orders.existsByIdAndOwnerUsername(id, auth.getName());
  }
}
```

- `#id` needs parameter names at runtime. The Boot Maven parent and the Boot Gradle plugin compile with `-parameters`. A build that drops it makes `#id` resolve to null. Use `@P("id")` on the parameter when the build is unusual.
- `@PostAuthorize("returnObject.owner == authentication.name")` runs after the method, so the method must have no side effects.
- In September 2025 Spring published advisories where method security annotations declared on a generic superclass or interface were not found (CVE-2025-41248 for Spring Security and CVE-2025-41249 for Spring Framework, per the advisories, not run). The open source fixes are Spring Security 6.4.11 and 6.5.5 and Spring Framework 6.2.11, and the full ranges are in [security-spring-ops.md](security-spring-ops.md). If the project puts `@PreAuthorize` on generic parent types, check its versions against them.

## CSRF

### `SPRING-CSRF-001` CSRF turned off for a browser session

Severity high.

```
rg -n 'csrf\(.*disable|csrf\(AbstractHttpConfigurer::disable|ignoringRequestMatchers|CookieCsrfTokenRepository|sessionCreationPolicy' .
```

CSRF protection is on by default. In the lab a logged-in POST without a token got 403 and the same POST with a token got 200. Decide by how the browser proves who it is.

| How the client authenticates | CSRF |
|---|---|
| Session cookie (form login, OAuth2 login) | keep it on |
| Bearer token sent by code in the `Authorization` header, sessions `STATELESS` | may be off. In the lab a POST with a valid JWT and no CSRF token got 200 |
| A JWT or any token stored in a cookie | keep it on, since the browser sends the cookie by itself |
| Both kinds on one app | split into two chains with `securityMatcher`, CSRF on for the session one |

- `csrf(c -> c.disable())` copied from an API tutorial into an app with form login is the classic finding.
- `ignoringRequestMatchers("/api/**")` on a session app is the same hole with a narrower name. Webhooks that need an exemption must check a signature instead, as in [security-hardening-patterns.md](security-hardening-patterns.md).
- A `GET` mapping that changes state is never checked by CSRF. Move the change to `POST` or another unsafe verb.
- Logout. With CSRF on, the default logout needs a `POST`. A config that allows `GET /logout` lets any page log users out.

### `SPRING-CSRF-002` CSRF for a single-page app

Severity medium.

Spring Security 6 loads the token lazily and, by default, masks it on each request against the `BREACH` attack. A JavaScript client that reads the cookie needs the cookie repository, a plain request handler, and something that loads the token so the cookie gets written. This worked in the lab on 6.5.

```java
http.csrf(c -> c
        .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
        .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler()))
    .addFilterAfter(new LoadCsrfToken(), BasicAuthenticationFilter.class);

static final class LoadCsrfToken extends OncePerRequestFilter {
  @Override protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
      throws ServletException, IOException {
    if (req.getAttribute(CsrfToken.class.getName()) instanceof CsrfToken token) token.getToken();
    chain.doFilter(req, res);
  }
}
```

In the lab the response set an `XSRF-TOKEN` cookie without `HttpOnly`. A POST that echoed it in `X-XSRF-TOKEN` got 200, and one that sent only the cookie got 403. Spring Security 7 adds `csrf(c -> c.spa())` for this, and that call did not compile on 6.5. The plain handler gives up the `BREACH` masking, which matters only when responses are compressed and reflect attacker input next to the token. The full masked version is in the Spring Security reference.

## CORS

### `SPRING-CORS-001` Origins that trust too much

Severity high when credentials are allowed, medium otherwise.

```
rg -n '@CrossOrigin|allowedOrigins|allowedOriginPatterns|addAllowedOrigin|setAllowCredentials|allowCredentials|CorsConfigurationSource' .
```

What the lab showed for `CorsConfiguration`:

| Config | Result |
|---|---|
| origin `*` with credentials | `IllegalArgumentException` when a request is checked, so it fails loudly |
| origin pattern `*` with credentials | `https://evil.example` was echoed back as allowed. Any site can make logged-in requests and read the answers |
| pattern `https://*.example.com` | allowed `https://attacker.example.com`, refused `https://example.com.evil.net` |

- A subdomain pattern trusts every subdomain, including ones that host user content or have been taken over. List exact origins when you can.
- `@CrossOrigin` with no origins allows all origins (read in the 6.2.19 source). On a controller that reads cookies, check that credentials stay off or the origins are listed.
- Configure CORS in the chain with `http.cors(Customizer.withDefaults())` and one `CorsConfigurationSource` bean, so preflight requests are answered before authentication rejects them.
- CORS does not stop CSRF. A form post from another site needs no CORS approval.

```java
@Bean CorsConfigurationSource corsSource() {
  CorsConfiguration c = new CorsConfiguration();
  c.setAllowedOrigins(List.of("https://app.example.com"));
  c.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
  c.setAllowedHeaders(List.of("Content-Type", "X-XSRF-TOKEN"));
  c.setAllowCredentials(true);
  UrlBasedCorsConfigurationSource s = new UrlBasedCorsConfigurationSource();
  s.registerCorsConfiguration("/api/**", c);
  return s;
}
```

## Headers

### `SPRING-HEADERS-001` Default headers removed or weakened

Severity medium.

```
rg -n 'headers\(.*disable|frameOptions\(.*disable|contentSecurityPolicy|httpStrictTransportSecurity|forward-headers-strategy' .
```

With the default chain the lab responses carried `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 0` and `Cache-Control: no-cache, no-store, max-age=0, must-revalidate`. `Strict-Transport-Security: max-age=31536000 ; includeSubDomains` appeared only on a secure request.

- `headers(h -> h.disable())` removes all of them. `frameOptions(f -> f.disable())` usually comes from an H2 console tutorial. Use `sameOrigin()` for a page that must frame itself, and keep the H2 console out of production.
- `X-XSS-Protection: 0` is the right value. Do not "enable" the old browser filter.
- There is no Content Security Policy by default. Add one with `headers(h -> h.contentSecurityPolicy(c -> c.policyDirectives("default-src 'self'; script-src 'self'; frame-ancestors 'none'")))` for apps that serve HTML. Policy design is in [security-frontend-policies.md](security-frontend-policies.md).
- HSTS is sent only when the request looks secure. Behind a TLS-ending proxy, the app sees plain HTTP unless `server.forward-headers-strategy` is `native` or `framework` (per Boot docs). Turn that on only when the proxy overwrites the forwarded headers, or clients can claim HTTPS and spoof their address. HSTS itself is a decision for the owner, as set out in [security-hardening-patterns.md](security-hardening-patterns.md).

## Quick hunt list

| Look for | Why |
|---|---|
| `requestMatchers("/api/**").permitAll()` above narrower rules | first match wins |
| `anyRequest().permitAll()` | no deny by default |
| `web.ignoring()` | skips the chain, headers and firewall |
| `setAllowSemicolon(true)`, `DefaultHttpFirewall` | path confusion bypasses |
| `@Component` on a security filter | runs twice, once outside the chain |
| `@PreAuthorize` with no `@EnableMethodSecurity` | annotation ignored |
| a guarded method called from its own class | proxy skipped |
| `csrf(...disable` with `formLogin` or cookies | CSRF |
| `allowedOriginPatterns("*")` with credentials | any site reads user data |
| `headers(h -> h.disable())`, `frameOptions(...disable` | clickjacking, sniffing |
| `ddl-auto`, `show-sql`, `h2.console`, actuator `*` | see the ops file |

## Related

- [security-spring-auth.md](security-spring-auth.md) shares "spring security". Passwords, sessions and JWT validation.
- [security-spring-data.md](security-spring-data.md) shares "spring boot". Injection, mass assignment and Spring Data REST.
- [security-spring-input.md](security-spring-input.md) shares "spring boot". Deserialization, SpEL, uploads and paths.
- [security-spring-ops.md](security-spring-ops.md) shares "spring boot". Actuator, errors, logging and dependencies.
- [security-spring-checklist.md](security-spring-checklist.md) shares "spring security". The checklist and the proving tests.
- [security-review.md](security-review.md) shares "security review". The method, severity and report format.
- [security-checklist.md](security-checklist.md) shares "csrf". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "security headers". Generic headers, HSTS and webhook signatures.
- [security-frontend-policies.md](security-frontend-policies.md) shares "csp". Designing the Content Security Policy.
- [threat-modeling.md](threat-modeling.md) shares "trust boundary". Mapping what an attacker can reach.
