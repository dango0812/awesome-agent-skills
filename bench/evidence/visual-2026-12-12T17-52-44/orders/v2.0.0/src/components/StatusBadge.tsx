import { cva, type VariantProps } from 'class-variance-authority';
import type { OrderStatus } from '../data/orders';
import { cn } from '../lib/cn';

// Text shades are 800 on 50 tints so the small label clears 4.5:1; the word itself carries the meaning.
export const statusBadge = cva(
  'inline-flex items-center whitespace-nowrap rounded-full font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        Paid: 'bg-sky-50 text-sky-800 ring-sky-600/25',
        Preparing: 'bg-amber-50 text-amber-800 ring-amber-600/30',
        Shipped: 'bg-violet-50 text-violet-800 ring-violet-600/25',
        Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-600/25',
        Cancelled: 'bg-zinc-100 text-zinc-700 ring-zinc-500/25',
      } satisfies Record<OrderStatus, string>,
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: { size: 'sm' },
  },
);

type StatusBadgeProps = { status: OrderStatus; className?: string } & Omit<VariantProps<typeof statusBadge>, 'status'>;

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  return <span className={cn(statusBadge({ status, size }), className)}>{status}</span>;
}
