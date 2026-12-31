import React from "react";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  steps: string[];
  currentIndex: number;
}

export function StepIndicator({ steps, currentIndex }: StepIndicatorProps) {
  return (
    <ol className="flex items-center gap-2 flex-wrap">
      {steps.map((step, idx) => {
        const done = idx < currentIndex;
        const active = idx === currentIndex;
        return (
          <li key={step} className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                done
                  ? "bg-[#1B4332] text-white"
                  : active
                    ? "bg-[#C84B11] text-white"
                    : "bg-[#F7EFE3] text-[#6B6056] border border-[#E8DFD3]"
              }`}
            >
              {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
            </span>
            <span
              className={`text-xs font-semibold ${
                active
                  ? "text-[#C84B11]"
                  : done
                    ? "text-[#1B4332]"
                    : "text-[#8A7D70]"
              }`}
            >
              {step}
            </span>
            {idx < steps.length - 1 && (
              <span className="w-6 h-px bg-[#E8DFD3] hidden sm:inline-block" />
            )}
          </li>
        );
      })}
    </ol>
  );
}
