The cache was the problem. In `pricing.js`, `getPrice` and `getTax` cached results by product id alone, so currency and region were left out of the key. When the US customer looked at `a1`, the cache stored `price:a1 = 1000` (USD), and the Japanese customer's quote got that stored value. Tax had the same bug: they would also have been charged the US tax of 100 instead of ¥12,000.

**Fix:** in `pricing.js:16-17`, the price cache key now includes the currency and the tax cache key includes the region. The key is built with `JSON.stringify` so different arguments can't produce the same key.

**Tests:** I added two to `pricing.test.js`:
- A US quote followed by a JP quote for `a1` now returns ¥150,000 + ¥12,000 = ¥162,000.
- Asking for the same quote again doesn't call the pricing service a second time, so the cache still works.

All 3 tests pass.

The cache lives in memory, so any server already running may still hold wrong entries until it's restarted with the fix.
