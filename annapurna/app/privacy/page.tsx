import React from "react";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="font-display text-4xl font-semibold text-[#1E1915]">
        Privacy Policy
      </h1>
      <p className="text-xs text-[#6B6056]">Last updated: December 2026</p>

      <div className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 space-y-5 text-sm text-[#4A4038] leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            1. Local-First Storage
          </h2>
          <p>
            This Annapurna web application stores your cart, saved addresses, favorites, orders, and wallet preferences directly in your browser&apos;s <code>localStorage</code>. No personal data is sold or shared with third-party ad networks.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            2. Order Information
          </h2>
          <p>
            Order details, delivery notes, and selected locations are used solely to render your live order tracking timeline, receipt, and Admin Operations view within your session.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-semibold text-[#1E1915] mb-1.5">
            3. Contact
          </h2>
          <p>
            For any privacy questions or data removal requests, clear your browser storage or email <strong>care@annapurna.local</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
