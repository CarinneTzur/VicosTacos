"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { MenuItem } from "@/types/content";
import { useLanguage } from "@/context/LanguageContext";

export function MenuCard({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  const { language, t } = useLanguage();
  const itemName = item.name[language];

  return (
    <article className="group relative h-full overflow-hidden border-2 border-cream/80 bg-red text-cream transition hover:border-ink">
      {item.featured ? (
        <span className="absolute right-3 top-3 z-20 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1 border-2 border-ink bg-cream px-2.5 py-1.5 text-[0.68rem] font-black uppercase leading-tight text-ink">
          <Star className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
          {t.common.featured}
        </span>
      ) : null}
      {item.image && !compact ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-navy">
          <Image
            src={item.image}
            alt={itemName}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
        </div>
      ) : null}
      <div className={`p-5 ${!item.image && item.featured ? "pt-16" : ""}`}>
        <h3 className="hand-underline font-display text-3xl font-black uppercase leading-none text-cream">
          {itemName}
        </h3>
        {item.description ? <p className="mt-4 leading-7 text-cream/95">{item.description[language]}</p> : null}
        {item.dietaryTags?.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.dietaryTags.map((tag) => (
              <span key={tag} className="border border-cream px-2 py-1 text-xs font-bold uppercase text-cream">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
