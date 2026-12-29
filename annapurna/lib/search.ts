import { Restaurant } from "./types";

export interface RestaurantFilterOptions {
  query?: string;
  cuisine?: string;
  shopType?: string;
  pureVegOnly?: boolean;
  freeDeliveryOnly?: boolean;
  openOnly?: boolean;
  sortBy?: "rating" | "time" | "fee";
}

export function filterAndSortRestaurants(
  restaurants: Restaurant[],
  opts: RestaurantFilterOptions
): Restaurant[] {
  const q = (opts.query ?? "").trim().toLowerCase();

  return restaurants
    .filter((r) => {
      if (opts.cuisine && opts.cuisine !== "all" && !r.cuisines.includes(opts.cuisine)) {
        return false;
      }
      if (opts.shopType && opts.shopType !== "all" && r.shopType !== opts.shopType) {
        return false;
      }
      if (opts.pureVegOnly && !r.isPureVeg) return false;
      if (opts.freeDeliveryOnly && r.deliveryFee > 0) return false;
      if (opts.openOnly && !r.isOpen) return false;
      if (q) {
        const hitRest =
          r.name.toLowerCase().includes(q) ||
          r.tagline.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q));
        const hitDish = r.menu.some((m) => m.name.toLowerCase().includes(q));
        if (!hitRest && !hitDish) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (opts.sortBy === "time") return a.deliveryTimeMin - b.deliveryTimeMin;
      if (opts.sortBy === "fee") return a.deliveryFee - b.deliveryFee;
      return b.rating - a.rating;
    });
}
