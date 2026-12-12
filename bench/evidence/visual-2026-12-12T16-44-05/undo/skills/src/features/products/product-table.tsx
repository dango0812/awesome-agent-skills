import type { Product } from '../../data/products';
import { formatNumber } from '../../lib/format';

export const LOW_STOCK_THRESHOLD = 5;

type ProductTableProps = {
  products: readonly Product[];
  onDeleteRequest: (product: Product) => void;
};

function StockStatus({ stock }: { stock: number }) {
  if (stock <= 0) {
    return <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 ring-1 ring-red-200">품절</span>;
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return (
      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
        재고 부족
      </span>
    );
  }
  return (
    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
      판매중
    </span>
  );
}

export function ProductTable({ products, onDeleteRequest }: ProductTableProps) {
  return (
    <div
      role="region"
      aria-labelledby="product-table-caption"
      tabIndex={0}
      className="relative overflow-x-auto rounded-lg border border-zinc-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
    >
      <table className="w-full min-w-[40rem] text-left text-sm">
        <caption id="product-table-caption" className="sr-only">
          상품 목록
        </caption>
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-3 whitespace-nowrap">
              상품코드
            </th>
            <th scope="col" className="px-4 py-3">
              상품명
            </th>
            <th scope="col" className="px-4 py-3 text-right whitespace-nowrap">
              판매가(원)
            </th>
            <th scope="col" className="px-4 py-3 text-right whitespace-nowrap">
              재고(개)
            </th>
            <th scope="col" className="px-4 py-3 whitespace-nowrap">
              상태
            </th>
            <th scope="col" className="sticky right-0 bg-zinc-50 px-4 py-3 text-right">
              <span className="sr-only">관리</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {products.map((product) => (
            <tr key={product.id} className="group hover:bg-zinc-50">
              <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-zinc-500">{product.id}</td>
              <th scope="row" className="px-4 py-3 font-medium break-words text-zinc-900">
                {product.name}
              </th>
              <td className="px-4 py-3 text-right tabular-nums">{formatNumber(product.price)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatNumber(product.stock)}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <StockStatus stock={product.stock} />
              </td>
              <td className="sticky right-0 bg-white px-4 py-3 text-right group-hover:bg-zinc-50">
                <button
                  type="button"
                  data-delete-for={product.id}
                  onClick={() => onDeleteRequest(product)}
                  aria-label={`${product.name} 삭제`}
                  className="rounded-md px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
