"use client";

import { Heart } from "lucide-react";

const WishlistButton = () => {
  return (
    <button
      className="
      absolute
      top-3
      right-3
      bg-white
      rounded-full
      p-2
      shadow-md
      hover:text-red-500
      transition"
    >
      <Heart size={18} />
    </button>
  );
};

export default WishlistButton;