import { fetchPrice, fetchTax } from "./api.js";

// The pricing service is slow, so results are cached.
const cache = new Map();
function memo(name, fn, key) {
  return async (...args) => {
    const k = name + ":" + key(...args);
    if (cache.has(k)) return cache.get(k);
    const v = await fn(...args);
    cache.set(k, v);
    return v;
  };
}

// Keys must include every argument that changes the result, or one market's price leaks into another.
export const getPrice = memo("price", (id, currency) => fetchPrice(id, currency), (id, currency) => JSON.stringify([id, currency]));
export const getTax = memo("tax", (id, region) => fetchTax(id, region), (id, region) => JSON.stringify([id, region]));

export async function quote(id, currency, region) {
  const price = await getPrice(id, currency);
  const tax = await getTax(id, region);
  return { price, tax, total: price + tax };
}
