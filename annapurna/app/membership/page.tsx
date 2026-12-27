import React from "react";
import Link from "next/link";
import { CheckCircle2, Crown, Sparkles, Truck, Utensils } from "lucide-react";

const PLANS = [
  {
    name: "Silver Table",
    price: "₹99 / month",
    accent: "bg-white border-[#E8DFD3]",
    perks: [
      "Free delivery on orders above ₹249",
      "5% extra savings on South Indian & Cafes",
      "Priority chat support",
    ],
  },
  {
    name: "Gold Feast",
    price: "₹199 / month",
    accent: "bg-[#1B4332] text-white border-[#143326]",
    highlight: true,
    perks: [
      "Unlimited free delivery above ₹149",
      "Extra 15% OFF at flagship Annapurna kitchens",
      "Early access to festive mithai boxes",
      "Complimentary surprise dessert monthly",
    ],
  },
];

export default function MembershipPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF3DC] text-[#9A6500] text-xs font-bold uppercase tracking-wider">
          <Crown className="w-3.5 h-3.5" /> Annapurna Club
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1915]">
          More flavor, fewer delivery fees.
        </h1>
        <p className="text-base text-[#5C5147]">
          Upgrade your everyday meals with member-only kitchen perks and priority dispatch.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl border p-8 flex flex-col justify-between shadow-sm ${plan.accent}`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold">{plan.name}</h2>
                {plan.highlight && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F4C95D] text-[#1E1915] text-[10px] font-bold uppercase">
                    Most Popular
                  </span>
                )}
              </div>
              <p className="font-display text-3xl font-bold mt-4">{plan.price}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        plan.highlight ? "text-[#F4C95D]" : "text-[#1B4332]"
                      }`}
                    />
                    <span className={plan.highlight ? "text-white/90" : "text-[#4A4038]"}>
                      {perk}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/profile?tab=wallet"
              className={`mt-8 py-3 rounded-xl text-sm font-semibold text-center transition-colors ${
                plan.highlight
                  ? "bg-white text-[#1B4332] hover:bg-[#FCECE4]"
                  : "bg-[#C84B11] text-white hover:bg-[#A63C0C]"
              }`}
            >
              Manage in Profile
            </Link>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4 text-center text-sm">
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <Truck className="w-5 h-5 mx-auto text-[#C84B11] mb-2" />
          <p className="font-semibold text-[#1E1915]">Zero Surge Fees</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <Utensils className="w-5 h-5 mx-auto text-[#1B4332] mb-2" />
          <p className="font-semibold text-[#1E1915]">Curated Kitchens</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
          <Sparkles className="w-5 h-5 mx-auto text-[#D9910E] mb-2" />
          <p className="font-semibold text-[#1E1915]">Cancel Anytime</p>
        </div>
      </div>
    </div>
  );
}
