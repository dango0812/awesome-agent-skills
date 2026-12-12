import { useEffect, useId, useMemo, useState } from 'react';
import { orders } from '../../data/orders';
import { StatusBadge } from '../../components/StatusBadge';
import { cn } from '../../lib/cn';
import { formatAmount, formatDate, formatDateTime } from './format';
import {
  DEFAULT_QUERY,
  ORDER_STATUSES,
  queryFromSearchParams,
  queryToSearchParams,
  runOrderQuery,
  type OrderQuery,
  type SortDir,
  type SortKey,
  type StatusFilter,
} from './query';

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: 'Newest first' },
  { value: 'orderedAt:asc', label: 'Oldest first' },
  { value: 'amount:desc', label: 'Amount: high to low' },
  { value: 'amount:asc', label: 'Amount: low to high' },
];

function useUrlQuery() {
  const [query, setQuery] = useState<OrderQuery>(() =>
    queryFromSearchParams(new URLSearchParams(window.location.search)),
  );

  useEffect(() => {
    const params = queryToSearchParams(query).toString();
    const url = `${window.location.pathname}${params ? `?${params}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', url);
  }, [query]);

  return [query, setQuery] as const;
}

export function OrdersPage() {
  const [query, setQuery] = useUrlQuery();
  const result = useMemo(() => runOrderQuery(orders, query), [query]);
  const searchId = useId();
  const sortId = useId();

  // A stale ?page= from a shared link can point past the end; keep the URL honest.
  useEffect(() => {
    if (result.page !== query.page) setQuery((q) => ({ ...q, page: result.page }));
  }, [result.page, query.page, setQuery]);

  // Any change to what's being listed sends you back to page 1.
  const update = (patch: Partial<Omit<OrderQuery, 'page'>>) =>
    setQuery((q) => ({ ...q, ...patch, page: 1 }));
  const goToPage = (page: number) => setQuery((q) => ({ ...q, page }));

  const toggleSort = (key: SortKey) =>
    update({
      sortKey: key,
      sortDir: query.sortKey === key && query.sortDir === 'desc' ? 'asc' : 'desc',
    });

  const hasFilters = query.status !== 'All' || query.search.trim() !== '';

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Orders</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {orders.length} orders in total
        </p>
      </header>

      {/* Toolbar */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor={searchId} className="mb-1 block text-sm font-medium text-zinc-700">
              Search
            </label>
            <div className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                id={searchId}
                type="search"
                value={query.search}
                onChange={(e) => update({ search: e.target.value })}
                placeholder="Order number or customer name"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pr-3 pl-9 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:h-10 sm:text-sm"
              />
            </div>
          </div>

          <div className="sm:w-56">
            <label htmlFor={sortId} className="mb-1 block text-sm font-medium text-zinc-700">
              Sort by
            </label>
            <select
              id={sortId}
              value={`${query.sortKey}:${query.sortDir}`}
              onChange={(e) => {
                const [sortKey, sortDir] = e.target.value.split(':') as [SortKey, SortDir];
                update({ sortKey, sortDir });
              }}
              className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:h-10 sm:text-sm"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <StatusFilterBar
          value={query.status}
          counts={result.statusCounts}
          onChange={(status) => update({ status })}
        />
      </div>

      <p aria-live="polite" className="mt-5 mb-3 text-sm text-zinc-500">
        {result.total === 0
          ? 'No matching orders'
          : `Showing ${result.rangeStart}–${result.rangeEnd} of ${result.total} ${
              result.total === 1 ? 'order' : 'orders'
            }`}
      </p>

      {result.total === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
          <p className="font-medium text-zinc-900">No orders match these filters</p>
          <p className="mt-1 text-sm text-zinc-500">
            Try a different order number, customer name or status.
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setQuery(DEFAULT_QUERY)}
              className="mt-4 inline-flex h-10 items-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Phones: card list */}
          <ul className="space-y-2 md:hidden">
            {result.rows.map((order) => (
              <li
                key={order.id}
                className="rounded-xl border border-zinc-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-medium text-zinc-900">{order.id}</p>
                    <p className="mt-0.5 truncate text-sm text-zinc-600">{order.customer}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="mt-3 flex items-end justify-between gap-3 border-t border-zinc-100 pt-3">
                  <time dateTime={order.orderedAt} className="text-sm text-zinc-500">
                    {formatDate(order.orderedAt)}
                  </time>
                  <p className="text-base font-semibold text-zinc-900 tabular-nums">
                    {formatAmount(order.amount)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Tablet & desktop: table */}
          <div className="hidden overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Orders</caption>
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium tracking-wide text-zinc-500 uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Order</th>
                  <th scope="col" className="px-4 py-3 font-medium">Customer</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <SortableHeader
                    label="Ordered"
                    sortKey="orderedAt"
                    query={query}
                    onSort={toggleSort}
                  />
                  <SortableHeader
                    label="Amount"
                    sortKey="amount"
                    query={query}
                    onSort={toggleSort}
                    align="right"
                  />
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {result.rows.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50/70">
                    <td className="px-4 py-3 font-mono font-medium whitespace-nowrap text-zinc-900">
                      {order.id}
                    </td>
                    <td className="px-4 py-3 text-zinc-700">{order.customer}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-zinc-600">
                      <time dateTime={order.orderedAt}>{formatDateTime(order.orderedAt)}</time>
                    </td>
                    <td className="px-4 py-3 text-right font-medium whitespace-nowrap text-zinc-900 tabular-nums">
                      {formatAmount(order.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
        </>
      )}
    </div>
  );
}

function StatusFilterBar({
  value,
  counts,
  onChange,
}: {
  value: StatusFilter;
  counts: Record<StatusFilter, number>;
  onChange: (status: StatusFilter) => void;
}) {
  const options: StatusFilter[] = ['All', ...ORDER_STATUSES];
  return (
    <div
      role="group"
      aria-label="Filter by status"
      // Scrolls sideways on narrow phones instead of wrapping into a tall block.
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {options.map((status) => {
        const active = status === value;
        return (
          <button
            key={status}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(status)}
            className={cn(
              'inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none',
              active
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50',
            )}
          >
            {status}
            <span
              className={cn(
                'rounded-full px-1.5 text-xs tabular-nums',
                active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500',
              )}
            >
              {counts[status]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SortableHeader({
  label,
  sortKey,
  query,
  onSort,
  align = 'left',
}: {
  label: string;
  sortKey: SortKey;
  query: OrderQuery;
  onSort: (key: SortKey) => void;
  align?: 'left' | 'right';
}) {
  const active = query.sortKey === sortKey;
  const dir = active ? query.sortDir : undefined;
  return (
    <th
      scope="col"
      aria-sort={dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : 'none'}
      className={cn('px-4 py-3 font-medium', align === 'right' && 'text-right')}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          '-mx-1 inline-flex items-center gap-1 rounded px-1 uppercase hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none',
          active && 'text-zinc-900',
        )}
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="currentColor"
          className={cn('size-3.5', !active && 'opacity-40')}
        >
          {dir === 'asc' ? (
            <path d="M8 4l4 5H4z" />
          ) : dir === 'desc' ? (
            <path d="M8 12L4 7h8z" />
          ) : (
            <path d="M8 2l3.5 4h-7zM8 14l-3.5-4h7z" />
          )}
        </svg>
      </button>
    </th>
  );
}

function pageWindow(page: number, pageCount: number): (number | 'gap')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  if (pageCount <= 1) return null;

  const go = (p: number) => {
    onChange(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navBtn =
    'inline-flex h-10 items-center rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none';

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-3">
      <button type="button" className={navBtn} disabled={page <= 1} onClick={() => go(page - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="ml-1">Previous</span>
      </button>

      <p className="text-sm text-zinc-600 sm:hidden">
        Page <span className="font-medium text-zinc-900">{page}</span> of {pageCount}
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {pageWindow(page, pageCount).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-400">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => go(p)}
                aria-current={p === page ? 'page' : undefined}
                aria-label={`Page ${p}`}
                className={cn(
                  'inline-flex size-10 items-center justify-center rounded-lg text-sm font-medium tabular-nums focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none',
                  p === page
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100',
                )}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={navBtn}
        disabled={page >= pageCount}
        onClick={() => go(page + 1)}
      >
        <span className="mr-1">Next</span>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}
