# AI features on the server

How to call the Claude API from a Next.js backend so the key stays on the server, output is validated with zod, user content cannot steer what the app does, calls fit the function's time limit, responses stream to the browser, cost stays bounded, and quality is checked with evals.

Keywords: ai feature, llm api, claude api, anthropic sdk, structured outputs, zod output format, prompt injection, streaming, server-sent events, timeout, retries, rate limit, prompt caching, token cost, cost control, evals, model fallback, refusal, max_tokens, ai 기능, 대규모 언어 모델, 구조화 출력, 프롬프트 인젝션, 스트리밍, 비용 관리, 프롬프트 캐싱, 평가

## When to open this

- You are adding a feature that sends user data to a model and uses what comes back (summaries, extraction, classification, drafting, chat).
- A model call needs to stream into the UI, or keeps timing out.
- Model output is about to drive a database write, a tool call or rendered HTML.
- The bill grew, or a prompt change needs to be checked before it ships.

The security rules for model features (output is untrusted, permissions live in code, the `OWASP` LLM Top 10) are in [../code-review/security-checklist.md](../code-review/security-checklist.md) and the output-handling pattern in [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md). This file is the building side on this stack.

Checked on 2026-12-12 against platform.claude.com (structured outputs, prompt caching, TypeScript SDK pages). Model IDs, prices and limits move often, so read the models and pricing pages, or query the Models API, before you hard-code anything.

## Keys and the client

- The key lives in a server-only environment variable such as `ANTHROPIC_API_KEY`. Never `NEXT_PUBLIC_`, never sent to the browser. The TypeScript SDK refuses to run in a browser unless you pass `dangerouslyAllowBrowser`, and that flag has no place in this app.
- Create one client in a `server-only` module and import it.
- Keep the model ID in one required config value with no fallback in code, so a model change is one diff and one eval run. Request shapes differ between models, so read that model's docs page whenever the value changes.

```ts
// lib/server/ai.ts
import 'server-only';
import Anthropic from '@anthropic-ai/sdk';

export const anthropic = new Anthropic({
  timeout: AI_TIMEOUT_MS, // milliseconds in the TypeScript SDK. The default is 10 minutes
  maxRetries: AI_MAX_RETRIES, // the default is 2
});
const model = process.env.AI_MODEL;
if (!model) throw new Error('AI_MODEL is not set');
export const MODEL = model;
```

## Structured output validated with zod

When code consumes the answer, ask for JSON that matches a schema. Structured outputs are generally available (no beta header) through `output_config.format`, and the SDK's zod helper builds the schema and validates the reply.

```ts
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { anthropic, MODEL } from '@/lib/server/ai';

const TaskSuggestion = z.object({
  title: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
  noteIds: z.array(z.string()),
});

export async function suggestTask(userId: string, notes: { id: string; text: string }[]) {
  const response = await anthropic.messages.parse({
    model: MODEL,
    max_tokens: SUGGEST_MAX_TOKENS,
    system: SUGGEST_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: renderNotes(notes) }],
    output_config: { format: zodOutputFormat(TaskSuggestion) },
  });

  if (response.stop_reason === 'refusal') return { ok: false as const, reason: 'refused' };
  if (response.stop_reason === 'max_tokens') return { ok: false as const, reason: 'truncated' };
  const suggestion = response.parsed_output;
  if (!suggestion) return { ok: false as const, reason: 'invalid' };

  // The schema checks shape. Code checks meaning.
  const allowed = new Set(notes.map((n) => n.id));
  const noteIds = suggestion.noteIds.filter((id) => allowed.has(id));
  return { ok: true as const, value: { ...suggestion, noteIds } };
}
```

What the docs say about the edges:

- `parsed_output` is null when parsing failed. Guard it.
- A refusal comes back as HTTP 200 with `stop_reason: "refusal"`, and the output may not match the schema. A reply cut off at `max_tokens` may be incomplete. Check `stop_reason` before trusting the content.
- Some schema features are not supported by the API, such as `minimum`, `maxLength` and most array length limits. The SDK helper moves them into field descriptions and still enforces them when it validates. Objects must not allow extra keys, so a free-form map has to become an array of key and value pairs.
- Enum values may come back with different capitalization. Compare case-insensitively, and avoid enum values that differ only in case.
- There are complexity limits across all strict schemas in one request, documented as 20 strict tools, 24 optional parameters and 16 union-typed parameters. Make fields required where you can.
- The first request with a new schema is slower while the grammar compiles. Compiled grammars are cached for 24 hours after last use.
- Structured outputs cannot be combined with citations. Assistant prefill (ending `messages` with a partial assistant turn to steer the format) returns a 400 on current models anyway, so structured outputs are the way to get JSON back.

Validating the shape is not the same as trusting the content. IDs the model returns must be checked against data the user owns, as above, and anything the model says goes to the UI as text, never as HTML.

## Tools and forced tool use

When the model may call functions you define, behavior depends on the model, so check the docs for the one you configured.

