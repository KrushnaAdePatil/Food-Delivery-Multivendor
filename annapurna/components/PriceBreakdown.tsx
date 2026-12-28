import React from "react";
import { formatCurrency } from "@/lib/format";

interface PriceBreakdownProps {
  subtotal: number;
  deliveryFee: number;
  discount?: number;
  tax: number;
  tip?: number;
  total: number;
  voucherCode?: string;
}

export function PriceBreakdown({
  subtotal,
  deliveryFee,
  discount = 0,
  tax,
  tip = 0,
  total,
  voucherCode,
}: PriceBreakdownProps) {
  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between text-[#6B6056]">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      {discount > 0 && (
        <div className="flex justify-between text-[#1B4332] font-medium">
          <span>Discount {voucherCode ? `(${voucherCode})` : ""}</span>
          <span>−{formatCurrency(discount)}</span>
        </div>
      )}
      <div className="flex justify-between text-[#6B6056]">
        <span>Delivery Fee</span>
        <span>{deliveryFee === 0 ? "FREE" : formatCurrency(deliveryFee)}</span>
      </div>
      <div className="flex justify-between text-[#6B6056]">
        <span>Taxes (5% GST)</span>
        <span>{formatCurrency(tax)}</span>
      </div>
      {tip > 0 && (
        <div className="flex justify-between text-[#6B6056]">
          <span>Partner Tip</span>
          <span>{formatCurrency(tip)}</span>
        </div>
      )}
      <div className="flex justify-between text-base font-bold text-[#1E1915] pt-2.5 border-t border-[#E8DFD3]">
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>
    </div>
  );
}
