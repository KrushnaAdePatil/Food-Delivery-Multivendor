import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

interface PromoBannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export function PromoBanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: PromoBannerProps) {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#1B4332] to-[#265C45] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F4C95D]">
          <Sparkles className="w-3.5 h-3.5" /> Annapurna Spotlight
        </span>
        <h3 className="font-display text-2xl font-semibold">{title}</h3>
        <p className="text-sm text-white/80 max-w-xl">{subtitle}</p>
      </div>
      <Link
        href={ctaHref}
        className="px-5 py-2.5 rounded-full bg-white text-[#1B4332] hover:bg-[#FCECE4] text-sm font-bold shrink-0 text-center transition-colors"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
