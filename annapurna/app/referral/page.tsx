"use client";

import React from "react";
import { Copy, Gift, Users, Wallet } from "lucide-react";
import { useApp } from "@/lib/store";

export default function ReferralPage() {
  const { user, notify } = useApp();

  const copyCode = () => {
    navigator.clipboard?.writeText(user.referralCode);
    notify(`Copied referral code ${user.referralCode}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="bg-gradient-to-br from-[#FCECE4] via-white to-[#E8F1EC] rounded-3xl border border-[#E8DFD3] p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C84B11] text-white flex items-center justify-center shadow-sm">
          <Gift className="w-7 h-7" />
        </div>
        <h1 className="font-display text-4xl font-semibold text-[#1E1915]">
          Share a meal, earn ₹50 credit
        </h1>
        <p className="text-sm sm:text-base text-[#5C5147] max-w-lg mx-auto">
          Invite friends to Annapurna using your code below. Once they place their first order, both of you receive ₹50 in your Annapurna Wallet.
        </p>

        <div className="inline-flex items-center gap-3 bg-white border border-dashed border-[#C84B11] rounded-2xl px-5 py-3 shadow-xs">
          <span className="font-mono text-lg font-bold tracking-wider text-[#C84B11]">
            {user.referralCode}
          </span>
          <button
            onClick={copyCode}
            className="px-3.5 py-1.5 rounded-xl bg-[#1E1915] hover:bg-[#C84B11] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-2">
          <Copy className="w-5 h-5 text-[#C84B11]" />
          <h2 className="font-semibold text-[#1E1915]">1. Share your code</h2>
          <p className="text-xs text-[#6B6056]">
            Send your unique referral code to family or friends.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-2">
          <Users className="w-5 h-5 text-[#1B4332]" />
          <h2 className="font-semibold text-[#1E1915]">2. Friend orders</h2>
          <p className="text-xs text-[#6B6056]">
            They get ₹50 off their first meal of ₹199 or more.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-2">
          <Wallet className="w-5 h-5 text-[#D9910E]" />
          <h2 className="font-semibold text-[#1E1915]">3. Earn wallet credit</h2>
          <p className="text-xs text-[#6B6056]">
            ₹50 is added instantly to your Annapurna Wallet.
          </p>
        </div>
      </div>
    </div>
  );
}
