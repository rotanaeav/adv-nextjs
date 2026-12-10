import type { Metadata } from "next";
import ProductRTK from "@/components/rtk/ProductRTK";

export const metadata: Metadata = {
  title: "RTK Products",
  description: "Product list powered by Redux Toolkit Query at RTN Store.",
  alternates: {
    canonical: "/rtk",
  },
};

export default function page() {
  return (
    <div className="text-base">
      <ProductRTK />
    </div>
  );
}
