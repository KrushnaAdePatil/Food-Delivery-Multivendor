"use client";

import React from "react";
import { Tag } from "lucide-react";

interface CouponBadgeProps {
  code: string;
  onClick?: () => void;
}

export function CouponBadge({ code, onClick }: CouponBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FCECE4] hover:bg-[#C84B11] text-[#C84B11] hover:text-white text-xs font-bold tracking-wide transition-colors cursor-pointer"
    >
      <Tag className="w-3 h-3" />
      {code}
    </button>
  );
}
