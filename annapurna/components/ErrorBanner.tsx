import React from "react";
import { AlertCircle } from "lucide-react";

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
    >
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
      <span>{message}</span>
    </div>
  );
}
