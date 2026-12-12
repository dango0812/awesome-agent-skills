import { useEffect, useId, useRef, useState } from 'react';
import { orders, type Order } from '../../data/orders';
import { cn } from '../../lib/utils';
import {
  DEFAULT_QUERY,
  ORDER_STATUSES,
  PAGE_SIZE,
  applyQuery,
  pageItems,
  parseQuery,
  toSearch,
  type OrderQuery,
  type SortDir,
  type SortKey,
  type StatusFilter,
} from './orderQuery';
import { StatusBadge } from './StatusBadge';

const amountFormat = new Intl.NumberFormat('ko-KR');
// 운영자 위치와 무관하게 한국 시간으로 표시한다.
const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const formatAmount = (amount: number) => `${amountFormat.format(amount)}원`;
const formatDate = (iso: string) => dateFormat.format(new Date(iso));

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: '최근 주문순' },
  { value: 'orderedAt:asc', label: '오래된 주문순' },
  { value: 'amount:desc', label: '금액 높은순' },
  { value: 'amount:asc', label: '금액 낮은순' },
];

/** 필터·검색·정렬·페이지를 URL 쿼리에 보관해 새로고침과 링크 공유 후에도 같은 화면을 보여준다. */
function useUrlQuery() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));

  useEffect(() => {
    const onPopState = () => setQuery(parseQuery(window.location.search));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return [query, setQuery] as const;
}

export function OrdersPage() {
  const [query, setQuery] = useUrlQuery();
  const result = applyQuery(orders, query);
  const resultsRef = useRef<HTMLElement>(null);

  // 범위를 벗어난 page는 실제로 보여주는 페이지로 바꿔 기록한다.
  const canonicalSearch = toSearch({ ...query, page: result.page });
  useEffect(() => {
    if (canonicalSearch === window.location.search) return;
    const { pathname, hash } = window.location;
    window.history.replaceState(window.history.state, '', `${pathname}${canonicalSearch}${hash}`);
  }, [canonicalSearch]);

  // 페이지 외 조건이 바뀌면 1페이지로 돌아간다.
  const update = (patch: Partial<Omit<OrderQuery, 'page'>>) => setQuery((prev) => ({ ...prev, ...patch, page: 1 }));

  const goToPage = (page: number) => {
    setQuery((prev) => ({ ...prev, page }));
    const top = resultsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const isFiltered = query.q.trim() !== '' || query.status !== 'all';
  const firstIndex = (result.page - 1) * PAGE_SIZE + 1;
  const lastIndex = firstIndex + result.rows.length - 1;

  return (
    <div className="min-h-svh bg-zinc-50 text-zinc-900">
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">주문 관리</h1>
          <p className="mt-1 text-sm text-zinc-600">
            주문 상태를 확인하고 주문번호나 고객명으로 찾을 수 있습니다. 주문일시는 한국 시간(KST) 기준입니다.
          </p>
        </header>

        <section aria-label="검색과 필터" className="space-y-4">
          <SearchField value={query.q} onChange={(q) => update({ q })} />
          <StatusFilterGroup value={query.status} counts={result.statusCounts} onChange={(status) => update({ status })} />
        </section>

        <section
          ref={resultsRef}
          aria-labelledby="orders-heading"
          className="mt-6 scroll-mt-4 overflow-hidden rounded-lg border border-zinc-200 bg-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-zinc-200 px-4 py-3">
            <h2 id="orders-heading" className="text-sm text-zinc-700">
              <span className="sr-only">주문 목록, </span>
              <span aria-live="polite" aria-atomic="true">
                {result.total === 0 ? (
                  '조건에 맞는 주문 0건'
                ) : (
                  <>
                    전체 <strong className="font-semibold text-zinc-900 tabular-nums">{amountFormat.format(result.total)}</strong>건
                    중 <span className="tabular-nums">{firstIndex}–{lastIndex}</span>
                  </>
                )}
              </span>
            </h2>
            <MobileSortSelect query={query} onChange={(sort, dir) => update({ sort, dir })} />
          </div>

          {result.total === 0 ? (
            <EmptyState isFiltered={isFiltered} onReset={() => setQuery(DEFAULT_QUERY)} />
          ) : (
            <>
              <OrderTable rows={result.rows} query={query} onSort={(sort, dir) => update({ sort, dir })} />
              <OrderCardList rows={result.rows} />
            </>
          )}
        </section>

        {result.pageCount > 1 ? (
          <Pagination page={result.page} pageCount={result.pageCount} onChange={goToPage} />
        ) : null}
      </main>
    </div>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="max-w-md">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-800">
        주문번호·고객명 검색
      </label>
      <div className="relative">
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
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="예: ORD-1001, 김민지"
          autoComplete="off"
          enterKeyHint="search"
          maxLength={100}
          className={cn(
            'h-11 w-full rounded-md border border-zinc-300 bg-white pr-11 pl-10 text-base placeholder:text-zinc-400',
            '[&::-webkit-search-cancel-button]:appearance-none',
            focusRing,
          )}
        />
        {value !== '' ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="검색어 지우기"
            className={cn(
              'absolute top-1/2 right-0.5 grid size-10 -translate-y-1/2 place-items-center rounded-md text-zinc-500 hover:text-zinc-800',
              focusRing,
            )}
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-5">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        ) : null}
      </div>
    </div>
  );
}

function StatusFilterGroup({
  value,
  counts,
  onChange,
}: {
  value: StatusFilter;
  counts: Record<StatusFilter, number>;
  onChange: (value: StatusFilter) => void;
}) {
  const labelId = useId();
  const options: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: '전체' },
    ...ORDER_STATUSES.map((status) => ({ value: status, label: status })),
  ];

  return (
    <div>
      <p id={labelId} className="mb-1.5 text-sm font-medium text-zinc-800">
        주문 상태
      </p>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm sm:min-h-9',
                selected
                  ? 'border-zinc-900 bg-zinc-900 text-white'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50',
                focusRing,
              )}
            >
              {option.label}
              <span className={cn('tabular-nums', selected ? 'text-zinc-300' : 'text-zinc-500')}>
                {amountFormat.format(counts[option.value])}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MobileSortSelect({ query, onChange }: { query: OrderQuery; onChange: (sort: SortKey, dir: SortDir) => void }) {
  const id = useId();
  return (
    <div className="flex items-center gap-2 md:hidden">
      <label htmlFor={id} className="text-sm text-zinc-700">
        정렬
      </label>
      <select
        id={id}
        value={`${query.sort}:${query.dir}`}
        onChange={(event) => {
          const [sort, dir] = event.target.value.split(':') as [SortKey, SortDir];
          onChange(sort, dir);
        }}
        className={cn('h-11 rounded-md border border-zinc-300 bg-white px-2 text-base', focusRing)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function OrderTable({
  rows,
  query,
  onSort,
}: {
  rows: Order[];
  query: OrderQuery;
  onSort: (sort: SortKey, dir: SortDir) => void;
}) {
  return (
    <div role="region" aria-labelledby="orders-heading" tabIndex={0} className={cn('hidden overflow-x-auto md:block', focusRing)}>
      <table className="w-full text-sm">
        <caption className="sr-only">주문 목록</caption>
        <thead className="bg-zinc-50 text-left text-xs font-medium text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">주문번호</th>
            <th scope="col" className="px-4 py-2.5 font-medium">고객명</th>
            <th scope="col" className="px-4 py-2.5 font-medium">상태</th>
            <SortableHeader label="주문일시" sortKey="orderedAt" query={query} onSort={onSort} />
            <SortableHeader label="결제금액" sortKey="amount" query={query} onSort={onSort} align="end" />
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {rows.map((order) => (
            <tr key={order.id} className="hover:bg-zinc-50">
              <th scope="row" className="px-4 py-3 text-left font-mono font-normal whitespace-nowrap text-zinc-700">
                {order.id}
              </th>
              <td className="max-w-64 px-4 py-3 font-medium [overflow-wrap:anywhere]">{order.customer}</td>
              <td className="px-4 py-3">
                <StatusBadge status={order.status} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-zinc-700 tabular-nums">
                <time dateTime={order.orderedAt}>{formatDate(order.orderedAt)}</time>
              </td>
              <td className="px-4 py-3 text-right font-medium whitespace-nowrap tabular-nums">
                {formatAmount(order.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortableHeader({
  label,
  sortKey,
  query,
  onSort,
  align = 'start',
}: {
  label: string;
  sortKey: SortKey;
  query: OrderQuery;
  onSort: (sort: SortKey, dir: SortDir) => void;
  align?: 'start' | 'end';
}) {
  const active = query.sort === sortKey;
  const nextDir: SortDir = active && query.dir === 'desc' ? 'asc' : 'desc';
  const dirLabel = query.dir === 'desc' ? '내림차순' : '오름차순';

  return (
    <th
      scope="col"
      aria-sort={active ? (query.dir === 'desc' ? 'descending' : 'ascending') : undefined}
      className={cn('px-2 py-1 font-medium', align === 'end' && 'text-right')}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey, nextDir)}
        className={cn(
          'inline-flex min-h-9 items-center gap-1 rounded px-2 hover:bg-zinc-200/60 hover:text-zinc-900',
          active && 'text-zinc-900',
          focusRing,
        )}
      >
        {label}
        {active ? <span className="sr-only">, {dirLabel} 정렬됨</span> : null}
        <SortIcon active={active} dir={query.dir} />
      </button>
    </th>
  );
}

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 16" fill="currentColor" className="h-4 w-3">
      <path d="M6 2 10 7H2l4-5Z" className={active && dir === 'asc' ? 'opacity-100' : 'opacity-25'} />
      <path d="m6 14-4-5h8l-4 5Z" className={active && dir === 'desc' ? 'opacity-100' : 'opacity-25'} />
    </svg>
  );
}

function OrderCardList({ rows }: { rows: Order[] }) {
  return (
    <ul className="divide-y divide-zinc-100 md:hidden" aria-label="주문 목록">
      {rows.map((order) => (
        <li key={order.id} className="px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-sm text-zinc-600">{order.id}</span>
            <StatusBadge status={order.status} />
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-3">
            <span className="min-w-0 font-medium [overflow-wrap:anywhere]">{order.customer}</span>
            <span className="shrink-0 font-semibold tabular-nums">{formatAmount(order.amount)}</span>
          </div>
          <time dateTime={order.orderedAt} className="mt-0.5 block text-sm text-zinc-600 tabular-nums">
            {formatDate(order.orderedAt)}
          </time>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({ isFiltered, onReset }: { isFiltered: boolean; onReset: () => void }) {
  return (
    <div className="px-4 py-14 text-center">
      <p className="font-medium text-zinc-900">{isFiltered ? '조건에 맞는 주문이 없습니다.' : '아직 들어온 주문이 없습니다.'}</p>
      {isFiltered ? (
        <>
          <p className="mt-1 text-sm text-zinc-600">검색어를 바꾸거나 상태 필터를 해제해 보세요.</p>
          <button
            type="button"
            onClick={onReset}
            className={cn(
              'mt-4 inline-flex min-h-11 items-center rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium hover:bg-zinc-50',
              focusRing,
            )}
          >
            검색어·필터 초기화
          </button>
        </>
      ) : null}
    </div>
  );
}

function Pagination({ page, pageCount, onChange }: { page: number; pageCount: number; onChange: (page: number) => void }) {
  const stepButton = cn(
    'inline-flex min-h-11 items-center gap-1 rounded-md border border-zinc-300 bg-white px-3 text-sm font-medium',
    'hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white',
    focusRing,
  );

  return (
    <nav aria-label="페이지 이동" className="mt-4 flex items-center justify-between gap-2 sm:justify-center">
      <button type="button" className={stepButton} disabled={page === 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">‹</span> 이전
      </button>

      <p className="text-sm text-zinc-700 tabular-nums sm:hidden">
        <span className="sr-only">현재 페이지 </span>
        <strong className="font-semibold text-zinc-900">{page}</strong> / {pageCount}
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {pageItems(page, pageCount).map((item, index) =>
          item === 'gap' ? (
            <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-zinc-500">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                onClick={() => onChange(item)}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`${item}페이지`}
                className={cn(
                  'inline-flex size-11 items-center justify-center rounded-md text-sm tabular-nums',
                  item === page ? 'bg-zinc-900 font-semibold text-white' : 'text-zinc-700 hover:bg-zinc-200/60',
                  focusRing,
                )}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ol>

      <button type="button" className={stepButton} disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        다음 <span aria-hidden="true">›</span>
      </button>
    </nav>
  );
}
