import type { Order, OrderStatus } from '../../data/orders';

export type StatusFilter = OrderStatus | 'all';
export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: StatusFilter;
  q: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const PAGE_SIZE = 10;
const MAX_SEARCH_LENGTH = 100;

// Record 타입이라 OrderStatus에 값이 추가되면 여기서 컴파일 에러가 난다.
const STATUS_RANK: Record<OrderStatus, number> = {
  결제완료: 0,
  배송준비: 1,
  배송중: 2,
  배송완료: 3,
  취소: 4,
};
export const ORDER_STATUSES = Object.keys(STATUS_RANK) as OrderStatus[];

export const DEFAULT_QUERY: OrderQuery = {
  status: 'all',
  q: '',
  sort: 'orderedAt',
  dir: 'desc',
  page: 1,
};

function isStatus(value: string | null): value is OrderStatus {
  return value !== null && Object.hasOwn(STATUS_RANK, value);
}

export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number(params.get('page'));

  return {
    status: isStatus(status) ? status : DEFAULT_QUERY.status,
    q: (params.get('q') ?? '').slice(0, MAX_SEARCH_LENGTH),
    sort: sort === 'orderedAt' || sort === 'amount' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isInteger(page) && page >= 1 ? page : DEFAULT_QUERY.page,
  };
}

/** 기본값과 같은 항목은 생략해 URL을 짧게 유지한다. 빈 문자열이면 쿼리 없음. */
export function toSearch(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.status !== DEFAULT_QUERY.status) params.set('status', query.status);
  if (query.q.trim() !== '') params.set('q', query.q.trim());
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) params.set('dir', query.dir);
  if (query.page !== DEFAULT_QUERY.page) params.set('page', String(query.page));
  const text = params.toString();
  return text === '' ? '' : `?${text}`;
}

// 공백·하이픈·대소문자·유니코드 정규화 차이를 무시한다. "ord1001", "1001", "김 민지" 모두 매칭.
function normalize(text: string): string {
  return text.normalize('NFC').toLowerCase().replace(/[\s-]/g, '');
}

export function matchesSearch(order: Order, q: string): boolean {
  const needle = normalize(q);
  if (needle === '') return true;
  return normalize(order.id).includes(needle) || normalize(order.customer).includes(needle);
}

const idCollator = new Intl.Collator('ko-KR', { numeric: true });

function compareOrders(a: Order, b: Order, sort: SortKey, dir: SortDir): number {
  const diff = sort === 'amount' ? a.amount - b.amount : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
  const tieBreak = idCollator.compare(a.id, b.id);
  return (dir === 'asc' ? diff : -diff) || (dir === 'asc' ? tieBreak : -tieBreak);
}

export type OrderQueryResult = {
  rows: Order[];
  total: number;
  page: number;
  pageCount: number;
  /** 검색어만 적용한 상태별 건수. 상태 필터 버튼에 표시한다. */
  statusCounts: Record<StatusFilter, number>;
};

export function applyQuery(orders: readonly Order[], query: OrderQuery): OrderQueryResult {
  const searched = orders.filter((order) => matchesSearch(order, query.q));

  const statusCounts = { all: searched.length } as Record<StatusFilter, number>;
  for (const status of ORDER_STATUSES) statusCounts[status] = 0;
  for (const order of searched) statusCounts[order.status] += 1;

  const filtered =
    query.status === 'all' ? searched : searched.filter((order) => order.status === query.status);
  const sorted = [...filtered].sort((a, b) => compareOrders(a, b, query.sort, query.dir));

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    rows: sorted.slice(start, start + PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
    statusCounts,
  };
}

export type PageItem = number | 'gap';

/** 첫·끝 페이지와 현재 페이지 앞뒤 1개를 보여주고 나머지는 생략한다. 예: 1 … 4 5 6 … 20 */
export function pageItems(current: number, pageCount: number): PageItem[] {
  const pages = new Set([1, pageCount, current - 1, current, current + 1]);
  const visible = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);

  const items: PageItem[] = [];
  for (const p of visible) {
    const prev = items.at(-1);
    if (typeof prev === 'number' && p - prev === 2) items.push(prev + 1);
    else if (typeof prev === 'number' && p - prev > 2) items.push('gap');
    items.push(p);
  }
  return items;
}
