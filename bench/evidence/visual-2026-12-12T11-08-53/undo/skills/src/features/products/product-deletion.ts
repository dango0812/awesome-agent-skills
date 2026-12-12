import type { Product } from '../../data/products';

export const MAX_VISIBLE_TOASTS = 3;

export type DeletionToast = {
  product: Product;
};

export type ProductDeletionState = {
  /** 목록에서 빠진 상품. 되돌리기 대기 중인 것과 확정된 것을 모두 포함한다. */
  removedIds: ReadonlySet<string>;
  /** 되돌리기가 아직 가능한 삭제. 오래된 것이 앞에 온다. */
  toasts: readonly DeletionToast[];
};

export type ProductDeletionAction =
  | { type: 'delete'; product: Product }
  | { type: 'undo'; productId: string }
  | { type: 'dismiss'; productId: string };

export const initialProductDeletionState: ProductDeletionState = {
  removedIds: new Set(),
  toasts: [],
};

export function productDeletionReducer(
  state: ProductDeletionState,
  action: ProductDeletionAction,
): ProductDeletionState {
  switch (action.type) {
    case 'delete': {
      if (state.removedIds.has(action.product.id)) return state;
      const toasts = [...state.toasts, { product: action.product }];
      return {
        removedIds: new Set(state.removedIds).add(action.product.id),
        // 한도를 넘으면 가장 오래된 알림부터 확정한다
        toasts: toasts.slice(-MAX_VISIBLE_TOASTS),
      };
    }
    case 'undo': {
      if (!state.toasts.some((toast) => toast.product.id === action.productId)) return state;
      const removedIds = new Set(state.removedIds);
      removedIds.delete(action.productId);
      return {
        removedIds,
        toasts: state.toasts.filter((toast) => toast.product.id !== action.productId),
      };
    }
    case 'dismiss': {
      if (!state.toasts.some((toast) => toast.product.id === action.productId)) return state;
      return {
        ...state,
        toasts: state.toasts.filter((toast) => toast.product.id !== action.productId),
      };
    }
    default: {
      const unreachable: never = action;
      return unreachable;
    }
  }
}

/** 원본 순서를 유지하므로 되돌린 상품은 원래 자리로 돌아온다. */
export function selectVisibleProducts(products: readonly Product[], state: ProductDeletionState): Product[] {
  return products.filter((product) => !state.removedIds.has(product.id));
}
