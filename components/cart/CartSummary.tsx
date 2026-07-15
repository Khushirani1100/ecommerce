"use client";

import ClearCartButton from "./ClearCartButton";
import { useCart } from "@/hooks/useCart";

export default function CartSummary() {
  const {
    cart,
    totalPrice,
  } = useCart();

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <div className="sticky top-24 rounded-xl border p-6">

      <h2 className="mb-6 text-xl font-bold">
        Order Summary
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Total Items</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <hr />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

      </div>

      <button className="mt-6 w-full rounded-lg bg-shop_light_green py-3 text-white">
        Checkout
      </button>

      <ClearCartButton />
    </div>
  );
}