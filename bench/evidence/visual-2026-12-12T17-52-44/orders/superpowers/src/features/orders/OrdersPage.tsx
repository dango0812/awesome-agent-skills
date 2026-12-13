import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Order } from '../../data/orders';
import { StatusBadge } from '../../components/StatusBadge';
import { cn } from '../../lib/cn';
import {
  DEFAULT_QUERY,
  ORDER_STATUSES,
  countByStatus,
  parseQuery,
  queryOrders,
  searchOrders,
  serializeQuery,
  type OrderQuery,
  type SortDir,
  type SortKey,
  type StatusFilter,
} from './query';

// Shop-local time so every admin sees the same timestamp regardless of device settings.
const SHOP_TIME_ZONE = 'Asia/Seoul';
const SHOP_TIME_ZONE_LABEL = 'KST';

const currency = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
const dateTime = new Intl.DateTimeFormat('en-CA', {
  timeZone: SHOP_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function formatDate(iso: string) {
  // en-CA gives "2026-11-01, 18:00"; drop the comma for a compact admin format.
  return dateTime.format(new Date(iso)).replace(',', '');
}

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: 'Newest first' },
  { value: 'orderedAt:asc', label: 'Oldest first' },
  { value: 'amount:desc', label: 'Amount: high to low' },
  { value: 'amount:asc', label: 'Amount: low to high' },
];

type Props = { orders: Order[] };

