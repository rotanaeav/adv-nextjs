"use client";

import React from "react";
import { useGetAllProductsQuery } from "@/lib/services/ecommerce";

interface Product {
  id: string | number;
  title: string;
}

export default function ProductRTK() {
  const { data, isLoading, isError } = useGetAllProductsQuery(undefined);

  if (isLoading) return <div>Loading products...</div>;
  if (isError || !data) return <div>Failed to load products.</div>;

  return (
    <div>
      {data.products.map(({ title, id }: Product) => (
        <h1 key={id}>{title}</h1>
      ))}
    </div>
  );
}