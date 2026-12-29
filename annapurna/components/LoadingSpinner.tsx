import React from "react";

export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="w-8 h-8 rounded-full border-3 border-[#E8DFD3] border-t-[#C84B11] animate-spin" />
      <p className="text-xs font-medium text-[#6B6056]">{label}</p>
    </div>
  );
}
