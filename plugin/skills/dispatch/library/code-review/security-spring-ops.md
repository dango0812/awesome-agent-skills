# Spring operations security review

How to review what a Spring Boot 3 app exposes about itself, meaning actuator endpoints, configuration and secrets, error responses and logs, and how to check its dependencies and support status.

Keywords: spring boot actuator, actuator exposure, heapdump, actuator env, show-values, management endpoints, application.yml secrets, application.properties, spring profiles, h2 console, springdoc, swagger ui, server.error, include-stacktrace, whitelabel, logging secrets, dependency check, spring boot support, cve, sbom, 액추에이터 노출, 설정 파일 비밀, 에러 메시지 노출, 스택 트레이스, 의존성 점검, 지원 종료

Start with [security-spring-boot.md](security-spring-boot.md) for the versions checked and the audit order. Behaviors marked "lab" ran on Spring Boot 3.5.16.

## Actuator

### `SPRING-ACT-001` Endpoints exposed or reachable by the wrong people

Severity high, critical for `heapdump`, `env` with values, or any write endpoint open to the internet.

```
rg -n 'management\.|EndpointRequest|actuator' --glob '*.properties' --glob '*.yml' --glob '*.yaml' --glob '*.java' --glob '*.kt'
```

What the lab showed.

| Setting | Result |
|---|---|
| nothing set | the index listed only `health`. `/actuator/env` was 404 even for an admin |
| `management.endpoints.web.exposure.include=*` | beans, caches, conditions, configprops, env, health, info, loggers, mappings, metrics, sbom, scheduledtasks and threaddump all appeared |
| the same, `heapdump` | absent until `management.endpoint.heapdump.access=unrestricted` was also set |
| the same, `shutdown` | absent |
| `env` values by default | masked as `******` |
| `management.endpoint.env.show-values=always` | real values returned |

- Exposure and access are two different things. In the lab, with a chain that only required login, a plain USER could read the actuator index. Exposing an endpoint puts it on the web. Only the chain decides who may call it.
- `heapdump` holds every secret in memory, including keys, tokens and session data. `env` and `configprops` with values shown hold the same. `loggers` accepts a `POST` that changes log levels. `mappings` and `sbom` give an attacker a route list and exact library versions.
- Boot 3.5 stopped giving `heapdump` access by default (lab). Earlier 3.x releases exposed it whenever it was included (per release notes, not run). On an older app, `include=*` means a heap dump is a download away.
- `management.server.port` on a separate port helps only if the network keeps that port private. It is not access control.
- Spring Cloud adds more endpoints, such as `gateway` and environment refresh, with their own advisories (see the table below).

```properties
# Expose only what monitoring needs.
management.endpoints.web.exposure.include=health,info,prometheus
management.endpoint.health.show-details=when-authorized
management.endpoint.env.show-values=never
```

```java
@Bean @Order(1)
SecurityFilterChain actuatorChain(HttpSecurity http) throws Exception {
  http.securityMatcher(EndpointRequest.toAnyEndpoint())
      .authorizeHttpRequests(a -> a
          .requestMatchers(EndpointRequest.to(HealthEndpoint.class)).permitAll()
          .anyRequest().hasRole("OPS"))
      .httpBasic(Customizer.withDefaults());
  return http.build();
}
```

In the lab this chain, placed before the app chain, gave anonymous `health` 200, anonymous `env` 401, a USER 403 and an OPS user 200.

## Configuration and secrets

### `SPRING-CONFIG-001` Secrets in config files and code

Severity high, critical when the repo or image is public.

```
rg -n -i '(password|secret|token|api[-_.]?key|private[-_.]?key|client-secret|jwt\.secret)\s*[:=]\s*[^$\s{]' --glob '*.properties' --glob '*.yml' --glob '*.yaml'
rg -n '@Value\("\$\{[^}]*:[^}]+\}"\)' --glob '*.java'
```

- `spring.datasource.password=...`, a JWT signing secret or an OAuth2 client secret written in `application.yml` or `application-prod.yml` is a finding. Use `${DB_PASSWORD}` placeholders filled from the environment or a secret store, and different values per environment.
- A default inside a placeholder, such as `@Value("${jwt.secret:changeme}")`, puts a working secret in code that production silently uses when the variable is missing. Fail at startup instead by leaving the default out.
- A secret that reached a remote must be rotated, not only deleted. The history still has it.
- `spring.config.import` from a file or a config server is fine. Check that the server needs authentication and the file is not in the image.

### `SPRING-CONFIG-002` Development tools reachable in production

Severity high to critical.

```
rg -n 'h2\.console|web-allow-others|springdoc|swagger-ui|devtools|ddl-auto|show-sql|spring\.jpa\.properties\.hibernate\.format_sql|logging\.level\.org\.hibernate' .
```

