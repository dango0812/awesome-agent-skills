import { useId, useMemo, useRef } from 'react';
import { StatusBadge } from '../components/StatusBadge';
import { orders } from '../data/orders';
import { cn } from '../lib/cn';
import {
  ORDER_STATUSES,
  PAGE_SIZE,
  formatAmount,
  formatOrderedAt,
  pageItems,
  runOrderQuery,
  type SortDir,
  type SortKey,
} from './query';
import { useOrderQuery } from './useOrderQuery';

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: '주문일 최신순' },
  { value: 'orderedAt:asc', label: '주문일 오래된순' },
  { value: 'amount:desc', label: '금액 높은순' },
  { value: 'amount:asc', label: '금액 낮은순' },
];

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900';

export function OrdersPage() {
  const [query, update] = useOrderQuery();
  const result = useMemo(() => runOrderQuery(orders, query), [query]);
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const sortId = useId();

  const hasConditions = query.status !== null || query.q.trim() !== '';
  const sortLabel = SORT_OPTIONS.find((o) => o.value === `${query.sort}:${query.dir}`)!.label;
  const firstRow = (result.page - 1) * PAGE_SIZE + 1;
  const lastRow = firstRow + result.rows.length - 1;

  const goToPage = (page: number) => {
    update({ page });
    // 목록 하단에서 페이지를 넘기면 새 페이지의 첫 행부터 보이도록 올린다.
    const el = resultsRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  };

  const toggleSort = (key: SortKey) => {
    update({ sort: key, dir: query.sort === key && query.dir === 'desc' ? 'asc' : 'desc' });
  };

  const resetConditions = () => update({ status: null, q: '' });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-5">
        <h1 className="text-xl font-semibold text-zinc-900 sm:text-2xl">주문 관리</h1>
        <p className="mt-1 text-sm text-zinc-600">전체 주문 {formatAmount(orders.length)}건</p>
      </header>

      <section aria-label="검색 및 필터" className="space-y-4 rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="min-w-0 flex-1">
            <label htmlFor={searchId} className="mb-1.5 block text-sm font-medium text-zinc-800">
              주문번호·고객명 검색
            </label>
            <input
              id={searchId}
              type="search"
              value={query.q}
              onChange={(e) => update({ q: e.target.value }, 'replace')}
              placeholder="예: ORD-1001, 김민지"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              className={cn(
                'h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900 placeholder:text-zinc-500 md:h-10 md:text-sm',
                'focus-visible:border-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20',
              )}
            />
          </div>

          {/* 모바일에는 표 머리글이 없으므로 정렬을 선택 상자로 제공한다. */}
          <div className="md:hidden">
            <label htmlFor={sortId} className="mb-1.5 block text-sm font-medium text-zinc-800">
              정렬
            </label>
            <select
              id={sortId}
              value={`${query.sort}:${query.dir}`}
              onChange={(e) => {
                const [sort, dir] = e.target.value.split(':') as [SortKey, SortDir];
                update({ sort, dir });
              }}
              className={cn(
                'h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base text-zinc-900',
                'focus-visible:border-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20',
              )}
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div role="group" aria-label="주문 상태" className="flex flex-wrap gap-2">
          <StatusFilterButton
            label="전체"
            count={result.searchTotal}
            pressed={query.status === null}
            onClick={() => update({ status: null })}
          />
          {ORDER_STATUSES.map((status) => (
            <StatusFilterButton
              key={status}
              label={status}
              count={result.statusCounts[status]}
              pressed={query.status === status}
              onClick={() => update({ status: query.status === status ? null : status })}
            />
          ))}
        </div>
      </section>

      <div ref={resultsRef} className="mt-6 scroll-mt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-zinc-700">
            {result.total === 0 ? (
              '조건에 맞는 주문 0건'
            ) : (
              <>
                <span className="font-semibold text-zinc-900">{formatAmount(result.total)}건</span>
                <span className="text-zinc-500">
                  {' '}
                  중 {firstRow}–{lastRow}번째
                </span>
              </>
            )}
          </p>
          {hasConditions && (
            <button
              type="button"
              onClick={resetConditions}
              className={cn(
                'min-h-11 rounded-md px-2 text-sm font-medium text-zinc-700 underline underline-offset-4 hover:text-zinc-900 md:min-h-8',
                focusRing,
              )}
            >
              검색·필터 초기화
            </button>
          )}
        </div>

        {result.total === 0 ? (
          <EmptyState hasConditions={hasConditions} onReset={resetConditions} />
        ) : (
          <>
            {/* 데스크톱: 표 */}
            <div
              role="region"
              aria-label="주문 목록 표"
              tabIndex={0}
              className={cn(
                'hidden overflow-x-auto rounded-lg border border-zinc-200 bg-white md:block',
                focusRing,
              )}
            >
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="sr-only">주문 목록, {sortLabel} 정렬</caption>
                <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      주문번호
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      고객명
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      상태
                    </th>
                    <SortableHeader
                      label="주문일"
                      sortKey="orderedAt"
                      query={query}
                      onSort={toggleSort}
                    />
                    <SortableHeader
                      label="금액(원)"
                      sortKey="amount"
                      query={query}
                      onSort={toggleSort}
                      align="right"
                    />
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {result.rows.map((order) => (
                    <tr key={order.id} className="hover:bg-zinc-50">
                      <th scope="row" className="whitespace-nowrap px-4 py-3 font-medium tabular-nums text-zinc-900">
                        {order.id}
                      </th>
                      <td className="max-w-48 truncate px-4 py-3 text-zinc-800" title={order.customer}>
                        {order.customer}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 tabular-nums text-zinc-700">
                        <time dateTime={order.orderedAt}>{formatOrderedAt(order.orderedAt)}</time>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-zinc-900">
                        {formatAmount(order.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 모바일: 주문 하나씩 보는 카드 목록 */}
            <ul aria-label="주문 목록" className="space-y-2 md:hidden">
              {result.rows.map((order) => (
                <li key={order.id} className="rounded-lg border border-zinc-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium tabular-nums text-zinc-900">{order.id}</p>
                      <p className="mt-0.5 truncate text-sm text-zinc-700" title={order.customer}>
                        {order.customer}
                      </p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 border-t border-zinc-100 pt-3">
                    <time dateTime={order.orderedAt} className="text-sm tabular-nums text-zinc-600">
                      {formatOrderedAt(order.orderedAt)}
                    </time>
                    <p className="font-semibold tabular-nums text-zinc-900">{formatAmount(order.amount)}원</p>
                  </div>
                </li>
              ))}
            </ul>

            {result.pageCount > 1 && (
              <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
            )}
          </>
        )}
      </div>
    </main>
  );
}

function StatusFilterButton({
  label,
  count,
  pressed,
  onClick,
}: {
  label: string;
  count: number;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium md:min-h-9',
        pressed
          ? 'border-zinc-900 bg-zinc-900 text-white'
          : 'border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50',
        focusRing,
      )}
    >
      {label}
      <span className={cn('tabular-nums', pressed ? 'text-zinc-300' : 'text-zinc-500')}>{count}</span>
    </button>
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
  query: { sort: SortKey; dir: SortDir };
  onSort: (key: SortKey) => void;
  align?: 'left' | 'right';
}) {
  const active = query.sort === sortKey;
  const ariaSort = active ? (query.dir === 'asc' ? 'ascending' : 'descending') : undefined;
  return (
    <th scope="col" aria-sort={ariaSort} className={cn('px-2 py-1.5 font-medium', align === 'right' && 'text-right')}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          'inline-flex items-center gap-1 rounded px-2 py-1.5 hover:bg-zinc-200/60',
          active ? 'text-zinc-900' : 'text-zinc-700',
          focusRing,
        )}
      >
        {label}
        <span aria-hidden="true" className={cn('w-3 text-xs', !active && 'text-zinc-400')}>
          {active ? (query.dir === 'asc' ? '▲' : '▼') : '↕'}
        </span>
      </button>
    </th>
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
  const navButton = cn(
    'inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white md:min-h-9 md:min-w-9',
    focusRing,
  );
  return (
    <nav aria-label="페이지" className="mt-4 flex items-center justify-between gap-2 md:justify-center">
      <button type="button" className={navButton} disabled={page === 1} onClick={() => onChange(page - 1)}>
        이전
      </button>

      {/* 좁은 화면에서는 번호 대신 현재 위치만 보여준다. */}
      <p className="text-sm tabular-nums text-zinc-700 sm:hidden">
        <span className="font-semibold text-zinc-900">{page}</span> / {pageCount} 페이지
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((item, i) =>
          item === '…' ? (
            <li key={`gap-${i}`} aria-hidden="true" className="px-1 text-zinc-500">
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
                  item === page && 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-900',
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
        className={navButton}
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        다음
      </button>
    </nav>
  );
}

function EmptyState({ hasConditions, onReset }: { hasConditions: boolean; onReset: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-4 py-12 text-center">
      {hasConditions ? (
        <>
          <p className="font-medium text-zinc-900">조건에 맞는 주문이 없습니다.</p>
          <p className="mt-1 text-sm text-zinc-600">검색어를 바꾸거나 상태 필터를 해제해 보세요.</p>
          <button
            type="button"
            onClick={onReset}
            className={cn(
              'mt-4 inline-flex min-h-11 items-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 md:min-h-9',
              focusRing,
            )}
          >
            검색·필터 초기화
          </button>
        </>
      ) : (
        <p className="font-medium text-zinc-900">아직 들어온 주문이 없습니다.</p>
      )}
    </div>
  );
}
