import { WishlistItem } from "@/types/wishlist";

const KEY = "wishlist";

export function getWishlist() {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(KEY);

  return data ? JSON.parse(data) : [];
}

export function saveWishlist(items: WishlistItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}