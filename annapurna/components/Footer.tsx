import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1E1915] text-[#EDE5DB] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C84B11] to-[#D9910E] flex items-center justify-center">
              <span className="font-display text-white font-bold text-lg">A</span>
            </div>
            <div className="leading-none">
              <span className="font-display text-xl font-semibold text-white">
                Annapurna
              </span>
              <span className="block text-[10px] tracking-[0.14em] uppercase text-[#E8A35A] mt-0.5">
                Nourishing Every Table
              </span>
            </div>
          </div>
          <p className="text-sm text-[#B8ABA0] leading-relaxed">
            A modern multivendor food &amp; pantry delivery platform connecting neighborhoods with trusted local kitchens, bakeries, and farms.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white text-sm mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-[#B8ABA0]">
            <li><Link href="/restaurants" className="hover:text-white transition-colors">All Restaurants</Link></li>
            <li><Link href="/deals" className="hover:text-white transition-colors">Deals &amp; Coupons</Link></li>
            <li><Link href="/restaurants?type=grocery" className="hover:text-white transition-colors">Annapurna Fresh Pantry</Link></li>
            <li><Link href="/restaurants?veg=1" className="hover:text-white transition-colors">Pure Veg Kitchens</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white text-sm mb-3">Account &amp; Help</h4>
          <ul className="space-y-2 text-sm text-[#B8ABA0]">
            <li><Link href="/profile" className="hover:text-white transition-colors">Orders &amp; History</Link></li>
            <li><Link href="/profile?tab=wallet" className="hover:text-white transition-colors">Annapurna Wallet</Link></li>
            <li><Link href="/help" className="hover:text-white transition-colors">Help &amp; FAQ</Link></li>
            <li><Link href="/rider" className="hover:text-white transition-colors">Ride With Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white text-sm mb-3">Platform</h4>
          <ul className="space-y-2 text-sm text-[#B8ABA0]">
            <li><Link href="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Annapurna</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-[#8E8175]">
        © {new Date().getFullYear()} Annapurna Foods · Built from scratch with Next.js &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
