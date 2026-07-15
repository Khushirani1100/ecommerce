"use client";

import Link from "next/link";
import { Heart, ShoppingCart, User } from "lucide-react";

import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist"; // if you have wishlist

export default function HeaderActions() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist(); // remove if not implemented

  return (
    <div className="flex items-center gap-5">

      {/* Wishlist */}
      <Link href="/wishlist" className="relative">
        <Heart className="cursor-pointer transition hover:text-shop_light_green" />

        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-shop_light_green text-xs font-semibold text-white">
          {wishlistCount}
        </span>
      </Link>

      {/* Cart */}
      <Link href="/cart" className="relative">
        <ShoppingCart className="cursor-pointer transition hover:text-shop_light_green" />

        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-shop_light_green text-xs font-semibold text-white">
          {cartCount}
        </span>
      </Link>

      {/* Profile */}
      <Link href="/profile">
        <User className="cursor-pointer transition hover:text-shop_light_green" />
      </Link>

    </div>
  );
}