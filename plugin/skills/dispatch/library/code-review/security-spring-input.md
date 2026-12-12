# Spring input handling review

How to review the places a Spring Boot 3 app turns untrusted input into objects, expressions, views, files, redirects or outbound calls, with the vulnerable shape, the fix and what the lab showed.

Keywords: java deserialization, objectinputstream, objectinputfilter, jackson default typing, polymorphic typing, snakeyaml, xxe, documentbuilderfactory, spel injection, spelexpressionparser, simpleevaluationcontext, thymeleaf, view name injection, multipartfile, file upload, path traversal, open redirect, ssrf, resttemplate, webclient, processbuilder, 역직렬화, spel 인젝션, 파일 업로드, 경로 조작, 오픈 리다이렉트, 서버측 요청 위조

Start with [security-spring-boot.md](security-spring-boot.md) for the versions checked and the audit order. Behaviors marked "lab" ran on JDK 21 with Spring Boot 3.5.16, Spring Framework 6.2.19, Jackson 2.21.4 and SnakeYAML 2.4, on Windows.

## Deserialization and parsers

### `SPRING-DESER-001` Java native deserialization

Severity critical when the bytes come from a client or a store a client can write.

```
rg -n 'ObjectInputStream|readObject\(|SerializationUtils\.deserialize|JdkSerializationRedisSerializer|XMLDecoder|XStream|ObjectMessage' --glob '*.java' --glob '*.kt'
```

- `new ObjectInputStream(request.getInputStream()).readObject()` runs constructor-like code from any class on the classpath. Gadget chains in common libraries turn that into remote code execution. Treat any such call on untrusted bytes as critical without trying to build a chain.
- Hidden places. A `RedisTemplate` with no serializer set uses JDK serialization for values (per Spring Data Redis docs), as can session stores and message listeners that take `ObjectMessage`. That is fine only while nobody untrusted can write to the store.
- `XMLDecoder` and XStream on input are the same class of bug.
- Fix by switching the format to JSON with fixed types. If Java serialization must stay, set a filter that allows only the expected classes.

```java
ObjectInputStream in = new ObjectInputStream(bytes);
in.setObjectInputFilter(ObjectInputFilter.Config.createFilter("com.example.dto.*;java.base/*;!*"));
```

In the lab a filter of `java.base/*;!*` made `readObject` on a custom class throw `InvalidClassException: filter status: REJECTED`. The JVM-wide `-Djdk.serialFilter=...` does the same for every stream.

### `SPRING-DESER-002` Jackson polymorphic typing

Severity high to critical.

```
rg -n 'activateDefaultTyping|enableDefaultTyping|LaissezFaireSubTypeValidator|JsonTypeInfo\.Id\.CLASS|JsonTypeInfo\.Id\.MINIMAL_CLASS|@JsonTypeInfo' .
```

Plain Jackson does not read class names from JSON. In the lab, a default `ObjectMapper` read `["java.util.HashMap",{}]` into an `Object` field as an `ArrayList`. Default typing changes that.

| Mapper | Result for `{"value":["java.util.HashMap",{}]}` into an `Object` field |
|---|---|
| `new ObjectMapper()` | an `ArrayList`. No class was chosen by the input |
| `activateDefaultTyping(LaissezFaireSubTypeValidator.instance, JAVA_LANG_OBJECT)` | a `HashMap`. The input picked the class |
| `activateDefaultTyping(BasicPolymorphicTypeValidator.builder().allowIfSubType("lab.dto.").build(), JAVA_LANG_OBJECT)` | `InvalidTypeIdException` |

- Default typing with the laissez-faire validator, or `@JsonTypeInfo(use = Id.CLASS)` on a field typed `Object`, `Serializable` or another broad type, lets the client name the class. Jackson blocks known gadget classes, but that list cannot cover every library you add.
- Use `Id.NAME` with `@JsonSubTypes` listing the allowed types, or a `BasicPolymorphicTypeValidator` with a narrow allowlist.
- Cache and message serializers that embed class names are fine only while untrusted parties cannot write to the store.

### `SPRING-DESER-003` YAML and XML

Severity high.

