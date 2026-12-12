# Spring data access review

How to review the data side of a Spring Boot 3 app, meaning SQL and JPQL injection, sorting and paging from requests, mass assignment through bound objects, object ownership, and what Spring Data REST exposes on its own.

Keywords: spring data jpa, jdbctemplate, namedparameterjdbctemplate, entitymanager, jpql injection, hql injection, sql injection, native query, @query, sort injection, pageable, mass assignment, modelattribute, initbinder, dto, spring4shell, idor, spring data rest, repositoryrestresource, jsonignore, 스프링 sql 인젝션, 대량 할당, 데이터 노출, 권한 우회, 정렬 인젝션

Start with [security-spring-boot.md](security-spring-boot.md) for the versions checked and the audit order. Behaviors marked "lab" ran on Spring Boot 3.5.16 with Hibernate 6.6.53, Spring Data JPA 3.5.13, Spring Data REST 4.5.13 and an H2 database.

## Injection

### `SPRING-SQL-001` Strings built into JdbcTemplate SQL

Severity high, critical on a login or admin query.

```
rg -n '(query|queryForList|queryForObject|queryForMap|update|execute|batchUpdate)\(\s*"[^"]*"\s*\+' --glob '*.java' --glob '*.kt'
rg -n 'String\.format\(.*(select|insert|update|delete)|\.formatted\(' -i --glob '*.java'
```

```java
// Vulnerable. In the lab, name = "' OR '1'='1" returned every user.
jdbc.queryForList("select username from account where username = '" + name + "'", String.class);
```

```java
// Fixed. The same input returned nothing.
jdbc.queryForList("select username from account where username = ?", String.class, name);

// Named parameters, including a list for IN.
named.query("select * from account where role in (:roles)",
    Map.of("roles", List.of("USER", "ADMIN")), rowMapper);
```

- Identifiers such as table names, column names and sort directions cannot be bound. Map them from a fixed allowlist.
- `LIKE` with user input is bound safely, but `%` and `_` in the input still widen the match. Escape them when the search must be literal, and cap the input length.

### `SPRING-SQL-002` Concatenated JPQL, HQL and native queries

Severity high.

```
rg -n 'createQuery\(\s*"[^"]*"\s*\+|createNativeQuery\(\s*"[^"]*"\s*\+|nativeQuery\s*=\s*true' .
```

JPQL is not safe from injection just because it names entities. In the lab `em.createQuery("select a.username from Account a where a.username = '" + name + "'")` returned both users for the same payload. The bound version returned nothing.

```java
em.createQuery("select a from Account a where a.username = :n", Account.class)
  .setParameter("n", name)
  .getResultList();
```

- `@Query` strings are constants, so they are safe as long as they use `:name` or `?1` parameters. In the lab `@Query(value = "select * from account where username = :name", nativeQuery = true)` returned nothing for the payload.
- SpEL inside `@Query` is fine. Spring Data binds `:#{#user.id}` as a parameter, and fills `#{#entityName}` from the repository's own entity type, not from input. A native query assembled in a custom repository implementation with string building is not.
- Criteria API and Specifications are safe for values. Passing a field name from the request to `root.get(field)` lets the client filter on any column, including `passwordHash`. Allowlist the field names.

### `SPRING-SQL-003` Sorting and pagination from the request

Severity medium, high when the sort reaches a sensitive column or a native query.

```
rg -n 'Sort\.by\(|JpaSort\.unsafe|Pageable|PageRequest\.of|@PageableDefault|max-page-size' .
```

A controller that takes a `Pageable` or `Sort` parameter gets both straight from `?page=`, `?size=` and `?sort=`. In the lab `GET /page/raw?sort=passwordHash,desc` on a plain `findAll(pageable)` came back ordered by the hash column. What the lab showed for `Sort` itself:

| Sort | Result |
|---|---|
| `Sort.by("passwordHash")` on `findAll` | accepted. Sorting by a secret column leaks its order one comparison at a time |
| `Sort.by("(select 1)")` on `findAll` | `PropertyReferenceException` |
| `Sort.by("LENGTH(a.passwordHash)")` on an `@Query` method | `InvalidDataAccessApiUsageException`, which tells you to use `JpaSort.unsafe` |
| `JpaSort.unsafe("LENGTH(a.passwordHash)")` | accepted |

