import type { Order, OrderStatus } from '../data/orders';

export const ORDER_STATUSES: readonly OrderStatus[] = ['Paid', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];

export const PAGE_SIZE = 10;

export type SortKey = 'date' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: OrderStatus | 'all';
  search: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { status: 'all', search: '', sort: 'date', dir: 'desc', page: 1 };

/** Lowercases and strips accents so "jose" finds "José". */
function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function matchesSearch(order: Order, search: string): boolean {
  const term = fold(search);
  if (term === '') return true;
  // "1001" and "ord1001" should find "ORD-1001" as well as the exact id.
  const compactTerm = term.replace(/[\s-]/g, '');
  const compactId = fold(order.id).replace(/-/g, '');
  return fold(order.id).includes(term) || compactId.includes(compactTerm) || fold(order.customer).includes(term);
}

function compare(a: Order, b: Order, sort: SortKey, dir: SortDir): number {
  const diff = sort === 'amount' ? a.amount - b.amount : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
  // Tie-break on the order number so equal rows never swap between renders or pages.
  const result = diff !== 0 ? diff : a.id.localeCompare(b.id, 'en', { numeric: true });
  return dir === 'asc' ? result : -result;
}

export type OrderPage = {
  rows: Order[];
  /** Orders matching the status filter and search, before paging. */
  total: number;
  pageCount: number;
  /** The page actually shown, clamped into range. */
  page: number;
  /** 1-based index of the first and last row shown; both 0 when there are no rows. */
  from: number;
  to: number;
};

export function queryOrders(orders: readonly Order[], query: OrderQuery): OrderPage {
  const matched = orders
    .filter((o) => (query.status === 'all' || o.status === query.status) && matchesSearch(o, query.search))
    .sort((a, b) => compare(a, b, query.sort, query.dir));

  const total = matched.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), pageCount);
  const start = (page - 1) * PAGE_SIZE;
  const rows = matched.slice(start, start + PAGE_SIZE);

  return { rows, total, pageCount, page, from: total === 0 ? 0 : start + 1, to: start + rows.length };
}

export function countByStatus(orders: readonly Order[]): Record<OrderStatus | 'all', number> {
  const counts = { all: orders.length } as Record<OrderStatus | 'all', number>;
  for (const s of ORDER_STATUSES) counts[s] = 0;
  for (const o of orders) counts[o.status] += 1;
  return counts;
}

/** Reads the view from a query string, ignoring anything invalid. */
export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number.parseInt(params.get('page') ?? '', 10);

  return {
    status: ORDER_STATUSES.find((s) => s.toLowerCase() === status?.toLowerCase()) ?? DEFAULT_QUERY.status,
    search: params.get('q') ?? DEFAULT_QUERY.search,
    sort: sort === 'date' || sort === 'amount' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isFinite(page) && page >= 1 ? page : DEFAULT_QUERY.page,
  };
}

/** Writes only the values that differ from the defaults, so the plain URL stays clean. */
export function serializeQuery(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.status !== DEFAULT_QUERY.status) params.set('status', query.status.toLowerCase());
  if (query.search.trim() !== '') params.set('q', query.search);
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) params.set('dir', query.dir);
  if (query.page !== DEFAULT_QUERY.page) params.set('page', String(query.page));
  const text = params.toString();
  return text === '' ? '' : `?${text}`;
}
