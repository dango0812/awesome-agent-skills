I fixed it: answers save again and the Next button comes back, even after a learner answers a question that was just removed.

**Why it happened:** When a save fails, the app keeps the unsaved answers in a queue and sends all of them again with the next answer (`save-queue.js`). The server checked every answer in that batch, and if any one was for a question that no longer exists, it refused the whole batch with an error (`server.js`). The app treated that refusal like a network failure, so it kept the bad answer and sent it again every time. Each new answer joined the same batch and was refused with it. The queue never emptied, and Next is only enabled when the queue is empty (`session.js:7`), so it stayed disabled. The network was fine; the app was stuck resending an answer the server would never accept.

**The fix (`server.js`):** The server now saves the answers whose question still exists and lists the others under `rejected`, instead of refusing the whole batch. A request that has no answers list at all still gets the error. Answers to a removed question are dropped, since there's nothing to save them against. Nothing in the app reads the new `rejected` list yet, so the learner isn't told.

**Checks:** I added two tests to `session.test.js` and confirmed both failed before the change:
- An answer to a removed question no longer blocks the answers after it.
- A good answer queued while offline is still saved when the same batch includes an answer to a removed question.

All 3 tests pass now, including the existing offline test.

**A separate problem I found but didn't fix:** If the server saves a batch but the reply is lost on the way back, the app sends the batch again and the server stores those answers a second time. Each answer has an `id`, so the server could skip ids it has already saved. Tell me if you want that added.
