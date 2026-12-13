import { cva, type VariantProps } from 'class-variance-authority';
import type { OrderStatus } from '../data/orders';
import { cn } from '../lib/cn';

export const statusBadge = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        Paid: 'bg-sky-50 text-sky-800 ring-sky-600/20',
        Preparing: 'bg-amber-50 text-amber-800 ring-amber-600/25',
        Shipped: 'bg-violet-50 text-violet-800 ring-violet-600/20',
        Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
        Cancelled: 'bg-zinc-100 text-zinc-600 ring-zinc-500/20',
      } satisfies Record<OrderStatus, string>,
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: { size: 'sm' },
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

type StatusBadgeProps = Omit<VariantProps<typeof statusBadge>, 'status'> & {
  status: OrderStatus;
  className?: string;
};

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadge({ status, size }), className)}>
      <span aria-hidden="true" className={dot({ status })} />
      {status}
    </span>
  );
}
