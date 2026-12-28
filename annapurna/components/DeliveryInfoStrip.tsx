import React from "react";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { formatDistance, formatEtaRange } from "@/lib/format";

interface DeliveryInfoStripProps {
  minMinutes: number;
  maxMinutes: number;
  distanceKm: number;
  area: string;
}

export function DeliveryInfoStrip({
  minMinutes,
  maxMinutes,
  distanceKm,
  area,
}: DeliveryInfoStripProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A4038]">
      <span className="inline-flex items-center gap-1.5 font-medium">
        <Clock className="w-3.5 h-3.5 text-[#C84B11]" />
        {formatEtaRange(minMinutes, maxMinutes)}
      </span>
      <span className="inline-flex items-center gap-1.5 font-medium">
        <MapPin className="w-3.5 h-3.5 text-[#C84B11]" />
        {area} ({formatDistance(distanceKm)})
      </span>
      <span className="inline-flex items-center gap-1.5 font-medium text-[#1B4332]">
        <ShieldCheck className="w-3.5 h-3.5" />
        Verified Kitchen
      </span>
    </div>
  );
}
