import { fetchPrice, fetchTax } from "./api.js";

// The pricing service is slow, so results are cached.
const cache = new Map();
// The key is every argument, so no caller can leave out one the result depends on.
function memo(name, fn) {
  return async (...args) => {
    const k = name + ":" + JSON.stringify(args);
    if (cache.has(k)) return cache.get(k);
    const v = await fn(...args);
    cache.set(k, v);
    return v;
  };
}

export const getPrice = memo("price", (id, currency) => fetchPrice(id, currency));
export const getTax = memo("tax", (id, region) => fetchTax(id, region));

export async function quote(id, currency, region) {
  const price = await getPrice(id, currency);
  const tax = await getTax(id, region);
  return { price, tax, total: price + tax };
}
