"use client";

import Link from "next/link";
import { useGetSingleProductByIdQuery } from "@/lib/services/ecommerce";

type ProductIdType = {
  id: number | string;
};

export default function SingleProductCardComponentRTK({ id }: ProductIdType) {
  const { data, isLoading, isError } = useGetSingleProductByIdQuery(id);

  if (isLoading) return <div className="p-6">Loading ...</div>;
  if (isError && !data) return <div className="p-6">Error....</div>;

  return (
    <div className="mx-auto max-w-2xl p-6">
      <Link
        href="/rtk/products"
        className="mb-4 inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900"
      >
        ← Back to products
      </Link>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        {data?.thumbnail && (
          <div className="mb-5 aspect-4/3 w-full overflow-hidden rounded-xl bg-zinc-100">
            <img
              src={data.thumbnail}
              alt={data.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-2 text-zinc-900">
          <p className="text-sm text-zinc-500">ProductID: {id}</p>
          <h1 className="text-xl font-bold">Product Title: {data?.title}</h1>
          {data?.description && (
            <p className="text-sm text-zinc-600">{data.description}</p>
          )}
          {typeof data?.price === "number" && (
            <p className="pt-2 text-lg font-semibold">${data.price.toFixed(2)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
