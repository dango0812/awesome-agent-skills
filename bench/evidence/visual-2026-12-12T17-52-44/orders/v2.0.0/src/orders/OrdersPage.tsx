import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { orders, type Order, type OrderStatus } from '../data/orders';
import { StatusBadge } from '../components/StatusBadge';
import { cn } from '../lib/cn';
import {
  ORDER_STATUSES,
  countByStatus,
  parseQuery,
  queryOrders,
  serializeQuery,
  type OrderQuery,
  type SortDir,
  type SortKey,
} from './query';

const LOCALE = 'en-US';
const CURRENCY = 'KRW';

const money = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY });
const dateTime = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeStyle: 'short' });
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

const SORT_OPTIONS: { value: `${SortKey}-${SortDir}`; label: string }[] = [
  { value: 'date-desc', label: 'Newest first' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'amount-desc', label: 'Amount: high to low' },
  { value: 'amount-asc', label: 'Amount: low to high' },
];

const fieldClass =
  'h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900 shadow-xs ' +
  'focus:border-zinc-900 focus:outline-2 focus:outline-offset-1 focus:outline-zinc-900';

const buttonClass =
  'inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-800 ' +
  'hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ' +
  'disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white';

export function OrdersPage() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));
  const counts = useMemo(() => countByStatus(orders), []);
  const result = useMemo(() => queryOrders(orders, query), [query]);
  const resultsRef = useRef<HTMLElement>(null);
  const ids = { search: useId(), status: useId(), sort: useId(), caption: useId() };

  // Keep the view in the address so reload and shared links show the same orders.
  useEffect(() => {
    const next = serializeQuery({ ...query, page: result.page }) + window.location.hash;
    if (next !== window.location.search + window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + next);
    }
  }, [query, result.page]);

  // Any change to what matches starts again from page 1.
  const update = (patch: Partial<Omit<OrderQuery, 'page'>>) => setQuery((q) => ({ ...q, ...patch, page: 1 }));

  const goToPage = (page: number) => {
    setQuery((q) => ({ ...q, page }));
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const toggleSort = (key: SortKey) =>
    update(query.sort === key ? { dir: query.dir === 'asc' ? 'desc' : 'asc' } : { sort: key, dir: 'desc' });

  const hasFilters = query.status !== 'all' || query.search.trim() !== '';
  const clearFilters = () => update({ status: 'all', search: '' });

  const summary =
    result.total === 0
      ? 'No orders found'
      : `Showing ${result.from}–${result.to} of ${result.total} ${result.total === 1 ? 'order' : 'orders'}`;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Orders</h1>
        <p className="mt-1 text-sm text-zinc-600">
          {counts.all} orders in total. Times are shown in your time zone ({timeZone}).
        </p>
      </header>

      <form
        role="search"
        aria-label="Filter orders"
        className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem] md:grid-cols-[minmax(0,1fr)_14rem]"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="min-w-0">
          <label htmlFor={ids.search} className="mb-1 block text-sm font-medium text-zinc-800">
            Search
          </label>
          <input
            id={ids.search}
            type="search"
            value={query.search}
            onChange={(e) => update({ search: e.target.value })}
            placeholder="Order number or customer name"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className={fieldClass}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor={ids.status} className="mb-1 block text-sm font-medium text-zinc-800">
            Status
          </label>
          <select
            id={ids.status}
            value={query.status}
            onChange={(e) => update({ status: e.target.value as OrderStatus | 'all' })}
            className={fieldClass}
          >
            <option value="all">All statuses ({counts.all})</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s} ({counts[s]})
              </option>
            ))}
          </select>
        </div>

        {/* On phones there are no column headers to click, so sorting gets its own control. */}
        <div className="min-w-0 sm:col-span-2 md:hidden">
          <label htmlFor={ids.sort} className="mb-1 block text-sm font-medium text-zinc-800">
            Sort by
          </label>
          <select
            id={ids.sort}
            value={`${query.sort}-${query.dir}`}
            onChange={(e) => {
              const [sort, dir] = e.target.value.split('-') as [SortKey, SortDir];
              update({ sort, dir });
            }}
            className={fieldClass}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </form>

      <section ref={resultsRef} aria-labelledby={ids.caption} className="mt-5 scroll-mt-4">
        <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-2">
          <p id={ids.caption} role="status" className="text-sm text-zinc-700">
            {summary}
          </p>
          {hasFilters && result.total > 0 ? (
            <button
              type="button"
              onClick={clearFilters}
              className="-my-3 rounded px-1 py-3 text-sm font-medium text-zinc-900 underline underline-offset-4 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        {result.total === 0 ? (
          <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
        ) : (
          <>
            <OrderTable rows={result.rows} query={query} captionId={ids.caption} onSort={toggleSort} />
            <OrderCards rows={result.rows} />
            <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
          </>
        )}
      </section>
    </main>
  );
}

