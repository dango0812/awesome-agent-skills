The cache was causing it. `pricing.js` stores results from the slow pricing service, but it built each cache key from the product id alone:

```js
memo("price", ..., (id) => id)   // key "price:a1" ignores the currency
memo("tax",   ..., (id) => id)   // key "tax:a1" ignores the region
```

When the US customer looked at a1, the cache saved `price:a1 = 1000` (USD) and `tax:a1 = 100` (US tax). The Japanese customer's request found those same keys and got the US numbers back: a price of 1000 and a total of 1100, instead of ¥150,000 + ¥12,000 = ¥162,000. Whichever market looked at a product first set the price for everyone until the process restarted.

**Fix** (`pricing.js:16-17`): the cache keys now include every input that changes the answer, so `id:currency` for prices and `id:region` for tax. Each market gets its own cached entry, and repeat lookups are still cached.

**Tests** (`pricing.test.js`): I added two tests.
- A US quote for a1 followed by a Japanese quote now returns the yen figures. This test failed before the fix with exactly the reported 1000/100 values.
- A repeated quote still comes from the cache and doesn't call the pricing service again.

All 3 tests pass.

The tax cache had the same flaw, so Japanese customers were also being charged US tax amounts after a US lookup. The fix covers that too.
