"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  Plus,
  Store,
  Tag,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { OrderStatus } from "@/lib/types";

const STATUS_OPTIONS: OrderStatus[] = [
  "PLACED",
  "CONFIRMED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

const WEEKLY_DATA = [
  { day: "Mon", rev: 18400 },
  { day: "Tue", rev: 22100 },
  { day: "Wed", rev: 19800 },
  { day: "Thu", rev: 26400 },
  { day: "Fri", rev: 34900 },
  { day: "Sat", rev: 42300 },
  { day: "Sun", rev: 39100 },
];

export default function AdminDashboardPage() {
  const {
    orders,
    restaurants,
    vouchers,
    updateOrderStatus,
    toggleRestaurantOpen,
    addRestaurant,
    toggleVoucherActive,
    addVoucher,
    notify,
  } = useApp();

  const [restName, setRestName] = useState("");
  const [restCuisine, setRestCuisine] = useState("North Indian");
  const [restArea, setRestArea] = useState("Baner");

  const [couponCode, setCouponCode] = useState("");
  const [couponTitle, setCouponTitle] = useState("");
  const [couponValue, setCouponValue] = useState(50);

  const revenue = useMemo(
    () => orders.reduce((s, o) => s + (o.status !== "CANCELLED" ? o.total : 0), 0),
    [orders]
  );
  const openCount = restaurants.filter((r) => r.isOpen).length;
  const activeOrders = orders.filter(
    (o) => !["DELIVERED", "CANCELLED"].includes(o.status)
  ).length;
  const maxWeekly = Math.max(...WEEKLY_DATA.map((d) => d.rev));

  const handleAddRestaurant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restName.trim()) {
      notify("Enter a kitchen name", "error");
      return;
    }
    addRestaurant({
      name: restName.trim(),
      tagline: `Freshly prepared ${restCuisine} specialties`,
      cuisines: [restCuisine],
      shopType: "restaurant",
      image:
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
      deliveryTimeMin: 25,
      deliveryTimeMax: 35,
      deliveryFee: 29,
      minOrder: 199,
      distanceKm: 2.3,
      isOpen: true,
      isPureVeg: false,
      address: "Main High Street",
      area: restArea.trim() || "Baner",
      hours: "11:00 AM – 11:00 PM",
    });
    setRestName("");
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim() || !couponTitle.trim()) {
      notify("Enter coupon code and title", "error");
      return;
    }
    addVoucher({
      code: couponCode.trim().toUpperCase(),
      title: couponTitle.trim(),
      description: `Flat ₹${couponValue} off on eligible Annapurna orders.`,
      discountType: "FLAT",
      discountValue: Number(couponValue) || 50,
      minOrder: 249,
      validUntil: "31 Dec 2027",
      active: true,
    });
    setCouponCode("");
    setCouponTitle("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#C84B11]">
          Annapurna Operations
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915] mt-1">
          Admin Dashboard
        </h1>
        <p className="text-sm text-[#6B6056] mt-1">
          Manage live orders, partner kitchens, and platform coupons in real time. Changes sync instantly with the customer storefront.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <div className="flex items-center justify-between text-[#6B6056] text-xs font-semibold">
            Order Volume <IndianRupee className="w-4 h-4 text-[#C84B11]" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-2">
            {formatINR(revenue)}
          </p>
          <p className="text-[11px] text-[#1B4332] mt-1 font-medium">
            {orders.length} total orders recorded
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <div className="flex items-center justify-between text-[#6B6056] text-xs font-semibold">
            Active Orders <ClipboardList className="w-4 h-4 text-[#C84B11]" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-2">
            {activeOrders}
          </p>
          <p className="text-[11px] text-[#6B6056] mt-1">Currently in kitchen / transit</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <div className="flex items-center justify-between text-[#6B6056] text-xs font-semibold">
            Partner Kitchens <Store className="w-4 h-4 text-[#1B4332]" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-2">
            {openCount} / {restaurants.length}
          </p>
          <p className="text-[11px] text-[#1B4332] mt-1 font-medium">Open right now</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <div className="flex items-center justify-between text-[#6B6056] text-xs font-semibold">
            Active Coupons <Tag className="w-4 h-4 text-[#D9910E]" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-2">
            {vouchers.filter((v) => v.active).length}
          </p>
          <p className="text-[11px] text-[#6B6056] mt-1">Live promotional codes</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <section className="bg-white rounded-3xl border border-[#E8DFD3] p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1E1915]">
              Weekly Gross Revenue (Demo Trend)
            </h2>
            <p className="text-xs text-[#6B6056]">Last 7 days across all Annapurna zones</p>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E8F1EC] text-[#1B4332] text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4%
          </span>
        </div>
        <div className="grid grid-cols-7 gap-3 items-end h-44">
          {WEEKLY_DATA.map((d) => {
            const pct = Math.round((d.rev / maxWeekly) * 100);
            return (
              <div key={d.day} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-semibold text-[#6B6056]">
                  {formatINR(d.rev)}
                </span>
                <div className="w-full max-w-[44px] bg-[#F7EFE3] rounded-t-xl overflow-hidden flex items-end h-28">
                  <div
                    className="w-full rounded-t-xl bg-gradient-to-t from-[#C84B11] to-[#E88547] transition-all"
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-[#4A4038]">{d.day}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Orders Table */}
      <section className="bg-white rounded-3xl border border-[#E8DFD3] p-6 overflow-hidden">
        <h2 className="font-display text-xl font-semibold text-[#1E1915] mb-4">
          Live Order Queue
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E8DFD3] text-[11px] uppercase tracking-wider text-[#6B6056]">
                <th className="py-2.5 pr-4">Order ID</th>
                <th className="py-2.5 pr-4">Kitchen</th>
                <th className="py-2.5 pr-4">Items</th>
                <th className="py-2.5 pr-4">Total</th>
                <th className="py-2.5 pr-4">Payment</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E8DC]">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 pr-4 font-bold text-[#1E1915]">{o.id}</td>
                  <td className="py-3 pr-4 text-[#4A4038]">{o.restaurantName}</td>
                  <td className="py-3 pr-4 text-xs text-[#6B6056]">
                    {o.items.reduce((s, i) => s + i.quantity, 0)} items
                  </td>
                  <td className="py-3 pr-4 font-semibold">{formatINR(o.total)}</td>
                  <td className="py-3 pr-4 text-xs text-[#6B6056]">{o.paymentMethod}</td>
                  <td className="py-3">
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.id, e.target.value as OrderStatus)
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#FFFBF5] border border-[#E8DFD3] text-xs font-semibold text-[#1E1915]"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Kitchens & Coupons Management */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-3xl border border-[#E8DFD3] p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-[#1E1915]">
            Partner Kitchens
          </h2>
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {restaurants.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1E1915]">{r.name}</p>
                  <p className="text-xs text-[#6B6056]">
                    {r.area} · {r.cuisines[0]}
                  </p>
                </div>
                <button
                  onClick={() => toggleRestaurantOpen(r.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                    r.isOpen
                      ? "bg-[#E8F1EC] text-[#1B4332]"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {r.isOpen ? "Open" : "Closed"}
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddRestaurant} className="pt-4 border-t border-[#E8DFD3] space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B6056]">
              Quick-add Kitchen
            </p>
            <input
              type="text"
              value={restName}
              onChange={(e) => setRestName(e.target.value)}
              placeholder="Kitchen name (e.g., Royal Tandoor)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={restCuisine}
                onChange={(e) => setRestCuisine(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              >
                <option>North Indian</option>
                <option>South Indian</option>
                <option>Biryani</option>
                <option>Street Food</option>
                <option>Mithai &amp; Desserts</option>
              </select>
              <input
                type="text"
                value={restArea}
                onChange={(e) => setRestArea(e.target.value)}
                placeholder="Area"
                className="px-3.5 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1E1915] hover:bg-[#C84B11] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Kitchen
            </button>
          </form>
        </section>

        <section className="bg-white rounded-3xl border border-[#E8DFD3] p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-[#1E1915]">
            Coupons &amp; Vouchers
          </h2>
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {vouchers.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3]"
              >
                <div>
                  <p className="text-sm font-bold text-[#C84B11]">{v.code}</p>
                  <p className="text-xs text-[#6B6056]">{v.title}</p>
                </div>
                <button
                  onClick={() => toggleVoucherActive(v.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    v.active ? "bg-[#E8F1EC] text-[#1B4332]" : "bg-[#EFEAE3] text-[#6B6056]"
                  }`}
                >
                  {v.active && <CheckCircle2 className="w-3 h-3" />}
                  {v.active ? "Active" : "Paused"}
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddCoupon} className="pt-4 border-t border-[#E8DFD3] space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B6056]">
              Create Coupon
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="CODE (e.g. DIWALI75)"
                className="px-3.5 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm uppercase"
              />
              <input
                type="number"
                value={couponValue}
                onChange={(e) => setCouponValue(Number(e.target.value))}
                placeholder="Flat ₹ Off"
                className="px-3.5 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
            </div>
            <input
              type="text"
              value={couponTitle}
              onChange={(e) => setCouponTitle(e.target.value)}
              placeholder="Title (e.g., Festive Flat ₹75 Off)"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create Coupon
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
