import { cva } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import type { OrderStatus } from '../../data/orders';
import { cn } from '../../lib/utils';

const statusBadge = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium',
  {
    variants: {
      status: {
        결제완료: 'border-sky-200 bg-sky-50 text-sky-800',
        배송준비: 'border-amber-200 bg-amber-50 text-amber-800',
        배송중: 'border-violet-200 bg-violet-50 text-violet-800',
        배송완료: 'border-emerald-200 bg-emerald-50 text-emerald-800',
        취소: 'border-zinc-200 bg-zinc-100 text-zinc-600',
      } satisfies Record<OrderStatus, string>,
    },
  },
);

const statusDot = cva('size-1.5 rounded-full', {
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

type StatusBadgeProps = Omit<ComponentProps<'span'>, 'children'> & { status: OrderStatus };

export function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadge({ status }), className)} {...props}>
      <span aria-hidden="true" className={statusDot({ status })} />
      {status}
    </span>
  );
}
