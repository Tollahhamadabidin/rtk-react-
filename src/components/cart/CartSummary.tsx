'use client';

import { useAppDispatch, useAppSelector } from '@/store/hook';
import { removeFromCart, clearCart } from '@/features/cartSlice/cartSlice';

export default function CartSummary() {
  const dispatch = useAppDispatch();
  const { items, totalQuantity, totalPrice } = useAppSelector((state) => state.cart);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
        <span className="text-3xl">🛒</span>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
        <h2 className="font-semibold text-zinc-800 dark:text-zinc-100">
          Cart{' '}
          <span className="ml-1 rounded-full bg-zinc-900 px-2 py-0.5 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900">
            {totalQuantity}
          </span>
        </h2>
        <button
          onClick={() => dispatch(clearCart())}
          className="text-xs text-red-500 hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Items */}
      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {items.map((item) => (
          <li key={item.id} className="flex items-start justify-between gap-3 px-5 py-3">
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">
                {item.title}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.quantity} × ${item.price.toFixed(2)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-xs text-red-400 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="border-t border-zinc-100 px-5 py-4 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-zinc-700 dark:text-zinc-300">Total</span>
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <button className="mt-3 w-full rounded-xl bg-zinc-900 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
          Checkout
        </button>
      </div>
    </div>
  );
}
