import React from "react";

export function Divider({ label }: { label?: string }) {
  if (!label) {
    return <hr className="border-t border-[#E8DFD3]" />;
  }
  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-[#E8DFD3]" />
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A7D70]">
        {label}
      </span>
      <div className="flex-1 h-px bg-[#E8DFD3]" />
    </div>
  );
}
