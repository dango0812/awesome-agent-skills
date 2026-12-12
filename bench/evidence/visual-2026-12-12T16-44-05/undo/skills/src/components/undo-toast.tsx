import { useEffect, useRef, useState } from 'react';

type UndoToastProps = {
  message: string;
  durationMs: number;
  onUndo: () => void;
  onExpire: () => void;
};

function useDocumentHidden() {
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return hidden;
}

export function UndoToast({ message, durationMs, onUndo, onExpire }: UndoToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const documentHidden = useDocumentHidden();
  const paused = hovered || focused || documentHidden;

  const remainingRef = useRef(durationMs);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  // The countdown stops while the toast is hovered, focused or the tab is in the background,
  // so the undo window never runs out while someone is reaching for it.
  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onExpireRef.current(), remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, remainingRef.current - (performance.now() - startedAt));
    };
  }, [paused]);

  return (
    <li
      className="pointer-events-auto relative w-full overflow-hidden rounded-lg bg-zinc-900 text-white shadow-lg ring-1 ring-black/10 sm:w-96"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="flex items-center gap-3 py-3 pr-2 pl-4">
        <p className="min-w-0 flex-1 text-sm break-words">{message}</p>
        <button
          type="button"
          onClick={onUndo}
          className="shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          되돌리기
        </button>
        <button
          type="button"
          onClick={() => onExpireRef.current()}
          aria-label="알림 닫기"
          className="shrink-0 rounded-md p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      </div>
      <div
        aria-hidden="true"
        className="toast-countdown absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-300"
        style={{ animationDuration: `${durationMs}ms`, animationPlayState: paused ? 'paused' : 'running' }}
      />
    </li>
  );
}
