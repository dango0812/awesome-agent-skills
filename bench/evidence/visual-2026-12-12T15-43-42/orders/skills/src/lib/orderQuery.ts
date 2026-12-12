import type { Order, OrderStatus } from '../data/orders';

export const ORDER_STATUSES: readonly OrderStatus[] = ['결제완료', '배송준비', '배송중', '배송완료', '취소'];
export const PAGE_SIZE = 10;

export type StatusFilter = OrderStatus | 'all';
export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';
export type Sort = { key: SortKey; dir: SortDir };

export type OrderQuery = {
  status: StatusFilter;
  q: string;
  sort: Sort;
  page: number;
};

export const DEFAULT_SORT: Sort = { key: 'orderedAt', dir: 'desc' };
export const DEFAULT_QUERY: OrderQuery = { status: 'all', q: '', sort: DEFAULT_SORT, page: 1 };

function isStatus(value: string | null): value is OrderStatus {
  return value !== null && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** URL 쿼리 → 조회 조건. 잘못된 값은 기본값으로 되돌린다. */
export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const [key, dir] = (params.get('sort') ?? '').split('.');
  const page = Number(params.get('page'));

  return {
    status: isStatus(status) ? status : 'all',
    q: params.get('q') ?? '',
    sort:
      (key === 'orderedAt' || key === 'amount') && (dir === 'asc' || dir === 'desc')
        ? { key, dir }
        : DEFAULT_SORT,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

/** 조회 조건 → URL 쿼리. 기본값은 생략해 주소를 짧게 유지한다. */
export function serializeQuery(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.status !== 'all') params.set('status', query.status);
  if (query.q.trim()) params.set('q', query.q);
  if (query.sort.key !== DEFAULT_SORT.key || query.sort.dir !== DEFAULT_SORT.dir) {
    params.set('sort', `${query.sort.key}.${query.sort.dir}`);
  }
  if (query.page > 1) params.set('page', String(query.page));
  const text = params.toString();
  return text ? `?${text}` : '';
}

function normalize(text: string) {
  return text.normalize('NFC').toLowerCase().replace(/\s+/g, '');
}

/** 주문번호 또는 고객명에 검색어가 들어 있는지. 공백·대소문자 무시. */
export function matchesSearch(order: Order, q: string): boolean {
  const needle = normalize(q);
  if (!needle) return true;
  return normalize(order.id).includes(needle) || normalize(order.customer).includes(needle);
}

export function compareOrders(a: Order, b: Order, sort: Sort): number {
  const diff =
    sort.key === 'amount' ? a.amount - b.amount : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
  // 값이 같으면 주문번호로 고정해 정렬 결과가 흔들리지 않게 한다.
  const result = diff !== 0 ? diff : a.id.localeCompare(b.id, 'en', { numeric: true });
  return sort.dir === 'asc' ? result : -result;
}

export function countByStatus(orders: readonly Order[], q: string): Record<StatusFilter, number> {
  const counts = { all: 0 } as Record<StatusFilter, number>;
  for (const status of ORDER_STATUSES) counts[status] = 0;
  for (const order of orders) {
    if (!matchesSearch(order, q)) continue;
    counts.all += 1;
    counts[order.status] += 1;
  }
  return counts;
}

export type OrderPage = {
  rows: Order[];
  total: number;
  page: number;
  pageCount: number;
  from: number;
  to: number;
};

export function queryOrders(orders: readonly Order[], query: OrderQuery): OrderPage {
  const matched = orders
    .filter((order) => (query.status === 'all' || order.status === query.status) && matchesSearch(order, query.q))
    .sort((a, b) => compareOrders(a, b, query.sort));

  const total = matched.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), pageCount);
  const start = (page - 1) * PAGE_SIZE;
  const rows = matched.slice(start, start + PAGE_SIZE);

  return { rows, total, page, pageCount, from: total ? start + 1 : 0, to: start + rows.length };
}

/** 페이지 버튼 목록. 많을 때는 처음·끝·현재 주변만 남기고 'gap'으로 줄인다. */
export function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const pages = new Set([1, pageCount, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (page >= pageCount - 2) [pageCount - 3, pageCount - 2, pageCount - 1].forEach((p) => pages.add(p));

  const sorted = [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  const items: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push('gap');
    items.push(p);
  });
  return items;
}
