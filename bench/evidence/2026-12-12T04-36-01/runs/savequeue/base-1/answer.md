The learner was stuck because one answer to the removed question was resent with every new answer, and the server refused each whole batch because of it. That's fixed now, and both tests pass.

**Why it happened**
- The server rejected the whole request with `400 unknown item` if even one answer pointed to a question that no longer exists (`server.js:4`). It saved none of the answers in that request.
- The client's save queue treats every failure as "probably offline, retry later". So the answer to the removed question stayed in the queue and went out with every later answer.
- Each of those requests hit the same `400`, so nothing was saved again. The queue never emptied, and `canGoNext()` (which needs an empty queue) stayed false.

**What I changed**
- **`server.js`:** the server now saves the valid answers and returns the ids of any answers to missing questions in a `rejected` list. It no longer fails the whole request.
- **`transport.js`:** `send` now tells the two cases apart. It returns `null` for problems worth retrying (offline, 503, lost response) and `{ rejected }` once the server has answered.
- **`save-queue.js`:** once the server answers, the queue drops everything that request carried, including rejected answers, since resending those can never work. `save()` returns `false` if the learner's own answer was rejected. While I was in there I also fixed a smaller bug: the queue used to be reset with `pending = []` after the request finished, which could silently drop answers added while it was in flight. Now only the answers that were actually sent are removed.
- **`session.test.js`:** I added a test for this exact case. It answers a removed question, then checks that later answers still save, the offline retry still works, and Next becomes available again.

**Still open:** when the server saves a batch but the response is lost (`net.lost`), the client resends it and the server stores the same answers twice. Answers already have an `id`, so the server could ignore ids it has already saved. That would be a small change, but I didn't make it because it's a separate issue.