| Setting | Risk | Production value |
|---|---|---|
| `spring.h2.console.enabled=true` | a database console in the browser. H2 had console code execution bugs (CVE-2021-42392, fixed in 2.0.206, per the advisory) | off, and no H2 in production |
| `spring.h2.console.settings.web-allow-others=true` | the console answers remote hosts | off |
| springdoc or Swagger UI on public routes | a full map of the API, sometimes a way to call it | `springdoc.api-docs.enabled=false` and `springdoc.swagger-ui.enabled=false`, or behind login |
| `spring-boot-devtools` in the runtime classpath | restart and remote features. Boot turns devtools off for a fully packaged jar (per Boot docs), and remote support needs `spring.devtools.remote.secret` | dependency marked `developmentOnly` or `optional` |
| `spring.jpa.hibernate.ddl-auto=update` or `create-drop` | schema changed or dropped at startup | `validate` or `none`, with migrations |
| `logging.level.org.hibernate.orm.jdbc.bind=TRACE` | bound values, including passwords, in the log | unset |

## Error responses

### `SPRING-ERROR-001` Errors that say too much

Severity medium, high when the message holds SQL, paths or secrets.

```
rg -n 'server\.error\.|include-(message|stacktrace|exception|binding-errors)|@ExceptionHandler|@ControllerAdvice|@RestControllerAdvice|getMessage\(\)|printStackTrace' .
```

Boot 3's error defaults, read in the lab from `ErrorProperties`, are `include-stacktrace=never`, `include-message=never`, `include-binding-errors=never` and `include-exception=false`. In the lab an exception whose message held a password came back as `{"timestamp":...,"status":500,"error":"Internal Server Error","path":"/boom"}`. With `include-message=always` and `include-stacktrace=always` the same request returned the password and the full trace.

- `include-stacktrace=on-param` returns the trace whenever the client adds a `trace` parameter (per Boot docs). It is the same as always.
- Custom handlers are where most leaks live. `return ResponseEntity.status(500).body(ex.getMessage())` or `ex.toString()` sends SQL errors, constraint names, file paths and class names.

```java
// Vulnerable
@ExceptionHandler(Exception.class)
ResponseEntity<String> any(Exception ex) {
  return ResponseEntity.internalServerError().body(ex.getMessage());
}
```

```java
// Fixed. Log the detail with an id, send only the id, and leave Spring's own errors alone.
@RestControllerAdvice
class ApiErrors extends ResponseEntityExceptionHandler {   // keeps 404, 405, 400 and friends
  private static final Logger log = LoggerFactory.getLogger(ApiErrors.class);

  @ExceptionHandler(AccessDeniedException.class)
  void denied(AccessDeniedException ex) {
    throw ex;   // let Spring Security answer 401 or 403
  }

  @ExceptionHandler(Exception.class)
  ProblemDetail any(Exception ex) {
    String id = UUID.randomUUID().toString();
    log.error("Unhandled error {}", id, ex);
    ProblemDetail p = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
    p.setTitle("Internal error");
    p.setProperty("errorId", id);
    return p;
  }
}
```

In the lab this answered the throwing route with `application/problem+json` holding only the title, status, path and `errorId`. `ProblemDetail` is Spring Framework 6's RFC 9457 body type.

- A bare catch-all is a trap of its own. In the lab a plain `@ExceptionHandler(Exception.class)` advice, without the base class and the rethrow, turned an unknown route from 404 into 500 and a `@PreAuthorize` denial for a logged-in user from 403 into 500. The class above gave 404, 403, 401 for an anonymous caller, and 500 only for the real failure. Wrong status codes hide attacks in monitoring and break clients that retry on 5xx.
- The reason passed to `ResponseStatusException` is meant for clients. Keep internals out of it.
- Validation errors are fine to return field by field. Echoing the rejected value back can reflect secrets or script into logs and pages.
- With Spring Security 6 the error dispatch is also authorized. See `SPRING-CHAIN-005` in [security-spring-boot.md](security-spring-boot.md).

## Logging

### `SPRING-LOG-001` Secrets and injection in logs

Severity medium.

```
rg -n 'CommonsRequestLoggingFilter|setIncludeHeaders|setIncludePayload|log\.(info|debug|warn|error)\(.*(password|token|secret|authorization|cookie)' -i .
```

- `CommonsRequestLoggingFilter` with headers or payload on logs `Authorization` headers, cookies and login bodies. So does an interceptor that logs whole requests.
- Logging an `Authentication`, a `Jwt` or a user entity can print credentials or hashes. Log the user id.
- Log injection. A user value with a newline can forge log lines in plain text logs. Structured JSON logging (built into Boot 3.4 and later through `logging.structured.format.console`, per Boot docs) escapes it.
- Boot uses Logback by default. A project that switched to Log4j 2 must be on 2.17.1 or later, which closes Log4Shell (CVE-2021-44228) and its follow-ups (per the Apache advisories).
- Where logs go and how to search them is in [logging-and-probes.md](../root-cause/logging-and-probes.md).

