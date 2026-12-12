import type { Order, OrderStatus } from '../data/orders';

export const STATUSES: OrderStatus[] = ['Paid', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];
export const PAGE_SIZE = 10;

export type SortKey = 'date' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: OrderStatus | 'all';
  q: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { status: 'all', q: '', sort: 'date', dir: 'desc', page: 1 };

/** Reads the view from a query string, falling back to defaults for anything missing or invalid. */
export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number(params.get('page'));
  return {
    status: STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'all',
    q: params.get('q') ?? '',
    sort: sort === 'amount' || sort === 'date' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

/** Writes only the values that differ from the defaults, so the plain URL means the default view. */
export function toSearch(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.status !== 'all') params.set('status', query.status);
  if (query.q.trim()) params.set('q', query.q);
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) params.set('dir', query.dir);
  if (query.page > 1) params.set('page', String(query.page));
  const s = params.toString();
  return s ? `?${s}` : '';
}

// Case- and accent-insensitive, so "jose" finds "José" and "ord-1001" finds "ORD-1001".
function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function matchesSearch(order: Order, q: string): boolean {
  const needle = fold(q.trim());
  if (!needle) return true;
  return fold(order.id).includes(needle) || fold(order.customer).includes(needle);
}

export type QueryResult = {
  rows: Order[];
  total: number;
  page: number;
  pageCount: number;
  /** Orders per status after search, before the status filter. */
  statusCounts: Record<OrderStatus | 'all', number>;
};

/** Page numbers to show, with 'gap' for skipped runs: 1 … 4 5 6 … 20. Always keeps the first, last and neighbours. */
export function pageWindow(page: number, pageCount: number): (number | 'gap')[] {
  const keep = new Set([1, pageCount, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pageCount));
  // Fill a single skipped page instead of showing a gap for it.
  for (const n of [...keep]) {
    if (keep.has(n + 2) && n + 1 <= pageCount) keep.add(n + 1);
  }
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push('gap');
    out.push(n);
  });
  return out;
}

export function runQuery(orders: Order[], query: OrderQuery): QueryResult {
  const searched = orders.filter((o) => matchesSearch(o, query.q));

  const statusCounts = { all: searched.length } as QueryResult['statusCounts'];
  for (const s of STATUSES) statusCounts[s] = 0;
  for (const o of searched) statusCounts[o.status]++;

  const filtered = query.status === 'all' ? searched : searched.filter((o) => o.status === query.status);

  const sign = query.dir === 'asc' ? 1 : -1;
  const value = (o: Order) => (query.sort === 'amount' ? o.amount : Date.parse(o.orderedAt));
  // Ties fall back to the order number so equal rows keep a fixed place across pages.
  const sorted = [...filtered].sort(
    (a, b) => sign * (value(a) - value(b)) || sign * a.id.localeCompare(b.id, 'en', { numeric: true }),
  );

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(query.page, pageCount);
  const rows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return { rows, total: sorted.length, page, pageCount, statusCounts };
}
