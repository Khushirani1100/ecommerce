"use client";

import { useCart } from "@/hooks/useCart";

export default function ClearCartButton() {
  const { clearCart } = useCart();

  return (
    <button
      onClick={clearCart}
      className="mt-4 w-full rounded-lg border py-3"
    >
      Clear Cart
    </button>
  );
}