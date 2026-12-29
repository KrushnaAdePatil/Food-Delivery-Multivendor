import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  tone?: "primary" | "emerald" | "gold";
}

const TONE_MAP = {
  primary: "text-[#C84B11]",
  emerald: "text-[#1B4332]",
  gold: "text-[#D9910E]",
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD3] p-5">
      <div className="flex items-center justify-between text-[#6B6056] text-xs font-semibold">
        <span>{label}</span>
        <Icon className={`w-4 h-4 ${TONE_MAP[tone]}`} />
      </div>
      <p className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-2">
        {value}
      </p>
      {hint && <p className="text-[11px] text-[#6B6056] mt-1">{hint}</p>}
    </div>
  );
}
