import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

export type ToastData = {
  id: string;
  message: string;
  action?: { label: string; onAction: () => void };
};

export type DismissReason = 'timeout' | 'close' | 'action';

type ToasterProps = {
  toasts: ToastData[];
  /** How long each toast stays, in ms. The clock pauses while the toast is hovered or focused. */
  duration: number;
  onDismiss: (id: string, reason: DismissReason) => void;
};

/**
 * Visual stack of toasts. Announcements go through <LiveRegion>, not through the toasts
 * themselves, so screen readers hear each message once.
 */
export function Toaster({ toasts, duration, onDismiss }: ToasterProps) {
  if (toasts.length === 0) return null;

  return (
    <section
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 sm:left-auto sm:w-96"
    >
      <ol className="flex flex-col gap-2">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} duration={duration} onDismiss={onDismiss} />
        ))}
      </ol>
    </section>
  );
}

function ToastItem({
  toast,
  duration,
  onDismiss,
}: {
  toast: ToastData;
  duration: number;
  onDismiss: ToasterProps['onDismiss'];
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  const remaining = useRef(duration);
  const dismissRef = useRef(onDismiss);
  useEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (paused) return;
    const startedAt = Date.now();
    const timer = window.setTimeout(() => dismissRef.current(toast.id, 'timeout'), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
    };
  }, [paused, toast.id]);

  return (
    <li
      className="pointer-events-auto relative overflow-hidden rounded-lg bg-ink text-canvas shadow-lg motion-safe:animate-toast-in"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="flex items-center gap-2 py-2 ps-4 pe-2">
        <p className="min-w-0 flex-1 py-1.5 text-sm [overflow-wrap:anywhere]">{toast.message}</p>
        {toast.action ? (
          <button
            type="button"
            className="h-9 shrink-0 rounded-md px-3 text-sm font-semibold text-accent-on-ink hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-ink"
            onClick={() => {
              toast.action?.onAction();
              onDismiss(toast.id, 'action');
            }}
          >
            {toast.action.label}
          </button>
        ) : null}
        <button
          type="button"
          aria-label="Dismiss notification"
          className="grid size-9 shrink-0 place-items-center rounded-md text-canvas/80 hover:bg-white/10 hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-ink"
          onClick={() => onDismiss(toast.id, 'close')}
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="size-4">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {/* Time left before the toast closes; frozen while paused. */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-on-ink/70 animate-countdown motion-reduce:hidden',
          paused && '[animation-play-state:paused]',
        )}
        style={{ animationDuration: `${duration}ms` }}
      />
    </li>
  );
}

/**
 * A polite status region that is mounted empty and stays mounted, so each new message is
 * announced. Clearing before writing makes a repeated message announce again.
 */
export function LiveRegion({ message }: { message: { id: number; text: string } | null }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !message) return;
    node.textContent = '';
    const timer = window.setTimeout(() => {
      node.textContent = message.text;
    }, 100);
    return () => window.clearTimeout(timer);
  }, [message]);

  return <div ref={ref} role="status" className="sr-only" />;
}
