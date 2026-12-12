import type { Product } from '../../data/products';
import { formatNumber } from './format-number';

type ProductTableProps = {
  products: readonly Product[];
  onDeleteRequest: (product: Product, trigger: HTMLButtonElement) => void;
};

export function ProductTable({ products, onDeleteRequest }: ProductTableProps) {
  return (
    <div
      className="overflow-x-auto rounded-lg border border-line bg-surface"
      role="region"
      aria-labelledby="product-table-caption"
      tabIndex={0}
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption id="product-table-caption" className="sr-only">
          상품 목록
        </caption>
        <thead className="bg-subtle text-muted">
          <tr>
            {/* 좁은 화면에서는 상품 코드를 상품명 아래에 붙여 보여 준다 */}
            <th scope="col" className="hidden px-4 py-3 text-left font-medium whitespace-nowrap sm:table-cell">
              상품 코드
            </th>
            <th scope="col" className="w-full px-3 py-3 text-left font-medium sm:px-4">
              상품명
            </th>
            <th scope="col" className="px-3 py-3 text-right font-medium whitespace-nowrap sm:px-4">
              가격(원)
            </th>
            <th scope="col" className="px-3 py-3 text-right font-medium whitespace-nowrap sm:px-4">
              재고
            </th>
            <th scope="col" className="px-3 py-3 text-right font-medium sm:px-4">
              <span className="sr-only">관리</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="hidden px-4 py-3 whitespace-nowrap text-muted tabular-nums sm:table-cell">{product.id}</td>
              <th scope="row" className="px-3 py-3 text-left font-medium [overflow-wrap:anywhere] sm:px-4">
                {product.name}
                <span className="mt-0.5 block text-xs font-normal text-muted tabular-nums sm:hidden">{product.id}</span>
              </th>
              <td className="px-3 py-3 text-right whitespace-nowrap tabular-nums sm:px-4">{formatNumber(product.price)}</td>
              <td className="px-3 py-3 text-right whitespace-nowrap tabular-nums sm:px-4">
                {product.stock === 0 ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="rounded-sm bg-danger-soft px-1.5 py-0.5 text-xs font-medium text-danger">품절</span>
                    0
                  </span>
                ) : (
                  formatNumber(product.stock)
                )}
              </td>
              <td className="py-2 pr-2 pl-1 text-right sm:pr-3">
                <button
                  type="button"
                  data-product-delete={product.id}
                  aria-label={`${product.name} 삭제`}
                  onClick={(event) => onDeleteRequest(product, event.currentTarget)}
                  className="inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium whitespace-nowrap text-danger transition-colors hover:bg-danger-soft"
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
