import React from "react";

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8DFD3] overflow-hidden animate-pulse">
      <div className="aspect-[16/10] bg-[#EFE6DA]" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="h-5 w-2/3 rounded-md bg-[#EFE6DA]" />
          <div className="h-5 w-12 rounded-md bg-[#EFE6DA]" />
        </div>
        <div className="h-3.5 w-1/2 rounded-md bg-[#F7EFE3]" />
        <div className="pt-3 border-t border-[#F0E8DC] flex justify-between">
          <div className="h-3 w-20 rounded-md bg-[#F7EFE3]" />
          <div className="h-3 w-16 rounded-md bg-[#F7EFE3]" />
        </div>
      </div>
    </div>
  );
}
