"use client";

import Link from "next/link";
import { Heart, ShoppingCart, User } from "lucide-react";

import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";

export default function HeaderActions() {
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();

  return (
    <div className="flex items-center gap-5">

      {/* Wishlist */}
      <Link href="/wishlist" className="relative">
        <Heart className="cursor-pointer hover:text-shop_light_green transition" />

        {wishlistCount > 0 && (
          <span
            className="
              absolute
              -top-2
              -right-2
              flex
              h-5
              w-5
              items-center
              justify-center
              rounded-full
              bg-red-500
              text-xs
              text-white"
          >
            {wishlistCount}
          </span>
        )}
      </Link>

      {/* Cart */}
      <Link href="/cart" className="relative">
        <ShoppingCart className="cursor-pointer hover:text-shop_light_green transition" />

        {cartCount > 0 && (
          <span
            className="
              absolute
              -top-2
              -right-2
              flex
              h-5
              w-5
              items-center
              justify-center
              rounded-full
              bg-shop_light_green
              text-xs
              text-white"
          >
            {cartCount}
          </span>
        )}
      </Link>

      {/* Profile */}
      <Link href="/profile">
        <User className="cursor-pointer hover:text-shop_light_green transition" />
      </Link>

    </div>
  );
}