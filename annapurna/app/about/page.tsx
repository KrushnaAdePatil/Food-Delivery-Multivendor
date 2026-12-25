import React from "react";
import Link from "next/link";
import { HeartHandshake, Leaf, ShieldCheck, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Leaf,
    title: "Fresh & Honest Ingredients",
    desc: "Every partner kitchen and pantry commits to clean sourcing, transparent labels, and zero artificial fillers.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Local Kitchens",
    desc: "We inspect hygiene, packaging temperature, and preparation standards before welcoming any vendor onto Annapurna.",
  },
  {
    icon: HeartHandshake,
    title: "Fair Partner Economics",
    desc: "Lower commissions keep neighborhood restaurants thriving while ensuring fair, predictable pay for delivery partners.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCECE4] text-[#C84B11] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Our Story
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1915]">
          Nourishing every table, thoughtfully.
        </h1>
        <p className="text-base text-[#5C5147] leading-relaxed">
          Named after the spirit of abundance and hospitality, <strong>Annapurna</strong> connects communities with regional Indian kitchens, sweet houses, cafes, and farm-fresh pantries through a fast, transparent multivendor platform.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="bg-white rounded-3xl border border-[#E8DFD3] p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E8F1EC] text-[#1B4332] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-semibold text-[#1E1915]">
                {p.title}
              </h2>
              <p className="text-sm text-[#6B6056] leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-[#1B4332] text-white rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold">
            Ready to taste the neighborhood?
          </h2>
          <p className="text-sm text-white/80 mt-1">
            Browse curated kitchens, bakeries, and daily staples in minutes.
          </p>
        </div>
        <Link
          href="/restaurants"
          className="px-6 py-3 rounded-full bg-white text-[#1B4332] hover:bg-[#FCECE4] text-sm font-bold shrink-0 text-center"
        >
          Explore Kitchens →
        </Link>
      </div>
    </div>
  );
}
