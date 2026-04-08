"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CartItem } from "@/lib/products";
import { BRANDS } from "@/lib/brands";
import {
  getCart,
  removeFromCart,
  updateQuantity,
  getCartTotal,
  clearCart,
} from "@/lib/cart";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const update = () => setItems(getCart());
    update();
    window.addEventListener("cart-updated", update);
    return () => window.removeEventListener("cart-updated", update);
  }, []);

  const total = getCartTotal(items);

  if (items.length === 0) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4">
        <h1 className="text-3xl font-black mb-3">Your cart is empty</h1>
        <p className="text-hub-text-muted mb-6">
          Time to pick your side. Browse our brands and find your vibe.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-hub-accent text-white font-bold px-8 py-3 rounded-xl hover:bg-hub-accent/90 transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-8">Your Cart</h1>

      <div className="space-y-4">
        {items.map((item, index) => {
          const brand = BRANDS[item.product.brand];
          const sideColor =
            item.product.side === "good" ? brand.colors.good : brand.colors.bad;

          return (
            <div
              key={`${item.product.id}-${item.size}-${item.color}-${index}`}
              className="flex gap-4 p-4 bg-white rounded-xl border border-hub-border"
            >
              {/* Mini preview */}
              <div
                className="w-20 h-20 rounded-lg flex items-center justify-center p-2 shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${brand.colors.good}20, ${brand.colors.bad}20)`,
                }}
              >
                <p
                  className="text-[8px] font-black text-center leading-tight"
                  style={{ color: sideColor }}
                >
                  {item.product.slogan}
                </p>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: sideColor }}
                    >
                      {brand.icon} {brand.name.replace("Good Bad ", "")}
                    </span>
                    <p className="font-bold text-sm mt-1 truncate">
                      &ldquo;{item.product.slogan}&rdquo;
                    </p>
                    <p className="text-xs text-hub-text-muted">
                      {item.color} &middot; {item.size}
                    </p>
                  </div>
                  <p className="font-bold text-hub-accent shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.color,
                          item.quantity - 1
                        )
                      }
                      className="w-7 h-7 rounded border border-hub-border text-sm font-bold hover:border-hub-accent transition"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product.id,
                          item.size,
                          item.color,
                          item.quantity + 1
                        )
                      }
                      className="w-7 h-7 rounded border border-hub-border text-sm font-bold hover:border-hub-accent transition"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() =>
                      removeFromCart(item.product.id, item.size, item.color)
                    }
                    className="text-xs text-red-500 hover:text-red-700 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-8 p-6 bg-white rounded-xl border border-hub-border">
        <div className="flex justify-between items-center mb-4">
          <span className="text-hub-text-muted">Subtotal</span>
          <span className="text-xl font-black">${total.toFixed(2)}</span>
        </div>
        <p className="text-xs text-hub-text-muted mb-4">
          Shipping calculated at checkout. Fulfilled by Printful.
        </p>
        <button className="w-full py-4 bg-hub-accent text-white font-bold text-lg rounded-xl hover:bg-hub-accent/90 transition">
          Checkout
        </button>
        <div className="flex justify-between mt-3">
          <Link
            href="/shop"
            className="text-sm text-hub-text-muted hover:text-hub-accent transition"
          >
            &larr; Continue shopping
          </Link>
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-700 transition"
          >
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}
