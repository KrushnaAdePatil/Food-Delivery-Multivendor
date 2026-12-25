"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Mail, MessageSquare } from "lucide-react";
import { useApp } from "@/lib/store";

const FAQS = [
  {
    q: "How do I track my active order?",
    a: "Click the green live-order strip at the top of any page or open Profile → Orders and tap Track on your order.",
  },
  {
    q: "Can I customize spice levels or add-ons?",
    a: "Yes. Any dish marked Customizable lets you pick portion variants, add-ons, and cooking instructions before adding to your bag.",
  },
  {
    q: "How do Annapurna coupons work?",
    a: "Copy any active code from the Deals page (like ANNAPURNA20 or FEAST60) and paste it into the coupon field on the Checkout screen.",
  },
  {
    q: "Where are my saved addresses and orders stored?",
    a: "In this standalone build, all data persists seamlessly in your browser via localStorage with zero external backend required.",
  },
];

export default function HelpPage() {
  const { notify } = useApp();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      notify("Please enter a subject and message", "error");
      return;
    }
    notify("Support ticket submitted! We will reply shortly.");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCECE4] text-[#C84B11] text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" /> Support Center
        </span>
        <h1 className="font-display text-4xl font-semibold text-[#1E1915]">
          How can we help?
        </h1>
        <p className="text-sm text-[#6B6056]">
          Quick answers to common questions, or send a note directly to our support team.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, i) => {
          const open = openIdx === i;
          return (
            <div
              key={faq.q}
              className="bg-white rounded-2xl border border-[#E8DFD3] overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(open ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-sm text-[#1E1915] cursor-pointer"
              >
                {faq.q}
                <ChevronDown
                  className={`w-4 h-4 text-[#6B6056] transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open && (
                <div className="px-5 pb-4 text-sm text-[#6B6056] leading-relaxed border-t border-[#F0E8DC] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <form
        onSubmit={handleSend}
        className="bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-center gap-2 text-[#1E1915]">
          <MessageSquare className="w-5 h-5 text-[#C84B11]" />
          <h2 className="font-display text-2xl font-semibold">Contact Support</h2>
        </div>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject (e.g., Question about order ANP-4821)"
          className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Describe how we can assist you..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm resize-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#6B6056] flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#C84B11]" /> care@annapurna.local
          </span>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold cursor-pointer"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}
