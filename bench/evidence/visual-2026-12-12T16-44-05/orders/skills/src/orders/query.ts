import type { Order, OrderStatus } from '../data/orders';

export const ORDER_STATUSES: readonly OrderStatus[] = ['결제완료', '배송준비', '배송중', '배송완료', '취소'];
export const PAGE_SIZE = 10;

export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: OrderStatus | null;
  q: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { status: null, q: '', sort: 'orderedAt', dir: 'desc', page: 1 };

/** 잘못된 값은 조용히 기본값으로 되돌린다. 공유 링크나 손으로 고친 주소가 화면을 깨뜨리지 않게. */
export function parseQuery(search: string): OrderQuery {
  const p = new URLSearchParams(search);
  const status = p.get('status');
  const sort = p.get('sort');
  const dir = p.get('dir');
  const page = Number(p.get('page'));
  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : null,
    q: p.get('q') ?? '',
    sort: sort === 'amount' || sort === 'orderedAt' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

/** 기본값은 주소에서 빼서 링크를 짧게 유지한다. */
export function serializeQuery(query: OrderQuery): string {
  const p = new URLSearchParams();
  if (query.status) p.set('status', query.status);
  if (query.q.trim()) p.set('q', query.q);
  if (query.sort !== DEFAULT_QUERY.sort) p.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) p.set('dir', query.dir);
  if (query.page !== 1) p.set('page', String(query.page));
  const s = p.toString();
  return s ? `?${s}` : '';
}

/** 대소문자·공백·하이픈과 한글 조합 방식(NFC/NFD) 차이를 무시한다. "ord1001", "1001", "김 민지" 모두 찾는다. */
export function normalizeSearch(value: string): string {
  return value.normalize('NFC').toLowerCase().replace(/[\s-]+/g, '');
}

export function matchesSearch(order: Order, q: string): boolean {
  const needle = normalizeSearch(q);
  if (!needle) return true;
  return normalizeSearch(order.id).includes(needle) || normalizeSearch(order.customer).includes(needle);
}

function compareOrders(a: Order, b: Order, sort: SortKey, dir: SortDir): number {
  const diff = sort === 'amount' ? a.amount - b.amount : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
  // 값이 같으면 주문번호로 순서를 고정해 다시 그려도 행이 뒤섞이지 않게 한다.
  const result = diff !== 0 ? diff : a.id.localeCompare(b.id, 'en', { numeric: true });
  return dir === 'asc' ? result : -result;
}

export type OrderQueryResult = {
  rows: Order[];
  total: number;
  page: number;
  pageCount: number;
  /** 검색어만 적용한 상태별 건수. 상태 필터 버튼에 표시한다. */
  statusCounts: Record<OrderStatus, number>;
  searchTotal: number;
};

export function runOrderQuery(orders: readonly Order[], query: OrderQuery): OrderQueryResult {
  const searched = orders.filter((o) => matchesSearch(o, query.q));
  const statusCounts = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<OrderStatus, number>;
  for (const o of searched) statusCounts[o.status] += 1;

  const filtered = query.status ? searched.filter((o) => o.status === query.status) : searched;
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
    searchTotal: searched.length,
  };
}

/** 현재 페이지 주변만 보여주고 나머지는 생략 기호로 줄인다. 예: [1, '…', 4, 5, 6, '…', 20] */
export function pageItems(page: number, pageCount: number): (number | '…')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, pageCount - 4));
  const to = Math.min(pageCount - 1, Math.max(page + 1, 5));
  const items: (number | '…')[] = [1];
  // 생략 기호가 페이지 하나만 가리게 되면 그 번호를 그대로 보여준다.
  if (from === 3) items.push(2);
  else if (from > 3) items.push('…');
  for (let i = from; i <= to; i++) items.push(i);
  if (to === pageCount - 2) items.push(pageCount - 1);
  else if (to < pageCount - 2) items.push('…');
  items.push(pageCount);
  return items;
}

const amountFormat = new Intl.NumberFormat('ko-KR');
// 데이터는 한국 시간 기준이다. 해외에서 열어도 주문일이 하루 밀리지 않도록 시간대를 고정한다.
const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export const formatAmount = (amount: number) => amountFormat.format(amount);
export const formatOrderedAt = (iso: string) => dateFormat.format(new Date(iso));
