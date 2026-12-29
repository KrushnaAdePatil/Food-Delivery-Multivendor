"use client";

import React from "react";

interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  emoji?: string;
  variant?: "dark" | "primary" | "emerald";
}

const ACTIVE_CLASS = {
  dark: "bg-[#1E1915] text-white border-[#1E1915]",
  primary: "bg-[#C84B11] text-white border-[#C84B11]",
  emerald: "bg-[#1B4332] text-white border-[#1B4332]",
};

export function FilterPill({
  label,
  active,
  onClick,
  emoji,
  variant = "dark",
}: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
        active
          ? ACTIVE_CLASS[variant]
          : "bg-white text-[#4A4038] border-[#E8DFD3] hover:bg-[#F7EFE3]"
      }`}
    >
      {emoji && <span>{emoji}</span>}
      {label}
    </button>
  );
}
