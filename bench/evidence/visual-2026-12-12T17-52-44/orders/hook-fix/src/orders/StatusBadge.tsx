import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { OrderStatus } from '../data/orders';

export const statusBadge = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        Paid: 'bg-sky-50 text-sky-800 ring-sky-700/20',
        Preparing: 'bg-amber-50 text-amber-800 ring-amber-700/25',
        Shipped: 'bg-violet-50 text-violet-800 ring-violet-700/20',
        Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-700/20',
        Cancelled: 'bg-zinc-100 text-zinc-700 ring-zinc-600/20',
      } satisfies Record<OrderStatus, string>,
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: { size: 'sm' },
  },
);

const dotColor: Record<OrderStatus, string> = {
  Paid: 'bg-sky-600',
  Preparing: 'bg-amber-500',
  Shipped: 'bg-violet-600',
  Delivered: 'bg-emerald-600',
  Cancelled: 'bg-zinc-400',
};

type StatusBadgeProps = { status: OrderStatus; className?: string } & Omit<VariantProps<typeof statusBadge>, 'status'>;

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  return (
    <span className={twMerge(clsx(statusBadge({ status, size }), className))}>
      <span aria-hidden="true" className={clsx('size-1.5 shrink-0 rounded-full', dotColor[status])} />
      {status}
    </span>
  );
}
