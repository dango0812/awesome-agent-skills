import { cva } from 'class-variance-authority';
import type { OrderStatus } from '../../data/orders';

const statusBadge = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        Paid: 'bg-sky-50 text-sky-800 ring-sky-600/30',
        Preparing: 'bg-amber-50 text-amber-800 ring-amber-600/30',
        Shipped: 'bg-violet-50 text-violet-800 ring-violet-600/30',
        Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
        Cancelled: 'bg-zinc-100 text-zinc-700 ring-zinc-500/30',
      } satisfies Record<OrderStatus, string>,
    },
  },
);

const dot = cva('size-1.5 shrink-0 rounded-full', {
  variants: {
    status: {
      Paid: 'bg-sky-500',
      Preparing: 'bg-amber-500',
      Shipped: 'bg-violet-500',
      Delivered: 'bg-emerald-500',
      Cancelled: 'bg-zinc-400',
    } satisfies Record<OrderStatus, string>,
  },
});

export function StatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  return (
    <span className={statusBadge({ status, className })}>
      <span aria-hidden="true" className={dot({ status })} />
      {status}
    </span>
  );
}
