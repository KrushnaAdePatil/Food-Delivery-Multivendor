import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FCECE4] text-[#C84B11] flex items-center justify-center mb-5">
        <UtensilsCrossed className="w-8 h-8" />
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-[#C84B11]">
        Error 404
      </p>
      <h1 className="font-display text-4xl font-semibold text-[#1E1915] mt-2">
        This plate isn&apos;t on the menu
      </h1>
      <p className="text-sm text-[#6B6056] mt-3 leading-relaxed">
        The page you&apos;re looking for may have moved or no longer exists. Explore our fresh kitchens and pantry items instead.
      </p>
      <div className="mt-8 flex items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back Home
        </Link>
        <Link
          href="/restaurants"
          className="px-5 py-2.5 rounded-full bg-white border border-[#E8DFD3] hover:bg-[#F7EFE3] text-[#1E1915] text-sm font-semibold transition-colors"
        >
          Browse Kitchens
        </Link>
      </div>
    </div>
  );
}
