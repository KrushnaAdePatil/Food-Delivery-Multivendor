"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-4">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h1 className="font-display text-3xl font-semibold text-[#1E1915]">
        Something went wrong
      </h1>
      <p className="text-sm text-[#6B6056]">
        {error.message || "An unexpected error occurred while loading this page."}
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C84B11] text-white text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Try again
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-full bg-white border border-[#E8DFD3] text-[#1E1915] text-sm font-semibold"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
