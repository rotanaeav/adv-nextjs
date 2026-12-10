"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type Product,
  useGetSingleProductByIdQuery,
} from "@/lib/services/ecommerce";

type ProductIdType = {
  id: number | string;
  initialProduct?: Product;
};

export default function SingleProductCardComponentRTK({
  id,
  initialProduct,
}: ProductIdType) {
  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);
  const product = data ?? initialProduct;

  if (isLoading && !product) {
    return <div className="p-6 text-base">Loading ...</div>;
  }
  if ((isError && !product) || !product) {
    return <div className="p-6 text-base">Error....</div>;
  }

  return (
    <main className="mx-auto max-w-2xl p-6 text-base">
      <Link
        href="/rtk/products"
        className="mb-4 inline-block text-base font-medium text-zinc-600 hover:text-zinc-900"
      >
        ← Back to products
      </Link>

      <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        {product.thumbnail && (
          <div className="relative mb-5 aspect-4/3 w-full overflow-hidden rounded-xl bg-zinc-100">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
          </div>
        )}

        <div className="space-y-3 text-zinc-900">
          <p className="text-base text-zinc-500">ProductID: {id}</p>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          {product.description && (
            <p className="text-base leading-relaxed text-zinc-600">
              {product.description}
            </p>
          )}
          {typeof product.price === "number" && (
            <p className="pt-2 text-xl font-semibold">
              ${product.price.toFixed(2)}
            </p>
          )}
        </div>
      </article>
    </main>
  );
}
