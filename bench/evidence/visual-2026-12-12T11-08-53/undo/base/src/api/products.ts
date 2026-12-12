import { products as seed, type Product } from '../data/products';

// 백엔드가 붙기 전까지 쓰는 인메모리 목 API. 시그니처는 실제 fetch 기반 구현으로 그대로 교체할 수 있게 맞춰 둔다.
let db: Product[] = structuredClone(seed);

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  await delay(400, signal);
  return structuredClone(db);
}

/** 이미 없는 상품이면 성공으로 취급한다(멱등). */
export async function deleteProduct(id: string): Promise<void> {
  await delay(300);
  db = db.filter((p) => p.id !== id);
}
