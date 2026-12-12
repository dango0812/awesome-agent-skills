import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import type { OrderStatus } from '../data/orders';
import { cn } from '../lib/utils';

export const statusBadge = cva(
  'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
  {
    variants: {
      status: {
        결제완료: 'bg-sky-50 text-sky-800 ring-sky-200',
        배송준비: 'bg-amber-50 text-amber-800 ring-amber-200',
        배송중: 'bg-violet-50 text-violet-800 ring-violet-200',
        배송완료: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
        취소: 'bg-stone-100 text-stone-600 ring-stone-200',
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
      취소: 'bg-stone-400',
    } satisfies Record<OrderStatus, string>,
  },
});

type StatusBadgeProps = Omit<ComponentProps<'span'>, 'children'> &
  VariantProps<typeof statusBadge> & { status: OrderStatus };

export function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadge({ status }), className)} {...props}>
      <span className={dot({ status })} aria-hidden="true" />
      {status}
    </span>
  );
}
