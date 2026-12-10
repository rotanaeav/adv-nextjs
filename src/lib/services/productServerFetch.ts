import { cache } from "react";
import type { Product, ProductsResponse } from "./ecommerce";

const API_BASE = process.env.NEXT_PUBLIC_API!;

export const getProductById = cache(
  async (id: string): Promise<Product | null> => {
    try {
      const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`);
      if (!res.ok) return null;
      return (await res.json()) as Product;
    } catch {
      return null;
    }
  }
);

export const getAllProducts = cache(async (): Promise<Product[]> => {
  try {
    const res = await fetch(`${API_BASE}/products?limit=0`);
    if (!res.ok) return [];
    const data = (await res.json()) as ProductsResponse;
    return data.products ?? [];
  } catch {
    return [];
  }
});