```
rg -n 'new Yaml\(|yaml\.load|DocumentBuilderFactory|SAXParserFactory|XMLInputFactory|TransformerFactory|SchemaFactory|Unmarshaller' .
```

- SnakeYAML 2 rejects global tags by default. In the lab `new Yaml().load("!!java.io.File [\"x\"]")` on 2.4 threw `ComposerException: Global tag is not allowed`. SnakeYAML 1.x built the object (CVE-2022-1471, per the advisory), so an app pinned below 2.0 that loads user YAML is a critical finding.
- XML external entities. In the lab a default `DocumentBuilderFactory` read a local file into the document through `<!ENTITY x SYSTEM "file:...">`. Turning off doctypes made the same parse throw `SAXParseException`.

```java
DocumentBuilderFactory f = DocumentBuilderFactory.newInstance();
f.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);   // lab: XXE blocked
f.setXIncludeAware(false);
f.setExpandEntityReferences(false);
```

- Apply the same to `SAXParserFactory`, `XMLInputFactory` (`XMLInputFactory.SUPPORT_DTD` false), `TransformerFactory` and `SchemaFactory`. Only the `DocumentBuilderFactory` lines were run here. The `OWASP` XXE prevention cheat sheet lists the settings for each parser.

## Expressions and templates

### `SPRING-SPEL-001` SpEL built from input

Severity critical.

```
rg -n 'SpelExpressionParser|parseExpression\(|StandardEvaluationContext|TemplateParserContext|ExpressionParser' .
```

SpEL can reach Java types and call methods. What the lab showed for the input `T(java.lang.System).getProperty('java.version')`.

| How it was evaluated | Result |
|---|---|
| `parser.parseExpression(input).getValue()` with no context | `21.0.13.1`. The type was reached |
| with `new StandardEvaluationContext()` | `21.0.13.1` |
| with `SimpleEvaluationContext.forReadOnlyDataBinding().build()` | `EL1005E: Type cannot be found 'java.lang.System'` |

The same simple context also refused `new java.io.File('x')` (`EL1002E`) and still read a property such as `name` from the root object.

```java
// Vulnerable. A rule, a message template or a filter written by a user.
Object v = parser.parseExpression(userRule).getValue(order);
```

```java
// Fixed, when users truly need expressions.
EvaluationContext ctx = SimpleEvaluationContext.forReadOnlyDataBinding().build();
Object v = parser.parseExpression(userRule).getValue(ctx, order);
```

- Better still, do not evaluate user text. Map the few choices users need to fixed code.
- Where it hides. Rule engines, dynamic message templates, `@Value` strings built at runtime, and routing or filter expressions in Spring Cloud. Spring Cloud Function had this bug through a routing header (CVE-2022-22963, fixed in 3.1.7 and 3.2.3), and Spring Cloud Gateway through actuator route definitions (CVE-2022-22947, fixed in 3.1.1 and 3.0.7). Both per the advisories. Check those versions if the project uses either.
- SpEL in `@PreAuthorize` and `@Query` annotations is a constant written by developers, so it is not this bug.

### `SPRING-SSTI-001` View names and unescaped template output

Severity critical for view name injection, high for XSS.

```
rg -n 'return\s+"[^"]*"\s*\+|ModelAndView\(\s*\w+\s*\+|"redirect:"\s*\+|"forward:"\s*\+' --glob '*.java'
rg -n 'th:utext|\[\(\$\{' --glob '*.html'
```

- A controller that returns a view name built from input, such as `return "pages/" + section;`, lets the client pick any template. With Thymeleaf it can also reach expression preprocessing (`__${...}__`) and run SpEL. Newer Thymeleaf 3.0 and 3.1 releases added restrictions (per Thymeleaf notes, not run), but do not rely on them. Map input to a fixed set of view names.

```java
private static final Map<String, String> PAGES = Map.of("faq", "pages/faq", "terms", "pages/terms");

@GetMapping("/pages/{section}")
String page(@PathVariable String section) {
  String view = PAGES.get(section);
  if (view == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
  return view;
}
```

- `th:text` and `[[${...}]]` escape. `th:utext` and `[(${...})]` do not. Unescaped output of user data is stored XSS. Sanitize with an allowlist sanitizer only when the product needs rich text, and add a CSP.
- `"forward:" + path` from input reaches internal routes. Allowlist it like a view name.

