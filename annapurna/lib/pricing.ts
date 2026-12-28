import { Voucher } from "./types";

export interface PricingResult {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  tip: number;
  total: number;
}

export function calculateVoucherDiscount(
  subtotal: number,
  voucher?: Voucher
): number {
  if (!voucher || !voucher.active || subtotal < voucher.minOrder) return 0;
  if (voucher.discountType === "PERCENT") {
    const raw = Math.round((subtotal * voucher.discountValue) / 100);
    return Math.min(raw, voucher.maxDiscount ?? raw);
  }
  return Math.min(voucher.discountValue, subtotal);
}

export function calculateOrderTotals(params: {
  subtotal: number;
  deliveryFee: number;
  tip?: number;
  voucher?: Voucher;
  isPickup?: boolean;
  taxRate?: number;
}): PricingResult {
  const {
    subtotal,
    deliveryFee,
    tip = 0,
    voucher,
    isPickup = false,
    taxRate = 0.05,
  } = params;

  const discount = calculateVoucherDiscount(subtotal, voucher);
  const effectiveDelivery = isPickup ? 0 : deliveryFee;
  const effectiveTip = isPickup ? 0 : tip;
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * taxRate);
  const total = Math.max(0, taxable + effectiveDelivery + tax + effectiveTip);

  return {
    subtotal,
    discount,
    deliveryFee: effectiveDelivery,
    tax,
    tip: effectiveTip,
    total,
  };
}
