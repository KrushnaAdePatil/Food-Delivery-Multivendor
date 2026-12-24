"use client";

import React from "react";
import Link from "next/link";
import { Clock, Heart, Star } from "lucide-react";
import { Restaurant } from "@/lib/types";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { SafeImage } from "./SafeImage";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(restaurant.id);

  return (
    <div className="group bg-white rounded-2xl border border-[#E8DFD3] overflow-hidden hover:shadow-lg hover:border-[#D8CBB8] transition-all duration-200 flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F7EFE3]">
        <Link href={`/restaurant/${restaurant.slug}`} className="block w-full h-full">
          <SafeImage
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        {restaurant.offerText && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#C84B11] text-white text-xs font-semibold shadow-sm">
            {restaurant.offerText}
          </span>
        )}

        <button
          onClick={() => toggleFavorite(restaurant.id)}
          aria-label="Toggle favorite"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isFav ? "fill-[#C84B11] text-[#C84B11]" : "text-[#4A4038]"
            }`}
          />
        </button>

        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
            <span className="px-3 py-1 rounded-full bg-white text-[#1E1915] text-xs font-semibold">
              Currently Closed
            </span>
          </div>
        )}

        {restaurant.isPureVeg && restaurant.isOpen && (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#1B4332] text-white text-[10px] font-semibold uppercase tracking-wide">
            Pure Veg
          </span>
        )}
      </div>

      <Link
        href={`/restaurant/${restaurant.slug}`}
        className="p-4 flex flex-col flex-1"
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#1E1915] leading-snug group-hover:text-[#C84B11] transition-colors">
            {restaurant.name}
          </h3>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#E8F1EC] text-[#1B4332] text-xs font-bold shrink-0">
            <Star className="w-3 h-3 fill-[#1B4332]" />
            {restaurant.rating.toFixed(1)}
          </span>
        </div>

        <p className="text-xs text-[#6B6056] mt-1 line-clamp-1">
          {restaurant.cuisines.join(" · ")}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between text-xs text-[#4A4038] border-t border-[#F0E8DC]">
          <span className="flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-[#C84B11]" />
            {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
          </span>
          <span className="text-[#6B6056]">
            {restaurant.deliveryFee === 0
              ? "Free delivery"
              : `${formatINR(restaurant.deliveryFee)} delivery`}
          </span>
        </div>
      </Link>
    </div>
  );
}
