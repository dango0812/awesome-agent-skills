# Observability and instrumentation

How to make code you ship answer "what is it doing and why" from the outside, with structured logs, metrics and traces written alongside the feature.

Keywords: observability, instrumentation, telemetry, structured logging, log levels, correlation id, request id, metrics, red method, use method, cardinality, histogram, percentiles, p95, p99, tracing, opentelemetry, spans, 관측성, 모니터링, 로깅, 구조화 로그, 메트릭, 지표, 트레이싱, 분산 추적

## When to open this

- Any feature that will run in production, especially a new service, endpoint, background job, queue or external integration.
- A PR adds I/O, retries, queues or calls between services. Review its telemetry with this file.
- An incident took too long to diagnose because nobody could tell what happened.

Not for a failure happening right now. Use `root-cause` and [incident-response.md](incident-response.md). Not for profiling measured slowness, which is [../root-cause/performance.md](../root-cause/performance.md). Alerts, SLOs and dashboards are in [alerts-and-slos.md](alerts-and-slos.md). Launch-day watching and rollback triggers are in [canary-and-rollback.md](canary-and-rollback.md).

## The idea

Code you cannot observe is code you cannot run in production. Write instrumentation with the feature, the way you write tests. A feature that ships without telemetry turns its first bug report into digging through guesses instead of running a query.

## 1. Write the on-call questions first

Telemetry without a question is noise. Before adding any, write two to four questions an on-call engineer will ask about this feature.

```
Feature. Checkout payment retry.
Questions on-call will ask.
1. What share of payments succeed on the first attempt, and what share only after a retry?
2. When a payment fails for good, why? A provider error, a timeout, a validation error?
3. Is the payment provider slower than usual?
Every signal below must help answer one of these.
```

If you cannot name the questions, you are not ready to instrument. You would log everything and learn nothing.

## 2. Pick the signal for each question

| Signal | Answers | Cost | Example |
|---|---|---|---|
| Structured log | what happened in this one case | per event, grows with traffic | `payment_failed` with the provider's error code |
| Metric | how often and how fast, in aggregate | fixed per series, cheap to query | p99 latency of provider calls |
| Trace | where the time went across services | per request, usually sampled | one slow checkout, broken down by hop |

Metrics tell you that something is wrong. Traces tell you where. Logs tell you why.

## 3. Structured logs

Log events, not sentences. Each line is a JSON object with a stable event name and fields a machine can filter.

```ts
// Hard to query. Every line is different text.
logger.info(`Payment ${id} failed for user ${userId} after ${n} retries`);

// Queryable. A stable event name and named fields.
logger.warn({ event: 'payment_failed', paymentId: id, provider: 'stripe', errorCode: err.code, attempt: n }, 'payment failed');
```

### Levels

| Level | Means | On-call does |
|---|---|---|
| `error` | an invariant broke, someone may need to act | investigates |
| `warn` | degraded but handled, such as a retry that worked or a fallback used | watches the trend |
| `info` | a significant business event, such as an order placed or a job finished | nothing |
| `debug` | diagnostic detail | nothing. Off in production by default |

Use the levels the same way everywhere. An `error` that fires a thousand times a day for something expected trains people to ignore errors.

### Correlation IDs

Every request gets an ID at the system boundary, generated or accepted from the caller. Attach it to every log line, every span and every outbound call. Without it you cannot rebuild one request from interleaved logs.

```ts
import { randomUUID } from 'node:crypto';

app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] ?? randomUUID();
  req.log = logger.child({ requestId: req.id });
  res.setHeader('x-request-id', req.id);
  next();
});
```

Accepting a caller's ID is fine for tracing. Do not trust it for anything else, and cap its length.

### Name the entry point

When one log is written by several entry points, such as a scheduler, a replay endpoint and a manual CLI run of the same job, a correlation ID says which run a line came from but not what started it. Then attributing a line means cross-reading scheduler history and deploy logs, which may be gone by the time you need them. Stamp the entry point where the run starts, next to the correlation ID, and pass both across every boundary (queue metadata, HTTP headers) so a worker never has to guess.

