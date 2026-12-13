import type { Order, OrderStatus } from '../../data/orders';

export const ORDER_STATUSES: OrderStatus[] = ['Paid', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];
export const PAGE_SIZE = 10;

export type StatusFilter = OrderStatus | 'all';
export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: StatusFilter;
  search: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = {
  status: 'all',
  search: '',
  sort: 'orderedAt',
  dir: 'desc',
  page: 1,
};

function normalize(value: string) {
  return value.trim().toLocaleLowerCase().replace(/\s+/g, ' ');
}

export function matchesSearch(order: Order, search: string) {
  const term = normalize(search);
  if (!term) return true;
  // Allow "1001" as well as "ORD-1001" / "ord1001".
  const compactTerm = term.replace(/[\s-]/g, '');
  const compactId = order.id.toLocaleLowerCase().replace(/-/g, '');
  return compactId.includes(compactTerm) || normalize(order.customer).includes(term);
}

function compare(a: Order, b: Order, key: SortKey) {
  if (key === 'amount') return a.amount - b.amount;
  return Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
}

/** Orders matching search only — used for per-status counts on the filter. */
export function searchOrders(orders: Order[], search: string) {
  return orders.filter((o) => matchesSearch(o, search));
}

export function countByStatus(orders: Order[]) {
  const counts = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<OrderStatus, number>;
  for (const o of orders) counts[o.status] += 1;
  return { all: orders.length, ...counts } as Record<StatusFilter, number>;
}

export function queryOrders(orders: Order[], query: OrderQuery) {
  const matched = searchOrders(orders, query.search).filter(
    (o) => query.status === 'all' || o.status === query.status,
  );

  const sign = query.dir === 'asc' ? 1 : -1;
  // Tiebreak on id so equal amounts/dates keep a stable order across pages.
  const sorted = [...matched].sort(
    (a, b) => sign * compare(a, b, query.sort) || a.id.localeCompare(b.id),
  );

  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    rows: sorted.slice(start, start + PAGE_SIZE),
    total,
    page,
    pageCount,
    rangeStart: total === 0 ? 0 : start + 1,
    rangeEnd: Math.min(start + PAGE_SIZE, total),
  };
}

// --- URL <-> query, so filters survive refresh and links can be shared ---

export function parseQuery(search: string): OrderQuery {
  const p = new URLSearchParams(search);
  const status = p.get('status');
  const sort = p.get('sort');
  const dir = p.get('dir');
  const page = Number.parseInt(p.get('page') ?? '', 10);
  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'all',
    search: p.get('q') ?? '',
    sort: sort === 'amount' || sort === 'orderedAt' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function serializeQuery(q: OrderQuery) {
  const p = new URLSearchParams();
  if (q.status !== DEFAULT_QUERY.status) p.set('status', q.status);
  if (q.search.trim()) p.set('q', q.search);
  if (q.sort !== DEFAULT_QUERY.sort) p.set('sort', q.sort);
  if (q.dir !== DEFAULT_QUERY.dir) p.set('dir', q.dir);
  if (q.page !== 1) p.set('page', String(q.page));
  const s = p.toString();
  return s ? `?${s}` : '';
}
