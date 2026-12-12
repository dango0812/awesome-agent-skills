import { useCallback, useEffect, useRef, useState } from 'react';
import { deleteProduct } from '../../api/products';
import type { Product } from '../../data/products';
import { useToast } from '../../components/toast/ToastProvider';

export const UNDO_WINDOW_MS = 5000;

type Options = {
  /** 서버 삭제가 확정된 뒤 목록에서 제거한다. */
  onDeleted: (id: string) => void;
  /** 되돌리기로 행이 다시 나타났을 때(포커스 복원 등). */
  onRestored?: (id: string) => void;
};

/**
 * "지연 커밋" 방식 삭제: 확인 즉시 목록에서 숨기고, 되돌리기 시간이 지나야 실제 API를 호출한다.
 * - 되돌리기 → API 호출 없이 다시 표시
 * - 시간 만료/토스트 닫기/토스트 밀려남 → API 호출, 실패 시 행 복원 + 오류 토스트(다시 시도)
 * - 화면 이탈 → 대기 중인 삭제를 즉시 커밋, 새로고침/탭 닫기는 브라우저 경고
 */
export function useUndoableDelete({ onDeleted, onRestored }: Options) {
  const toast = useToast();
  const [hiddenIds, setHiddenIds] = useState<ReadonlySet<string>>(() => new Set());
  // 아직 취소 가능한(=API 미호출) 삭제. 커밋/취소가 정확히 한 번만 일어나도록 보장하는 가드다.
  const cancellable = useRef(new Set<string>());

  const callbacks = useRef({ onDeleted, onRestored });
  callbacks.current = { onDeleted, onRestored };

  const setHidden = useCallback((id: string, hidden: boolean) => {
    setHiddenIds((prev) => {
      if (prev.has(id) === hidden) return prev;
      const next = new Set(prev);
      if (hidden) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const commit = useCallback(
    async function commit(product: Product) {
      if (!cancellable.current.delete(product.id)) return;
      try {
        await deleteProduct(product.id);
        callbacks.current.onDeleted(product.id);
        setHidden(product.id, false);
      } catch {
        setHidden(product.id, false);
        toast.show({
          tone: 'error',
          message: `'${product.name}' 삭제에 실패했습니다.`,
          duration: 8000,
          action: { label: '다시 시도' },
          onClose: (reason) => {
            if (reason !== 'action') return;
            cancellable.current.add(product.id);
            setHidden(product.id, true);
            void commit(product);
          },
        });
      }
    },
    [setHidden, toast],
  );

  const undo = useCallback(
    (id: string) => {
      if (!cancellable.current.delete(id)) return;
      setHidden(id, false);
      callbacks.current.onRestored?.(id);
    },
    [setHidden],
  );

  const remove = useCallback(
    (product: Product) => {
      if (cancellable.current.has(product.id)) return;
      cancellable.current.add(product.id);
      setHidden(product.id, true);
      toast.show({
        message: `'${product.name}' 상품을 삭제했습니다.`,
        duration: UNDO_WINDOW_MS,
        action: { label: '되돌리기' },
        onClose: (reason) => (reason === 'action' ? undo(product.id) : void commit(product)),
      });
    },
    [commit, toast, undo],
  );

  useEffect(() => {
    const pending = cancellable.current;
    const warnBeforeUnload = (e: BeforeUnloadEvent) => {
      if (pending.size > 0) e.preventDefault();
    };
    window.addEventListener('beforeunload', warnBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', warnBeforeUnload);
      // 라우트 이동 등으로 언마운트되면 사용자의 삭제 의도대로 바로 커밋한다.
      pending.forEach((id) => void deleteProduct(id).catch(() => {}));
      pending.clear();
    };
  }, []);

  return { hiddenIds, remove };
}
