"use client";

import React, { useState } from "react";
import { Bike, CheckCircle2, Clock, IndianRupee, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";

export default function RiderPage() {
  const { notify } = useApp();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Pune");
  const [vehicle, setVehicle] = useState("Electric Scooter");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      notify("Please enter your full name and phone number", "error");
      return;
    }
    setSubmitted(true);
    notify("Rider application received!");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F1EC] text-[#1B4332] text-xs font-bold uppercase tracking-wider">
            <Bike className="w-3.5 h-3.5" /> Ride With Annapurna
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1915] leading-tight">
            Earn flexibly delivering meals across your neighborhood.
          </h1>
          <p className="text-base text-[#5C5147] leading-relaxed max-w-xl">
            Join trusted Annapurna delivery partners with weekly payouts, accident cover, and smart batch routing that keeps you close to home.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-white rounded-2xl border border-[#E8DFD3] p-4">
              <IndianRupee className="w-5 h-5 text-[#C84B11]" />
              <p className="font-bold text-lg text-[#1E1915] mt-2">Up to ₹28,000</p>
              <p className="text-xs text-[#6B6056]">Monthly earnings + tips</p>
            </div>
            <div className="bg-white rounded-2xl border border-[#E8DFD3] p-4">
              <Clock className="w-5 h-5 text-[#1B4332]" />
              <p className="font-bold text-lg text-[#1E1915] mt-2">Flexible Shifts</p>
              <p className="text-xs text-[#6B6056]">Choose peak or part-time</p>
            </div>
            <div className="bg-white rounded-2xl border border-[#E8DFD3] p-4">
              <ShieldCheck className="w-5 h-5 text-[#D9910E]" />
              <p className="font-bold text-lg text-[#1E1915] mt-2">Full Cover</p>
              <p className="text-xs text-[#6B6056]">Medical &amp; on-trip insurance</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E8DFD3] p-6 sm:p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E8F1EC] text-[#1B4332] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#1E1915]">
                Application Submitted
              </h2>
              <p className="text-sm text-[#6B6056]">
                Thank you, <span className="font-semibold text-[#1E1915]">{name}</span>. Our onboarding desk for {city} will contact you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                }}
                className="mt-2 px-5 py-2 rounded-full bg-[#F7EFE3] text-[#1E1915] text-xs font-semibold cursor-pointer"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#1E1915]">
                Partner Sign-Up
              </h2>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile Number (+91)"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
                >
                  <option>Pune</option>
                  <option>Bengaluru</option>
                  <option>Mumbai</option>
                  <option>New Delhi</option>
                  <option>Hyderabad</option>
                </select>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFFBF5] border border-[#E8DFD3] text-sm"
                >
                  <option>Electric Scooter</option>
                  <option>Motorcycle</option>
                  <option>Bicycle</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Apply to Deliver
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
