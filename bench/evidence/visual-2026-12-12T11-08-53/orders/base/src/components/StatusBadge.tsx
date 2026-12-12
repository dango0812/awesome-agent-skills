import { cva } from 'class-variance-authority';
import type { OrderStatus } from '../data/orders';
import { cn } from '../lib/cn';

const statusVariants = {
  결제완료: 'bg-blue-50 text-blue-700 ring-blue-600/20 [--dot:var(--color-blue-500)]',
  배송준비: 'bg-amber-50 text-amber-800 ring-amber-600/25 [--dot:var(--color-amber-500)]',
  배송중: 'bg-violet-50 text-violet-700 ring-violet-600/20 [--dot:var(--color-violet-500)]',
  배송완료: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 [--dot:var(--color-emerald-500)]',
  취소: 'bg-zinc-100 text-zinc-600 ring-zinc-500/20 [--dot:var(--color-zinc-400)]',
} satisfies Record<OrderStatus, string>;

export const statusBadge = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full font-medium ring-1 ring-inset',
  {
    variants: {
      status: statusVariants,
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: { size: 'sm' },
  },
);

type StatusBadgeProps = {
  status: OrderStatus;
  size?: 'sm' | 'md';
  className?: string;
};

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadge({ status, size }), className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-(--dot)" />
      {status}
    </span>
  );
}
