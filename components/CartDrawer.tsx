"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    cartRestaurant,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useApp();

  if (!cartOpen) return null;

  const deliveryFee = cartRestaurant?.deliveryFee ?? 29;
  const tax = Math.round(cartSubtotal * 0.05);
  const total = cartSubtotal + deliveryFee + tax;

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <div
        className="absolute inset-0 bg-[#1E1915]/45 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative w-full max-w-md bg-[#FFFBF5] h-full shadow-2xl flex flex-col border-l border-[#E8DFD3]">
        <div className="px-6 py-4 border-b border-[#E8DFD3] bg-white flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1E1915]">
              Your Annapurna Bag
            </h2>
            {cartRestaurant && (
              <p className="text-xs text-[#6B6056] mt-0.5">
                From <span className="font-medium text-[#1E1915]">{cartRestaurant.name}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-[#6B6056] hover:text-red-700 font-medium px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setCartOpen(false)}
              className="p-2 rounded-full hover:bg-[#F7EFE3] text-[#1E1915]"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FCECE4] text-[#C84B11] flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-semibold text-[#1E1915]">
              Your bag is empty
            </h3>
            <p className="text-sm text-[#6B6056] mt-2 max-w-xs">
              Explore slow-simmered curries, clay-pot biryanis, crisp dosas, and fresh pantry essentials.
            </p>
            <Link
              href="/restaurants"
              onClick={() => setCartOpen(false)}
              className="mt-6 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors"
            >
              Explore Kitchens
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {cart.map((entry) => (
                <div
                  key={entry.cartKey}
                  className="bg-white rounded-2xl p-4 border border-[#E8DFD3] flex gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 ${
                            entry.item.isVeg ? "border-emerald-700" : "border-red-700"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              entry.item.isVeg ? "bg-emerald-700" : "bg-red-700"
                            }`}
                          />
                        </span>
                        <h4 className="font-semibold text-sm text-[#1E1915] truncate">
                          {entry.item.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(entry.cartKey)}
                        className="text-[#9A8E82] hover:text-red-600 p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {entry.selectedVariant && (
                      <p className="text-xs text-[#6B6056] mt-1">
                        {entry.selectedVariant.label}
                      </p>
                    )}
                    {entry.selectedAddons.length > 0 && (
                      <p className="text-xs text-[#6B6056] mt-0.5">
                        + {entry.selectedAddons.map((a) => a.label).join(", ")}
                      </p>
                    )}
                    {entry.notes && (
                      <p className="text-xs italic text-[#8A7D70] mt-1">“{entry.notes}”</p>
                    )}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 bg-[#F7EFE3] rounded-full px-2 py-1 border border-[#E8DFD3]">
                        <button
                          onClick={() => updateCartQty(entry.cartKey, -1)}
                          className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#1E1915]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold min-w-[16px] text-center">
                          {entry.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQty(entry.cartKey, 1)}
                          className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#1E1915]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold text-sm text-[#1E1915]">
                        {formatINR(entry.unitPrice * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white border-t border-[#E8DFD3] space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#6B6056]">
                  <span>Item total</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6B6056]">
                  <span>Delivery fee</span>
                  <span>{deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-[#6B6056]">
                  <span>Taxes (5% GST)</span>
                  <span>{formatINR(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-[#1E1915] text-base pt-2 border-t border-[#E8DFD3]">
                  <span>To pay</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="w-full py-3 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
