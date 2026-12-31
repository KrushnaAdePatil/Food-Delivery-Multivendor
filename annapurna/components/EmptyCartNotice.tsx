import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function EmptyCartNotice() {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[#FCECE4] text-[#C84B11] flex items-center justify-center mb-4">
        <ShoppingBag className="w-7 h-7" />
      </div>
      <h3 className="font-display text-lg font-semibold text-[#1E1915]">
        Your bag is empty
      </h3>
      <p className="text-xs text-[#6B6056] mt-1.5 max-w-xs">
        Add dishes from any kitchen or fresh pantry essentials to get started.
      </p>
      <Link
        href="/restaurants"
        className="mt-5 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-xs font-semibold transition-colors"
      >
        Explore Kitchens
      </Link>
    </div>
  );
}
