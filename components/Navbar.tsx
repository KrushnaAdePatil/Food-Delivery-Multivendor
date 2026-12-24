"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Flame,
  LayoutDashboard,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { LOCATIONS } from "@/lib/data";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C84B11] to-[#D9910E] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c1.8 2 2.5 3.6 2.5 5a2.5 2.5 0 1 1-5 0c0-1.4.7-3 2.5-5z" />
          <path d="M4 13h16a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" />
          <path d="M3 13h18" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <span className="font-display text-xl font-semibold tracking-tight text-[#1E1915]">
            Annapurna
          </span>
          <span className="block text-[10px] font-medium tracking-[0.14em] uppercase text-[#C84B11] mt-0.5">
            Kitchens &amp; Pantry
          </span>
        </div>
      )}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { location, setLocation, cartCount, setCartOpen, orders } = useApp();
  const [locOpen, setLocOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const activeOrder = orders.find(
    (o) => !["DELIVERED", "CANCELLED"].includes(o.status)
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/restaurants?q=${encodeURIComponent(q)}` : "/restaurants");
    setMobileOpen(false);
  };

  const navLinks = [
    { href: "/", label: "Discover" },
    { href: "/restaurants", label: "Restaurants" },
    { href: "/deals", label: "Deals", icon: Flame },
    { href: "/admin", label: "Admin", icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFFBF5]/90 backdrop-blur-md border-b border-[#E8DFD3]">
      {/* Active Order Strip */}
      {activeOrder && !pathname.startsWith("/order/") && (
        <Link
          href={`/order/${activeOrder.id}`}
          className="block bg-[#1B4332] text-white text-xs sm:text-sm py-1.5 px-4 hover:bg-[#143326] transition-colors"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 truncate">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F4C95D] animate-pulse" />
              <span className="font-medium">Live order {activeOrder.id}</span>
              <span className="text-white/80 hidden sm:inline">
                from {activeOrder.restaurantName} · {activeOrder.status.replaceAll("_", " ")}
              </span>
            </span>
            <span className="font-semibold underline underline-offset-2 shrink-0">
              Track ({activeOrder.etaMinutes} min) →
            </span>
          </div>
        </Link>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 min-w-0">
          <BrandLogo />

          {/* Location dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setLocOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7EFE3] hover:bg-[#EFE3D2] text-sm text-[#1E1915] transition-colors border border-[#E8DFD3]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C84B11] shrink-0" />
              <span className="max-w-[160px] truncate font-medium">{location}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B6056]" />
            </button>
            {locOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLocOpen(false)} />
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E8DFD3] py-2 z-20">
                  <p className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B6056]">
                    Deliver to
                  </p>
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setLocation(loc);
                        setLocOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-[#F7EFE3] transition-colors ${
                        loc === location ? "font-semibold text-[#C84B11]" : "text-[#1E1915]"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {loc}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-[#6B6056] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, dosa, paneer, kitchens..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E8DFD3] text-sm text-[#1E1915] placeholder:text-[#9A8E82] focus:outline-none focus:ring-2 focus:ring-[#C84B11]/25 focus:border-[#C84B11]"
          />
        </form>

        {/* Nav Links + Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav className="hidden md:flex items-center gap-1 mr-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 transition-colors ${
                    active
                      ? "bg-[#FCECE4] text-[#C84B11]"
                      : "text-[#4A4038] hover:bg-[#F7EFE3]"
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/profile"
            aria-label="Profile"
            className={`p-2 rounded-full border transition-colors ${
              pathname.startsWith("/profile")
                ? "bg-[#FCECE4] border-[#C84B11]/30 text-[#C84B11]"
                : "bg-white border-[#E8DFD3] text-[#1E1915] hover:bg-[#F7EFE3]"
            }`}
          >
            <User className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#C84B11] text-xs font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-full bg-white border border-[#E8DFD3]"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8DFD3] bg-[#FFFBF5] px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-[#6B6056] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes or kitchens..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E8DFD3] text-sm"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl bg-white border border-[#E8DFD3] text-sm font-medium text-[#1E1915] flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C84B11]" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
