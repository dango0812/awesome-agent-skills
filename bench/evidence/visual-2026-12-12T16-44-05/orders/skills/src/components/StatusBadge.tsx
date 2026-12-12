import { cva, type VariantProps } from 'class-variance-authority';
import type { OrderStatus } from '../data/orders';
import { cn } from '../lib/cn';

export const statusBadge = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
  {
    variants: {
      status: {
        결제완료: 'bg-sky-50 text-sky-800 ring-sky-600/25',
        배송준비: 'bg-amber-50 text-amber-800 ring-amber-600/30',
        배송중: 'bg-violet-50 text-violet-800 ring-violet-600/25',
        배송완료: 'bg-emerald-50 text-emerald-800 ring-emerald-600/25',
        취소: 'bg-zinc-100 text-zinc-700 ring-zinc-500/25',
      } satisfies Record<OrderStatus, string>,
    },
  },
);

const dot = cva('size-1.5 rounded-full', {
  variants: {
    status: {
      결제완료: 'bg-sky-500',
      배송준비: 'bg-amber-500',
      배송중: 'bg-violet-500',
      배송완료: 'bg-emerald-500',
      취소: 'bg-zinc-400',
    } satisfies Record<OrderStatus, string>,
  },
});

type StatusBadgeProps = Required<VariantProps<typeof statusBadge>> & { className?: string };

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadge({ status }), className)}>
      <span aria-hidden="true" className={dot({ status })} />
      {status}
    </span>
  );
}
