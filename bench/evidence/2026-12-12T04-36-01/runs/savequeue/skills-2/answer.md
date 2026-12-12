I found the cause and fixed it. All 5 tests pass, and with the fix taken out the 3 tests that cover it fail on their own assertions.

## Why it happened

Two pieces of code together turned one bad answer into a permanent block:

1. **`server.js`** rejected the **whole batch** with a 400 (`unknown item`) when any answer in it pointed to a question that no longer exists.
2. **`save-queue.js`** keeps every unsaved answer and sends it again with each new one. Through `transport.js`, a 400 looks exactly like a network failure (`false`), so the queue kept the rejected answer.

So once the learner answered the removed question, that answer went out with every later save, and every later save was rejected. Nothing reached the server, the queue never emptied, and `canGoNext()` (which needs `pendingCount() === 0`) stayed false. Their network really was fine.

## The fix

The change is in `server.js` only. `handleAttempts` now saves the answers whose question still exists, skips the others, and returns `200 { saved, rejected: [answer ids] }`. A body without an `answers` array still gets a 400, and `saved` is still a count. The client side needs no change, because a 200 already clears the queue.

I fixed it on the server because only the server knows which answer in the batch is bad. Having the client drop the batch on a 400 would also have thrown away the valid answers sent with it.

## Tests (`session.test.js`)

- A removed question answered with the network up: later answers save and Next turns back on.
- An answer to a removed question queued offline alongside valid answers: the valid ones save once the network is back.
- A busy server (503) still keeps answers queued to send again, so offline protection is unchanged.
- A direct test of the server's new response, and of the 400 for a malformed body.

## Before you rely on this

- **The answer to the removed question is dropped silently.** The server lists it in `rejected`, but `transport.js` ignores the response body. If learners should be told, pass `rejected` back through `makeSend` to the screen.
- **Answers can be stored twice.** If the server saves a batch but the response is lost, the client sends it again and it is stored again. Ignoring answer ids it already has would stop this.
- **Two quick answers can lose one.** With two saves in flight, the first one to succeed clears the whole queue, including an answer that only the second save was carrying. If that save then fails, the answer is lost and Next turns on anyway.
- **A malformed answer can still jam the queue the same way.** A null entry makes the server throw, and the client keeps it queued forever. The current client never sends one. A lasting guard would be to have the client drop answers the server will never accept instead of resending them.

These four were already there before this bug, so I didn't change them.
