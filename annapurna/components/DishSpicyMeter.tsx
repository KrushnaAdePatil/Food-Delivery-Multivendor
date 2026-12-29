import React from "react";
import { Flame } from "lucide-react";

const LABELS = ["Mild", "Gentle", "Medium", "Spicy"];

export function DishSpicyMeter({ level = 0 }: { level?: 0 | 1 | 2 | 3 }) {
  if (level <= 0) return null;
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[#C84B11]"
      title={LABELS[level]}
      aria-label={`Spice level: ${LABELS[level]}`}
    >
      {Array.from({ length: level }).map((_, i) => (
        <Flame key={i} className="w-3 h-3 fill-[#C84B11]" />
      ))}
    </span>
  );
}