- On several current models (Claude Opus 5.5, Sonnet 5.5, and the Fable and Mythos 5.1 and 5.2 models at the time of writing) a forced `tool_choice` of `{ type: 'any' }` or `{ type: 'tool', name }` returns a 400, on `count_tokens` and Batches too. `{ type: 'none' }` and `disable_parallel_tool_use` still work.
- To get a specific tool called, use `{ type: 'auto' }` and name the tool in the prompt. Add `strict: true` on the tool definition, with `additionalProperties: false` and a `required` list in its schema, to get arguments that match the schema.
- If a forced tool call only existed to get JSON back, replace it with structured outputs as above. The older `output_format` parameter is deprecated in favor of `output_config.format`.
- Parse tool input as JSON and validate it with the tool's zod schema before running anything. Never cast it to a type and trust it.
- Check `stop_reason` before running tools. A `max_tokens` stop can leave a tool call half written, and a `refusal` has no tool call to run.
- Use the official SDK and its typed errors rather than raw `fetch`. It already handles retries, streaming and request IDs.

## Prompt injection from user content

Anything you put in the context can carry instructions, whether it is a note the user wrote, an uploaded PDF, a fetched web page or a previous model reply.

- Instructions go in `system`. User data goes in the user turn, clearly delimited and labeled as data.
- Do not give the model a power the user lacks. If output picks an action, the code maps it to an allowlist and checks the current user's rights, as in [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md).
- Keep secrets, other users' data and internal notes out of the prompt. Assume the system prompt can leak.
- Destructive or outward-facing actions (sending email, deleting, posting) wait for the user to confirm, whatever the model says.
- Links and image URLs in model output can exfiltrate data when rendered. Render output as text, and allowlist hosts if you must render links.

## Time limits and retries

The model call has to finish inside the route's `maxDuration`, including retries.

- The TypeScript SDK retries connection errors, timeouts, 408, 409, 429 and 5xx up to two times by default, honoring `retry-after`. Do not add your own retry loop on top, or a bad minute becomes many times the calls.
- A timed-out request is retried too. Worst-case wall time is roughly `timeout` times `(maxRetries + 1)`. Set both per request so that product fits the route. `anthropic.messages.create(params, { timeout, maxRetries })` overrides the client defaults.
- The SDK refuses a non-streaming request it expects to run longer than about 10 minutes. Long outputs should stream.
- Pass `request.signal` so a closed tab cancels the call. An aborted request raises `APIUserAbortError`, which is not an `APIError`, so handle it separately.
- Catch typed errors (`Anthropic.RateLimitError`, `Anthropic.APIError` and the rest) rather than matching message strings. Log `_request_id` from responses and `status` from errors.
- Calls that may take longer than a request can wait belong in a workflow or queue, with the result stored and the UI polling or streaming progress, as in [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md).

## Streaming to the browser

Stream from a Route Handler. Server Actions are dispatched one at a time and are built to return a value, not a long stream.

```ts
// app/api/ask/route.ts
import { z } from 'zod';
import { anthropic, MODEL } from '@/lib/server/ai';
import { requireUser } from '@/lib/server/auth';
import { limitOrThrow } from '@/lib/server/rate-limit';
import { errorResponse, readJson } from '@/lib/server/http';

export const maxDuration = ASK_MAX_DURATION_SECONDS; // must cover the whole stream

const Ask = z.strictObject({ question: z.string().trim().min(1).max(MAX_QUESTION_LENGTH) });

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  try {
    const user = await requireUser();
    await limitOrThrow(`ai:${user.id}`);
    const { question } = Ask.parse(await readJson(request));
    await assertBudget(user.id); // throws 429 when today's token budget is spent

    const stream = anthropic.messages.stream(
      {
        model: MODEL,
        max_tokens: ASK_MAX_TOKENS,
        system: ASK_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: question }],
      },
      { signal: request.signal },
    );

    const encoder = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
          const final = await stream.finalMessage();
          await recordUsage(user.id, requestId, final.usage, final.stop_reason);
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
      cancel() {
        stream.abort();
      },
    });

    return new Response(body, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    return errorResponse(err, requestId);
  }
}
```

- Auth, rate limit, validation and the budget check all happen before the stream opens. Once the first byte is sent, the status code is fixed at 200, so a later failure has to be signaled inside the stream (for example, a final error line the client understands).
- Streaming time counts toward `maxDuration`. A started stream with no data fails after the SDK's idle limit, 5 minutes by default.
- On current models thinking happens before the visible text, and its text is omitted by default, so there can be a pause before the first token. Show a working state in the UI rather than shortening limits.
- Save the answer and usage when the stream completes, from `finalMessage()`. If the user closes the tab, decide whether partial output is kept.

## Cost control