```ts
// One helper for every entry point. Name the field entryPoint, not source,
// since the Elastic Common Schema reserves source.* for network fields.
export const runLog = (entryPoint: 'scheduler' | 'replay_endpoint' | 'cli', runId: string) =>
  logger.child({ entryPoint, requestId: runId });
```

A field that merely tends to go with one entry point is a hint, not proof. Anything that can start the job can produce it.

### What never goes in a log

- Secrets, tokens, passwords, API keys, session cookies, authorization headers.
- Full personal data. Log a stable internal ID rather than an email or a name.
- Whole request or response bodies. Allowlist the fields you log instead.
- For calls to external services, log metadata only. The endpoint, status, latency, attempt count and cleaned identifiers.

Telemetry pipelines are a classic leak path, since logs are copied to many systems with wider access than the database. Most loggers can redact by path. With pino, `pino({ redact: ['req.headers.authorization', '*.password'] })` replaces those values with `[Redacted]` (checked here with pino 10.4.0). Redaction is a safety net. Allowlisting is the rule. See [../code-review/security-review.md](../code-review/security-review.md).

## 4. Metrics

For request-driven services, record RED on every endpoint and every external dependency.

- Rate. Requests per second.
- Errors. The failure rate.
- Duration. A latency histogram, never an average.

For resources such as queues, connection pools and hosts, record USE.

- Utilization. How busy it is.
- Saturation. How much work is waiting.
- Errors. Failures of the resource.

For every worker or queue, track the depth and the age of the oldest item, plus processing duration.

The vendor-neutral path is the OpenTelemetry metrics API. Prometheus with `prom-client` is one common backend. The rules below hold either way.

```ts
import client from 'prom-client';

const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration',
  labelNames: ['method', 'route', 'status_class'], // '2xx', not '200'
  buckets: [0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
});

const end = httpDuration.startTimer({ method: req.method, route: '/api/tasks/:id' });
// ... handle the request ...
end({ status_class: `${Math.floor(res.statusCode / 100)}xx` });
```

Checked here with prom-client 15.1.3.

### Cardinality is how metrics fail

Every unique combination of label values is a separate time series. Labels must come from small fixed sets.

```
Fine as a label.   route="/api/tasks/:id"   status_class="5xx"   provider="stripe"
Never a label.     user_id, tenant_id, email, request_id, the full URL, error message text
```

High-cardinality detail belongs in logs and traces. A user ID label can take a metrics backend down.

### Percentiles, not averages

An average hides the one percent of users having a terrible time. Use histograms and read p50, p95 and p99. Choose bucket bounds around the latency you care about, such as the SLO threshold, or the percentile you read will be coarse.

## 5. Traces

Use OpenTelemetry. It is the vendor-neutral standard, and its auto-instrumentation covers HTTP, gRPC and common database clients with almost no code.

```ts
// tracing.ts, loaded before anything else
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

const sdk = new NodeSDK({
  serviceName: 'checkout-service',
  instrumentations: [getNodeAutoInstrumentations()],
});
sdk.start();
```

This setup follows the OpenTelemetry Node documentation and was not run here. Load it first, for example with `node --import ./tracing.js app.js`, because instrumentation must patch libraries before your code imports them.

- Add manual spans only around meaningful units of work, such as `applyDiscounts` or `chargeProvider`, with the attributes on-call will filter by.
- Propagate context on every outbound call and extract it from every inbound request. The standard headers are W3C `traceparent` and `tracestate`. Carry the same context in queue message metadata, or the trace stops at the gap.
- No secrets or personal data as span attributes.
- Sample at the head at a low default rate. If the backend supports tail sampling, keep every trace that contains an error.

## 6. Instrumenting a change

