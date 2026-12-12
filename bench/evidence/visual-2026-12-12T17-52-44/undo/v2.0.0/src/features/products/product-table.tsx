import type { Product } from '../../data/products';
import { Button } from '../../components/ui/button';
import { formatCount, formatPrice } from '../../lib/format';

type ProductTableProps = {
  products: Product[];
  onDelete: (product: Product) => void;
  /** Lets the page move focus to a row's delete button after a delete or an undo. */
  registerDeleteButton: (id: string, element: HTMLButtonElement | null) => void;
};

/**
 * On wide screens each attribute has its own column. Below `sm` the price and stock columns are
 * removed (display: none, so screen readers skip them too) and shown as a line under the name.
 */
export function ProductTable({ products, onDelete, registerDeleteButton }: ProductTableProps) {
  return (
    <div
      role="region"
      aria-labelledby="products-caption"
      tabIndex={0}
      className="relative overflow-x-auto rounded-lg border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <table className="w-full border-collapse text-left">
        <caption id="products-caption" className="sr-only">
          Products
        </caption>
        <thead className="border-b border-line text-xs font-semibold tracking-wide text-ink-muted uppercase">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Product
            </th>
            <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell">
              Price
            </th>
            <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell">
              Stock
            </th>
            <th scope="col" className="px-4 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <tr key={product.id}>
              <th scope="row" className="px-4 py-3 font-normal">
                <span className="block font-medium [overflow-wrap:anywhere]">{product.name}</span>
                <span className="mt-0.5 block font-mono text-sm text-ink-muted">{product.id}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm tabular-nums sm:hidden">
                  <span>{formatPrice(product.price)}</span>
                  <span aria-hidden="true" className="text-ink-muted">
                    ·
                  </span>
                  <StockStatus stock={product.stock} suffix=" in stock" />
                </span>
              </th>
              <td className="hidden px-4 py-3 text-right whitespace-nowrap tabular-nums sm:table-cell">
                {formatPrice(product.price)}
              </td>
              <td className="hidden px-4 py-3 text-right whitespace-nowrap tabular-nums sm:table-cell">
                <StockStatus stock={product.stock} />
              </td>
              <td className="py-2 ps-2 pe-3 text-right align-middle">
                <Button
                  ref={(element) => registerDeleteButton(product.id, element)}
                  variant="danger-ghost"
                  size="sm"
                  onClick={() => onDelete(product)}
                >
                  Delete<span className="sr-only"> {product.name}</span>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StockStatus({ stock, suffix = '' }: { stock: number; suffix?: string }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center rounded-md bg-danger-soft px-2 py-0.5 text-sm font-medium text-danger">
        Out of stock
      </span>
    );
  }
  return (
    <span>
      {formatCount(stock)}
      {suffix}
    </span>
  );
}