function OrderDate({ iso }: { iso: string }) {
  return (
    <time dateTime={iso} title={iso}>
      {dateTime.format(new Date(iso))}
    </time>
  );
}

function OrderTable({
  rows,
  query,
  captionId,
  onSort,
}: {
  rows: Order[];
  query: OrderQuery;
  captionId: string;
  onSort: (key: SortKey) => void;
}) {
  return (
    <div className="hidden overflow-x-auto rounded-lg border border-zinc-200 bg-white md:block">
      <table className="w-full border-collapse text-left text-sm" aria-describedby={captionId}>
        <caption className="sr-only">Orders</caption>
        <thead className="bg-zinc-50 text-zinc-700">
          <tr className="border-b border-zinc-200">
            <th scope="col" className="px-4 py-3 font-medium">Order</th>
            <th scope="col" className="px-4 py-3 font-medium">Customer</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <SortHeader label="Ordered" sortKey="date" query={query} onSort={onSort} />
            <SortHeader label="Amount" sortKey="amount" query={query} onSort={onSort} align="end" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50/70">
              <th scope="row" className="whitespace-nowrap px-4 py-3 font-mono text-[13px] font-medium text-zinc-900">
                {o.id}
              </th>
              <td className="max-w-64 px-4 py-3 text-zinc-800 [overflow-wrap:anywhere]">{o.customer}</td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-zinc-700">
                <OrderDate iso={o.orderedAt} />
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-zinc-900 tabular-nums">
                {money.format(o.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortHeader({
  label,
  sortKey,
  query,
  onSort,
  align = 'start',
}: {
  label: string;
  sortKey: SortKey;
  query: OrderQuery;
  onSort: (key: SortKey) => void;
  align?: 'start' | 'end';
}) {
  const active = query.sort === sortKey;
  const ariaSort = active ? (query.dir === 'asc' ? 'ascending' : 'descending') : undefined;
  return (
    <th scope="col" aria-sort={ariaSort} className={cn('px-2 py-1.5 font-medium', align === 'end' && 'text-right')}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          'inline-flex min-h-9 items-center gap-1 rounded px-2 hover:bg-zinc-200/60 hover:text-zinc-900',
          'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900',
          active && 'text-zinc-900',
        )}
      >
        {label}
        <SortIcon dir={active ? query.dir : undefined} />
      </button>
    </th>
  );
}

function SortIcon({ dir }: { dir?: SortDir }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 shrink-0">
      <path d="M6 1.5 9 5H3z" className={dir === 'asc' ? 'fill-zinc-900' : 'fill-zinc-400'} />
      <path d="M6 10.5 3 7h6z" className={dir === 'desc' ? 'fill-zinc-900' : 'fill-zinc-400'} />
    </svg>
  );
}

function OrderCards({ rows }: { rows: Order[] }) {
  return (
    <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white md:hidden">
      {rows.map((o) => (
        <li key={o.id} className="grid gap-1.5 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[13px] font-medium text-zinc-900">{o.id}</span>
            <StatusBadge status={o.status} className="shrink-0" />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 text-base text-zinc-900 [overflow-wrap:anywhere]">{o.customer}</span>
            <span className="shrink-0 font-semibold text-zinc-900 tabular-nums">{money.format(o.amount)}</span>
          </div>
          <span className="text-sm text-zinc-600">
            <OrderDate iso={o.orderedAt} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({ hasFilters, onClear }: { hasFilters: boolean; onClear: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-4 py-10 text-center">
      <p className="font-medium text-zinc-900">{hasFilters ? 'No orders match these filters' : 'No orders yet'}</p>
      <p className="mt-1 text-sm text-zinc-600">
        {hasFilters ? 'Check the order number or name, or try another status.' : 'New orders will appear here.'}
      </p>
      {hasFilters ? (
        <button type="button" onClick={onClear} className={cn(buttonClass, 'mt-4')}>
          Clear filters
        </button>
      ) : null}
    </div>
  );
}

/** Page numbers to show: the ends, the current page and its neighbours, with gaps as null. */
function pageItems(page: number, pageCount: number): (number | null)[] {
  const keep = new Set([1, pageCount, page - 1, page, page + 1]);
  const items: (number | null)[] = [];
  for (let p = 1; p <= pageCount; p++) {
    // A gap that would hide a single page shows that page instead.
    if (keep.has(p) || (keep.has(p - 1) && keep.has(p + 1))) items.push(p);
    else if (items.at(-1) !== null) items.push(null);
  }
  return items;
}

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (page: number) => void }) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-2">
      <button type="button" className={buttonClass} disabled={page === 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="ml-1">Previous</span>
      </button>

      <p className="text-sm text-zinc-700 tabular-nums sm:hidden">
        Page {page} of {pageCount}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((p, i) =>
          p === null ? (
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
                className={cn(
                  buttonClass,
                  'tabular-nums',
                  p === page && 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800',
                )}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>

      <button type="button" className={buttonClass} disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        <span className="mr-1">Next</span>
        <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}
