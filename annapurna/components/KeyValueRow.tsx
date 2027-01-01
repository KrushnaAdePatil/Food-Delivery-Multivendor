import React from "react";

interface KeyValueRowProps {
  label: string;
  value: React.ReactNode;
  emphasis?: boolean;
  tone?: "default" | "success";
}

export function KeyValueRow({
  label,
  value,
  emphasis = false,
  tone = "default",
}: KeyValueRowProps) {
  return (
    <div
      className={`flex items-center justify-between gap-3 ${
        emphasis ? "font-bold text-base text-[#1E1915] pt-2 border-t border-[#E8DFD3]" : "text-sm"
      } ${tone === "success" ? "text-[#1B4332] font-medium" : !emphasis ? "text-[#6B6056]" : ""}`}
    >
      <span>{label}</span>
      <span className={emphasis ? "text-[#1E1915]" : ""}>{value}</span>
    </div>
  );
}
