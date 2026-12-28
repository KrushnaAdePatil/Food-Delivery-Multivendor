"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useApp } from "@/lib/store";
import { RestaurantCard } from "@/components/RestaurantCard";
import { EmptyState } from "@/components/EmptyState";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export default function FavoritesPage() {
  const { restaurants, favorites } = useApp();
  const favList = restaurants.filter((r) => favorites.includes(r.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Favorites" }]} />
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915]">
          Your Favorite Kitchens
        </h1>
        <p className="text-sm text-[#6B6056] mt-1">
          Quick access to the places you love ordering from most.
        </p>
      </div>

      {favList.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorites saved yet"
          description="Tap the heart icon on any kitchen to save it here for easy reordering."
          actionLabel="Browse Kitchens"
          actionHref="/restaurants"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favList.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}
