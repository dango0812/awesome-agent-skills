import type { Order, OrderStatus } from '../../data/orders';

export const ORDER_STATUSES: OrderStatus[] = ['Paid', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];
export const PAGE_SIZE = 10;

export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';

export type OrderQuery = {
  status: OrderStatus | 'all';
  q: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

export const DEFAULT_QUERY: OrderQuery = { status: 'all', q: '', sort: 'orderedAt', dir: 'desc', page: 1 };

// Reads the query from the URL, falling back to defaults for anything missing or invalid,
// so a hand-edited or stale link never breaks the screen.
export function parseQuery(search: string): OrderQuery {
  const params = new URLSearchParams(search);
  const status = params.get('status');
  const sort = params.get('sort');
  const dir = params.get('dir');
  const page = Number.parseInt(params.get('page') ?? '', 10);
  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : DEFAULT_QUERY.status,
    q: params.get('q') ?? DEFAULT_QUERY.q,
    sort: sort === 'amount' || sort === 'orderedAt' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isFinite(page) && page > 0 ? page : DEFAULT_QUERY.page,
  };
}

// Writes only non-default values so shared links stay short.
export function serializeQuery(query: OrderQuery): string {
  const params = new URLSearchParams();
  if (query.status !== DEFAULT_QUERY.status) params.set('status', query.status);
  if (query.q.trim()) params.set('q', query.q);
  if (query.sort !== DEFAULT_QUERY.sort) params.set('sort', query.sort);
  if (query.dir !== DEFAULT_QUERY.dir) params.set('dir', query.dir);
  if (query.page !== DEFAULT_QUERY.page) params.set('page', String(query.page));
  const s = params.toString();
  return s ? `?${s}` : '';
}

const normalize = (s: string) => s.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();

export function matchesSearch(order: Order, q: string): boolean {
  const needle = normalize(q);
  if (!needle) return true;
  return normalize(order.id).includes(needle) || normalize(order.customer).includes(needle);
}

export function countByStatus(list: Order[]): Record<OrderStatus | 'all', number> {
  const counts = { all: list.length } as Record<OrderStatus | 'all', number>;
  for (const s of ORDER_STATUSES) counts[s] = 0;
  for (const o of list) counts[o.status] += 1;
  return counts;
}

export function applyQuery(list: Order[], query: OrderQuery) {
  const searched = list.filter((o) => matchesSearch(o, query.q));
  const filtered = query.status === 'all' ? searched : searched.filter((o) => o.status === query.status);

  const sign = query.dir === 'asc' ? 1 : -1;
  const sorted = [...filtered].sort((a, b) => {
    const diff =
      query.sort === 'amount' ? a.amount - b.amount : Date.parse(a.orderedAt) - Date.parse(b.orderedAt);
    // Tie-break on id so equal values keep a stable order across pages.
    return diff !== 0 ? sign * diff : a.id.localeCompare(b.id);
  });

  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(query.page, pageCount);
  const start = (page - 1) * PAGE_SIZE;

  return {
    // Status counts follow the search, so each filter shows how many results it would give.
    counts: countByStatus(searched),
    total: sorted.length,
    page,
    pageCount,
    start,
    rows: sorted.slice(start, start + PAGE_SIZE),
  };
}
