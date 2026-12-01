"use client";

import { addToCart } from "@/lib/feature/cart/cartSlice";
import type { ProductInterface } from "@/lib/feature/cart/cart-type";
import { useAppDispatch } from "@/lib/hooks";
import { mockProducts } from "@/lib/feature/cart/product-data";

const products: ProductInterface[] = mockProducts;

export default function ProductListComponent() {
  const dispatch = useAppDispatch();

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div
          key={product.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-md"
        >
          {/* Image */}
          <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-100">
            <img
              src={product.images}
              alt={product.titile}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm">
              {product.category}
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="line-clamp-2 text-base font-semibold text-zinc-900">
                {product.titile}
              </h3>
              <p className="mt-2 text-lg font-bold text-zinc-900">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dispatch(addToCart(product))}
              className="mt-5 w-full cursor-pointer rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.98]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}