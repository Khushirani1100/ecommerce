"use client";

import CartItem from "./CartItem";
import { useCart } from "@/hooks/useCart";

export default function CartList() {
  const { cart } = useCart();

  return (
    <div className="space-y-4">
      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}