import { CartItem } from "@/types/cart";

const STORAGE_KEY = "shopping-cart";

export function getCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];

  const cart = localStorage.getItem(STORAGE_KEY);

  return cart ? JSON.parse(cart) : [];
}

export function saveCartToStorage(cart: CartItem[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function clearCartStorage() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);
}