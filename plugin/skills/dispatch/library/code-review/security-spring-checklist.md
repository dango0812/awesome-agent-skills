# Spring security review checklist

The full list to walk when you review or ship a Spring Boot 3 service, with the rule ids from the Spring security files and the MockMvc tests that prove each control holds.

Keywords: spring security checklist, spring boot review checklist, security test, mockmvc, spring-security-test, withmockuser, csrf test, jwt test, route sweep, authorization test, actuator test, idor test, regression test, 스프링 보안 체크리스트, 보안 리뷰 체크리스트, 보안 테스트, 권한 테스트, 스프링 테스트

Use it after you have read the relevant rule files. Each line names the rule id so you can open the detail. Mark every item as passed, failed with a finding, or not applicable with the reason. In a headless run, put that table in the report.

## Checklist

### Versions and build

- [ ] Spring Boot, Spring Security and Spring Framework versions recorded from the resolved graph, not the build file alone. `SPRING-DEP-001`
- [ ] The Boot line is inside open source support, or the owner has commercial support, or the gap is reported. `SPRING-DEP-001`
- [ ] No property override pins a library below a security fix (`snakeyaml.version`, `tomcat.version`, `jackson-bom.version`). `SPRING-DEP-001`
- [ ] No affected version of Spring4Shell, Spring Cloud Function, Spring Cloud Gateway, SnakeYAML 1.x, H2 console or Log4j 2. `SPRING-DEP-001`
- [ ] A dependency scanner ran on the resolved graph, or the report says it did not. `SPRING-DEP-001`

### Filter chain

- [ ] Every `SecurityFilterChain`, its `securityMatcher` and `@Order` listed. `SPRING-CHAIN-003`
- [ ] Narrow rules come before broad ones in each chain. `SPRING-CHAIN-001`
- [ ] The last rule is `anyRequest().authenticated()` or `denyAll()`. `SPRING-CHAIN-002`
- [ ] Every controller route, every Spring Data REST resource and every actuator endpoint is matched by the rule you expect. `SPRING-CHAIN-003`
- [ ] No `web.ignoring()` beyond static files. `SPRING-CHAIN-003`
- [ ] The request firewall is not relaxed without a stated reason. `SPRING-CHAIN-004`
- [ ] Error dispatches handled narrowly, not with a broad `permitAll`. `SPRING-CHAIN-005`
- [ ] Custom filters sit before authorization, run once, and set no authentication on failure. `SPRING-FILTER-001`

### Method security and ownership

- [ ] `@EnableMethodSecurity` is present wherever method annotations are relied on, with `securedEnabled` or `jsr250Enabled` when those annotations are used. `SPRING-METHOD-001`
- [ ] No guarded method is reached only through a call from its own class, and none is private. `SPRING-METHOD-002`
- [ ] Object access is checked against the owner or tenant, not only a role. `SPRING-METHOD-003`, `SPRING-IDOR-001`
- [ ] `findById` and similar calls in user-facing paths are scoped to the caller. `SPRING-IDOR-001`

### CSRF, CORS and headers

- [ ] CSRF is on for every chain where the browser sends a cookie by itself. `SPRING-CSRF-001`
- [ ] No state change on `GET`, and logout is `POST`. `SPRING-CSRF-001`
- [ ] A single-page client sends the token in a header, and the setup matches the Security version. `SPRING-CSRF-002`
- [ ] CORS lists exact origins, no `allowedOriginPatterns("*")` with credentials, and is wired into the chain. `SPRING-CORS-001`
- [ ] Default headers are kept, a CSP is set for HTML apps, and forwarded headers are trusted only from the real proxy. `SPRING-HEADERS-001`

### Authentication

- [ ] One `PasswordEncoder`, delegating, with no plaintext or fast hashes left in storage. `SPRING-PASS-001`
- [ ] Password length capped by bytes for bcrypt. `SPRING-PASS-002`
- [ ] Login errors do not reveal whether the user exists, and there is a rate limit or lockout somewhere. `SPRING-LOGIN-001`
- [ ] A custom login endpoint rotates the session and saves the context. `SPRING-LOGIN-002`
- [ ] Session fixation protection on, cookie flags set, logout clears the session. `SPRING-SESS-001`
- [ ] Remember-me key from a secret, sensitive actions need a fresh login. `SPRING-SESS-002`
- [ ] JWT decoders check signature, time, issuer and audience. `SPRING-JWT-001`
- [ ] Authorities map from the claim the issuer really fills. `SPRING-JWT-002`
- [ ] No hand-rolled token filter that skips verification. `SPRING-JWT-003`
- [ ] Social login links accounts only on verified data. `SPRING-OAUTH-001`

