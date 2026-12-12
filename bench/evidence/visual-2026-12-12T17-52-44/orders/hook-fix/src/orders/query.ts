import type { Order, OrderStatus } from '../data/orders';

export const ORDER_STATUSES: OrderStatus[] = ['Paid', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];
export const PAGE_SIZE = 10;

export type SortKey = 'date' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  q: string;
  status: OrderStatus | 'all';
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { q: '', status: 'all', sort: 'date', dir: 'desc', page: 1 };

// Case- and accent-insensitive, so "jose" finds "José".
function normalize(text: string): string {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function matchesSearch(order: Order, q: string): boolean {
  const needle = normalize(q);
  if (!needle) return true;
  return normalize(order.id).includes(needle) || normalize(order.customer).includes(needle);
}

export function filterOrders(orders: Order[], q: string, status: OrderQuery['status']): Order[] {
  return orders.filter((o) => (status === 'all' || o.status === status) && matchesSearch(o, q));
}

export function sortOrders(orders: Order[], sort: SortKey, dir: SortDir): Order[] {
  const sign = dir === 'asc' ? 1 : -1;
  const value = (o: Order) => (sort === 'amount' ? o.amount : Date.parse(o.orderedAt));
  // Tie-break on id so equal values keep a fixed order between renders.
  return [...orders].sort((a, b) => sign * (value(a) - value(b)) || a.id.localeCompare(b.id));
}

export function paginate<T>(items: T[], page: number, pageSize = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), page: current, pageCount, start, total: items.length };
}

export function runQuery(orders: Order[], query: OrderQuery) {
  const filtered = filterOrders(orders, query.q, query.status);
  return paginate(sortOrders(filtered, query.sort, query.dir), query.page);
}

export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number.parseInt(params.get('page') ?? '', 10);
  return {
    q: params.get('q') ?? '',
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'all',
    sort: sort === 'amount' ? 'amount' : 'date',
    dir: dir === 'asc' ? 'asc' : 'desc',
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

// Only non-default values go in the URL, so a plain link stays plain.
export function serializeQuery(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.q) params.set('q', query.q);
  if (query.status !== DEFAULT_QUERY.status) params.set('status', query.status);
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) params.set('dir', query.dir);
  if (query.page !== DEFAULT_QUERY.page) params.set('page', String(query.page));
  const s = params.toString();
  return s ? `?${s}` : '';
}