- Rate limit model routes per user with their own limiter, and keep a per-user token budget from `usage` (input, output and cache fields) that you record after every call.
- Set `max_tokens` per feature to what the feature needs. Classification needs little. A long draft needs streaming and more room.
- `output_config.effort` trades depth for tokens. Defaults differ by model, so set it explicitly on routes where you have measured the effect.
- Prompt caching cuts the cost of a repeated prefix. A top-level `cache_control: { type: 'ephemeral' }` caches up to the last cacheable block automatically, and up to four explicit breakpoints are allowed. The cache is a prefix match in the order tools, then system, then messages, so put stable instructions first and the user's input last. Anything that changes per request (a timestamp, a request ID) in the system prompt silently disables it.
- Caching has a minimum prefix length per model (512 tokens on the current generation) and a default lifetime of 5 minutes, refreshed on each hit, with a 1 hour option at a higher write price. Reads cost a fraction of the base input price, and the exact multiplier varies by model. Confirm hits with `usage.cache_read_input_tokens`. Zero on repeated calls means something in the prefix changes.
- Work that is not interactive (nightly summaries, backfills) can go through the Message Batches API, which the docs list at half price.
- Cache your own results for inputs that repeat exactly, keyed by user, input hash, prompt version and model.
- Model selection and spend tradeoffs across a team are covered in [../split-work/cost-and-models.md](../split-work/cost-and-models.md).

## When the model fails

Treat the model as a dependency that can be slow, overloaded (`529`), rate limited (`429`), refusing or wrong.

- Never lose the user's input. Save the request first, then call the model, then save the result.
- Show a clear retry path and keep the non-AI path working. A note app still saves notes when suggestions fail.
- Refusals are a normal outcome to handle, not an exception. The Claude API also has a server-side fallback option for refusals on some models (beta). Read the refusals page before enabling it.
- When a whole feature depends on the model, record failures as a metric and alert on the rate, as in [../ship-it/observability.md](../ship-it/observability.md).
- Do not fall back to a weaker prompt or a different model silently. If you fall back, record which path produced the answer.

## Evals for AI features

Unit tests prove the plumbing. Evals tell you whether the feature still works after a prompt, model or schema change.

- Keep a versioned set of real, anonymized inputs with the properties a good answer must have. Start from cases drawn from real use, including the awkward ones (empty notes, mixed languages, injected instructions).
- Grade with code first. Schema validity, required IDs present, no IDs outside the input, length bounds, forbidden content absent. Use a model as judge only for qualities code cannot check, and spot-check the judge.
- Run the eval before merging a prompt or model change, and compare against the last accepted run. Record cost and latency next to the score.
- Keep evals out of the normal vitest run, since they cost money and are not deterministic. Put them behind an environment flag or a separate script.
- In unit tests, mock the client at the module boundary and test the code around it, meaning parsing, ID filtering, refusals, truncation and error mapping. Patterns are in [../test-first/test-doubles.md](../test-first/test-doubles.md).
- How to keep a grader honest is in [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md).

## Logging

- Log per call the request ID, model, route, user ID, latency, `stop_reason`, token usage and the SDK's `_request_id`.
- Do not log prompts or outputs that contain user content by default. If you need samples for debugging or evals, store them deliberately, with consent and retention rules.
- The SDK emits OpenTelemetry spans per request when a tracer provider is registered, which joins model calls to the request trace from `instrumentation.ts`.

## Check

1. The API key is a server-only variable, the client lives in a `server-only` module, and no browser flag is set.
2. Output that code consumes uses `output_config.format` with a zod schema, and the code checks `stop_reason` and a null `parsed_output`. No assistant prefill, and no forced `tool_choice` on models that reject it.
3. Tool inputs are parsed and validated with a schema before anything runs, and strict tools set `additionalProperties: false`.
4. IDs and values from the model are checked against data the user owns, and output renders as text.
5. User content sits in the user turn as data, and every action the model can trigger is allowlisted and permission-checked in code.
6. `timeout` times `(maxRetries + 1)` fits inside the route's `maxDuration`, there is no hand-written retry loop, and `request.signal` is passed.
7. Long answers stream from a Route Handler that authenticates, limits and validates before the first byte.
8. Model routes have their own rate limit, a per-user token budget and a per-feature `max_tokens`.
9. Stable prompt content comes first with caching on, and cache reads are confirmed in `usage`.
10. A failed call keeps the user's input and the non-AI path, and refusals are handled as an outcome.
11. An eval set exists and runs before any prompt, schema or model change merges.

## Related

- [../code-review/security-checklist.md](../code-review/security-checklist.md), prompt injection, model output, llm top 10, the review list for model features.
- [../code-review/security-hardening-patterns.md](../code-review/security-hardening-patterns.md), model output handling, allowlisted actions, the safe pattern for acting on output.
- [backend-route-handlers-and-actions.md](backend-route-handlers-and-actions.md), streaming, maxDuration, rate limits, the route this code runs in.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md), model choice, token cost, deciding which model a feature deserves.
- [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md), evals, grader, keeping the eval honest.
- [../test-first/test-doubles.md](../test-first/test-doubles.md), mocks, module boundary, testing the code around the model call.