### Data

- [ ] No string-built SQL, JPQL or native queries. `SPRING-SQL-001`, `SPRING-SQL-002`
- [ ] Sort fields allowlisted, page size capped, no `JpaSort.unsafe` with input. `SPRING-SQL-003`
- [ ] No entity bound from `@ModelAttribute` or `@RequestBody`, and no `save` of a request object. `SPRING-BIND-001`, `SPRING-BIND-002`
- [ ] Responses are DTOs without secret fields. `SPRING-RESP-001`
- [ ] Spring Data REST off, or limited to chosen repositories and verbs with method security. `SPRING-REST-001`

### Input handling

- [ ] No Java native deserialization of untrusted bytes, or a class filter on it. `SPRING-DESER-001`
- [ ] No Jackson default typing with a loose validator, no `Id.CLASS` on broad types. `SPRING-DESER-002`
- [ ] SnakeYAML 2 or later, XML parsers with doctypes off. `SPRING-DESER-003`
- [ ] No SpEL evaluated from user text, or only with `SimpleEvaluationContext`. `SPRING-SPEL-001`
- [ ] No view names, `forward:` or `redirect:` built from input, no unescaped user output. `SPRING-SSTI-001`, `SPRING-REDIRECT-001`
- [ ] Uploads size-capped, stored under server names outside static folders, checked by content, served as attachments. `SPRING-UPLOAD-001`
- [ ] Every file path from input resolved and checked with `Path.startsWith`. `SPRING-PATH-001`
- [ ] Outbound fetches of user URLs check scheme, host and every resolved address. `SPRING-SSRF-001`
- [ ] No shell commands built from input. `SPRING-CMD-001`

### Operations

- [ ] Actuator exposes only what monitoring needs, and a chain limits who can call it. `SPRING-ACT-001`
- [ ] No secrets in config files, code or placeholder defaults. `SPRING-CONFIG-001`
- [ ] H2 console, API docs UI, devtools, `ddl-auto` and bind logging set for production. `SPRING-CONFIG-002`
- [ ] Error bodies carry no messages, traces or SQL, including from custom handlers. `SPRING-ERROR-001`
- [ ] Logs carry no credentials, tokens or whole requests. `SPRING-LOG-001`

## Tests that prove the controls

Review findings are stronger with a failing test, and fixes stay fixed with a passing regression test. These ran in the lab with `spring-boot-starter-test` and `spring-security-test` on Boot 3.5.16. Static imports come from `SecurityMockMvcRequestPostProcessors`, `MockMvcRequestBuilders` and `MockMvcResultMatchers`.

### Every route needs login unless listed

This walks every `@RequestMapping` method and calls each `GET` route without credentials.

```java
@SpringBootTest @AutoConfigureMockMvc
class RouteSweepTest {
  @Autowired MockMvc mvc;
  @Autowired @Qualifier("requestMappingHandlerMapping") RequestMappingHandlerMapping mapping;
  static final Set<String> PUBLIC = Set.of("/api/public", "/error");

  @Test void everyGetRouteNeedsLogin() throws Exception {
    List<String> open = new ArrayList<>();
    mapping.getHandlerMethods().forEach((info, method) -> {
      Set<RequestMethod> verbs = info.getMethodsCondition().getMethods();
      if (!verbs.isEmpty() && !verbs.contains(RequestMethod.GET)) return;
      for (String p : info.getPathPatternsCondition().getPatternValues()) {
        if (p.contains("{") || PUBLIC.contains(p)) continue;
        try {
          int s = mvc.perform(get(p)).andReturn().getResponse().getStatus();
          if (s != 401 && s != 403) open.add(p + " " + s);
        } catch (Exception e) { open.add(p + " threw " + e.getClass().getSimpleName()); }
      }
    });
    assertThat(open).isEmpty();
  }
}
```

- It covers controller routes only. Spring Data REST and actuator routes live in other handler mappings, so add explicit calls for them.
- Routes with path variables are skipped. Add one call per such route with a sample id.

### CSRF stays on for session routes

```java
@Test void postNeedsCsrf() throws Exception {
  mvc.perform(post("/api/items").with(user("alice"))).andExpect(status().isForbidden());
  mvc.perform(post("/api/items").with(user("alice")).with(csrf())).andExpect(status().isOk());
}
```

### Role and ownership rules

