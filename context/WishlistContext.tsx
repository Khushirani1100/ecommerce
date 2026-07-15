"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { Product } from "@/types/product";
import { WishlistItem } from "@/types/wishlist";
import {
  getWishlist,
  saveWishlist,
} from "@/lib/wishlist-storage";

interface WishlistContextType {
  wishlist: WishlistItem[];
  wishlistCount: number;

  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: number) => void;

  toggleWishlist: (product: Product) => void;

  isInWishlist: (id: number) => boolean;
}

const WishlistContext =
  createContext<WishlistContextType | null>(null);

export function WishlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [wishlist, setWishlist] =
    useState<WishlistItem[]>([]);

  useEffect(() => {
    setWishlist(getWishlist());
  }, []);

  useEffect(() => {
    setWishlist(getWishlist());
  }, []);

  const addToWishlist = (product: Product) => {
    if (wishlist.some((item) => item.id === product.id))
      return;

    setWishlist((prev) => [...prev, product]);
  };

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
  
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
  
      return [...prev, product];
    });
  };

  const isInWishlist = (id: number) => {
    return wishlist.some((item) => item.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlistContext = () => {
  const context = useContext(WishlistContext);

  if (!context)
    throw new Error(
      "useWishlist must be inside WishlistProvider"
    );

  return context;
};