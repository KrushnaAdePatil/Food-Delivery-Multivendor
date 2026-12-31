"use client";

import React from "react";

interface CategoryChipProps {
  emoji: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function CategoryChip({
  emoji,
  label,
  active = false,
  onClick,
}: CategoryChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap flex items-center gap-2 border transition-all cursor-pointer ${
        active
          ? "bg-[#1E1915] text-white border-[#1E1915] shadow-sm"
          : "bg-white text-[#4A4038] border-[#E8DFD3] hover:border-[#C84B11]/50 hover:bg-[#FCECE4]/50"
      }`}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  );
}
