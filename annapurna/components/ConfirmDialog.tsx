"use client";

import React from "react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#1E1915]/50 backdrop-blur-[2px]"
        onClick={onCancel}
      />
      <div className="relative bg-white rounded-3xl border border-[#E8DFD3] shadow-2xl max-w-sm w-full p-6 space-y-4">
        <h3 className="font-display text-xl font-semibold text-[#1E1915]">
          {title}
        </h3>
        <p className="text-sm text-[#6B6056] leading-relaxed">{description}</p>
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-[#F7EFE3] hover:bg-[#EFE3D2] text-[#1E1915] text-sm font-semibold cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-[#C84B11] hover:bg-[#A63C0C] text-white text-sm font-semibold cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
