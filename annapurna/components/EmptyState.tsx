import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#E8DFD3] p-10 text-center max-w-lg mx-auto">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FCECE4] text-[#C84B11] flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-display text-xl font-semibold text-[#1E1915]">
        {title}
      </h3>
      <p className="text-sm text-[#6B6056] mt-2 leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-block mt-5 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionHref && onAction && (
        <button
          onClick={onAction}
          className="mt-5 px-5 py-2.5 rounded-full bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
