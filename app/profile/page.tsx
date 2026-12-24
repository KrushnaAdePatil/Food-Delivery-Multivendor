"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Clock,
  Heart,
  MapPin,
  Plus,
  RotateCcw,
  Tag,
  Trash2,
  Wallet,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { formatINR } from "@/lib/data";
import { RestaurantCard } from "@/components/RestaurantCard";

type Tab = "orders" | "addresses" | "favorites" | "wallet" | "vouchers";

function ProfileContent() {
  const params = useSearchParams();
  const initialTab = (params.get("tab") as Tab) || "orders";
  const {
    user,
    orders,
    reorder,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    favorites,
    restaurants,
    topUpWallet,
    vouchers,
    notify,
  } = useApp();

  const [tab, setTab] = useState<Tab>(initialTab);
  const [newLabel, setNewLabel] = useState("Home");
  const [newLine1, setNewLine1] = useState("");
  const [newArea, setNewArea] = useState("");
  const [newCity, setNewCity] = useState("Pune");
  const [newPin, setNewPin] = useState("411001");

  const favRestaurants = restaurants.filter((r) => favorites.includes(r.id));

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "orders", label: "Orders", icon: Clock },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "vouchers", label: "Vouchers", icon: Tag },
  ];

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLine1.trim() || !newArea.trim()) {
      notify("Please enter street address and area", "error");
      return;
    }
    addAddress({
      label: newLabel,
      recipient: user.name,
      line1: newLine1.trim(),
      area: newArea.trim(),
      city: newCity.trim() || "Pune",
      pincode: newPin.trim() || "411001",
      phone: user.phone,
      isDefault: addresses.length === 0,
    });
    setNewLine1("");
    setNewArea("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header card */}
      <div className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C84B11] to-[#D9910E] text-white font-display text-2xl font-bold flex items-center justify-center shadow-sm">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1915]">
                {user.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FDF3DC] text-[#9A6500] text-[11px] font-bold">
                Annapurna {user.memberTier}
              </span>
            </div>
            <p className="text-sm text-[#6B6056]">
              {user.email} · {user.phone}
            </p>
          </div>
        </div>
        <div className="bg-[#E8F1EC] rounded-2xl px-5 py-3 text-right">
          <p className="text-[11px] uppercase tracking-wider font-semibold text-[#1B4332]">
            Wallet Balance
          </p>
          <p className="font-display text-2xl font-bold text-[#1B4332]">
            {formatINR(user.walletBalance)}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 whitespace-nowrap border cursor-pointer transition-colors ${
                active
                  ? "bg-[#1E1915] text-white border-[#1E1915]"
                  : "bg-white text-[#4A4038] border-[#E8DFD3] hover:bg-[#F7EFE3]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-[#E8DFD3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-[#1E1915]">{order.id}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      order.status === "DELIVERED"
                        ? "bg-[#E8F1EC] text-[#1B4332]"
                        : "bg-[#FCECE4] text-[#C84B11]"
                    }`}
                  >
                    {order.status.replaceAll("_", " ")}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#1E1915] mt-1">
                  {order.restaurantName}
                </p>
                <p className="text-xs text-[#6B6056] mt-0.5">
                  {order.items.map((i) => `${i.quantity}× ${i.item.name}`).join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-bold text-base text-[#1E1915]">
                  {formatINR(order.total)}
                </span>
                <Link
                  href={`/order/${order.id}`}
                  className="px-3.5 py-2 rounded-xl bg-[#F7EFE3] hover:bg-[#EFE3D2] text-[#1E1915] text-xs font-semibold"
                >
                  Track
                </Link>
                <button
                  onClick={() => reorder(order)}
                  className="px-3.5 py-2 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Addresses Tab */}
      {tab === "addresses" && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-2xl border border-[#E8DFD3] p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C84B11]">
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="px-2 py-0.5 rounded-full bg-[#E8F1EC] text-[#1B4332] text-[10px] font-bold">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-[#1E1915] mt-1">{addr.line1}</p>
                  <p className="text-xs text-[#6B6056]">
                    {addr.area}, {addr.city} – {addr.pincode}
                  </p>
                  {!addr.isDefault && (
                    <button
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-xs font-semibold text-[#1B4332] mt-2 hover:underline cursor-pointer"
                    >
                      Set as default
                    </button>
                  )}
                </div>
                <button
                  onClick={() => removeAddress(addr.id)}
                  className="text-[#9A8E82] hover:text-red-600 p-1 cursor-pointer"
                  aria-label="Remove address"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSaveAddress}
            className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-3 h-fit"
          >
            <h3 className="font-display text-lg font-semibold text-[#1E1915]">
              Add new address
            </h3>
            <select
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
            >
              <option>Home</option>
              <option>Work</option>
              <option>Other</option>
            </select>
            <input
              type="text"
              value={newLine1}
              onChange={(e) => setNewLine1(e.target.value)}
              placeholder="Flat / House No., Building, Street"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
            />
            <input
              type="text"
              value={newArea}
              onChange={(e) => setNewArea(e.target.value)}
              placeholder="Area / Locality"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="City"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
              <input
                type="text"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="Pincode"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Save Address
            </button>
          </form>
        </div>
      )}

      {/* Favorites Tab */}
      {tab === "favorites" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favRestaurants.length === 0 ? (
            <p className="text-sm text-[#6B6056]">No favorite kitchens saved yet.</p>
          ) : (
            favRestaurants.map((r) => <RestaurantCard key={r.id} restaurant={r} />)
          )}
        </div>
      )}

      {/* Wallet Tab */}
      {tab === "wallet" && (
        <div className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 max-w-xl space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6056]">
              Available Balance
            </p>
            <p className="font-display text-4xl font-bold text-[#1B4332] mt-1">
              {formatINR(user.walletBalance)}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1E1915] mb-2.5">Quick top-up</p>
            <div className="flex flex-wrap gap-2.5">
              {[200, 500, 1000, 2000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => topUpWallet(amt)}
                  className="px-4 py-2.5 rounded-xl bg-[#E8F1EC] hover:bg-[#1B4332] text-[#1B4332] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  + {formatINR(amt)}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-[#6B6056]">
            Referral code: <span className="font-bold text-[#C84B11]">{user.referralCode}</span> — share to earn ₹50 wallet credit.
          </p>
        </div>
      )}

      {/* Vouchers Tab */}
      {tab === "vouchers" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vouchers
            .filter((v) => v.active)
            .map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-2xl border border-dashed border-[#C84B11]/50 p-5"
              >
                <span className="text-xs font-bold text-[#C84B11] bg-[#FCECE4] px-2.5 py-1 rounded-lg">
                  {v.code}
                </span>
                <h3 className="font-display text-lg font-semibold mt-3">{v.title}</h3>
                <p className="text-xs text-[#6B6056] mt-1">{v.description}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-10 text-sm text-[#6B6056]">Loading profile...</div>}>
      <ProfileContent />
    </Suspense>
  );
}
