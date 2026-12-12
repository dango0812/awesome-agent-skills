import { cva } from 'class-variance-authority';
import type { OrderStatus } from '../data/orders';

// Dark text on a pale tint keeps every label above 4.5:1; the word itself carries the meaning.
const statusBadge = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        Paid: 'bg-sky-50 text-sky-800 ring-sky-200',
        Preparing: 'bg-amber-50 text-amber-900 ring-amber-200',
        Shipped: 'bg-violet-50 text-violet-800 ring-violet-200',
        Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
        Cancelled: 'bg-zinc-100 text-zinc-700 ring-zinc-300',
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

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={statusBadge({ status })}>
      <span aria-hidden="true" className={dot({ status })} />
      {status}
    </span>
  );
}
