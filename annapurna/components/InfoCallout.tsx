import React from "react";
import { Info } from "lucide-react";

interface InfoCalloutProps {
  title?: string;
  children: React.ReactNode;
}

export function InfoCallout({ title, children }: InfoCalloutProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-[#E8F1EC] border border-[#C9DFD2] px-4 py-3.5 text-sm text-[#1B4332]">
      <Info className="w-4 h-4 shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-xs leading-relaxed text-[#244F3D]">{children}</div>
      </div>
    </div>
  );
}
