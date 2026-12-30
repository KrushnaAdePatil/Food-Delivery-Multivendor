import React from "react";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: "w-8 h-8 text-xs rounded-xl",
  md: "w-10 h-10 text-sm rounded-xl",
  lg: "w-14 h-14 text-xl rounded-2xl",
};

export function Avatar({ name, size = "md" }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");

  return (
    <div
      className={`${SIZES[size]} bg-gradient-to-br from-[#C84B11] to-[#D9910E] text-white font-display font-bold flex items-center justify-center shrink-0 select-none`}
      aria-label={name}
    >
      {initials || "A"}
    </div>
  );
}
