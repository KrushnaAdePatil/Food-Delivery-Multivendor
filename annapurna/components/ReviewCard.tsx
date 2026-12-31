import React from "react";
import { Avatar } from "./Avatar";
import { RatingStars } from "./RatingStars";

interface ReviewCardProps {
  author: string;
  rating: number;
  comment: string;
  dateLabel: string;
  dish?: string;
}

export function ReviewCard({
  author,
  rating,
  comment,
  dateLabel,
  dish,
}: ReviewCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-[#E8DFD3] p-5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={author} size="sm" />
          <div>
            <p className="text-sm font-semibold text-[#1E1915]">{author}</p>
            <p className="text-[11px] text-[#6B6056]">{dateLabel}</p>
          </div>
        </div>
        <RatingStars rating={rating} />
      </div>
      <p className="text-sm text-[#4A4038] leading-relaxed">{comment}</p>
      {dish && (
        <p className="text-xs font-medium text-[#C84B11]">Ordered: {dish}</p>
      )}
    </article>
  );
}
