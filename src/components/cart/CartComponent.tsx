"use client";

import { removeFromCart } from "@/lib/feature/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

export default function CartComponent() {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);

  return (
    <aside className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <h2 className="text-lg font-semibold text-zinc-900">Your Cart</h2>

      {/* Cart Items */}
      {cart.items.length === 0 ? (
        <p className="text-sm font-medium text-zinc-500">Your cart is empty</p>
      ) : (
        <ul className="divide-y divide-zinc-100">
          {cart.items.map((item) => {
            if (!item.id) return null;

            return (
              <li key={item.id} className="flex gap-4 py-4">
                {item.images ? (
                  <img
                    src={item.images}
                    alt={item.titile}
                    className="h-16 w-16 shrink-0 rounded-xl bg-zinc-100 object-cover"
                  />
                ) : (
                  <div className="h-16 w-16 shrink-0 rounded-xl bg-zinc-100" />
                )}

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-md font-medium text-zinc-900">
                      {item.titile}
                    </h3>
                    <p className="shrink-0 text-md font-semibold text-zinc-900">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-md text-zinc-500">
                      {item.qty} x {item.price.toFixed(2)}$
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="cursor-pointer text-md font-medium text-red-500 transition-colors hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
        <div className="flex items-center justify-between text-sm text-zinc-600">
          <span>Total Qty</span>
          <span className="font-medium text-zinc-900">{cart.totalQty}</span>
        </div>
        <div className="flex items-center justify-between text-base font-bold text-zinc-900">
          <span>Total Amount</span>
          <span>${cart.totalAmount.toFixed(2)}</span>
        </div>

        <button
          type="button"
          disabled={cart.items.length === 0}
          className="mt-4 w-full cursor-pointer rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400"
        >
          Checkout
        </button>
      </div>
    </aside>
  );
}
