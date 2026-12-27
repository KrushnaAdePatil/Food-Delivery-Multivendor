import React from "react";
import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}

export function RatingStars({ rating, count, size = "sm" }: RatingStarsProps) {
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <span className="inline-flex items-center gap-1">
      <span className="inline-flex items-center gap-0.5 text-[#D9910E]">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSize} ${
              rating >= star - 0.25 ? "fill-[#D9910E] text-[#D9910E]" : "text-[#D7CCBE]"
            }`}
          />
        ))}
      </span>
      <span className="text-xs font-bold text-[#1E1915]">{rating.toFixed(1)}</span>
      {typeof count === "number" && (
        <span className="text-xs text-[#6B6056]">({count})</span>
      )}
    </span>
  );
}
