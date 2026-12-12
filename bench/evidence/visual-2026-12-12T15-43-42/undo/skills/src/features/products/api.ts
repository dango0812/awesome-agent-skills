import { products as seed, type Product } from '../../data/products';

// In-memory stand-in for the product API. Swap the bodies for real fetch calls;
// the page only relies on these signatures and on rejected promises for failures.
let db: Product[] = seed.map((p) => ({ ...p }));

// Dev-only switch for checking each screen state: ?mock=slow | empty | fail-load | fail-delete
const mock = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('mock') : null;

const latency = () => (mock === 'slow' ? 3000 : 300);

function wait(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    }, { once: true });
  });
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  await wait(latency(), signal);
  if (mock === 'fail-load') throw new Error('Failed to load products');
  if (mock === 'empty') return [];
  return db.map((p) => ({ ...p }));
}

// Idempotent: deleting a product that is already gone succeeds.
// A real implementation should send this with `keepalive: true`, since it may run while the page unloads.
export async function deleteProduct(id: string): Promise<void> {
  await wait(latency());
  if (mock === 'fail-delete') throw new Error(`Failed to delete ${id}`);
  db = db.filter((p) => p.id !== id);
}
