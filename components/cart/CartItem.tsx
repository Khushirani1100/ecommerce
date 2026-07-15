"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import { CartItem as Item } from "@/types/cart";
import { useCart } from "@/hooks/useCart";

interface Props {
  item: Item;
}

export default function CartItem({ item }: Props) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="flex flex-col gap-4 rounded-xl border p-4 md:flex-row">

      <div className="relative h-32 w-full md:w-32">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-contain"
        />
      </div>

      <div className="flex-1">

        <h3 className="line-clamp-2 font-semibold">
          {item.title}
        </h3>

        <p className="mt-2 text-lg font-bold text-shop_light_green">
          ${item.price}
        </p>

        <div className="mt-4 flex items-center gap-3">

          <button
            onClick={() => decreaseQuantity(item.id)}
            className="rounded border p-2"
          >
            <Minus size={16} />
          </button>

          <span className="font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(item.id)}
            className="rounded border p-2"
          >
            <Plus size={16} />
          </button>

        </div>
      </div>

      <div className="flex items-start">
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500"
        >
          <Trash2 />
        </button>
      </div>
    </div>
  );
}