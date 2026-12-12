import type { Order, OrderStatus } from '../../data/orders';

export const ORDER_STATUSES: readonly OrderStatus[] = ['결제완료', '배송준비', '배송중', '배송완료', '취소'];
export const PAGE_SIZE = 10;

export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: OrderStatus | 'all';
  q: string;
  sortKey: SortKey;
  sortDir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { status: 'all', q: '', sortKey: 'orderedAt', sortDir: 'desc', page: 1 };

const normalize = (s: string) => s.normalize('NFC').trim().toLowerCase();

export function filterOrders(orders: readonly Order[], status: OrderQuery['status'], q: string): Order[] {
  const needle = normalize(q).replace(/\s+/g, ' ');
  return orders.filter(
    (o) =>
      (status === 'all' || o.status === status) &&
      (needle === '' || normalize(o.id).includes(needle) || normalize(o.customer).includes(needle)),
  );
}

export function sortOrders(orders: readonly Order[], key: SortKey, dir: SortDir): Order[] {
  const sign = dir === 'asc' ? 1 : -1;
  const value = (o: Order) => (key === 'amount' ? o.amount : Date.parse(o.orderedAt));
  // 값이 같으면 주문번호로 정렬해 순서가 흔들리지 않게 한다.
  return [...orders].sort((a, b) => sign * (value(a) - value(b)) || a.id.localeCompare(b.id));
}

export function paginate<T>(items: readonly T[], page: number, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * size;
  return { items: items.slice(start, start + size), page: current, pageCount, start, total: items.length };
}

export function countByStatus(orders: readonly Order[]): Record<OrderQuery['status'], number> {
  const counts = { all: orders.length } as Record<OrderQuery['status'], number>;
  for (const s of ORDER_STATUSES) counts[s] = 0;
  for (const o of orders) counts[o.status] += 1;
  return counts;
}

export function parseQuery(search: string): OrderQuery {
  const p = new URLSearchParams(search);
  const status = p.get('status');
  const sort = p.get('sort')?.split('-');
  const page = Number(p.get('page'));
  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'all',
    q: (p.get('q') ?? '').slice(0, 100),
    sortKey: sort?.[0] === 'amount' ? 'amount' : 'orderedAt',
    sortDir: sort?.[1] === 'asc' ? 'asc' : 'desc',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function serializeQuery(query: OrderQuery): string {
  const p = new URLSearchParams();
  if (query.status !== 'all') p.set('status', query.status);
  if (query.q.trim()) p.set('q', query.q.trim());
  if (query.sortKey !== DEFAULT_QUERY.sortKey || query.sortDir !== DEFAULT_QUERY.sortDir)
    p.set('sort', `${query.sortKey}-${query.sortDir}`);
  if (query.page > 1) p.set('page', String(query.page));
  const s = p.toString();
  return s ? `?${s}` : '';
}
