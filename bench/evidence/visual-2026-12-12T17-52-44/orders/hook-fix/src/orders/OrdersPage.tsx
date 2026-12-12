import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { clsx } from 'clsx';
import type { Order, OrderStatus } from '../data/orders';
import { StatusBadge } from './StatusBadge';
import {
  ORDER_STATUSES,
  matchesSearch,
  parseQuery,
  runQuery,
  serializeQuery,
  type OrderQuery,
  type SortDir,
  type SortKey,
} from './query';

const UI_LOCALE = 'en-US';
const CURRENCY = 'KRW';

const amountFormat = new Intl.NumberFormat(UI_LOCALE, { style: 'currency', currency: CURRENCY });
const dateFormat = new Intl.DateTimeFormat(UI_LOCALE, { dateStyle: 'medium' });
const timeFormat = new Intl.DateTimeFormat(UI_LOCALE, { timeStyle: 'short' });
const fullFormat = new Intl.DateTimeFormat(UI_LOCALE, { dateStyle: 'full', timeStyle: 'long' });
const timeZoneLabel =
  new Intl.DateTimeFormat(UI_LOCALE, { timeZoneName: 'short' }).formatToParts(new Date()).find((p) => p.type === 'timeZoneName')
    ?.value ?? '';

const SORT_OPTIONS: { value: `${SortKey}-${SortDir}`; label: string }[] = [
  { value: 'date-desc', label: 'Newest first' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'amount-desc', label: 'Amount: high to low' },
  { value: 'amount-asc', label: 'Amount: low to high' },
];

function plural(n: number, one: string, many: string) {
  return `${n.toLocaleString(UI_LOCALE)} ${n === 1 ? one : many}`;
}

/** Keeps the query in the address bar so reload, back and shared links restore the same view. */
function useUrlQuery() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));

  useEffect(() => {
    const onPop = () => setQuery(parseQuery(window.location.search));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Typing replaces the history entry; discrete choices push one so Back undoes them.
  const update = (patch: Partial<OrderQuery>, mode: 'push' | 'replace' = 'push') => {
    const next = { ...query, ...patch };
    const url = `${window.location.pathname}${serializeQuery(next)}${window.location.hash}`;
    if (mode === 'push') window.history.pushState(null, '', url);
    else window.history.replaceState(null, '', url);
    setQuery(next);
  };

  return [query, update] as const;
}

export function OrdersPage({ orders }: { orders: Order[] }) {
  const [query, update] = useUrlQuery();
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const searchId = useId();
  const statusId = useId();
  const sortId = useId();

  const statusCounts = useMemo(() => {
    const counts = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<OrderStatus, number>;
    let all = 0;
    for (const o of orders) {
      if (!matchesSearch(o, query.q)) continue;
      counts[o.status] += 1;
      all += 1;
    }
    return { ...counts, all };
  }, [orders, query.q]);

  const result = useMemo(() => runQuery(orders, query), [orders, query]);

  const hasFilters = query.q.trim() !== '' || query.status !== 'all';

  const setSort = (sort: SortKey, dir: SortDir) => update({ sort, dir, page: 1 });
  const toggleSort = (key: SortKey) =>
    setSort(key, query.sort === key ? (query.dir === 'desc' ? 'asc' : 'desc') : 'desc');

  const goToPage = (page: number) => {
    update({ page });
    const heading = resultsHeadingRef.current;
    if (heading) {
      heading.focus({ preventScroll: true });
      if (heading.getBoundingClientRect().top < 0) heading.scrollIntoView({ block: 'start' });
    }
  };

  const clearFilters = () => update({ q: '', status: 'all', page: 1 });

  const first = result.total === 0 ? 0 : result.start + 1;
  const last = result.start + result.items.length;

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
          <p className="mt-1 text-sm text-zinc-600">{plural(orders.length, 'order', 'orders')} in total</p>
        </header>

        <section aria-labelledby="results-heading" className="rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 gap-3 border-b border-zinc-200 p-4 min-[400px]:grid-cols-2 md:grid-cols-[minmax(0,1fr)_12rem_13rem]">
            <div className="min-[400px]:col-span-2 md:col-span-1">
              <label htmlFor={searchId} className="mb-1 block text-xs font-medium text-zinc-700">
                Search
              </label>
              <div className="relative">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-zinc-400"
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
                  value={query.q}
                  onChange={(e) => update({ q: e.target.value, page: 1 }, 'replace')}
                  placeholder="Order no. or customer"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  className="h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white ps-9 pe-3 text-base placeholder:text-zinc-500 focus:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 md:h-10 md:text-sm"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label htmlFor={statusId} className="mb-1 block text-xs font-medium text-zinc-700">
                Status
              </label>
              <select
                id={statusId}
                value={query.status}
                onChange={(e) => update({ status: e.target.value as OrderQuery['status'], page: 1 })}
                className="h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 text-base focus:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 md:h-10 md:text-sm"
              >
                <option value="all">All statuses ({statusCounts.all})</option>
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s} ({statusCounts[s]})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor={sortId} className="mb-1 block text-xs font-medium text-zinc-700">
                Sort by
              </label>
              <select
                id={sortId}
                value={`${query.sort}-${query.dir}`}
                onChange={(e) => {
                  const [sort, dir] = e.target.value.split('-') as [SortKey, SortDir];
                  setSort(sort, dir);
                }}
                className="h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 text-base focus:border-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 md:h-10 md:text-sm"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
            <h2
              id="results-heading"
              ref={resultsHeadingRef}
              tabIndex={-1}
              className="text-sm text-zinc-600 focus:outline-none"
              aria-live="polite"
            >
              {result.total === 0
                ? 'No matching orders'
                : hasFilters
                  ? `${plural(result.total, 'order matches', 'orders match')} · showing ${first}–${last}`
                  : `Showing ${first}–${last} of ${plural(result.total, 'order', 'orders')}`}
            </h2>
            {hasFilters && result.total > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                Clear filters
              </button>
            )}
          </div>

          {result.total === 0 ? (
            <EmptyState hasOrders={orders.length > 0} hasFilters={hasFilters} onClear={clearFilters} />
          ) : (
            <>
              <OrderCardList items={result.items} />
              <OrderTable items={result.items} sort={query.sort} dir={query.dir} onSort={toggleSort} />
            </>
          )}

          {result.pageCount > 1 && (
            <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
          )}
        </section>
      </div>
    </div>
  );
}

