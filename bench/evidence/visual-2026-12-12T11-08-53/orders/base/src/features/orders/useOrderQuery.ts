import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Order, OrderStatus } from '../../data/orders';

export const ORDER_STATUSES: OrderStatus[] = ['결제완료', '배송준비', '배송중', '배송완료', '취소'];
export const PAGE_SIZE = 10;

export type SortKey = 'orderedAt' | 'amount';
export type SortDir = 'asc' | 'desc';
export type StatusFilter = OrderStatus | 'all';

export type OrderQuery = {
  status: StatusFilter;
  q: string;
  sort: SortKey;
  dir: SortDir;
  page: number;
};

const DEFAULT_QUERY: OrderQuery = { status: 'all', q: '', sort: 'orderedAt', dir: 'desc', page: 1 };

// 새로고침·뒤로가기·링크 공유 시에도 조회 조건이 유지되도록 URL 쿼리와 동기화한다.
function readFromUrl(): OrderQuery {
  const p = new URLSearchParams(window.location.search);
  const status = p.get('status');
  const sort = p.get('sort');
  const dir = p.get('dir');
  const page = Number(p.get('page'));
  return {
    status: ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : 'all',
    q: p.get('q') ?? '',
    sort: sort === 'amount' || sort === 'orderedAt' ? sort : DEFAULT_QUERY.sort,
    dir: dir === 'asc' || dir === 'desc' ? dir : DEFAULT_QUERY.dir,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

function writeToUrl(query: OrderQuery) {
  const p = new URLSearchParams(window.location.search);
  const set = (key: keyof OrderQuery, value: string) =>
    value === String(DEFAULT_QUERY[key]) ? p.delete(key) : p.set(key, value);
  set('status', query.status);
  set('q', query.q);
  set('sort', query.sort);
  set('dir', query.dir);
  set('page', String(query.page));
  const search = p.toString();
  const url = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
  window.history.replaceState(window.history.state, '', url);
}

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, '');
}

export function useOrderQuery(orders: Order[]) {
  const [query, setQuery] = useState<OrderQuery>(readFromUrl);

  useEffect(() => writeToUrl(query), [query]);

  useEffect(() => {
    const onPop = () => setQuery(readFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // 조건이 바뀌면 1페이지로 돌아간다. 페이지 이동만 page를 유지한다.
  const update = useCallback((patch: Partial<Omit<OrderQuery, 'page'>>) => {
    setQuery((prev) => ({ ...prev, ...patch, page: 1 }));
  }, []);
  const setPage = useCallback((page: number) => setQuery((prev) => ({ ...prev, page })), []);

  const searched = useMemo(() => {
    const needle = normalize(query.q);
    if (!needle) return orders;
    return orders.filter(
      (o) => normalize(o.id).includes(needle) || normalize(o.customer).includes(needle),
    );
  }, [orders, query.q]);

  const statusCounts = useMemo(() => {
    const counts = Object.fromEntries(ORDER_STATUSES.map((s) => [s, 0])) as Record<OrderStatus, number>;
    for (const o of searched) counts[o.status]++;
    return { all: searched.length, ...counts } as Record<StatusFilter, number>;
  }, [searched]);

  const sorted = useMemo(() => {
    const filtered = query.status === 'all' ? searched : searched.filter((o) => o.status === query.status);
    const sign = query.dir === 'asc' ? 1 : -1;
    const value = (o: Order) => (query.sort === 'amount' ? o.amount : Date.parse(o.orderedAt));
    // 값이 같으면 주문번호로 정렬해 페이지 간 순서가 흔들리지 않게 한다.
    return [...filtered].sort((a, b) => sign * (value(a) - value(b)) || a.id.localeCompare(b.id));
  }, [searched, query.status, query.sort, query.dir]);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(query.page, totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const rows = sorted.slice(start, start + PAGE_SIZE);

  return {
    query: { ...query, page },
    update,
    setPage,
    reset: () => setQuery(DEFAULT_QUERY),
    rows,
    total,
    totalPages,
    range: { from: total === 0 ? 0 : start + 1, to: start + rows.length },
    statusCounts,
  };
}
