"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <Button
      onClick={() => addToCart(product)}
      className="w-full mt-4"
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      Add To Cart
    </Button>
  );
}