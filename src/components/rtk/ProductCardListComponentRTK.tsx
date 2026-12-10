"use client";

import Image from "next/image";
import Link from "next/link";
import { useGetAllProductsQuery } from "@/lib/services/ecommerce";

export default function ProductCardListComponentRTK() {
  const { data, isLoading, isError } = useGetAllProductsQuery();

  if (isLoading) return <h1 className="p-6 text-xl">Loading ...</h1>;
  if (isError || !data) return <h1 className="p-6 text-xl">Error....</h1>;

  return (
    <section className="mx-auto max-w-6xl p-6 text-base">
      <h1 className="mb-6 text-3xl font-bold text-zinc-900">Products</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.products.map((product) => (
          <Link
            key={product.id}
            href={`/rtk/products/${product.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:border-zinc-300 hover:shadow-md"
          >
            {product.thumbnail ? (
              <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-100">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.category && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-base font-medium text-zinc-700 backdrop-blur-sm">
                    {product.category}
                  </span>
                )}
              </div>
            ) : null}

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h2 className="line-clamp-2 text-lg font-semibold text-zinc-900">
                  {product.title}
                </h2>
                {typeof product.price === "number" && (
                  <p className="mt-2 text-lg font-bold text-zinc-900">
                    ${product.price.toFixed(2)}
                  </p>
                )}
              </div>
              <span className="mt-4 text-base font-medium text-zinc-600 group-hover:text-zinc-900">
                View details →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
