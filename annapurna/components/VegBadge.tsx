import React from "react";

interface VegBadgeProps {
  isVeg: boolean;
  label?: boolean;
}

export function VegBadge({ isVeg, label = false }: VegBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 shrink-0">
      <span
        className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
          isVeg ? "border-emerald-700" : "border-red-700"
        }`}
        aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? "bg-emerald-700" : "bg-red-700"
          }`}
        />
      </span>
      {label && (
        <span
          className={`text-[11px] font-semibold ${
            isVeg ? "text-emerald-800" : "text-red-800"
          }`}
        >
          {isVeg ? "Veg" : "Non-Veg"}
        </span>
      )}
    </span>
  );
}
