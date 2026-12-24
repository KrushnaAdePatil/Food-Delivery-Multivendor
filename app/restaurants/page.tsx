"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "@/lib/store";
import { CUISINE_CATEGORIES } from "@/lib/data";
import { RestaurantCard } from "@/components/RestaurantCard";

function RestaurantsContent() {
  const params = useSearchParams();
  const { restaurants } = useApp();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [cuisine, setCuisine] = useState("all");
  const [shopType, setShopType] = useState(params.get("type") ?? "all");
  const [pureVegOnly, setPureVegOnly] = useState(params.get("veg") === "1");
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "time" | "fee">("rating");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return restaurants
      .filter((r) => {
        if (cuisine !== "all" && !r.cuisines.includes(cuisine)) return false;
        if (shopType !== "all" && r.shopType !== shopType) return false;
        if (pureVegOnly && !r.isPureVeg) return false;
        if (freeDelivery && r.deliveryFee > 0) return false;
        if (q) {
          const hitRest =
            r.name.toLowerCase().includes(q) ||
            r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
            r.tagline.toLowerCase().includes(q);
          const hitDish = r.menu.some((m) => m.name.toLowerCase().includes(q));
          if (!hitRest && !hitDish) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "time") return a.deliveryTimeMin - b.deliveryTimeMin;
        if (sortBy === "fee") return a.deliveryFee - b.deliveryFee;
        return b.rating - a.rating;
      });
  }, [restaurants, query, cuisine, shopType, pureVegOnly, freeDelivery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915]">
            Kitchens &amp; Stores
          </h1>
          <p className="text-sm text-[#6B6056] mt-1">
            Filter by cuisine, dietary preference, delivery fee, or speed.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#8A7D70] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kitchen or dish..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E8DFD3] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B11]/25"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-[#E8DFD3] p-4 flex flex-wrap items-center gap-2.5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#6B6056] mr-1">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Filters:
        </span>

        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          className="px-3 py-1.5 rounded-full bg-[#F7EFE3] border border-[#E8DFD3] text-xs font-medium text-[#1E1915]"
        >
          {CUISINE_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>

        <select
          value={shopType}
          onChange={(e) => setShopType(e.target.value)}
          className="px-3 py-1.5 rounded-full bg-[#F7EFE3] border border-[#E8DFD3] text-xs font-medium text-[#1E1915]"
        >
          <option value="all">All Types</option>
          <option value="restaurant">Restaurants</option>
          <option value="bakery">Bakery &amp; Mithai</option>
          <option value="cafe">Cafes</option>
          <option value="grocery">Grocery Pantry</option>
        </select>

        <button
          onClick={() => setPureVegOnly((v) => !v)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
            pureVegOnly
              ? "bg-[#1B4332] text-white border-[#1B4332]"
              : "bg-white text-[#4A4038] border-[#E8DFD3]"
          }`}
        >
          Pure Veg
        </button>

        <button
          onClick={() => setFreeDelivery((v) => !v)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
            freeDelivery
              ? "bg-[#C84B11] text-white border-[#C84B11]"
              : "bg-white text-[#4A4038] border-[#E8DFD3]"
          }`}
        >
          Free Delivery
        </button>

        <div className="ml-auto flex items-center gap-2 text-xs">
          <span className="text-[#6B6056]">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "rating" | "time" | "fee")}
            className="px-3 py-1.5 rounded-full bg-white border border-[#E8DFD3] font-medium text-[#1E1915]"
          >
            <option value="rating">Top Rated</option>
            <option value="time">Fastest Delivery</option>
            <option value="fee">Lowest Delivery Fee</option>
          </select>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E8DFD3] p-12 text-center">
          <p className="font-display text-xl font-semibold text-[#1E1915]">
            No kitchens match those filters
          </p>
          <p className="text-sm text-[#6B6056] mt-1">
            Try clearing your search or toggling off Pure Veg / Free Delivery.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCuisine("all");
              setShopType("all");
              setPureVegOnly(false);
              setFreeDelivery(false);
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#C84B11] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function RestaurantsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-10 text-sm text-[#6B6056]">Loading kitchens...</div>}>
      <RestaurantsContent />
    </Suspense>
  );
}
