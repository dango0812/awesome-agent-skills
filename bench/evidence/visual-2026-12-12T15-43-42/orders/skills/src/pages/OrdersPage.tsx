import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { StatusBadge } from '../components/StatusBadge';
import { orders } from '../data/orders';
import {
  ORDER_STATUSES,
  countByStatus,
  pageItems,
  parseQuery,
  queryOrders,
  serializeQuery,
  type OrderQuery,
  type Sort,
  type SortKey,
  type StatusFilter,
} from '../lib/orderQuery';
import { cn } from '../lib/utils';

const amountFormat = new Intl.NumberFormat('ko-KR');
const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const SORT_OPTIONS: { value: string; label: string; sort: Sort }[] = [
  { value: 'orderedAt.desc', label: '최신 주문순', sort: { key: 'orderedAt', dir: 'desc' } },
  { value: 'orderedAt.asc', label: '오래된 주문순', sort: { key: 'orderedAt', dir: 'asc' } },
  { value: 'amount.desc', label: '금액 높은순', sort: { key: 'amount', dir: 'desc' } },
  { value: 'amount.asc', label: '금액 낮은순', sort: { key: 'amount', dir: 'asc' } },
];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900';

export function OrdersPage() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const searchId = useId();
  const sortId = useId();

  const result = useMemo(() => queryOrders(orders, query), [query]);
  const counts = useMemo(() => countByStatus(orders, query.q), [query.q]);

  // 범위를 벗어난 page 값은 마지막 페이지로 보정된 값을 주소에 남긴다.
  const shown: OrderQuery = { ...query, page: result.page };
  const queryString = serializeQuery(shown);
  useEffect(() => {
    if (queryString !== window.location.search) {
      window.history.replaceState(null, '', `${window.location.pathname}${queryString}${window.location.hash}`);
    }
  }, [queryString]);

  const update = (patch: Partial<OrderQuery>) => setQuery((prev) => ({ ...prev, page: 1, ...patch }));

  const goToPage = (page: number) => {
    setQuery((prev) => ({ ...prev, page }));
    resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const toggleSort = (key: SortKey) =>
    update({
      sort: query.sort.key === key ? { key, dir: query.sort.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' },
    });

  const hasConditions = query.status !== 'all' || query.q.trim() !== '';
  const sortValue = `${query.sort.key}.${query.sort.dir}`;

  return (
    <div className="min-h-dvh bg-stone-100 text-stone-900">
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-2xl font-bold tracking-tight">주문 관리</h1>
          <p className="text-sm text-stone-600">
            전체 주문 <span className="font-semibold tabular-nums text-stone-900">{orders.length}</span>건
          </p>
        </header>

        <section aria-labelledby="results-title" className="rounded-lg border border-stone-200 bg-white">
          <div className="space-y-4 border-b border-stone-200 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1">
                <label htmlFor={searchId} className="mb-1.5 block text-sm font-medium text-stone-700">
                  주문번호·고객명 검색
                </label>
                <div className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-stone-400"
                  >
                    <path
                      fill="currentColor"
                      d="M9 3a6 6 0 1 0 3.47 10.89l3.82 3.82 1.42-1.42-3.82-3.82A6 6 0 0 0 9 3Zm-4 6a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z"
                    />
                  </svg>
                  <input
                    id={searchId}
                    type="search"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    spellCheck={false}
                    value={query.q}
                    onChange={(e) => update({ q: e.target.value })}
                    placeholder="예: ORD-1001, 김민지"
                    className={cn(
                      'h-11 w-full rounded-md border border-stone-300 bg-white pr-11 pl-10 text-base placeholder:text-stone-400 [&::-webkit-search-cancel-button]:hidden',
                      'focus:border-stone-900 focus:outline-2 focus:outline-offset-0 focus:outline-stone-900',
                    )}
                  />
                  {query.q ? (
                    <button
                      type="button"
                      onClick={() => update({ q: '' })}
                      aria-label="검색어 지우기"
                      className={cn(
                        'absolute top-0 right-0 grid size-11 place-items-center rounded-md text-stone-500 hover:text-stone-900',
                        focusRing,
                      )}
                    >
                      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4">
                        <path
                          fill="currentColor"
                          d="m10 8.59 4.3-4.3 1.41 1.42L11.41 10l4.3 4.3-1.42 1.41L10 11.41l-4.3 4.3-1.41-1.42L8.59 10l-4.3-4.3L5.7 4.3 10 8.59Z"
                        />
                      </svg>
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="md:hidden">
                <label htmlFor={sortId} className="mb-1.5 block text-sm font-medium text-stone-700">
                  정렬
                </label>
                <select
                  id={sortId}
                  value={sortValue}
                  onChange={(e) => {
                    const option = SORT_OPTIONS.find((o) => o.value === e.target.value);
                    if (option) update({ sort: option.sort });
                  }}
                  className="h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-base sm:w-44 focus:border-stone-900 focus:outline-2 focus:outline-offset-0 focus:outline-stone-900"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div role="group" aria-label="주문 상태 필터" className="flex flex-wrap gap-2">
              {(['all', ...ORDER_STATUSES] as StatusFilter[]).map((status) => {
                const active = query.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ status })}
                    className={cn(
                      'inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium sm:h-9',
                      active
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-stone-500',
                      focusRing,
                    )}
                  >
                    {status === 'all' ? '전체' : status}
                    <span className={cn('tabular-nums', active ? 'text-stone-300' : 'text-stone-500')}>
                      {counts[status]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-5">
            <h2 id="results-title" ref={resultsRef} className="scroll-mt-4 text-sm font-semibold">
              주문 목록
            </h2>
            <p aria-live="polite" className="text-sm text-stone-600">
              {result.total > 0 ? (
                <>
                  <span className="tabular-nums">{result.total}</span>건 중{' '}
                  <span className="tabular-nums">
                    {result.from}–{result.to}
                  </span>
                </>
              ) : (
                '조건에 맞는 주문 0건'
              )}
            </p>
          </div>

          {result.total === 0 ? (
            <div className="px-4 py-14 text-center sm:px-5">
              <p className="font-medium">조건에 맞는 주문이 없습니다.</p>
              <p className="mt-1 text-sm text-stone-600">검색어나 상태 필터를 바꿔 보세요.</p>
              {hasConditions ? (
                <button
                  type="button"
                  onClick={() => update({ status: 'all', q: '' })}
                  className={cn(
                    'mt-4 inline-flex h-11 items-center rounded-md border border-stone-300 px-4 text-sm font-medium hover:bg-stone-50',
                    focusRing,
                  )}
                >
                  필터 초기화
                </button>
              ) : null}
            </div>
          ) : (
            <>
              {/* 데스크톱: 표 */}
              <div className="hidden overflow-x-auto px-5 pt-2 md:block">
                <table className="w-full text-sm">
                  <caption className="sr-only">
                    주문 목록, {result.total}건 중 {result.from}–{result.to}번째
                  </caption>
                  <thead>
                    <tr className="border-b border-stone-200 text-left text-stone-600">
                      <th scope="col" className="py-3 pr-4 font-medium">
                        주문번호
                      </th>
                      <th scope="col" className="py-3 pr-4 font-medium">
                        고객명
                      </th>
                      <th scope="col" className="py-3 pr-4 font-medium">
                        상태
                      </th>
                      <SortHeader label="주문일시" sortKey="orderedAt" sort={query.sort} onSort={toggleSort} />
                      <SortHeader label="금액(원)" sortKey="amount" sort={query.sort} onSort={toggleSort} numeric />
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((order) => (
                      <tr key={order.id} className="border-b border-stone-100 last:border-0 hover:bg-stone-50">
                        <th scope="row" className="py-3 pr-4 text-left font-mono text-[13px] font-medium">
                          {order.id}
                        </th>
                        <td className="max-w-56 truncate py-3 pr-4" title={order.customer}>
                          {order.customer}
                        </td>
                        <td className="py-3 pr-4">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap text-stone-600 tabular-nums">
                          <time dateTime={order.orderedAt}>{dateFormat.format(new Date(order.orderedAt))}</time>
                        </td>
                        <td className="py-3 text-right font-medium whitespace-nowrap tabular-nums">
                          {amountFormat.format(order.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 모바일: 카드 목록 */}
              <ul className="divide-y divide-stone-100 px-4 pt-2 md:hidden">
                {result.rows.map((order) => (
                  <li key={order.id} className="py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[13px] font-medium">{order.id}</span>
                      <StatusBadge status={order.status} />
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <span className="min-w-0 truncate" title={order.customer}>
                        {order.customer}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">
                        {amountFormat.format(order.amount)}원
                      </span>
                    </div>
                    <time dateTime={order.orderedAt} className="mt-0.5 block text-sm text-stone-600 tabular-nums">
                      {dateFormat.format(new Date(order.orderedAt))}
                    </time>
                  </li>
                ))}
              </ul>

              <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
            </>
          )}
        </section>
      </main>
    </div>
  );
}

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
  numeric = false,
}: {
  label: string;
  sortKey: SortKey;
  sort: Sort;
  onSort: (key: SortKey) => void;
  numeric?: boolean;
}) {
  const active = sort.key === sortKey;
  const dirLabel = sortKey === 'amount' ? (sort.dir === 'desc' ? '높은순' : '낮은순') : sort.dir === 'desc' ? '최신순' : '오래된순';
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
      className={cn('py-1.5 font-medium', numeric ? 'text-right' : 'pr-4')}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          '-mx-2 inline-flex h-9 items-center gap-1 rounded px-2 hover:bg-stone-100 hover:text-stone-900',
          active && 'text-stone-900',
          focusRing,
        )}
      >
        {label}
        <SortIcon dir={active ? sort.dir : null} />
        {active ? <span className="sr-only">, {dirLabel} 정렬됨</span> : null}
      </button>
    </th>
  );
}

function SortIcon({ dir }: { dir: 'asc' | 'desc' | null }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 16" className="h-4 w-3">
      <path d="M6 2 2.5 6.5h7L6 2Z" fill="currentColor" className={dir === 'asc' ? 'opacity-100' : 'opacity-25'} />
      <path d="M6 14l3.5-4.5h-7L6 14Z" fill="currentColor" className={dir === 'desc' ? 'opacity-100' : 'opacity-25'} />
    </svg>
  );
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
  if (pageCount <= 1) return <div className="h-4" />;

  const navButton = cn(
    'inline-flex h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm font-medium sm:h-9 sm:min-w-9',
    'disabled:cursor-not-allowed disabled:text-stone-300',
    focusRing,
  );

  return (
    <nav aria-label="페이지" className="flex items-center justify-between gap-2 border-t border-stone-200 p-3 sm:justify-center sm:px-5">
      <button
        type="button"
        className={cn(navButton, 'hover:enabled:bg-stone-100')}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        이전
      </button>

      <p className="text-sm text-stone-600 tabular-nums sm:hidden">
        <span className="font-semibold text-stone-900">{page}</span> / {pageCount}
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((item, i) =>
          item === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-stone-400">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                aria-current={item === page ? 'page' : undefined}
                aria-label={`${item}페이지`}
                onClick={() => onChange(item)}
                className={cn(
                  navButton,
                  'tabular-nums',
                  item === page ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-100',
                )}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={cn(navButton, 'hover:enabled:bg-stone-100')}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        다음
      </button>
    </nav>
  );
}