## Dependencies and support

### `SPRING-DEP-001` Unsupported or vulnerable versions

Severity medium, high on a version with a known exploited advisory.

Support status, read from the spring.io projects API in December 2026.

| Line | Open source support ended or ends | Commercial support until |
|---|---|---|
| Boot 3.3, Security 6.3 | 2025-06-30 | 2026-06-30 |
| Boot 3.4, Security 6.4 | 2025-12-31 | 2026-12-31 |
| Boot 3.5, Security 6.5 | 2026-06-30 | 2032-06-30 |
| Boot 4.0, Security 7.0 | 2026-12-31 | 2027-12-31 |
| Boot 4.1, Security 7.1 | 2027-07-31 | 2028-07-31 |
| Boot 4.2, Security 7.2 | 2027-12-31 | 2028-12-31 |

So a Boot 3 app gets open source security fixes no longer. Report that as a finding with the upgrade path (Boot 3.5 to 4.x) or a note that the owner has commercial support. Re-read the dates from `https://spring.io/projects/spring-boot#support` when you review, since they move.

How to read the real versions.

```
mvn dependency:tree -Dincludes=org.yaml:snakeyaml          # lab: showed snakeyaml 2.4 under spring-boot-starter
mvn dependency:tree > deps.txt
./gradlew dependencies --configuration runtimeClasspath
./gradlew dependencyInsight --dependency snakeyaml --configuration runtimeClasspath
```

- The Boot parent or BOM picks most versions. A property override such as `<snakeyaml.version>1.33</snakeyaml.version>` or `<tomcat.version>` in the `pom.xml` can pin a library below its fix. Look for those overrides first.
- Scan with a tool that reads the resolved graph, such as `OWASP` Dependency-Check (`org.owasp:dependency-check-maven`, goal `check`), OSV-Scanner, or the GitHub dependency graph. Dependency-Check downloads the NVD data on first run and works better with an NVD API key. None of the scanners were run here. The triage method is in [security-supply-chain.md](security-supply-chain.md).
- The `sbom` actuator endpoint (Boot 3.3 and later) is a good input for the scan, and a bad thing to expose publicly.

Advisories worth recognizing on sight. All per the published advisories, not run. The two 2025 rows were re-read from spring.io in December 2026.

| Advisory | Affected | Fixed in |
|---|---|---|
| CVE-2022-22965, Spring4Shell, data binding to the class loader | Spring Framework 5.3.0 to 5.3.17, 5.2.0 to 5.2.19, on JDK 9 or later | 5.3.18, 5.2.20 |
| CVE-2022-22963, SpEL in a routing header | Spring Cloud Function before 3.1.7 and 3.2.3 | 3.1.7, 3.2.3 |
| CVE-2022-22947, SpEL through the gateway actuator | Spring Cloud Gateway before 3.1.1 and 3.0.7 | 3.1.1, 3.0.7 |
| CVE-2022-1471, constructor tags in YAML | SnakeYAML before 2.0 | 2.0 |
| CVE-2021-42392, H2 console code execution | H2 1.1.100 to 2.0.204 | 2.0.206 |
| CVE-2021-44228, Log4Shell | Log4j 2.0-beta9 to 2.14.1 | 2.15.0, with 2.17.1 closing the follow-ups |
| CVE-2025-41248, method security annotations on generic types not found | Spring Security 6.4.0 to 6.4.10, 6.5.0 to 6.5.4 | 6.4.11, 6.5.5 |
| CVE-2025-41249, the Spring Framework side of the same bug | Spring Framework 5.1.0 to 5.2.25, 5.3.0 to 5.3.44, 6.0.0 to 6.0.29, 6.1.0 to 6.1.22, 6.2.0 to 6.2.10 | 6.2.11 open source. The fixes for 5.2, 5.3, 6.0 and 6.1 are commercial only |

For any other library, search the Spring security advisories page and the GitHub advisory database with the exact version.

## Related

- [security-spring-boot.md](security-spring-boot.md) shares "spring boot". The chain that must guard actuator, and the error dispatch rule.
- [security-spring-auth.md](security-spring-auth.md) shares "secrets". Keys and client secrets used by authentication.
- [security-spring-input.md](security-spring-input.md) shares "cve". The parser and SpEL bugs behind several advisories here.
- [security-spring-checklist.md](security-spring-checklist.md) shares "actuator". Tests that pin exposure and error bodies.
- [security-supply-chain.md](security-supply-chain.md) shares "dependency check". Advisory triage and lockfile review.
- [error-handling-review.md](error-handling-review.md) shares "error handling". The failure side of a diff beyond what clients see.
- [logging-and-probes.md](../root-cause/logging-and-probes.md) shares "logging". Reading and adding logs while you debug.
