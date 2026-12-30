"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  min?: number;
}

export function QuantityControl({
  quantity,
  onDecrement,
  onIncrement,
  min = 0,
}: QuantityControlProps) {
  return (
    <div className="inline-flex items-center gap-2 bg-[#F7EFE3] rounded-full px-2 py-1 border border-[#E8DFD3]">
      <button
        type="button"
        disabled={quantity <= min}
        onClick={onDecrement}
        className="w-6 h-6 rounded-full hover:bg-white disabled:opacity-40 flex items-center justify-center text-[#1E1915] cursor-pointer"
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="text-xs font-bold min-w-[18px] text-center">{quantity}</span>
      <button
        type="button"
        onClick={onIncrement}
        className="w-6 h-6 rounded-full hover:bg-white flex items-center justify-center text-[#1E1915] cursor-pointer"
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
