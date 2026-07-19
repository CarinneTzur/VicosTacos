"use client";

import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function RatingBadge({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();

  return (
    <div className={`rating-badge ${compact ? "rating-badge-compact" : ""}`} aria-label={t.common.ratingBadge}>
      <div className="flex shrink-0 items-center gap-1 text-yellow" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <div className="min-w-0">
        <p className="font-black uppercase leading-tight text-cream">{t.common.ratingBadge}</p>
        {!compact ? <p className="font-accent mt-1 text-base leading-snug text-cream/90">{t.common.ratingNote}</p> : null}
      </div>
    </div>
  );
}
