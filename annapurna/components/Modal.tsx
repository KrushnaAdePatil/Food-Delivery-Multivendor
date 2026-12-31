"use client";

import React from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ open, title, subtitle, onClose, children }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#1E1915]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative bg-[#FFFBF5] w-full max-w-lg rounded-3xl shadow-2xl border border-[#E8DFD3] overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#E8DFD3] flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#1E1915]">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-[#6B6056] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#F7EFE3] text-[#1E1915] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
