import type { Order, OrderStatus } from '../../data/orders';

export const ORDER_STATUSES: readonly OrderStatus[] = [
  'Paid',
  'Preparing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const PAGE_SIZE = 10;

export type StatusFilter = OrderStatus | 'All';
export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: StatusFilter;
  search: string;
  sortKey: SortKey;
  sortDir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = {
  status: 'All',
  search: '',
  sortKey: 'orderedAt',
  sortDir: 'desc',
  page: 1,
};

const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');

/** Matches order number (with or without the "ORD-" prefix) or customer name. */
export function matchesSearch(order: Order, search: string) {
  const term = normalize(search);
  if (!term) return true;
  return normalize(order.id).includes(term) || normalize(order.customer).includes(term);
}

function compare(a: Order, b: Order, key: SortKey) {
  const diff =
    key === 'amount'
      ? a.amount - b.amount
      : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
  // Tie-break on order number so ordering is stable across pages.
  return diff !== 0 ? diff : a.id.localeCompare(b.id);
}

export function runOrderQuery(all: readonly Order[], query: OrderQuery) {
  const searched = all.filter((o) => matchesSearch(o, query.search));

  const statusCounts = { All: searched.length } as Record<StatusFilter, number>;
  for (const s of ORDER_STATUSES) statusCounts[s] = 0;
  for (const o of searched) statusCounts[o.status]++;

  const filtered =
    query.status === 'All' ? searched : searched.filter((o) => o.status === query.status);

  const sign = query.sortDir === 'asc' ? 1 : -1;
  const sorted = [...filtered].sort((a, b) => sign * compare(a, b, query.sortKey));

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, query.page), pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    rows: sorted.slice(start, start + PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
    rangeStart: sorted.length === 0 ? 0 : start + 1,
    rangeEnd: Math.min(start + PAGE_SIZE, sorted.length),
    statusCounts,
  };
}

/* ---------- URL <-> query (so filters survive refresh and can be shared) ---------- */

export function queryFromSearchParams(params: URLSearchParams): OrderQuery {
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number.parseInt(params.get('page') ?? '', 10);

  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'All',
    search: params.get('q') ?? '',
    sortKey: sort === 'amount' || sort === 'orderedAt' ? sort : DEFAULT_QUERY.sortKey,
    sortDir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.sortDir,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function queryToSearchParams(query: OrderQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.status !== DEFAULT_QUERY.status) params.set('status', query.status);
  if (query.search.trim()) params.set('q', query.search);
  if (query.sortKey !== DEFAULT_QUERY.sortKey) params.set('sort', query.sortKey);
  if (query.sortDir !== DEFAULT_QUERY.sortDir) params.set('dir', query.sortDir);
  if (query.page !== 1) params.set('page', String(query.page));
  return params;
}
