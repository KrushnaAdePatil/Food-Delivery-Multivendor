"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Phone,
  Receipt,
  Star,
  Truck,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { OrderStatus } from "@/lib/types";

const STEPS: { status: OrderStatus; label: string; desc: string; icon: React.ElementType }[] = [
  { status: "PLACED", label: "Order Placed", desc: "Sent to kitchen", icon: Receipt },
  { status: "CONFIRMED", label: "Confirmed", desc: "Kitchen accepted", icon: CheckCircle2 },
  { status: "PREPARING", label: "Preparing", desc: "Cooking fresh now", icon: ChefHat },
  { status: "OUT_FOR_DELIVERY", label: "On the Way", desc: "Rider heading to you", icon: Truck },
  { status: "DELIVERED", label: "Delivered", desc: "Enjoy your meal!", icon: CheckCircle2 },
];

export default function OrderTrackingPage() {
  const { id } = useParams<{ id: string }>();
  const { orders, updateOrderStatus } = useApp();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#1E1915]">
          Order not found
        </h1>
        <Link
          href="/profile"
          className="inline-block mt-5 px-5 py-2.5 rounded-full bg-[#C84B11] text-white text-sm font-semibold"
        >
          View Order History
        </Link>
      </div>
    );
  }

  const currentIdx = STEPS.findIndex((s) => s.status === order.status);
  const nextStep = currentIdx >= 0 && currentIdx < STEPS.length - 1 ? STEPS[currentIdx + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="bg-[#1B4332] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#F4C95D]">
            Order {order.id}
          </span>
          <h1 className="font-display text-3xl font-semibold mt-1">
            {order.status === "DELIVERED"
              ? "Delivered — Enjoy!"
              : order.status.replaceAll("_", " ")}
          </h1>
          <p className="text-sm text-white/80 mt-1">
            From {order.restaurantName} · {order.mode === "PICKUP" ? "Self Pickup" : "Delivery"}
          </p>
        </div>

        <div className="bg-white/10 rounded-2xl px-5 py-3 text-center border border-white/15 shrink-0">
          <Clock className="w-4 h-4 mx-auto text-[#F4C95D]" />
          <p className="text-2xl font-bold mt-1">
            {order.status === "DELIVERED" ? "0" : order.etaMinutes} min
          </p>
          <p className="text-[11px] text-white/75">
            {order.status === "DELIVERED" ? "Completed" : "Estimated ETA"}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 mb-6">
          <h2 className="font-display text-xl font-semibold text-[#1E1915]">
            Live Order Progress
          </h2>
          {nextStep && (
            <button
              onClick={() => updateOrderStatus(order.id, nextStep.status)}
              className="px-3.5 py-1.5 rounded-full bg-[#FCECE4] hover:bg-[#C84B11] text-[#C84B11] hover:text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Simulate: {nextStep.label} →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {STEPS.map((step, i) => {
            const done = i <= currentIdx;
            const active = i === currentIdx;
            const Icon = step.icon;
            return (
              <div
                key={step.status}
                className={`p-3.5 rounded-2xl border transition-all ${
                  active
                    ? "border-[#C84B11] bg-[#FCECE4]/60 shadow-xs"
                    : done
                      ? "border-[#1B4332]/30 bg-[#E8F1EC]/60"
                      : "border-[#E8DFD3] bg-[#FFFBF5] opacity-60"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${
                    active
                      ? "bg-[#C84B11] text-white"
                      : done
                        ? "bg-[#1B4332] text-white"
                        : "bg-white border border-[#E8DFD3] text-[#8A7D70]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-[#1E1915]">{step.label}</p>
                <p className="text-[11px] text-[#6B6056] mt-0.5">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rider + Receipt */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#1E1915]">
            Delivery Partner
          </h3>
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FCECE4] text-[#C84B11] font-display text-xl font-bold flex items-center justify-center">
              {order.riderName.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-[#1E1915]">{order.riderName}</p>
              <p className="text-xs text-[#6B6056] flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#D9910E] text-[#D9910E]" />
                {order.riderRating} · Verified Annapurna Rider
              </p>
            </div>
            <a
              href={`tel:${order.riderPhone}`}
              className="p-2.5 rounded-xl bg-[#E8F1EC] text-[#1B4332]"
              aria-label="Call rider"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-4 border-t border-[#E8DFD3] flex items-start gap-2.5 text-sm">
            <MapPin className="w-4 h-4 text-[#C84B11] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#1E1915]">{order.address.label}</p>
              <p className="text-xs text-[#6B6056]">
                {order.address.line1}, {order.address.area}, {order.address.city} –{" "}
                {order.address.pincode}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-6 space-y-3">
          <h3 className="font-display text-lg font-semibold text-[#1E1915]">
            Receipt ({order.paymentMethod})
          </h3>
          <div className="space-y-2 text-sm">
            {order.items.map((item) => (
              <div key={item.cartKey} className="flex justify-between">
                <span className="text-[#4A4038]">
                  {item.quantity}× {item.item.name}
                </span>
                <span className="font-medium">
                  {formatINR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E8DFD3] space-y-1 text-xs text-[#6B6056]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#1B4332]">
                <span>Discount ({order.voucherCode})</span>
                <span>−{formatINR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>{formatINR(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax + Tip</span>
              <span>{formatINR(order.tax + order.tip)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#1E1915] pt-2 border-t border-[#E8DFD3]">
              <span>Total Paid</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
