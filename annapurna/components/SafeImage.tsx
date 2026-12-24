"use client";

import React, { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = "" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7EFE3] via-[#FCECE4] to-[#E8F1EC] text-[#C84B11] ${className}`}
      >
        <UtensilsCrossed className="w-8 h-8 opacity-70" />
        <span className="mt-1.5 text-[11px] font-medium text-[#6B6056] text-center px-3 line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