function OrderDate({ iso, stacked }: { iso: string; stacked?: boolean }) {
  const d = new Date(iso);
  return (
    <time dateTime={iso} title={fullFormat.format(d)} className={clsx(stacked ? 'flex flex-col' : 'whitespace-nowrap')}>
      <span>{dateFormat.format(d)}</span>
      <span className="text-zinc-500">
        {stacked ? '' : ' · '}
        {timeFormat.format(d)}
      </span>
    </time>
  );
}

function OrderCardList({ items }: { items: Order[] }) {
  return (
    <ul className="divide-y divide-zinc-200 border-t border-zinc-200 md:hidden">
      {items.map((o) => (
        <li key={o.id} className="px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-sm font-medium">{o.id}</p>
              <p className="mt-0.5 text-sm text-zinc-700 [overflow-wrap:anywhere]">{o.customer}</p>
            </div>
            <StatusBadge status={o.status} className="shrink-0" />
          </div>
          <div className="mt-2 flex items-end justify-between gap-3 text-sm">
            <span className="text-zinc-600">
              <OrderDate iso={o.orderedAt} />
            </span>
            <span className="shrink-0 font-medium tabular-nums">{amountFormat.format(o.amount)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function SortHeader({
  label,
  column,
  sort,
  dir,
  onSort,
  align = 'start',
}: {
  label: string;
  column: SortKey;
  sort: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  align?: 'start' | 'end';
}) {
  const active = sort === column;
  return (
    <th
      scope="col"
      aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
      className={clsx('px-4 py-3 font-medium', align === 'end' ? 'text-end' : 'text-start')}
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className={clsx(
          'inline-flex items-center gap-1 rounded hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900',
          active && 'text-zinc-900',
          align === 'end' && 'flex-row-reverse',
        )}
      >
        {label}
        <span aria-hidden="true" className={clsx('text-xs', !active && 'text-zinc-400')}>
          {active ? (dir === 'asc' ? '▲' : '▼') : '↕'}
        </span>
      </button>
    </th>
  );
}

function OrderTable({
  items,
  sort,
  dir,
  onSort,
}: {
  items: Order[];
  sort: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  return (
    <div className="hidden overflow-x-auto border-t border-zinc-200 md:block" role="region" aria-labelledby="orders-caption" tabIndex={0}>
      <table className="w-full text-sm">
        <caption id="orders-caption" className="sr-only">
          Orders, sorted by {sort === 'date' ? 'order date' : 'amount'}, {dir === 'asc' ? 'ascending' : 'descending'}
        </caption>
        <thead className="bg-zinc-50 text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              Order
            </th>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              Customer
            </th>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              Status
            </th>
            <SortHeader
              label={`Ordered${timeZoneLabel ? ` (${timeZoneLabel})` : ''}`}
              column="date"
              sort={sort}
              dir={dir}
              onSort={onSort}
            />
            <SortHeader label={`Amount (${CURRENCY})`} column="amount" sort={sort} dir={dir} onSort={onSort} align="end" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {items.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50">
              <th scope="row" className="whitespace-nowrap px-4 py-3 text-start font-mono font-medium">
                {o.id}
              </th>
              <td className="max-w-64 px-4 py-3 [overflow-wrap:anywhere]">{o.customer}</td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="px-4 py-3 text-zinc-700">
                <OrderDate iso={o.orderedAt} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-end font-medium tabular-nums">{amountFormat.format(o.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState({ hasOrders, hasFilters, onClear }: { hasOrders: boolean; hasFilters: boolean; onClear: () => void }) {
  return (
    <div className="border-t border-zinc-200 px-4 py-12 text-center">
      <p className="font-medium">{hasOrders ? 'No orders match these filters' : 'No orders yet'}</p>
      <p className="mt-1 text-sm text-zinc-600">
        {hasOrders ? 'Check the spelling, or try another status.' : 'New orders will appear here as customers place them.'}
      </p>
      {hasOrders && hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

/** Page numbers with gaps once there are too many to show: 1 … 4 5 6 … 12 */
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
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

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (page: number) => void }) {
  const btn =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-2 border-t border-zinc-200 px-4 py-3">
      <button type="button" className={clsx(btn, 'border-zinc-300 bg-white hover:bg-zinc-50')} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">←</span>
        <span className="ms-1">Previous</span>
      </button>

      <p className="text-sm text-zinc-600 sm:hidden">
        Page {page} of {pageCount}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-500">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => onChange(p)}
                aria-current={p === page ? 'page' : undefined}
                aria-label={`Page ${p}`}
                className={clsx(
                  btn,
                  'tabular-nums',
                  p === page ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-transparent hover:bg-zinc-100',
                )}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className={clsx(btn, 'border-zinc-300 bg-white hover:bg-zinc-50')}
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
      >
        <span className="me-1">Next</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
