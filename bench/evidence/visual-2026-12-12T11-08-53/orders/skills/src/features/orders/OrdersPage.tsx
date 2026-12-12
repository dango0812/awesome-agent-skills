import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { orders, type Order } from '../../data/orders';
import { StatusBadge } from '../../components/StatusBadge';
import { cn } from '../../lib/cn';
import {
  DEFAULT_QUERY,
  ORDER_STATUSES,
  PAGE_SIZE,
  countByStatus,
  filterOrders,
  paginate,
  parseQuery,
  serializeQuery,
  sortOrders,
  type OrderQuery,
  type SortDir,
  type SortKey,
} from './orderQuery';

const amountFormat = new Intl.NumberFormat('ko-KR');
const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Asia/Seoul',
});

const formatAmount = (n: number) => `${amountFormat.format(n)}원`;
const formatDate = (iso: string) => dateFormat.format(new Date(iso));

const SORT_OPTIONS: { value: `${SortKey}-${SortDir}`; label: string }[] = [
  { value: 'orderedAt-desc', label: '최신 주문순' },
  { value: 'orderedAt-asc', label: '오래된 주문순' },
  { value: 'amount-desc', label: '금액 높은순' },
  { value: 'amount-asc', label: '금액 낮은순' },
];

const statusCounts = countByStatus(orders);

