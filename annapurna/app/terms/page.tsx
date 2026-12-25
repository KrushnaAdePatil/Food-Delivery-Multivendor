import React from "react";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="font-display text-4xl font-semibold text-[#1E1915]">
        Terms of Service
      </h1>
      <p className="text-xs text-[#6B6056]">Last updated: December 2026</p>

      <div className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 space-y-5 text-sm text-[#4A4038] leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            1. Platform Overview
          </h2>
          <p>
            Annapurna is a multivendor food and pantry ordering platform connecting customers, independent kitchens, and delivery partners.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            2. Pricing &amp; Coupons
          </h2>
          <p>
            Menu prices, taxes (5% GST), delivery fees, and promotional discounts are calculated transparently at checkout prior to placing any order.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            3. Demo Mode Notice
          </h2>
          <p>
            Payment options (UPI, Card, Wallet, Cash on Delivery) and live order tracking timelines operate in interactive simulation mode for demonstration and development purposes.
          </p>
        </section>
      </div>
    </div>
  );
}
