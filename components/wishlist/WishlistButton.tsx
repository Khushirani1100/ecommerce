"use client";

import { Heart } from "lucide-react";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistButton({
  product,
}: {
  product: Product;
}) {
  const { toggleWishlist, isInWishlist } = useWishlist();

  const active = isInWishlist(product.id);

  return (
    <Button
      size="icon"
      variant="outline"
      onClick={() => toggleWishlist(product)}
      className="absolute right-4 top-4 z-20 rounded-full"
    >
      <Heart
        className={`h-5 w-5 transition ${
          active
            ? "fill-red-500 text-red-500"
            : "text-gray-500"
        }`}
      />
    </Button>
  );
}