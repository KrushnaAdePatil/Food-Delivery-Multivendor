"use client";

import React from "react";
import { formatCurrency } from "@/lib/format";

interface TipSelectorProps {
  value: number;
  onChange: (amount: number) => void;
  options?: number[];
}

export function TipSelector({
  value,
  onChange,
  options = [0, 20, 30, 50],
}: TipSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((amt) => {
        const active = value === amt;
        return (
          <button
            key={amt}
            type="button"
            onClick={() => onChange(amt)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer transition-colors ${
              active
                ? "bg-[#1E1915] text-white border-[#1E1915]"
                : "bg-[#FFFBF5] text-[#4A4038] border-[#E8DFD3] hover:bg-[#F7EFE3]"
            }`}
          >
            {amt === 0 ? "No tip" : formatCurrency(amt)}
          </button>
        );
      })}
    </div>
  );
}
