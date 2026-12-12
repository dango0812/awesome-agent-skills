import type { Product } from '../data/products';

const LOW_STOCK_THRESHOLD = 5;

const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const countFormat = new Intl.NumberFormat('en-US');

type ProductTableProps = {
  products: readonly Product[];
  onDelete: (product: Product) => void;
  /** Lets the page move focus to a row's delete button after a delete or undo. */
  deleteButtonRef: (id: string, el: HTMLButtonElement | null) => void;
};

export function ProductTable({ products, onDelete, deleteButtonRef }: ProductTableProps) {
  return (
    <table className="w-full table-fixed text-sm">
      <caption className="sr-only">Products</caption>
      <thead className="border-b border-zinc-200 bg-zinc-50 text-start text-xs font-medium tracking-wide text-zinc-500 uppercase">
        <tr>
          <th scope="col" className="hidden w-24 px-4 py-3 text-start font-medium sm:table-cell">
            ID
          </th>
          <th scope="col" className="px-4 py-3 text-start font-medium">
            Name
          </th>
          <th scope="col" className="hidden w-28 px-4 py-3 text-end font-medium sm:table-cell">
            Price
          </th>
          <th scope="col" className="hidden w-36 px-4 py-3 text-end font-medium sm:table-cell">
            Stock
          </th>
          <th scope="col" className="w-14 px-2 py-3 sm:w-28 sm:px-4">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-100">
        {products.map((product) => (
          <tr key={product.id} className="align-middle hover:bg-zinc-50">
            <td className="hidden px-4 py-3 font-mono text-xs text-zinc-500 sm:table-cell">{product.id}</td>
            <th scope="row" className="px-4 py-3 text-start font-medium text-zinc-900">
              <span className="wrap-anywhere">{product.name}</span>
              {/* Narrow screens fold the ID, price and stock columns in under the name. */}
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-zinc-500 sm:hidden">
                <span className="font-mono">{product.id}</span>
                <span className="text-zinc-900 tabular-nums">{priceFormat.format(product.price)}</span>
                <StockLevel stock={product.stock} withLabel />
              </span>
            </th>
            <td className="hidden px-4 py-3 text-end text-zinc-900 tabular-nums sm:table-cell">
              {priceFormat.format(product.price)}
            </td>
            <td className="hidden px-4 py-3 text-end sm:table-cell">
              <StockLevel stock={product.stock} />
            </td>
            <td className="px-2 py-3 text-end sm:px-4">
              <button
                ref={(el) => deleteButtonRef(product.id, el)}
                type="button"
                onClick={() => onDelete(product)}
                className="inline-flex items-center gap-1.5 rounded-md p-2 text-zinc-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-600 sm:px-2.5 sm:py-1.5"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
                  <path
                    fillRule="evenodd"
                    d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="sr-only sm:not-sr-only">Delete</span>
                <span className="sr-only"> {product.name}</span>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** `withLabel` spells out "in stock" where there is no column header to explain the number. */
function StockLevel({ stock, withLabel = false }: { stock: number; withLabel?: boolean }) {
  if (stock === 0) {
    return (
      <span className="inline-flex rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 ring-1 ring-red-200 ring-inset">
        Out of stock
      </span>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center justify-end gap-x-2 gap-y-1">
      {stock <= LOW_STOCK_THRESHOLD && (
        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200 ring-inset">
          Low<span className="sr-only"> stock</span>
        </span>
      )}
      <span className="text-zinc-900 tabular-nums">
        {countFormat.format(stock)}
        {withLabel && <span className="text-zinc-500"> in stock</span>}
      </span>
    </span>
  );
}
