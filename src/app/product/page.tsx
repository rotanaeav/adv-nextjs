import CartComponent from "@/components/cart/CartComponent";
import ProductListComponent from "@/components/product/ProductListComponent";

export default function ProductPage() {
  return (
    <div className="grid grid-cols-[2fr_1fr] gap-6 p-6">
      <ProductListComponent />
      <CartComponent />
    </div>
  );
}
