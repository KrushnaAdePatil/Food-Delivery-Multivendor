import React from "react";

interface SectionCardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionCard({
  title,
  subtitle,
  children,
  className = "",
}: SectionCardProps) {
  return (
    <section
      className={`bg-white rounded-3xl border border-[#E8DFD3] p-6 ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h2 className="font-display text-xl font-semibold text-[#1E1915]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xs text-[#6B6056] mt-0.5">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
