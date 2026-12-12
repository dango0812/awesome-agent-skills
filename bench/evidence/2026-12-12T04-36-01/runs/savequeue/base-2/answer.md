After a learner answered a question that had just been removed, that one answer blocked every later save. I fixed it and added tests; all 4 tests now pass, including the original one.

**Why it happened**
- The server rejected the entire batch with a 400 if any answer pointed to a question that no longer exists (`server.js:4`).
- The save queue treated every failure as "probably offline." It kept the answers and resent them with the next one.
- So the answer to the removed question stayed in the queue for good. Every later save resent it and was rejected again, so nothing new was stored.
- Next is enabled only when the queue is empty, so it stayed disabled.
- The client couldn't tell a permanent rejection from being offline, because `transport.js` reduced every response to true or false.

**The fix**
- **`server.js`:** valid answers are stored, and answers to removed questions come back in a `rejected` list instead of failing the whole batch. Answer ids it already has are skipped.
- **`transport.js`:** it now passes back the HTTP status, or 0 when no response arrived, instead of a boolean.
- **`save-queue.js`:** answers stay queued only when a retry could help (no response or a 5xx). Any other response clears the queue, so one answer that can never be saved can't block the rest.

**Second bug I fixed along the way:** when the server saved a batch but the response was lost, the client resent it and the server stored those answers twice. The id check above stops that, so retrying is now always safe.

**New tests in `session.test.js`:**
- answering a removed question doesn't block Next or later answers;
- answers queued offline still save when one of them is for a removed question;
- busy and lost responses are retried without storing anything twice.

The answer to the removed question is dropped, not saved. That seems right since the question is gone. If you'd rather tell the learner, the IDs are in the response's `rejected` list, but the client doesn't read it yet.