When a diff adds behavior, check that it adds the matching telemetry.

| The change adds | It should also add |
|---|---|
| an endpoint | RED metrics with the route template, request ID on its logs |
| a call to an external service | a span, latency and error metrics labeled by provider, a log of failures with metadata only |
| a retry | the attempt number on logs, a counter of retries and of final failures |
| a queue or background job | depth and oldest-item age, processing duration, an entry-point field, context carried in message metadata |
| a fallback or degraded path | a `warn` event and a counter, so silent degradation shows |
| a feature flag | the flag state on relevant logs or spans, so behavior can be split by variant |

## 7. Check the telemetry itself

Instrumentation is code and can be wrong. Before calling the work done, trigger the paths and look at real output.

1. Force an error in staging. Find it in the logs by its request ID. Fields are structured, not `[object Object]`.
2. Send test traffic. The metric series appear with the expected labels and sane values.
3. Follow one request across services in the tracing view. No broken spans.
4. Fire each new alert once, with a lowered threshold. It reaches the right channel and its runbook link works. See [alerts-and-slos.md](alerts-and-slos.md).
5. Diagnose an induced failure from telemetry alone, without reading the source.

## Pre-launch gate

Before a feature ships to production, all of these are true.

- Structured logs flow to the log store.
- RED metrics are visible on a dashboard for every new endpoint and dependency.
- At least one symptom-based alert exists for it, with a runbook, and was test-fired.
- A request can be traced across every service it touches.
- On-call knows where the runbooks are.

## Common excuses

| Excuse | Reality |
|---|---|
| I will add logging after it works | After becomes after the first incident, the most expensive moment to find out you are blind. |
| More logs means more observability | Unstructured noise slows incidents down. Three queryable events beat three hundred lines of prose. |
| `console.log` is fine for now | Unstructured output cannot be filtered, correlated or alerted on. A structured logger costs five minutes once. |
| We will look at dashboards when something breaks | Dashboards built without questions show everything except the answer. |
| A user ID label makes debugging easier | It also makes the metrics backend fall over. |
| Tracing is overkill for two services | Two services already raise latency questions logs cannot answer, and auto-instrumentation is cheap. |

## Red flags

- A PR with retries, queues or external calls and no new telemetry.
- Log lines built by string interpolation.
- No correlation ID, so every log line is an orphan.
- One log stream fed by a scheduler, a webhook and manual runs with no field saying which.
- Metrics labeled with user IDs, raw URLs or error text.
- Latency tracked as an average.
- Secrets, tokens or whole request bodies in logs.
- It works on my machine as the only evidence a production feature is healthy.

## Check

1. The on-call questions are written down, and each signal maps to one.
2. All logs are structured, with stable event names and a correlation ID on every line.
3. Every log written by more than one entry point carries an entry-point field set at the start of the run.
4. No secret, token or unredacted personal data appears in real log output you looked at.
5. RED metrics exist for every new endpoint and dependency, with bounded labels.
6. Latency is a histogram with p95 and p99 queryable.
7. One request can be followed end to end in the tracing view.
8. An induced failure in staging was found through telemetry alone.

## Related

- [alerts-and-slos.md](alerts-and-slos.md) shares "monitoring". Turning these signals into alerts and SLOs.
- [incident-response.md](incident-response.md) shares "logs". Using telemetry during an incident.
- [canary-and-rollback.md](canary-and-rollback.md) shares "metrics". Watching the signals right after a deploy.
- [launch-checklist.md](launch-checklist.md) shares "pre-launch". The full gate before launch.
- [../root-cause/logging-and-probes.md](../root-cause/logging-and-probes.md) shares "logging". Temporary probes while debugging, and what to keep afterwards.
- [../root-cause/performance.md](../root-cause/performance.md) shares "latency". Profiling once slowness is measured.
- [../code-review/security-review.md](../code-review/security-review.md) shares "secrets". Keeping sensitive data out of telemetry.
