import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "primary" | "emerald" | "gold" | "neutral" | "danger";
}

const TONES = {
  primary: "bg-[#FCECE4] text-[#C84B11]",
  emerald: "bg-[#E8F1EC] text-[#1B4332]",
  gold: "bg-[#FDF3DC] text-[#9A6500]",
  neutral: "bg-[#F7EFE3] text-[#4A4038]",
  danger: "bg-red-50 text-red-700",
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
