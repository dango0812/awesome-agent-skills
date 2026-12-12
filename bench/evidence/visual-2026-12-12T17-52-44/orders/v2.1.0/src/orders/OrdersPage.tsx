import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { orders, type Order, type OrderStatus } from '../data/orders';
import { StatusBadge } from './StatusBadge';
import {
  PAGE_SIZE,
  STATUSES,
  pageWindow,
  parseQuery,
  runQuery,
  toSearch,
  type OrderQuery,
  type SortDir,
  type SortKey,
} from './query';

// Amounts in the data are whole won; dates are shown in the shop's time zone so every admin sees the same day.
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'KRW' });
const dateTime = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Seoul',
});
const TZ_LABEL = 'KST';

/** Keeps the view in the address bar so reload, back and shared links restore it. */
function useUrlQuery() {
  const [query, setQuery] = useState(() => parseQuery(window.location.search));

  useEffect(() => {
    const onPop = () => setQuery(parseQuery(window.location.search));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const update = useCallback((patch: Partial<OrderQuery>, { replace = false } = {}) => {
    setQuery((prev) => {
      const next = { ...prev, ...patch };
      const url = window.location.pathname + toSearch(next) + window.location.hash;
      // Typing replaces the entry so back does not step through every keystroke.
      if (replace) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
      return next;
    });
  }, []);

  return [query, update] as const;
}

export function OrdersPage() {
  const [query, update] = useUrlQuery();
  const result = useMemo(() => runQuery(orders, query), [query]);
  const resultsRef = useRef<HTMLElement>(null);
  const searchId = useId();
  const statusId = useId();
  const sortId = useId();

  const filtersActive = query.status !== 'all' || query.q.trim() !== '';
  const first = result.total === 0 ? 0 : (result.page - 1) * PAGE_SIZE + 1;
  const last = (result.page - 1) * PAGE_SIZE + result.rows.length;

  const goToPage = (page: number) => {
    update({ page });
    const el = resultsRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  };

  const setSort = (sort: SortKey, dir: SortDir) => update({ sort, dir, page: 1 });
  const toggleSort = (key: SortKey) =>
    setSort(key, query.sort === key ? (query.dir === 'desc' ? 'asc' : 'desc') : 'desc');
  const clearFilters = () => update({ status: 'all', q: '', page: 1 });

  return (
    <main lang="en" className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Orders</h1>
        <p className="mt-1 text-sm text-zinc-600">{orders.length} orders in total</p>
      </header>

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <label htmlFor={searchId} className="mb-1 block text-sm font-medium text-zinc-700">
            Search
          </label>
          <input
            id={searchId}
            type="search"
            value={query.q}
            onChange={(e) => update({ q: e.target.value, page: 1 }, { replace: true })}
            placeholder="Order number or customer name"
            autoComplete="off"
            spellCheck={false}
            className="h-10 w-full min-w-0 rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-900 focus:outline-2 focus:outline-offset-0 focus:outline-zinc-900 sm:text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          <div>
            <label htmlFor={statusId} className="mb-1 block text-sm font-medium text-zinc-700">
              Status
            </label>
            <select
              id={statusId}
              value={query.status}
              onChange={(e) => update({ status: e.target.value as OrderStatus | 'all', page: 1 })}
              className={selectClass}
            >
              <option value="all">All ({result.statusCounts.all})</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s} ({result.statusCounts[s]})
                </option>
              ))}
            </select>
          </div>

          {/* Column headers sort the table on wider screens; the card list needs its own control. */}
          <div className="md:hidden">
            <label htmlFor={sortId} className="mb-1 block text-sm font-medium text-zinc-700">
              Sort by
            </label>
            <select
              id={sortId}
              value={`${query.sort}-${query.dir}`}
              onChange={(e) => {
                const [sort, dir] = e.target.value.split('-') as [SortKey, SortDir];
                setSort(sort, dir);
              }}
              className={selectClass}
            >
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
          </div>
        </div>
      </div>

      <section ref={resultsRef} aria-labelledby="results-heading" className="mt-5 scroll-mt-4">
        <h2 id="results-heading" className="sr-only">
          Results
        </h2>
        <div className="mb-2 flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p role="status" className="text-sm text-zinc-600">
            {result.total === 0
              ? 'No matching orders'
              : `Showing ${first}–${last} of ${result.total} ${result.total === 1 ? 'order' : 'orders'}`}
          </p>
          {filtersActive && result.total > 0 && (
            <button type="button" onClick={clearFilters} className={linkButtonClass}>
              Clear filters
            </button>
          )}
        </div>

        {result.total === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-4 py-12 text-center">
            <p className="font-medium text-zinc-900">No orders match these filters</p>
            <p className="mt-1 text-sm text-zinc-600 [overflow-wrap:anywhere]">
              {query.q.trim() ? <>Nothing found for “{query.q.trim()}”</> : 'Nothing found'}
              {query.status !== 'all' && <> with status {query.status}</>}.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 h-10 rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <OrderTable rows={result.rows} sort={query.sort} dir={query.dir} onSort={toggleSort} />
            <OrderCards rows={result.rows} />
          </>
        )}

        {result.pageCount > 1 && (
          <Pagination page={result.page} pageCount={result.pageCount} onPage={goToPage} />
        )}
      </section>
    </main>
  );
}

