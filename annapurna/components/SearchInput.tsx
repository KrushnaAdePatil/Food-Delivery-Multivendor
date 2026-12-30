"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search kitchens or dishes...",
}: SearchInputProps) {
  return (
    <div className="relative w-full">
      <Search className="w-4 h-4 text-[#8A7D70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#E8DFD3] text-sm text-[#1E1915] placeholder:text-[#9A8E82] focus:outline-none focus:ring-2 focus:ring-[#C84B11]/25 focus:border-[#C84B11]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A7D70] hover:text-[#1E1915] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
