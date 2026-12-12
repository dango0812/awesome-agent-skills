import type { Product } from '../../data/products';
import { formatNumber } from '../../lib/format';

type ProductTableProps = {
  products: Product[];
  onDelete: (product: Product) => void;
  // Lets the page move focus to a row's delete button after rows come and go.
  deleteButtonRef: (id: string, element: HTMLButtonElement | null) => void;
};

const th = 'px-2 py-3 text-xs sm:px-4 font-semibold text-slate-600 whitespace-nowrap';
const td = 'px-2 py-3 align-middle sm:px-4';

export function ProductTable({ products, onDelete, deleteButtonRef }: ProductTableProps) {
  return (
    // Its own scroll area, so a narrow screen scrolls the table and never the page.
    // `relative` keeps the absolutely positioned sr-only text inside that area.
    <div role="region" aria-labelledby="product-table-caption" tabIndex={0} className="relative overflow-x-auto focus-visible:outline-2 focus-visible:outline-sky-600">
      <table className="w-full border-collapse text-sm">
        <caption id="product-table-caption" className="sr-only">
          상품 목록
        </caption>
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th scope="col" className={`${th} hidden text-left sm:table-cell`}>상품 코드</th>
            <th scope="col" className={`${th} text-left`}>상품명</th>
            <th scope="col" className={`${th} text-right`}>가격(원)</th>
            <th scope="col" className={`${th} text-right`}>재고(개)</th>
            <th scope="col" className={`${th} text-right`}>
              <span className="sr-only">관리</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50">
              <td className={`${td} hidden font-mono text-xs text-slate-500 whitespace-nowrap sm:table-cell`}>{product.id}</td>
              <th scope="row" className={`${td} text-left font-medium text-slate-900 [overflow-wrap:anywhere]`}>
                {product.name}
                {/* On narrow screens the code column is hidden, so the code sits under the name. */}
                <span className="mt-0.5 block font-mono text-xs font-normal text-slate-500 sm:hidden">{product.id}</span>
              </th>
              <td className={`${td} text-right tabular-nums text-slate-900 whitespace-nowrap`}>{formatNumber(product.price)}</td>
              <td className={`${td} text-right tabular-nums whitespace-nowrap`}>
                {product.stock === 0 ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="rounded bg-red-50 px-1.5 py-0.5 text-xs font-medium text-red-700">품절</span>
                    <span className="text-slate-900">0</span>
                  </span>
                ) : (
                  <span className="text-slate-900">{formatNumber(product.stock)}</span>
                )}
              </td>
              <td className={`${td} text-right`}>
                <button
                  ref={(el) => deleteButtonRef(product.id, el)}
                  type="button"
                  aria-label={`${product.name} 삭제`}
                  onClick={() => onDelete(product)}
                  className="min-h-9 rounded-md px-2.5 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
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

export function ProductTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="skeleton-delayed divide-y divide-slate-100" aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-6 px-4 py-4">
          <div className="h-3 w-12 rounded bg-slate-200" />
          <div className="h-3 flex-1 rounded bg-slate-200" />
          <div className="h-3 w-16 rounded bg-slate-200" />
          <div className="h-3 w-10 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}
