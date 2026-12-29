import React from "react";
import { VegBadge } from "./VegBadge";

export function DietaryLegend() {
  return (
    <div className="inline-flex items-center gap-4 px-3.5 py-2 rounded-full bg-white border border-[#E8DFD3] text-xs text-[#6B6056]">
      <VegBadge isVeg label />
      <VegBadge isVeg={false} label />
    </div>
  );
}
