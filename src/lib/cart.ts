"use client";

import { CartItem, Product } from "./products";

const CART_KEY = "goodbadvibes-cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart-updated"));
}

export function addToCart(
  product: Product,
  size: string,
  color: string,
  quantity: number = 1
): void {
  const cart = getCart();
  const existing = cart.find(
    (item) =>
      item.product.id === product.id &&
      item.size === size &&
      item.color === color
  );
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ product, size, color, quantity });
  }
  saveCart(cart);
}

export function removeFromCart(productId: string, size: string, color: string): void {
  const cart = getCart().filter(
    (item) =>
      !(item.product.id === productId && item.size === size && item.color === color)
  );
  saveCart(cart);
}

export function updateQuantity(
  productId: string,
  size: string,
  color: string,
  quantity: number
): void {
  const cart = getCart();
  const item = cart.find(
    (i) => i.product.id === productId && i.size === size && i.color === color
  );
  if (item) {
    item.quantity = Math.max(0, quantity);
    saveCart(item.quantity === 0 ? cart.filter((i) => i !== item) : cart);
  }
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function clearCart(): void {
  saveCart([]);
}
