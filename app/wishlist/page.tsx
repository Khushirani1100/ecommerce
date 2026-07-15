"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Trash2,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Container from "@/components/common/Container";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <Container className="py-10">
      {/* Heading */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-4xl font-bold">
            <Heart className="fill-red-500 text-red-500" />
            My Wishlist
          </h1>

          <p className="mt-2 text-gray-500">
            Save your favorite products for later.
          </p>
        </div>

        <span className="rounded-full bg-shop_light_green px-4 py-2 text-white">
          {wishlist.length} Items
        </span>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <Heart className="mb-5 h-16 w-16 text-gray-300" />

          <h2 className="text-3xl font-bold">
            Your Wishlist is Empty
          </h2>

          <p className="mt-3 text-gray-500">
            Browse products and add your favourites.
          </p>

          <Link href="/shop">
            <Button className="mt-8 bg-shop_light_green hover:bg-green-700">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <Link href={`/product/${product.id}`}>
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-6 transition duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>

              {/* Content */}
              <div className="space-y-4 p-5">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium capitalize text-green-700">
                  {product.category}
                </span>

                <Link href={`/product/${product.id}`}>
                  <h2 className="line-clamp-2 text-lg font-semibold hover:text-shop_light_green">
                    {product.title}
                  </h2>
                </Link>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-shop_light_green">
                    ${product.price}
                  </span>

                  <div className="flex items-center gap-1">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="font-medium">
                      {product.rating.rate}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-shop_light_green hover:bg-green-700"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>

                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}