export function OrdersPage() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const sortId = useId();

  const filtered = useMemo(
    () => sortOrders(filterOrders(orders, query.status, query.q), query.sortKey, query.sortDir),
    [query.status, query.q, query.sortKey, query.sortDir],
  );
  const view = paginate(filtered, query.page);

  // 필터·검색·정렬·페이지를 주소에 남겨 새로고침과 링크 공유에서도 같은 화면이 나오게 한다.
  useEffect(() => {
    const next = serializeQuery({ ...query, page: view.page });
    if (next !== window.location.search) {
      window.history.replaceState(null, '', `${window.location.pathname}${next}${window.location.hash}`);
    }
  }, [query, view.page]);

  const update = (patch: Partial<OrderQuery>) => setQuery((prev) => ({ ...prev, page: 1, ...patch }));

  const toggleSort = (key: SortKey) =>
    update({ sortKey: key, sortDir: query.sortKey === key && query.sortDir === 'desc' ? 'asc' : 'desc' });

  const goToPage = (page: number) => {
    setQuery((prev) => ({ ...prev, page }));
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const isFiltered = query.status !== 'all' || query.q.trim() !== '';

  return (
    <div className="min-h-dvh bg-zinc-50 break-keep text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-4 py-4 sm:px-6">
          <h1 className="text-lg font-semibold sm:text-xl">주문 관리</h1>
          <p className="text-sm text-zinc-600">
            전체 <span className="tabular-nums">{amountFormat.format(orders.length)}</span>건
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
        <section aria-label="주문 검색 조건" className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <label htmlFor={searchId} className="text-sm font-medium text-zinc-700">
                검색
              </label>
              <input
                id={searchId}
                type="search"
                value={query.q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="주문번호 또는 고객명"
                autoComplete="off"
                enterKeyHint="search"
                maxLength={100}
                className="h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-zinc-900 focus:outline-2 focus:outline-offset-0 focus:outline-zinc-900 md:h-10 md:text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5 md:hidden">
              <label htmlFor={sortId} className="text-sm font-medium text-zinc-700">
                정렬
              </label>
              <select
                id={sortId}
                value={`${query.sortKey}-${query.sortDir}`}
                onChange={(e) => {
                  const [sortKey, sortDir] = e.target.value.split('-') as [SortKey, SortDir];
                  update({ sortKey, sortDir });
                }}
                className="h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus:border-zinc-900 focus:outline-2 focus:outline-offset-0 focus:outline-zinc-900"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset className="min-w-0">
            <legend className="mb-1.5 text-sm font-medium text-zinc-700">상태</legend>
            <div className="flex flex-wrap gap-2">
              {(['all', ...ORDER_STATUSES] as const).map((s) => {
                const active = query.status === s;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ status: s })}
                    className={cn(
                      'inline-flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:h-9',
                      active
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50',
                    )}
                  >
                    {s === 'all' ? '전체' : s}
                    <span className={cn('tabular-nums', active ? 'text-zinc-300' : 'text-zinc-500')}>
                      {statusCounts[s]}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </section>

        <div ref={resultsRef} className="mt-4 scroll-mt-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p role="status" className="text-sm text-zinc-600">
              {view.total > 0 ? (
                <>
                  <span className="font-medium text-zinc-900 tabular-nums">{amountFormat.format(view.total)}</span>건 중{' '}
                  <span className="tabular-nums">
                    {view.start + 1}–{view.start + view.items.length}
                  </span>
                  번째
                </>
              ) : (
                '조건에 맞는 주문이 없습니다'
              )}
            </p>
            {isFiltered && view.total > 0 ? (
              <button
                type="button"
                onClick={() => setQuery({ ...DEFAULT_QUERY, sortKey: query.sortKey, sortDir: query.sortDir })}
                className="-mx-2 inline-flex h-11 items-center rounded-md px-2 text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-zinc-900 md:h-8"
              >
                조건 초기화
              </button>
            ) : null}
          </div>

          {view.total === 0 ? (
            <EmptyState query={query.q.trim()} onReset={() => setQuery(DEFAULT_QUERY)} />
          ) : (
            <>
              <OrdersTable orders={view.items} sortKey={query.sortKey} sortDir={query.sortDir} onSort={toggleSort} />
              <OrdersList orders={view.items} />
              <Pagination page={view.page} pageCount={view.pageCount} onChange={goToPage} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function OrdersTable({
  orders,
  sortKey,
  sortDir,
  onSort,
}: {
  orders: Order[];
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
}) {
  const captionId = useId();
  return (
    <div
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className="hidden overflow-x-auto rounded-lg border border-zinc-200 bg-white focus-visible:outline-2 focus-visible:outline-zinc-900 md:block"
    >
      <table className="w-full min-w-[40rem] text-left text-sm">
        <caption id={captionId} className="sr-only">
          주문 목록
        </caption>
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">
              주문번호
            </th>
            <th scope="col" className="px-4 py-2.5 font-medium">
              고객명
            </th>
            <th scope="col" className="px-4 py-2.5 font-medium">
              상태
            </th>
            <SortableHeader label="주문일시" column="orderedAt" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
            <SortableHeader
              label="금액(원)"
              column="amount"
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={onSort}
              align="end"
            />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-50">
              <th scope="row" className="px-4 py-3 font-mono text-sm font-medium whitespace-nowrap">
                {o.id}
              </th>
              <td className="max-w-48 truncate px-4 py-3" title={o.customer}>
                {o.customer}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-700 tabular-nums">
                <time dateTime={o.orderedAt}>{formatDate(o.orderedAt)}</time>
              </td>
              <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{amountFormat.format(o.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortableHeader({
  label,
  column,
  sortKey,
  sortDir,
  onSort,
  align = 'start',
}: {
  label: string;
  column: SortKey;
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  align?: 'start' | 'end';
}) {
  const active = sortKey === column;
  const ariaSort = active ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined;
  return (
    <th scope="col" aria-sort={ariaSort} className={cn('px-2 py-1 font-medium', align === 'end' && 'text-right')}>
      <button
        type="button"
        onClick={() => onSort(column)}
        className={cn(
          'inline-flex h-9 items-center gap-1 rounded-md px-2 hover:bg-zinc-200/60 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-zinc-900',
          active && 'text-zinc-900',
        )}
      >
        {label}
        <SortIcon state={active ? sortDir : 'none'} />
        <span className="sr-only">{active ? (sortDir === 'asc' ? ', 오름차순' : ', 내림차순') : ', 정렬 안 됨'}</span>
      </button>
    </th>
  );
}

function SortIcon({ state }: { state: SortDir | 'none' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 16" className="h-4 w-3 shrink-0">
      <path d="M6 2 10 6.5H2Z" className={state === 'asc' ? 'fill-zinc-900' : 'fill-zinc-300'} />
      <path d="M6 14 2 9.5h8Z" className={state === 'desc' ? 'fill-zinc-900' : 'fill-zinc-300'} />
    </svg>
  );
}

function OrdersList({ orders }: { orders: Order[] }) {
  return (
    <ul aria-label="주문 목록" className="flex flex-col gap-2 md:hidden">
      {orders.map((o) => (
        <li key={o.id} className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-sm font-medium text-zinc-600">{o.id}</p>
              <p className="mt-0.5 font-medium [overflow-wrap:anywhere]">{o.customer}</p>
            </div>
            <StatusBadge status={o.status} />
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-zinc-100 pt-3">
            <time dateTime={o.orderedAt} className="text-sm text-zinc-600 tabular-nums">
              {formatDate(o.orderedAt)}
            </time>
            <p className="font-semibold tabular-nums">{formatAmount(o.amount)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({ query, onReset }: { query: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-white px-4 py-12 text-center">
      <p className="font-medium [overflow-wrap:anywhere]">
        {query ? `‘${query}’에 해당하는 주문이 없습니다.` : '이 상태의 주문이 없습니다.'}
      </p>
      <p className="text-sm text-zinc-600">주문번호나 고객명을 다시 확인하거나 조건을 초기화해 보세요.</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-1 inline-flex h-11 items-center rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:h-9"
      >
        조건 초기화
      </button>
    </div>
  );
}

function pageWindow(page: number, pageCount: number): (number | 'gap')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? (['gap', p] as const) : [p]));
}

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (p: number) => void }) {
  if (pageCount <= 1) return null;
  const base =
    'inline-flex h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 md:h-9 md:min-w-9';
  const idle = 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white';
  return (
    <nav aria-label="페이지" className="mt-4 flex items-center justify-between gap-2 sm:justify-center">
      <button type="button" className={cn(base, idle)} disabled={page === 1} onClick={() => onChange(page - 1)}>
        이전
      </button>
      <p className="text-sm text-zinc-600 tabular-nums sm:hidden">
        <span className="sr-only">페이지 </span>
        {page} / {pageCount}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {pageWindow(page, pageCount).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-500">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                aria-current={p === page ? 'page' : undefined}
                aria-label={`${p}페이지`}
                onClick={() => onChange(p)}
                className={cn(base, p === page ? 'bg-zinc-900 font-medium text-white' : idle)}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        className={cn(base, idle)}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        다음
      </button>
    </nav>
  );
}
