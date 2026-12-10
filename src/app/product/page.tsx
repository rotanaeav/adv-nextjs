import type { Metadata } from "next";
import CartComponent from "@/components/cart/CartComponent";
import ProductListComponent from "@/components/product/ProductListComponent";

export const metadata: Metadata = {
  title: "Shop & Cart",
  description: "Explore local products and manage your shopping cart at RTN Store.",
  alternates: {
    canonical: "/product",
  },
};

export default function ProductPage() {
  return (
    <div className="grid grid-cols-[2fr_1fr] gap-6 p-6 text-base">
      <ProductListComponent />
      <CartComponent />
    </div>
  );
}
