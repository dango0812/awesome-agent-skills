import { useEffect, useId, useRef } from 'react';
import { orders, type Order } from '../../data/orders';
import { StatusBadge } from '../../components/StatusBadge';
import { cn } from '../../lib/cn';
import {
  ORDER_STATUSES,
  useOrderQuery,
  type SortDir,
  type SortKey,
  type StatusFilter,
} from './useOrderQuery';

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

function formatDate(iso: string) {
  const parts = Object.fromEntries(dateFormat.formatToParts(new Date(iso)).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

const SORT_OPTIONS: { value: `${SortKey}:${SortDir}`; label: string }[] = [
  { value: 'orderedAt:desc', label: '주문일 최신순' },
  { value: 'orderedAt:asc', label: '주문일 오래된순' },
  { value: 'amount:desc', label: '금액 높은순' },
  { value: 'amount:asc', label: '금액 낮은순' },
];

export default function OrdersPage() {
  const { query, update, setPage, reset, rows, total, totalPages, range, statusCounts } =
    useOrderQuery(orders);
  const listRef = useRef<HTMLElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const sortId = useId();

  // 모바일 가로 스크롤 칩 줄에서 선택된 상태가 가려지지 않게 한다.
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !chip) return;
    const left = chip.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + chip.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - 16 });
    }
  }, [query.status]);

  const goToPage = (page: number) => {
    setPage(page);
    // 모바일에서 하단 페이지 버튼을 누른 뒤 목록 맨 위부터 보이게 한다.
    const top = listRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) listRef.current?.scrollIntoView({ block: 'start' });
  };

  const toggleSort = (key: SortKey) => {
    update({ sort: key, dir: query.sort === key && query.dir === 'desc' ? 'asc' : 'desc' });
  };

  const hasCondition = query.q !== '' || query.status !== 'all';

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-5">
        <h1 className="text-xl font-semibold text-zinc-900 sm:text-2xl">주문 관리</h1>
        <p className="mt-1 text-sm text-zinc-500">전체 주문 {amountFormat.format(orders.length)}건</p>
      </header>

      <section aria-label="주문 검색 및 필터" className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor={searchId} className="sr-only">
            주문번호 또는 고객명 검색
          </label>
          <div className="relative flex-1">
            <svg
              aria-hidden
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
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              placeholder="주문번호 또는 고객명 검색"
              value={query.q}
              onChange={(e) => update({ q: e.target.value })}
              // iOS 자동 확대를 막기 위해 모바일에서는 16px 이상 유지
              className="h-11 w-full rounded-lg border border-zinc-300 bg-white pr-3 pl-9 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:h-10 sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <label htmlFor={sortId} className="shrink-0 text-sm text-zinc-600">
              정렬
            </label>
            <select
              id={sortId}
              value={`${query.sort}:${query.dir}`}
              onChange={(e) => {
                const [sort, dir] = e.target.value.split(':') as [SortKey, SortDir];
                update({ sort, dir });
              }}
              className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-900 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 focus:outline-none sm:h-10 sm:w-auto sm:text-sm"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 모바일에서는 칩 줄만 가로 스크롤되고 페이지 자체는 넘치지 않는다. */}
        <div
          ref={chipsRef}
          role="group"
          aria-label="주문 상태 필터"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {(['all', ...ORDER_STATUSES] as StatusFilter[]).map((s) => {
            const active = query.status === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => update({ status: s })}
                className={cn(
                  'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:outline-none',
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50',
                )}
              >
                {s === 'all' ? '전체' : s}
                <span className={cn('tabular-nums', active ? 'text-zinc-300' : 'text-zinc-400')}>
                  {statusCounts[s]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section
        ref={listRef}
        aria-label="주문 목록"
        className="mt-4 scroll-mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white"
      >
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 px-4 py-2.5 text-sm text-zinc-600">
          <p aria-live="polite">
            {total === 0 ? (
              '검색 결과 0건'
            ) : (
              <>
                <span className="font-medium text-zinc-900 tabular-nums">{total}</span>건 중{' '}
                <span className="tabular-nums">
                  {range.from}–{range.to}
                </span>
              </>
            )}
          </p>
          {hasCondition && (
            <button
              type="button"
              onClick={reset}
              className="-my-1 rounded-md px-2 py-1 text-sm text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline"
            >
              조건 초기화
            </button>
          )}
        </div>

        {total === 0 ? (
          <div className="px-4 py-16 text-center">
            <p className="font-medium text-zinc-900">조건에 맞는 주문이 없습니다</p>
            <p className="mt-1 text-sm text-zinc-500">검색어나 상태 필터를 바꿔 보세요.</p>
          </div>
        ) : (
          <>
            <OrderTable rows={rows} sort={query.sort} dir={query.dir} onSort={toggleSort} />
            <OrderCards rows={rows} />
          </>
        )}
      </section>

      {totalPages > 1 && <Pagination page={query.page} totalPages={totalPages} onChange={goToPage} />}
    </main>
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
  const sortHeader = (key: SortKey, label: string, align: 'left' | 'right') => {
    const active = sort === key;
    return (
      <th
        scope="col"
        aria-sort={active ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}
        className={cn('px-4 py-3 font-medium', align === 'right' && 'text-right')}
      >
        <button
          type="button"
          onClick={() => onSort(key)}
          className={cn(
            'inline-flex items-center gap-1 rounded hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:outline-none',
            active && 'text-zinc-900',
          )}
        >
          {label}
          <SortIcon state={active ? dir : undefined} />
        </button>
      </th>
    );
  };

  return (
    <table className="hidden w-full text-sm md:table">
      <thead className="bg-zinc-50 text-left text-zinc-500">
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
          {sortHeader('orderedAt', '주문일', 'left')}
          {sortHeader('amount', '금액', 'right')}
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-100">
        {rows.map((o) => (
          <tr key={o.id} className="hover:bg-zinc-50">
            <td className="px-4 py-3 font-mono text-zinc-900">{o.id}</td>
            <td className="px-4 py-3 text-zinc-900">{o.customer}</td>
            <td className="px-4 py-3">
              <StatusBadge status={o.status} />
            </td>
            <td className="px-4 py-3 text-zinc-600 tabular-nums">
              <time dateTime={o.orderedAt}>{formatDate(o.orderedAt)}</time>
            </td>
            <td className="px-4 py-3 text-right font-medium text-zinc-900 tabular-nums">
              {amountFormat.format(o.amount)}원
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function OrderCards({ rows }: { rows: Order[] }) {
  return (
    <ul className="divide-y divide-zinc-100 md:hidden">
      {rows.map((o) => (
        <li key={o.id} className="px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate font-mono text-sm text-zinc-900">{o.id}</span>
            <StatusBadge status={o.status} />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-zinc-900">{o.customer}</span>
            <span className="shrink-0 font-semibold text-zinc-900 tabular-nums">
              {amountFormat.format(o.amount)}원
            </span>
          </div>
          <time dateTime={o.orderedAt} className="mt-1 block text-xs text-zinc-500 tabular-nums">
            {formatDate(o.orderedAt)}
          </time>
        </li>
      ))}
    </ul>
  );
}

function SortIcon({ state }: { state?: SortDir }) {
  return (
    <svg aria-hidden viewBox="0 0 12 16" className="h-3.5 w-2.5" fill="currentColor">
      <path d="M6 1 10 6H2z" className={state === 'asc' ? 'opacity-100' : 'opacity-25'} />
      <path d="M6 15 2 10h8z" className={state === 'desc' ? 'opacity-100' : 'opacity-25'} />
    </svg>
  );
}

// 현재 페이지 주변과 처음·끝만 보여주고 나머지는 생략한다.
function pageItems(page: number, totalPages: number): (number | 'gap')[] {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
}

function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  const btn =
    'inline-flex h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 sm:h-9 sm:min-w-9';

  return (
    <nav aria-label="페이지" className="mt-4 flex items-center justify-between gap-2 sm:justify-center">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className={cn(btn, 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50')}
      >
        이전
      </button>

      <p className="text-sm text-zinc-600 tabular-nums sm:hidden">
        <span className="font-medium text-zinc-900">{page}</span> / {totalPages}
      </p>

      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, totalPages).map((p, i) =>
          p === 'gap' ? (
            <li key={`gap-${i}`} aria-hidden className="px-1 text-zinc-400">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                onClick={() => onChange(p)}
                aria-current={p === page ? 'page' : undefined}
                aria-label={`${p}페이지`}
                className={cn(
                  btn,
                  'tabular-nums',
                  p === page ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100',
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
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className={cn(btn, 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50')}
      >
        다음
      </button>
    </nav>
  );
}