- Spring Data blocks expressions, so the real risks are sorting on fields the client should not see and `JpaSort.unsafe` with input in it. Allowlist the sort properties.
- `spring.data.web.pageable.max-page-size` defaults to 2000 (lab). Lower it, or clamp `size` yourself, so one request cannot pull a huge page.

```java
private static final Set<String> SORTABLE = Set.of("createdAt", "title", "status");

Pageable safe(Pageable p) {
  for (Sort.Order o : p.getSort()) {
    if (!SORTABLE.contains(o.getProperty())) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
  }
  return PageRequest.of(p.getPageNumber(), Math.min(p.getPageSize(), 100), p.getSort());
}
```

In the lab this helper answered 400 for `sort=passwordHash` and served `sort=username` with the size clamped.

## Binding requests to objects

### `SPRING-BIND-001` Mass assignment through `@ModelAttribute`

Severity high when a privileged field is bindable. The fix is validation at boundaries with a type made for the request.

```
rg -n '@ModelAttribute|@InitBinder|setAllowedFields|setDisallowedFields' . ; rg -n '\((@Valid\s+)?@ModelAttribute\s+\w+(Entity)?\s' .
```

Form binding fills every property that has a setter.

```java
// Vulnerable. Account is the JPA entity with a role field.
@PostMapping("/profile")
Account update(@ModelAttribute Account form) { ... }
```

In the lab, posting `username=alice&role=ADMIN` came back with `"role":"ADMIN"`. Two fixes worked in the lab.

```java
// Fixed with a DTO. role stayed "USER".
record ProfileForm(@NotBlank @Size(max = 50) String username, @Email String email) {}

@PostMapping("/profile")
Map<String, String> update(@Valid @ModelAttribute ProfileForm form) { ... }
```

```java
// Fixed with an allowlist on the binder. role stayed "USER".
@InitBinder void init(WebDataBinder b) { b.setAllowedFields("username", "email"); }
```

- Prefer a DTO per action. `setAllowedFields` is a good second choice. `setDisallowedFields` is a denylist, so every new sensitive field must be remembered.
- Spring4Shell (CVE-2022-22965) was this class at its worst. Binding to `class.module.classLoader` on JDK 9 or later reached Tomcat's logging config and gave remote code execution for WAR deployments. It was fixed in Spring Framework 5.3.18 and 5.2.20 (per the advisory). Any Spring 5 app still below those versions is a critical finding.

### `SPRING-BIND-002` Entities bound from JSON and saved

Severity high.

```
rg -n '@RequestBody\s+\w+\s+\w+\)' . ; rg -n 'repository\.save\(|\.save\(\s*(dto|body|request|entity|form)' -i .
```

- `@RequestBody Account account` lets Jackson set any field the entity has. Spring Boot's own `ObjectMapper` turns off failure on unknown properties (per Boot docs), so extra fields are silently dropped and known ones are silently set.
- `repository.save(entityFromRequest)` with an id in the body is worse. JPA merges it, which overwrites any row whose id the client sends, including other users' rows and fields they never meant to touch.
- Load the row by id and owner, copy the allowed fields from a DTO, then save.

```java
public record OrderUpdate(@NotBlank @Size(max = 200) String note) {}

@PatchMapping("/orders/{id}")
OrderView update(@PathVariable Long id, @Valid @RequestBody OrderUpdate body, Authentication auth) {
  Order o = orders.findByIdAndOwnerUsername(id, auth.getName())
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
  o.setNote(body.note());
  return OrderView.from(orders.save(o));
}
```

Not run here. It follows the same derived-query and DTO pattern the lab used.

## Ownership and exposure

### `SPRING-IDOR-001` Records fetched by id alone

Severity high.

```
rg -n 'findById\(|getReferenceById\(|getById\(|deleteById\(|existsById\(' --glob '*.java' --glob '*.kt'
```

- `orders.findById(id)` in a user-facing path returns anyone's order. Scope the query to the caller, for example `findByIdAndOwnerUsername(id, auth.getName())`, and answer 404 for rows that belong to someone else.
- Multi-tenant apps need the tenant in every query. A Hibernate filter or a base repository that adds it is fine, as long as native queries and `JdbcTemplate` calls add it too.
- Random UUIDs make ids harder to guess. They do not replace the check.
- Add a test where a second user asks for the first user's record and gets 404.

