import type { Metadata } from "next";
import ProductCardListComponentRTK from "@/components/rtk/ProductCardListComponentRTK";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all products available at RTN Store.",
  alternates: {
    canonical: "/rtk/products",
  },
  openGraph: {
    title: `Products | ${siteConfig.name}`,
    description: "Browse all products available at RTN Store.",
    url: "/rtk/products",
    images: [siteConfig.ogImage],
  },
};

export default function ProductsPage() {
  return <ProductCardListComponentRTK />;
}
