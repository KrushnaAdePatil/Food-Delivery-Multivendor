"use client";

import React from "react";
import { Copy, Flame, Tag } from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { RestaurantCard } from "@/components/RestaurantCard";

export default function DealsPage() {
  const { vouchers, restaurants, notify } = useApp();
  const activeVouchers = vouchers.filter((v) => v.active);
  const promoRestaurants = restaurants.filter((r) => Boolean(r.offerText));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCECE4] text-[#C84B11] text-xs font-bold uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5" /> Exclusive Offers
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915] mt-3">
          Deals &amp; Annapurna Coupons
        </h1>
        <p className="text-sm text-[#6B6056] mt-1">
          Tap any coupon to copy it and apply directly at checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {activeVouchers.map((v) => (
          <div
            key={v.id}
            className="bg-white rounded-2xl border border-dashed border-[#C84B11]/50 p-6 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FCECE4] text-[#C84B11] text-xs font-bold">
                  <Tag className="w-3.5 h-3.5" /> {v.code}
                </span>
                <span className="text-[11px] text-[#6B6056]">Valid till {v.validUntil}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1E1915] mt-4">
                {v.title}
              </h3>
              <p className="text-sm text-[#6B6056] mt-1.5">{v.description}</p>
              <p className="text-xs font-medium text-[#1B4332] mt-3">
                Minimum order: {formatINR(v.minOrder)}
              </p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(v.code);
                notify(`Copied ${v.code} to clipboard`);
              }}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#1E1915] hover:bg-[#C84B11] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Copy className="w-4 h-4" /> Copy Code
            </button>
          </div>
        ))}
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold text-[#1E1915] mb-5">
          Kitchens with active offers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promoRestaurants.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
