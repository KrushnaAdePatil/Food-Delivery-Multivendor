"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface IconButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  variant?: "light" | "primary";
}

export function IconButton({
  icon: Icon,
  label,
  onClick,
  variant = "light",
}: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
        variant === "primary"
          ? "bg-[#C84B11] hover:bg-[#A63C0C] text-white border-[#C84B11]"
          : "bg-white hover:bg-[#F7EFE3] text-[#1E1915] border-[#E8DFD3]"
      }`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}
