'use client';

import { useGetAllProductQuery } from '@/services/ecommerce';
import { ProductType } from '@/services/product';
import ProductCard from '@/components/product/ProductCard';
import CartSummary from '@/components/cart/CartSummary';

export default function Home() {
  const { data: products, isLoading, isError } = useGetAllProductQuery(undefined);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            🛍 iShop
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Powered by RTK Query
          </p>
        </div>
      </header>

      {/* Main layout */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[1fr_320px]">
        {/* Products */}
        <section>
          <h2 className="mb-5 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
            All Products
          </h2>

          {isLoading && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-40 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800"
                />
              ))}
            </div>
          )}

          {isError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
              Failed to load products. Please check your API URL.
            </div>
          )}

          {products && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product: ProductType) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* Cart Sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <h2 className="mb-5 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
            Your Cart
          </h2>
          <CartSummary />
        </aside>
      </main>
    </div>
  );
}