## Files

### `SPRING-UPLOAD-001` Unsafe uploads

Severity high when files are served back from your origin, medium otherwise.

```
rg -n 'MultipartFile|getOriginalFilename|transferTo\(|max-file-size|max-request-size|static-locations' .
```

- Size. Boot's defaults are 1 MB per file and 10 MB per request (lab, from `MultipartProperties`). A config that raises them a lot needs a reason and a limit at the proxy too.
- Names. `getOriginalFilename()` is client text. In the lab `StringUtils.getFilename("..\\..\\x.png")` returned it unchanged because it splits only on `/`, and `StringUtils.cleanPath("../../a")` kept the leading `..`. Neither is a traversal guard.
- Store under a server-made name, outside `static/`, `public/` and any `spring.web.resources.static-locations` folder, and record the original name in the database for display.
- Check the type by content (magic bytes, or re-encode images), not by extension or the client's `Content-Type`.
- Serve user files with `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`, and a safe content type, or from a separate domain. An uploaded HTML or SVG served inline from your origin is stored XSS.

```java
private static final Set<String> ALLOWED = Set.of("image/png", "image/jpeg", "application/pdf");

String store(MultipartFile file) throws IOException {
  String type = detectType(file.getInputStream());      // by magic bytes, for example with Apache Tika
  if (!ALLOWED.contains(type)) throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE);
  String id = UUID.randomUUID().toString();
  Path target = uploadRoot.resolve(id).normalize();       // uploadRoot is absolute and outside static folders
  try (InputStream in = file.getInputStream()) {
    Files.copy(in, target);
  }
  return id;
}
```

The shape is standard Java. `detectType` stands for whatever content check the project uses, and Apache Tika was not run here.

### `SPRING-PATH-001` Path traversal

Severity high.

```
rg -n 'Paths\.get\(|Path\.of\(|new File\(|FileSystemResource\(|getResource\(|UrlResource\(|new ClassPathResource\(' --glob '*.java'
```

```java
// Vulnerable. name = "../../etc/passwd" or an absolute path.
return new FileSystemResource(baseDir + "/" + name);
```

```java
// Fixed. base is absolute and normalized once at startup.
static Path safeResolve(Path base, String name) {
  Path p = base.resolve(name).normalize();
  if (!p.startsWith(base)) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
  return p;
}
```

In the lab on Windows, with base `C:\srv\files`, this kept `report.pdf` and rejected `../secret.txt`, `..\..\Windows\win.ini`, `C:/Windows/win.ini`, `/etc/passwd` and `sub/../../x`.

- Compare `Path` objects, not strings. In the lab `"C:/srv/files-evil/x".startsWith("C:/srv/files")` was true for strings and false for `Path.startsWith`, which compares whole name elements.
- Symlinks inside the base can still point outside. When users can create them, resolve with `toRealPath()` before the check.
- `ResourceLoader.getResource(input)` accepts `classpath:`, `file:` and URL prefixes, so input can read local files or reach other hosts. Never pass request text to it.
- Zip archives. Check every entry name with the same resolver before you write it (zip slip).
- Better than any check, keep a database row that maps an opaque id to the stored path.

## Redirects, outbound calls and commands

### `SPRING-REDIRECT-001` Open redirects

Severity low, medium inside login flows.

```
rg -n '"redirect:"\s*\+|RedirectView\(|sendRedirect\(|setTargetUrlParameter|defaultSuccessUrl|setUseReferer' .
```

- `return "redirect:" + next;` with `next` from the request sends users to any site under your name.
- A success handler with `setTargetUrlParameter(...)` or `setUseReferer(true)` lets the request choose where login lands. Both are open redirects unless the value is checked.
- Allow only same-site relative paths, or a fixed list of hosts. Reject values that start with `//` or contain `\`, and fall back to a safe default.

```java
static String safeNext(String target) {
  if (target == null || !target.startsWith("/") || target.startsWith("//") || target.contains("\\")) return "/";
  for (char c : target.toCharArray()) if (c < 0x20 || c == 0x7f) return "/";
  try { return URI.create(target).getHost() == null ? target : "/"; }
  catch (IllegalArgumentException e) { return "/"; }   // "/a b" or "/%zz" would otherwise be a 500
}
```

In the lab this returned `/` for `//evil.com`, `/\evil.com`, a tab trick, `https://evil.com`, `javascript:alert(1)`, `/a b`, `/%zz` and null, and kept `/dash` and `/a?next=https://x`.

