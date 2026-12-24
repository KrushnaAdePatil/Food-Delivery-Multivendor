"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { DishAddon, DishVariant, MenuItem } from "@/lib/types";
import { SafeImage } from "@/components/SafeImage";

export default function RestaurantDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { restaurants, addToCart, favorites, toggleFavorite, cartCount, cartSubtotal, setCartOpen } =
    useApp();

  const restaurant = useMemo(
    () => restaurants.find((r) => r.slug === slug),
    [restaurants, slug]
  );

  const [vegOnly, setVegOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [customItem, setCustomItem] = useState<MenuItem | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<DishVariant | undefined>(undefined);
  const [selectedAddons, setSelectedAddons] = useState<DishAddon[]>([]);
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#1E1915]">
          Kitchen not found
        </h1>
        <Link
          href="/restaurants"
          className="inline-block mt-4 px-5 py-2.5 rounded-full bg-[#C84B11] text-white text-sm font-semibold"
        >
          Browse Kitchens
        </Link>
      </div>
    );
  }

  const isFav = favorites.includes(restaurant.id);
  const categories = ["All", ...Array.from(new Set(restaurant.menu.map((m) => m.category)))];
  const visibleItems = restaurant.menu.filter((m) => {
    if (vegOnly && !m.isVeg) return false;
    if (selectedCategory !== "All" && m.category !== selectedCategory) return false;
    return true;
  });

  const openCustomizer = (item: MenuItem) => {
    if (!item.variants?.length && !item.addons?.length) {
      addToCart({ restaurant, item });
      return;
    }
    setCustomItem(item);
    setSelectedVariant(item.variants?.[0]);
    setSelectedAddons([]);
    setNotes("");
    setQty(1);
  };

  const toggleAddon = (addon: DishAddon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const customTotal = customItem
    ? (customItem.price +
        (selectedVariant?.priceDelta ?? 0) +
        selectedAddons.reduce((s, a) => s + a.price, 0)) *
      qty
    : 0;

  return (
    <div className="pb-24">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 bg-[#1E1915]">
        <SafeImage
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1915]/90 via-[#1E1915]/30 to-transparent" />
        <div className="absolute top-4 left-4 right-4 max-w-7xl mx-auto flex justify-between items-center">
          <Link
            href="/restaurants"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 text-[#1E1915] text-xs font-semibold shadow-sm hover:bg-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
          <button
            onClick={() => toggleFavorite(restaurant.id)}
            className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-sm cursor-pointer"
            aria-label="Favorite"
          >
            <Heart
              className={`w-4 h-4 ${isFav ? "fill-[#C84B11] text-[#C84B11]" : "text-[#1E1915]"}`}
            />
          </button>
        </div>

        <div className="absolute bottom-6 inset-x-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {restaurant.isPureVeg && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#1B4332] text-white text-[11px] font-semibold">
                Pure Veg
              </span>
            )}
            {restaurant.offerText && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#C84B11] text-white text-[11px] font-semibold">
                {restaurant.offerText}
              </span>
            )}
            {!restaurant.isOpen && (
              <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-semibold">
                Closed
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold">
            {restaurant.name}
          </h1>
          <p className="text-sm sm:text-base text-white/85 mt-1">{restaurant.tagline}</p>
        </div>
      </div>

      {/* Info strip */}
      <div className="bg-white border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#1B4332]">
            <Star className="w-4 h-4 fill-[#1B4332]" />
            {restaurant.rating.toFixed(1)}
            <span className="font-normal text-[#6B6056]">
              ({restaurant.reviewCount} ratings)
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-[#4A4038]">
            <Clock className="w-4 h-4 text-[#C84B11]" />
            {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
          </span>
          <span className="flex items-center gap-1.5 text-[#4A4038]">
            <MapPin className="w-4 h-4 text-[#C84B11]" />
            {restaurant.address}, {restaurant.area}
          </span>
          <span className="text-[#6B6056] text-xs ml-auto">{restaurant.hours}</span>
        </div>
      </div>

      {/* Menu Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#1E1915] text-white border-[#1E1915]"
                    : "bg-white text-[#4A4038] border-[#E8DFD3] hover:bg-[#F7EFE3]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={() => setVegOnly((v) => !v)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
              vegOnly
                ? "bg-[#1B4332] text-white border-[#1B4332]"
                : "bg-white text-[#4A4038] border-[#E8DFD3]"
            }`}
          >
            Veg Only
          </button>
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8DFD3] p-4 flex gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 ${
                      item.isVeg ? "border-emerald-700" : "border-red-700"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.isVeg ? "bg-emerald-700" : "bg-red-700"
                      }`}
                    />
                  </span>
                  {item.isBestseller && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C84B11] bg-[#FCECE4] px-2 py-0.5 rounded-full">
                      Bestseller
                    </span>
                  )}
                  {item.spicyLevel && item.spicyLevel >= 2 ? (
                    <Flame className="w-3.5 h-3.5 text-[#C84B11]" />
                  ) : null}
                </div>

                <h3 className="font-semibold text-[#1E1915] text-base leading-snug">
                  {item.name}
                </h3>
                <p className="text-xs text-[#6B6056] mt-1 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-base text-[#1E1915]">
                      {formatINR(item.price)}
                    </span>
                    {(item.variants?.length || item.addons?.length) ? (
                      <span className="block text-[10px] text-[#8A7D70]">
                        Customizable
                      </span>
                    ) : null}
                  </div>
                  <button
                    disabled={!restaurant.isOpen}
                    onClick={() => openCustomizer(item)}
                    className="px-4 py-2 rounded-xl bg-[#FCECE4] hover:bg-[#C84B11] text-[#C84B11] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </div>

              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-[#F7EFE3]">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-5 inset-x-4 max-w-xl mx-auto z-40">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full px-5 py-3.5 rounded-2xl bg-[#1B4332] hover:bg-[#143326] text-white shadow-2xl flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </span>
              <div className="text-left">
                <p className="text-xs text-white/80">
                  {cartCount} {cartCount === 1 ? "item" : "items"} in bag
                </p>
                <p className="text-sm font-bold">{formatINR(cartSubtotal)}</p>
              </div>
            </div>
            <span className="text-sm font-semibold">View Bag →</span>
          </button>
        </div>
      )}

      {/* Dish Customizer Modal */}
      {customItem && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#1E1915]/55 backdrop-blur-[2px]"
            onClick={() => setCustomItem(null)}
          />
          <div className="relative bg-[#FFFBF5] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-[#E8DFD3] max-h-[90vh] flex flex-col">
            <div className="p-5 bg-white border-b border-[#E8DFD3] flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1E1915]">
                  {customItem.name}
                </h3>
                <p className="text-xs text-[#6B6056] mt-0.5">{customItem.description}</p>
              </div>
              <button
                onClick={() => setCustomItem(null)}
                className="p-1.5 rounded-full hover:bg-[#F7EFE3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {customItem.variants && customItem.variants.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6056] mb-2.5">
                    Choose portion
                  </h4>
                  <div className="space-y-2">
                    {customItem.variants.map((v) => (
                      <label
                        key={v.id}
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
                          selectedVariant?.id === v.id
                            ? "border-[#C84B11] bg-[#FCECE4]/50"
                            : "border-[#E8DFD3] bg-white"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium">
                          <input
                            type="radio"
                            checked={selectedVariant?.id === v.id}
                            onChange={() => setSelectedVariant(v)}
                            className="accent-[#C84B11]"
                          />
                          {v.label}
                        </span>
                        <span className="text-xs font-semibold text-[#4A4038]">
                          {v.priceDelta > 0 ? `+${formatINR(v.priceDelta)}` : "Included"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {customItem.addons && customItem.addons.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6056] mb-2.5">
                    Recommended add-ons
                  </h4>
                  <div className="space-y-2">
                    {customItem.addons.map((a) => {
                      const checked = selectedAddons.some((x) => x.id === a.id);
                      return (
                        <label
                          key={a.id}
                          className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${
                            checked
                              ? "border-[#1B4332] bg-[#E8F1EC]/60"
                              : "border-[#E8DFD3] bg-white"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-sm font-medium">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleAddon(a)}
                              className="accent-[#1B4332]"
                            />
                            {a.label}
                          </span>
                          <span className="text-xs font-semibold text-[#4A4038]">
                            +{formatINR(a.price)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6056] mb-2">
                  Cooking note (optional)
                </h4>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Less spicy, extra mint chutney..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8DFD3] text-sm"
                />
              </div>
            </div>

            <div className="p-5 bg-white border-t border-[#E8DFD3] flex items-center gap-3">
              <div className="inline-flex items-center gap-2 bg-[#F7EFE3] rounded-xl px-2 py-1.5 border border-[#E8DFD3]">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold min-w-[20px] text-center">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => {
                  addToCart({
                    restaurant,
                    item: customItem,
                    quantity: qty,
                    selectedVariant,
                    selectedAddons,
                    notes: notes.trim() || undefined,
                  });
                  setCustomItem(null);
                }}
                className="flex-1 py-3 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white font-semibold text-sm cursor-pointer"
              >
                Add to Bag · {formatINR(customTotal)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
