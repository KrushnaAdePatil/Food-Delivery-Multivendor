"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Flame,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import { CUISINE_CATEGORIES, formatINR } from "@/lib/data";
import { useApp } from "@/lib/store";
import { RestaurantCard } from "@/components/RestaurantCard";
import { SafeImage } from "@/components/SafeImage";

export default function HomePage() {
  const router = useRouter();
  const { restaurants, vouchers, addToCart, notify, location } = useApp();
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [searchText, setSearchText] = useState("");

  const filteredRestaurants = useMemo(() => {
    if (selectedCuisine === "all") return restaurants;
    return restaurants.filter((r) => r.cuisines.includes(selectedCuisine));
  }, [restaurants, selectedCuisine]);

  const popularDishes = useMemo(() => {
    return restaurants
      .flatMap((r) =>
        r.menu
          .filter((m) => m.isBestseller)
          .map((m) => ({ restaurant: r, item: m }))
      )
      .slice(0, 6);
  }, [restaurants]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    router.push(q ? `/restaurants?q=${encodeURIComponent(q)}` : "/restaurants");
  };

  return (
    <div className="pb-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FCECE4]/80 via-[#FFFBF5] to-[#FFFBF5] border-b border-[#EFE6DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8DFD3] text-xs font-semibold text-[#C84B11] shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              Delivering fresh across {location}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1915] tracking-tight leading-[1.08]">
              Warmth from local kitchens,{" "}
              <span className="text-[#C84B11] italic">served right at your door.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C5147] max-w-xl leading-relaxed">
              Order slow-simmered North Indian curries, clay-pot Hyderabadi biryanis, crisp South Indian dosas, artisanal mithai, and farm-fresh groceries from trusted neighborhood vendors.
            </p>

            <form
              onSubmit={handleHeroSearch}
              className="flex flex-col sm:flex-row gap-2.5 max-w-xl bg-white p-2 rounded-2xl border border-[#E8DFD3] shadow-lg shadow-[#C84B11]/5"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3">
                <Search className="w-4 h-4 text-[#8A7D70] shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Craving Butter Chicken, Dosa, Biryani..."
                  className="w-full py-2 text-sm text-[#1E1915] placeholder:text-[#9A8E82] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                Find Food
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5C5147] pt-1">
              <span className="flex items-center gap-1.5 font-medium">
                <Clock className="w-4 h-4 text-[#1B4332]" /> 22 min avg delivery
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1B4332]" /> Verified kitchens
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Truck className="w-4 h-4 text-[#1B4332]" /> Live order tracking
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-[#F7EFE3]">
              <SafeImage
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80"
                alt="Annapurna Indian Feast"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#F4C95D]">
                    Featured Kitchen
                  </span>
                  <p className="font-display text-xl font-semibold">Saffron Courtyard</p>
                </div>
                <Link
                  href="/restaurant/saffron-courtyard"
                  className="px-3.5 py-2 rounded-full bg-white text-[#1E1915] text-xs font-bold hover:bg-[#FCECE4] transition-colors"
                >
                  Order →
                </Link>
              </div>
            </div>

            {/* Floating rating badge */}
            <div className="hidden sm:flex absolute -bottom-4 -left-4 bg-white rounded-2xl p-3.5 shadow-xl border border-[#E8DFD3] items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F1EC] text-[#1B4332] flex items-center justify-center">
                <Star className="w-5 h-5 fill-[#1B4332]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E1915]">4.8 / 5.0</p>
                <p className="text-[11px] text-[#6B6056]">From 7,200+ diners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cuisine Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {CUISINE_CATEGORIES.map((cat) => {
            const active = selectedCuisine === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCuisine(cat.id)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-2 border transition-all cursor-pointer ${
                  active
                    ? "bg-[#1E1915] text-white border-[#1E1915] shadow-sm"
                    : "bg-white text-[#4A4038] border-[#E8DFD3] hover:border-[#C84B11]/50 hover:bg-[#FCECE4]/50"
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Restaurants Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1915]">
              {selectedCuisine === "all" ? "Popular near you" : selectedCuisine}
            </h2>
            <p className="text-sm text-[#6B6056] mt-1">
              {filteredRestaurants.length} curated kitchens &amp; stores ready to deliver
            </p>
          </div>
          <Link
            href="/restaurants"
            className="text-sm font-semibold text-[#C84B11] hover:text-[#A63C0C] flex items-center gap-1 shrink-0"
          >
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((rest) => (
            <RestaurantCard key={rest.id} restaurant={rest} />
          ))}
        </div>
      </section>

      {/* Deals Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="rounded-3xl bg-[#1B4332] text-white p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F4C95D]">
                <Flame className="w-4 h-4" /> Annapurna Specials
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Save more on every feast
              </h2>
              <p className="text-sm text-white/80">
                Copy any coupon code below and apply it effortlessly at checkout.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 flex-1 max-w-2xl">
              {vouchers
                .filter((v) => v.active)
                .slice(0, 3)
                .map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      navigator.clipboard?.writeText(v.code);
                      notify(`Copied code ${v.code}`);
                    }}
                    className="text-left p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 text-[#F4C95D] text-xs font-bold">
                      <Tag className="w-3.5 h-3.5" /> {v.code}
                    </div>
                    <p className="text-sm font-semibold mt-1.5">{v.title}</p>
                    <p className="text-[11px] text-white/75 mt-1">
                      Min order {formatINR(v.minOrder)}
                    </p>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1915]">
              Bestselling dishes
            </h2>
            <p className="text-sm text-[#6B6056] mt-1">
              Most-ordered favorites across Annapurna today
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularDishes.map(({ restaurant, item }) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8DFD3] p-3 flex gap-3.5 items-center hover:shadow-md transition-shadow"
            >
              <Link
                href={`/restaurant/${restaurant.slug}`}
                className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#F7EFE3]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-medium text-[#C84B11] truncate">
                  {restaurant.name}
                </p>
                <Link
                  href={`/restaurant/${restaurant.slug}`}
                  className="font-semibold text-sm text-[#1E1915] hover:underline line-clamp-1 mt-0.5"
                >
                  {item.name}
                </Link>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-sm text-[#1E1915]">
                    {formatINR(item.price)}
                  </span>
                  <button
                    onClick={() => addToCart({ restaurant, item })}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FCECE4] hover:bg-[#C84B11] text-[#C84B11] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
