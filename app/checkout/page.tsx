"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  Smartphone,
  Tag,
  Truck,
  Wallet,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { PaymentMethod } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    cartRestaurant,
    addresses,
    vouchers,
    user,
    placeOrder,
    notify,
  } = useApp();

  const [mode, setMode] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? ""
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | undefined>(undefined);
  const [tip, setTip] = useState(20);
  const [instructions, setInstructions] = useState("");

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#1E1915]">
          Your bag is empty
        </h1>
        <p className="text-sm text-[#6B6056] mt-2">
          Add dishes from a kitchen before checking out.
        </p>
        <Link
          href="/restaurants"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-[#C84B11] text-white text-sm font-semibold"
        >
          Browse Kitchens
        </Link>
      </div>
    );
  }

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const activeVoucher = appliedCode
    ? vouchers.find(
        (v) =>
          v.active &&
          v.code.toUpperCase() === appliedCode.toUpperCase() &&
          cartSubtotal >= v.minOrder
      )
    : undefined;

  const discount = activeVoucher
    ? activeVoucher.discountType === "PERCENT"
      ? Math.min(
          Math.round((cartSubtotal * activeVoucher.discountValue) / 100),
          activeVoucher.maxDiscount ?? 9999
        )
      : activeVoucher.discountValue
    : 0;

  const deliveryFee = mode === "PICKUP" ? 0 : cartRestaurant?.deliveryFee ?? 29;
  const tax = Math.round(Math.max(0, cartSubtotal - discount) * 0.05);
  const total = Math.max(0, cartSubtotal - discount + deliveryFee + tax + tip);

  const handleApplyVoucher = () => {
    const code = voucherInput.trim().toUpperCase();
    const found = vouchers.find((v) => v.active && v.code.toUpperCase() === code);
    if (!found) {
      notify("Invalid or inactive coupon code", "error");
      return;
    }
    if (cartSubtotal < found.minOrder) {
      notify(`Add ${formatINR(found.minOrder - cartSubtotal)} more to use ${code}`, "error");
      return;
    }
    setAppliedCode(found.code);
    notify(`Applied coupon ${found.code}!`);
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      notify("Please add a delivery address first", "error");
      return;
    }
    const order = placeOrder({
      mode,
      address: selectedAddress,
      paymentMethod,
      voucherCode: appliedCode,
      tip: mode === "PICKUP" ? 0 : tip,
      instructions: instructions.trim() || undefined,
    });
    if (order) {
      router.push(`/order/${order.id}`);
    }
  };

  const paymentOptions: { id: PaymentMethod; label: string; sub: string; icon: React.ElementType }[] = [
    { id: "UPI", label: "UPI / PhonePe / GPay", sub: "Instant zero-fee payment", icon: Smartphone },
    { id: "CARD", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", icon: CreditCard },
    {
      id: "WALLET",
      label: `Annapurna Wallet (${formatINR(user.walletBalance)})`,
      sub: "One-tap balance checkout",
      icon: Wallet,
    },
    { id: "COD", label: "Cash on Delivery", sub: "Pay at your doorstep", icon: Truck },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915] mb-2">
        Checkout
      </h1>
      <p className="text-sm text-[#6B6056] mb-8">
        Ordering from{" "}
        <span className="font-semibold text-[#1E1915]">{cartRestaurant?.name}</span>
      </p>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Fulfillment Mode */}
          <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
            <h2 className="font-semibold text-base text-[#1E1915] mb-3">
              Fulfillment Mode
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {(["DELIVERY", "PICKUP"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                    mode === m
                      ? "bg-[#FCECE4] border-[#C84B11] text-[#C84B11]"
                      : "bg-[#FFFBF5] border-[#E8DFD3] text-[#4A4038]"
                  }`}
                >
                  {m === "DELIVERY" ? "Home Delivery" : "Self Pickup (Free)"}
                </button>
              ))}
            </div>
          </section>

          {/* Address Selection */}
          {mode === "DELIVERY" && (
            <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-base text-[#1E1915] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C84B11]" /> Delivery Address
                </h2>
                <Link
                  href="/profile?tab=addresses"
                  className="text-xs font-semibold text-[#C84B11] hover:underline"
                >
                  Manage
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`text-left p-4 rounded-xl border cursor-pointer transition-colors ${
                      selectedAddressId === addr.id
                        ? "border-[#1B4332] bg-[#E8F1EC]/60"
                        : "border-[#E8DFD3] bg-[#FFFBF5]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#1B4332]">
                        {addr.label}
                      </span>
                      {selectedAddressId === addr.id && (
                        <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#1E1915] mt-1">
                      {addr.line1}
                    </p>
                    <p className="text-xs text-[#6B6056] mt-0.5">
                      {addr.area}, {addr.city} – {addr.pincode}
                    </p>
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Delivery instructions (e.g., Leave at door, call on arrival)"
                className="w-full mt-3 px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
            </section>
          )}

          {/* Tip */}
          {mode === "DELIVERY" && (
            <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
              <h2 className="font-semibold text-base text-[#1E1915] mb-3">
                Tip your delivery partner
              </h2>
              <div className="flex flex-wrap gap-2">
                {[0, 20, 30, 50].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setTip(amt)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer ${
                      tip === amt
                        ? "bg-[#1E1915] text-white border-[#1E1915]"
                        : "bg-[#FFFBF5] text-[#4A4038] border-[#E8DFD3]"
                    }`}
                  >
                    {amt === 0 ? "No tip" : formatINR(amt)}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Payment */}
          <section className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
            <h2 className="font-semibold text-base text-[#1E1915] mb-3">
              Payment Method
            </h2>
            <div className="space-y-2.5">
              {paymentOptions.map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                      active
                        ? "border-[#C84B11] bg-[#FCECE4]/50"
                        : "border-[#E8DFD3] bg-[#FFFBF5]"
                    }`}
                  >
                    <span className="w-9 h-9 rounded-lg bg-white border border-[#E8DFD3] flex items-center justify-center text-[#C84B11]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#1E1915]">{opt.label}</p>
                      <p className="text-xs text-[#6B6056]">{opt.sub}</p>
                    </div>
                    {active && <CheckCircle2 className="w-5 h-5 text-[#C84B11]" />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#E8DFD3] p-6 space-y-5 sticky top-24">
          <h2 className="font-display text-xl font-semibold text-[#1E1915]">
            Order Summary
          </h2>

          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {cart.map((c) => (
              <div key={c.cartKey} className="flex justify-between text-sm gap-2">
                <span className="text-[#4A4038]">
                  <span className="font-bold text-[#1E1915]">{c.quantity}×</span>{" "}
                  {c.item.name}
                </span>
                <span className="font-medium shrink-0">
                  {formatINR(c.unitPrice * c.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Coupon input */}
          <div className="pt-3 border-t border-[#E8DFD3]">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#8A7D70] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="Try ANNAPURNA20"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-xs uppercase font-semibold"
                />
              </div>
              <button
                onClick={handleApplyVoucher}
                className="px-4 py-2 rounded-xl bg-[#1E1915] text-white text-xs font-semibold cursor-pointer"
              >
                Apply
              </button>
            </div>
            {activeVoucher && (
              <p className="text-xs text-[#1B4332] font-semibold mt-2">
                ✓ {activeVoucher.code} applied — saving {formatINR(discount)}
              </p>
            )}
          </div>

          <div className="space-y-2 text-sm pt-3 border-t border-[#E8DFD3]">
            <div className="flex justify-between text-[#6B6056]">
              <span>Subtotal</span>
              <span>{formatINR(cartSubtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#1B4332] font-medium">
                <span>Coupon Discount</span>
                <span>−{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6B6056]">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "FREE" : formatINR(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-[#6B6056]">
              <span>Taxes (5% GST)</span>
              <span>{formatINR(tax)}</span>
            </div>
            {mode === "DELIVERY" && tip > 0 && (
              <div className="flex justify-between text-[#6B6056]">
                <span>Partner Tip</span>
                <span>{formatINR(tip)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-[#1E1915] pt-3 border-t border-[#E8DFD3]">
              <span>Total to Pay</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full py-3.5 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
          >
            Place Order · {formatINR(total)}
          </button>
        </aside>
      </div>
    </div>
  );
}
