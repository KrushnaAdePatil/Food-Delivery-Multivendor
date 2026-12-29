import React from "react";
import { OrderStatus } from "@/lib/types";

const PROGRESS_MAP: Record<OrderStatus, number> = {
  PLACED: 15,
  CONFIRMED: 35,
  PREPARING: 60,
  OUT_FOR_DELIVERY: 85,
  DELIVERED: 100,
  CANCELLED: 0,
};

export function OrderProgressBar({ status }: { status: OrderStatus }) {
  const pct = PROGRESS_MAP[status];
  return (
    <div className="w-full h-2 rounded-full bg-[#EFE6DA] overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${
          status === "CANCELLED"
            ? "bg-red-500"
            : status === "DELIVERED"
              ? "bg-[#1B4332]"
              : "bg-gradient-to-r from-[#C84B11] to-[#D9910E]"
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
