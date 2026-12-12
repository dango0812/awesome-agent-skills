import { useId, useMemo, useRef } from 'react';
import { orders, type OrderStatus } from '../../data/orders';
import { StatusBadge } from './StatusBadge';
import { ORDER_STATUSES, applyQuery, DEFAULT_QUERY, type SortDir, type SortKey } from './orderQuery';
import { useOrderQuery } from './useOrderQuery';

const LOCALE = 'en-US';
const money = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'KRW' });
const dateTime = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeStyle: 'short' });
const count = new Intl.NumberFormat(LOCALE);

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: 'Newest first' },
  { value: 'orderedAt:asc', label: 'Oldest first' },
  { value: 'amount:desc', label: 'Amount: high to low' },
  { value: 'amount:asc', label: 'Amount: low to high' },
];

const plural = (n: number, one: string, many: string) => `${count.format(n)} ${n === 1 ? one : many}`;

export function OrdersPage() {
  const [query, update] = useOrderQuery();
  const result = useMemo(() => applyQuery(orders, query), [query]);
  const resultsRef = useRef<HTMLElement>(null);
  const searchId = useId();
  const sortId = useId();
  const captionId = useId();

  const hasFilters = query.status !== 'all' || query.q.trim() !== '';
  const first = result.total === 0 ? 0 : result.start + 1;
  const last = result.start + result.rows.length;
  const summary =
    result.total === 0 ? 'No orders found' : `Showing ${first}–${last} of ${plural(result.total, 'order', 'orders')}`;

  const goToPage = (page: number) => {
    update({ page });
    // Bring the top of the list back into view when paging from the bottom on a phone.
    const el = resultsRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const toggleSort = (key: SortKey) =>
    update({ sort: key, dir: query.sort === key && query.dir === 'desc' ? 'asc' : 'desc', page: 1 });

  const ariaSort = (key: SortKey) =>
    query.sort === key ? (query.dir === 'asc' ? 'ascending' : 'descending') : 'none';

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Orders</h1>
        <p className="mt-1 text-sm text-zinc-600">{plural(orders.length, 'order', 'orders')} in total</p>
      </header>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <label htmlFor={searchId} className="mb-1 block text-sm font-medium text-zinc-700">
              Search
            </label>
            <input
              id={searchId}
              type="search"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              placeholder="Order number or customer name"
              value={query.q}
              onChange={(e) => update({ q: e.target.value, page: 1 }, { replace: true })}
              className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 sm:text-sm"
            />
          </div>
          <div className="md:hidden">
            <label htmlFor={sortId} className="mb-1 block text-sm font-medium text-zinc-700">
              Sort
            </label>
            <select
              id={sortId}
              value={`${query.sort}:${query.dir}`}
              onChange={(e) => {
                const [sort, dir] = e.target.value.split(':') as [SortKey, SortDir];
                update({ sort, dir, page: 1 });
              }}
              className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 sm:w-56 sm:text-sm"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {(['all', ...ORDER_STATUSES] as const).map((s: OrderStatus | 'all') => {
            const active = query.status === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => update({ status: s, page: 1 })}
                className={
                  'inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ' +
                  (active
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50')
                }
              >
                {s === 'all' ? 'All' : s}
                <span className={'tabular-nums ' + (active ? 'text-zinc-300' : 'text-zinc-500')}>
                  {count.format(result.counts[s])}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <section ref={resultsRef} aria-labelledby={captionId} className="mt-6 scroll-mt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p id={captionId} role="status" className="text-sm text-zinc-600 tabular-nums">
            {summary}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => update({ ...DEFAULT_QUERY, sort: query.sort, dir: query.dir })}
              className="shrink-0 rounded text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Clear filters
            </button>
          )}
        </div>

        {result.total === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
            <p className="font-medium text-zinc-900">No orders match these filters</p>
            <p className="mt-1 text-sm text-zinc-600">
              {query.q.trim() ? (
                <>
                  Nothing found for “<span className="[overflow-wrap:anywhere]">{query.q.trim()}</span>”
                  {query.status !== 'all' && <> with status {query.status}</>}.
                </>
              ) : (
                <>There are no {query.status} orders.</>
              )}
            </p>
          </div>
        ) : (
          <>
            {/* Phones: one card per order. */}
            <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white md:hidden">
              {result.rows.map((o) => (
                <li key={o.id} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-medium text-zinc-900">{o.id}</span>
                    <StatusBadge status={o.status} />
                  </div>
                  <p className="mt-1 text-sm text-zinc-800 [overflow-wrap:anywhere]">{o.customer}</p>
                  <div className="mt-1 flex items-baseline justify-between gap-3 text-sm">
                    <time dateTime={o.orderedAt} className="text-zinc-600">
                      {dateTime.format(new Date(o.orderedAt))}
                    </time>
                    <span className="font-medium text-zinc-900 tabular-nums">{money.format(o.amount)}</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Tablets and up: a sortable table. */}
            <div
              tabIndex={0}
              role="region"
              aria-label="Orders table"
              className="hidden overflow-x-auto rounded-xl border border-zinc-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:block"
            >
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Orders, {summary.toLowerCase()}</caption>
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase tracking-wide text-zinc-600">
                  <tr>
                    <th scope="col" className="px-4 py-3">Order</th>
                    <th scope="col" className="px-4 py-3">Customer</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                    <th scope="col" aria-sort={ariaSort('orderedAt')} className="px-4 py-3">
                      <SortButton label="Ordered" active={query.sort === 'orderedAt'} dir={query.dir} onClick={() => toggleSort('orderedAt')} />
                    </th>
                    <th scope="col" aria-sort={ariaSort('amount')} className="px-4 py-3 text-right">
                      <SortButton label="Amount" active={query.sort === 'amount'} dir={query.dir} onClick={() => toggleSort('amount')} />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {result.rows.map((o) => (
                    <tr key={o.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 font-mono font-medium whitespace-nowrap text-zinc-900">{o.id}</td>
                      <td className="max-w-64 px-4 py-3 text-zinc-800 [overflow-wrap:anywhere]">{o.customer}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={o.status} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-zinc-600">
                        <time dateTime={o.orderedAt}>{dateTime.format(new Date(o.orderedAt))}</time>
                      </td>
                      <td className="px-4 py-3 text-right font-medium whitespace-nowrap text-zinc-900 tabular-nums">
                        {money.format(o.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {result.pageCount > 1 && (
              <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
            )}
          </>
        )}
      </section>
    </div>
  );
}

function SortButton({ label, active, dir, onClick }: { label: string; active: boolean; dir: SortDir; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        'inline-flex items-center gap-1 rounded uppercase tracking-wide hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ' +
        (active ? 'text-zinc-900' : '')
      }
    >
      {label}
      <svg aria-hidden="true" viewBox="0 0 12 12" className={'size-3 shrink-0 ' + (active ? 'opacity-100' : 'opacity-40')}>
        {active && dir === 'asc' ? (
          <path d="M6 3l3.5 5h-7z" fill="currentColor" />
        ) : active ? (
          <path d="M6 9L2.5 4h7z" fill="currentColor" />
        ) : (
          <path d="M6 1.5l3 4H3zM6 10.5l-3-4h6z" fill="currentColor" />
        )}
      </svg>
    </button>
  );
}

// Page numbers with gaps: 1 … 4 5 6 … 12
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const items: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push('gap');
    items.push(p);
  });
  return items;
}

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (page: number) => void }) {
  const base =
    'inline-flex h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-40';
  const idle = 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50';

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-2">
      <button type="button" className={`${base} ${idle}`} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">←</span>
        <span className="ml-1">Previous</span>
      </button>

      <p className="text-sm text-zinc-600 tabular-nums sm:hidden">
        Page {page} of {pageCount}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((item, i) =>
          item === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-500">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Page ${item}`}
                onClick={() => onChange(item)}
                className={`${base} ${item === page ? 'border-zinc-900 bg-zinc-900 text-white' : idle}`}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ul>

      <button type="button" className={`${base} ${idle}`} disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
        <span className="mr-1">Next</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