### `SPRING-SSRF-001` Fetching user-supplied URLs

Severity medium, high in a cloud network or next to internal services.

```
rg -n 'RestTemplate|RestClient|WebClient|HttpClient\.newHttpClient|new URL\(|openConnection\(|UrlResource' .
```

- Treat any fetch of a URL from a request or a stored row as high risk. Allow `http` and `https` only, allow listed hosts when you can, resolve the name, block internal addresses, set short timeouts and do not follow redirects.
- Java's `InetAddress` checks are not enough on their own. In the lab `isLoopbackAddress`, `isSiteLocalAddress`, `isLinkLocalAddress`, `isAnyLocalAddress` and `isMulticastAddress` together caught 127.0.0.1, 10.x, 172.16.x, 192.168.x, 169.254.169.254, 0.0.0.0, ::1, fe80::1, 224.0.0.1 and ::ffff:127.0.0.1. They missed 100.64.0.1 (shared carrier space) and fd00::1 (IPv6 unique local). Add those ranges yourself.

```java
static void checkPublic(InetAddress a) {
  byte[] b = a.getAddress();
  boolean cgnat = b.length == 4 && (b[0] & 0xff) == 100 && (b[1] & 0xc0) == 64;   // 100.64.0.0/10
  boolean ula = b.length == 16 && (b[0] & 0xfe) == 0xfc;                          // fc00::/7
  if (a.isLoopbackAddress() || a.isSiteLocalAddress() || a.isLinkLocalAddress()
      || a.isAnyLocalAddress() || a.isMulticastAddress() || cgnat || ula) {
    throw new IllegalArgumentException("destination not allowed");
  }
}
```

In the lab this blocked every address listed above plus 100.64.0.1, 100.127.255.255, fd00::1 and fc00::1, and allowed 100.128.0.1, 8.8.8.8 and 2001:4860:4860::8888. Run it on every address the name resolves to.

- The check and the connection resolve DNS separately, so a rebinding name can pass the check and connect elsewhere. Connect to the checked address, or send traffic through an egress proxy, as described in [security-hardening-patterns.md](security-hardening-patterns.md).
- `SimpleClientHttpRequestFactory` turns on redirect following for `GET` (read in the 6.2.19 source). A plain `new RestTemplate()` always uses it. Clients built through Boot or `RestClient.builder()` pick a request factory from the classpath, so check which one is in use and how it handles redirects (not run here). Turn redirects off, or re-check each hop.

### `SPRING-CMD-001` Command injection

Severity critical to high.

```
rg -n 'Runtime\.getRuntime\(\)\.exec|ProcessBuilder|"sh",\s*"-c"|"bash",\s*"-c"|"cmd",\s*"/c"' .
```

- `new ProcessBuilder("sh", "-c", "convert " + name)` is shell injection. `Runtime.exec(String)` splits on spaces without a shell, which blocks `;` but still lets input add arguments.
- Prefer a Java library. If you must run a program, pass a list of arguments, a fixed program path, an allowlist for each variable part, and `--` before user values when the program supports it.

## Related

- [security-spring-boot.md](security-spring-boot.md) shares "spring boot". The chain and headers that sit in front of these paths.
- [security-spring-data.md](security-spring-data.md) shares "spring boot". Injection into SQL and binding into objects.
- [security-spring-ops.md](security-spring-ops.md) shares "dependency check". Library versions behind the deserialization advisories.
- [security-checklist.md](security-checklist.md) shares "deserialization". The stack-neutral class list.
- [security-hardening-patterns.md](security-hardening-patterns.md) shares "ssrf". Generic upload, SSRF and connect-time pinning patterns.
- [security-fastapi-input.md](security-fastapi-input.md) shares "path traversal". The same file, redirect and SSRF rules in Python.
- [security-express.md](security-express.md) shares "open redirect". The Node take on redirects and uploads.
