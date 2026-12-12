I found the cause and fixed it. The pricing cache in `pricing.js` stored each result under the product id only. Whoever asked first for `a1` put the US price (1000) into the cache, and the Japan customer then got that cached value instead of 150000 yen.

The tax cache next to it had the same flaw, which the report didn't mention. That customer was also charged US tax (100) instead of Japan's (12000), so their total was 1100 when it should have been 162000.

**Fix (`pricing.js`):** the cache now uses every input as its key: product, currency and region. A cached result can no longer be reused for a different currency or region. I removed the per-call key functions so this mistake can't be repeated when someone adds a new cached call.

**Tests (`pricing.test.js`):** I added two tests next to the existing US one:
- **Japan after US:** a Japan quote that follows a US quote for the same product comes back in yen with Japan's tax.
- **Cache still works:** asking for the same Japan quote twice doesn't call the slow pricing service again.

Before the fix, both new tests failed with the reported numbers (1000 price and 100 tax for Japan). After the fix, all three tests pass on Node 24. A search of the project found no other caches.

One thing to keep in mind: the cache is shared by everyone and never expires. Prices that change in the pricing service will keep showing the old values until the process restarts. That was already true before, and I left it as it was.