const selectClass =
  'h-10 w-full min-w-0 rounded-md border border-zinc-300 bg-white px-2 text-base text-zinc-900 focus:border-zinc-900 focus:outline-2 focus:outline-offset-0 focus:outline-zinc-900 sm:text-sm md:w-48';
const linkButtonClass =
  'rounded text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';

function OrderDate({ iso }: { iso: string }) {
  return (
    <time dateTime={iso} title={`${dateTime.format(new Date(iso))} ${TZ_LABEL}`}>
      {dateTime.format(new Date(iso))}
    </time>
  );
}

function OrderTable({
  rows,
  sort,
  dir,
  onSort,
}: {
  rows: Order[];
  sort: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  const sortLabel = `${sort === 'date' ? 'order date' : 'amount'}, ${
    sort === 'date' ? (dir === 'desc' ? 'newest first' : 'oldest first') : dir === 'desc' ? 'highest first' : 'lowest first'
  }`;
  return (
    <div
      role="region"
      aria-labelledby="orders-caption"
      tabIndex={0}
      className="hidden overflow-x-auto rounded-lg border border-zinc-200 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:block"
    >
      <table className="w-full text-sm">
        <caption id="orders-caption" className="sr-only">
          Orders, sorted by {sortLabel}
        </caption>
        <thead className="border-b border-zinc-200 bg-zinc-50 text-left text-xs font-medium text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">Order</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Customer</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
            <SortHeader label={`Ordered (${TZ_LABEL})`} col="date" sort={sort} dir={dir} onSort={onSort} />
            <SortHeader label="Amount" col="amount" sort={sort} dir={dir} onSort={onSort} align="end" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50">
              <th scope="row" className="whitespace-nowrap px-4 py-3 text-left font-medium tabular-nums text-zinc-900">
                {o.id}
              </th>
              <td className="px-4 py-3 text-zinc-900 [overflow-wrap:anywhere]">{o.customer}</td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 tabular-nums text-zinc-700">
                <OrderDate iso={o.orderedAt} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-zinc-900">{money.format(o.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortHeader({
  label,
  col,
  sort,
  dir,
  onSort,
  align = 'start',
}: {
  label: string;
  col: SortKey;
  sort: SortKey;
  dir: SortDir;
  onSort: (key: SortKey) => void;
  align?: 'start' | 'end';
}) {
  const active = sort === col;
  return (
    <th
      scope="col"
      aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}
      className={`px-2 py-1.5 font-medium ${align === 'end' ? 'text-right' : 'text-left'}`}
    >
      <button
        type="button"
        onClick={() => onSort(col)}
        className={`inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-zinc-200/60 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-zinc-900 ${
          active ? 'text-zinc-900' : ''
        }`}
      >
        {label}
        <SortIcon state={active ? dir : undefined} />
      </button>
    </th>
  );
}

function SortIcon({ state }: { state?: SortDir }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0">
      <path d="M6 1.5 9 5H3z" className={state === 'asc' ? 'fill-current' : 'fill-zinc-300'} />
      <path d="M6 10.5 3 7h6z" className={state === 'desc' ? 'fill-current' : 'fill-zinc-300'} />
    </svg>
  );
}

function OrderCards({ rows }: { rows: Order[] }) {
  return (
    <ul aria-label="Orders" className="divide-y divide-zinc-100 rounded-lg border border-zinc-200 bg-white md:hidden">
      {rows.map((o) => (
        <li key={o.id} className="flex items-start justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="font-medium tabular-nums text-zinc-900">{o.id}</p>
            <p className="mt-0.5 text-sm text-zinc-700 [overflow-wrap:anywhere]">{o.customer}</p>
            <p className="mt-0.5 text-xs tabular-nums text-zinc-600">
              <OrderDate iso={o.orderedAt} /> {TZ_LABEL}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="font-medium tabular-nums text-zinc-900">{money.format(o.amount)}</span>
            <StatusBadge status={o.status} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Pagination({
  page,
  pageCount,
  onPage,
}: {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
}) {
  const btn =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:cursor-not-allowed disabled:opacity-40';
  const idle = 'border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 disabled:hover:bg-white';
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-2">
      <button type="button" className={`${btn} ${idle}`} disabled={page <= 1} onClick={() => onPage(page - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="ml-1">Previous</span>
      </button>

      <p className="text-sm tabular-nums text-zinc-600 sm:hidden">
        Page {page} of {pageCount}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {pageWindow(page, pageCount).map((n, i) =>
          n === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-500">
              …
            </li>
          ) : (
          <li key={n}>
            <button
              type="button"
              aria-label={`Page ${n}`}
              aria-current={n === page ? 'page' : undefined}
              onClick={() => onPage(n)}
              className={`${btn} ${n === page ? 'border-zinc-900 bg-zinc-900 text-white' : idle}`}
            >
              {n}
            </button>
          </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className={`${btn} ${idle}`}
        disabled={page >= pageCount}
        onClick={() => onPage(page + 1)}
      >
        <span className="mr-1">Next</span>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}
