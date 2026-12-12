import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react';
import type { Product } from '../../data/products';
import { UNDO_WINDOW_MS } from './undo-window';

type UndoToastProps = {
  product: Product;
  onUndo: (productId: string) => void;
  /** 시간이 다 되었거나 사용자가 닫았을 때. 이후로는 되돌릴 수 없다. */
  onDismiss: (productId: string, reason: 'timeout' | 'closed') => void;
};

function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

function usePageHidden() {
  return useSyncExternalStore(subscribeVisibility, () => document.hidden, () => false);
}

export function UndoToast({ product, onUndo, onDismiss }: UndoToastProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isPageHidden = usePageHidden();
  const isPaused = isHovered || hasFocus || isPageHidden;
  const remainingMsRef = useRef(UNDO_WINDOW_MS);

  const expire = useEffectEvent(() => onDismiss(product.id, 'timeout'));

  // 멈춘 동안 남은 시간을 보존했다가 다시 이어서 센다
  useEffect(() => {
    if (isPaused) return;
    const startedAt = performance.now();
    const timer = setTimeout(expire, Math.max(remainingMsRef.current, 0));
    return () => {
      clearTimeout(timer);
      remainingMsRef.current -= performance.now() - startedAt;
    };
  }, [isPaused]);

  return (
    <li
      data-undo-toast={product.id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      className="pointer-events-auto relative overflow-hidden rounded-lg bg-toast text-toast-ink shadow-lg"
    >
      <div className="flex items-center gap-2 py-2 pr-2 pl-4">
        <p className="min-w-0 flex-1 py-1.5 text-sm [overflow-wrap:anywhere]">‘{product.name}’ 상품을 삭제했어요.</p>
        <button
          type="button"
          onClick={() => onUndo(product.id)}
          className="min-h-9 shrink-0 rounded-md px-3 text-sm font-semibold text-toast-accent transition-colors hover:bg-white/10"
        >
          되돌리기
        </button>
        <button
          type="button"
          aria-label="알림 닫기"
          onClick={() => onDismiss(product.id, 'closed')}
          className="grid size-9 shrink-0 place-items-center rounded-md text-toast-ink/80 transition-colors hover:bg-white/10 hover:text-toast-ink"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-toast-accent motion-reduce:hidden"
        style={{
          animation: `toast-countdown ${UNDO_WINDOW_MS}ms linear forwards`,
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      />
    </li>
  );
}
