The Japanese customer got the US price because of a caching bug in `pricing.js`. Prices and taxes are cached, but the cache key was built from the product id alone, so currency and region were left out. When the US customer looked at `a1`, the USD price of 1000 was stored under `price:a1`. The Japanese customer's request then found that entry and got it back instead of ¥150,000.

Tax had the same bug. The Japanese quote also got the US tax of 100 instead of ¥12,000, so its total came out as 1100, which is a US-dollar figure.

**Fix** (`pricing.js:15-16`): the cache keys now include the currency for prices and the region for taxes:
```js
export const getPrice = memo("price", ..., (id, currency) => id + ":" + currency);
export const getTax   = memo("tax",   ..., (id, region)   => id + ":" + region);
```

I added two tests to `pricing.test.js`. One checks that a Japanese quote made right after a US quote comes back as ¥150,000 + ¥12,000 = ¥162,000. The other checks that repeat quotes still come from the cache and don't call the pricing service again. All 3 tests pass.

The cache lives in memory, so a running server can still hold wrong entries from before the fix. Restarting it after you deploy clears them.
