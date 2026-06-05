'use client';

import { ProductType } from '@/services/product';
import { addToCart, removeFromCart, decrementFromCart } from '@/features/cartSlice/cartSlice';
import { useAppDispatch, useAppSelector } from '@/store/hook';

type Props = {
  product: ProductType;
};

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();
  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.id === product.id)
  );

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900">
      {/* Product Info */}
      <div className="mb-4">
        <h2 className="mb-1 text-sm font-semibold text-zinc-800 dark:text-zinc-100 line-clamp-2">
          {product.title}
        </h2>
        <p className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          ${product.price.toFixed(2)}
        </p>
      </div>

      {/* Cart Controls */}
      {cartItem ? (
        <div className="flex items-center justify-between gap-2">
          {/* Decrement / Remove */}
          <button
            onClick={() => dispatch(decrementFromCart(product.id))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-lg font-bold text-zinc-600 transition hover:border-red-400 hover:bg-red-50 hover:text-red-600 dark:border-zinc-600 dark:text-zinc-300"
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span className="min-w-[1.5rem] text-center text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            {cartItem.quantity}
          </span>

          {/* Increment */}
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-lg font-bold text-zinc-600 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-600 dark:border-zinc-600 dark:text-zinc-300"
            aria-label="Increase quantity"
          >
            +
          </button>

          {/* Remove entirely */}
          <button
            onClick={() => dispatch(removeFromCart(product.id))}
            className="ml-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      ) : (
        <button
          onClick={() => dispatch(addToCart(product))}
          className="mt-auto w-full rounded-xl bg-zinc-900 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}