### `SPRING-RESP-001` Entities returned as the response

Severity medium.

```
rg -n 'ResponseEntity<(\w+Entity|User|Account|Member)>|public (User|Account|Member)\s+\w+\(' .
```

- Returning the entity sends every column Jackson can see, including password hashes, internal flags and lazy relations. In the lab the `/profile` endpoint that returned the entity put a `passwordHash` key in its JSON.
- Return a DTO or record built for the view. `@JsonIgnore` on secret fields is good depth, not the main control.

### `SPRING-REST-001` Spring Data REST exposing every repository

Severity high, critical when writes are open.

```
rg -n 'spring-boot-starter-data-rest|spring-data-rest|RepositoryRestResource|RestResource|RepositoryRestConfigurer|detection-strategy' .
```

With the starter on the classpath, every public repository interface becomes a REST resource with no controller code. In the lab, with a chain that only required login, a plain USER called `GET /accounts` and got every account with `passwordHash` in the JSON, and `DELETE /accounts/2` returned 204.

- These routes do not appear as `@RestController` methods, so a review that reads only controllers misses them. Look for the starter in the build file first.
- Search methods are exposed too, under `/accounts/search/...`, along with `/profile` metadata.
- Fix in layers.

```properties
# Export only repositories annotated on purpose.
spring.data.rest.detection-strategy=annotated
```

```java
@RepositoryRestResource(exported = false)
public interface AccountRepository extends JpaRepository<Account, Long> { }
```

```java
@Component
class RestExposure implements RepositoryRestConfigurer {
  @Override public void configureRepositoryRestConfiguration(RepositoryRestConfiguration c, CorsRegistry cors) {
    c.getExposureConfiguration().forDomainType(Order.class)
        .withItemExposure((md, http) -> http.disable(HttpMethod.DELETE, HttpMethod.PUT, HttpMethod.PATCH))
        .withCollectionExposure((md, http) -> http.disable(HttpMethod.POST));
  }
}
```

In the lab the property turned `GET /accounts` into 404, and the exposure config turned `DELETE` and `POST` into 405 while `GET` kept working. The annotation is from the Spring Data REST reference and was not run.

- Put `@PreAuthorize` on the repository methods that stay exported, and remember it needs `@EnableMethodSecurity` (see [security-spring-boot.md](security-spring-boot.md)).
- Hide secret fields with `@JsonIgnore` or a projection, since a generic resource has no DTO.
- Ownership still applies. An exported `findById` is an IDOR on every row.

## Quick hunt list

| Look for | Why |
|---|---|
| `"... '" + x + "'"` in `jdbc.`, `createQuery`, `createNativeQuery` | SQL or JPQL injection |
| `JpaSort.unsafe(` with input, `root.get(param)` | ordering or filtering on any column |
| `Pageable` parameter with no sort allowlist | sort on secret fields, huge pages |
| `@ModelAttribute` on an entity, `@RequestBody` on an entity | mass assignment |
| `save(` on an object from the request | overwrite any row |
| `findById(` in a user-facing path | IDOR |
| entity types as controller return values | over-exposure |
| `spring-boot-starter-data-rest` | every repository is an API |

## Related

- [security-spring-boot.md](security-spring-boot.md) shares "spring boot". The chain and method security that guard these routes.
- [security-spring-input.md](security-spring-input.md) shares "spring boot". Parsers, SpEL, uploads and paths.
- [security-spring-checklist.md](security-spring-checklist.md) shares "idor". Tests that prove ownership and binding rules.
- [security-checklist.md](security-checklist.md) shares "sql injection". The stack-neutral class list.
- [security-fastapi-input.md](security-fastapi-input.md) shares "mass assignment". The same binding problem with Pydantic.
- [security-django-data.md](security-django-data.md) shares "raw sql". Raw queries in another ORM.
- [performance-review.md](performance-review.md) shares "pagination". Page size and query cost.
- [api-design.md](api-design.md) shares "validation at boundaries". Keeping request, storage and response shapes apart.
