import React from "react";
import { OrderStatus } from "@/lib/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  PLACED: "bg-[#FDF3DC] text-[#9A6500]",
  CONFIRMED: "bg-[#E8F1EC] text-[#1B4332]",
  PREPARING: "bg-[#FCECE4] text-[#C84B11]",
  OUT_FOR_DELIVERY: "bg-[#E3EFFC] text-[#1D4ED8]",
  DELIVERED: "bg-[#E8F1EC] text-[#1B4332]",
  CANCELLED: "bg-red-50 text-red-700",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
        STATUS_STYLES[status]
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