export function OrdersPage({ orders }: Props) {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));
  const listTopRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const sortId = useId();

  const searched = useMemo(() => searchOrders(orders, query.search), [orders, query.search]);
  const counts = useMemo(() => countByStatus(searched), [searched]);
  const result = useMemo(() => queryOrders(orders, query), [orders, query]);

  // Keep the URL in sync (without adding history entries for every keystroke).
  useEffect(() => {
    const next = serializeQuery({ ...query, page: result.page });
    if (next !== window.location.search) {
      window.history.replaceState(null, '', `${window.location.pathname}${next}${window.location.hash}`);
    }
  }, [query, result.page]);

  // Any change other than paging sends you back to page 1.
  const update = (patch: Partial<Omit<OrderQuery, 'page'>>) =>
    setQuery((q) => ({ ...q, ...patch, page: 1 }));

  const goToPage = (page: number) => {
    setQuery((q) => ({ ...q, page }));
    const top = listTopRef.current;
    if (top && top.getBoundingClientRect().top < 0) {
      top.scrollIntoView({ block: 'start' });
    }
  };

  const toggleSort = (key: SortKey) =>
    update(
      query.sort === key
        ? { dir: query.dir === 'asc' ? 'desc' : 'asc' }
        : { sort: key, dir: 'desc' },
    );

  const hasFilters = query.status !== 'all' || query.search.trim() !== '';

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {orders.length} orders total · times in {SHOP_TIME_ZONE_LABEL}
          </p>
        </header>

        {/* Toolbar */}
        <div className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <label htmlFor={searchId} className="sr-only">
                Search by order number or customer name
              </label>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-zinc-400"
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
                inputMode="search"
                autoComplete="off"
                spellCheck={false}
                placeholder="Order number or customer"
                value={query.search}
                onChange={(e) => update({ search: e.target.value })}
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white pr-3 pl-10 text-base shadow-xs placeholder:text-zinc-400 focus:border-zinc-500 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:text-sm"
              />
            </div>

            {/* Column headers handle sorting on desktop; phones get a select instead. */}
            <div className="md:hidden">
              <label htmlFor={sortId} className="sr-only">
                Sort orders
              </label>
              <select
                id={sortId}
                value={`${query.sort}:${query.dir}`}
                onChange={(e) => {
                  const [sort, dir] = e.target.value.split(':') as [SortKey, SortDir];
                  update({ sort, dir });
                }}
                className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base shadow-xs focus:border-zinc-500 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:w-auto sm:text-sm"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <StatusFilterBar value={query.status} counts={counts} onChange={(status) => update({ status })} />
        </div>

        <div ref={listTopRef} className="scroll-mt-4" />

        <div className="mt-4 flex min-h-6 items-center justify-between gap-3 text-sm text-zinc-600">
          <p aria-live="polite">
            {result.total === 0
              ? 'No matching orders'
              : `Showing ${result.rangeStart}–${result.rangeEnd} of ${result.total}`}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => update({ status: DEFAULT_QUERY.status, search: '' })}
              className="-my-2 rounded px-2 py-2 font-medium text-zinc-900 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none"
            >
              Clear filters
            </button>
          )}
        </div>

        <section aria-label="Orders" className="mt-3">
          {result.total === 0 ? (
            <EmptyState />
          ) : (
            <>
              <OrdersTable rows={result.rows} sort={query.sort} dir={query.dir} onSort={toggleSort} />
              <OrdersCards rows={result.rows} />
            </>
          )}
        </section>

        {result.pageCount > 1 && (
          <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
        )}
      </div>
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
  onChange: (s: StatusFilter) => void;
}) {
  const options: StatusFilter[] = ['all', ...ORDER_STATUSES];
  return (
    <div
      role="group"
      aria-label="Filter by status"
      // Scrolls sideways on narrow screens; the negative margin lets chips run to the screen edge.
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {options.map((s) => {
        const active = value === s;
        return (
          <button
            key={s}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(s)}
            className={cn(
              'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none',
              active
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100',
            )}
          >
            {s === 'all' ? 'All' : s}
            <span
              className={cn(
                'rounded-full px-1.5 text-xs tabular-nums',
                active ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600',
              )}
            >
              {counts[s]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SortHeader({
  label,
  column,
  sort,
  dir,
  onSort,
  align = 'left',
}: {
  label: string;
  column: SortKey;
  sort: SortKey;
  dir: SortDir;
  onSort: (k: SortKey) => void;
  align?: 'left' | 'right';
}) {
  const active = sort === column;
  return (
    <th
      scope="col"
      aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={cn('px-4 py-3 font-medium', align === 'right' && 'text-right')}
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className={cn(
          '-mx-2 inline-flex items-center gap-1 rounded px-2 py-1 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none',
          active && 'text-zinc-900',
          align === 'right' && 'flex-row-reverse',
        )}
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={cn('size-4 transition-transform', !active && 'opacity-30', active && dir === 'asc' && 'rotate-180')}
        >
          <path
            fillRule="evenodd"
            d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </th>
  );
}

function OrdersTable({
  rows,
  sort,
  dir,
  onSort,
}: {
  rows: Order[];
  sort: SortKey;
  dir: SortDir;
  onSort: (k: SortKey) => void;
}) {
  return (
    <div className="hidden overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs md:block">
      <table className="w-full text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-left text-zinc-500">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Order</th>
            <th scope="col" className="px-4 py-3 font-medium">Customer</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <SortHeader label={`Ordered (${SHOP_TIME_ZONE_LABEL})`} column="orderedAt" sort={sort} dir={dir} onSort={onSort} />
            <SortHeader label="Amount" column="amount" sort={sort} dir={dir} onSort={onSort} align="right" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50">
              <td className="px-4 py-3 font-mono text-[13px] font-medium whitespace-nowrap">{o.id}</td>
              <td className="px-4 py-3">{o.customer}</td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-600 tabular-nums">
                <time dateTime={o.orderedAt}>{formatDate(o.orderedAt)}</time>
              </td>
              <td className="px-4 py-3 text-right font-medium whitespace-nowrap tabular-nums">
                {currency.format(o.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrdersCards({ rows }: { rows: Order[] }) {
  return (
    <ul className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs md:hidden">
      {rows.map((o) => (
        <li key={o.id} className="px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[13px] font-medium">{o.id}</span>
            <StatusBadge status={o.status} />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-[15px]">{o.customer}</span>
            <span className="shrink-0 font-semibold tabular-nums">{currency.format(o.amount)}</span>
          </div>
          <time dateTime={o.orderedAt} className="mt-1 block text-xs text-zinc-500 tabular-nums">
            {formatDate(o.orderedAt)}
          </time>
        </li>
      ))}
    </ul>
  );
}

function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
      <p className="font-medium">No orders found</p>
      <p className="mt-1 text-sm text-zinc-500">Try a different order number, name or status.</p>
    </div>
  );
}

/** Page numbers to show, with null for gaps: 1 … 4 5 6 … 12 */
function pageItems(page: number, pageCount: number): (number | null)[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(null);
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
  onChange: (p: number) => void;
}) {
  const btn =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40';
  const idle = 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100';

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-2">
      <button type="button" className={cn(btn, idle)} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">←</span>
        <span className="ml-1.5">Prev</span>
      </button>

      <p className="text-sm text-zinc-600 tabular-nums sm:hidden">
        Page {page} of {pageCount}
      </p>

      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((p, i) =>
          p === null ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-400">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onChange(p)}
                className={cn(btn, 'tabular-nums', p === page ? 'border-zinc-900 bg-zinc-900 text-white' : idle)}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className={cn(btn, idle)}
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
      >
        <span className="mr-1.5">Next</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
