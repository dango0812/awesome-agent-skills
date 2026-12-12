import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { fetchProducts } from '../../api/products';
import type { Product } from '../../data/products';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { cn } from '../../lib/cn';
import { formatCount, formatPrice } from '../../lib/format';
import { UNDO_WINDOW_MS, useUndoableDelete } from './useUndoableDelete';

const LOW_STOCK_THRESHOLD = 5;

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready' };

export function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  // 행이 사라지거나 다시 나타난 직후 포커스를 옮길 대상(상품 id). null이면 검색창.
  const pendingFocus = useRef<{ id: string | null } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoad({ status: 'loading' });
    fetchProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setLoad({ status: 'ready' });
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoad({ status: 'error' });
      });
    return () => controller.abort();
  }, [reloadKey]);

  const { hiddenIds, remove } = useUndoableDelete({
    onDeleted: (id) => setProducts((prev) => prev.filter((p) => p.id !== id)),
    onRestored: (id) => {
      pendingFocus.current = { id };
    },
  });

  const visible = useMemo(() => products.filter((p) => !hiddenIds.has(p.id)), [products, hiddenIds]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return visible;
    return visible.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  }, [visible, deferredQuery]);

  // 렌더 후 포커스 이동. 삭제 버튼이 DOM에서 사라지면 포커스가 body로 빠지므로 이웃 행으로 옮겨 준다.
  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    const button =
      target.id != null
        ? tableRef.current?.querySelector<HTMLButtonElement>(`button[data-delete-id="${CSS.escape(target.id)}"]`)
        : null;
    (button ?? searchRef.current)?.focus();
  });

  const cancelDelete = useCallback(() => {
    if (deleteTarget) pendingFocus.current = { id: deleteTarget.id };
    setDeleteTarget(null);
  }, [deleteTarget]);

  const confirmDelete = useCallback(() => {
    if (!deleteTarget) return;
    const index = filtered.findIndex((p) => p.id === deleteTarget.id);
    const neighbor = filtered[index + 1] ?? filtered[index - 1] ?? null;
    pendingFocus.current = { id: neighbor?.id ?? null };
    remove(deleteTarget);
    setDeleteTarget(null);
  }, [deleteTarget, filtered, remove]);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight">상품 관리</h1>
          <p className="text-sm text-slate-600" aria-live="polite">
            {load.status === 'ready' ? `총 ${formatCount(visible.length)}개 상품` : ' '}
          </p>
        </header>

        <div className="mt-6">
          <label htmlFor={searchId} className="sr-only">
            상품명 또는 상품코드 검색
          </label>
          <div className="relative max-w-sm">
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
            >
              <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="상품명 또는 상품코드 검색"
              disabled={load.status !== 'ready'}
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-9 text-sm placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 disabled:bg-slate-100"
            />
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {load.status === 'error' ? (
            <StateMessage
              title="상품 목록을 불러오지 못했습니다."
              description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
              action={
                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  className="mt-4 inline-flex h-9 items-center rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  다시 시도
                </button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table ref={tableRef} className="w-full min-w-[640px] text-left text-sm" aria-busy={load.status === 'loading'}>
                <caption className="sr-only">상품 목록</caption>
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <tr>
                    <th scope="col" className="px-4 py-3">상품코드</th>
                    <th scope="col" className="px-4 py-3">상품명</th>
                    <th scope="col" className="px-4 py-3 text-right">판매가</th>
                    <th scope="col" className="px-4 py-3 text-right">재고</th>
                    <th scope="col" className="px-4 py-3 text-right">
                      <span className="sr-only">관리</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {load.status === 'loading'
                    ? Array.from({ length: 6 }, (_, i) => <SkeletonRow key={i} />)
                    : filtered.map((product) => (
                        <ProductRow key={product.id} product={product} onDelete={setDeleteTarget} />
                      ))}
                </tbody>
              </table>
              {load.status === 'ready' && filtered.length === 0 && (
                <StateMessage
                  title={deferredQuery.trim() ? `'${deferredQuery.trim()}'에 대한 검색 결과가 없습니다.` : '등록된 상품이 없습니다.'}
                  description={deferredQuery.trim() ? '검색어를 확인하거나 다른 키워드로 검색해 보세요.' : undefined}
                />
              )}
            </div>
          )}
        </div>
      </main>

      <ConfirmDialog
        open={deleteTarget != null}
        tone="danger"
        title="상품을 삭제할까요?"
        description={
          deleteTarget && (
            <>
              <strong className="font-semibold text-slate-900">{deleteTarget.name}</strong>
              <span className="text-slate-500"> ({deleteTarget.id})</span> 상품이 목록에서 삭제됩니다.
              <br />
              삭제 후 {UNDO_WINDOW_MS / 1000}초 동안 되돌릴 수 있습니다.
            </>
          )
        }
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

function ProductRow({ product, onDelete }: { product: Product; onDelete: (product: Product) => void }) {
  return (
    <tr className="hover:bg-slate-50/70">
      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-slate-500">{product.id}</td>
      <td className="px-4 py-3 font-medium">{product.name}</td>
      <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{formatPrice(product.price)}</td>
      <td className="px-4 py-3 text-right whitespace-nowrap">
        <StockCell stock={product.stock} />
      </td>
      <td className="px-4 py-2 text-right">
        <button
          type="button"
          data-delete-id={product.id}
          aria-label={`${product.name} 삭제`}
          onClick={() => onDelete(product)}
          className="inline-flex h-8 items-center rounded-md px-3 text-sm font-medium text-red-600 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-600"
        >
          삭제
        </button>
      </td>
    </tr>
  );
}

function StockCell({ stock }: { stock: number }) {
  const badge =
    stock === 0
      ? { label: '품절', className: 'bg-red-50 text-red-700 ring-red-600/20' }
      : stock <= LOW_STOCK_THRESHOLD
        ? { label: '품절 임박', className: 'bg-amber-50 text-amber-800 ring-amber-600/20' }
        : null;
  return (
    <span className="inline-flex items-center gap-2">
      {badge && (
        <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', badge.className)}>
          {badge.label}
        </span>
      )}
      <span className={cn('tabular-nums', stock === 0 && 'text-slate-400')}>{formatCount(stock)}</span>
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr aria-hidden="true">
      {['w-14', 'w-40', 'ml-auto w-20', 'ml-auto w-10', 'ml-auto w-10'].map((w, i) => (
        <td key={i} className="px-4 py-4">
          <div className={cn('h-3.5 animate-pulse rounded bg-slate-200', w)} />
        </td>
      ))}
    </tr>
  );
}

function StateMessage({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <p className="font-medium text-slate-900">{title}</p>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      {action}
    </div>
  );
}
