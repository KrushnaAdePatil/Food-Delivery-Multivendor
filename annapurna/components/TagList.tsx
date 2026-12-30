import React from "react";

export function TagList({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-2.5 py-0.5 rounded-full bg-[#F7EFE3] border border-[#E8DFD3] text-[11px] font-medium text-[#4A4038]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
