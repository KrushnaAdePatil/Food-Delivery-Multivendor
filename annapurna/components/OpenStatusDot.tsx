import React from "react";

export function OpenStatusDot({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
      <span
        className={`w-2 h-2 rounded-full ${
          isOpen ? "bg-emerald-600" : "bg-red-500"
        }`}
      />
      <span className={isOpen ? "text-emerald-800" : "text-red-700"}>
        {isOpen ? "Open now" : "Closed"}
      </span>
    </span>
  );
}