```java
@Test void adminRouteByRole() throws Exception {
  mvc.perform(get("/api/admin/stats")).andExpect(status().isUnauthorized());
  mvc.perform(get("/api/admin/stats").with(user("alice").roles("USER"))).andExpect(status().isForbidden());
  mvc.perform(get("/api/admin/stats").with(user("bob").roles("ADMIN"))).andExpect(status().isOk());
}

@Test @WithMockUser(roles = "USER")
void serviceMethodIsGuarded() {
  assertThatThrownBy(() -> adminService.adminOnly()).isInstanceOf(AccessDeniedException.class);
}
```

For ownership, create two users' rows, call the read, update and delete routes as the second user with the first user's id, and expect 404 on each.

### JWT validation, with real tokens

`with(jwt())` from `spring-security-test` skips the decoder, so it proves authorization rules but never token validation. Sign real tokens for the decoder tests.

```java
@Test void scopeRules() throws Exception {
  mvc.perform(get("/api/admin/stats").with(jwt().authorities(new SimpleGrantedAuthority("SCOPE_read"))))
     .andExpect(status().isForbidden());
  mvc.perform(get("/api/admin/stats").with(jwt().authorities(new SimpleGrantedAuthority("SCOPE_admin"))))
     .andExpect(status().isOk());
}

static String token(String iss, String aud, Instant exp, byte[] key) throws Exception {
  JWTClaimsSet c = new JWTClaimsSet.Builder().subject("alice").issuer(iss).audience(aud)
      .issueTime(Date.from(exp.minusSeconds(600))).expirationTime(Date.from(exp)).build();
  SignedJWT j = new SignedJWT(new JWSHeader(JWSAlgorithm.HS256), c);
  j.sign(new MACSigner(key));
  return j.serialize();
}

@Test void decoderRejectsWrongAudience() throws Exception {
  String t = token("https://issuer.example", "other-api", Instant.now().plusSeconds(300), KEY);
  mvc.perform(get("/api/public").header("Authorization", "Bearer " + t))
     .andExpect(status().isUnauthorized());
}
```

`KEY` is the test signing key the test decoder trusts. Add the same test for a wrong issuer, a token expired more than the clock skew ago, and an unsigned token. For an issuer with asymmetric keys, sign with a test key pair and point the test decoder at its public key.

### Actuator and error bodies

```java
@Test void actuatorIsClosed() throws Exception {
  mvc.perform(get("/actuator/health")).andExpect(status().isOk());
  mvc.perform(get("/actuator/env").with(user("alice").roles("USER"))).andExpect(status().isForbidden());
  mvc.perform(get("/actuator/heapdump").with(user("alice").roles("USER"))).andExpect(status().is4xxClientError());
}
```

In the lab the `heapdump` line got 500 at first, because a catch-all exception handler turned the not-found into a server error. That is `SPRING-ERROR-001` in [security-spring-ops.md](security-spring-ops.md), and the test found it.

For error bodies, start the app on a random port, call a route that throws an exception whose message holds a marker string, and assert the body does not contain the marker or `"trace"`. MockMvc does not run the servlet error dispatch, so this one needs a real server.

### Binding

```java
@Test void roleCannotBeBound() throws Exception {
  mvc.perform(post("/profile").with(user("alice")).with(csrf())
          .param("username", "alice").param("role", "ADMIN"))
     .andExpect(jsonPath("$.role").value("USER"));   // the default, not what the client sent
}
```

In the lab this passed on the route with a binder allowlist and failed on the route that bound the entity. Adjust the path and the expected default to the response shape. The point is that a `role` sent by the client never comes back as set.

## Related

- [security-spring-boot.md](security-spring-boot.md) shares "spring security". The chain, method security, CSRF, CORS and header rules.
- [security-spring-auth.md](security-spring-auth.md) shares "jwt". Password, session and token rules.
- [security-spring-data.md](security-spring-data.md) shares "idor". Injection, binding and Spring Data REST rules.
- [security-spring-input.md](security-spring-input.md) shares "file upload". Parser, SpEL, file and outbound rules.
- [security-spring-ops.md](security-spring-ops.md) shares "actuator". Actuator, config, error, logging and dependency rules.
- [severity-and-reporting.md](severity-and-reporting.md) shares "security review". How to rate and write up what the checklist finds.
- [test-review.md](test-review.md) shares "regression test". Judging whether the tests in a diff can fail.
- [api-cli-and-job-checks.md](../verify-work/api-cli-and-job-checks.md) shares "api test". Proving an API works by calling it.
